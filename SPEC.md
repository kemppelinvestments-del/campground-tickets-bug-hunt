# Campground Tickets: spec

Seven rules. The spec is the source of truth. A failing test only counts as a catch if this spec agrees with the test.

- **R1 Limit.** At most 6 tickets per order. At 7 or more the page shows "Limit is 6 tickets per order" and Checkout is disabled. 6 is allowed.
- **R2 Service fee.** $2.50 per ticket (not per order).
- **R3 Discount code.** `CAMP10` takes 10% off the ticket subtotal, not the fees. Applying it a second time shows "Code already applied" and the discount stays the same. Any other code shows "Unknown code".
- **R4 Sold out.** A sold-out event says "Sold out" and its Buy button is disabled.
- **R5 Email.** Must have text, an `@`, then text with a dot (`sam@campus.edu`). Otherwise "Enter a valid email" shows and no order is placed.
- **R6 Confirmation.** After a good checkout: "Order confirmed", an order number, the total paid, and the event's remaining count goes down by the number of tickets bought.
- **R7 Money.** Amounts show `$` and two decimals. Total = ticket subtotal − discount + service fees.

Worked example: 2 tickets to Movie Night ($12), code CAMP10 → tickets $24.00, discount -$2.40, fees $5.00, total **$26.60**.

Start: Movie Night 20 left, Bonfire & S'mores 30 left, Trivia 0 left.
