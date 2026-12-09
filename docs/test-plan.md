## Scope

I will test product search, category filtering, price-range filtering, and product sorting through both the Toolshop UI and API.

For the UI, I will check that:

- Search returns products that match the search term.
- Category filters return products from the selected category or categories.
- Filters can be selected, combined, and cleared correctly.
- Price-range filtering returns products within the selected range.
- Name sorting displays products in the expected alphabetical order.
- Price sorting displays products in the expected price order.

For the API, I will check that:

- The documented search, filter, and sort endpoints and parameters work as expected.
- The API returns the correct products for a search or category filter.
- The API returns products in the requested sort order.
- The UI results agree with the corresponding API results for selected scenarios.

## Exclusions
- Performance testing: Excluded because no response-time target has been provided.
- Out-of-stock behavior: Excluded from this test cycle because it has not yet been defined whether out-of-stock products should appear in search, filtered, or sorted results.
- Invalid inputs and error handling: Excluded from the initial scope because the highest-priority risks identified so far concern result accuracy and sort order.
- Full browser and device compatibility: Excluded because this test cycle focuses on search, filtering, sorting, and UI/API agreement.

## Assumptions
The following assumptions will be used when planning and executing the initial tests. I will confirm them against the product owner’s answers.

- Search should return only products that match the agreed search rule. For the initial tests, I will expect the product name to contain the search term.
- Search should be case-insensitive, so the same term in lowercase, uppercase, or mixed case should return the same products.
- A product should appear only in the category assigned to it. Related products should not be included unless the product data or product owner confirms that classification.
- Selecting multiple categories should return products from any of the selected categories.
- Clearing a category filter should restore the unfiltered product list.
- “A to Z” should display product names in ascending alphabetical order, and “Z to A” should display them in descending alphabetical order.
- “Low to high” should display the lowest-priced products first, and “high to low” should display the highest-priced products first.
- The price used for sorting should be the same price shown to the shopper, unless the product owner defines a different price.
- The UI should display the same products and ordering returned by the corresponding API request.

## Ranked risk table

| Risk | Likelihood | Impact | Why | A test idea |
|---|---|---|---|---|
| Category results include products that do not belong to the selected category | High | Medium | Shoppers may see irrelevant products and lose trust in the filter | Select a category and verify every returned product against the agreed category mapping |
| The price-range filter includes products outside the selected boundaries | Medium | High | Shoppers may see prices they did not request | Test prices exactly at, below, and above the selected minimum and maximum |
| Selecting multiple categories returns incorrect products or excludes valid products | High | Medium | Shoppers may miss products or see products outside their selected categories | Select two categories and confirm that the results match the expected combination rule |
| The UI and API return different category or sort results | Medium | High | The displayed results may not match the data supplied by the API | Send the same category or sort request to the API and compare product IDs, prices, categories, and order with the UI |
| Clearing a category filter does not restore the complete product list | Low | Medium | Shoppers may believe products are unavailable after removing the filter | Apply a category filter, clear it, and compare the results with the original product list |

## Test scenarios

| ID | Scenario | Steps | Expected result | Source of expected result | UI/API | Automate? |
|---|---|---|---|---|---|---|
| TS-01 | Search for matching products | 1. Open the product listing page: https://practicesoftwaretesting.com/.<br>2. Enter `screw` in the search box.<br>3. Press Enter to submit the search.<br>4. Record the product names and result count.<br>5. Check each returned product name. | Products matching the search term are returned. Under the current assumption, each returned product name contains `screw`. | The brief, API documentation, and assumption that search matches product names | UI | Yes |
| TS-02 | Search using different capitalisation | 1. Open the product listing page.<br>2. Search for `wrench` and record the results.<br>3. Search for `WRENCH` and record the results.<br>4. Search for `WrenCH` and record the results.<br>5. Compare the three sets of results. | The same products are returned for each version of the search term. | Assumption that search is case-insensitive | UI | Yes |
| TS-03 | Exclude unrelated search results | 1. Open the product listing page.<br>2. Enter `wrench` in the search box.<br>3. Press Enter to submit the search.<br>4. Record every returned product.<br>5. Check each product name against the search term. | Products unrelated to `wrench` are not returned. | Assumption that search results must match the product name | UI | Yes |
| TS-04 | Compare UI and API search results | 1. Search for `screw` in the UI.<br>2. Record the product IDs, product names, and result count.<br>3. Open Postman.<br>4. Send `GET https://api.practicesoftwaretesting.com/products/search?q=screw`.<br>5. Record the API product IDs, product names, and total count.<br>6. Compare the UI and API records. | The UI and API return the same products and result count. | API documentation and assumption that the UI reflects the API data | UI and API | Yes |
| TS-05 | Filter by one or multiple categories | 1. Open the product listing page.<br>2. Select `Hammer`.<br>3. Record the results.<br>4. Select `Pliers` as an additional category.<br>5. Record the results.<br>6. Check the category of every returned product. | The results contain products from the selected categories only. Products from unrelated categories are excluded. | The brief and assumption about multi-category filtering | UI | Yes |
| TS-06 | Change and clear a category filter | 1. Record the initial product list.<br>2. Select `Hammer` and record the results.<br>3. Replace `Hammer` with `Pliers` and record the results.<br>4. Clear the category selection.<br>5. Compare the final list with the initial list. | Changing the category updates the results. Clearing the category filter restores the unfiltered product list. | Assumption that filters can be changed and cleared | UI | Yes |
| TS-07 | Compare UI and API category results | 1. Open Postman.<br>2. Send `GET https://api.practicesoftwaretesting.com/categories`.<br>3. Record the ID for `Hammer`.<br>4. Send `GET https://api.practicesoftwaretesting.com/products?by_category={hammer_id}`.<br>5. Record the API product IDs and product names.<br>6. Select `Hammer` in the UI.<br>7. Record the UI product IDs and product names.<br>8. Compare the UI and API results. | The UI and API return the same products for the Hammer category. | API documentation and assumption that the UI reflects the API data | UI and API | Yes |
| TS-08 | Filter by a valid price range | 1. Open the product listing page.<br>2. Set the minimum price to `50`.<br>3. Set the maximum price to `100`.<br>4. Apply the price range.<br>5. Record every returned product price.<br>6. Check each price against the selected range. | Every returned product has a price within the selected range of 50 to 100. | The brief, API documentation, and assumption about price-range filtering | UI | Yes |
| TS-09 | Test price-range boundaries | 1. Set the minimum price to `50` and the maximum price to `100`.<br>2. Check whether products priced exactly at `50` are returned.<br>3. Check whether products priced exactly at `100` are returned.<br>4. Check whether products priced below `50` are excluded.<br>5. Check whether products priced above `100` are excluded. | Products priced exactly at the minimum or maximum are included. Products below the minimum or above the maximum are excluded. | Assumption that price-range boundaries are inclusive | UI and API | Yes |
| TS-10 | Combine category and price filters | 1. Select the `Hammer` category.<br>2. Set the minimum price to `50`.<br>3. Set the maximum price to `100`.<br>4. Apply the filters.<br>5. Record every returned product.<br>6. Check each product’s category and price. | Every returned product belongs to the Hammer category and has a price between 50 and 100. | The brief and assumption that filters can be combined | UI | Yes |
| TS-11 | Sort products by name | 1. Open the product listing page.<br>2. Select `Name: A to Z`.<br>3. Record the product names in order.<br>4. Select `Name: Z to A`.<br>5. Record the product names in order.<br>6. Compare each list with the expected alphabetical order. | A to Z displays ascending alphabetical order. Z to A displays descending alphabetical order. | The brief and assumption about sort direction | UI and API | Yes |
| TS-12 | Sort products by price | 1. Select `Price: low to high`.<br>2. Record the displayed prices in order.<br>3. Select `Price: high to low`.<br>4. Record the displayed prices in order.<br>5. Compare both lists with the expected order. | Low to high displays the lowest price first. High to low displays the highest price first. | The brief and assumption about sort direction | UI and API | Yes |
| TS-13 | Compare combined UI filters with the API | 1. Select a category and price range in the UI.<br>2. Record product IDs, names, prices, and result count.<br>3. Send the equivalent documented API request in Postman.<br>4. Record the API response.<br>5. Compare the UI and API records. | The UI displays the same products and values returned by the API. | API documentation and assumption that the UI reflects the API data | UI and API | Yes |
| TS-14 | Check that search, filter, price-range, and sort controls are easy to understand | 1. Open the product listing page.<br>2. Review the search box, category filters, price-range control, and sort control.<br>3. Check whether the labels and available options are clear.<br>4. Use each control and review the displayed results.<br>5. Record any confusing labels, unclear options, or difficult interactions. | The controls, labels, options, and results are clear and easy for shoppers to understand. | The brief: results should be easy to understand | UI | No |
| TS-15 | Check whether category assignments make sense | 1. Open the product listing page.<br>2. Select the `Wrench` category.<br>3. Record the returned products.<br>4. Check whether each product appears to belong to the selected category.<br>5. Note any products, such as spanners, whose classification is unclear.<br>6. Record the unclear classifications for product-owner confirmation. | Products are assigned to categories according to the product owner’s category rules. | My assumption | UI and API | No |
| TS-16 | Check how out-of-stock products are presented | 1. Open the product listing page.<br>2. Apply a search, category filter, or price-range filter.<br>3. Record whether any returned products are out of stock.<br>4. Review how their stock status is displayed.<br>5. Record the result for confirmation with the product owner. | Out-of-stock products are displayed or excluded according to the product owner’s confirmed rule. | My assumption | UI | No |
| TS-17 | Review the appearance and usability of the price-range slider | 1. Open the product listing page.<br>2. Locate the price-range slider.<br>3. Move the minimum-price control.<br>4. Move the maximum-price control.<br>5. Check whether the selected values are visible and understandable.<br>6. Check whether the displayed products update clearly.<br>7. Record any visual or usability problems. | The price-range control is clear, usable, and understandable to shoppers. | The brief: results should be easy to understand | UI | No |


## Test data and environment
# Test data:
- Products containing screw in their names, such as screwdrivers and screws.
- A product containing wrench in its name.
- Products from the Hammer, Pliers, and Wrench categories.
- Products priced below 50, exactly 50, between 50 and 100, exactly 100, and above 100.
- Products with different capitalisation in their names.
- In-stock and out-of-stock products.
- Category IDs obtained from the API’s /categories response.

# Test environment:
Toolshop UI: https://practicesoftwaretesting.com/
Toolshop API: https://api.practicesoftwaretesting.com
Browser: the browser used for the UI exploration

- Testing will be performed in the deployed test environment using the same product data for UI and API comparisons.

## Release criteria
- The feature can be released when the in-scope search, category filtering, price-range filtering, and sorting scenarios pass, and the UI results agree with the API results for the selected comparison scenarios.
- The release should be placed on hold if category filtering returns products outside the selected categories, especially when multiple categories are selected. This is a core accuracy failure because shoppers may see irrelevant products and may not trust or use the filter.
- A release should also be held if the API or UI returns products outside a selected price range, or if the UI and API return different products for the same request. Minor usability observations may be recorded for later improvement, but incorrect product results should block release.