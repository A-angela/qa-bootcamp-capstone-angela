# QA Bootcamp Campstone

This project contains automated and manual tests for the product search, filtering, sorting, and product-listing functionality of the Practice Software Testing website.

- TypeScript
- Playwright (UI testing)
- Postman (API testing)
- The Toolshop REST API

## Setup

Run these steps in order from a terminal.

1. Clone the repo and open the folder:

   ```bash
   git clone <repo-url>
   ```

2. Install the dependencies:

   ```bash
   npm install
   ```

3. Install the Chromium browser for Playwright:

   ```bash
   npx playwright install chromium
   ```

4. Copy `.env.example` to `.env`:

   ```bash
   cp .env.example .env
   ```

   `.env` already contains the Toolshop website URL (`TOOLSHOP_URL`) and the Toolshop API URL (`TOOLSHOP_API_URL`). Only change them if your trainer gives you different URLs.

5. Check that your setup works:

   ```bash
   npm run check
   ```

   This sends a GET request to the Toolshop API's `/products` endpoint (no login needed). If everything is set up correctly, it prints your Node version, the HTTP status (200), the number of products, and a last line that says `PASS`.

## How to run the tests
```bash
npm ci
```

```bash
npx playwright install chromium
```

```bash
npm test
```

## Test Coverage

### Automated Tests
The following scenarios were automated:
- TS-01: Search for matching products — Passed.
- TS-03: Compare UI and API search results — Failed; defect documented in docs/defects.md.
- TS-07: Test price-range boundaries through the API — Passed.

### Manual Tests Completed
The following scenarios were tested manually:
- TS-02: Search using different capitalisation — Passed.
- TS-06: Filter by a valid price range — Passed.
- TS-08: Combine category and price filters — Passed.
- TS-14: Review the appearance and usability of the price-range slider — Passed.

### Scenarios not covered
The following scenarios were not tested because of time limitations:
- TS-04: Filter by one or multiple categories.
- TS-05: Change and clear a category filter.
- TS-09: Sort products by name.
- TS-10: Sort products by price.
- TS-11: Compare combined UI filters with the API.
- TS-12: Check that the search, filter, price-range, and sort controls are easy to understand.
- TS-13: Check whether category assignments make sense.
These untested scenarios represent remaining coverage gaps and should be considered when assessing the release risk.

## Known defects
The automated UI/API comparison for TS-03 identified a possible defect where the UI and API search results do not match as expected.
The full defect report, including the reproduction steps, expected result, actual result, evidence, and severity, is available in: `docs/defects.md`

## Folders

| Folder     | What it is for |
|------------|----------------|
| `tests/`   | Playwright tests. Automated tests for the test scenarios. |
| `scripts/` | Helper scripts. `check.ts` checks your setup and is run by `npm run check`. |
|`pages/`    | Page objects. Page object `HomePage` for the locators |
