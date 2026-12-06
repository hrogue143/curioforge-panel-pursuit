function surveyGrid(effect, target, x, y, compact = false) {
  const changed = name => target && effect === name;
  const firstWidth = changed("idWidenSiteColumn") ? 118 : 86;
  const total = 248, lastWidth = 57, middleX = firstWidth, lastX = total - lastWidth;
  const rowHeight = compact ? 15 : 20;
  const styled = changed("idSurveyGrid"), rules = changed("idSurveyRules");
  const rows = [["Site","Water level","Count"], ["BR-04", "Low", "12"], ["AS-02", "High", "8"]];
  if (changed("idAddSurveyRow")) rows.push(["","",""]);
  let cells = "";
  rows.forEach((row,index) => {
    const yy = index * rowHeight;
    if (index === 0 && styled) cells += `<rect y="${yy}" width="${total}" height="${rowHeight}" fill="#24564f"/>`;
    else if (index > 0 && styled && index % 2) cells += `<rect y="${yy}" width="${total}" height="${rowHeight}" fill="#d7e4dc"/>`;
    if (index === 1 && changed("idFlagCell")) cells += `<rect x="${middleX}" y="${yy}" width="${lastX-middleX}" height="${rowHeight}" fill="#efad74"/>`;
    row.forEach((value,col) => {
      const countStyle = col === 2 && index > 0 && changed("idCountCell");
      const start = [0,middleX,lastX][col] + 6;
      cells += `<text x="${countStyle ? total-6 : start}" y="${yy+rowHeight*.70}" text-anchor="${countStyle ? 'end' : 'start'}" font-size="${compact ? 8.8 : 10.8}" font-family="Arial,sans-serif" font-weight="${!index || countStyle ? 700 : 400}" fill="${!index && styled ? '#ffffff' : countStyle ? '#23746a' : '#263e3a'}">${value}</text>`;
    });
    cells += `<path d="M0 ${yy}h${total}" stroke="#738880" stroke-width=".9"/>`;
  });
  const bottom = rows.length * rowHeight;
  cells += `<path d="M0 ${bottom}h${total}" stroke="#738880" stroke-width=".9"/>`;
  if (!rules) for (const colX of [0,middleX,lastX,total]) cells += `<path d="M${colX} 0v${bottom}" stroke="#83988f" stroke-width=".75"/>`;
  return `<g transform="translate(${x} ${y})">${cells}</g>`;
}

function idSpreadOverview(target) {
  function page(x,y,folio,cover = false) {
    return `<g transform="translate(${x} ${y})"><rect width="58" height="76" fill="${cover ? '#315c53' : '#f7f2df'}" stroke="#555c57"/>
      ${cover ? '<circle cx="37" cy="26" r="12" fill="#ecae70"/><text x="6" y="52" font-family="Georgia,serif" font-size="11" font-style="italic" fill="#fff7df">Marsh</text><text x="6" y="62" font-family="Georgia,serif" font-size="10" fill="#fff7df">Studies</text>' :
      `<rect x="7" y="9" width="43" height="1.3" fill="#549080"/><rect x="7" y="17" width="31" height="3" fill="#24564f"/><rect x="7" y="25" width="43" height="23" fill="#aac7b5"/><path d="M7 43q10-12 18-4t25-6v15H7z" fill="#477c71"/><path d="M7 55h36m-36 4h42m-42 4h29" stroke="#799082" stroke-width="1.8"/>`}
      <text x="29" y="92" text-anchor="middle" fill="#f4f5ef" font-family="Arial,sans-serif" font-size="13">${folio}</text></g>`;
  }
  return `<rect width="700" height="440" fill="#595b5a"/>${page(350,34,1,true)}${page(292,160,2)}${page(350,160,3)}${target ? page(292,286,4)+page(350,286,5) : ''}`;
}

function idWrapSample(effect, target, prefix) {
  const text = (x,y,value) => `<text x="${x}" y="${y}" font-family="Georgia,serif" font-size="11.3" fill="#293a35">${value}</text>`;
  const full = ["A great blue heron stands near the edge of the reeds.", "Its long bill stays level above the quiet water.",
    "Watch the bird pause before it steps into the shallows.", "The long neck folds into a curve as the heron walks.",
    "It searches the open water between the tall grasses.", "Early light reaches the banks on both sides of the cut."];
  let lines = "";
  if (effect === "idJumpObject" && target) {
    [0,1].forEach((j) => {lines += text(371,124+j*14,full[j]);});
    [2,3,4,5].forEach((j) => {lines += text(371,251+(j-2)*14,full[j]);});
  } else if (effect === "idWrapContour" && !target) {
    for (let i=0;i<11;i++) lines += text(371,124+i*14, full[i % full.length]);
  } else {
    const contour = effect === "idWrapContour";
    const left = contour ? ["A great blue heron","waits in","the reeds.","Along the edge","it watches.","Among","the","grasses."] :
      ["The bird","waits in","the reeds","along the","water's edge.","It steps","and waits."] ;
    const right = ["Dawn light.","Low tides.","Reed beds.","Still water.","Soft soil.","New tracks.","Field notes.","Spring tides."];
    lines += text(371,124,full[0]);
    left.forEach((str,i) => {lines += text(371,143+i*14,str) + text(contour ? [596,597,579,565,571,573,569,564][i] : 598,143+i*14,right[i]);});
    lines += text(371,269,full[1])+text(371,283,full[2]);
  }
  return `${lines}<use href="#${prefix}-bird" x="437" y="135" width="161" height="112"/>`;
}

function inDesignArt(task, target) {
  const effect = task.effect;
  const id = "spread-" + (++marshArtSerial);
  const is = name => effect === name;
  const after = name => target && is(name);
  const before = name => !target && is(name);
  const includes = (...names) => names.includes(effect);
  const paper = "#fbf8ec", ink = "#253e37", teal = "#28695f", accent = "#cf824e";
  const serif = "Georgia,serif", sans = "Arial,sans-serif";
  const xml = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&apos;"})[c]);
  const text = (x,y,message,size=11,attrs="") => `<text x="${x}" y="${y}" font-size="${size}" ${attrs}>${xml(message)}</text>`;
  const rule = (x,y,width,color=teal,weight=1.1,attr="") => `<path d="M${x} ${y}h${width}" fill="none" stroke="${color}" stroke-width="${weight}" ${attr}/>`;
  const selected = (x,y,w,h) => `<g fill="#fafaff" stroke="#466dd9" stroke-width="1.2"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`+
    [[x,y],[x+w/2,y],[x+w,y],[x+w,y+h/2],[x+w,y+h],[x+w/2,y+h],[x,y+h],[x,y+h/2]].map(([a,b])=>`<rect x="${a-1.9}" y="${b-1.9}" width="3.8" height="3.8"/>`).join("")+"</g>";
  const label = (x,y,str,fill=teal) => text(x,y,str,8.4,`font-family="${sans}" font-weight="700" letter-spacing="1.5" fill="${fill}"`);
  const wrap = includes("idWrapContour","idJumpObject");
  const tables = includes("idAddSurveyRow","idWidenSiteColumn","idSurveyGrid","idSurveyRules","idFlagCell","idCountCell");
  const links = includes("idPageLink","idUrlLink");
  const isParentPage = !before("idParentApply");
  const leftRule = is("idSwatchApply") && !target ? "#949892" : teal;
  const tabColor = is("idSwatchRedefine") ? (target ? "#d87c62" : "#d8bb7e") : "#d9ab69";
  const notes = is("idOversetLocate");
  const frame = {x:39,y:143,w:276,h:130};
  const photoFrame = selected(frame.x,frame.y,frame.w,frame.h);
  const shadow = after("idDropShadow") ? `filter="url(#${id}-shadow)"` : "";
  const radius = after("idFrameCorners") ? 12 : 0;
  const previewMode = includes("idPlate","idInkLimit");
  const desc = (target ? task.target : task.before) || task.prompt;
  let defs = "", content = "", view = "0 0 700 440";
  if (is("idSpreadDuplicate")) {
    content = idSpreadOverview(target);
  } else {
    defs = `<clipPath id="${id}-frame"><rect x="${frame.x}" y="${frame.y}" width="${frame.w}" height="${frame.h}" rx="${radius}"/></clipPath>
      <symbol id="${id}-photo" viewBox="${is("idFrameFill") ? '151 46 420 290' : '24 46 612 290'}" preserveAspectRatio="xMidYMid slice">${marshArt({placedImage:"landscape"})}</symbol>
      <linearGradient id="${id}-ramp" x1="${after("idGradReverse") ? '100%' : '0%'}" x2="${after("idGradReverse") ? '0%' : '100%'}"><stop stop-color="${teal}"/><stop offset="1" stop-color="${paper}"/></linearGradient>
      <radialGradient id="${id}-radial"><stop stop-color="${teal}"/><stop offset="1" stop-color="#e5e6cc"/></radialGradient>
      <filter id="${id}-shadow" x="-15%" y="-20%" width="140%" height="155%"><feDropShadow dx="3" dy="5" stdDeviation="3" flood-color="#172b27" flood-opacity=".55"/></filter>
      <filter id="${id}-older" color-interpolation-filters="sRGB"><feColorMatrix type="matrix" values=".30 .38 .12 0 .10  .22 .40 .14 0 .10  .22 .39 .18 0 .19  0 0 0 1 0"/></filter>`;
    if (wrap) defs += `<symbol id="${id}-bird" viewBox="280 78 330 253">${marshArt({placedImage:"bird"})}</symbol>`;
    let left = "", right = "";
    const runningHeader = (x,title) => label(x,27,title)+rule(x,35,276,leftRule);
    left += runningHeader(39,"GULF COAST FIELD GUIDE");
    if (isParentPage) right += runningHeader(371,"WETLAND BIRDS   /   FIELD NOTES");
    const markerFill = before("idInkMix") ? "#888c88" : "#378667";
    left += `<path d="M20 49h11v37H20z" fill="${tabColor}"/><rect x="39" y="51" width="29" height="6" fill="${markerFill}"/>`;
    left += text(39,79,"MARSH NOTES",10.5,`fill="${teal}" font-family="${sans}" font-weight="700" letter-spacing="${before("idTrackLabel") ? 5.6 : 0}"`);
    const banner = `<rect x="37" y="96" width="75" height="23" fill="${accent}"/>`;
    if (after("idLayerOrder")) left += banner;
    left += text(38,115,"Marsh Studies",35,`font-weight="bold" fill="${ink}"`);
    if (before("idLayerOrder")) left += banner;
    left += text(40,132,"Great Blue Heron",12,`font-family="${sans}" font-weight="600" fill="${teal}"`);
    left += `<g ${shadow}><rect x="${frame.x}" y="${frame.y}" width="${frame.w}" height="${frame.h}" rx="${radius}" fill="#c3d4c7"/><g clip-path="url(#${id}-frame)">`;
    if (before("idRelink")) {
      left += `<g stroke="#9dada2" fill="none" stroke-width="1.4"><rect x="48" y="151" width="258" height="114"/><path d="m48 151 258 114m0-114L48 265"/></g>` + text(177,210,"Image placeholder",12,`text-anchor="middle" font-family="${sans}" fill="#526c63"`);
    } else {
      const gap = before("idFrameFill") ? (frame.w - frame.h * 420/290)/2 : 0;
      left += `<use href="#${id}-photo" x="${frame.x+gap}" y="${frame.y}" width="${frame.w-gap*2}" height="${frame.h}" ${before("idUpdateLink") ? `filter="url(#${id}-older)"` : ""}/>`;
    }
    if (is("idFillOpacity")) {
      left += `<rect x="39" y="243" width="276" height="30" fill="#153d37" opacity="${target ? .65 : 1}"/>`+
        text(49,262,"Heron at the waterline",11.5,'fill="white" font-style="italic"');
    }
    left += `</g></g>`;
    if (after("idPlateFrame")) left += `<rect x="39" y="143" width="276" height="130" fill="none" stroke="${ink}" stroke-width="5"/>`;
    if (includes("idFrameFill","idFrameCorners") || after("idResolutionLocate")) left += photoFrame;
    const inkWarning = `<path d="M43 264q48-7 95-2l30 8H40zm177 8q14-7 34-8l4-15 3 14 19-5 2-16 5 16 17 6 9 8z" fill="#ff2d2d"/>`;
    const scSize = before("idSizeSpecies") ? 10 : 15;
    const captionX = after("idCenterCaption") ? 177 : 39;
    left += text(captionX,295,"Ardea herodias",scSize,`text-anchor="${after("idCenterCaption") ? 'middle' : 'start'}" font-style="${before("idSpeciesItalic") ? 'normal' : 'italic'}" fill="${ink}"`);
    const credit = after("idCopyrightGlyph") ? "© CurioForge" : "CurioForge";
    left += text(39,311,credit,9.5,`font-family="${sans}" fill="#52695d"`);
    if (notes) {
      left += text(39,331,"A heron recorded at the edge of the reeds.",10)+`<rect x="306" y="327" width="9" height="9" fill="white" stroke="#cb3745"/><path d="M308 331.5h5m-2.5-2.5v5" stroke="#cb3745" stroke-width="1.2"/>`;
      if(target) left += selected(38,317,278,22);
    }
    const tagAngle = before("idRotateTag") ? -16 : 0;
    const tagShape = after("idShearTag") ? 'M6 0h75L75 15H0z' : 'M0 0h75v15H0z';
    left += `<g transform="translate(39 351) rotate(${tagAngle} 37.5 7.5)"><path d="${tagShape}" fill="#d9ab69"/>`+
      text(37,10.5,"FIELD PLATE",7.5,`text-anchor="middle" font-family="${sans}" font-weight="700" letter-spacing=".8" fill="${ink}"`)+'</g>';
    left += label(39,394,"COASTAL WETLANDS");
    left += rule(39,401,276)+text(39,418,"2",11,`font-family="${sans}" font-weight="700" fill="${ink}"`);
    right += `<path d="M670 49h11v37h-11z" fill="${tabColor}"/>`;
    if (!wrap && !links) {
      const tintHeads = !before("idSectionHeads"), hAttrs = `font-weight="${tintHeads ? 700 : 400}" fill="${tintHeads ? teal : ink}"`;
      right += text(371,78,"Habitat",23,hAttrs);
      right += rule(372,88,265,teal,after("idRuleWeight") ? 3 : 1,after("idRuleDash") ? 'stroke-dasharray="6 4"' : "");
      const different = before("idBodyStyle");
      right += text(371,109,"Reeds shelter the heron along the tidal bank.",11.8);
      right += text(371,124,"Watch the waterline for tracks in the silt.",11.8);
      const nextY = (is("idSpaceAfter") && !target) ? 139 : 150;
      right += text(371,nextY,"The shallows shift with the morning tide.",different ? 13.5 : 11.8,different ? 'font-family="Arial,sans-serif" font-style="italic"' : "");
      right += text(371,182,"Field notes",19,hAttrs);
      const box = after("idNoteBox");
      if (box) right += `<rect x="369" y="190" width="268" height="30" rx="2" fill="#dce9dc" stroke="#7e9986"/>`;
      const inset = box ? 7 : 0;
      right += text(372+inset,209,"Site",10.7,`font-family="${sans}" fill="${ink}"`)+text(395+inset,209,"BR-04",12,`font-family="${sans}" fill="${after("idSiteCode") ? teal : ink}" font-weight="${after("idSiteCode") ? 700 : 400}"`);
      right += text(459+inset,209,after("idEmDashGlyph") ? "Dawn—Dusk" : "Dawn-Dusk",11.5);
      if (is("idSurveyRules")) {
        right += surveyGrid(effect,target,372,234,true) + surveyGrid(effect,target,372,302,true);
      } else {
        right += surveyGrid(effect,target,372,237);
        if (!tables) {
          right += label(372,335,"FIELD PALETTE");
          const px = before("idDistributeGaps") ? [372,394,449] : [372,410,448];
          const py = before("idAlignTops") ? [348,354,344] : [348,348,348];
          [teal,"#95b4a2",accent].forEach((color,i) => {right += `<rect x="${px[i]}" y="${py[i]}" width="20" height="13" fill="${color}"/>`;});
        }
      }
    } else if (wrap) {
      right += text(371,87,"Field observations",23,`font-weight="bold" fill="${teal}"`) + idWrapSample(effect,target,id);
    } else {
      right += text(371,86,"In this guide",23,`font-weight="bold" fill="${teal}"`)+rule(371,98,264);
      right += label(371,130,"CONTENTS")+text(371,158,"Species index",16)+text(624,158,"4",14,`text-anchor="end"`);
      right += rule(371,170,254,"#a7b7aa",.7)+label(371,212,"RESOURCES")+text(371,240,"Wetland field notes",16)+rule(371,251,254,"#a7b7aa",.7);
    }
    if (is("idGradReverse")) right += `<rect x="488" y="331" width="155" height="16" fill="url(#${id}-ramp)" stroke="#99a99a"/>`;
    if (is("idGradRadial")) right += `<circle cx="603" cy="345" r="23" fill="url(#${id}-${target ? 'radial' : 'ramp'})" stroke="#71917f"/>`;
    if (isParentPage) right += rule(371,401,276)+text(647,418,"3",11,`font-family="${sans}" text-anchor="end" font-weight="700" fill="${before("idInkBlack") ? '#9da49a' : '#000000'}"`);
    const paperBack = `<rect width="700" height="440" fill="#666964"/><rect x="15" y="5" width="335" height="429" fill="${paper}"/><rect x="350" y="5" width="335" height="429" fill="${paper}"/><path d="M350 5v429" stroke="#b3b5a7"/>`;
    content = paperBack + `<g font-family="${serif}" fill="${ink}">${left}${right}</g>`;
    if (before("idHideProof")) content += `<g fill="none" stroke="#c74651" stroke-width="2"><ellipse cx="148" cy="101" rx="110" ry="24"/><path d="m263 104 48-22m-10 1 11-2-6 9M409 87q49 13 96 5"/></g>`+text(231,67,"Check title",11,`font-family="${sans}" font-weight="700" fill="#bc3843"`);
    if (after("idInkLimit")) {
      defs += `<filter id="${id}-ink-proof" color-interpolation-filters="sRGB"><feColorMatrix type="saturate" values="0"/></filter>`;
      content = `<g filter="url(#${id}-ink-proof)">${content}</g>` + inkWarning;
    }
    if (is("idPlate") && target) {
      // A separate K-only proof for these teaching inks. Process colors with no black disappear.
      const kValues = {"#fbf8ec":0,"#f6edcf":0,"#cf824e":0,"#e78947":0,"#ef8250":0,"#d9ab69":0,"#28695f":.36,"#253e37":.85,"#000000":1,"#183c38":.84,"#203e42":.8};
      const printBlack = color => {
        const hex = color.toLowerCase();
        const fallback = (1 - Math.max(...[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16)))/255)*.6;
        const value = Math.round(255*(1-(kValues[hex] ?? fallback))).toString(16).padStart(2,"0");
        return "#"+value.repeat(3);
      };
      defs = defs.replace(/#[0-9a-f]{6}\b/gi,printBlack);
      content = content.replace(/#[0-9a-f]{6}\b/gi,printBlack);
    }
    if (previewMode || links) {
      const status = previewMode ? (target ? (is("idPlate") ? "Black plate" : "Ink Limit · over-limit areas") : "Composite") :
        is("idPageLink") ? (target ? "Destination · Page 4" : "Destination · Unassigned") :
        target ? "Destination · www.fws.gov" : "Destination · archived address";
      content += `<rect x="15" y="432" width="670" height="25" fill="#414748"/>`+text(29,449,status,11,`font-family="${sans}" fill="#ffffff"`);
      view = "0 0 700 460";
    }
    if (tables) view = is("idSurveyRules") ? "345 160 343 222" : "343 164 350 205";
    if (includes("idWrapContour","idJumpObject","idSectionHeads","idBodyStyle","idSpaceAfter","idNoteBox","idEmDashGlyph","idSiteCode")) view = "347 47 341 260";
    if (includes("idTrackLabel","idLayerOrder")) view = "17 28 324 202";
    if (includes("idCopyrightGlyph","idSizeSpecies","idSpeciesItalic","idCenterCaption","idOversetLocate")) view = "19 178 317 213";
    if (includes("idShearTag","idRotateTag")) view = "25 293 308 130";
    if (includes("idAlignTops","idDistributeGaps","idGradRadial","idGradReverse")) view = "351 264 320 152";
    if (includes("idFrameFill","idFrameCorners","idRelink","idUpdateLink","idResolutionLocate","idPlateFrame","idDropShadow","idFillOpacity")) view = "20 109 313 200";
    if (is("idInkBlack")) view = "482 328 193 109";
    if (includes("idRuleDash","idRuleWeight")) view = "347 58 338 216";
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" role="img" aria-labelledby="${id}-title"><title id="${id}-title">Marsh Studies, InDesign field guide. ${xml(desc)}</title><defs>${defs}</defs>${content}</svg>`;
}
