const Programs = {
  ai: {name:"Illustrator", badge:"Ai", file:"Marsh Studies.ai", opening:"Align", menus:["File","Edit","Object","Type","Select","Effect","View","Window","Help"], panels:AI_PANELS},
  ps: {name:"Photoshop", badge:"Ps", file:"Marsh Studies.psd", opening:"Layers", menus:["File","Edit","Image","Layer","Type","Select","Filter","View","Plugins","Window","Help"], panels:PS_PANELS},
  id: {name:"InDesign", badge:"Id", file:"Marsh Studies.indd", opening:"Pages", firstPanels:["Pages","Layers","Properties"],
    menus:["File","Edit","Layout","Type","Object","Table","View","Plug-Ins","Window","Help"],
    panels:[...ID_LAYOUT_PANELS,...ID_TYPE_PANELS,...ID_PRINT_PANELS].sort((a,b) =>
      (a.group || a.name).localeCompare(b.group || b.name,"en") || a.name.localeCompare(b.name,"en"))}
};
for (const program of Object.values(Programs)) {
  program.byName = new Map(program.panels.map(panel => [panel.name, panel]));
}
const saveKey = "curioforge.panel-pursuit.2025.v1";
const roundLengths = ["8", "16", "all"];
const views = ["before", "target", "compare"];
const panelPath = panel => ["Window", panel.group, panel.name].filter(Boolean).join(" › ");
const blankPool = () => ({bag:[], variants:{}, started:false, round:null});
const blankState = () => ({length:"8", sound:false, view:"before", screen:"lobby", edition:null,
  pools:Object.fromEntries(Object.keys(Programs).map(key => [key,blankPool()]))});

function shuffle(values) {
  const result = [...values];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
function blankCard(panel, task) {
  return {panel, task, choices:[], resolution:"", hinted:false};
}
function nextCards(pool, program, length) {
  const names = program.panels.map(p => p.name);
  const count = Math.min(length === "all" ? names.length : Number(length), names.length);
  const picked = new Set();
  const cards = [];
  if (!pool.started) {
    const first = program.firstPanels || [program.opening];
    pool.bag = [...first, ...shuffle(names.filter(n => !first.includes(n)))];
    pool.started = true;
  }
  while (cards.length < count) {
    if (!pool.bag.length) pool.bag = shuffle(names);
    let index = pool.bag.findIndex(name => !picked.has(name));
    if (index < 0) {
      // Preserve the remainder of the deck for the following round.
      pool.bag.unshift(...shuffle(names.filter(name => !picked.has(name) && !pool.bag.includes(name))));
      index = 0;
    }
    const name = pool.bag.splice(index, 1)[0];
    picked.add(name);
    const total = program.byName.get(name).tasks.length;
    const variant = Number.isInteger(pool.variants[name]) ? pool.variants[name] % total : 0;
    cards.push(blankCard(name, variant));
    pool.variants[name] = (variant + 1) % total;
  }
  return cards;
}
function startRound(pool, program, length, missed) {
  const cards = missed ? missed.map(card => blankCard(card.panel, card.task)) : nextCards(pool, program, length);
  pool.round = {cards, index:0, kind:missed ? "practice" : "round"};
  return pool.round;
}
function choosePanel(card, name) {
  if (card.resolution) return;
  card.choices.push(name);
  if (name === card.panel) card.resolution = "found";
}
const firstTry = card => card.choices.length > 0 && card.choices[0] === card.panel;
const firstTryTotal = round => round.cards.filter(firstTry).length;
function validRound(candidate, program) {
  if (!candidate || !Array.isArray(candidate.cards) || candidate.cards.length < 1 ||
      candidate.cards.length > program.panels.length || !Number.isInteger(candidate.index) ||
      candidate.index < 0 || candidate.index > candidate.cards.length ||
      !["round","practice"].includes(candidate.kind)) return false;
  const used = new Set();
  return candidate.cards.every((card, index) => {
    const panel = card && program.byName.get(card.panel);
    if (!panel || used.has(card.panel) || !Number.isInteger(card.task) || !panel.tasks[card.task] ||
        !Array.isArray(card.choices) || !card.choices.every(n => program.byName.has(n)) ||
        !["","found","shown"].includes(card.resolution)) return false;
    used.add(card.panel);
    if (index < candidate.index && !card.resolution) return false;
    if (index > candidate.index && (card.choices.length || card.resolution)) return false;
    if (card.resolution === "found") return card.choices.at(-1) === card.panel;
    if (card.choices.includes(card.panel)) return false;
    return card.resolution !== "shown" || card.choices.length > 0;
  });
}
function readState() {
  const clean = blankState();
  let data;
  try { data = JSON.parse(localStorage.getItem(saveKey) || "null"); } catch { return clean; }
  if (!data || typeof data !== "object") return clean;
  clean.length = roundLengths.includes(data.length) ? data.length : "8";
  clean.sound = data.sound === true;
  clean.view = views.includes(data.view) ? data.view : "before";
  for (const [id, program] of Object.entries(Programs)) {
    const saved = data.pools?.[id];
    if (!saved || typeof saved !== "object") continue;
    const pool = clean.pools[id];
    pool.started = saved.started === true;
    if (Array.isArray(saved.bag)) pool.bag = [...new Set(saved.bag.filter(name => program.byName.has(name)))];
    for (const panel of program.panels) {
      const value = saved.variants?.[panel.name];
      if (Number.isInteger(value) && value >= 0) pool.variants[panel.name] = value % panel.tasks.length;
    }
    if (validRound(saved.round, program)) pool.round = saved.round;
  }
  if (Object.hasOwn(Programs, data.edition)) {
    clean.edition = data.edition;
    const round = clean.pools[clean.edition].round;
    if (round && ["game","results"].includes(data.screen)) {
      clean.screen = round.index === round.cards.length ? "results" : "game";
    }
  }
  return clean;
}
function persist(state) {
  // Restricted embedded frames can disable browser storage. A round still runs in memory.
  try { localStorage.setItem(saveKey, JSON.stringify(state)); } catch {}
}
