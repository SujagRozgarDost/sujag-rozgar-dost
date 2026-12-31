#!/usr/bin/env python3
"""Daily free push via Firebase FCM. Reads tokens from Firestore,
sends one recent-jobs notification. Secret: FIREBASE_SERVICE_ACCOUNT (JSON)."""
import json, os, sys, urllib.request, datetime
import google.auth.transport.requests
from google.oauth2 import service_account

PROJECT = "sujag-rozgar-dost"
info = json.loads(os.environ["FIREBASE_SERVICE_ACCOUNT"])
creds = service_account.Credentials.from_service_account_info(
    info, scopes=["https://www.googleapis.com/auth/firebase.messaging",
                  "https://www.googleapis.com/auth/datastore"])
creds.refresh(google.auth.transport.requests.Request())
H = {"Authorization": "Bearer " + creds.token, "Content-Type": "application/json"}

def req(url, data=None, method=None):
    r = urllib.request.Request(url, data=json.dumps(data).encode() if data else None,
                               headers=H, method=method or ("POST" if data else "GET"))
    with urllib.request.urlopen(r, timeout=30) as resp:
        return json.loads(resp.read() or b"{}")

# recent open jobs
with urllib.request.urlopen(
    "https://sujagrozgardost.github.io/sujag-rozgar-dost/jobs.json", timeout=30) as resp:
    jobs = json.loads(resp.read()).get("jobs", [])
today = datetime.date.today().isoformat()
open_jobs = [j for j in jobs if str(j.get("lastDate","")) >= today]
recent = sorted(open_jobs, key=lambda j: str(j.get("postedAt","")), reverse=True)[:3]
title = "Sujag Rozgar Dost — Every Job, On Time"
body = f"{len(open_jobs)} jobs are open. Recent: " + ", ".join(j["title"] for j in recent)

# tokens from Firestore
docs = req(f"https://firestore.googleapis.com/v1/projects/{PROJECT}/databases/(default)/documents/tokens?pageSize=1000")
tokens = [d["fields"]["token"]["stringValue"] for d in docs.get("documents", [])
          if d.get("fields", {}).get("token")]
print(f"tokens={len(tokens)} open_jobs={len(open_jobs)}")
sent = failed = 0
for token in tokens:
    try:
        req(f"https://fcm.googleapis.com/v1/projects/{PROJECT}/messages:send",
            {"message": {"token": token,
                         "notification": {"title": title, "body": body},
                         "data": {"url": "https://sujagrozgardost.github.io/sujag-rozgar-dost/"},
                         "webpush": {"fcm_options": {"link": "https://sujagrozgardost.github.io/sujag-rozgar-dost/"}}}})
        sent += 1
    except Exception as e:
        failed += 1
        print("send failed:", e)
print(f"sent={sent} failed={failed}")
