# Khemees Collections

An online store for Khemees Collections, a modest fashion shop in Ilorin, Nigeria. Customers fill a bag and send the order on WhatsApp.

**Live site:** https://khemees-collections.vercel.app

## Features

- Abayas, jalabs, hijabs, khimars, scarfs and Islamic items, with prices in naira
- Search and category filters
- A details window for each product, with fabric, colour and sizes
- An order bag with quantities and a running total
- One-tap WhatsApp ordering for a single item or the whole bag
- A layout that works on phones and computers

## How ordering works

1. The customer picks items and sizes.
2. The site writes a WhatsApp message with the items, sizes and total.
3. The customer sends it, and the shop agrees payment and delivery in the chat.

There is no online payment, and orders are not stored in a database.

## Built with

Next.js, React, TypeScript, Tailwind CSS and Motion. The project was started from a Google AI Studio template.

## Run it on your computer

You need Node.js 22 or newer. No API keys are needed.

```bash
git clone https://github.com/codekid-cyber1/khemees-collections.git
cd khemees-collections
npm install
npm run dev
```

Open http://localhost:3000.

To test the catalogue and WhatsApp messages:

```bash
npx tsx --test lib/catalog.test.ts
```

## Change things

| File | What you can change |
|---|---|
| `lib/catalog.ts` | Products, prices, sizes, address and WhatsApp number |
| `components/HeroBanner.tsx` | The top banner |
| `components/CatalogSection.tsx` | The product grid, search and filters |
| `components/BagDrawer.tsx` | The order bag |
| `public/images` | Product photos |

## Author

Built by [Abdulmujeeb Awodi](https://codekid-dev.vercel.app).
