# Free stores — F-Droid + Amazon Appstore (Sujag Rozgar Dost)

## F-Droid (free, open-source store)
- [x] Public source repo with MIT license: github.com/SujagRozgarDost/sujag-rozgar-dost
- [x] Fastlane metadata prepared (fastlane/metadata/android/en-US/)
- [ ] Android app source in repo: F-Droid builds from source, so the TWA
      Android project (Bubblewrap-generated) must be committed to the repo
      with a tagged release (e.g. v1.0.0)
- [ ] Submit inclusion request: gitlab.com/fdroid/rfp (Request For Packaging)
      or merge request to fdroiddata with metadata yml
- [ ] Review takes days to weeks; reviewers check: no proprietary trackers,
      no ads, reproducible build, anti-features none
- Note: app loads jobs.json from GitHub Pages (network feature, declare it)

## Amazon Appstore (free developer account)
- [ ] Create Amazon Developer account (owner): developer.amazon.com
      — free; identity/tax info asked even for free apps (owner must enter)
- [ ] Upload signed APK (same package as GitHub Releases) or AAB
- [ ] Listing: reuse playstore/store-listing.md texts + feature graphic
- [ ] Privacy policy URL: https://sujagrozgardost.github.io/sujag-rozgar-dost/privacy.html
- [ ] Content rating questionnaire, target audience 14+, no ads, no IAP
- [ ] Amazon review usually a few days

## Signing
- One signing key for all stores + GitHub Releases APK. Keep private,
  never commit to repo, never share in chat.
