# ShopFlow learner requirements — v1.0.0

This document describes the intended customer experience for the Northstar Goods training store. It does not describe implementation details.

## Customer workflows and acceptance criteria

### Discover products

- Visitors can open the home page and see a promotion, featured items, collection categories, new arrivals, and product recommendations.
- The navigation remains usable on desktop and mobile and exposes product search, account access, and the shopping bag with its current item count.
- The catalogue includes product photographs, names, prices, ratings, review counts, and availability for at least 15 products.
- A customer can search by product name or category, select a category, set inclusive minimum and maximum prices, and sort by featured, price, or rating.
- Opening a product shows its description, price, simulated rating, stock availability, quantity control, and an add-to-bag action.

### Sandbox account

- A customer can sign in with the supplied dummy account or create a local profile with a name, email, and validated password fields.
- A created profile can be reopened in the same browser. Profile details, bag contents, and orders remain scoped to that profile’s sandbox ID.
- The account page displays profile details and recent orders. The customer can log out or reset local sandbox data.
- Demo credentials: `shopper@shopflow.test` / `FlowDemo2026!`.
- Never enter real or reused passwords. Passwords are not persisted. Created profiles use a dummy password entry when reopening the profile.

### Bag and coupon

- Customers can add items, remove items, and increase or decrease quantity.
- The bag shows item count, subtotal, shipping, discounts, and total.
- `WELCOME10` applies a $10 discount. `SAVE20` is presented as a 20% discount. Shipping is free for standard delivery when the subtotal reaches $75; otherwise standard delivery is $6.95.

### Checkout and orders

- Checkout collects name, email, street address, city, and postal code and shows a complete order summary.
- Customers can choose standard or express ($14.95) shipping and a simulated card or PayPal option.
- The payment choices are simulations. The store never asks for card details, starts a payment, or charges money.
- Placing an order produces a confirmation with an order ID, total, and status. The order appears in local order history and has a detail view.
- A processing order can be cancelled from order history. The order list and details remain available in the same browser’s profile.

## Reset and known limitations

Use **Account → Reset sandbox** to clear ShopFlow-prefixed local browser data and start again. The reset is local to the current browser profile.

ShopFlow v1 uses seeded products and browser-local profile, bag, and order data. API handlers are stateless, and account data does not synchronize across browsers or devices. It does not use Supabase or any production authentication service. Product photos are remote Unsplash assets and require network access. Ratings and reviews are simulated. This is a learning sandbox, not a production store.
