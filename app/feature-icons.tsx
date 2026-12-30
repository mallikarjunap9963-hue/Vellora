import { Art } from "./service-icons";

function Sunshine({id}:{id:string}) {
  return <>
    <g className="rays">
      {Array.from({length:12},(_,i)=>
        <path key={i} transform={"rotate("+i*30+" 44 38)"} d="M44 7v7" stroke="#eba116" strokeWidth="5" strokeLinecap="round"/>)}
    </g>
    <circle cx="44" cy="39" r="20" fill="#b96406"/>
    <circle cx="44" cy="37" r="20" fill={"url(#"+id+"Gold)"}/>
    <path d="M29 34q3-10 13-11" stroke="#fff4bd" strokeWidth="3" strokeLinecap="round" fill="none"/>
  </>
}

export function CloudSunRain(){
  return <Art id="weather">
    <g transform="translate(27 2) scale(.68)"><Sunshine id="weather"/></g>
    <path fill="url(#weatherBlue)" d="M21 53a13 13 0 0 1-2-26 19 19 0 0 1 36 2 12 12 0 1 1 4 24Z"/>
    <path fill="none" stroke="#a2b4d5" strokeWidth="2.5" strokeLinecap="round" d="M24 28q5-11 16-9"/>
    {[27,43,59].map((x,i)=><path className="rain" key={x} style={{animationDelay:i*.21+"s"}}
      d={"M"+x+" 58l-4 7"} stroke="#df8c09" strokeWidth="5" strokeLinecap="round"/>)}
  </Art>
}

export function Sun(){
  return <Art id="uv">
    <Sunshine id="uv"/>
    <path fill="url(#uvBlue)" stroke="#fff0b9" strokeWidth="2" d="M58 32q8 6 18 7v11q0 12-18 20-18-8-18-20V39q10-1 18-7Z"/>
    <path d="m50 50 6 6 10-12" fill="none" stroke="#ffcf54" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
  </Art>
}

export function ThermometerSun(){
  return <Art id="heat">
    <g transform="translate(1 9) scale(.58)"><Sunshine id="heat"/></g>
    <path fill="url(#heatBlue)" d="M41 17a11 11 0 0 1 22 0v24a17 17 0 1 1-22 0Z"/>
    <rect x="47" y="12" width="10" height="43" rx="5" fill="#edf1f7"/>
    <rect className="mercury" x="49" y="17" width="6" height="38" rx="3" fill="#f6a309"/>
    <circle cx="52" cy="54" r="11" fill="url(#heatGold)"/>
    <path d="M68 17h7m-7 8h4m-4 8h7" stroke="#384865" strokeWidth="3" strokeLinecap="round"/>
  </Art>
}

export function Droplets(){
  return <Art id="water">
    <path fill="url(#waterBlue)" d="M9 20Q26 18 38 8q12 10 29 12v14q0 22-29 36Q9 56 9 34Z"/>
    <path fill="none" stroke="#ffcf58" strokeWidth="3" d="M15 25q13-3 23-10 10 7 23 10v10q0 17-23 28-23-11-23-28Z"/>
    <g className="bead">
      <path fill="url(#waterGold)" stroke="#fff0c4" d="M60 23C57 34 42 44 42 54a18 18 0 1 0 36 0c0-10-15-20-18-31Z"/>
      <path d="M49 55q0-5 5-10" stroke="#fff7cf" strokeWidth="4" fill="none" strokeLinecap="round"/>
    </g>
  </Art>
}

export function Paintbrush(){
  return <Art id="clean">
    <path className="sparkle" fill="url(#cleanGold)" d="M20 8q1 13 12 14-11 2-12 14-3-12-13-14 10-1 13-14Zm48 36q1 10 10 11-9 1-10 11-2-10-10-11 8-1 10-11Z"/>
    <g className="sweep">
      <g transform="rotate(37 45 38)">
        <path fill="url(#cleanGold)" d="M38 31V13a7 7 0 1 1 14 0v18h10v11H28V31Z"/>
        <rect x="26" y="36" width="38" height="10" rx="3" fill="url(#cleanBlue)"/>
        <path fill="url(#cleanGold)" d="M29 46h32l3 18H47l-3-9-1 9H26Z"/>
        <path d="m35 49-1 11m20-11 1 11" stroke="#ae5706" strokeWidth="2"/>
      </g>
    </g>
  </Art>
}

export function BugOff(){
  return <Art id="pest">
    <g className="insect" fill="url(#pestBlue)">
      <path d="m40 26-6-7m14 7 6-7M33 35l-8-6m8 13H22m12 7-8 7m29-21 8-6m-8 13h11m-12 7 8 7" stroke="#293754" strokeWidth="4" strokeLinecap="round"/>
      <circle cx="44" cy="30" r="8"/>
      <ellipse cx="44" cy="45" rx="12" ry="15"/>
    </g>
    <g fill="none" stroke="url(#pestGold)" strokeWidth="7">
      <circle cx="44" cy="38" r="30"/><path d="m23 17 42 42"/>
    </g>
    <path d="M16 32Q20 14 39 10" stroke="#ffedab" strokeWidth="2" fill="none"/>
  </Art>
}
