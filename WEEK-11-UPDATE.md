# Week 11 update: saved product profit chart

Added December 11, 2026. This is a retrospective explanation of the update, not a change to earlier commit dates.

## What changed and why

I added a chart so users can quickly compare the estimated total profits of saved products. Profits extend right of zero in green and losses extend left in red; each row includes a product name and exact dollar amount.

## How it works

1. The user enters product inputs and clicks Calculate.
2. JavaScript calculates estimated profit.
3. Save stores the product inputs in browser localStorage.
4. renderProducts calculates results from the saved inputs and calls renderProfitChart.
5. The chart sorts by total profit and draws bars using the same scale.
6. Saving, updating, deleting, undoing deletion, or reopening the site refreshes the chart.

The chart always shows all saved scenarios; the table's search and filters apply only to the table. Zero profit has a break-even label and no bar. Different order counts affect total profit, so this is not a comparison of margins.

No new storage, account, external chart library, or store connection was added. GitHub Pages serves the files; JavaScript runs in the browser.

## Diagram addition

Add a box called **Profit chart** beside the saved-products table. Draw an arrow from **JavaScript** to **Profit chart**, labeled **Calculated profits**. Keep the existing input, calculation, table and localStorage flows.

## Evidence

- index.html: chart section and labels.
- app.js: renderProfitChart and its call inside renderProducts.
- style.css: bar positioning, colors, and mobile layout.

Use the actual course week unless your instructor approves a different presentation schedule.
