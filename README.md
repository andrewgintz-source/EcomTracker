# ProfitCheck — EcomTracker

An interactive e-commerce profit calculator built with HTML, CSS, and JavaScript.

## Use
Open index.html in a modern browser. Enter product details and click Calculate profit. Save results to compare products, load a saved calculation, or delete it. Saved entries persist in this browser using localStorage.

## Files
- index.html: form, results, and comparison table
- style.css: responsive layout and styling
- app.js: calculations, validation, events, storage, and rendering
- STUDY-GUIDE.md: code explanations, diagrams, and practice questions

## Calculation
Revenue = price × orders. Costs = (unit product cost + shipping per order) × orders + total advertising spend. Profit = revenue − costs. Margin = profit ÷ revenue × 100.

Assumes one unit per order. Amounts are USD. Estimates exclude taxes, platform fees, refunds, and other expenses. Saved products do not sync across devices.

## Checks
The example gives $300 revenue, $170 costs, $130 profit, and 43.3% margin. Checks covered break-even, zero revenue, decimal currency, saving across reload, loading, and deleting.

## Course history and AI
AI helped build the initial version on November 22, 2026 (Pacific time). Review and understand the code before the closed-book final. Track actual changes in dated commits; do not describe the initial version as four separate weeks of development.

## Publishing
The root contains a buildless static website suitable for GitHub Pages. Enable Pages for the main branch and root folder if your repository visibility and GitHub plan support it. The private ChatGPT-hosted preview is separate from GitHub Pages.
