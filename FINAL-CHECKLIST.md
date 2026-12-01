# Final project completion checklist

## Implemented
- [x] HTML website: index.html
- [x] CSS styling and responsive layout: style.css
- [x] JavaScript interaction: app.js
- [x] Calculate revenue, expenses, profit, margin, and profit per order
- [x] Save, load, compare, and delete product calculations using localStorage
- [x] Source committed to the main branch in this GitHub repository
- [x] Study explanations and practice questions in STUDY-GUIDE.md
- [x] Three actual diagram types available: sequence and state in STUDY-GUIDE.md, ER below

## Still required before submission
- [x] Publish the website with GitHub Pages (user confirmed the original live deployment).
- [x] Make the GitHub repository public (completed by the user).
- [ ] Complete the actual Week 7–10 development record below, using course dates and real commits.
- [ ] Complete remaining course check-ins.
- [ ] Message the instructor on Canvas before Week 10 with final-only or final-plus-midterm-retake choice. The retake replaces the original midterm score.
- [ ] Choose an exam arrangement: campus timeslot, or approved video setup with at least one video check-in.
- [ ] Submit the required website and repository links in Canvas by the course deadline during finals week.
- [ ] Practice drawing the diagrams and explaining the project without notes or AI.

## Hosting status
Public GitHub Pages site: https://andrewgintz-source.github.io/EcomTracker/

The original live deployment was confirmed by the user. The earlier private ChatGPT preview is separate. The upgrade uses the same repository and Pages configuration.

## Third diagram: ER diagram — saved data structure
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

Use this ER diagram along with the sequence and state diagrams from STUDY-GUIDE.md as your three different extra diagram types. The wireframe description there is optional practice, not a completed drawn diagram.

## Weekly evidence worksheet
Do not invent weekly progress. Initial implementation was built together on November 22, 2026 Pacific time, with the code committed as 43de401da38efff892b6e0b9d25704e9fdb81ac5. Match that date to your course calendar. If earlier weeks had no site, say so and ask the instructor how to represent that on the exam.

| Course week | Week-ending date | Actual commit / evidence | Features present | New change and reason |
| --- | --- | --- | --- | --- |
| 7 | To confirm | To confirm | To confirm | To confirm |
| 8 | To confirm | To confirm | To confirm | To confirm |
| 9 | To confirm | To confirm | To confirm | To confirm |
| 10 | To confirm | To confirm | To confirm | To confirm |

For each week, draw every page/view present, user actions, browser storage if present, and the hosting service. Mark additions and include one or two sentences explaining why. This is a single-page app: the calculator, results, and comparison table are sections, not separate pages.

## Verification record
See UPGRADE-NOTES.md for the checks completed on the new version. Run node test.js to repeat the calculation tests.

## Demonstration script
1. Click Load example: $3,900 revenue minus $2,397 expenses gives $1,503 profit.
2. Explain the $147 fees: $117 percentage fee plus $30 fixed fees.
3. Save and refresh; the scenario remains.
4. Edit that scenario, change price to $40, calculate and update: $1,600 profit, still one record.
5. Try +25% with the slider: $50 price and $2,570 profit at unchanged orders. Apply it and save a separate scenario.
6. Search, sort, export, or delete and undo that scenario.
7. Explain HTML structure, CSS appearance, JavaScript behavior, and browser localStorage.

## AI-use and understanding record
AI generated the initial code and study materials. Andrew should fill out this section with his own experience after reviewing the code:
- A function I can explain:
- A change I made and understood:
- A bug or edge case I tested:
- How I checked an AI-generated result:
- A part I still need to learn:

Do not claim these learning activities are complete until you have done them. AI and this guide may be used for studying, but neither is allowed during the final exam.
