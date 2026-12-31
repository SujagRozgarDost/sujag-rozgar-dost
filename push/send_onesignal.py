import json, os, urllib.request
app_id = os.environ["ONESIGNAL_APP_ID"]
api_key = os.environ["ONESIGNAL_API_KEY"]
with urllib.request.urlopen("https://sujagrozgardost.github.io/sujag-rozgar-dost/jobs.json") as r:
    data = json.load(r)
import datetime
today = datetime.date.today().isoformat()
jobs = [j for j in data.get("jobs", []) if str(j.get("lastDate","")) >= today]
recent = ", ".join(j["title"] for j in jobs[:3])
payload = {
    "app_id": app_id,
    "included_segments": ["Subscribed Users"],
    "headings": {"en": "Sujag Rozgar Dost — Every Job, On Time"},
    "contents": {"en": f"{len(jobs)} jobs are open. Recent: {recent}"},
    "url": "https://sujagrozgardost.github.io/sujag-rozgar-dost/",
}
req = urllib.request.Request(
    "https://api.onesignal.com/notifications",
    data=json.dumps(payload).encode(),
    headers={"Content-Type": "application/json", "Authorization": f"Key {api_key}"},
    method="POST",
)
with urllib.request.urlopen(req) as r:
    print(r.status, r.read().decode()[:300])
