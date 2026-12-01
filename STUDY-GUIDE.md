# Understand your ProfitCheck project

## One-sentence description
My website calculates estimated profit for an e-commerce product and lets users save and compare product calculations.

## What each language does
HTML creates the form, buttons, results, and table. CSS changes the appearance and puts the two columns into one column on smaller screens. JavaScript responds to events, performs calculations, changes visible text, and saves data.

## Follow one calculation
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

See UPGRADE-NOTES.md for the complete upgraded system and a short explanation.

## Actual development record
Initial version built November 22, 2026 (Pacific time): calculator, breakdown, saved comparisons, responsive layout, validation, and this guide. These features were built together, not across four historical weeks. Map this date to the correct course week with your instructor. Do not label invented stages as actual Week 7–10 history.

For each course week, record the date, actual commit, features present, new changes, and why. If no work happened that week, record that honestly. AI helped generate this initial implementation. Review the code and make changes you can explain before the final.

Upgrade prepared November 30, 2026 Pacific time: fees, price planning, ad metrics, saved-scenario management, and CSV export. Match it to the course calendar.

## Core system diagram (one screen)
```mermaid
flowchart TD
  Host[Static hosting] -->|HTML, CSS, JS| Page[ProfitCheck page]
  Page -->|Form submit| Calc[JavaScript calculation]
  Calc -->|Totals| Results[Results panel]
  Results -->|Save| Storage[Browser localStorage]
  Storage -->|Load on startup| Table[Comparison table]
  Table -->|Load saved inputs| Page
  Table -->|Delete saved item| Storage
```

## Extra diagram 1: sequence diagram — saving a product
```mermaid
sequenceDiagram
  participant U as User
  participant J as JavaScript
  participant S as localStorage
  participant T as Comparison table
  U->>J: Click Save after calculating
  J->>J: Copy inputs; reuse edit ID or create ID
  J->>S: Write JSON array
  S-->>J: Write completes or throws error
  J->>T: Render saved products if successful
  J-->>U: Show saved message or error
```

## Extra diagram 2: state diagram — calculation readiness
```mermaid
stateDiagram-v2
  [*] --> Empty
  Empty --> Calculated: Valid form submitted
  Calculated --> Changed: Input edited
  Changed --> Calculated: Recalculate
  Calculated --> Saved: Save succeeds
  Saved --> Changed: Input edited
  Saved --> Calculated: Recalculate or load
```

## Extra diagram 3: wireframe — draw this by hand
Draw a top header with the ProfitCheck name. Under the introduction, put the input form on the left and a profit card plus cost breakdown on the right. Put advertising metrics below them, then price-planning tools, and a full-width comparison table below those. Label the Calculate button as updating the results, the Save button as adding or updating a row and writing browser storage, and Edit/Delete as actions on saved rows. On a phone, all sections stack vertically.

## Practice without looking
- Explain why advertising is added once but product and shipping costs are multiplied by orders.
- What happens after refreshing the browser? What data remains?
- Why does zero revenue have an N/A margin?
- What is the difference between an array, an object, and JSON text in this app?
- Which function updates the page? Which function does the math?
- Why is saving disabled after changing an input?
- What happens if browser storage fails?
- Why can the highest-profit product differ from the highest-margin product?
- Draw the current system, then explain each arrow aloud.

This guide is for studying; the exam itself is closed book and does not allow AI.
