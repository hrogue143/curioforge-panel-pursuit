// An original screenprint-style plate. Each comparison starts from the same print.
let marshArtSerial = 0;

const MARSH_CAPTIONS = {
  align: ["Palette chips at different heights", "Palette chips on one baseline"],
  space: ["Uneven gaps between palette chips", "Equal gaps between palette chips"],
  combine: ["Two overlapping, outlined circles", "One joined shape with a continuous outline"],
  cutout: ["An orange square sits on a dark bar", "A square opening reveals the paper"],
  move: ["The sun sits over the heron's back", "The sun sits behind the heron's head"],
  scale: ["Small sun behind the heron", "Larger sun behind the heron"],
  rotate: ["A foreground reed cluster leans left", "The reed cluster turns upright"],
  stroke: ["Fine line on the lower-left bank", "Thicker line on the lower-left bank"],
  dash: ["Continuous line on the lower-left bank", "Dashed line on the lower-left bank"],
  color: ["Mauve sun and matching palette chip", "Tangerine sun and matching palette chip"],
  palette: ["Mauve and slate field palette", "Tangerine and teal field palette"],
  gradient: ["Flat orange sun", "Sun shaded from golden yellow to coral"],
  fade: ["Sun printed at full strength", "Translucent sun shows the paper tone"],
  blend: ["Opaque orange reflection on the water", "Reflection blends into the water"],
  stack: ["Sun covers the bird's head and neck", "Bird stands in front of the sun"],
  hide: ["Red proofing grid across the plate", "Clean plate with the grid hidden"],
  artboards: ["One full-size print", "Two numbered prints on adjacent artboards"],
  crop: ["Full marsh composition", "Tighter crop around the bird"],
  brush: ["Fine lines across the water", "Broad, tapered highlights on the water"],
  texture: ["Smooth color across the marsh", "Printed dot texture over the landscape"],
  type: ["Bold sans-serif title", "Serif title with an italic second line"],
  tracking: ["Widely spaced title letters", "Tighter spacing in the title"],
  leading: ["Wide gap between title lines", "Closer spacing between title lines"],
  paragraph: ["Right-aligned title lines", "Both title lines share a left edge"],
  shadow: ["Title in a single ink", "Offset coral shadow beneath the title"],
  style: ["Plain dark title", "Layered dark and coral title treatment"],
  repeat: ["One wave motif below the title", "A row of six matching wave motifs"],
  relink: ["Placeholder in the heron's frame", "Linked heron illustration restored"],
  inspect: ["Current project artwork", "Same artwork for inspection"],
  zoom: ["Full view of the marsh print", "Closer view of the marsh image"],
  frames: ["One flying-bird pose", "Three successive flying-bird poses"],
  reset: ["Alternate proof in mauve and slate", "Original coastal colors restored"],
  mask: ["Rectangular marsh image", "Marsh image inside an oval mask"],
  path: ["Unmarked wing contour", "Curve and anchor points along the wing"],
  contrast: ["Muted tones in the marsh image", "Deeper darks and brighter highlights"],
  grayscale: ["Marsh image in color", "Marsh image in grayscale"],
  sharpen: ["Soft detail in feathers and reeds", "Clear edges in feathers and reeds"],
  selection: ["Heron without a selection outline", "Selection outline around the heron"]
};

function marshArt(options = {}) {
  const effect = options.hero ? "" : (options.effect || "");
  const target = options.target === true || ["after", "target", "reference"].includes(options.target);
  const photoshop = options.edition === "ps";
  const requestedId = String(options.uid || "plate").replace(/[^a-z\d_-]/gi, "");
  const id = "marsh-" + requestedId + "-" + (++marshArtSerial);
  const before = (...keys) => !target && keys.includes(effect);
  const after = (...keys) => target && keys.includes(effect);
  const paint = (name) => "url(#" + id + "-" + name + ")";
  const use = (name, attrs = "") => '<use href="#' + id + "-" + name + '" ' + attrs + "/>";
  const paper = "#f6edcf";
  const ink = "#183c38";
  const night = "#203e42";
  const sea = (before("palette", "reset") ? "#939aaf" : "#619d90");
  const moss = before("palette", "reset") ? "#b6b3b0" : "#b0bea1";
  const warm = before("color", "palette", "reset") ? "#bb87a2" : "#ef8250";
  const orange = "#e78947";
  const plumage = photoshop ? "#53797b" : "#577f80";
  const sunX = before("move") ? 402 : 492;
  const sunY = before("move") ? 172 : 137;
  const sunR = before("scale") ? 50 : 82;
  const sunInk = after("gradient") ? paint("sun-gradient") : warm;
  const sun = `<g opacity="${after("fade") ? .35 : 1}">
    <circle cx="${sunX}" cy="${sunY}" r="${sunR}" fill="${sunInk}"/>
    <g clip-path="${paint("sun-clip")}" fill="none" stroke="${paper}" stroke-width="1.25" opacity=".5">
      <path d="M385 181h211m-219 5h219m-217 6h217m-215 7h215m-215 8h215"/>
    </g></g>`;

  // A hand-cut reed tuft, printed at different scales along the front bank.
  const reeds = `<g fill="currentColor">
    <path d="M0 0Q2-37-7-70Q7-46 4-4Q10-41 23-62Q11-34 7 0ZM6 0Q28-27 46-32Q27-19 12 0ZM1 0Q-11-23-27-30Q-9-24 2 0ZM-2 0Q-10-42-26-55Q-10-30 0 0Z"/>
    <path d="M2-2Q-1-38 7-69M7-3Q14-31 30-48M-2-2Q-15-19-32-22" stroke="currentColor" stroke-width="1.35" fill="none"/>
    <path d="M5.3-65l1.8-11q.7-3.4 2.6-2.8 1.5.4.7 3.9L8-65q-.7 2.5-2.4 2.1z"/>
  </g>`;
  const cypress = `<g fill="currentColor"><path d="M0 1l-.5-10-8 1 4-4-5 .7 6-5-3 .3 5-5-2 .8 3.6-7 2.3 5.7-1.1-.2 3.9 5-2-.4 4.9 4.4-2.4-.2 5.3 4.4L2-9l.7 10z"/></g>`;
  const waves = [
    "M23 270q39-9 85-2l26 4q33 6 73-1t74-4",
    "M123 282q38-6 80-2t80-2q25-5 51-4",
    "M35 298q40-9 74-7t62 4q35 1 65-5",
    "M183 309q44-2 74-10t74-7",
    "M286 281q35-4 66-10t53-6",
    "M313 317q39-9 76-10t72 4",
    "M451 288q35-7 67-5t60 6",
    "M493 304q27-3 47 1t70 2",
    "M537 270q28-4 63 2l41 5",
    "M55 315q19-3 39-3m9 0 37 1m129-11 17-2m116-13 21-3m48-6 15-1m26 16 17 1"
  ];
  const shoreline = `<g>
    <path fill="${moss}" d="M19 231q34-12 66-13l10-3 22 1 22-4 18 2q30-7 57-4l30-4 26 3q25-5 51-2l18-4 30 2 21-4 24 2 32-5 22 1q42-11 75-7l14-3q33 0 70-12v84H19z"/>
    <g color="${moss}">${[[61,220,.51],[70,219,.76],[84,217,.42],[180,213,.36],[196,211,.49],[201,211,.29],[392,203,.4],[399,203,.28],[547,194,.62],[555,193,.42],[606,187,.8],[615,185,.6]].map(([x,y,s])=>use("tree",`transform="translate(${x} ${y}) scale(${s})"`)).join("")}</g>
    <path fill="${sea}" d="M19 239q76-10 152-3 42 4 85 1l75-4q44-5 87-2 47 4 105-11t118-19v134H19z"/>
    <path fill="#a7bca3" d="M19 260q64-19 138-12 66 8 119 1 51-8 100-5 31 2 59-2-54 13-110 12-39 0-77 5-65 7-106-.4Q81 249 19 268z"/>
    <path fill="#407f75" d="M19 280q40-11 80-9 35 1 66 8 44 9 89 4-53 12-107 3-84-14-128 4zM397 258q30-6 62-6 34 2 66-7 51-17 116-16v13q-58-6-105 7-40 13-75 9-28-3-64 0z"/>
    <path fill="#4b8b7e" d="M19 324q48-18 124-14 47 3 83 2 47-1 88-12-41 19-96 19-79-4-111 2l-88 15z"/>
    <path fill="#29655d" d="M19 340v-13q49-15 104-13 59 4 111 14 39 7 89 3 41-4 66-12 55-17 116-10 52 5 136-9v40z"/>
    <g fill="none" stroke="${paper}" stroke-width="1.1" stroke-linecap="round" opacity=".75">${waves.map(d=>`<path d="${d}"/>`).join("")}</g>
    <path d="M22 244q32-4 69-3m194-3q22-2 37-2m131-10q17-2 35-7m38-7 22-4m21-4 14-2" stroke="${paper}" stroke-width="1.4" opacity=".72" fill="none"/>
  </g>`;

  // The feet sit a little beneath the waterline. The two banks of ripples overlap them.
  const legs = `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M422 242q-4 16-14 28l-1 4 3 42q-4 3-13 5m13-5 6 4m-7-3-13-.5" stroke="#454c3d" stroke-width="3.6"/>
    <path d="M437 239q-6 23-14 35l-1.4 3 4 44-13 5m13-5 11 3m-12-3-14 1" stroke="${night}" stroke-width="4"/>
    <path d="M436 246q-6 20-14 31l4 42m-16-7-2.5-39" stroke="#cab784" stroke-width="1.3"/>
    <path d="M424 277l-1.7 1.6m-14.2-5.5-1.3 2" stroke="${orange}" stroke-width="3.4"/>
  </g>`;
  const body = `<g stroke-linejoin="round">
    <path fill="${night}" d="M477 186q-3 17-16 34-9 14-25 25-22 17-53 14l-20-6-27 2 9-9-27 10 12-12-38 16 13-13-22 9 31-26 35-31q31-29 68-28z"/>
    <path fill="${plumage}" d="M466 192q-23-16-50-12-32 5-58 35l-27 24-27 15q22-6 47-16l-9 9q31-7 56-23 38-22 61-23z"/>
    <path fill="#9bb5ae" d="M451 186q-20-8-43-1-30 10-52 35 25-19 55-26 22-4 39-4z"/>
    <path fill="#749d96" d="M412 188q-26 10-49 30l20-9-32 21q22-10 42-23 18-11 39-14z"/>
    <path fill="#396669" d="M447 196q-29-6-53 11-27 19-50 30 26-8 47-19l-12 10q21-8 39-20-7 8-16 15 26-10 44-24z"/>
    <path fill="#2a5158" d="M450 205q-14 20-36 31-31 16-55 13 24-6 45-19-28 14-50 15 39-17 59-29 17-9 37-11z"/>
    <path fill="#b3c6b9" d="M427 189q-34 6-53 19 21-8 40-11.5l21-4zM431 195q-19 5-31 13 20-7 33-8zM417 202q-13 6-25 15 15-6 25-12z"/>
    <path fill="none" stroke="#b5c7b7" opacity=".87" stroke-linecap="round" stroke-width="1.3" d="M385 202q9-7 18-11m-25 18q11-8 20-11m-11 11 14-8m17-13 17-2m-57 28-20 11m38-16-18 12m-2 3-28 13m15-3-24 10m80-25q11-6 18-15"/>
    <g fill="none" stroke="#193e44" stroke-width="1.6" stroke-linecap="round"><path d="M415 209q14-7 25-8m-29 12q13-7 23-8m-20 12q9-5 13-8m-34 17q8-4 12-8m-20 10 9-6"/></g>
    <path fill="#efe5cb" d="M465 194q-1 24-16 40l-6 5q12-18 12-30-4 12-14 20 8-12 8-22-7 9-14 13 9-12 11-20z"/>
    <path fill="#8a9d90" d="M464 208q-5 15-15 24l8-17-4 2z"/>
    <path fill="#213f46" d="M369 235q-27 12-59 20l27-16-37 15 24-15-37 13 35-20 22-6z"/>
  </g>`;
  const neck = `<g>
    <path fill="#315557" d="M450 206q14-17 21-33 7-13 0-22l-12-16q-7-11-6-20 1-10 13-17l17-6 12 11q-11 5-14 12-3 6 3 16l13 18q10 15 4 30-5 16-20 34l-10 9-9-3-15-13z"/>
    <path fill="#efe5c9" d="M463 202q14-17 17-31 3-11-5-21l-10-14q-7-10-6-20 1-9 11-15l15-6 10 8q-13 6-15 13-2 7 4 16l12 18q8 13 4 27-6 17-17 28l-6 11-1-12-8 15 3-16-11 13z"/>
    <path fill="#cfbb91" d="M487 103q-11 7-12 17 0 9 7 18l5 7q-11-8-17-20-4-10 1-17z"/>
    <path fill="#91a596" d="M464 105q-12 11-7 23 3 11 15 23 7 8 6 15-3-9-13-19-13-14-14-25 0-11 13-17z"/>
    <path fill="#253f3f" d="M484 153l4 6-1 8-2.5-9zM491 158l3 5-3 7zM485 170l2 4-4 7 .5-7zM490 171l2 4-5 8 2-8zM481 183l1.5 4-5 6zM485 186l.5 3-6 7zM494 151l3 8-3-3z"/>
    <path fill="none" stroke="#faf1d9" stroke-width="1.65" stroke-linecap="round" d="M464 199q10-11 14-24m21-13q2 16-10 31m-8 4-4 8"/>
    <path fill="#264647" d="M446 205q8-12 17-22l-3 11-6 12 10-12-4 14-9 9 5-14-12 11z"/>
  </g>`;
  const head = `<g>
    <path fill="#233f42" d="M475 87q-16 0-32 9-10 6-20 6 7 3 18-2l18-6-18 11q15-3 28-12z"/>
    <path fill="none" stroke="#253f42" stroke-width="2.1" stroke-linecap="round" d="M466 91q-20 1-37 13-7 5-14 5m46-15q-12 4-24 14"/>
    <path fill="#f6ecd4" d="M455 104q4-13 14-18 11-6 23-2l13 6 11 2-7 10-12 1-12 5-14 6-8-4z"/>
    <path fill="#203c40" d="M454 102q4-11 16-16 13-6 26 1l7 4-14-2q-9-1-16 3l-13 10z"/>
    <path fill="#b7c1aa" d="M467 104q8-2 16-6 6-3 15-3l5 4-13 3-16 8-8-1z"/>
    <path fill="#d6a14e" d="M486 95q10-5 22-4l14 3-12 8-19 1 7-4-8 .5z"/>
    <path fill="#e39443" d="M508 91l15-.6L603 86l-82 14.5-14 1.2 4.8-5.7z"/>
    <path fill="#514b39" d="m507 91 14-2 82-3-91 8.3z"/>
    <path fill="#f4bd62" d="m515 94 85-7.3-83 10.5-7 1z"/>
    <path fill="none" stroke="#704c34" stroke-linecap="round" stroke-width="1.4" d="m507 100 11-3 78-9"/>
    <circle cx="492.9" cy="94.1" r="4.1" fill="#273f3c"/><circle cx="493" cy="94" r="3" fill="#efbb65"/><circle cx="493.45" cy="94.1" r="1.65" fill="#0a2929"/><circle cx="494.1" cy="93.4" r=".62" fill="#fff0cf"/>
    <path d="m515 92.7 5-.3" stroke="#31443b" stroke-width="1.1" stroke-linecap="round"/>
  </g>`;

  const sceneTransform = after("crop", "zoom") ? "translate(-117 -34) scale(1.27)" : "";
  const sceneFilter = after("grayscale") ? paint("mono") : before("sharpen") ? paint("soft") : before("contrast") ? paint("flat") : "";
  const featherArt = legs + body + neck + head;
  const register = `<g transform="translate(482 377)">
    ${[0,1,2].map((n) => {
      const x = before("space") ? [0, 20, 65][n] : [0, 27, 54][n];
      const y = before("align") ? [-6, 7, -2][n] : 0;
      return `<g transform="translate(${x} ${y})"><rect width="21" height="12" fill="${[warm,sea,ink][n]}"/><path d="M0 15h21" stroke="${ink}" stroke-width=".5"/></g>`;
    }).join("")}</g>`;
  const footer = `<g fill="${ink}">
    <path d="M24 348h612" stroke="${ink}" stroke-width="1.35"/>
    <text x="29" y="373" font-family="Georgia,serif" font-size="22" font-weight="bold">Great Blue Heron</text>
    <text x="30" y="394" font-family="Georgia,serif" font-size="13" font-style="italic">Ardea herodias</text>
    <path d="M273 360v34" stroke="${ink}" stroke-width=".7" opacity=".65"/>
    <g font-family="Arial,sans-serif"><text x="288" y="367" font-size="7.6" font-weight="bold" letter-spacing="1.65">HABITAT</text>
    <text x="288" y="384" font-size="12">Coastal wetlands</text>
    <text x="482" y="368" font-size="7.6" font-weight="bold" letter-spacing="1.45">FIELD PALETTE</text></g>
    ${register}
    <g transform="translate(618 378)" stroke="${ink}" fill="none"><circle r="11" stroke-width=".85"/><circle r="5.4" stroke-width=".65"/><path d="M-14 0h9m10 0h9M0-14v9m0 10v9" stroke-width="1"/></g>
  </g>`;
  const typeX = before("paragraph") ? 238 : 43;
  const typeAlign = before("paragraph") ? "end" : "start";
  const line2 = before("leading") ? 174 : 153;
  const typeBody = `<g text-anchor="${typeAlign}" font-family="${before("type") ? "Arial,sans-serif" : "Georgia,serif"}" font-weight="bold" letter-spacing="${before("tracking") ? 3.5 : -2.8}">
    <text x="${typeX}" y="102" font-size="57">Marsh</text>
    <text x="${typeX}" y="${line2}" font-size="58" font-style="${before("type") ? "normal" : "italic"}">Studies</text></g>`;
  const title = `<g>
    ${after("shadow", "style") ? '<g transform="translate(3 4)" fill="' + warm + '">' + typeBody + '</g>' : ""}
    <g fill="${ink}">${typeBody}</g>
    <path d="M45 171h${before("leading") ? 0 : 40}" stroke="${warm}" stroke-width="3"/>
    <text x="45" y="${before("leading") ? 192 : 189}" fill="${ink}" font-family="Arial,sans-serif" font-weight="bold" font-size="8.6" letter-spacing="1.7">BIRDS OF THE WETLANDS</text>
  </g>`;
  const ornament = `<g transform="translate(43 216)" fill="none" stroke="${ink}" stroke-linejoin="round" opacity=".9">
    ${effect === "combine" ? (target ? '<path d="M21.5-10.3a14 14 0 1 0 0 20.6 14 14 0 1 0 0-20.6z" fill="' + sea + '" stroke-width="2.5"/>' : '<circle cx="12" r="14" fill="' + warm + '" stroke-width="2.5"/><circle cx="31" r="14" fill="' + sea + '" stroke-width="2.5"/>') : ""}
    ${effect === "cutout" ? (target ? '<path d="M1-16h72v27H1zM27-12v19h19v-19z" fill-rule="evenodd" fill="' + ink + '" stroke="none"/>' : '<path d="M1-16h72v27H1z" fill="' + ink + '" stroke="none"/><rect x="27" y="-12" width="19" height="19" fill="' + warm + '" stroke="none"/>') : ""}
  </g>`;
  const edgeline = `<path d="M28 328q58-15 123-7" fill="none" stroke="${paper}" stroke-width="${after("stroke") ? 6 : effect === "dash" ? 3.5 : 1.5}" stroke-linecap="round" ${after("dash") ? 'stroke-dasharray="8 9"' : ""}/>`;
  const stamps = `<g fill="none" stroke="${ink}" stroke-width="2" opacity=".85" transform="translate(76 207)">${Array.from({length:target ? 6 : 1},(_,i)=>`<path d="M${i * 15} 0q3-7 6 0t6 0"/>`).join("")}</g>`;
  const frameBirds = `<g fill="${ink}">
    ${(target ? [[275,124,1],[320,105,.88],[359,86,.78]] : [[275,124,1]]).map(([x,y,s],i)=>`<path opacity="${1-i*.12}" transform="translate(${x} ${y}) scale(${s}) rotate(${i*5})" d="M-19-8q11-2 19 8 8-11 21-9Q8-3 3 5L0 7q-9-10-19-15z"/>`).join("")}</g>`;
  const pathOverlay = `<g fill="none" stroke="${photoshop ? "#4596ff" : "#336bee"}" stroke-width="2.15">
    <path d="M361 216Q393 183 420 182T462 195"/>${[[361,216],[420,182],[462,195]].map(([x,y])=>`<rect x="${x-3}" y="${y-3}" width="6" height="6" fill="#faf7e6"/>`).join("")}
    <path d="m394 186 49-8" stroke-width="1"/><circle cx="394" cy="186" r="2" fill="#487dff"/><circle cx="443" cy="178" r="2" fill="#487dff"/>
  </g>`;
  const contour = "M284 257l49-45q35-44 81-36l38 7 14-23-14-29q-7-15 6-27l-34 5 30-17 21-10 17-1 16 7 99-5-84 18-24 5-14 10 2 15 16 27q6 17-5 37l-25 33-30 17-17 11-27 5-37-9-49 9 8-10z";
  const selection = `<g fill="none" stroke-width="1.7">
    ${photoshop ? `<path d="${contour}" stroke="#f8f8f3"/><path d="${contour}" stroke="#182a2c" stroke-dasharray="5 5"/>` :
    `<rect x="283" y="80" width="321" height="247" stroke="#3779ff"/>${[[283,80],[604,80],[604,327],[283,327]].map(([x,y])=>`<rect x="${x-3}" y="${y-3}" width="6" height="6" fill="#fff" stroke="#3779ff"/>`).join("")}`}</g>`;
  const scratchPlate = `<g fill="none" stroke="${ink}" stroke-width="1" stroke-dasharray="4 5" opacity=".5"><rect x="291" y="76" width="312" height="248"/><path d="m291 76 312 248m0-248L291 324"/></g>`;
  const foreground = `<g color="#255a52" opacity=".98">${use("reeds",'transform="translate(44 339) rotate(-10) scale(.72)"')}${use("reeds",'transform="translate(75 340) rotate(9) scale(.44)"')}</g>
    <g color="${ink}">${use("reeds",`transform="translate(595 341) rotate(${before("rotate") ? -35 : 3}) scale(.93)"`)}${use("reeds",'transform="translate(630 340) rotate(-12) scale(1.19)"')}${use("reeds",'transform="translate(565 339) rotate(12) scale(.5)"')}</g>`;
  // InDesign places the illustration inside a picture frame, without the poster's title or footer.
  if (options.placedImage === "bird") return featherArt;
  if (options.placedImage === "landscape") {
    return `<defs><g id="${id}-reeds">${reeds}</g><g id="${id}-tree">${cypress}</g>
      <clipPath id="${id}-sun-clip"><circle cx="${sunX}" cy="${sunY}" r="${sunR}"/></clipPath></defs>
      <rect x="19" y="39" width="622" height="303" fill="${paper}"/>${sun}${shoreline}${featherArt}${foreground}`;
  }
  const photoDots = photoshop ? `<path d="M25 226q131-31 241-16t220-13q101-26 151-27v163H25z" fill="${paint("halftone")}" opacity=".16"/>` : "";
  const extraTexture = after("texture") ? `<rect x="24" y="45" width="612" height="290" fill="${paint("halftone")}" opacity=".4"/>` : "";
  const brush = after("brush") ? `<g fill="${paper}" opacity=".86"><path d="M71 270q43-12 103-1-43-2-102 6l13-4zM96 280q51-9 89-2-39-2-76 5l8-3zM131 290q39-5 57-1l-50 4 8-2z"/></g>` : "";
  const reflection = effect === "blend" ? `<path d="M447 237q24-8 61-2l-15 4 29 3-39 2 21 4-48-1 14-4-23-2 18-2z" fill="${warm}" opacity="${target ? .46 : 1}"/>` : "";
  const proof = before("hide") ? `<g opacity=".52" fill="none" stroke="#c4594b" stroke-width="1.1" stroke-dasharray="6 4"><path d="M245 48v287m133-287v287m132-287v287M24 111h612m-612 70h612m-612 70h612"/><rect x="37" y="56" width="585" height="265"/></g>` : "";
  const landscape = `<g clip-path="${paint("scene-clip")}">
    <g ${sceneFilter ? `filter="${sceneFilter}"` : ""} ${after("mask") ? `mask="${paint("vignette")}"` : ""}>
    <g transform="${sceneTransform}">
      ${sun}${shoreline}${reflection}${brush}${photoDots}
      ${before("relink") ? scratchPlate : featherArt}
      ${before("stack") ? sun : ""}
      <g fill="none" stroke="${paper}" opacity=".85" stroke-width="1.1" stroke-linecap="round"><path d="M382 321q12 2 21 0m13 5q15 2 30-2m-1-3 9-.8"/></g>
      ${foreground}${edgeline}${extraTexture}
      ${effect === "frames" ? frameBirds : ""}
      ${after("selection") ? selection : ""}${after("path") ? pathOverlay : ""}
    </g></g>
    ${title}${ornament}${effect === "repeat" ? stamps : ""}${proof}
  </g>`;
  const plate = `<rect width="660" height="420" fill="${paper}"/>
    <g fill="${ink}" font-family="Arial,sans-serif" font-weight="bold">
      <text x="25" y="27" font-size="9" letter-spacing="1.65">GULF COAST FIELD GUIDES</text>
      <text x="635" y="27" text-anchor="end" font-size="9" letter-spacing="1.65">ORNITHOLOGY  /  PL. 01</text>
      <path d="M24 37h612" stroke="${ink}" stroke-width="1.35"/>
    </g>${landscape}${footer}
    <rect width="660" height="420" fill="${paint("grain")}" opacity=".15" pointer-events="none"/>`;
  const printRun = after("artboards") ?
    `<rect width="660" height="420" fill="#686a67"/><g transform="translate(16 108) scale(.464)">${use("print")}</g><g transform="translate(339 108) scale(.464)">${use("print")}<rect x="455" y="14" width="180" height="19" fill="${paper}"/><text x="635" y="27" text-anchor="end" font-family="Arial,sans-serif" font-size="9" fill="${ink}" letter-spacing="1.65" font-weight="bold">ORNITHOLOGY  /  PL. 02</text></g>` :
    use("print");
  const description = Object.hasOwn(MARSH_CAPTIONS, effect) ? " " + MARSH_CAPTIONS[effect][Number(target)] + "." : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 660 420" role="img" aria-labelledby="${id}-title" preserveAspectRatio="xMidYMid meet" style="display:block;width:100%;height:auto">
    <title id="${id}-title">Marsh Studies. A field-guide print of a great blue heron standing in coastal wetlands.${description}</title>
    <defs>
      <clipPath id="${id}-scene-clip"><rect x="24" y="43" width="612" height="293"/></clipPath>
      <clipPath id="${id}-sun-clip"><circle cx="${sunX}" cy="${sunY}" r="${sunR}"/></clipPath>
      <linearGradient id="${id}-sun-gradient" x1="0" y1="0" x2=".95" y2="1" gradientUnits="objectBoundingBox"><stop stop-color="#f7c975"/><stop offset=".48" stop-color="#ec8a4c"/><stop offset="1" stop-color="#be5661"/></linearGradient>
      <pattern id="${id}-grain" width="39" height="43" patternUnits="userSpaceOnUse"><path fill="#41584c" d="M1 6h1v.7H1zm6 13h.8v.8H7zm4 18h1.3v.65H11zm4-29h.8v1h-.8zm9 19h1v.8h-1zm8-20h1.5v.8H32zm4 33h1v.7h-1z"/><path fill="#fff5d9" d="M3 32h1.4v1H3zm10-10h1v.8h-1zm4 13h1v1h-1zm5-30h1v1h-1zm7 12h1.2v.8H29zm6 12h1v1h-1z"/></pattern>
      <pattern id="${id}-halftone" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(16)"><circle cx="1.5" cy="1.5" r=".9" fill="#284b46"/></pattern>
      <filter id="${id}-mono" x="0" y="0" width="100%" height="100%"><feColorMatrix type="saturate" values="0"/></filter>
      <filter id="${id}-soft"><feGaussianBlur stdDeviation="2.1"/></filter>
      <filter id="${id}-flat"><feComponentTransfer><feFuncR type="linear" slope=".66" intercept=".15"/><feFuncG type="linear" slope=".66" intercept=".15"/><feFuncB type="linear" slope=".66" intercept=".15"/></feComponentTransfer></filter>
      <mask id="${id}-vignette" maskUnits="userSpaceOnUse" x="0" y="0" width="660" height="420"><rect width="660" height="420" fill="black"/><ellipse cx="432" cy="192" rx="194" ry="143" fill="white"/></mask>
      <g id="${id}-reeds">${reeds}</g><g id="${id}-tree">${cypress}</g><g id="${id}-print">${plate}</g>
    </defs>${printRun}</svg>`;
}
