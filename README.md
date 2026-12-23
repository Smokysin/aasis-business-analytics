# AAsis Business Analytics Dashboard

A responsive business intelligence demonstration built with React, Vite and Recharts. The workspace presents financial performance, sales activity and calculated insights using fictional reporting data.

## Screenshots

### Desktop overview

![AAsis desktop overview](image/desktop/Screenshot%202026-12-23%20181118.png)

### Transactions and business insights

![AAsis transactions and insights](image/desktop/Screenshot%202026-12-23%20181150.png)

### Analytics

![AAsis analytics view](image/desktop/Screenshot%202026-12-23%20181213.png)

### Mobile overview

<img src="image/mobile-v/Screenshot%202026-12-23%20182110.png" alt="AAsis mobile overview" width="320">

## Features

- Overview with revenue, net profit, orders and new-customer metrics
- Reporting periods of 3, 6 and 12 months with comparisons against the preceding period
- Interactive revenue and expense charts and monthly order volumes
- Searchable transaction sample with status indicators
- Analytics, sales, customer and product views
- Responsive navigation and a print-friendly report

## Run locally

Install Node.js and npm, then open a terminal in the project folder.

~~~powershell
npm install
npm run dev
~~~

Open http://localhost:4500/ in your browser.

## Project checks

~~~powershell
npm test
npm run lint
npm run build
~~~

## Live demo

The GitHub Pages workflow runs the calculation tests and lint checks, builds the
dashboard, and publishes it from the main branch.

To publish, open the repository's Settings, then Pages. Under Build and
deployment, select GitHub Actions as the source. Push the workflow to main or
run "Publish dashboard to GitHub Pages" from the Actions tab.

Once the deployment succeeds, open https://smokysin.github.io/aasis-business-analytics/

## Implementation

React manages navigation, reporting periods and search. Recharts renders the interactive charts, Lucide React supplies icons, and CSS handles responsive and print layouts. The fictional records and calculation helpers are in src/data.js.

The monthly records are aggregate demonstration figures for 2025 and 2026. The transaction table is a smaller illustrative sample and does not represent every order. Net profit is revenue less expenses. Profit margin is net profit divided by revenue. New customers are summed across the selected months.

## Portfolio notes

This independent demonstration explores financial calculations, interactive visualisations and responsive business reporting. All names and figures are fictional.


## Copyright

© 2026 Bakarr. All rights reserved. See LICENSE for usage terms. Third-party components retain their respective licences.


