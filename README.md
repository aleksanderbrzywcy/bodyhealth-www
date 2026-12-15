# bodyhealth-www

Landing BodyHealth (bodyhealthstudio.pl). Statyczny HTML, hosting Netlify (publikacja z gałęzi main).

- Formularz wysyła do Make (scenariusz 8604503) – URL w `js/consent.js` (`BH.WEBHOOK_URL`).
- GA4 i Pixel Meta: identyfikatory w `js/consent.js`, ładują się dopiero po zgodzie (Consent Mode v2).
- `?studio=ostrow` / `?studio=radomsko` ustawia studio w formularzu; UTM-y idą razem z leadem.
