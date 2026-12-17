# Contract Compass

A simple roadmap app for **contract administrators** on construction projects.

Every item (a site work report, a delivered material, a new rate, a payment application) has a **stage**, a **checklist of documents**, a clear **next step** and a **"Send to AI"** button that shares the item details and its files with Claude or ChatGPT.

Built from real contract-administration work on a large seawater desalination project (main contractor side).

## Tracks

| Track | Stages |
|---|---|
| Site work reports | With site engineer → Signed → Measurement record prepared → In payment application |
| Materials on site | Delivered → Delivery documents → QC inspection → Claim prepared → In payment application |
| New rates / variations | In preparation → Submitted (↩ returned with comments) → Approved on site → Awaiting notification → Notified by client |
| Payment applications | In preparation → Supporting documents → Consultant → Project manager → Client → Paid |

## Features

- "Ball in court" on every item: us, site engineer, consultant, project manager or client
- Warnings for items waiting too long in one stage
- A site work report with work outside the drawings creates a variation item automatically
- New-rate summary by discipline and stage
- Claimed / consultant / project manager / client / paid amounts, with the reduction to re-claim
- Attach PDFs, photos and Excel files to any checklist item
- Works offline, installs on iPhone and Android ("Add to Home Screen")
- Data stays on your own device; backup and restore from Settings

## Customise

All tracks, stages, checklists and AI prompts are in [`config.js`](config.js). Edit them to match your contract.

## Use it

https://omid021eghbali.github.io/contract-compass/

---
Made by [Omid Eghbali](https://www.linkedin.com/in/eghbali-omid/) · Tampere, Finland
