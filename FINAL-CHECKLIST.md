# ProfitCheck demo checklist

[Live site](https://andrewgintz-source.github.io/EcomTracker/) · [Dated commits](README.md#project-record) · [Diagrams](STUDY-GUIDE.md)

- Calculate the [example](README.md#try-it) and explain why $300 in revenue leaves $100 in profit.
- Save the product and reload. Explain why it comes back in this browser.
- Change the price, recalculate and save a copy. Compare both bars.
- Filter the table. Check that both bars remain.
- Delete a test product and undo the deletion.
- Export a CSV and check the saved rows.

## Review questions

Which inputs are saved? What does JavaScript calculate again? How would you check an AI-generated calculation by hand?

## Saved data reference
This shows the shape of one saved product record rather than navigation or event order. There is one entity type and no relationship to another entity. This is browser storage, not a SQL database. The array can contain many records with unique IDs.

```mermaid
erDiagram
  SAVED_PRODUCT {
    string id PK
    string name
    number price
    number cost
    number shipping
    integer orders
    number ads
    number feeRate
    number fixedFee
    number extra
  }
```

price, cost, and shipping are per unit/order. ads and extra are totals for all orders. feeRate is a percentage; fixedFee is per order. Totals and margin are calculated from these values; they are not saved fields. JSON.stringify converts the array into text under profitcheck-products-v1; JSON.parse restores it.
