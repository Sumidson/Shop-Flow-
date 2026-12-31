# ShopFlow

ShopFlow is BugForge’s independent, intentionally buggy e-commerce practice app. It is version **1.0.0 (buggy v1)** and runs by itself on port 3001.

## Start locally

From the repository root:

```bash
npm install
npm run dev:shopflow
```

Open <http://localhost:3001>. The app has no environment variables, Supabase dependency, payment integration, or external service credentials. Product photos load from Unsplash and need an internet connection.

Other commands:

```bash
npm run build:shopflow
npm run lint:shopflow
npm run typecheck:shopflow
npm run start:shopflow
```

## Git submodule workflow

ShopFlow is maintained in its own repository and linked from BugForge at `apps/shopflow`.

Clone BugForge with ShopFlow initialized:

```bash
git clone --recurse-submodules https://github.com/Sumidson/Bug_Forge.git
cd Bug_Forge
git submodule update --init --recursive
npm install
```

Clone ShopFlow by itself:

```bash
git clone https://github.com/Sumidson/Shop-Flow-.git
cd Shop-Flow-
npm install
npm run dev -- --port 3001
```

Develop ShopFlow from the BugForge checkout with `npm run dev:shopflow`. To publish a ShopFlow change, commit and push inside the submodule, then commit and push the updated pointer in BugForge:

```bash
git -C apps/shopflow add -A
git -C apps/shopflow commit -m "Describe ShopFlow change"
git -C apps/shopflow push origin main
git add apps/shopflow
git commit -m "Update ShopFlow submodule"
git push origin main
```

To update the pointer from the child repository’s latest `main` commit:

```bash
git submodule update --remote --merge apps/shopflow
git add apps/shopflow
git commit -m "Update ShopFlow submodule"
git push origin main
```

## Demo account

- Email: `shopper@shopflow.test`
- Password: `FlowDemo2026!`

The demo login is local to this browser. A new profile can also be created from the registration page. Profile names and emails, cart contents, and orders are stored in browser local storage, scoped by a generated sandbox account ID. Password entries are only checked in the form and discarded; the application never saves passwords. When reopening a created profile, enter its email and a dummy password of at least eight characters. Do not enter a real or reused password.

## Workflows

- Browse featured products, search, filter by category and price, sort, and view item details.
- Create or open a local sandbox profile, add products to a bag, adjust quantities, and try `WELCOME10` or `SAVE20`.
- Complete the simulated checkout with contact and address details, select shipping and a demo payment method, and place a nonfinancial order.
- Review and cancel processing orders in the local profile’s order history.
- Use **Account → Reset sandbox** to clear ShopFlow profiles, bags, and orders in the current browser.

Learner-facing expected behavior and acceptance criteria are in [requirements.md](docs/requirements.md). Intentional defects are documented separately in a local, Git-ignored developer catalog at `.private/shopflow-defect-catalog-v1.md`; it is not part of the application or repository history. Keep an encrypted off-machine backup of that file in an access-controlled developer vault until private server storage is available.

## Data and deployment limits

The catalog is deterministic and seeded in source. API handlers are stateless and validate simulated cart, coupon, and order payloads; they do not persist account state. Browser-local profile data does not synchronize across devices, browsers, or deployments and is not suitable for real customer data. No real payment credentials are accepted. Product photography relies on remote Unsplash image URLs.

## Version strategy

Keep the reproducible defect release as `1.0.0` and tag it `shopflow-v1.0.0`. The repaired application should be a separate `2.0.0` release/tag (`shopflow-v2.0.0`) with the v1 catalog, defect catalog, requirements, and test fixtures retained for retest and regression assignments. Store defects and retest outcomes outside the learner-facing app and public repository.
