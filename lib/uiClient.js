function toCamel(str) {
    return str.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
}

let serverData = null;

async function loadServerData() {
    if (serverData) return serverData;

    try {
        const fs = require('fs');
        const path = require('path');

        const paths = [
            path.join(process.cwd(), 'content', 'static-data.json'),
            path.join(process.cwd(), 'public', 'static-data.json'),
        ];

        for (const filePath of paths) {
            if (fs.existsSync(filePath)) {
                serverData = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
                console.log(`✅ Loaded static data from ${filePath}`);
                return serverData;
            }
        }
        console.warn('⚠️ static-data.json not found');
    } catch (err) {
        console.error('Failed to load static data on server:', err);
    }

    return {};
}

async function loadClientData() {
    if (typeof window === 'undefined') {
        return {};
    }

    try {
        const res = await fetch('/static-data.json');
        if (res.ok) {
            return await res.json();
        }
    } catch (err) {
        console.error('Failed to fetch static-data.json:', err);
    }
    return {};
}

async function loadData() {
    const isServer = typeof window === 'undefined';

    if (isServer) {
        return loadServerData();
    } else {
        return loadClientData();
    }
}

export async function fetchUiStrings(lang, group) {
    const data = await loadData();
    return data?.uiStrings?.[lang]?.[group] || {};
}

export async function getTeamStatic(lang) {
    const data = await loadData();
    return data?.team?.[lang] || [];
}

export async function getDevicesStatic(lang) {
    const data = await loadData();
    return data?.devices?.[lang] || [];
}

export async function getProductsStatic(lang) {
    const data = await loadData();
    return data?.products?.[lang] || [];
}

export async function getProductStatic(lang, slug) {
    const data = await loadData();
    return data?.productDetails?.[lang]?.[slug] || null;
}

export async function getAllSlugsStatic() {
    const data = await loadData();
    const slugs = new Set();

    for (const lang of ['fa', 'en', 'tr']) {
        const products = data?.products?.[lang] || [];
        products.forEach(p => {
            if (p.slug) slugs.add(p.slug);
        });
    }

    return Array.from(slugs);
}