export const groups = [
  { title: "Products", heading: "WPC Louvers", items: ["Three Fluted", "Four Fluted", "Five Fluted"] },
  { title: "Decking", heading: "Decking", items: ["O Decking", "H Decking", "Decking Tiles"] },
  { title: "HPL", heading: "HPL Panels", items: ["Wooden", "Abstract", "Solid"] },
];

export function productId(item: string) {
  return item.toLowerCase().replaceAll(" ", "-");
}


const tones = ["Teakwood","Chocolate","Grey","Walnut","Black","Redwood","White"];
const finishes = (start: number, names: string[]) =>
  names.map((name,i) => ({ code: String(start+i), name }));

export const products = [
  {
    name:"Three Fluted", category:"WPC Louvers", material:"Wood plastic composite",
    description:"Three raised ribs form a broad pattern across the panel. Use the wider rhythm to frame an entrance or break up a plain wall.",
    use:"Entrance walls and façade accents", profile:"Three ribs per panel", samples:[],
  },
  {
    name:"Four Fluted", category:"WPC Louvers", material:"Wood plastic composite",
    description:"Four hollow ribs give the panel a regular shadow line. The interlocking edges join adjacent panels, and a protective polyethylene surface helps resist moisture and stains.",
    use:"Exterior walls and balcony surrounds", profile:"Four ribs · 219 mm wide × 26 mm deep", samples:finishes(601,tones),
  },
  {
    name:"Five Fluted", category:"WPC Louvers", material:"Wood plastic composite",
    description:"Five raised ribs create a finer sequence of highlights and shadows. Pair the closely spaced lines with smooth panels to bring out the texture.",
    use:"Feature walls and window surrounds", profile:"Five ribs per panel", samples:finishes(501,tones),
  },
  {
    name:"O Decking", category:"Decking", material:"Wood plastic composite",
    description:"A linear decking board for outdoor floor layouts. Compare the darker finishes below against the stone, paving or cladding around your deck.",
    use:"Terraces and garden seating areas", profile:"O-Deck · Side 2", samples:finishes(202,tones.slice(1,5)),
  },
  {
    name:"H Decking", category:"Decking", material:"Wood plastic composite",
    description:"A grooved decking surface with a choice of warm timber tones and neutral shades. Run the boards along a path or across a terrace to define the direction of the space.",
    use:"Patios and outdoor walkways", profile:"H-Deck · Side 2", samples:finishes(101,tones.slice(0,5)),
  },
  {
    name:"Decking Tiles", category:"Decking", material:"Outdoor flooring",
    description:"Create a patterned terrace or balcony with individual decking tiles. Alternate the direction of the grain for a checkerboard layout or align the tiles for continuous lines.",
    use:"Balconies, patios and terraces", profile:"Modular tile", samples:[],
  },
  {
    name:"Wooden", category:"HPL Panels", material:"High-pressure laminate",
    description:"Wood-grain patterns bring the look of timber to a flat panel. Compare the direction, contrast and scale of the grain before planning the panel joints.",
    use:"Façade panels and entrance surrounds", profile:"Wood-grain finish",
    samples:["7049","7055","7057","7058","7060","7061","7062","7071","8037"].map(code=>({code,name:"Wood grain"})),
  },
  {
    name:"Abstract", category:"HPL Panels", material:"High-pressure laminate",
    description:"The dark, mottled surface of finish 6002 gives broad panels a mineral appearance. Pair it with warm wood tones or a pale render for contrast.",
    use:"Accent panels and contrasting elevations", profile:"Mottled finish", samples:[{code:"6002",name:"Abstract"}],
  },
  {
    name:"Solid", category:"HPL Panels", material:"High-pressure laminate",
    description:"A uniform colour keeps attention on the shape of the building. Use lighter shades across large walls or a darker tone to outline windows and balconies.",
    use:"Broad elevations and contrasting trims", profile:"Single-colour finish",
    samples:["1002","1004","1005","1010","1011","1012"].map(code=>({code,name:"Solid"})),
  },
].map(product=>({...product,slug:productId(product.name)}));

