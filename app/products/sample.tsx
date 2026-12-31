import Image from "next/image";

export function Sample({code,label}:{code?:string;label:string}){
  if (label.trim() === "Decking Tiles") {
    return <div className="product-sample">
      <div role="img" aria-label="Illustration of alternating decking tiles"
        style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",height:"100%",gap:3,background:"#392518"}}>
        {Array.from({length:9},(_,i)=><span key={i} style={{
          background:`repeating-linear-gradient(${i%2?0:90}deg,#794322 0%,#c7976b 2%,#a46c42 22%,#392518 23%,#392518 25%)`
        }}/>)}
      </div>
      <span className="illustration">Layout illustration</span>
    </div>;
  }
  return <div className="product-sample">
    {code ? <Image src={"/samples/"+code+".webp"} fill unoptimized alt={label+" · "+code}/> :
      <div role="img" aria-label="Illustration of three raised flutes" className="flutes">
        <span/><span/><span/>
      </div>}
    {!code && <span className="illustration">Profile illustration</span>}
  </div>
}
