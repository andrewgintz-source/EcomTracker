# ProfitCheck in seven drawings

ProfitCheck helps ecommerce sellers estimate profit, test selling prices and compare saved products.

## User flow and data flow

I started one week late. Each exam heading covers the following course week. Dates are Pacific time in 2026. The boxes inside the browser are parts of one page. **NEW** marks each addition.

### Week 7 · Nov 22 · [43de401](https://github.com/andrewgintz-source/EcomTracker/commit/43de401da38efff892b6e0b9d25704e9fdb81ac5)

**NEW** Calculate profit and save products for later comparison.

```mermaid
flowchart TD
  U[Seller] -->|enter numbers| F
  subgraph B[Browser]
    F[Product form] -->|Calculate| J["JavaScript · profit and margin"]
    J -->|save inputs and ID| L[localStorage]
    L -->|read inputs on reload| T["Saved table"]
    T -->|load| F
    T -->|delete| L
  end
```

### Week 8 · Nov 25 · [b5b8567](https://github.com/andrewgintz-source/EcomTracker/commit/b5b856705831f48234897d065f6aa4cd7435acc5)

**NEW** Add a checklist to document the project. The app stayed the same.

```mermaid
flowchart TD
  U[Seller] -->|enter numbers| F
  subgraph B[Browser]
    F[Product form] -->|Calculate| J["JavaScript · profit and margin"]
    J -->|save inputs and ID| L[localStorage]
    L -->|read inputs on reload| T["Saved table"]
    T -->|load| F
    T -->|delete| L
  end
```

### Week 9 · Nov 30 · [80a8d3e](https://github.com/andrewgintz-source/EcomTracker/commit/80a8d3e7ed5c00abfbc154ed3cec3d1ad2de148c)

**NEW** Publish the calculator and add fees, price tests, editing and CSV export.

```mermaid
flowchart TD
  U[Seller] -->|enter numbers| F
  G[GitHub Pages] -->|site files| F
  subgraph B[Browser]
    F[Product form] -->|Calculate| J["JavaScript · profit and margin, ad metrics and price test"]
    J -->|save inputs and ID| L[localStorage]
    L -->|read inputs on reload| T["Saved table · search, filter, sort"]
    T -->|edit or copy| F
    T -->|delete or undo| L
  end
  T -->|export all| C[CSV file]
  style G stroke-width:3px
  style C stroke-width:3px
```

### Week 10 · Dec 11 · [48fed07](https://github.com/andrewgintz-source/EcomTracker/commit/48fed072d87d3a4b4bb012b11b17fd8d463fd339)

**NEW** Add a chart to compare all saved profits and losses.

```mermaid
flowchart TD
  U[Seller] -->|enter numbers| F
  G[GitHub Pages] -->|site files| F
  subgraph B[Browser]
    F[Product form] -->|Calculate| J["JavaScript · profit and margin, ad metrics and price test"]
    J -->|save inputs and ID| L[localStorage]
    L -->|read inputs on reload| T["Saved table · search, filter, sort"]
    T -->|edit or copy| F
    T -->|delete or undo| L
    J -->|all saved profits| P[NEW profit chart]
  end
  T -->|export all| C[CSV file]
  style P stroke-width:3px
```

## Wireframe · Calculator screen

| ProfitCheck | |
|---|---|
| 1. Product inputs | 3. Results |
| Price, costs, orders, ads | Profit and margin |
| 2. Calculate profit | 4. Save scenario |

Enter numbers, calculate, check the estimate and save the inputs.

## State diagram · Save button

```mermaid
stateDiagram-v2
    [*] --> Uncalculated
    Uncalculated --> Calculated: Valid calculation
    Calculated --> Uncalculated: Change inputs
    Calculated --> Saved: Save succeeds
    Saved --> Uncalculated: Change inputs
    Saved --> Calculated: Recalculate
```

With storage available, Save turns on after calculation and off after saving or changing inputs.

## Sequence diagram · Saving a product

```mermaid
sequenceDiagram
    Seller->>JavaScript: Click Save
    JavaScript->>localStorage: Write inputs and ID
    localStorage-->>JavaScript: Write completes
    JavaScript-->>Seller: Refresh table and chart
    JavaScript-->>Seller: Confirm save
```

Read downward. JavaScript recalculates results from the saved inputs.
