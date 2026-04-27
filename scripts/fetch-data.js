const fs = require('fs');
const path = require('path');

const API = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000";
const langs = ["fa", "en", "tr"];

async function fetchJson(url) {
    try {
        const res = await fetch(url);
        if (!res.ok) return null;
        return res.json();
    } catch (err) {
        console.warn(`Failed to fetch ${url}:`, err.message);
        return null;
    }
}

async function fetchAllData() {
    console.log("🚀 Starting data collection for static export...");

    const allData = {
        uiStrings: {},
        team: {},
        devices: {},
        products: {},
        productDetails: {}
    };

    const uiGroups = [
        "home",
        "metadata",
        "about", "team_card",
        "contact",
        "devices",
        "footer", "navbar", "side",
        "products", "product_detail", "product_card"];

    for (const lang of langs) {
        allData.uiStrings[lang] = {};

        for (const group of uiGroups) {
            const url = `${API}/api/ui-strings/?lang=${lang}&group=${group}`;
            const data = await fetchJson(url);

            if (data && Array.isArray(data)) {
                const obj = {};
                for (const item of data) {
                    const key = item.key.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
                    obj[key] = item.value;
                }
                allData.uiStrings[lang][group] = obj;
                console.log(`✅ uiStrings/${lang}/${group}`);
            } else {
                allData.uiStrings[lang][group] = {};
                console.warn(`⚠️ uiStrings/${lang}/${group} failed`);
            }
        }
    }

    for (const lang of langs) {
        const data = await fetchJson(`${API}/api/team/?lang=${lang}`);
        allData.team[lang] = data || [];
        console.log(`✅ team/${lang} (${allData.team[lang].length} items)`);
    }

    for (const lang of langs) {
        const data = await fetchJson(`${API}/api/devices/?lang=${lang}`);
        allData.devices[lang] = data || [];
        console.log(`✅ devices/${lang} (${allData.devices[lang].length} items)`);
    }

    for (const lang of langs) {
        const data = await fetchJson(`${API}/api/products/?lang=${lang}`);
        allData.products[lang] = data || [];
        console.log(`✅ products/${lang} (${allData.products[lang].length} items)`);
    }

    for (const lang of langs) {
        allData.productDetails[lang] = {};
        const products = allData.products[lang];

        for (const product of products) {
            const slug = product.slug;
            if (slug) {
                const data = await fetchJson(`${API}/api/products/${slug}/?lang=${lang}`);
                if (data) {
                    allData.productDetails[lang][slug] = data;
                    console.log(`✅ productDetails/${lang}/${slug}`);
                }
            }
        }
    }

    const outputDir = path.join(process.cwd(), 'content');
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    const outputPath = path.join(outputDir, 'static-data.json');
    fs.writeFileSync(outputPath, JSON.stringify(allData, null, 2));
    console.log(`\n✅ All data saved to ${outputPath}`);
}

fetchAllData().catch(console.error);