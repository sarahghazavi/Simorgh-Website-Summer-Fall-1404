import { redirect } from "next/navigation";

export const dynamic = "force-static";

export async function generateStaticParams() {
  return [
    { lang: 'fa' },
    { lang: 'en' },
    { lang: 'tr' },
  ];
}

export default function RootPage() {
  redirect("/fa");
}
