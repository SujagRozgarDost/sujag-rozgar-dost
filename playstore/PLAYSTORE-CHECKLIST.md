# Play Store upload — regulations checklist (Sujag Rozgar Dost)

## Account (owner must do)
- [ ] Google Play Developer account — one-time US$25 fee (Google charges
      this; there is no free route to publish on Play Store)
- [ ] Identity verification in Play Console (Google requires it)
- [ ] Developer name, support email: sujagmuashro@gmail.com

## App package (prepared here)
- [x] PWA live on GitHub Pages with manifest, service worker, icons 192/512
- [ ] Wrap as Android App Bundle (.aab) via PWABuilder/Bubblewrap (Trusted
      Web Activity) — free, uses the live PWA; needs the signing key kept safe
- [ ] Digital Asset Links file (.well-known/assetlinks.json) with the
      signing certificate fingerprint, hosted on the Pages site
- [ ] Target API level: meet Google's current requirement at upload time

## Store listing (prepared in store-listing.md)
- [x] App name, short/full description, category, tags
- [x] Privacy policy page (privacy.html) — required URL
- [ ] Screenshots: at least 2 phone screenshots (jobs list, filters, CV)
- [ ] Feature graphic 1024x500 with SRD logo
- [ ] App icon 512x512 (logo.png ready)

## Policy declarations (Play Console forms)
- [ ] Data safety: No data collected/shared (profile stays on device)
- [ ] Content rating questionnaire: Everyone
- [ ] Target audience: 14+ ; not designed for children
- [ ] Ads declaration: No ads
- [ ] Government app declaration: NOT a government app — independent jobs
      information service; descriptions must not imply official affiliation
- [ ] News app declaration: No (jobs aggregator from official sources)

## Before submit
- [ ] Test the .aab on a real phone (install, offline, notifications)
- [ ] Confirm every Apply link is official (crawler rule)
- [ ] Keep signing key + passwords in secure storage, never in chat/repo
