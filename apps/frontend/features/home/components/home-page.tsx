"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  BadgeCheck,
  Bolt,
  Boxes,
  Car,
  Check,
  ChevronRight,
  CreditCard,
  Gauge,
  Headphones,
  Search,
  ShoppingCart,
  Sparkles,
  Truck,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import type { FormEvent } from "react";
import { useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import { Link, useRouter } from "@/i18n/navigation";
import {
  getBrands,
  getCarModels,
  getCategories,
  getProducts,
} from "@/features/products/product.service";
import {
  formatPrice,
  getDiscountPercentage,
} from "@/features/products/product-format";
import type {
  Brand,
  CarModel,
  Category,
  Product,
} from "@/features/products/product.types";
import { mediaUrl } from "@/lib/media-url";
import { useCartStore } from "@/store/cart-store";

const heroImage =
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=2400&q=82";

const brandExamples = [
  "BMW",
  "Mercedes-Benz",
  "Audi",
  "Porsche",
  "Hyundai",
  "Kia",
  "Genesis",
  "Tesla",
];

const fallbackModels = [
  "M3 Competition",
  "C63 AMG",
  "RS5 Sportback",
  "911 Carrera",
  "Avante N",
  "Stinger GT",
];

const categories = [
  {
    name: "Exhaust",
    meta: "Titanium tone and flow",
    image:
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Suspension",
    meta: "Street stance to track control",
    image:
      "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Turbo",
    meta: "Boost hardware and charge flow",
    image:
      "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Wheels",
    meta: "Forged fitment and grip",
    image:
      "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Body Kits",
    meta: "Aero, lips, diffusers",
    image:
      "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Brake System",
    meta: "Stopping power for fast builds",
    image:
      "https://images.unsplash.com/photo-1525609004556-c46c7d6cf023?auto=format&fit=crop&w=1200&q=80",
  },
];

const builds = [
  {
    title: "BMW M5 Build",
    spec: "Stage 2 / forged wheels / ceramic brake kit",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1400&q=82",
  },
  {
    title: "AMG Night Package",
    spec: "Carbon aero / exhaust / lowered stance",
    image:
      "https://images.unsplash.com/photo-1549927681-0b673b8243ab?auto=format&fit=crop&w=1400&q=82",
  },
  {
    title: "Supra Street Build",
    spec: "Turbo support / coilovers / street aero",
    image:
      "https://images.unsplash.com/photo-1611859266238-4b98091d9d9b?auto=format&fit=crop&w=1400&q=82",
  },
];

const gallery = [
  "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=900&q=78",
  "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=900&q=78",
  "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=900&q=78",
  "https://images.unsplash.com/photo-1511919884226-fd3cad34687c?auto=format&fit=crop&w=900&q=78",
  "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=900&q=78",
];

const services = [
  { icon: Truck, title: "Fast Delivery", text: "Quick dispatch for active builds." },
  { icon: BadgeCheck, title: "Premium Quality", text: "Curated parts from trusted suppliers." },
  { icon: CreditCard, title: "Secure Payment", text: "Protected checkout from cart to order." },
  { icon: Headphones, title: "Expert Support", text: "Fitment help for enthusiasts and shops." },
];

function SectionHeading({
  eyebrow,
  title,
  text,
}: {
  eyebrow: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="text-xs font-black uppercase tracking-[0.22em] text-orange-300">
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-black uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {text ? (
        <p className="mt-4 text-sm leading-7 text-zinc-400 sm:text-base">{text}</p>
      ) : null}
    </div>
  );
}

function useHomeData() {
  const [products, setProducts] = useState<Product[]>([]);
  const [brands, setBrands] = useState<Brand[]>([]);
  const [categoriesData, setCategoriesData] = useState<Category[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    async function load() {
      try {
        const [productResponse, brandResponse, categoryResponse] =
          await Promise.all([
            getProducts({ limit: 6, offset: 0 }),
            getBrands(),
            getCategories(),
          ]);

        if (!mounted) {
          return;
        }

        setProducts(productResponse.items);
        setBrands(brandResponse.items);
        setCategoriesData(categoryResponse.items);
      } catch {
        if (mounted) {
          setProducts([]);
          setBrands([]);
          setCategoriesData([]);
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    load();

    return () => {
      mounted = false;
    };
  }, []);

  return { brands, categoriesData, isLoading, products };
}

function CompatibilitySearch({ brands }: { brands: Brand[] }) {
  const router = useRouter();
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [models, setModels] = useState<CarModel[]>([]);
  const availableBrands = brands.length > 0 ? brands.map((item) => item.name) : brandExamples;
  const availableModels = models.length > 0 ? models.map((item) => item.name) : fallbackModels;

  useEffect(() => {
    let mounted = true;
    const selectedBrand = brands.find(
      (item) => item.name.toLowerCase() === brand.toLowerCase(),
    );

    if (!selectedBrand) {
      setModels([]);
      return;
    }
    const selectedBrandId = selectedBrand.id;

    async function loadModels() {
      try {
        const response = await getCarModels(selectedBrandId);
        if (mounted) {
          setModels(response.items);
        }
      } catch {
        if (mounted) {
          setModels([]);
        }
      }
    }

    loadModels();

    return () => {
      mounted = false;
    };
  }, [brand, brands]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    router.push("/products");
  }

  return (
    <motion.form
      className="relative mx-auto -mt-12 grid w-[calc(100%-2rem)] max-w-6xl gap-3 rounded-lg border border-white/12 bg-zinc-950/86 p-4 shadow-2xl shadow-black/50 backdrop-blur-xl sm:grid-cols-[1fr_1fr_auto] sm:p-5"
      initial={{ opacity: 0, y: 18 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      viewport={{ once: true }}
      whileInView={{ opacity: 1, y: 0 }}
      onSubmit={submit}
    >
      <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-orange-300/80 to-transparent" />
      <label className="group grid gap-2">
        <span className="text-xs font-black uppercase tracking-[0.18em] text-zinc-500">
          Select Brand
        </span>
        <div className="relative">
          <Car className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-red-300" />
          <input
            className="auto-input h-12 w-full rounded-md pl-10 pr-3 text-sm font-bold"
            list="home-brands"
            onChange={(event) => {
              setBrand(event.target.value);
              setModel("");
            }}
            placeholder="BMW, Hyundai, Porsche..."
            value={brand}
          />
          <datalist id="home-brands">
            {availableBrands.map((item) => (
              <option key={item} value={item} />
            ))}
          </datalist>
        </div>
      </label>
      <label className="group grid gap-2">
        <span className="text-xs font-black uppercase tracking-[0.18em] text-zinc-500">
          Select Model
        </span>
        <div className="relative">
          <Gauge className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-orange-300" />
          <input
            className="auto-input h-12 w-full rounded-md pl-10 pr-3 text-sm font-bold"
            list="home-models"
            onChange={(event) => setModel(event.target.value)}
            placeholder="M3, Avante N, 911..."
            value={model}
          />
          <datalist id="home-models">
            {availableModels.map((item) => (
              <option key={item} value={item} />
            ))}
          </datalist>
        </div>
      </label>
      <button className="btn-primary h-12 gap-2 self-end" type="submit">
        <Search className="size-4" />
        Find Parts
      </button>
    </motion.form>
  );
}

function FeaturedProductCard({
  product,
  brand,
  category,
}: {
  product: Product;
  brand?: Brand;
  category?: Category;
}) {
  const common = useTranslations("Common");
  const productText = useTranslations("Products");
  const shouldReduceMotion = useReducedMotion();
  const addItem = useCartStore((state) => state.addItem);
  const mainImage = product.images.find((image) => image.is_main) ?? product.images[0];
  const mainImageUrl = mediaUrl(mainImage?.image_url);
  const discount = getDiscountPercentage(product.price, product.discount_price);
  const isOutOfStock = product.stock_quantity <= 0;
  const activePrice = product.discount_price ?? product.price;

  async function addToCart() {
    if (isOutOfStock) {
      return;
    }

    try {
      await addItem(product, 1);
      toast.success(productText("added"));
    } catch {
      toast.error(productText("addError"));
    }
  }

  return (
    <motion.article
      className="group flex h-full flex-col overflow-hidden rounded-lg border border-white/10 bg-zinc-950/88 shadow-2xl shadow-black/30 transition hover:border-orange-300/45"
      whileHover={shouldReduceMotion ? undefined : { y: -6 }}
    >
      <Link
        className="relative aspect-[4/3] overflow-hidden bg-zinc-900"
        href={`/products/${product.slug}`}
      >
        {mainImageUrl ? (
          <Image
            alt={product.name}
            className="object-cover transition duration-500 group-hover:scale-105"
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            src={mainImageUrl}
          />
        ) : (
          <div className="grid h-full place-items-center bg-[radial-gradient(circle_at_50%_35%,rgba(239,68,68,0.22),transparent_35%),#111113]">
            <Boxes className="size-10 text-zinc-700" />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {discount ? (
            <span className="rounded bg-red-500 px-2.5 py-1 text-xs font-black text-white">
              -{discount}%
            </span>
          ) : null}
          <span className="rounded bg-emerald-400 px-2.5 py-1 text-xs font-black text-zinc-950">
            {isOutOfStock ? common("outOfStock") : common("inStock")}
          </span>
        </div>
      </Link>
      <div className="flex min-h-[17.5rem] flex-1 flex-col p-4">
        <div className="min-h-7 flex flex-wrap gap-2 text-xs font-bold text-zinc-400">
          <span className="rounded bg-white/[0.06] px-2 py-1">
            {brand?.name ?? `${common("brand")} #${product.brand_id}`}
          </span>
          <span className="rounded bg-white/[0.06] px-2 py-1">
            {category?.name ?? `${common("category")} #${product.category_id}`}
          </span>
        </div>
        <Link
          className="mt-3 line-clamp-2 min-h-14 text-lg font-black text-white transition hover:text-orange-200"
          href={`/products/${product.slug}`}
        >
          {product.name}
        </Link>
        <p className="mt-2 line-clamp-2 min-h-12 text-sm leading-6 text-zinc-500">
          {product.description}
        </p>
        <div className="mt-auto flex items-end justify-between gap-3 pt-4">
          <div>
            <p className="text-2xl font-black text-white">{formatPrice(activePrice)}</p>
            {product.discount_price ? (
              <p className="text-sm text-zinc-500 line-through">
                {formatPrice(product.price)}
              </p>
            ) : null}
          </div>
          <p className="text-xs font-black uppercase tracking-wide text-orange-300">
            {productText("left", { count: product.stock_quantity })}
          </p>
        </div>
        <button
          className="btn-primary mt-5 w-full gap-2 disabled:cursor-not-allowed disabled:bg-zinc-800 disabled:text-zinc-500 disabled:shadow-none"
          disabled={isOutOfStock}
          onClick={addToCart}
          type="button"
        >
          <ShoppingCart className="size-4" />
          {isOutOfStock ? common("outOfStock") : common("addToCart")}
        </button>
      </div>
    </motion.article>
  );
}

export function HomePage() {
  const common = useTranslations("Common");
  const t = useTranslations("Home");
  const { brands, categoriesData, isLoading, products } = useHomeData();
  const shouldReduceMotion = useReducedMotion();
  const brandLookup = useMemo(
    () => new Map(brands.map((brand) => [brand.id, brand])),
    [brands],
  );
  const categoryLookup = useMemo(
    () => new Map(categoriesData.map((category) => [category.id, category])),
    [categoriesData],
  );

  return (
    <div className="overflow-hidden bg-[#050505]">
      <section className="relative min-h-[calc(100vh-4.5rem)] overflow-hidden">
        <Image
          alt="Premium performance car in a cinematic night setting"
          className="object-cover"
          fill
          priority
          sizes="100vw"
          src={heroImage}
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.72)_42%,rgba(0,0,0,0.28)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_28%,rgba(249,115,22,0.22),transparent_30rem),linear-gradient(180deg,transparent_0%,#050505_100%)]" />
        <div className="relative mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-7xl items-center px-4 pb-28 pt-16 sm:px-6 lg:px-8">
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 rounded-md border border-red-400/35 bg-red-500/10 px-3 py-2 text-xs font-black uppercase tracking-[0.22em] text-red-200 backdrop-blur">
              <Sparkles className="size-4" />
              German Precision / Korean Street Culture
            </div>
            <h1 className="mt-6 max-w-4xl text-5xl font-black uppercase leading-none text-white sm:text-7xl lg:text-8xl">
              Premium Car Tuning Parts
            </h1>
            <p className="mt-5 max-w-2xl text-xl font-bold uppercase tracking-wide text-orange-200">
              Built For Performance
            </p>
            <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
              {t("description")}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link className="btn-primary gap-2" href="/products">
                Shop Now
                <ArrowRight className="size-4" />
              </Link>
              <a className="btn-secondary gap-2" href="#popular-brands">
                Browse Brands
                <ChevronRight className="size-4" />
              </a>
            </div>
            <div className="mt-10 grid max-w-2xl grid-cols-3 gap-3">
              {[
                ["1K+", t("statsParts")],
                ["24h", t("statsDispatch")],
                ["100%", t("statsFitment")],
              ].map(([value, label]) => (
                <div className="auto-card rounded-md p-4" key={label}>
                  <p className="text-2xl font-black text-white">{value}</p>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wide text-zinc-500">
                    {label}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <CompatibilitySearch brands={brands} />

      <section id="popular-brands" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Popular Brands"
          text="Premium European performance names meet Korea's fastest-growing street tuning favorites."
          title="Shop By Manufacturer"
        />
        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {brandExamples.map((brand) => (
            <motion.a
              className="group relative grid min-h-28 place-items-center overflow-hidden rounded-lg border border-white/10 bg-white/[0.04] p-4 text-center shadow-xl shadow-black/20 transition hover:border-orange-300/45"
              href="#featured-products"
              key={brand}
              whileHover={shouldReduceMotion ? undefined : { y: -4 }}
            >
              <div className="absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent via-red-300/70 to-transparent opacity-0 transition group-hover:opacity-100" />
              <span className="text-xl font-black uppercase tracking-wide text-white">
                {brand}
              </span>
            </motion.a>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-zinc-950/70 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Top Categories"
            text="A cleaner path from inspiration to a build-ready cart."
            title="Performance Systems"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((category) => (
              <motion.div
                className="group relative min-h-72 overflow-hidden rounded-lg border border-white/10 bg-zinc-900"
                key={category.name}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
              >
                <Image
                  alt={`${category.name} tuning category`}
                  className="object-cover transition duration-500 group-hover:scale-105"
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  src={category.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-orange-300">
                    Category
                  </p>
                  <h3 className="mt-2 text-3xl font-black uppercase text-white">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-zinc-300">
                    {category.meta}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="featured-products" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-orange-300">
              Featured Products
            </p>
            <h2 className="mt-3 text-3xl font-black uppercase text-white sm:text-5xl">
              Marketplace Picks
            </h2>
          </div>
          <Link className="btn-secondary gap-2" href="/products">
            {common("browseProducts")}
            <ArrowRight className="size-4" />
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {isLoading
              ? Array.from({ length: 6 }).map((_, index) => (
                  <div
                    className="h-[28rem] rounded-lg border border-white/10 bg-white/[0.04]"
                    key={`product-skeleton-${index}`}
                  >
                    <div className="skeleton-shimmer h-48 rounded-t-lg" />
                    <div className="space-y-3 p-4">
                      <div className="skeleton-shimmer h-5 w-3/5 rounded" />
                      <div className="skeleton-shimmer h-4 w-full rounded" />
                      <div className="skeleton-shimmer h-4 w-4/5 rounded" />
                    </div>
                  </div>
                ))
              : products.map((product) => (
                  <FeaturedProductCard
                    brand={brandLookup.get(product.brand_id)}
                    category={categoryLookup.get(product.category_id)}
                    key={product.id}
                    product={product}
                  />
                ))}
          </AnimatePresence>
        </div>
        {!isLoading && products.length === 0 ? (
          <div className="mt-10 rounded-lg border border-white/10 bg-white/[0.04] p-8 text-center">
            <p className="text-lg font-black text-white">Featured products are loading from the API.</p>
            <p className="mt-2 text-sm text-zinc-500">
              Start the backend or add products in admin to populate this section.
            </p>
          </div>
        ) : null}
      </section>

      <section className="bg-black/55 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Performance Builds"
            text="Cinematic build inspiration for shoppers who plan by platform, not just part number."
            title="Featured Builds"
          />
          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {builds.map((build) => (
              <motion.article
                className="group relative min-h-[26rem] overflow-hidden rounded-lg border border-white/10 bg-zinc-900"
                key={build.title}
                whileHover={shouldReduceMotion ? undefined : { y: -5 }}
              >
                <Image
                  alt={build.title}
                  className="object-cover transition duration-500 group-hover:scale-105"
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  src={build.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                <div className="absolute bottom-0 p-5">
                  <span className="rounded bg-orange-400 px-2 py-1 text-xs font-black uppercase text-zinc-950">
                    Featured Build
                  </span>
                  <h3 className="mt-4 text-3xl font-black uppercase text-white">
                    {build.title}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-zinc-300">
                    {build.spec}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Choose Us"
          text="Operational basics tuned for real shoppers: fast, clear, protected, and build-focused."
          title="Marketplace Confidence"
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <motion.div
                className="auto-card rounded-lg p-6"
                key={service.title}
                whileHover={shouldReduceMotion ? undefined : { y: -4 }}
              >
                <div className="grid size-12 place-items-center rounded-md bg-gradient-to-br from-red-500 to-orange-500 text-white shadow-lg shadow-red-950/30">
                  <Icon className="size-6" />
                </div>
                <h3 className="mt-5 text-xl font-black text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-500">{service.text}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      <section className="border-t border-white/10 bg-zinc-950/75 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.22em] text-orange-300">
                Community Gallery
              </p>
              <h2 className="mt-3 text-3xl font-black uppercase text-white sm:text-5xl">
                Seoul Night Runs And Track Prep
              </h2>
              <p className="mt-4 text-sm leading-7 text-zinc-400">
                A premium gallery rhythm for enthusiast builds, shop installs,
                and social-ready tuning culture.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {gallery.map((image, index) => (
                <motion.div
                  className={`relative overflow-hidden rounded-lg border border-white/10 bg-zinc-900 ${
                    index === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
                  }`}
                  key={image}
                  whileHover={shouldReduceMotion ? undefined : { scale: 0.98 }}
                >
                  <Image
                    alt={`Automotive tuning gallery ${index + 1}`}
                    className="object-cover transition duration-500 hover:scale-105"
                    fill
                    sizes="(min-width: 1024px) 20vw, 50vw"
                    src={image}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition hover:opacity-100" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-lg border border-red-400/30 bg-gradient-to-r from-red-600 to-orange-500 p-6 text-zinc-950 shadow-2xl shadow-red-950/25 sm:p-8">
          <div className="absolute right-6 top-6 hidden text-white/20 sm:block">
            <Bolt className="size-24" />
          </div>
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded bg-zinc-950 px-2.5 py-1 text-xs font-black uppercase text-white">
                <Check className="size-3" />
                Build list ready
              </div>
              <h2 className="mt-4 text-3xl font-black uppercase sm:text-4xl">
                Find the next part for your platform.
              </h2>
              <p className="mt-2 max-w-2xl text-sm font-bold text-zinc-900">
                Browse premium parts, verify stock, add to cart, and place an
                order through the existing marketplace flow.
              </p>
            </div>
            <Link
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-zinc-950 px-5 text-sm font-black text-white transition hover:bg-black"
              href="/products"
            >
              Open Catalog
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
