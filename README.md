# Bloxology Web App (`bloxology.site`)

**Bloxology** is a web-based payment and integration platform designed to help small businesses accept modern digital payments with zero friction. This repository contains the source code, assets, and deployment configurations for the official website and web app.

---

## 🚀 Key Features

* **Instant Digital Payments:** Enables small businesses and local shops to seamlessly accept Bloxology payments.
* **Low Transaction Friction:** Streamlined checkout process to reduce cart abandonment and increase conversion rates.
* **Revenue & Analytics Dashboard:** Clear tracking and real-time management of incoming sales.
* **Developer-Friendly Integration:** Lightweight components and API connectors built for easy integration and scalability.

---

## 🛠️ Tech Stack

* **Frontend:** Framework/Library (e.g., Next.js / React / Vue)
* **Styling:** CSS Framework / Tailwind CSS
* **Hosting & Deployment:** GitHub Pages / Vercel / Netlify

---

## 💻 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:

* [Node.js](https://nodejs.org/?utm_source=gemini) (v18 or higher)
* `npm` or `yarn` / `pnpm`

### Local Setup

1. **Clone the repository:**
```bash
git clone https://github.com/Bloxology/bloxology.site.git
cd bloxology.site

```


2. **Install dependencies:**
```bash
npm install

```


3. **Run the development server:**
```bash
npm run dev

```


4. **Open in browser:**
Navigate to `http://localhost:3000` to see the site running locally.

### Google Analytics and Search Console

The web app supports Google Analytics 4 and Google Search Console verification through
Vite build-time environment variables:

```bash
VITE_GA_MEASUREMENT_ID=G-XXXXXXXXXX
VITE_GSC_VERIFICATION=your-search-console-verification-token
```

Set these variables in the production build environment (for example, the Vercel
project settings) and redeploy. Analytics records SPA page views as routes change,
while the Search Console token is added as a `google-site-verification` meta tag.
Leave either variable unset to disable that integration. See
`apps/web/.env.example` for the frontend configuration template.

---

## 📁 Repository Structure

```text
bloxology.site/
├── public/          # Static assets (images, icons, favicons)
├── src/             # Core application code
│   ├── components/  # UI components
│   ├── pages/       # Route pages or views
│   └── styles/      # Global and module styles
├── README.md        # Project documentation
└── package.json     # Project dependencies and scripts

```

---

## 🤝 Contributing

Contributions are welcome! If you'd like to improve the platform or report an issue:

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/amazing-feature`).
3. Commit your changes (`git commit -m 'Add amazing feature'`).
4. Push to the branch (`git push origin feature/amazing-feature`).
5. Open a Pull Request.

---

## 📄 License

This project is licensed under the [MIT License](https://www.google.com/search?q=LICENSE&utm_source=gemini).
