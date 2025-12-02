function toCamel(str) {
    // "hero_title" -> "heroTitle"
    return str.replace(/_([a-z])/g, (_, c) => c.toUpperCase());
}

export async function fetchUiStrings(lang, group) {
    const base = process.env.NEXT_PUBLIC_API_URL;
    if (!base) {
        console.warn("NEXT_PUBLIC_API_URL is not set");
        return {};
    }

    try {
        const res = await fetch(
            `${base}/api/ui-strings/?lang=${lang}&group=${encodeURIComponent(group)}`
        );

        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }

        const data = await res.json();
        const map = {};
        for (const item of data) {
            // convert DB key to camelCase
            const key = toCamel(item.key);
            map[key] = item.value;
        }
        return map; // e.g. { brand: "...", slogan: "...", quickAccess: "..." }
    } catch (err) {
        console.error("Failed to load UI strings", err);
        return {};
    }
}
