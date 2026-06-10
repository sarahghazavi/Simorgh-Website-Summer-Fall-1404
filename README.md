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

* Node.js
* npm

A recent LTS version of Node.js is recommended.

### Clone the Repository

```bash
git clone https://github.com/sarahghazavi/Simorgh-Website-Summer-Fall-1404.git
cd Simorgh-Website-Summer-Fall-1404
```

### Install Dependencies

```bash
npm install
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

---

## 🔌 Backend

This repository contains only the public frontend source code.

The following items are maintained separately and are intentionally excluded:

* Backend source code
* Database configuration
* API credentials
* Environment variables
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
