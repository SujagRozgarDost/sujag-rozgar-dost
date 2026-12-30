# Sujag Rozgar Dost

**Pakistan government and private job alerts — sarkari naukri ki khabar, waqt par, bina CNIC, bina jhanjhat.**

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
