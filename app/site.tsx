"use client";

import { Button } from "@/components/ui/button"
import { EnquiryFields, enquiryData } from "./enquiry-fields";
import styles from "./contact.module.css";
import Image from "next/image";
import Link from "next/link";
import logo from "@/public/logo.png";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { enquire } from "./actions";

import { groups, productId } from "./products/catalog";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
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
    const update = () => setScrolled(window.scrollY > 12);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) close();
    }
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, []);

  return (
    <header ref={header} data-solid={scrolled || open}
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
        <Link href="/#before-after">Gallery</Link>
        <Link href="/#about">About Us</Link>
        <a href="#contact">Contact Us</a>
      </nav>
      <Button className="enquiry" aria-haspopup="dialog" aria-controls="consultation-dialog"
        onClick={() => document.querySelector<HTMLDialogElement>("#consultation-dialog")?.showModal()}>
        Enquiry <Arrow angle={-45}/>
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
  return <section id="contact" className={styles.contact} aria-labelledby="contact-title">
    <picture className={styles.backdrop}>
      <source media="(max-width: 800px)" srcSet="/hero/mobile/evening-courtyard.webp" />
      <Image src="/terrace.png" alt="" fill sizes="100vw" className={styles.scene}/>
    </picture>
    <div className={styles.intro}>
      <small>Get in touch</small>
      <h2 id="contact-title">Discuss your<br/><em>project</em></h2>
      <p>Request a consultation, finish samples or product details.</p>
    </div>
    <form id="enquiry" aria-label="Project enquiry" tabIndex={-1} onSubmit={async e=>{
      e.preventDefault();
      if (busy) return;
      const form=e.currentTarget;
      setBusy(true);
      setMessage("");
      try {
        const result = await enquire(enquiryData(form));
        setMessage(result);
        if(result.startsWith("Thank")) { form.reset(); clear?.(); }
      } catch {setMessage("Connection failed. Please try again.")}
      finally {setBusy(false)}
    }}>
      <EnquiryFields interest={interest}/>
      <Button type="submit" size="lg" disabled={busy}>{busy?"Sending…":"Send Enquiry"} <Arrow angle={-45}/></Button>
      {message && <p role="status">{message}</p>}
    </form>
  </section>
}
