# DEMO SOLAR LLP

A responsive, bilingual (**Hindi / English**) static website for a solar energy provider, built with HTML, CSS, and vanilla JavaScript.

**Live Demo:** [https://solar-sable-nu.vercel.app](https://solar-sable-nu.vercel.app)

> **Note:** All company details, phone numbers (`0000000001` / `0000000002`), emails (`demo@example.com` / `info@example.com`), website (`www.example.com`), address, licence IDs, and the default admin PIN (`1234`) are demo placeholder values.

## Preview Screenshots

### Home & Hero Section
![Hero Section](./screenshots/01-hero-home.png)

### Solar Products Showcase
![Products Showcase](./screenshots/02-products.png)

### PM Surya Ghar Subsidy Calculator
![Subsidy Calculator](./screenshots/03-subsidy-calculator.png)

## Key Features

- **Bilingual Support (Hindi / English):** Full client-side i18n toggle via `assets/js/i18n.js` (`window.demoTranslations`).
- **Interactive Subsidy & Savings Calculator:** Estimates recommended system size (kW), panel count, roof space, CO₂ offset, payback period, and 25-year savings.
- **Dynamic Products & Projects Catalog:** Filterable solar installation projects (`Residential`, `Commercial`, `Industrial`) and product cards managed via `localStorage`.
- **Responsive Design:** Single-line desktop navbar with mobile drawer menu and sticky mobile quick-action dock.
- **Hidden Demo Admin Portal:** Tap the brand logo 8 times and enter the demo PIN (`1234`) to manage demo projects, products, subsidy rates, leads, and CSV export locally.

## Project Structure

```text
.
├── index.html
├── package.json
├── screenshots/
│   ├── 01-hero-home.png
│   ├── 02-products.png
│   └── 03-subsidy-calculator.png
└── assets/
    ├── css/style.css
    ├── images/
    └── js/
        ├── i18n.js
        └── main.js
```

## Local Development

```bash
npm install
npm start
```

Or open `index.html` directly in a browser / serve with any static server:

```bash
python3 -m http.server 3000
```

## Deployment

Deployed on Vercel (auto-connected to this GitHub repository): [https://solar-sable-nu.vercel.app](https://solar-sable-nu.vercel.app)
