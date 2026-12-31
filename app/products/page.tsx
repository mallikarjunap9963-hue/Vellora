import Link from "next/link";
import { Arrow, Contact, Header } from "../site";
import { groups, productId, products } from "./catalog";
import { Sample } from "./sample";

export const metadata = { title:"Exterior collection | Vellora" };

export default function Products() {
  return <main id="top" className="catalog">
    <Header/>
    <section id="products">
      <small>Our products</small>
      <h1>Exterior collection</h1>
      {groups.map(({heading}) => (
        <div id={productId(heading)} className="collection" key={heading}>
          <h2>{heading}</h2>
          <div className="product-cards">
            {products.filter(p=>p.category===heading).map(product=>(
              <Link key={product.slug} id={product.slug} href={"/products/"+product.slug}>
                <Sample code={product.samples[0]?.code} label={product.name}/>
                <h3>{product.name}<Arrow angle={-45}/></h3>
                <p>{product.profile}</p>
              </Link>
            ))}
          </div>
        </div>
      ))}
    </section>
    <Contact/>
  </main>
}
