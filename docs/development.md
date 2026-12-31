# Development and static deployment

[Back to README](../README.md)

These instructions apply to the public static snapshot. The independently
maintained company site can use a different deployment. Public previewing does
not require backend credentials; contact submission requires a configured API.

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

Preview the static production build:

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


## Verification scope

The six existing regression tests use temporary directories and a local mock
API. They check ordinary preparation, missing API configuration, HTTP errors,
invalid responses, successful three-language refreshes and incomplete local
data. The test server needs permission to listen on loopback.

These tests do not audit visual quality, accessibility or live contact delivery.
Do not send real contact messages merely to review the public frontend.
