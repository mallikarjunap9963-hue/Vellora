import { notFound } from "next/navigation";
import { products } from "../catalog";
import ProductDetail from "./detail";

type Props = { params: Promise<{slug:string}> };

export function generateStaticParams(){
  return products.map(({slug})=>({slug}));
}

async function getProduct({params}:Props){
  const {slug}=await params;
  return products.find(item=>item.slug===slug) ?? notFound();
}

export async function generateMetadata(props:Props){
  const product=await getProduct(props);
  return {title:product.name+" | "+product.category+" | Vellora",description:product.description};
}

export default async function Page(props:Props){
  return <ProductDetail product={await getProduct(props)}/>;
}
