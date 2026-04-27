const fs = require('fs');
const path = require('path');

const djangoDataPath = path.join(process.env.HOME, 'Documents/Simurgh/backend/all_catalog_data.json');

let rawData;
try {
    rawData = JSON.parse(fs.readFileSync(djangoDataPath, 'utf-8'));
    console.log(`✅ Loaded ${rawData.length} records from Django dump`);
} catch (err) {
    console.error(`❌ Could not read file: ${djangoDataPath}`);
    console.error('Make sure you have run: python manage.py dumpdata ...');
    process.exit(1);
}

const langs = ['fa', 'en', 'tr'];
const staticData = {
    uiStrings: { fa: {}, en: {}, tr: {} },
    team: { fa: [], en: [], tr: [] },
    devices: { fa: [], en: [], tr: [] },
    products: { fa: [], en: [], tr: [] },
    productDetails: { fa: {}, en: {}, tr: {} }
};

const tempProducts = {};
const tempDevices = {};
const tempMembers = {};

rawData.forEach(item => {
    const model = item.model;
    const fields = item.fields;
    const pk = item.pk;

    // ========== PRODUCTS ==========
    if (model === 'catalog.product') {
        tempProducts[pk] = {
            id: pk,
            slug: fields.slug,
            image_url: fields.image_url || '',
            price: fields.price,
            is_active: fields.is_active
        };
    }

    else if (model === 'catalog.producttranslation') {
        const lang = fields.language;
        const productId = fields.product;

        if (tempProducts[productId]) {
            const product = tempProducts[productId];
            staticData.products[lang].push({
                id: product.id,
                slug: product.slug,
                image_url: product.image_url,
                price: product.price,
                translation: {
                    name: fields.name,
                    short_description: fields.short_description || '',
                    description: fields.description || ''
                }
            });

            staticData.productDetails[lang][product.slug] = {
                id: product.id,
                slug: product.slug,
                image_url: product.image_url,
                price: product.price,
                translation: {
                    name: fields.name,
                    short_description: fields.short_description || '',
                    description: fields.description || ''
                }
            };
        }
    }

    // ========== DEVICES ==========
    else if (model === 'catalog.device') {
        tempDevices[pk] = {
            id: pk,
            slug: fields.slug,
            image_url: fields.image_url || '',
            is_active: fields.is_active
        };
    }

    else if (model === 'catalog.devicetranslation') {
        const lang = fields.language;
        const deviceId = fields.device;

        if (tempDevices[deviceId]) {
            const device = tempDevices[deviceId];
            staticData.devices[lang].push({
                id: device.id,
                slug: device.slug,
                image_url: device.image_url,
                translation: {
                    name: fields.name,
                    description: fields.description || ''
                }
            });
        }
    }

    // ========== TEAM MEMBERS ==========
    else if (model === 'catalog.teammember') {
        tempMembers[pk] = {
            id: pk,
            slug: fields.slug,
            image_url: fields.image_url || '',
            is_active: fields.is_active,
            is_lead: fields.is_lead || false
        };
    }

    else if (model === 'catalog.teammembertranslation') {
        const lang = fields.language;
        const memberId = fields.member;

        if (tempMembers[memberId]) {
            const member = tempMembers[memberId];
            staticData.team[lang].push({
                id: member.id,
                slug: member.slug,
                image_url: member.image_url,
                is_lead: member.is_lead,
                translation: {
                    full_name: fields.full_name,
                    role: fields.role || '',
                    bio: fields.bio || ''
                }
            });
        }
    }

    // ========== UI STRINGS ==========
    else if (model === 'catalog.uistring') {
        const lang = fields.language;
        const group = fields.group || 'general';
        const key = fields.key;
        const value = fields.value;

        if (!staticData.uiStrings[lang]) {
            staticData.uiStrings[lang] = {};
        }
        if (!staticData.uiStrings[lang][group]) {
            staticData.uiStrings[lang][group] = {};
        }

        const camelKey = key.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
        staticData.uiStrings[lang][group][camelKey] = value;
    }
});

for (const lang of langs) {
    for (const product of staticData.products[lang] || []) {
        if (product.slug && !staticData.productDetails[lang][product.slug]) {
            staticData.productDetails[lang][product.slug] = product;
        }
    }
}

const outputDir = path.join(process.cwd(), 'content');
if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

const outputPath = path.join(outputDir, 'static-data.json');
fs.writeFileSync(outputPath, JSON.stringify(staticData, null, 2));

console.log(`\n✅ Data converted successfully!`);
console.log(`📁 Saved to: ${outputPath}`);
console.log(`\n📊 Summary:`);
console.log(`   - Products (fa): ${staticData.products.fa.length}`);
console.log(`   - Products (en): ${staticData.products.en.length}`);
console.log(`   - Products (tr): ${staticData.products.tr.length}`);
console.log(`   - Devices (fa): ${staticData.devices.fa.length}`);
console.log(`   - Devices (en): ${staticData.devices.en.length}`);
console.log(`   - Devices (tr): ${staticData.devices.tr.length}`);
console.log(`   - Team (fa): ${staticData.team.fa.length}`);
console.log(`   - Team (en): ${staticData.team.en.length}`);
console.log(`   - Team (tr): ${staticData.team.tr.length}`);
console.log(`   - UI Strings groups: ${Object.keys(staticData.uiStrings.fa).join(', ')}`);