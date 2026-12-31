# AERIAL X LINK — Official Release Centre

Public-facing release catalogue for AERIAL X LINK.

## Repository boundary

This repository contains the static public catalogue only. It must never contain:
- APKs, checksums, signing keys, certificates or release files
- Customer records, session tokens, payment records or entitlement data
- Service-role keys, JWT signing keys, database passwords or other secrets

The Android application source remains in its separate private repository.

## Customer download policy

The catalogue is public. Installation files are not public assets.

A download is allowed only after the private release service validates:
1. A current, server-issued, short-lived, single-use QR grant.
2. A verified AERIAL X Customer Account.
3. The account's current access entitlement.
4. The requested published version and device compatibility policy.
5. Atomic one-time grant redemption before the protected file is streamed.

A page address, guessed release URL, stale QR, reused QR, direct storage path or unauthenticated request must never return APK or checksum bytes.

Do not put release files in this repository's Pages artifact, a public GitHub Release, or a public storage bucket. The private release service must stream the file from protected storage after authorization. Never place service credentials or signing keys in browser JavaScript.

## AERIAL X LINK 1.1.0 compatibility policy

- App version: 1.1.0 (version code 101).
- Minimum Android version declared by the updated Android build configuration: Android 10 / API 29. The signed release APK still requires a matching production artifact and acceptance verification.
- Base LINK companion profile: 4 GB physical RAM minimum.
- Optional CHASE on-device model profile: 6 GB total RAM and at least 2 GB available RAM before model loading.
- CHASE model files are separate from the base APK; publish their verified download size and storage requirement before enabling that download.
- Current package type: debug/test build. A production release requires a separately signed build and verified release evidence.

A normal mobile webpage cannot reliably read exact physical RAM. Browser memory hints are coarse and must not be treated as device proof. The private release service must fail closed if it cannot validate the device requirement. The Android app must also re-check device compatibility before loading the on-device CHASE model.

## Release architecture

- Public page: static catalogue and release information only.
- Private service: customer authentication, entitlement checks, compatibility checks, QR grant issuance and redemption, rate limits and audit records.
- Storage: protected private storage only.
- QR grant: high-entropy opaque nonce, bound to the customer, version and expiry; one-time atomic redemption.
- Download response: short-lived stream after the server has consumed the grant.
- Network: HTTPS only; do not expose database, container, admin or storage management ports publicly.

Never deploy secrets to hosted GitHub Pages or GitHub Actions. Connect and test the private release service before enabling downloads.

## Companion QR purposes

Installation, phone pairing, file transfer and Wi-Fi connection use separate QR flows and separate validation. Transfer and Wi-Fi QR codes are generated in Companion Workspace, not by this public catalogue.

## Deployment

The GitHub Actions workflow publishes only the `site/` directory to GitHub Pages. The site intentionally keeps downloads disabled until the private release service is connected and tested. No APK or checksum is published here.
