const fs = require('node:fs');
const path = require('node:path');

const langs = ['fa', 'en', 'tr'];
const uiGroups = [
    'home', 'metadata', 'about', 'team_card', 'contact', 'devices',
    'footer', 'navbar', 'side', 'products', 'product_detail', 'product_card',
];
const outputPath = path.join(process.cwd(), 'content', 'static-data.json');

function isObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function validateSnapshot(data) {
    for (const lang of langs) {
        for (const group of uiGroups) {
            if (!isObject(data?.uiStrings?.[lang]?.[group])) {
                throw new Error(`Missing UI strings: ${lang}/${group}`);
            }
        }
        for (const section of ['team', 'devices', 'products']) {
            if (!Array.isArray(data?.[section]?.[lang])) {
                throw new Error(`Expected an array: ${section}/${lang}`);
            }
        }
        if (!isObject(data?.productDetails?.[lang])) {
            throw new Error(`Missing product details: ${lang}`);
        }
        for (const product of data.products[lang]) {
            if (typeof product.slug !== 'string' || !product.slug ||
                !isObject(data.productDetails[lang][product.slug])) {
                throw new Error(`Missing product detail for ${lang}/${product.slug}`);
            }
        }
    }
}

async function fetchJson(url, expectArray) {
    const response = await fetch(url, { signal: AbortSignal.timeout(10000) });
    if (!response.ok) {
        throw new Error(`API request failed (${response.status}): ${url}`);
    }
    const data = await response.json();
    if (expectArray ? !Array.isArray(data) : !isObject(data)) {
        throw new Error(`Unexpected API response: ${url}`);
    }
    return data;
}

async function refreshSnapshot() {
    const configuredApi = (process.env.API_URL || process.env.NEXT_PUBLIC_API_URL || '').trim();
    if (!configuredApi) {
        throw new Error('Set API_URL or NEXT_PUBLIC_API_URL before running npm run data:refresh.');
    }
    const parsedApi = new URL(configuredApi);
    if (!['http:', 'https:'].includes(parsedApi.protocol)) {
        throw new Error('The API URL must use HTTP or HTTPS.');
    }
    const api = configuredApi.replace(/\/+$/, '');
    const allData = { uiStrings: {}, team: {}, devices: {}, products: {}, productDetails: {} };

    for (const lang of langs) {
        allData.uiStrings[lang] = {};
        for (const group of uiGroups) {
            const strings = await fetchJson(`${api}/api/ui-strings/?lang=${lang}&group=${group}`, true);
            const mapped = {};
            for (const item of strings) {
                if (typeof item.key !== 'string' || typeof item.value !== 'string') {
                    throw new Error(`Invalid UI string: ${lang}/${group}`);
                }
                const key = item.key.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
                mapped[key] = item.value;
            }
            allData.uiStrings[lang][group] = mapped;
        }
        for (const section of ['team', 'devices', 'products']) {
            allData[section][lang] = await fetchJson(`${api}/api/${section}/?lang=${lang}`, true);
        }
        allData.productDetails[lang] = {};
        for (const product of allData.products[lang]) {
            if (typeof product.slug !== 'string' || !product.slug) {
                throw new Error(`Product without a slug: ${lang}`);
            }
            const detail = await fetchJson(`${api}/api/products/${encodeURIComponent(product.slug)}/?lang=${lang}`, false);
            allData.productDetails[lang][product.slug] = detail;
        }
    }

    validateSnapshot(allData);
    // Only replace the last usable snapshot after every API request has succeeded.
    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    const temporaryPath = `${outputPath}.tmp`;
    try {
        fs.writeFileSync(temporaryPath, JSON.stringify(allData, null, 2) + '\n');
        fs.renameSync(temporaryPath, outputPath);
    } finally {
        if (fs.existsSync(temporaryPath)) fs.unlinkSync(temporaryPath);
    }
    console.log('Updated content/static-data.json. Review the diff before committing it.');
}

async function main() {
    if (process.argv.includes('--refresh')) {
        await refreshSnapshot();
        return;
    }
    const snapshot = JSON.parse(fs.readFileSync(outputPath, 'utf8'));
    validateSnapshot(snapshot);
    console.log('Using the committed static-data.json snapshot; no API request is needed.');
}

main().catch((error) => {
    console.error(`Static data error: ${error.message}`);
    process.exitCode = 1;
});
