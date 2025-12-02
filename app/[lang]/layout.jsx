const SUPPORTED_LANGS = ["fa", "en", "tr"];

export const dynamicParams = false;

export function generateStaticParams() {
    return SUPPORTED_LANGS.map((lang) => ({ lang }));
}

export default function LangLayout({ children }) {
    return <>{children}</>;
}
