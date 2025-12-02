export const SUPPORTED_LANGS = ["fa", "en", "tr"];

export function getLangFromPath(pathname) {
    if (!pathname) return "fa";
    const segments = pathname.split("/").filter(Boolean);
    const first = segments[0];
    return SUPPORTED_LANGS.includes(first) ? first : "fa";
}

export function stripLang(pathname) {
    if (!pathname) return "/";
    const segments = pathname.split("/").filter(Boolean);
    const first = segments[0];
    if (SUPPORTED_LANGS.includes(first)) {
        const rest = segments.slice(1).join("/");
        return "/" + (rest || "");
    }
    return pathname;
}

export function buildUrl(lang, basePath) {
    if (!basePath || basePath === "/") return `/${lang}`;
    return `/${lang}${basePath}`;
}