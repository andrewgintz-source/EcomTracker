# ProfitCheck

ProfitCheck helps ecommerce sellers estimate profit, test selling prices and compare saved products.

[Open the calculator](https://andrewgintz-source.github.io/EcomTracker/) · [Seven diagrams](STUDY-GUIDE.md) · [Demo checklist](FINAL-CHECKLIST.md)

## Try it

Enter a product name, a $30 price, $10 unit cost, $5 shipping per order, 10 orders and $50 in ads. Set fees and other expenses to zero. Calculate to see $300 revenue and $100 profit. Save and refresh to see the product again in the same browser.

## Project record

I started one week late. Each exam heading covers the following course week. Dates are Pacific time in 2026.

| Exam heading | Date | Change | Commit |
|---|---|---|---|
| Week 7 | Nov 22 | Calculate profit and save products for later comparison. | [43de401](https://github.com/andrewgintz-source/EcomTracker/commit/43de401da38efff892b6e0b9d25704e9fdb81ac5) |
| Week 8 | Nov 25 | Add a checklist to document the project. The app stayed the same. | [b5b8567](https://github.com/andrewgintz-source/EcomTracker/commit/b5b856705831f48234897d065f6aa4cd7435acc5) |
| Week 9 | Nov 30 | Publish the calculator and add fees, price tests, editing and CSV export. | [80a8d3e](https://github.com/andrewgintz-source/EcomTracker/commit/80a8d3e7ed5c00abfbc154ed3cec3d1ad2de148c) |
| Week 10 | Dec 11 | Add a chart to compare all saved profits and losses. | [48fed07](https://github.com/andrewgintz-source/EcomTracker/commit/48fed072d87d3a4b4bb012b11b17fd8d463fd339) |

## How it runs

GitHub Pages serves one page. `index.html` lays out the controls, `style.css` styles them and `app.js` calculates results and saves inputs in browser `localStorage`. Clearing site data removes saved products. There is no account or store connection.

Open `index.html` locally or run `node test.js` for calculation tests. See [pricing assumptions](UPGRADE-NOTES.md) and [chart behavior](PROFIT-CHART.md).

AI generated the initial code and helped with upgrades, tests, documentation and study materials.
