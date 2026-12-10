# Defects

## DEF-001: UI search results are collected before the page finishes loading

**Status:** Open  
**Severity:** To be confirmed  
**Priority:** To be confirmed  
**Related test:** TS-03 - Compare UI and API search results  
**Search term:** `screw`

### Description

After searching for `screw`, the automated test collected nine products from the UI. However, the UI displayed five matching products when checked manually, and the API also returned five products.

### Expected result

The automated test should collect the same five products displayed by the UI and returned by the API.

### Actual result

The automated test collected nine products instead of five. The additional products appeared to be the initial homepage products rather than the search results for `screw`.

### Investigation

Playwright Trace Viewer showed that the product count may have been collected before the search results had finished loading. This could mean that the test read the initial product list instead of the completed search results.

### Possible cause

The test may not be waiting for a reliable indication that the search results have finished loading before collecting the products.

### Suggested next step

Update the test to wait for a reliable search-results indicator, such as the search caption containing `screw` and the completed result list being visible, before collecting the UI product names and IDs. Re-run TS-03 after this change to confirm whether the discrepancy remains.

### Evidence

- Manual UI result count: 5
- API result count: 5
- Automated UI result count: 9
- Search term: `screw`
- Trace Viewer: showed that the page may not have finished loading when the count was collected