import Image from "next/image";

export function Sample({code,label}:{code?:string;label:string}){
  return <div className="product-sample">
    {code ? <Image src={"/samples/"+code+".webp"} fill unoptimized alt={label+" · "+code}/> :
      <div role="img" aria-label="Illustration of three raised flutes" className="flutes">
        <span/><span/><span/>
      </div>}
    {!code && <span className="illustration">Profile illustration</span>}
  </div>
}
