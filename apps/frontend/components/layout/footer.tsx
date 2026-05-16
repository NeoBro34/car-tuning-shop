import { Link } from "@/i18n/navigation";
import {
  ArrowUpRight,
  Camera,
  Globe2,
  Languages,
  Mail,
  MapPin,
  Phone,
  Play,
  Radio,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

const footerLinks = [
  {
    titleKey: "categoriesTitle",
    links: [
      { href: "/products", label: "Exhaust" },
      { href: "/products", label: "Suspension" },
      { href: "/products", label: "Turbo" },
      { href: "/products", label: "Wheels" },
    ],
  },
  {
    titleKey: "shop",
    links: [
      { href: "/", labelKey: "home", namespace: "Common" },
      { href: "/products", labelKey: "products", namespace: "Common" },
      { href: "/checkout", labelKey: "checkout", namespace: "Common" },
      { href: "/login", labelKey: "account", namespace: "Common" },
    ],
  },
  {
    titleKey: "connect",
    links: [
      { href: "mailto:sales@cartuning.shop", labelKey: "email" },
      { href: "tel:+15550120448", labelKey: "phone" },
      { href: "/admin", labelKey: "admin", namespace: "Common" },
      { href: "/register", labelKey: "register", namespace: "Common" },
    ],
  },
];

const socialLinks = [
  { href: "https://www.instagram.com", icon: Camera, label: "Instagram" },
  { href: "https://www.youtube.com", icon: Play, label: "YouTube" },
  { href: "https://www.facebook.com", icon: Radio, label: "Community" },
];

export function Footer() {
  const common = useTranslations("Common");
  const t = useTranslations("Footer");

  return (
    <footer className="relative overflow-hidden bg-zinc-950 text-white">
      <Image
        alt="Sport tuned BMW performance car"
        className="object-cover object-center opacity-65"
        fill
        sizes="100vw"
        src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=2200&q=82"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.66)_48%,rgba(127,29,29,0.4)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(249,115,22,0.22),transparent_28rem),linear-gradient(180deg,rgba(9,9,11,0.28)_0%,rgba(9,9,11,0.9)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-red-300/60 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="grid gap-10 border-b border-white/15 pb-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-red-200">
              {t("eyebrow")}
            </p>
            <h2 className="mt-4 max-w-3xl text-4xl font-black leading-none tracking-tight text-white sm:text-6xl lg:text-7xl">
              {t("headline")}
            </h2>
          </div>

          <div className="max-w-xl lg:justify-self-end">
            <p className="text-base leading-7 text-zinc-200">
              {t("description")}
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-5 text-sm font-black text-zinc-950 transition hover:bg-red-100"
                href="/products"
              >
                {common("browseProducts")}
                <ArrowUpRight aria-hidden="true" className="size-4" />
              </Link>
              <Link
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/25 px-5 text-sm font-black text-white transition hover:bg-white/10"
                href="/register"
              >
                {common("createAccount")}
              </Link>
            </div>
          </div>
        </div>

        <div className="grid gap-10 py-10 lg:grid-cols-[1fr_1.25fr]">
          <div className="space-y-5">
            <Link
              className="inline-flex items-center gap-3 text-2xl font-black tracking-tight text-white"
              href="/"
            >
              <span className="grid size-10 place-items-center rounded-md bg-gradient-to-br from-red-500 to-orange-500">
                <Globe2 aria-hidden="true" className="size-5" />
              </span>
              Car Tuning Shop
            </Link>
            <div className="grid gap-3 text-sm font-semibold text-zinc-300">
              <p className="flex items-center gap-3">
                <Mail aria-hidden="true" className="size-4 text-red-200" />
                sales@cartuning.shop
              </p>
              <p className="flex items-center gap-3">
                <Phone aria-hidden="true" className="size-4 text-red-200" />
                +1 (555) 012-0448
              </p>
              <p className="flex items-center gap-3">
                <MapPin aria-hidden="true" className="size-4 text-red-200" />
                {t("location")}
              </p>
              <p className="flex items-center gap-3">
                <Languages aria-hidden="true" className="size-4 text-red-200" />
                English / O'zbek / Русский / 한국어
              </p>
            </div>
            <div className="flex gap-2">
              {socialLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <a
                    aria-label={item.label}
                    className="grid size-10 place-items-center rounded-md border border-white/10 bg-white/[0.06] text-zinc-300 transition hover:border-orange-300/45 hover:text-white"
                    href={item.href}
                    key={item.label}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <Icon aria-hidden="true" className="size-4" />
                  </a>
                );
              })}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {footerLinks.map((group) => (
              <div key={group.titleKey}>
                <h3 className="text-sm font-black uppercase tracking-[0.16em] text-white">
                  {t(group.titleKey)}
                </h3>
                <ul className="mt-4 grid gap-3">
                  {group.links.map((link) => (
                    <li
                      key={`${group.titleKey}-${"label" in link ? link.label : link.labelKey}`}
                    >
                      <Link
                        className="text-sm font-semibold text-zinc-300 transition hover:text-white"
                        href={link.href}
                      >
                        {"label" in link
                          ? link.label
                          : link.namespace === "Common"
                            ? common(link.labelKey)
                            : t(link.labelKey)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/15 pt-6 text-sm font-semibold text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <p>{t("copyright")}</p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link className="transition hover:text-white" href="/products">
              {t("catalog")}
            </Link>
            <Link className="transition hover:text-white" href="/cart">
              {common("cart")}
            </Link>
            <Link className="transition hover:text-white" href="/checkout">
              {t("orders")}
            </Link>
          </div>
        </div>

        <p className="mt-10 select-none text-[clamp(3rem,12vw,10rem)] font-black leading-none tracking-normal text-white/10">
          TUNING
        </p>
      </div>
    </footer>
  );
}
