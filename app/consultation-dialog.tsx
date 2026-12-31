"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, CircleCheck, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { EnquiryFields, enquiryData } from "./enquiry-fields";
import { enquire } from "./actions";
import styles from "./consultation-dialog.module.css";

export function ConsultationDialog() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const sent = message.startsWith("Thank");

  useEffect(() => {
    const modal = dialog.current!;
    const viewport = window.visualViewport;
    function fitPhone() {
      if (!viewport || !modal.open || window.innerWidth > 680) return;
      modal.style.setProperty("--visible-height", viewport.height+"px");
      modal.style.setProperty("--visible-top", viewport.offsetTop+"px");
      const field = modal.querySelector("input:focus, select:focus");
      field?.scrollIntoView({block:"nearest", behavior:"instant"});
    }
    modal.showModal();
    fitPhone();
    viewport?.addEventListener("resize", fitPhone);
    viewport?.addEventListener("scroll", fitPhone);
    return () => {
      viewport?.removeEventListener("resize", fitPhone);
      viewport?.removeEventListener("scroll", fitPhone);
      modal.close();
    };
  }, []);

  return (
    <dialog ref={dialog} id="consultation-dialog" className={styles.modal}
      aria-labelledby="popup-title" onClose={() => { if (sent) setMessage(""); }}
      onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
      <div className={styles.panel}>
        <div className={styles.photo}>
          <picture>
            <source media="(max-width:680px)" srcSet="/hero/mobile/sunset-villa.webp"/>
            <Image src="/consultation-villa.png" alt="" fill sizes="420px"/>
          </picture>
          <Image className={styles.logo} src="/logo.png" width={186} height={62} alt="Vellora"/>
        </div>
        <button className={styles.close} type="button" aria-label="Close consultation" onClick={()=>dialog.current?.close()}><X size={19}/></button>
        <div className={styles.content}>
          <small>Free consultation</small>
          <h2 id="popup-title">{sent ? <>Thank <em>you</em></> : <>Plan your <em>exterior</em></>}</h2>
          {sent ? <div role="status">
            <CircleCheck size={42}/>
            <p>We’ve received your consultation request.</p>
            <Button onClick={()=>dialog.current?.close()}>Continue browsing</Button>
          </div> : <>
            <p>Get help choosing materials and finishes for your project.</p>
            <form onSubmit={async event=>{
              event.preventDefault();
              if (busy) return;
              const data = enquiryData(event.currentTarget, true);
              setBusy(true);
              setMessage("");
              try { setMessage(await enquire(data)); }
              catch { setMessage("Connection failed. Please try again."); }
              finally { setBusy(false); }
            }}>
              <EnquiryFields/>
              {message && <div role="alert">{message}</div>}
              <Button type="submit" disabled={busy}>{busy ? "Sending…" : "Request free consultation"}<ArrowUpRight/></Button>
            </form>
          </>}
        </div>
      </div>
    </dialog>
  );
}
