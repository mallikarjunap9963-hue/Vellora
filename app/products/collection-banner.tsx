import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { productId, type products } from "./catalog";
import styles from "./collection-banner.module.css";

const banners: Record<string, { image: string; title: string; accent: string; copy: string }> = {
  collection: {
    image: "sunset-villa", title: "Exterior", accent: "Collection",
    copy: "Explore fluted louvers, outdoor decking and HPL panels for your next project.",
  },
  "WPC Louvers": {
    image: "walnut-louvers", title: "WPC", accent: "Louvers",
    copy: "See how the spacing of each flute shapes the light and shadow on a façade.",
  },
  Decking: {
    image: "poolside-deck", title: "Outdoor", accent: "Decking",
    copy: "Compare board textures and tile patterns for terraces, balconies and garden paths.",
  },
  "HPL Panels": {
    image: "hpl-facade", title: "HPL", accent: "Panels",
    copy: "Pair warm wood grains, mineral patterns and solid colours across your exterior walls.",
  },
};

export function CollectionBanner({product}: {product?: typeof products[number]}) {
  const { image, title, accent, copy } = banners[product?.category ?? "collection"];
  const links = [{label:"Home", href:"/"}];
  if (product) links.push(
    {label:"Products", href:"/products"},
    {label:product.category, href:"/products#"+productId(product.category)},
  );
  return (
    <div className={styles.banner}>
      <picture>
        <source media="(max-width:740px)" srcSet={`/hero/mobile/${image}.webp`} />
        <Image src={`/hero/${image}.webp`} alt="" fill unoptimized loading="eager" fetchPriority="high" />
      </picture>
      <nav className={styles.trail} aria-label="Breadcrumb">
        <ol>
          {links.map(({label, href}) => (
            <li key={href}><Link href={href}>{label}</Link><ChevronRight size={14} aria-hidden="true"/></li>
          ))}
          <li aria-current="page">{product?.name ?? "Products"}</li>
        </ol>
      </nav>
      <h1>{title} <em>{accent}</em></h1>
      <p>{copy}</p>
    </div>
  );
}
