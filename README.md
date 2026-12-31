# Simorgh Advanced Materials — Public Frontend

A responsive corporate website built with **Next.js, React, JavaScript and
Tailwind CSS**, with Persian, English and Turkish routes.

Developed by **Sara Ghazavi** for Simorgh Advanced Materials.

[Company website](https://simurghchem.com/) ·
[Development guide](docs/development.md) ·
[Project scope and screenshots](docs/project-overview.md)

## Project scope

This repository publishes a static frontend snapshot of the company website.
It demonstrates multilingual routing, Persian RTL and English/Turkish LTR
layouts, reusable components, product pages, laboratory equipment, company and
team information, responsive navigation and a contact interface.

The company website linked above is maintained separately and can evolve
independently of this public snapshot. The backend, database, private
administration and production configuration are maintained separately.

| In this public checkout | Requires a separately configured backend |
| --- | --- |
| Browse and build pages using committed public content | Submit contact messages |
| Generate and preview a static `out/` directory | Deliberately refresh the public content snapshot |

## Screenshots

These are captures of a local build of this public repository. They do not imply
that the live production site is identical. See the
[preview notes](docs/project-overview.md#screenshot-provenance).

| Persian desktop | English mobile |
| --- | --- |
| ![Persian home page in the public static build](docs/images/persian-desktop.jpg) | ![English home page at a mobile viewport](docs/images/english-mobile.jpg) |

## Quick start

Use Node.js **22.9+** and npm; the engine requirement is recorded in
[`package.json`](package.json).

```bash
git clone https://github.com/sarahghazavi/Simorgh-Website-Summer-Fall-1404.git
cd Simorgh-Website-Summer-Fall-1404
npm ci
npm run dev
```

| Language | Local route | Direction |
| --- | --- | --- |
| Persian | `http://localhost:3000/fa/` | RTL |
| English | `http://localhost:3000/en/` | LTR |
| Turkish | `http://localhost:3000/tr/` | LTR |

## Build, preview and test

```bash
npm test
npm run build
npm start
```

The build uses Next.js static export and writes `out/`. `npm start` serves that
directory at `http://127.0.0.1:3000`; rebuild before previewing source or
environment changes. For static deployment, publish the contents of `out/` while
preserving the directory structure.

The six existing regression tests cover snapshot preparation and optional API
refresh behavior. They do not measure visual quality, accessibility or live
contact delivery. The [development guide](docs/development.md) preserves the
full setup, environment, content-refresh and deployment instructions.

## Repository map

| Path | Purpose |
| --- | --- |
| [`app/`](app/) | App Router pages and language routes |
| [`components/`](components/) | Shared interface components |
| [`content/`](content/) | Committed public content snapshot and supporting data |
| [`lib/`](lib/) | Routing and client helpers |
| [`public/`](public/) | Public images and browser-readable snapshot |
| [`scripts/`](scripts/) | Snapshot preparation and explicit refresh |
| [`tests/`](tests/) | Snapshot regression tests |

Application source is JavaScript/JSX. TypeScript and type declarations are
present in development dependencies; the application has not been converted
to TypeScript.
