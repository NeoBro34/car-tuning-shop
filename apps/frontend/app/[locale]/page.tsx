import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { HomePage } from "@/features/home/components/home-page";
import { buildPageMetadata } from "@/lib/seo";

type HomeProps = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({
  params,
}: HomeProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "Home" });

  return buildPageMetadata({
    locale,
    title: "Premium Car Tuning Parts | Car Tuning Shop",
    description: t("description"),
    keywords: [
      "premium car tuning parts",
      "performance car parts",
      "automotive marketplace",
      "Korean tuning parts",
      "German performance parts",
    ],
  });
}

export default function Home() {
  return <HomePage />;
}
