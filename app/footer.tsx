"use client";

import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUp, ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { groups, productId } from "./products/catalog";
import styles from "./footer.module.css";
import { SocialLinks } from "./social";

const address = "Kothari Centrum, 4th Floor, Office No. 431, Kondapur, Hyderabad";
const phone = "+91 70138 90950";

function CopyrightYear() {
  return new Date().getFullYear();
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.columns}>
        <div className={styles.brand}>
          <Link href="/#home"><Image src="/logo.png" width={250} height={83} alt="Vellora home"/></Link>
          <p>Exterior cladding and decking for homes and commercial spaces across India.</p>
          <SocialLinks footer/>
        </div>
        <div className={styles.links}>
          <h2>Explore</h2>
          <Link href="/#about">About us</Link>
          <Link href="/#before-after">Gallery</Link>
          <a href="#contact">Contact us</a>
        </div>
        <div className={styles.links}>
          <h2>Collections</h2>
          {groups.map(({heading}) => (
            <Link key={heading} href={"/products#" + productId(heading)}>{heading}</Link>
          ))}
          <Link href="/products">All products <ArrowUpRight size={15}/></Link>
        </div>
        <div className={styles.office}>
          <h2>Corporate Office</h2>
          <address>
            <a href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(address + ", India")}
              target="_blank" rel="noopener noreferrer">
              <MapPin size={18} aria-hidden="true"/>
              <span>{address}</span>
            </a>
            <a href={"tel:" + phone.replaceAll(" ", "")}>
              <Phone size={17} aria-hidden="true"/>{phone}
            </a>
          </address>
          <Button type="button" aria-haspopup="dialog" aria-controls="consultation-dialog"
            onClick={() => document.querySelector<HTMLDialogElement>("#consultation-dialog")?.showModal()}>
            Enquire now <ArrowUpRight/>
          </Button>
        </div>
      </div>
      <div className={styles.base}>
        <span>© <Suspense fallback={null}><CopyrightYear /></Suspense> Vellora. All rights reserved.</span>
        <a href="#top">Back to top <ArrowUp size={17}/></a>
      </div>
    </footer>
  );
}
