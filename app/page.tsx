"use client";

import styles from "./ranges.module.css";
import compare from "./compare.module.css";
import { Button } from "@/components/ui/button"
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Header, Arrow, Contact } from "./site";
import { Services, Features } from "./features";
import { groups, productId, products } from "./products/catalog";
import { Sample } from "./products/sample";

const featured = ["604", "7049", "503", "101", "7055", "202", "1004", "6002"].map(code => {
  const product = products.find(item => item.samples.some(sample => sample.code === code))!;
  const finish = product.samples.find(sample => sample.code === code)!;
  const hpl = product.category === "HPL Panels";
  return {
    code, material: hpl ? "HPL" : "WPC",
    name: hpl ? product.name + " " + code : finish.name,
    caption: hpl ? "HPL Panels" : product.name + " · " + code,
    href: "/products/" + product.slug + "?finish=" + code,
  };
});



const rangePreviews: Record<string, {scene:string; finishes:string[]; caption:string}> = {
  "WPC Louvers": {
    scene:"walnut-louvers", finishes:["605","604","601"],
    caption:"Fluted profiles for walls and entrances",
  },
  Decking: {
    scene:"poolside-deck", finishes:["103","102","101"],
    caption:"Boards and tiles for terraces and patios",
  },
  "HPL Panels": {
    scene:"hpl-facade", finishes:["6002","1002","7049"],
    caption:"Wood, abstract and solid façade finishes",
  },
};

function ProductRanges() {
  return (
    <section id="our-products" className={styles.range} aria-labelledby="range-heading">
      <div className={styles.top}>
        <div>
          <small>Exterior collections</small>
          <h2 id="range-heading">Our <em>Products</em></h2>
        </div>
        <Button asChild><Link href="/products">View all products <Arrow/></Link></Button>
      </div>
      <div className={styles.grid}>
        {groups.map(({heading}) => {
          const {scene,finishes,caption}=rangePreviews[heading];
          return (
            <Link className={styles.card} key={heading} href={"/products#" + productId(heading)}>
              <div className={styles.photo}>
                <Image src={`/hero/mobile/${scene}.webp`} alt="" fill
                  sizes="(max-width: 760px) 90vw, 30vw"/>
              </div>
              <div className={styles.samples} aria-hidden="true">
                {finishes.map(code => (
                  <span key={code}><Image src={`/samples/${code}.webp`} alt="" fill sizes="96px"/></span>
                ))}
              </div>
              <div className={styles.info}>
                <div><h3>{heading}</h3><p>{caption}</p></div>
                <span className={styles.arrow}><Arrow angle={-45}/></span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
function FeaturedProducts() {
  return (
    <section id="featured-products" aria-labelledby="featured-title">
      <small>Top featured collections</small>
      <h2 id="featured-title">Our <em>Best Sellers</em></h2>
      <div className="finish-grid">
        {featured.map(({code,material,name,caption,href}) => (
          <Link key={code} href={href} className="finish-card">
            <div className="finish-image">
              <Sample code={code} label={name}/>
              <span>{material}</span>
            </div>
            <h3>{name}</h3>
            <p>{caption}</p>
          </Link>
        ))}
      </div>
      <Button asChild variant="outline">
        <Link href="/products">View All Products <Arrow/></Link>
      </Button>
    </section>
  );
}
const slides = [
  {
    image: "/hero/sunset-villa.webp", alt: "Wood-clad villa beside a pool at sunset",
    label: "Premium Exterior Cladding", title: "The Art of", line: "Modern", accent: "Exteriors",
    copy: "Discover WPC louvers and HPL panels that bring warmth, depth and character to every façade.",
    link: "#our-products", action: "Explore Products",
  },
  {
    image: "/hero/walnut-louvers.webp", alt: "Sunlight falling across walnut-toned entrance louvers",
    label: "WPC Louvers", title: "Bold Lines,", line: "Deep", accent: "Shadows",
    copy: "Frame your entrance with vertical louvers that cast changing shadows throughout the day.",
    link: "/products#wpc-louvers", action: "Explore Louvers",
  },
  {
    image: "/hero/poolside-deck.webp", alt: "Grooved decking beside a garden pool and outdoor lounge",
    label: "Outdoor Decking", title: "Room to", line: "Live", accent: "Outdoors",
    copy: "Compare decking boards and tiles for your balcony, garden terrace or poolside seating area.",
    link: "/products#decking", action: "Explore Decking",
  },
  {
    image: "/hero/hpl-facade.webp", alt: "Contemporary façade with pale panels and warm wood accents",
    label: "HPL Panels", title: "Clean Lines,", line: "Rich", accent: "Textures",
    copy: "Pair wood grain with solid colours or mineral finishes to define the edges of your façade.",
    link: "/products#hpl-panels", action: "Explore HPL Panels",
  },
  {
    image: "/hero/evening-courtyard.webp", alt: "Warmly lit villa courtyard at dusk",
    label: "Exterior Design Consultation", title: "Your Home,", line: "Your", accent: "Signature",
    copy: "Share your plans with Vellora and find the right combination of colours, textures and profiles for your home.",
    link: "#enquiry", action: "Discuss Your Project",
  },
];

function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [fallbacks, setFallbacks] = useState<string[]>([]);
  const slide = slides[index];

  useEffect(() => {
    if (paused || focused) return;
    const modal = document.getElementById("consultation-dialog");
    const images = document.querySelectorAll<HTMLImageElement>("#home .scene img");
    let timer: number;
    function restart() {
      window.clearInterval(timer);
      timer = window.setInterval(() => {
        if (document.hidden || modal?.hasAttribute("open")) return;
        for (let step = 1; step < slides.length; step++) {
          const next = (index + step) % slides.length;
          const img = images[next];
          if (!img?.complete) return;
          if (img.naturalWidth) {
            setIndex(next);
            return;
          }
        }
      }, 4000);
    }
    restart();
    modal?.addEventListener("close", restart);
    return () => {
      modal?.removeEventListener("close", restart);
      window.clearInterval(timer);
    };
  }, [paused, focused, index]);

  return (
    <section id="home" aria-label="Vellora exterior collections" aria-roledescription="carousel">
      {slides.map(({ image, alt }, i) => (
        <picture key={image} className="scene" aria-hidden={i !== index}>
          {!fallbacks.includes(image) && (
            <source media="(max-width: 740px) and (orientation: portrait)"
              srcSet={image.replace("/hero/", "/hero/mobile/")} />
          )}
          <Image src={image} fill unoptimized
            onError={event => {
              if (event.currentTarget.currentSrc.includes("/hero/mobile/")) {
                setFallbacks(previous => [...previous, image]);
              }
            }}
            loading="eager" fetchPriority={i === 0 ? "high" : "low"} alt={alt} />
        </picture>
      ))}
      <div className="intro" key={slide.image} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}>
        <small>{slide.label}</small>
        <h1>{slide.title}<br/>{slide.line} <em>{slide.accent}</em></h1>
        <p>{slide.copy}</p>
        <Button asChild size="lg" className="cta">
          <Link href={slide.link}>{slide.action} <Arrow/></Link>
        </Button>
      </div>
      <button className="hero-playback" type="button" onClick={() => setPaused(value => !value)}
        aria-label={paused ? "Play slideshow" : "Pause slideshow"}>
        {paused ? <Play size={16}/> : <Pause size={16}/>}
      </button>
    </section>
  );
}
function BeforeAfter() {
  const [detail, setDetail] = useState(false);
  return (
    <section id="before-after" className={compare.section} aria-labelledby="compare-title">
      <div className={compare.heading}>
        <div>
          <small>Façade visualisation</small>
          <h2 id="compare-title">Before <em>&amp; After</em></h2>
        </div>
        <div className={compare.views} role="group" aria-label="Comparison view">
          <button aria-pressed={!detail} onClick={() => setDetail(false)}>Full view</button>
          <button aria-pressed={detail} onClick={() => setDetail(true)}>Close-up</button>
        </div>
      </div>
      <div className={compare.pair} data-detail={detail}>
        <figure>
          <Image src="/before-plain.png" alt="Home with plain off-white walls and glass balcony railings before cladding" fill sizes="(max-width:700px) 90vw, 44vw"/>
          <figcaption>Before</figcaption>
        </figure>
        <figure>
          <Image src="/1.webp" alt="The same home with warm wood cladding framing the balcony and entrance" fill sizes="(max-width:700px) 90vw, 44vw"/>
          <figcaption>After</figcaption>
        </figure>
      </div>
    </section>
  );
}
export default function Home(){
  const [interest, setInterest] = useState("");

  return <main id="top">
    <Header/>
    <Hero/>
    <section id="about" aria-labelledby="about-title">
      <div className="about-photos">
        <Image className="about-house" src="/6.webp" width={786} height={700}
          sizes="(max-width: 860px) 76vw, 36vw"
          alt="A sunlit home with wood-toned cladding framing its balconies"/>
        <div className="about-detail">
          <Image src="/3.webp" fill sizes="(max-width: 860px) 75vw, 38vw"
            alt="Vertical wood-grain flutes casting shadows along a window reveal"/>
        </div>
      </div>
      <div className="about-copy">
        <small>About Vellora</small>
        <h2 id="about-title">The warmth of wood.<br/><em>A modern edge.</em></h2>
        <p>At Vellora, we help homeowners and architects choose exterior finishes that bring out the character of a building.</p>
        <p>Our WPC louvers add depth around windows and entrances. HPL panels give broad walls a clean finish, while decking carries the warmth of the façade out onto the terrace.</p>
        <Button asChild size="lg" className="about-link">
          <Link href="/products">Explore Our Collection <Arrow/></Link>
        </Button>
      </div>
    </section>
    <Services/>
    <ProductRanges/>
    <Features/>
    <FeaturedProducts/>
    <BeforeAfter/>
    <section id="consultation" aria-labelledby="consultation-title">
      <div>
        <small>Project guidance</small>
        <h2 id="consultation-title">Free <em>Consultation</em></h2>
        <p>Choosing a finish for your home or commercial space? Talk through your plans with Vellora in a free consultation.</p>
        <p>We’ll help you compare WPC louvers, HPL panels and decking, and narrow down colours and textures that suit your space and budget.</p>
        <p>Tell us which part of your property you’re working on and the look you have in mind.</p>
        <Button asChild size="lg">
          <a href="#enquiry" onClick={() => setInterest("Free consultation")}>Request a consultation <Arrow angle={-45}/></a>
        </Button>
      </div>
      <Image src="/consultation.png" width={1254} height={1254} sizes="(max-width: 850px) 90vw, 38vw"
        alt="A consultant showing a couple a fluted cladding sample alongside their house plans"/>
    </section>

    <Contact interest={interest} clear={() => setInterest("")}/>
  </main>
}

