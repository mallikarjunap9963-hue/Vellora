"use client";

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion"
import Image from "next/image";
import logo from "@/public/logo.png";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Pause, Play } from "lucide-react";
import { enquire } from "./actions";

const groups = [
  { title: "Products", heading: "WPC Louvers", items: ["Three Fluted", "Four Fluted", "Five Fluted"] },
  { title: "Decking", heading: "Decking", items: ["O Decking", "H Decking"] },
  { title: "HPL", heading: "HPL Panels", items: ["Wooden", "Abstract", "Solid"] },
];

function productId(item: string) {
  return item.toLowerCase().replaceAll(" ", "-");
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const hovering = useRef(false);
  const header = useRef<HTMLElement>(null);

  function close() {
    hovering.current = false;
    setOpen(false);
    setActive("");
  }

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);

  return (
    <header ref={header}
      onClick={event => { if ((event.target as Element).closest("a")) close(); }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) close(); }}
      onKeyDown={event => {
        if (event.key !== "Escape") return;
        if (active) {
          header.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]:not(.toggle)')?.focus();
          setActive("");
        } else {
          if (open) header.current?.querySelector<HTMLButtonElement>(".toggle")?.focus();
          close();
        }
      }}>
      <Brand/>
      <Button variant="glass" size="icon" className="toggle" aria-label="Toggle navigation"
        aria-controls="navigation" aria-expanded={open} onClick={() => open ? close() : setOpen(true)}>
        {open ? "×" : "☰"}
      </Button>
      <nav id="navigation" aria-label="Main" className={open ? "opened" : ""}>
        <a href="#home">Home</a>
        {groups.map(({ title, items }) => (
          <div className="nav-group" key={title}
            onPointerEnter={event => {
              if (event.pointerType === "mouse" && !open && active !== title) {
                hovering.current = true;
                setActive(title);
              }
            }}
            onPointerLeave={event => {
              if (event.pointerType === "mouse" && !open && active === title) {
                hovering.current = false;
                setActive("");
              }
            }}>
            <button type="button" aria-controls={"menu-" + title} aria-expanded={active === title}
              onClick={() => {
                setActive(active === title && !hovering.current ? "" : title);
                hovering.current = false;
              }}>
              {title} <ChevronDown size={15} aria-hidden="true"/>
            </button>
            <div className="submenu" id={"menu-" + title} hidden={active !== title}>
              {items.map(item => <a key={item} href={"#" + productId(item)}>{item}</a>)}
            </div>
          </div>
        ))}
        <a href="#gallery">Gallery</a>
        <a href="#about">About Us</a>
        <a href="#contact">Contact Us</a>
      </nav>
      <Button asChild className="enquiry">
        <a href="#enquiry">Enquiry <Arrow angle={-45}/></a>
      </Button>
    </header>
  );
}

function Arrow({angle=0}) {
  return <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" style={{transform:"rotate("+angle+"deg)"}} fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M2 12h19m-7-7 7 7-7 7"/></svg>;
}

function Brand(){
  return <a className="brand" href="#home"><Image src={logo} width={240} height={80} alt="Vellora home"/></a>;
}

const slides = [
  {
    image: "/1.webp", alt: "Wood-clad villa framed by tropical palms",
    label: "Premium Exterior Cladding", title: "The Art of", line: "Modern", accent: "Exteriors",
    copy: "Discover WPC louvers and HPL panels that bring warmth, depth and character to every façade.",
    link: "#products", action: "Explore Products",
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
          <a href={slide.link}>{slide.action} <Arrow/></a>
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
  const [interest, setInterest] = useState("");
  const [finish,choose]=useState(0);
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);
  return <main>
    <Hero/>
    <section id="about" className="split">
      <div><small>About Vellora</small><h2>Texture, light<br/>and shadow.</h2></div>
      <p>Vellora brings together two exterior finishes for modern architecture. Fluted wood composite louvers cast fine shadows that shift throughout the day. Smooth high-pressure laminate panels give the eye a place to rest. Use them together to frame a balcony or highlight an entrance.</p>
    </section>
    <section id="products">
      <small>Our products</small><h2>Exterior collection</h2>
      <div className="ranges">
        {groups.map(({heading, items}) => (
          <div key={heading}>
            <h3>{heading}</h3>
            {items.map(item => (
              <a key={item} id={productId(item)} href="#contact"
                aria-label={"Enquire about " + heading + " – " + item}
                onClick={() => setInterest(heading + " – " + item)}>
                {item} <Arrow angle={-45}/>
              </a>
            ))}
          </div>
        ))}
      </div>
      <div className="grid">
        <article><Image src="/5.webp" width={736} height={981} alt="Four fluted composite samples"/><h3>WPC Louvers</h3><p>Interlocking wood plastic composite panels with a protective PE layer and a wood-grain finish.</p>
        <Accordion type="single" collapsible><AccordionItem value="info"><AccordionTrigger>Panel specifications</AccordionTrigger><AccordionContent><p>219 mm wide × 26 mm deep. The hollow profile combines wood powder and polyethylene with a co-extruded surface that resists moisture and stains.</p><Image src="/profile.jpg" width={579} height={177} alt="Dimensioned four-rib panel section"/></AccordionContent></AccordionItem></Accordion></article>
        <article><Image src="/hpl.jpg" width={600} height={900} alt="Dark textured HPL finish 6002"/><h3>HPL Panels</h3><p>High-pressure laminate sheets for broad, uninterrupted surfaces and contrasting façade accents.</p>
        <Accordion type="single" collapsible><AccordionItem value="info"><AccordionTrigger>Finish details</AccordionTrigger><AccordionContent><p>Finish 6002 pairs a dark, mottled surface with warm wood tones. Ask for a sample to check the colour in daylight.</p><Button asChild variant="outline" className="mt-4"><a href="#contact">Request a sample <Arrow angle={-45}/></a></Button></AccordionContent></AccordionItem></Accordion></article>
      </div>
    </section>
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
    <section id="contact" className="split">
      <div><small>Get in touch</small><h2>Discuss your project</h2><p>Request a consultation, finish samples or product details.</p></div>
      <form id="enquiry" tabIndex={-1} onSubmit={async e=>{
        e.preventDefault();
        const form=e.currentTarget;
        setBusy(true);
        try {
          const data = new FormData(form);
          if (interest) data.set("project", interest + "\n" + data.get("project"));
          const result = await enquire(data);
          setMessage(result);
          if(result.startsWith("Thank")) { form.reset(); setInterest(""); }
        } catch {setMessage("Connection failed. Please try again.")}
        finally {setBusy(false)}
      }}>
        {interest && <Button type="button" variant="glass" onClick={() => setInterest("")} aria-label="Remove selected product">{interest} ×</Button>}
        <Input name="name" placeholder="Your name" aria-label="Your name" required maxLength={100}/>
        <Input name="email" type="email" placeholder="Email address" aria-label="Email address" required maxLength={254}/>
        <Textarea name="project" placeholder="Tell us about your project" aria-label="Project details" maxLength={interest ? 1499 - interest.length : 1500}/>
        <Button type="submit" size="lg" className="cta" disabled={busy}>{busy?"Saving…":"Send Enquiry"} <Arrow/></Button>
        <p role="status">{message}</p>
      </form>
    </section>
    <footer><Brand/><Button asChild variant="glass" size="sm"><a href="#home">Back to top <Arrow angle={-90}/></a></Button></footer>
  </main>
}



