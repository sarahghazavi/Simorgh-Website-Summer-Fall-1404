const assert = require('node:assert/strict');
const { execFile } = require('node:child_process');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const { promisify } = require('node:util');
const { test } = require('node:test');

const run = promisify(execFile);
const script = path.resolve(__dirname, '../scripts/fetch-data.js');
const original = fs.readFileSync(path.resolve(__dirname, '../content/static-data.json'), 'utf8');

function fixture(t) {
    const cwd = fs.mkdtempSync(path.join(os.tmpdir(), 'simorgh-static-data-'));
    fs.mkdirSync(path.join(cwd, 'content'));
    const snapshot = path.join(cwd, 'content/static-data.json');
    fs.writeFileSync(snapshot, original);
    t.after(() => fs.rmSync(cwd, { recursive: true, force: true }));
    return { cwd, snapshot };
}

function execute(cwd, args = [], env = {}) {
    return run(process.execPath, [script, ...args], {
        cwd,
        env: { ...process.env, API_URL: '', NEXT_PUBLIC_API_URL: '', ...env },
    });
}

async function mockApi(t, handler) {
    const server = http.createServer(handler);
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    t.after(() => new Promise((resolve) => server.close(resolve)));
    return `http://127.0.0.1:${server.address().port}`;
}

test('ordinary preparation uses the committed snapshot even with an unavailable API', async (t) => {
    const { cwd, snapshot } = fixture(t);
    await execute(cwd, [], { API_URL: 'http://127.0.0.1:1' });
    assert.equal(fs.readFileSync(snapshot, 'utf8'), original);
});

test('an explicit refresh requires an API origin and preserves existing data', async (t) => {
    const { cwd, snapshot } = fixture(t);
    await assert.rejects(execute(cwd, ['--refresh']), /Set API_URL/);
    assert.equal(fs.readFileSync(snapshot, 'utf8'), original);
});

test('an HTTP failure aborts refresh without replacing the snapshot', async (t) => {
    const { cwd, snapshot } = fixture(t);
    const api = await mockApi(t, (_, res) => {
        res.writeHead(503);
        res.end('unavailable');
    });
    await assert.rejects(execute(cwd, ['--refresh'], { API_URL: api }), /503/);
    assert.equal(fs.readFileSync(snapshot, 'utf8'), original);
});

test('an invalid API response aborts refresh without replacing the snapshot', async (t) => {
    const { cwd, snapshot } = fixture(t);
    const api = await mockApi(t, (_, res) => {
        res.setHeader('content-type', 'application/json');
        res.end('{}');
    });
    await assert.rejects(execute(cwd, ['--refresh'], { API_URL: api }), /Unexpected API response/);
    assert.equal(fs.readFileSync(snapshot, 'utf8'), original);
});

test('a successful refresh replaces all three languages after fetching details', async (t) => {
    const { cwd, snapshot } = fixture(t);
    const requestedDetails = new Set();
    const api = await mockApi(t, (req, res) => {
        const url = new URL(req.url, 'http://localhost');
        const lang = url.searchParams.get('lang');
        let data = [];
        if (url.pathname === '/api/ui-strings/') {
            data = [{ key: 'example_label', value: `Content ${lang}` }];
        } else if (url.pathname === '/api/products/') {
            data = [{ slug: 'example-product' }];
        } else if (url.pathname === '/api/products/example-product/') {
            requestedDetails.add(lang);
            data = { slug: 'example-product', translation: { name: `Product ${lang}` } };
        }
        res.setHeader('content-type', 'application/json');
        res.end(JSON.stringify(data));
    });
    await execute(cwd, ['--refresh'], { API_URL: api });
    const data = JSON.parse(fs.readFileSync(snapshot, 'utf8'));
    for (const lang of ['fa', 'en', 'tr']) {
        assert.equal(data.uiStrings[lang].home.exampleLabel, `Content ${lang}`);
        assert.equal(data.products[lang][0].slug, 'example-product');
        assert.equal(data.productDetails[lang]['example-product'].translation.name, `Product ${lang}`);
    }
    assert.deepEqual([...requestedDetails].sort(), ['en', 'fa', 'tr']);
    assert.equal(fs.existsSync(`${snapshot}.tmp`), false);
});

test('incomplete local data fails preparation with an actionable error', async (t) => {
    const { cwd, snapshot } = fixture(t);
    fs.writeFileSync(snapshot, '{}');
    await assert.rejects(execute(cwd), /Missing UI strings/);
    assert.equal(fs.readFileSync(snapshot, 'utf8'), '{}');
});
