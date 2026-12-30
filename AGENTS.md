# FreshFirst contributor guide

FreshFirst is a dependency-free, browser-based food inventory and expiry tracker.

## Development
- Run `npm test` with Node.js 20 or newer.
- Run `npm start` with Python 3 available, then open http://127.0.0.1:8000.
- Keep date and inventory rules in `src/core.js` and DOM behavior in `src/app.js`.
- Preserve browser-local storage and avoid adding analytics or external data requests.
- Add tests for changes to validation, date calculations and filtering.

## Delivery
- The Pages workflow publishes only index.html, styles.css and src/.
- Keep credentials and personal inventory data out of the repository.
- The report files at the repository root belong to the separate HMS Medico bounty.
