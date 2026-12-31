"use client";

import { useState } from "react";
import Image from "next/image";
import { CollectionBanner } from "../collection-banner";
import { Button } from "@/components/ui/button";
import { Header, Contact, Arrow } from "../../site";
import type { products } from "../catalog";
import { productPrice } from "../prices";
import { Check, ChevronLeft, ChevronRight } from "lucide-react";
import styles from "./gallery.module.css";

export default function ProductDetail({product, initialIndex=0}:{product:typeof products[number]; initialIndex?:number}){
  const [selected,select]=useState(initialIndex);
  const [view,setView]=useState(initialIndex);
  const [include,setInclude]=useState(true);
  const {name,category,material,description,use,profile,samples}=product;
  const sample=samples[selected];
  const price=productPrice(category);
  const gallery = Array.from({length:10}, (_,i)=>{
    const swatch=samples[i];
    const number=i-samples.length+1;
    return swatch
      ? {src:`/samples/${swatch.code}.webp`, label:`${swatch.name} ${swatch.code}`}
      : {src:`/views/${product.slug}-${number}.webp`, label:`Concept illustration ${number}`};
  });
  function show(index:number){
    const next=(index+gallery.length)%gallery.length;
    setView(next);
    if(samples[next]){
      select(next);
      setInclude(true);
    }
  }
  const finish=sample ? sample.name+" "+sample.code : "";
  const interest=[category,name,finish].filter(Boolean).join(" · ");
  return <main id="top" className="catalog">
    <Header/>
    <CollectionBanner product={product}/>
    <section className="product-detail">
      <div className="detail-layout">
        <div className={styles.gallery} role="group" aria-label={name+" image gallery"}>
          <div className={styles.preview}>
            <Image src={gallery[view].src} alt={name+" · "+gallery[view].label} fill unoptimized/>
            <button type="button" aria-label="Previous image" onClick={()=>show(view-1)}><ChevronLeft/></button>
            <button type="button" aria-label="Next image" onClick={()=>show(view+1)}><ChevronRight/></button>
          </div>
          <div className={styles.caption} aria-live="polite">
            <span>{gallery[view].label}</span><span>{view+1} / {gallery.length}</span>
          </div>
          <div className={styles.thumbs}>
            {gallery.map(({src,label},i)=><button type="button" key={src}
              aria-label={"Show "+label} aria-pressed={i===view} onClick={()=>show(i)}>
              <Image src={src} alt="" fill sizes="80px"/>
            </button>)}
          </div>
        </div>
        <div>
          <h2 className={styles.productTitle}>{name}</h2>
          <div className={styles.identity} aria-live="polite" aria-atomic="true">
            {sample && <strong>{sample.name}</strong>}
            <span>Product code · {sample?.code ?? "Available on request"}</span>
          </div>
          {price ? <div className={styles.price}>{price} <span>Reference price</span></div> :
          <a className={styles.price} href="#enquiry" onClick={()=>setInclude(true)}>
            Price on request <Arrow angle={-45}/>
          </a>}
          <h3 className={styles.description}>Description</h3>
          <p>{description}</p>
          <dl>
            <div><dt>Material</dt><dd>{material}</dd></div>
            <div><dt>Profile</dt><dd>{profile}</dd></div>
            <div><dt>Applications</dt><dd>{use}</dd></div>
          </dl>
          {product.slug==="four-fluted" && <Image className="drawing" src="/profile.jpg" width={579} height={177} alt="Four-fluted cross section measuring 219 mm wide by 26 mm deep"/>}
          {sample ? <>
            <p><strong>Select finish</strong></p>
            <div className="swatches" role="group" aria-label="Select finish">
              {samples.map(({code,name},i)=><button type="button" key={code} aria-label={name+" "+code}
                title={name+" "+code} aria-pressed={selected===i} onClick={()=>show(i)}>
                <Image src={"/samples/"+code+".webp"} alt="" fill unoptimized/>
              </button>)}
            </div>
          </> : <p>Request the current dimensions and finish samples for this profile.</p>}
          <Button className="cta" size="lg" asChild><a href="#enquiry" onClick={()=>setInclude(true)}>Request a quote <Arrow/></a></Button>
        </div>
      </div>
      <div className={styles.features}>
        <h2>Key <em>features</em></h2>
        <ul>
          {product.features.map(([title,text])=>(
            <li key={title}>
              <Check size={22} aria-hidden="true"/>
              <div><strong>{title}</strong><p>{text}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
    <Contact interest={include ? interest : ""} clear={()=>setInclude(false)}/>
  </main>
}

