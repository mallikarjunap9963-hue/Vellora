import type { ReactNode } from "react";

export function Art({id,children}:{id:string;children:ReactNode}){
  return <svg width="76" height="70" viewBox="0 0 88 80" aria-hidden="true">
    <defs>
      <linearGradient id={id+"Gold"} x2=".7" y2="1">
        <stop stopColor="#fff1b5"/><stop offset=".4" stopColor="#ffc13b"/>
        <stop offset=".78" stopColor="#ed9405"/><stop offset="1" stopColor="#ae5400"/>
      </linearGradient>
      <linearGradient id={id+"Blue"} x2=".65" y2="1">
        <stop stopColor="#7586ab"/><stop offset=".45" stopColor="#344466"/><stop offset="1" stopColor="#0c1129"/>
      </linearGradient>
      <radialGradient id={id+"Shade"}>
        <stop stopColor="#382711" stopOpacity=".24"/><stop offset="1" stopColor="#382711" stopOpacity="0"/>
      </radialGradient>
    </defs>
    <ellipse cx="44" cy="73" rx="37" ry="5" fill={"url(#"+id+"Shade)"}/>
    {children}
  </svg>
}

export function Truck(){
  return <Art id="truck">
    <g className="delivery">
      <g className="cargo">
        <path fill="#b2640c" d="M11 22 25 15h34v34L46 57H11z"/>
        <rect x="10" y="22" width="37" height="34" rx="4" fill="url(#truckGold)"/>
        <path fill="#ffda77" d="m11 23 13-8h34l-12 8z"/>
        <path fill="#fff2bf" d="m24 23 13-8h8l-13 8v12l-4-3-4 3z"/>
        <path d="M49 33q0-4 4-4h12q4 0 6 4l8 13v13H49Z" fill="url(#truckBlue)"/>
        <path fill="#bde6f7" d="M55 34h11l7 12H55z"/>
        <path fill="white" opacity=".6" d="M57 34h8l-7 12h-3v-7z"/>
        <rect x="73" y="50" width="7" height="5" rx="2" fill="#ffca52"/>
        <rect x="9" y="55" width="72" height="7" rx="3" fill="#141b32"/>
      </g>
      {[25,64].map(x=><g key={x} transform={"translate("+x+" 61)"}>
        <circle r="10" fill="url(#truckBlue)"/><circle r="5" fill="#efeff2"/>
        <path className="hub" d="M-3 0h6M0-3v6" stroke="#68789d" strokeWidth="2"/>
      </g>)}
    </g>
  </Art>
}

export function ShieldCheck(){
  return <Art id="shield">
    <g className="shield-body">
      <path fill="#a55900" d="M16 19 47 8q14 9 28 11v18q0 23-28 34Q16 59 16 37Z"/>
      <path fill="url(#shieldGold)" stroke="#ffce64" d="M13 17Q29 15 43 6q14 9 30 11v18q0 23-30 35Q13 58 13 35Z"/>
      <path fill="url(#shieldBlue)" stroke="#ffe7a5" strokeWidth="1.6" d="M20 23q12-2 23-9 11 7 23 9v12q0 18-23 28Q20 53 20 35Z"/>
      <path fill="white" opacity=".11" d="M43 15Q32 22 21 24v11q0 17 22 27Z"/>
      <path className="verified" pathLength="1" d="m31 38 8 8 16-17" stroke="#ffcf57" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
    </g>
  </Art>
}

export function Headset(){
  return <Art id="support">
    <path d="M15 43v-5a29 29 0 0 1 58 0v5" stroke="url(#supportBlue)" strokeWidth="10" fill="none"/>
    <path d="M12 37a32 32 0 0 1 64 0" stroke="#ffbd36" strokeWidth="3" fill="none"/>
    <path d="M71 49q0 19-23 19" stroke="#293858" strokeWidth="5" strokeLinecap="round" fill="none"/>
    {[1,-1].map(side=><g key={side} transform={side===1 ? undefined : "translate(88 0) scale(-1 1)"}>
      <rect x="7" y="35" width="17" height="23" rx="8" fill="url(#supportGold)"/>
      <rect x="16" y="31" width="13" height="31" rx="6.5" fill="url(#supportBlue)"/>
      <path d="M19 38v16" stroke="#7383a6" strokeLinecap="round" strokeWidth="2"/>
    </g>)}
    <rect x="36" y="63" width="18" height="9" rx="4.5" fill="url(#supportGold)"/>
    {[36,44,52].map((x,i)=><rect key={x} className="voice" style={{animationDelay:i*.14+"s"}} x={x-2.5} y="36" width="5" height="14" rx="2.5" fill="url(#supportGold)"/>)}
  </Art>
}

