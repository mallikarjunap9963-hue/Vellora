"use client";

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.png";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { enquire } from "./actions";

import { groups, productId } from "./products/catalog";

export function Header() {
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
        <Link href="/#home">Home</Link>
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
              {items.map(item => <Link key={item} href={"/products/" + productId(item)}>{item}</Link>)}
            </div>
          </div>
        ))}
        <Link href="/#gallery">Gallery</Link>
        <Link href="/#about">About Us</Link>
        <a href="#contact">Contact Us</a>
      </nav>
      <Button asChild className="enquiry">
        <a href="#enquiry">Enquiry <Arrow angle={-45}/></a>
      </Button>
    </header>
  );
}

export function Arrow({angle=0}) {
  return <svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" style={{transform:"rotate("+angle+"deg)"}} fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M2 12h19m-7-7 7 7-7 7"/></svg>;
}

function Brand(){
  return <Link className="brand" href="/#home"><Image src={logo} width={240} height={80} alt="Vellora home"/></Link>;
}

export function Contact({interest = "", clear}: {interest?: string; clear?: () => void}) {
  const [message,setMessage]=useState("");
  const [busy,setBusy]=useState(false);
  return <>    <section id="contact" className="split">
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
          if(result.startsWith("Thank")) { form.reset(); clear?.(); }
        } catch {setMessage("Connection failed. Please try again.")}
        finally {setBusy(false)}
      }}>
        {interest && <Button type="button" variant="glass" onClick={() => clear?.()} aria-label="Remove selected product">{interest} ×</Button>}
        <Input name="name" placeholder="Your name" aria-label="Your name" required maxLength={100}/>
        <Input name="email" type="email" placeholder="Email address" aria-label="Email address" required maxLength={254}/>
        <Textarea name="project" placeholder="Tell us about your project" aria-label="Project details" maxLength={interest ? 1499 - interest.length : 1500}/>
        <Button type="submit" size="lg" className="cta" disabled={busy}>{busy?"Saving…":"Send Enquiry"} <Arrow/></Button>
        <p role="status">{message}</p>
      </form>
    </section>
    <footer><Brand/><Button asChild variant="glass" size="sm"><a href="#top">Back to top <Arrow angle={-90}/></a></Button></footer>
  </>
}

