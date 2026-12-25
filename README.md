# Contract Compass

*From site work to payment.*

A simple app for contract administrators on construction projects. Every item (a site work report, a delivered material, a new rate, a payment application) has a stage, a checklist, a clear next step and the person it is waiting for.

**Open it:** https://omid021eghbali.github.io/contract-compass/ (English and Persian, free, works offline)

## What it does

- **Tenders:** from the invitation to the result, with deadline warnings. A won tender moves its quantities to the project.
- **Work orders, site work reports, measurement records, materials on site, new rates / variations, payment applications, subcontractor prices:** each with its own stages.
- **Quantities:** contract, executed, claimed and *not claimed yet*, for every discipline. 19 ready-made disciplines (electrical, mechanical, civil, roads, water, oil and gas, instrumentation ...) and your own.
- **Not claimed yet:** one page with the work that is done but not in a payment application.
- **Price analysis:** labour, equipment, material and transport, with quantity build-up, price adjustment per invoice period and a check of the subcontractor's price.
- **Income and cost (for the contractor):** contract income against the subcontractor's price, both on the contract base, so you see profit or loss per item. For the contractor only: reports for the client do not show it.
- **Price adjustment indexes:** your own numbers. Attach the official PDF and tap the number in it.
- **Reports:** whole project or one discipline, as a one-page PDF or Excel.
- **Paste from Excel** into every working table.
- **Contract words:** FIDIC, NEC4, YSE 1998 (Finland), AB 04 / ABT 06 (Sweden), AIA (USA), CCDC 2 (Canada), Iran, or your own words. The app changes words only; it does not give legal advice.

## Your data

Everything stays on your own device. Make a backup regularly in Settings.

## Files

`config.js` stages and checklists · `contracts.js` contract words and disciplines · `tables.js` working tables and calculations · `app.js` the app · `xlsx.js` Excel writer · `pdfpick.js` picks a number from a PDF

Made by Omid Eghbali · Tampere, Finland
Font: Vazirmatn (SIL Open Font License) · PDF reader: PDF.js by Mozilla (Apache License 2.0, `pdfjs-LICENSE.txt`)
