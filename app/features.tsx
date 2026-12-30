"use client";

import { useState } from "react";
import { Truck, ShieldCheck, Headset, CloudSunRain, Sun, ThermometerSun, Droplets, Paintbrush, BugOff } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
  { icon: Truck, name: "Shipping", detail: "Delivery across India" },
  { icon: ShieldCheck, name: "Safe shopping", detail: "Ask about secure payment options" },
  { icon: Headset, name: "Online support", detail: "Send an enquiry 24 hours a day" },
];

export function Services() {
  return <aside className="services" aria-label="Customer services">
    {services.map(({icon: Icon, name, detail}) => (
      <div key={name}>
        <Icon size={36} strokeWidth={1.45} aria-hidden="true"/>
        <div><strong>{name}</strong>{name === "Online support" ? <a href="#contact">{detail}</a> : <span>{detail}</span>}</div>
      </div>
    ))}
  </aside>
}

const benefits = [
  { icon: CloudSunRain, name: "Weather resistance",
    HPL: "Exterior-grade laminate helps shield exposed walls from rain and humidity.",
    WPC: "A protective polyethylene layer helps keep moisture out of the composite core." },
  { icon: Sun, name: "UV protection",
    HPL: "UV-resistant finishes help preserve panel colour on sun-facing walls.",
    WPC: "A fade-resistant surface helps the wood grain retain its colour in sunlight." },
  { icon: ThermometerSun, name: "Temperature changes",
    HPL: "Panel joints allow for movement as temperatures and humidity change.",
    WPC: "Expansion gaps give each louver room to move through hot days and cool nights." },
  { icon: Droplets, name: "Corrosion resistance",
    HPL: "The laminate face won’t rust. Choose fixings suited to local conditions.",
    WPC: "The wood and polymer body won’t rust when exposed to rain or damp air." },
  { icon: Paintbrush, name: "Graffiti & stain care",
    HPL: "A smooth face makes marks easier to clean. Check the finish before using graffiti remover.",
    WPC: "The protective surface resists stains. Test cleaners on a small area before treating paint marks." },
  { icon: BugOff, name: "Termite resistance",
    HPL: "Check the panel grade and backing material for termite protection in vulnerable areas.",
    WPC: "The polymer coating helps protect wood fibres. Keep cut ends and joints clear of standing water." },
];

export function Features() {
  const [material, select] = useState<"HPL" | "WPC">("HPL");
  return <section id="features" aria-labelledby="features-title">
    <div className="feature-heading">
      <div><small>Material guide</small>
        <h2 id="features-title" aria-live="polite">{material} <em>key features</em></h2>
      </div>
      <div className="materials" role="group" aria-label="Choose material">
        {(["HPL","WPC"] as const).map(item =>
          <Button key={item} variant={material===item ? "default" : "ghost"}
            aria-pressed={material===item} onClick={()=>select(item)}>{item}</Button>)}
      </div>
    </div>
    <ul className="benefits">
      {benefits.map(({icon: Icon, name, ...details}) =>
        <li key={name}>
          <Icon size={36} strokeWidth={1.45} aria-hidden="true"/>
          <h3>{name}</h3>
          <p>{details[material]}</p>
        </li>)}
    </ul>
  </section>
}
