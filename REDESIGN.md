# Energyminds institutional website redesign
This branch replaces the public-facing website UI while keeping the existing Next.js app, Vercel Analytics, logo, PDF files, and Resend contact endpoint. No new dependencies are required.

## Routes
- / : homepage, performance metrics (dated), market explorer, services, EM-Spark, resources and contact call to action
- /about : history, leadership and client sectors
- /services : service catalogue
- /markets : filterable market product catalogue
- /insights : EM-Spark and external exchange information
- /contact : business enquiry and office information
- /statutory-requirements : licence and monthly Form IV document registration flow

## Running
`npm ci` then `npm run dev`. For a production test use `npm run build` and `npm start`.

Set existing Vercel variables RESEND_API_KEY, FROM_EMAIL and CONTACT_RECIPIENTS (or existing recipient alternatives). The API returns a configuration error rather than pretending to send without them.

## Pre-launch review
- Verify the metrics shown (1.02 BU total and 450 MU green for FY 2026–27 through October, retained from the previous source), leadership, service descriptions, client relationships, addresses and licence documents.
- The EM-Spark card is an illustration, not live market data. The live product is linked. No live exchange prices are fabricated.
- The existing Form IV registration is only an access-request recording workflow. Public PDF URLs and browser local storage are not authentication. If the documents require restricted access, move them to protected storage and implement server-side authorization.
- A tracked .env.local was observed in the existing public repository. Review it privately, remove any sensitive values and rotate exposed credentials if necessary. The redesign does not read or copy that file.
- Use Vercel Preview before merging into main. Submit a test enquiry only with approved test email configuration.
