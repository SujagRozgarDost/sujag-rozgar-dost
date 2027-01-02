#!/usr/bin/env python3
"""
Sujag Rozgar Dost — daily official-source job crawler.

Reads crawler/sources.json (official employer/commission websites only),
collects currently-open postings, merges them into ../jobs.json, removes
expired jobs, and dedupes. Runs free on GitHub Actions (see
.github/workflows/daily-jobs.yml). Standard library only.

Rules baked in:
- Sources are official websites only; third-party job blogs are never used.
- applyUrl is always the official detail/apply page on the source's domain.
- A job is only added when an exact last date can be read from the official
  page; otherwise it is skipped and logged (never invented).
- Existing verified/manual listings are kept; expired ones are removed.
"""
import json
import re
import sys
import urllib.request
import urllib.parse
from datetime import date, datetime
from html.parser import HTMLParser
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCES = ROOT / "crawler" / "sources.json"
JOBS = ROOT / "jobs.json"
TODAY = date.today()
UA = {"User-Agent": "SujagRozgarDost-Crawler/1.0 (+https://github.com/SujagRozgarDost/sujag-rozgar-dost)"}

MONTHS = {m: i for i, m in enumerate(
    ["january", "february", "march", "april", "may", "june", "july",
     "august", "september", "october", "november", "december"], 1)}
MONTHS.update({m[:3]: i for m, i in list(MONTHS.items())})


def fetch_pdf_text(url, timeout=45):
    """Download an official advertisement PDF and extract its text."""
    try:
        from pypdf import PdfReader
    except ImportError:
        print("  pypdf missing, PDF skipped:", url); return ""
    import io
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        data = r.read(15_000_000)
    reader = PdfReader(io.BytesIO(data))
    return "\n".join((pg.extract_text() or "") for pg in reader.pages[:12])


def fetch(url, timeout=30):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        charset = r.headers.get_content_charset() or "utf-8"
        return r.read().decode(charset, errors="replace")


class LinkParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.links = []          # (href, text)
        self._href = None
        self._text = []

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            self._href = dict(attrs).get("href")
            self._text = []

    def handle_data(self, data):
        if self._href is not None:
            self._text.append(data)

    def handle_endtag(self, tag):
        if tag == "a" and self._href:
            self.links.append((self._href, " ".join("".join(self._text).split())))
            self._href = None


def page_text(html):
    html = re.sub(r"(?is)<(script|style).*?</\1>", " ", html)
    text = re.sub(r"(?s)<[^>]+>", "\n", html)
    lines = [ln.strip() for ln in text.splitlines()]
    return "\n".join(ln for ln in lines if ln)


def parse_date(text):
    """Find an exact date like '3 January 2027', 'January 3, 2027', '03-01-2027'."""
    if not text:
        return None
    m = re.search(r"(\d{1,2})(?:st|nd|rd|th)?[\s\-/]([A-Za-z]{3,9})[\s\-/,]+(\d{4})", text)
    if m and m.group(2).lower() in MONTHS:
        try:
            return date(int(m.group(3)), MONTHS[m.group(2).lower()], int(m.group(1)))
        except ValueError:
            pass
    m = re.search(r"([A-Za-z]{3,9})\.?\s+(\d{1,2})(?:st|nd|rd|th)?,?\s+(\d{4})", text)
    if m and m.group(1).lower() in MONTHS:
        try:
            return date(int(m.group(3)), MONTHS[m.group(1).lower()], int(m.group(2)))
        except ValueError:
            pass
    m = re.search(r"(\d{1,2})[-/](\d{1,2})[-/](\d{4})", text)
    if m:
        try:
            return date(int(m.group(3)), int(m.group(2)), int(m.group(1)))
        except ValueError:
            pass
    return None


def last_date_from(text):
    """Prefer a date near 'last date / closing / deadline', else first future date."""
    for kw in ("last date", "closing date", "deadline", "apply by", "last day"):
        for m in re.finditer(kw, text, re.I):
            d = parse_date(text[m.start():m.start() + 160])
            if d:
                return d
    return None


def guess_qualification(text):
    t = text.lower()
    for label, pats in [
        ("Master", ["master", "mphil", "m.phil", "fcps", "ms "]),
        ("Bachelor", ["bachelor", "graduate", "mbbs", "bds", "bs ", "b.sc", "bsc", "pharm"]),
        ("Intermediate", ["intermediate", "fsc", "fa ", "hsc", "diploma", "lhv", "midwife", "midwifery"]),
        ("Matric", ["matric", "ssc", "secondary"]),
        ("Middle", ["middle"]),
        ("Primary", ["primary"]),
    ]:
        if any(p in t for p in pats):
            return label
    return "Bachelor"


def _load_city_map():
    try:
        d = json.loads((ROOT / "crawler" / "cities.json").read_text())
        pairs = []
        for prov, names in d["cities"].items():
            for n in names:
                pairs.append((n.lower(), prov))
        return sorted(pairs, key=lambda x: -len(x[0]))
    except Exception:
        return []

CITY_PROVINCE = _load_city_map()

def area_from_location(location, default):
    loc = (location or "").lower()
    for city, prov in CITY_PROVINCE:
        if re.search(r"\b" + re.escape(city) + r"\b", loc):
            return prov
    sindh = ["karachi", "hyderabad", "badin", "sukkur", "larkana", "mirpurkhas",
             "nawabshah", "thatta", "sujawal", "tando", "dadu", "khairpur",
             "jacobabad", "shikarpur", "sanghar", "umerkot", "tharparkar", "ghotki"]
    punjab = ["lahore", "rawalpindi", "multan", "faisalabad", "gujranwala",
              "sialkot", "bahawalpur", "sargodha", "muzaffargarh", "dg khan",
              "dera ghazi", "rahim yar", "murree", "sahiwal"]
    kp = ["peshawar", "mardan", "swat", "abbottabad", "kohat", "bannu", "dera ismail"]
    bal = ["quetta", "gwadar", "sui", "dera bugti", "khuzdar", "turbat", "nok kundi", "chagai", "zhob", "loralai", "sibi", "mastung", "kalat", "panjgur", "lasbela", "hub"]
    if "islamabad" in loc:
        return "Federal"
    if any(c in loc for c in sindh):
        return "Sindh"
    if any(c in loc for c in punjab):
        return "Punjab"
    if any(c in loc for c in kp):
        return "Khyber Pakhtunkhwa"
    if any(c in loc for c in bal):
        return "Balochistan"
    if "azad kashmir" in loc or "muzaffarabad" in loc:
        return "Azad Kashmir"
    if "gilgit" in loc or "skardu" in loc:
        return "Gilgit-Baltistan"
    return default


JUNK_TITLES = {"jd:", "jd", "job description", "key responsibilities", "-",
               "job detail", "responsibilities", "requirements", "qualifications",
               "apply", "apply now", "click here", "view details", "details",
               "advertisement", "advertisements", "find job", "find jobs",
               "jobs", "careers", "career", "vacancies", "vacancy",
               "current jobs", "job openings", "openings", "job opportunities",
               "opportunities", "recruitment", "apply online", "home",
               "search jobs", "situations vacant", "walk in interview"}
JUNK_PREFIXES = ("job opportunities", "advertisement", "situations vacant")

def validate_job(job, body=""):
    """Hard gate: a job that fails any check is never published."""
    title = job.get("title", "").strip()
    if len(title) < 4 or title.lower() in JUNK_TITLES or title.lower().startswith(JUNK_PREFIXES):
        return f"junk title {title!r}"
    if title.endswith(":"):
        return f"fragment title {title!r}"
    if len(title) > 100:
        return "title too long (description sentence, not a post name)"
    if title.endswith(".") and len(title) > 55:
        return "title is a description sentence, not a post name"
    low=title.lower()
    if "waghera" in low or "etc" in low or re.search(r"\d+\s+(contract\s+)?posts",low) or title.count(",")>=3:
        return "grouped listing: split into individual posts, each with its own exact last date"
    if low.startswith(("job summary","key responsibilities","job responsibilities","the application","basic ","relevant experience")):
        return "section heading, not a post name"
    for f in ("applyMethod","documents","fee"):
        if re.search(r"\b(par|nahi|manga jaye|taleemi|karen|wahi upload)\b",job.get(f,"")):
            return f"Roman Urdu in {f}: job details must be full English"
    if not job.get("lastDate"):
        return "no exact last date"
    if not (job.get("applyUrl") or job.get("adPdfUrl")):
        return "no official apply/advertisement link"
    if body and title.lower() not in body.lower():
        return "title not found on official page"
    return None


def make_job(source, title, detail_url, text, location="", is_pdf=False, qual_text="", experience=""):
    last = last_date_from(text)
    if not last:
        print(f"  skip (no exact last date on official page): {title} {detail_url}")
        return None
    if last < TODAY:
        return None
    job = {
        "id": abs(hash(detail_url)) % 10_000_000,
        "title": title.strip()[:160],
        "department": source["name"],
        "jobType": source["jobType"],
        "areaScope": area_from_location((location + " " + title), source.get("areaScope", "Pakistan")),
        "areaNote": location.strip()[:160],
        "minQualification": guess_qualification(qual_text or text),
        "qualificationNote": (qual_text + ((" · Experience: " + experience) if experience else ""))[:220],
        "ageMin": None, "ageMax": None,
        "posts": "", "fee": "", "documents": "",
        "applyMethod": ("Read the official advertisement PDF; the application method is given in it."
                        if is_pdf else "Apply online on the official website."),
        "applyUrl": None if is_pdf else detail_url,
        "adPdfUrl": detail_url if is_pdf else None,
        "lastDate": last.isoformat(),
        "postedAt": TODAY.isoformat(),
        "sourceName": f"{source['name']} official website (crawler, {TODAY.isoformat()})",
        "sourceUrl": detail_url,
        "verified": True,
    }
    problem = validate_job(job, text)
    if problem:
        print(f"  REJECTED ({problem}): {title} {detail_url}")
        return None
    return job


def crawl_indus(source):
    """Indus Hospital portal: list page links JobDetail.aspx?PostId=NNNN."""
    html = fetch(source["url"])
    p = LinkParser(); p.feed(html)
    seen, jobs = set(), []
    for href, text in p.links:
        if "JobDetail.aspx" not in href:
            continue
        url = urllib.parse.urljoin(source["url"], href)
        if url in seen:
            continue
        seen.add(url)
        try:
            detail = fetch(url)
        except Exception as e:
            print(f"  fetch failed {url}: {e}")
            continue
        body = page_text(detail)
        def field(label):
            # Join every line of the section until the next known label,
            # because Indus splits e.g. "Medical Officer / - / Pediatric
            # Emergency Medicine" across three lines.
            labels = ["job position - department", "job position", "experience",
                      "education", "last date", "job description", "location"]
            lines = body.splitlines()
            for i, ln in enumerate(lines):
                if ln.strip().lower() == label.lower():
                    parts = []
                    for nxt in lines[i + 1:]:
                        if nxt.strip().lower() in labels:
                            break
                        if nxt.strip() and nxt.strip() != "-":
                            parts.append(nxt.strip())
                    return " - ".join(parts) if label.lower().startswith("job position") else " ".join(parts)
            return ""
        bad = {"-", "key responsibilities", "jd:", "jd", "job description",
               "responsibilities", "requirements", "qualifications", "job detail"}
        # Official detail page structure: JOB POSITION - DEPARTMENT / EXPERIENCE / EDUCATION / LAST DATE
        title = field("JOB POSITION - DEPARTMENT") or field("JOB POSITION")
        if len(title) < 4 or title.lower() in bad:
            title = text.strip()
        if len(title) < 4 or title.lower() in bad:
            continue  # fragment title — skip, never publish junk
        education = field("EDUCATION")
        experience = field("EXPERIENCE")
        loc = field("Location") or field("Campus") or field("City") or ""
        m = re.search(r"Location:\s*(.+)", body)
        if m and not loc:
            loc = m.group(1).strip()
        if not loc:
            m = re.search(r"-\s*([A-Za-z .]+?)\s+Based\b", title)
            if m:
                loc = m.group(1).strip()
        if not loc:
            # Location often only inside description text (e.g. Karachi)
            for city in ("Karachi","Badin","Sujawal","Tharparkar","Nok Kundi","Muzaffargarh","Rahim Yar Khan","Lahore","Multan","Hyderabad"):
                if city.lower() in body.lower():
                    loc = city; break
        job = make_job(source, title, url, body, loc,
                       qual_text=education, experience=experience)
        if job:
            jobs.append(job)
    return jobs


JOB_WORDS = ("job", "career", "vacanc", "advertisement", "apply", "recruit",
             "hiring", "position", "opening", "bps-", "pps-")


def crawl_generic(source):
    """Generic official careers page: follow job-looking links, read details."""
    html = fetch(source["url"])
    p = LinkParser(); p.feed(html)
    base_host = urllib.parse.urlparse(source["url"]).netloc
    seen, jobs = set(), []
    for href, text in p.links:
        url = urllib.parse.urljoin(source["url"], href)
        if urllib.parse.urlparse(url).netloc != base_host:
            continue  # official domain only
        hay = (href + " " + text).lower()
        if not any(w in hay for w in JOB_WORDS) or len(text) < 8:
            continue
        if url in seen or url.rstrip("/") == source["url"].rstrip("/"):
            continue
        seen.add(url)
        if len(seen) > 60:
            break
        if url.lower().split("?")[0].endswith((".jpg", ".jpeg", ".png", ".gif", ".webp")):
            continue  # ad image: post name/exact last date cannot be read reliably
        is_pdf = url.lower().split("?")[0].endswith(".pdf")
        try:
            body = fetch_pdf_text(url) if is_pdf else page_text(fetch(url))
        except Exception as e:
            print(f"  fetch failed {url}: {e}")
            continue
        if not body.strip():
            continue
        job = make_job(source, text, url, body, is_pdf=is_pdf)
        if job:
            jobs.append(job)
    return jobs


CRAWLERS = {"indus_portal": crawl_indus, "generic_links": crawl_generic}


def main():
    sources = json.loads(SOURCES.read_text())["sources"]
    inst_file = ROOT / "crawler" / "institutions.json"
    if inst_file.exists():
        known = {s["url"] for s in sources}
        for inst in json.loads(inst_file.read_text())["institutions"]:
            if inst.get("crawl") and inst.get("officialUrl") and inst["officialUrl"] not in known:
                sources.append({"name": inst["name"], "type": "generic_links",
                                "url": inst["officialUrl"], "jobType": inst["jobType"],
                                "areaScope": inst.get("areaScope", "Pakistan")})
                known.add(inst["officialUrl"])
    data = json.loads(JOBS.read_text()) if JOBS.exists() else {"jobs": []}
    existing = data.get("jobs", [])

    # drop expired
    kept = [j for j in existing
            if (not j.get("lastDate") or j["lastDate"] >= TODAY.isoformat())
            and j.get("title", "").strip().lower() not in JUNK_TITLES
            and not j.get("title", "").strip().lower().startswith(JUNK_PREFIXES)
            and len(j.get("title", "").strip()) >= 4
            and len(j.get("title", "").strip()) <= 100
            and not (j.get("title", "").strip().endswith(".")
                     and len(j.get("title", "").strip()) > 55)]
    print(f"existing {len(existing)}, kept after expiry {len(kept)}")

    by_url = {j.get("applyUrl") for j in kept if j.get("applyUrl")}
    by_key = {(j["title"].lower(), j["department"].lower()) for j in kept}
    added = 0
    for source in sources:
        fn = CRAWLERS.get(source["type"])
        if not fn:
            continue
        print(f"== {source['name']} ({source['url']})")
        try:
            found = fn(source)
        except Exception as e:
            print(f"  source failed: {e}")
            continue
        print(f"  open postings with exact last date: {len(found)}")
        for job in found:
            key = (job["title"].lower(), job["department"].lower())
            # Fresh official crawl replaces the older copy of the same posting,
            # so corrected title/qualification/area overwrite earlier mistakes.
            kept[:] = [j for j in kept
                       if j.get("applyUrl") != job["applyUrl"]
                       and j.get("sourceUrl") != job["sourceUrl"]]
            if key in by_key and job["applyUrl"] not in by_url:
                # same title+department from a different URL: keep both only if areas differ
                if any((j["title"].lower(), j["department"].lower()) == key
                       and j.get("areaNote", "") == job.get("areaNote", "") for j in kept):
                    continue
            kept.append(job)
            by_url.add(job["applyUrl"]); by_key.add(key)
            added += 1
    EN_FIX = {
        "har post ki tadad ad me nahi di gayi": "number of posts per title not given in the advertisement",
        "KP ke tamam districts me posts": "Posts in all districts of KP",
        "Punjab ke 17 districts": "17 districts of Punjab",
        "Bachelor degree + kam az kam 2 saal banking tajurba": "Bachelor degree + at least 2 years banking experience",
        "Khushhali Bank official careers portal ki listing, EngineerAlerts par report": "Khushhali Bank official careers portal listing, reported on EngineerAlerts",
        "tajurba": "experience", "waghera": "etc.", "lazmi": "required",
        "har post ki shart portal par hai": "each post requirement is on the portal",
        "Lahore aur Islamabad": "Lahore and Islamabad",
        "Sukkur ke liye": "for Sukkur",
        "Har post ki qualification alag hai": "Each post has its own qualification",
        "Har post ki shart alag hai": "Each post has its own requirement",
        "fresh graduates bhi apply kar sakte hain": "fresh graduates may also apply",
        "ya mutaliqa": "or related", "umar": "age", "saal": "years",
        "ke tamam districts": "all districts", "ke liye": "for",
        "ki scanned copies": "scanned copies", "jahan lazmi hai": "where required",
        "SESSI ki official website": "SESSI official website",
        "hospitals/circles me": "in hospitals/circles",
        "cover letter ke saath": "with cover letter",
        "Pithoro aur Kunri": "Pithoro and Kunri",
        "Bachelor se Master tak, har post ki degree alag": "Bachelor to Master, each post has its own degree",
        "Zyada tar technician posts": "Most technician posts",
        "Sirf Punjab ke un districts ke domicile walo ke liye jahan posts hain": "Only for domicile holders of Punjab districts where posts are available",
        "Junior Clerk sirf usi district ke domicile walo ke liye": "Junior Clerk only for domicile holders of that district",
        "Programme Officer ke liye 4 saal tajurba": "4 years experience for Programme Officer",
        "Development Studies me": "in Development Studies",
        "corrigendum ke mutabiq": "as per corrigendum",
        "relaxation categories ke liye 30 tak": "up to 30 for relaxation categories",
    }
    for job in kept:
        for k, v in list(job.items()):
            if isinstance(v, str):
                for a, b in EN_FIX.items():
                    v = v.replace(a, b)
                job[k] = v
    kept.sort(key=lambda j: (j.get("lastDate") or "9999", j["title"]))
    out = {"updated": TODAY.isoformat(), "jobs": kept}
    JOBS.write_text(json.dumps(out, ensure_ascii=False, indent=1))
    govt = sum(1 for j in kept if j["jobType"] == "govt")
    print(f"done: {len(kept)} jobs ({govt} govt, {len(kept)-govt} private), {added} new")


if __name__ == "__main__":
    sys.exit(main())
