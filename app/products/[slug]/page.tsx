import { Suspense } from "react";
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

type Query = Promise<{finish?:string | string[]}>;

async function SelectedProduct({product,searchParams}: {product: typeof products[number]; searchParams:Query}){
  const {finish} = await searchParams;
  const index = Math.max(0,product.samples.findIndex(sample=>sample.code===finish));
  return <ProductDetail key={index} product={product} initialIndex={index}/>;
}

export default async function Page(props:Props & {searchParams:Query}){
  const product = await getProduct(props);
  return <Suspense fallback={<ProductDetail product={product}/>}>
    <SelectedProduct product={product} searchParams={props.searchParams}/>
  </Suspense>;
}
