# Simorgh Advanced Materials Website

**Frontend implementation of a responsive, three-language corporate website built with Next.js, React, and Tailwind CSS.**

[Live Website](https://simurghchem.com/)

> Developed by *Sara Ghazavi*

---

## 📝 Overview

This repository contains the **frontend application** for the Simorgh Advanced Materials corporate website.

The website was designed and developed to present the company's products, laboratory equipment, services, organizational information, and contact details through a modern and responsive interface.

The application supports three languages:

* Persian
* English
* Turkish

The backend is maintained in a separate private repository and is not included in this project.

---

## ✨ Features

* Responsive design for desktop, tablet, and mobile devices
* Three-language interface with dedicated language routes
* Persian RTL and English/Turkish LTR layouts
* Reusable React components
* Product listing and product detail pages
* Laboratory equipment pages
* Company overview and team-member sections
* Responsive navigation drawer
* Contact page and contact form
* Structured multilingual content
* Production deployment on a custom domain
* Frontend integration with a separately maintained backend

---

## 🛠️ Tech Stack

* **Framework:** Next.js
* **UI Library:** React
* **Language:** JavaScript
* **Styling:** Tailwind CSS and CSS
* **Routing:** Next.js App Router
* **Build Tooling:** PostCSS
* **Deployment:** Production server with custom domain

---

## 🌐 Supported Languages

| Language | Route | Layout |
| -------- | ----- | ------ |
| Persian  | `/fa` | RTL    |
| English  | `/en` | LTR    |
| Turkish  | `/tr` | LTR    |

Language-specific content is separated from reusable interface components to simplify maintenance and future content updates.

---

## 📄 Main Pages

* Home
* Products
* Product details
* Laboratory equipment
* About the company
* Team members
* Contact information

---

## 🚀 Getting Started

### Prerequisites

Install:

* Node.js 22.9+ (a maintained LTS release is recommended)
* npm

The public repository includes `content/static-data.json`, a public content
snapshot used by both server and client components. You can browse and build
the site without access to the private backend. The contact form still needs
a configured backend API to submit messages.

### Clone the Repository

```bash
git clone https://github.com/sarahghazavi/Simorgh-Website-Summer-Fall-1404.git
cd Simorgh-Website-Summer-Fall-1404
```

### Install Dependencies

```bash
npm ci
```

### Run the Development Server

```bash
npm run dev
```

Open the application at:

```text
http://localhost:3000
```

---

## 📦 Production Build

Create an optimized production build:

```bash
npm run build
```

Run the production server:

```bash
npm start
```

This project uses Next.js static export (`output: "export"`). `npm run build`
generates the deployable `out/` directory. `npm start` serves that directory
at `http://127.0.0.1:3000` for local preview; it does not run a Next.js server.
Rebuild after changing source code, environment variables, or snapshot data.
For deployment, publish the contents of `out/` to a static host such as Nginx
or Apache, preserving its directory structure.

### Refreshing content from the backend (optional)

Normal `dev` and `build` commands validate the committed snapshot without
fetching from the API or overwriting its contents. To refresh it deliberately:

```bash
cp .env.example .env.local
# Set API_URL or NEXT_PUBLIC_API_URL in .env.local to the intended API origin.
npm run data:refresh
npm run build
```

`API_URL` is used by the refresh script; `NEXT_PUBLIC_API_URL` is also visible
to the browser and is used by the contact form. Do not put credentials in the
public variable. The refresh is all-or-nothing: a failed request exits with an
error and preserves the previous snapshot. Review the snapshot diff before
committing updated public content.

### Regression tests

```bash
npm test
```

The tests use a local mock API to verify that ordinary builds preserve the
snapshot and that unsuccessful refreshes cannot replace it with empty data.

---

## 🔌 Backend

This repository contains only the public frontend source code.

The following items are maintained separately and are intentionally excluded:

* Backend source code
* Database configuration
* API credentials
* Secret environment-variable values
* Deployment secrets
* Private organizational data

---

## 🎯 Project Highlights

* Built for a real company and deployed to production
* Supports Persian, English, and Turkish
* Handles both RTL and LTR layouts
* Uses modular and reusable frontend components
* Includes structured product, equipment, company, and contact pages
* Separates the public frontend from the private backend

---

## 👩‍💻 Author

**Sara Ghazavi**
