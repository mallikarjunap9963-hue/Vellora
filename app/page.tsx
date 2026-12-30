"use client";

import { Button } from "@/components/ui/button"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Pause, Play } from "lucide-react";
import { Header, Arrow, Contact } from "./site";
import { Services, Features } from "./features";
const slides = [
  {
    image: "/1.webp", alt: "Wood-clad villa framed by tropical palms",
    label: "Premium Exterior Cladding", title: "The Art of", line: "Modern", accent: "Exteriors",
    copy: "Discover WPC louvers and HPL panels that bring warmth, depth and character to every façade.",
    link: "/products", action: "Explore Products",
  },
  {
    image: "/4.webp", alt: "Charcoal fluted façade with a recessed timber entrance",
    label: "WPC Louvers", title: "Bold Lines,", line: "Deep", accent: "Shadows",
    copy: "See how vertical flutes catch the light in two distinct finishes, from natural wood to charcoal.",
    link: "#gallery", action: "Compare Finishes",
  },
  {
    image: "/0.webp", alt: "Walnut and graphite villa illuminated at dusk",
    label: "Exterior Design Consultation", title: "Your Home,", line: "Your", accent: "Signature",
    copy: "Share your plans with Vellora and find the right combination of colours, textures and profiles for your home.",
    link: "#enquiry", action: "Discuss Your Project",
  },
];

function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const slide = slides[index];

  useEffect(() => {
    if (paused || focused) return;
    const timer = window.setInterval(() => {
      if (!document.hidden) setIndex(current => (current + 1) % slides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused, focused]);

  return (
    <section id="home" aria-label="Vellora exterior collections" aria-roledescription="carousel">
      {slides.map(({ image, alt }, i) => (
        <Image key={image} className="scene" src={image} fill unoptimized
          loading="eager" fetchPriority={i === 0 ? "high" : "low"}
          alt={alt} aria-hidden={i !== index} />
      ))}
      <Header/>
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
export default function Home(){
  const [finish,choose]=useState(0);
  return <main id="top">
    <Hero/>
    <Services/>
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
    <Features/>
    <section id="gallery" className="split">
      <Image src={"/"+(3+finish)+".webp"} width={1024} height={1024} alt={finish?"Charcoal façade":"Natural wood façade"}/>
      <div><small>Gallery</small><h2>One home,<br/>two finishes.</h2><p>Compare the same façade in warm wood and cool charcoal.</p>
      {["Natural wood","Charcoal"].map((name,i)=><Button variant="outline" key={name} aria-pressed={finish===i} onClick={()=>choose(i)}>{name}</Button>)}</div>
    </section>
    <section id="faqs" className="split">
      <div><small>FAQs</small><h2>Common questions</h2></div>
      <Accordion type="multiple">{[
        ["Which panel should I choose?","Choose WPC louvers for a ribbed surface with deep shadow lines, or HPL for a flatter finish across larger areas."],
        ["How do WPC panels fit together?","Each panel interlocks with the next along its edge. Ask your installer to confirm the support frame and fixing method for your wall."],
        ["Can I compare finishes before ordering?","Use the enquiry form below to request samples. Include your preferred finish and city so we can check availability."]
      ].map(([q,a])=><AccordionItem key={q} value={q}><AccordionTrigger>{q}</AccordionTrigger><AccordionContent><p>{a}</p></AccordionContent></AccordionItem>)}</Accordion>
    </section>
    <Contact/>
  </main>
}
