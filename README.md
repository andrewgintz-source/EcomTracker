# ProfitCheck — EcomTracker

An e-commerce planning workspace built with plain HTML, CSS, and JavaScript.

Live site: https://andrewgintz-source.github.io/EcomTracker/

## Features
- Profit, margin, and profit per order, including product costs, shipping, advertising, percentage and fixed fees, and extra expenses.
- Advertising return (ROAS), ad cost per order, and break-even ad metrics.
- Break-even price and a selling price for your target margin.
- A what-if price slider that keeps volume and costs fixed.
- Saved scenario dashboard, search, profit/loss filters, and multiple sort options.
- Edit a saved scenario or save a separate copy; delete with one-step undo until reload.
- CSV spreadsheet export of all saved scenarios.
- Previous saved products load with zero fees and extra expenses.

## Use
Open index.html or the live site. Load example, calculate, then save. Edit updates the existing record; Save as a separate scenario creates a copy. Inputs are saved in this browser using localStorage. They do not sync across devices. CSV export is not an importable backup.

## Files
- index.html: form, results, planning tools, and table
- style.css: responsive appearance
- app.js: math, validation, events, storage, and rendering
- test.js: run `node test.js` for calculation and compatibility checks
- STUDY-GUIDE.md: explanations and diagram practice
- FINAL-CHECKLIST.md: remaining course requirements
- UPGRADE-NOTES.md: this upgrade and a simple explanation to practice

## Assumptions
USD, one unit per order, entered actual selling price. Fees are estimated on total revenue, rounded to cents, plus a fixed fee for each order. Taxes, refunds, and unentered costs are excluded. Advertising metrics use all entered orders, not attributed conversions. What-if prices and target prices assume unchanged sales volume and spend. No live store integrations or remote database.

## Verified example
Price $39; product cost $10; shipping $4; 100 orders; $800 ads; 3% fee plus $0.30/order; $50 other expenses. Revenue $3,900; fees $147; total costs $2,397; profit $1,503; margin 38.5%; ROAS 4.875. Break-even price $23.51; price for a 30% margin $34.03.

## Development and AI
AI assisted with the initial version and this upgrade. The initial version was built November 22, 2026 Pacific time. Upgrade prepared November 30, 2026 Pacific time. Use actual commit timestamps and course dates for weekly history; do not spread the initial implementation across invented weeks. Review and understand the code before the closed-book final.

## Hosting
The public repository serves its root through GitHub Pages on main. No build tools or external libraries are required. The earlier private ChatGPT preview is separate from this deployment.
