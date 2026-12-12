# Pricing and comparison tools · November 30, 2026

USD, one unit per order, entered actual selling price. Fees are estimated on total revenue, rounded to cents, plus a fixed fee for each order. Taxes, refunds, and unentered costs are excluded. Advertising metrics use all entered orders, not attributed conversions. What-if prices and target prices assume unchanged sales volume and spend. No live store integrations or remote database.

## Verified example
Price $39; product cost $10; shipping $4; 100 orders; $800 ads; 3% fee plus $0.30/order; $50 other expenses. Revenue $3,900; fees $147; total costs $2,397; profit $1,503; margin 38.5%; ROAS 4.875. Break-even price $23.51; price for a 30% margin $34.03.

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

## Calculation steps
1. The user enters a name, selling price, unit cost, shipping per order, order count, total ad spend, percentage fee, fixed fee per order, and other expenses.
2. Submitting the form runs an event listener. `preventDefault()` prevents the browser from navigating away.
3. Input strings become numbers with `Number()`. `valid()` rejects invalid inputs. The HTML also uses required, min, max, and step constraints.
4. `calculate()` converts dollars to cents, computes totals, and returns an object.
5. `showResult()` uses textContent to update the displayed results.
6. Changing an input disables saving until the user recalculates, so an outdated result cannot accidentally be saved with new inputs.

Revenue = price × orders
Product costs = unit cost × orders
Shipping costs = shipping per order × orders
Fees = revenue × fee percentage + fixed fee × orders
Total costs = product costs + shipping costs + total ads + fees + other expenses
Profit = revenue − total costs
Margin = profit ÷ revenue × 100 (N/A when revenue is zero)
Profit per order = profit ÷ orders

## Saving and comparison
`current` is the latest calculation in temporary memory. `products` is an array of saved objects. Each object has id, name, price, cost, shipping, orders, ads, feeRate, fixedFee, and extra. Result totals are recalculated rather than stored.

Save creates a unique ID, adds a copy to the array, and converts it into a JSON string with JSON.stringify. localStorage.setItem stores that string under profitcheck-products-v1. On a reload, JSON.parse converts the stored string back to an array. The program checks the data before displaying it.

The table defaults to sorting by profit, highest first; users can also sort by margin, profit per order, or name. Edit copies a saved item's fields into the form. Delete filters out the matching ID and saves the remaining array. Edit loads a saved record. Save updates that record; Save as a separate scenario creates a new record. Delete can be undone until another delete or reload. Search and filters change what is displayed, not the saved data. CSV exports all saved scenarios.

localStorage is inside this browser for this website origin. It is not a remote database and does not sync across devices. Clearing browser data may remove it. No outside service receives the product inputs. The hosting service supplies the HTML, CSS, and JS files.

## Planning tools added in the upgrade
ROAS = revenue / ad spend (N/A when ads are zero). Ad cost per order = ads / orders. Break-even ad cost per order = revenue minus all non-ad costs, divided by orders. If that amount is not positive, there is no positive advertising budget available.

Target price = costs per order / (1 − fee percentage − target margin), with percentages expressed as decimals. Costs here include product, shipping, fixed fees, ads per order, and other expenses per order; percentage fees are handled in the denominator. Prices round upward to cents. A target plus fee percentage of 100% or more is unavailable. The price slider changes price while holding everything else constant.
