import staticData from "@/content/static-data.json";

// The same public snapshot is bundled for server and client components.
// This avoids Node-only filesystem imports in the browser bundle and runtime API calls.
export async function fetchUiStrings(lang, group) {
    return staticData.uiStrings?.[lang]?.[group] || {};
}

export async function getTeamStatic(lang) {
    return staticData.team?.[lang] || [];
}

export async function getDevicesStatic(lang) {
    return staticData.devices?.[lang] || [];
}

export async function getProductsStatic(lang) {
    return staticData.products?.[lang] || [];
}

export async function getProductStatic(lang, slug) {
    return staticData.productDetails?.[lang]?.[slug] || null;
}

export async function getAllSlugsStatic() {
    const slugs = new Set();
    for (const lang of ["fa", "en", "tr"]) {
        for (const product of staticData.products?.[lang] || []) {
            if (product.slug) slugs.add(product.slug);
        }
    }
    return Array.from(slugs);
}
