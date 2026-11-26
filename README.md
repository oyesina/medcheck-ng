# MedCheck NG

A free, mobile-first web app that helps everyday buyers in Nigeria check a medicine before they take it.

Built for the **Data Appreciation** series by Oyesina Oyerinde, alongside the article
[The Fake Drug Supply Chain: How Data Can Separate Medicine from Poison](https://medium.com/@oyesinaoyerinde/the-fake-drug-supply-chain-how-data-can-separate-medicine-from-poison-44c430646b88).

## What it does

1. **Check**: type a NAFDAC registration number (e.g. `A4-4289`) or a medicine name and see what that number is registered for: name, strength, form, pack size, company, status and registration expiry.
2. **Scan**: point the phone camera at the NAFDAC number on the pack (or use a photo). Text is read on the phone itself, and nothing is uploaded.
3. **Does the pack match?** Three quick questions compare the pack in your hand with the NAFDAC record. A mismatch is a strong warning sign, because fakers copy real numbers.
4. **Warning signs**: a checklist of things to look for on the pack.
5. **Report**: links to NAFDAC's official substandard/falsified report form and toll-free line, plus a ready-made report message.

"Not found" never means "fake": NAFDAC notes that some registered products are not yet visible online.

## Data

A copy of the public [NAFDAC Green Book](https://greenbook.nafdac.gov.ng/) (9,144 registered products, copied 26 Nov 2026) in `data/greenbook.json`.
The app shows the copy date and links every result to the live Green Book. This is an independent project, not an official NAFDAC product.

## Tech

- Single-page web app, installable to the home screen (PWA), works offline after the first visit.
- No accounts, no ads, no tracking, no server.
- On-device text reading by [Tesseract.js](https://github.com/naptha/tesseract.js) (Apache-2.0), bundled in `vendor/tesseract/`.

## Run locally

```
python3 -m http.server 8000
```
then open http://localhost:8000. (Camera access needs `https` or `localhost`.)

## Status

Weekend-build prototype. Not yet tested with real users or reviewed by NAFDAC or a pharmacist. English only.
