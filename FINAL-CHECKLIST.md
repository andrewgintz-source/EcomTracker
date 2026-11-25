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
- [ ] Publish an instructor-accessible website from this repository and verify the live link.
- [ ] Give the instructor access to this private GitHub repository, or choose to make it public.
- [ ] Complete the actual Week 7–10 development record below, using course dates and real commits.
- [ ] Complete remaining course check-ins.
- [ ] Message the instructor on Canvas before Week 10 with final-only or final-plus-midterm-retake choice. The retake replaces the original midterm score.
- [ ] Choose an exam arrangement: campus timeslot, or approved video setup with at least one video check-in.
- [ ] Submit the required website and repository links in Canvas by the course deadline during finals week.
- [ ] Practice drawing the diagrams and explaining the project without notes or AI.

## Hosting status
The ChatGPT-hosted preview was published privately, separately from GitHub. It is not yet a verified instructor-accessible publication from this repository. The available GitHub connector can edit files but cannot configure Pages. Browser access to Pages settings was blocked by being signed out. No repository visibility changes have been made.

For GitHub Pages, open this repository's Settings > Pages. If branch deployment is available, select main and /(root), save, wait for publication, and use the URL GitHub reports. If GitHub says your plan cannot publish from a private repository, decide whether to make this class repository public or use a hosting provider that supports your private GitHub repository. Do not submit a guessed URL. Verify the site while signed out and check that its example, saving, loading, and deletion work.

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
  }
```

price, cost, and shipping are per unit/order. ads is the total for all orders. Totals and margin are calculated from these values; they are not saved fields. JSON.stringify converts the array into text under profitcheck-products-v1; JSON.parse restores it.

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
The previously tested source remains unchanged at this audit. Checks covered the $130 example, break-even, zero revenue, decimal currency, browser save persistence, loading, and deletion. Mobile styling exists; a separate phone-size browser test has not been recorded.

## Demonstration script
1. Open the website and click Load example.
2. Explain why revenue is $300 and costs are $170, leaving $130 profit.
3. Save the result and refresh; show that it remains in the table.
4. Load the saved record, change ad spend to $200, and calculate again. Profit becomes -$20.
5. Save that scenario and compare it with the first one.
6. Delete the extra scenario.
7. Explain which file defines structure, which controls appearance, and which handles behavior.

## AI-use and understanding record
AI generated the initial code and study materials. Andrew should fill out this section with his own experience after reviewing the code:
- A function I can explain:
- A change I made and understood:
- A bug or edge case I tested:
- How I checked an AI-generated result:
- A part I still need to learn:

Do not claim these learning activities are complete until you have done them. AI and this guide may be used for studying, but neither is allowed during the final exam.
