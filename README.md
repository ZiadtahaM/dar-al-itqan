# دار الإتقان — نموذج موقع معهد قرآن ولغة عربية

Static site, no build step. Open `index.html` or serve the folder.

- Arabic-first, RTL (`dir="rtl"`, `lang="ar"`), Arabic-Indic numerals in copy with `<bdi dir="ltr">` on phone numbers and digit groups.
- Fonts: Amiri (display) + IBM Plex Sans Arabic (UI), loaded from Google Fonts with local Noto Naskh / Noto Sans Arabic fallbacks.
- No photographs. The hero texture is a CSS data-URI SVG of an eight-point girih star.
- Booking path: the enrollment form validates client-side, then opens a prefilled WhatsApp message (or a mailto) to the admissions line. No backend needed.
- Replace before real use: the phone number, email, address, all prices, and the enrollment WhatsApp number in `script.js`.

Demo disclaimer sits in the footer of every page; credit line links to Ziad Taha's portfolio.
