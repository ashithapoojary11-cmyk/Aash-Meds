# Aash Meds: Website Design Specification

## 0. Instructions for GitHub Copilot
- Treat this file as the source of truth. Build one phase at a time (section 12).
- Do not invent licence numbers, addresses, phone numbers, reviews, statistics or discounts. Use `[PLACEHOLDER]`.
- Use mock data behind a repository layer so a real database can replace it later.
- Use only the design tokens in section 3. No hard-coded colours in components.

## 1. The idea and business details

### Introduction
Aash Meds is a pharmacy business that provides medicines and healthcare products to customers. It helps people meet their healthcare needs by supplying different types of medicines and medical products.

The project is about **logistics and supply chain**: every medicine can be traced from supplier to customer, by batch and expiry date.

### General information
| Particulars | Details |
|---|---|
| Business name | Aash Meds |
| Business type | Medical shop |
| Industry | Healthcare |
| Business category | Retail pharmacy |
| Location | Mangaluru, Karnataka |
| Main activity | Buying and selling medicines |
| Nature of business | Service and retail business |
| Customers | Patients and general public |

### Products available
- Tablets and capsules
- Syrups
- Injections
- Vitamins and supplements
- First-aid products
- Baby care products
- Personal care products
- Medical equipment
- Healthcare products

### How Aash Meds runs its business
| Step | What happens | Where on the site |
|---|---|---|
| 1. Purchase | Buying medicines from authorised suppliers | Suppliers, Purchases |
| 2. Receiving | Checking medicines and purchase invoices | Receiving |
| 3. Storage | Keeping medicines in suitable storage conditions | Storage |
| 4. Inventory | Maintaining stock and expiry-date records | Inventory |
| 5. Sales | Selling medicines to customers | Catalogue, Orders |
| 6. Billing | Preparing bills and collecting payments | Billing |
| 7. Customer service | Helping customers with medicine availability | Search, stock by branch, Contact |

### Sources of income
- Sale of prescription medicines
- Sale of general medicines
- Sale of healthcare products
- Sale of personal care products
- Sale of medical supplies

### Business expenses
| Expense | Tracked in console |
|---|---|
| Purchase expenses | From purchase orders |
| Salary expenses | Expense entry |
| Rent | Expense entry |
| Electricity | Expense entry |
| Transportation | Expense entry, deliveries, transfers |
| Maintenance | Expense entry |
| Software | Expense entry |

### Technologies used in the medical shop
| Technology | Main purpose | In the website |
|---|---|---|
| Billing software | Preparing bills | Billing module |
| Inventory software | Managing medicine stock | Inventory module |
| Barcode scanner | Identifying products | Scan input in Receiving and Billing (USB scanner types into the field) |
| Computer | Maintaining records | Staff console, desktop-first |
| UPI payment | Digital transactions | Checkout and Billing (mock in demo) |
| Medical refrigerator | Medicine storage | Cold-chain flag and temperature log |
| Online ordering | Managing customer orders | Public website and order queue |
| CCTV camera | Shop security | Listed as shop equipment on About; no video feed on the site |

### Business expansion to other cities
Udupi, Manipal, Bengaluru and Mysuru. Show them as "Planned" on the Branches page, and build the data model for multiple branches from the start.

### Website scope
**Two surfaces**
1. Public website: find medicines, upload a prescription, order for pickup or delivery.
2. Staff console: purchase, receiving, storage, inventory, billing, delivery, branch transfers.

## 2. Design direction
**Concept: "The medicine's journey."** Calm like a clean pharmacy, precise like a warehouse.

The one memorable element is a **route line**: Supplier → Receiving → Storage → Counter → You. It appears large on the home page and again, small, in order tracking and batch history. Everything else stays quiet.

Avoid: gradient blobs, glass effects, identical card grids, stock "smiling doctor" photos, all-caps labels, fade-in on every section.

## 3. Design tokens

### Colour
| Token | Light | Dark | Use |
|---|---|---|---|
| `--bg` | `#F6FAF9` | `#0C1917` | Page |
| `--surface` | `#FFFFFF` | `#132421` | Panels, tables |
| `--ink` | `#102A27` | `#E8F2F0` | Text |
| `--muted` | `#4F6662` | `#9DB5B0` | Secondary text |
| `--line` | `#D9E6E3` | `#28403C` | Dividers |
| `--primary` | `#0B6B53` | `#4CC9A4` | Buttons, links, route line |
| `--on-primary` | `#FFFFFF` | `#08201A` | Text on primary |
| `--cold` | `#1D5FA8` | `#7DB7F5` | Cold-chain items |
| `--warn` | `#8A5300` | `#F2B654` | Near expiry, low stock |
| `--danger` | `#B3261E` | `#FF8A80` | Expired, recalled, errors |

About 85% of any screen is neutral. Never show status by colour alone; add a text label or icon.

### Typography (Google Fonts)
- Headings: **Bricolage Grotesque**, 600. Fallback `sans-serif`.
- Body and UI: **Instrument Sans**, 400/500/600. Fallback `system-ui, sans-serif`.
- Numbers in tables and bills: `font-variant-numeric: tabular-nums`.

| Style | Desktop / mobile | Line height |
|---|---|---|
| Display | 64 / 40px | 1.05 |
| H1 | 44 / 32px | 1.15 |
| H2 | 32 / 26px | 1.2 |
| H3 | 22 / 20px | 1.3 |
| Body | 17 / 16px | 1.65 |
| Small | 14px | 1.5 |

Sentence case. Left aligned. Maximum text width 68 characters.

### Space and shape
- Spacing scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128px.
- Section padding: 96px desktop, 56px mobile.
- Container 1200px, 12 columns, 24px gutter; side margin 20px on mobile.
- Radius: inputs 8px, panels 16px, pills for status only.
- Prefer dividers and space over boxes. Shadows only on menus and dialogs.

### Motion
150–250ms ease-out, in response to user actions. The hero route line draws once on load. Respect `prefers-reduced-motion`.

## 4. Public website

| Route | Content |
|---|---|
| `/` | Hero, route line, search, categories, how ordering works, branches |
| `/medicines` | Search and filters: category, availability, prescription needed |
| `/medicines/[id]` | Composition, pack size, price, stock by branch, Rx notice |
| `/upload-prescription` | Upload, choose branch, consent |
| `/cart`, `/checkout` | Pickup or delivery, pay by UPI or cash |
| `/track/[orderId]` | Route-line status |
| `/branches` | Mangaluru open; other cities marked "Planned" |
| `/about`, `/contact`, `/privacy` | Business details, licence `[PLACEHOLDER]` |

**Home wireframe**
```
[Aash Meds]   Medicines  Upload prescription  Branches   [Cart]

Your medicines, tracked                 (Supplier)
from shelf to door.                          |
                                        (Receiving)
[ Search medicines…          ]               |
[Upload prescription]                   (Storage) → (Counter) → (You)

Shop by need: a simple two-column list with dividers
How ordering works: 1 Upload  2 Pharmacist checks  3 Pay  4 Receive
Branches: Mangaluru · planned cities
```

## 5. Staff console
Dense but calm: left sidebar, top branch switcher, tables first.

| Module | Must do |
|---|---|
| Dashboard | Today's sales, low stock, expiring in 90 days, pending orders |
| Suppliers | Authorised status, drug licence number, lead time |
| Purchases | Create purchase order; status draft → sent → received |
| Receiving | Match PO and invoice; record batch, expiry, quantity, MRP; flag mismatch or damage |
| Storage | Shelf or refrigerator location; temperature log |
| Inventory | Batch-level stock, adjustments with reason, recall lock |
| Billing | Barcode scan, GST bill, cash or UPI |
| Delivery | Assign, dispatch, deliver, failed delivery |
| Transfers | Request → approve → in transit → received, between branches |
| Reports | Sales by income type, expenses by type, expiry loss, stock turnover |

**Roles:** Owner (all), Pharmacist (prescription approval, dispensing), Staff (receiving, billing), Delivery (assigned orders only).

## 6. Supply chain rules
- **FEFO:** sell the batch that expires first.
- **Block** expired or recalled batches at billing and checkout.
- **Reorder point** = average daily sales × supplier lead time (days) + safety stock.
- **Expiry alerts** at 90, 60 and 30 days.
- **Cold chain:** flag items needing 2–8°C; alert on out-of-range readings.
- **Traceability:** each sale line stores its batch, so a recall can list affected orders.
- **Audit log:** every stock change records who, when and why.

## 7. Safety and legal requirements
- Prescription medicines cannot be paid for or dispatched until a pharmacist approves the prescription.
- No online sale of Schedule X, narcotic or psychotropic medicines. Injections are pickup only, against a prescription.
- No automatic substitutes, dosage advice or medicine claims.
- Prescriptions are private: access by role, encrypted storage, consent at upload, deletion request option.
- India has no enacted e-pharmacy-specific rules as of mid-2026. Before going live, confirm online ordering and delivery with a drug regulation professional or the Karnataka drugs control authority.
- Demo mode shows a banner: "Demonstration site. No real orders."

## 8. Data model
`Branch, User, Supplier(licenceNo, leadTimeDays), Product(category, schedule, coldChain, barcode), Batch(productId, branchId, batchNo, expiry, qty, mrp, location, status), PurchaseOrder + items, GoodsReceipt, Order(status, fulfilment), OrderItem(batchId), Prescription(status, reviewedBy), Delivery, Transfer, StockMovement, TemperatureLog, Expense`

Order status: `placed → prescription_review → approved → packed → dispatched/ready → completed` (or `rejected`, `cancelled`).

## 9. Tech stack
Next.js (App Router), TypeScript, Tailwind CSS, shadcn/ui, lucide-react, React Hook Form + Zod, Recharts. Start with mock data; add Supabase (database, auth, private file storage) in the last phase.

```
/app/(public)  /app/(console)
/components/ui  /components/route-line  /components/inventory
/lib/domain (FEFO, reorder, status rules)  /lib/data (repositories)
/styles/tokens.css
```

## 10. Voice and states
Plain, direct words. Buttons say what happens: "Upload prescription", "Place order", "Receive stock".
- Empty: "No batches yet. Receive a purchase order to add stock."
- Error: "This file is too large. Upload an image or PDF under 5 MB."
- Loading: skeleton rows.

## 11. Quality bar
Responsive from 360px; tables scroll within their own container. WCAG AA contrast, keyboard focus visible, labelled inputs, touch targets 44px. Optimised images and fonts.

## 12. Build phases
1. Setup, tokens, fonts, layout, buttons, inputs, status pills.
2. Home page and route line.
3. Catalogue, product, cart, prescription upload, tracking.
4. Console: suppliers, purchases, receiving, inventory.
5. Billing, delivery, transfers, reports.
6. Database, login, roles, security checks.

**Done when:** a batch can be ordered from a supplier, received, sold by FEFO, delivered and traced back; expired stock cannot be sold; no unapproved prescription order can be dispatched.
