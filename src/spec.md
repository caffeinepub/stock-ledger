# Specification

## Summary
**Goal:** Provide shop owners an inventory and sales tracking app with per-owner data isolation and monthly/yearly printable reports.

**Planned changes:**
- Create a Motoko backend domain model for items, stock adjustments/restocks, and sales records; persist data in stable storage and scope all data to the caller (shop owner).
- Add backend APIs to manage items, record sales (prevent stock below zero), record adjustments/restocks with reasons, and fetch monthly/yearly reporting summaries.
- Build React UI pages to add/manage items, view item details with current stock, and record sales and stock adjustments with validation and clear errors.
- Add reporting pages for monthly and yearly views with month/year filters, per-item totals sold, ending stock, and overall totals.
- Implement print-optimized report layouts (print CSS) with a Print action that prints only the report content and includes a header (shop owner, period, generated date).
- Apply a consistent, clean, high-contrast, paper-friendly visual theme with neutral colors (avoid blue/purple as primary accents) and readable tables.

**User-visible outcome:** Users can manage items and stock, record sales and adjustments, view monthly/yearly sales and stock reports with totals, and print clean, formatted reports for selected periods.
