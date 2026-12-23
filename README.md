# AAsis Business Analytics Dashboard

A responsive business intelligence demonstration built with React, Vite and Recharts. The workspace presents financial performance, sales activity and calculated insights using fictional reporting data.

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
npm run lint
npm run build
~~~

## Implementation

React manages navigation, reporting periods and search. Recharts renders the interactive charts, Lucide React supplies icons, and CSS handles responsive and print layouts. The fictional records and calculation helpers are in src/data.js.

The monthly records are aggregate demonstration figures for 2025 and 2026. The transaction table is a smaller illustrative sample and does not represent every order. Net profit is revenue less expenses. Profit margin is net profit divided by revenue. New customers are summed across the selected months.

## Portfolio notes

This independent demonstration explores financial calculations, interactive visualisations and responsive business reporting. All names and figures are fictional.


## Copyright

© 2026 Bakarr. All rights reserved. See LICENSE for usage terms. Third-party components retain their respective licences.
