# Crawler system — standing rules

This system runs by itself. Nobody should have to ask for a crawl.

- **Schedule:** GitHub Actions runs `crawl.py` twice daily, 9:00 AM and
  7:00 PM PKT, and commits any job changes to `jobs.json`. The live app
  updates automatically from that commit.
- **Sources:** `sources.json` holds official employer/commission websites
  only (Indus Hospital portal, PPHI, NJP, FPSC, SPSC, PPSC, KPPSC, BPSC,
  STS, NTS, ETEA, hospitals, banks, NGOs, company career pages).
  To cover a new employer, add ONE entry there — no code change needed
  for a normal careers page (`generic_links`); portals with detail pages
  like Indus get a named parser in `crawl.py`.
- **Authenticity rules:** a job enters the app only if its exact last date
  is readable on the official page; applyUrl is always on the official
  domain; expired jobs are removed; duplicates are dropped. Nothing is
  invented, and third-party job blogs are never sources.
- **Failure handling:** if a run fails, the workflow opens a GitHub issue
  automatically. A source that changes its page layout is fixed by editing
  its entry/parser once — the schedule never needs re-asking.
- **Growth:** new official sources (local hospitals, schools, companies,
  district departments) should be added to `sources.json` whenever found,
  so coverage keeps widening on its own.
- **Official sources only (owner's rule, 2026-12-30):** third-party job
  blogs/aggregators are not used at all — not even to spot announcements.
  Every job, detail and link in the app comes from the employer's or
  commission's own official website. A listing without an official apply
  page or official advertisement PDF does not enter the app.

## Indeed rule (Sheeraz, 2026-12-30)
Indeed is a signal only, never a source. If a new employer/department is
spotted there, find its official website, add that official source to
sources.json/institutions.json, and take jobs only from the official page.
No Indeed listing, link, or detail ever enters jobs.json.

## No-mistakes rule (2027-01-01)
- Every post is its own listing with its own exact last date from the official page, even when the apply page is shared. Grouped listings ("waghera", "33 posts") are rejected by the validation gate.
- Job details are full English; Roman Urdu in applyMethod/documents/fee is rejected.
- Section headings (Job Summary, Key Responsibilities) are not post names.
