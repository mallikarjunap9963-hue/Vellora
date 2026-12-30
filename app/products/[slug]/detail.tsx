"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Header, Contact, Arrow } from "../../site";
import type { products } from "../catalog";
import { Sample } from "../sample";

export default function ProductDetail({product, initialIndex=0}:{product:typeof products[number]; initialIndex?:number}){
  const [selected,select]=useState(initialIndex);
  const [include,setInclude]=useState(true);
  const {name,category,material,description,use,profile,samples}=product;
  const sample=samples[selected];
  const finish=sample ? sample.name+" "+sample.code : "";
  const interest=[category,name,finish].filter(Boolean).join(" · ");
  return <main id="top" className="catalog">
    <Header/>
    <section className="product-detail">
      <Link href="/products" className="back-link"><Arrow angle={180}/> All products</Link>
      <div className="detail-layout">
        <Sample code={sample?.code} label={name+" "+finish}/>
        <div>
          <small>{category}</small>
          <h1>{name}</h1>
          <p>{description}</p>
          <dl>
            <div><dt>Material</dt><dd>{material}</dd></div>
            <div><dt>Profile</dt><dd>{profile}</dd></div>
            <div><dt>Applications</dt><dd>{use}</dd></div>
          </dl>
          {product.slug==="four-fluted" && <Image className="drawing" src="/profile.jpg" width={579} height={177} alt="Four-fluted cross section measuring 219 mm wide by 26 mm deep"/>}
          {sample ? <>
            <p aria-live="polite">Finish · <strong>{finish}</strong></p>
            <div className="swatches" role="group" aria-label="Select finish">
              {samples.map(({code,name},i)=><button type="button" key={code} aria-label={name+" "+code}
                title={name+" "+code} aria-pressed={selected===i} onClick={()=>{select(i);setInclude(true)}}>
                <Image src={"/samples/"+code+".webp"} alt="" fill unoptimized/>
              </button>)}
            </div>
          </> : <p>Request the current dimensions and finish samples for this profile.</p>}
          <Button className="cta" size="lg" asChild><a href="#enquiry" onClick={()=>setInclude(true)}>Enquire about this product <Arrow/></a></Button>
        </div>
      </div>
    </section>
    <Contact interest={include ? interest : ""} clear={()=>setInclude(false)}/>
  </main>
}

