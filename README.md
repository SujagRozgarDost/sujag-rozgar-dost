# Sujag Rozgar Dost

**Pakistan government and private job alerts — on time, no CNIC, no hassle.**

A free, open-source PWA that shows government and private jobs from all over
Pakistan (federal + all provinces), matched to your qualification and area.

## Privacy first
This app **never asks for official or sensitive data**: no CNIC number, no
date of birth, no domicile/PRC numbers, no document uploads, no passwords,
no bank details. Your profile and short CV stay only on your own phone.

## Features
- All Jobs with true counts: Government / Private / Matched filters
- Keyword search + region filters (Federal, Sindh, Punjab, KP, Balochistan, AJK, GB)
- Exact last dates, fee, documents checklist, how to apply
- **Apply Now goes only to the official apply page** — never a third-party
  blog. Paper/walk-in jobs open the official advertisement PDF where available.
- Three languages: English (default), Sindhi, Roman Urdu
- Short CV manager (copy / print to PDF), saved & applied tracking
- Notifications setup with closing-date reminders

## How jobs are updated
Jobs live in `jobs.json` and are refreshed daily from official sources:
National Job Portal, FPSC, SPSC, PPSC, KPPSC, BPSC, Sindh Job Portal, STS,
NTS, ETEA, government departments, universities, hospitals, banks, NGOs and
company career pages. Third-party sites are used only to spot announcements;
every listing is verified against its official source before it is added.

## Run locally
Open `index.html` through any static server, e.g. `python3 -m http.server`.

## License
MIT — free for everyone.

## Self-running crawler (official sources only)
GitHub Actions crawls official employer/commission websites twice daily
(9 AM and 7 PM PKT): Indus Hospital portal, PPHI, National Job Portal, FPSC,
SPSC, PPSC, KPPSC, BPSC, STS, NTS, ETEA, universities, hospitals, banks,
NGOs and the institutions database (`crawler/institutions.json` — government,
semi-government and private employers, district by district, all Sindh
cities covered in `crawler/districts.json`). Third-party job blogs are never
used, not even for discovery. A job enters only with an exact last date read
from the official page; expired jobs are removed automatically.

## Stores
Free distribution: GitHub Pages (live PWA), GitHub Releases (APK),
F-Droid and Amazon Appstore (in preparation — see `playstore/` and
`fastlane/`). Privacy policy: privacy.html.
