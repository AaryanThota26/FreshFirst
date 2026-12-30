# FreshFirst

FreshFirst is a small, browser-based kitchen inventory dashboard. It helps households prioritize food by its recorded expiry date.

**Live app:** https://aaryanthota26.github.io/FreshFirst/

## Features

- Add, edit and remove food items with quantity, category and expiry date.
- See counts for all items, items due within three days and items past their date.
- Search by name or category, filter by status and view items in expiry order.
- Undo the most recent change and optionally load sample items.
- Store inventory in the current browser on the current device.

## Run locally

Requirements are Node.js 20+ for tests and Python 3 for the local server.

1. Clone the repository and open its root directory.
2. Run `npm test` to run the automated tests.
3. Run `npm start` and open http://127.0.0.1:8000.
4. Use **Add food** or **Load sample items** to explore the dashboard.

No package installation is required. Opening index.html directly may prevent JavaScript modules from loading, so use the local server.

## Deployment

The GitHub Actions workflow tests changes and publishes the static app to GitHub Pages on pushes to main. In repository Settings → Pages, choose **GitHub Actions** as the source before the first deployment. The deployment job reports the live URL.

## Design and limitations

The app uses native HTML, CSS and JavaScript modules. Calendar calculations use local dates and UTC day arithmetic to avoid daylight-saving offsets. Inventory is stored in localStorage and is not synchronized across devices. Clearing browser data removes it. Expiry reminders are organizational aids and do not determine whether food is safe to eat.

The root-level report.md and report-preview.png are retained from a separate HMS Medico bounty exercise and are excluded from the deployed app.
