# Project overview and preview

[Back to README](../README.md)

## Public snapshot and company website

The [company website](https://simurghchem.com/) is a live service. This repository
is a public frontend snapshot and is not guaranteed to match every subsequent
production change. Its included content supports independent local review.

The backend, database, administrative tools, credentials and production
configuration are maintained separately. Contact submission requires a configured
API even though the contact page itself can be rendered statically. Production
secrets and private organizational data do not belong in this public checkout.

```mermaid
flowchart LR
    Snapshot[Committed public content] --> Build[Next.js static build]
    Build --> Export[out/]
    Export --> Browser[Browser: fa / en / tr]
    API[Separately configured API] -. explicit data refresh .-> Snapshot
    Browser -. contact submission .-> API
```

## Screenshot provenance

The screenshots are taken from a local `npm run build` export of source revision
[`e544f12`](https://github.com/sarahghazavi/Simorgh-Website-Summer-Fall-1404/commit/e544f120135d062f2a5d0dbcb3be0ec4ad57c83b),
using the committed content without refreshing it from the company API.
Documentation additions do not change that application source.

- Persian home page: desktop viewport.
- English home page: 390 × 844 CSS-pixel mobile viewport.
- Turkish home page: desktop viewport.

These are presentation examples, not Lighthouse results or evidence of complete
device, browser, translation or accessibility coverage.

### Turkish desktop preview

![Turkish home page in the public static build](images/turkish-desktop.jpg)

## Reading the source

Start with [`app/[lang]/page.jsx`](../app/%5Blang%5D/page.jsx),
[`components/Navbar.jsx`](../components/Navbar.jsx) and
[`lib/i18n.js`](../lib/i18n.js). The
[development guide](development.md) explains the snapshot workflow and static
deployment. Public images remain in [`public/images/`](../public/images/).
