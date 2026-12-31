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
    features:[
      ["Wide flutes","Three broad ribs give each panel a bold pattern that reads clearly from the street."],
      ["Changing shadows","The recessed channels catch side light as the sun moves across the entrance."],
      ["Vertical emphasis","Upright ribs draw the eye from the threshold to the canopy."],
      ["Accent framing","A narrow run beside the door adds texture without covering the whole wall."],
    ],
    use:"Entrance walls and façade accents", profile:"Three ribs per panel", samples:[],
  },
  {
    name:"Four Fluted", category:"WPC Louvers", material:"Wood plastic composite",
    description:"Four hollow ribs give the panel a regular shadow line. The interlocking edges join adjacent panels, and a protective polyethylene surface helps resist moisture and stains.",
    features:[
      ["Four hollow ribs","A repeating profile creates even bands of light and shade across a wall."],
      ["Interlocking edges","Adjacent panels fit together to carry the pattern across each joint."],
      ["Protective surface","A polyethylene outer layer helps resist moisture and surface stains."],
      ["Defined depth","The 26 mm profile adds relief to flat walls and balcony surrounds."],
    ],
    use:"Exterior walls and balcony surrounds", profile:"Four ribs · 219 mm wide × 26 mm deep", samples:finishes(601,tones),
  },
  {
    name:"Five Fluted", category:"WPC Louvers", material:"Wood plastic composite",
    description:"Five raised ribs create a finer sequence of highlights and shadows. Pair the closely spaced lines with smooth panels to bring out the texture.",
    features:[
      ["Fine fluting","Five ribs repeat across each panel for a closely spaced pattern."],
      ["Window detailing","Several fine lines remain visible even on a narrow strip beside a window."],
      ["Surface contrast","The ribbed face stands out alongside smooth render or flat HPL panels."],
      ["Seven finishes","Choose a warm wood tone or a neutral shade to match the window frames."],
    ],
    use:"Feature walls and window surrounds", profile:"Five ribs per panel", samples:finishes(501,tones),
  },
  {
    name:"O Decking", category:"Decking", material:"Wood plastic composite",
    description:"A linear decking board for outdoor floor layouts. Compare the darker finishes below against the stone, paving or cladding around your deck.",
    features:[
      ["Linear layout","Long board lines can lead from a doorway towards a garden seating area."],
      ["Four shades","Compare Chocolate, Grey, Walnut and Black against the surrounding paving."],
      ["Composite surface","The boards combine wood and plastic in a single outdoor flooring material."],
      ["Defined zones","A change in board direction can mark the transition from path to terrace."],
    ],
    use:"Terraces and garden seating areas", profile:"O-Deck · Side 2", samples:finishes(202,tones.slice(1,5)),
  },
  {
    name:"H Decking", category:"Decking", material:"Wood plastic composite",
    description:"A grooved decking surface with a choice of warm timber tones and neutral shades. Run the boards along a path or across a terrace to define the direction of the space.",
    features:[
      ["Grooved face","Parallel grooves add fine texture along the length of each board."],
      ["Directional pattern","Run the grooves along a walkway to emphasise its length."],
      ["Five finishes","The palette ranges from light Teakwood to deep Black."],
      ["Coordinated surfaces","Match a board shade with nearby louvers to connect the patio and façade."],
    ],
    use:"Patios and outdoor walkways", profile:"H-Deck · Side 2", samples:finishes(101,tones.slice(0,5)),
  },
  {
    name:"Decking Tiles", category:"Decking", material:"Outdoor flooring",
    description:"Create a patterned terrace or balcony with individual decking tiles. Alternate the direction of the grain for a checkerboard layout or align the tiles for continuous lines.",
    features:[
      ["Modular format","Individual tile units divide a balcony or terrace into a regular grid."],
      ["Checkerboard layout","Turn alternate tiles a quarter turn for a woven effect."],
      ["Continuous lines","Align the grain across adjacent tiles for a quieter pattern."],
      ["Border options","Rotate the outer row to frame a seating area or define the edge of a patio."],
    ],
    use:"Balconies, patios and terraces", profile:"Modular tile", samples:[],
  },
  {
    name:"Wooden", category:"HPL Panels", material:"High-pressure laminate",
    description:"Wood-grain patterns bring the look of timber to a flat panel. Compare the direction, contrast and scale of the grain before planning the panel joints.",
    use:"Façade panels and entrance surrounds", profile:"Wood-grain finish",
    features:[
      ["Timber appearance","Printed grain gives a smooth laminate sheet the visual texture of wood."],
      ["Nine patterns","Compare fine, even grain with stronger knots and contrasting streaks."],
      ["Grain direction","Vertical grain emphasises height, while horizontal grain draws attention across the wall."],
      ["Flat panel face","A smooth surface provides a calm backdrop for projecting louvers and window frames."],
    ],
    samples:["7049","7055","7057","7058","7060","7061","7062","7071","8037"].map(code=>({code,name:code==="7055"?"Broceliande Wood":"Wood grain"})),
  },
  {
    name:"Abstract", category:"HPL Panels", material:"High-pressure laminate",
    description:"The dark, mottled surface of finish 6002 gives broad panels a mineral appearance. Pair it with warm wood tones or a pale render for contrast.",
    features:[
      ["Mineral appearance","Irregular tonal variation gives the panel a stone-like appearance."],
      ["Dark palette","Finish 6002 creates contrast around pale walls and light window frames."],
      ["Subtle pattern","Soft mottling adds detail without a strong directional grain."],
      ["Mixed materials","Pair a broad panel with narrow timber-toned louvers to highlight both textures."],
    ],
    use:"Accent panels and contrasting elevations", profile:"Mottled finish", samples:[{code:"6002",name:"Abstract"}],
  },
  {
    name:"Solid", category:"HPL Panels", material:"High-pressure laminate",
    description:"A uniform colour keeps attention on the shape of the building. Use lighter shades across large walls or a darker tone to outline windows and balconies.",
    use:"Broad elevations and contrasting trims", profile:"Single-colour finish",
    features:[
      ["Uniform colour","An even finish keeps the focus on the building’s form and openings."],
      ["Six shades","Compare lighter neutrals with deeper tones for trims and recesses."],
      ["Flexible orientation","A plain face lets you arrange panels without matching grain direction."],
      ["Colour blocking","Use contrasting panels to frame a balcony or distinguish one storey from another."],
    ],
    samples:["1002","1004","1005","1010","1011","1012"].map(code=>({code,name:"Solid"})),
  },
].map(product=>({...product,slug:productId(product.name)}));

