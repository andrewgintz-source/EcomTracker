# ProfitCheck upgrade — November 30, 2026 (Pacific time)

## The easiest explanation to remember
**Enter → Calculate → Plan → Save.**

I improved the calculator to include fees and other expenses. I added tools to test prices and find break-even points. Users can edit, search, filter, and export saved product scenarios.

## What changed
- Added fee percentage, fee per order, and total other expenses.
- Added ROAS (revenue divided by advertising spend), ad cost per order, and break-even ad metrics.
- Added a target-margin price calculator and a what-if price slider.
- Added four overview cards describing saved scenarios, not actual store sales.
- Added editing, saving separate copies, searching, sorting, filtering, and CSV export.
- Added undo for the last delete during the current visit.
- Existing product inputs still work; new fee and expense fields default to zero.
- Results clear after input changes to prevent reading outdated numbers.

## What stayed simple
One webpage. HTML, CSS, JavaScript. Data stays in browser localStorage. GitHub Pages only serves the files. No accounts, APIs, or store integrations.

## Three questions you should be able to answer
1. Why did adding fees lower profit? Fees increase expenses.
2. What does the price slider change? Only price; orders, costs, and ads stay the same.
3. Where do saved products go? Into this browser's localStorage as JSON text.

## Current diagram to practice
This is the upgraded system, not proof of which course week it belongs to.

```mermaid
flowchart TD
  G[GitHub Pages] -->|Website files| F[Product form]
  U[User] -->|Enter inputs| F
  F -->|Calculate in JavaScript| R[Results]
  R -->|Test a price| P[Price planner]
  P -->|Use price| F
  R -->|Save inputs| S[(Browser localStorage)]
  S -->|Read saved inputs| L[Saved scenarios]
  L -->|Edit| F
  L -->|Delete or undo| S
  L -->|Export| C[CSV download]
```

## Checks completed
- Node syntax check and calculation tests in test.js: old-record defaults, cents, fees, zero revenue/ad spend, break-even, input validation, CSV escaping, and 60 target-price combinations.
- Browser preview: example math, save and reload, edit existing record without increasing the count, separate copy, price slider/application, delete and undo, search with no matches, export action, and impossible target margin message.
- Desktop layout inspected. Dedicated phone-size browser testing has not been completed.

## Weekly record
Match this upgrade to the actual course week. Keep earlier weekly diagrams aligned with actual evidence. This document records AI-assisted work, not proof that you already understand it; practice explaining it yourself.
