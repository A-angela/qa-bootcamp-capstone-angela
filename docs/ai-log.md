# AI log

## How I used AI

I used AI to help me:

- Summarise the three-day capstone instructions.
- Identify and organise all sections marked `[SUBMIT]`.
- Clarify what belongs in the test plan, README, defects report, and release recommendation.
- Format my scenario table with separate Method, Status, and Evidence / defect columns.
- Improve the wording and structure of my README.
- Draft my release recommendation.

AI did not run my tests or decide the actual test results. I performed the automated and manual testing myself and recorded the results based on my own evidence.

## How I checked the AI's suggestions

I compared AI's suggestions with the capstone instructions and my own test results. I checked that:

- The automated scenarios were recorded as automated.
- The manual scenarios were recorded as manual.
- Failed tests were linked to defect reports.
- Skipped scenarios included a reason.
- The release recommendation was based on the test evidence and remaining risks.
- The final documents matched the work completed in my repository.

## An example of correcting AI

AI initially suggested that screenshots should be uploaded to the deliverables page and linked from the test plan. I checked the capstone instructions and found that they only required a screenshot or link as evidence in `docs/test-plan.md`. The instructions did not specifically require screenshots to be uploaded to the deliverables page, so I corrected the approach and followed the written guideline.

## What I accepted from AI

I accepted AI's help with:

- Organising the scenario table.
- Separating test method from test status.
- Improving the structure of the README.
- Structuring the release recommendation.
- Making the documentation clearer and easier to review.

## What I did not accept without checking

I did not accept AI-generated test results, defect conclusions, or release decisions without checking them against my own test execution and evidence.

The final test results were based on my work:

- TS-01: Automated and passed.
- TS-03: Automated and failed; defect recorded.
- TS-07: Automated and passed.
- TS-02, TS-06, TS-08, and TS-14: Tested manually and passed.
- The remaining scenarios were skipped because of time limitations.

## How I will use AI in future QA work

I will use AI to help generate ideas, review test coverage, improve documentation, and suggest edge cases. I will verify its suggestions against the requirements, product-owner answers, test results, my own intuition and other reliable evidence before using them.

I will not treat AI output as proof that a feature works. I will remain responsible for deciding what to test, checking the results, reporting defects, and making release recommendations.