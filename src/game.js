const $ = id => document.getElementById(id);
const icon = name => '<svg class="ic" aria-hidden="true" focusable="false"><use href="#i-' + name + '"></use></svg>';
const safeText = value => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const state = readState();
const program = () => Programs[state.edition];
const pool = () => state.pools[state.edition];
const round = () => pool().round;
const card = () => round().cards[round().index];
const targetPanel = () => program().byName.get(card().panel);
const task = () => targetPanel().tasks[card().task];
let revealContext = null;
let audioContext;

document.querySelectorAll("[data-icon]").forEach(node => node.outerHTML = icon(node.dataset.icon));
const nativeStyles = document.createElement("style");
nativeStyles.textContent = AI_CSS + "\n" + PS_CSS;
document.head.append(nativeStyles);
$("hero-art").innerHTML = marshArt({edition:"ai",hero:true});
function announce(message) { $("live").textContent = message; }
function tone(correct) {
  if (!state.sound) return;
  try {
    const AudioClass = window.AudioContext || window.webkitAudioContext;
    audioContext ??= new AudioClass();
    const ctx = audioContext; if (ctx.state === "suspended") ctx.resume().catch(() => {});
    const now = ctx.currentTime, osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.type = "sine"; osc.frequency.setValueAtTime(correct ? 522 : 292,now);
    osc.frequency.setValueAtTime(correct ? 660 : 246,now + .08);
    gain.gain.setValueAtTime(.0001,now); gain.gain.exponentialRampToValueAtTime(.055,now+.014);
    gain.gain.exponentialRampToValueAtTime(.0001,now+.19);
    osc.connect(gain); gain.connect(ctx.destination); osc.start(now); osc.stop(now+.2);
  } catch {}
}
function showDialog(id, focus) {
  WindowMenu.close(false);
  const next = $(id);
  for (const dialog of document.querySelectorAll("dialog[open]")) if (dialog !== next) dialog.close();
  if (!next.open) next.showModal();
  next.scrollTop = 0;
  if (focus) $(focus).focus({preventScroll:true});
}
function closeDialogs() {
  for (const dialog of document.querySelectorAll("dialog[open]")) dialog.close();
}
function focusHeading(id) {
  $(id).focus({preventScroll:true});
  const top = $(id).getBoundingClientRect().top;
  if (top < 0 || top > innerHeight - 65) $(id).scrollIntoView({block:"center"});
}
function changeScreen(screen, focus = false) {
  WindowMenu.close(); closeDialogs(); state.screen = screen;
  for (const id of ["lobby","game","results"]) $(id).hidden = id !== screen;
  document.body.dataset.edition = screen === "lobby" ? "" : state.edition;
  $("change-program").hidden = screen === "lobby";
  $("open-recap").hidden = screen !== "game";
  if (screen === "lobby") {
    for (const [key,p] of Object.entries(Programs)) {
      const saved = state.pools[key].round;
      const info = saved && saved.index < saved.cards.length ? "Resume " + (saved.index+1) + " of " + saved.cards.length : p.panels.length + " panels";
      $(key+"-count").textContent = info;
    }
    $("lobby-length").textContent = state.length === "all" ? "Every panel per round" : state.length + " briefs per round";
    if (focus) focusHeading("lobby-heading");
  } else if (screen === "game") {
    renderGame(); if (focus) focusHeading("brief-heading");
  } else {
    renderResults(); if (focus) focusHeading("results-heading");
  }
  persist(state);
}
function enterEdition(edition) {
  state.edition = edition;
  const saved = pool().round;
  if (!saved) startRound(pool(),program(),state.length);
  changeScreen(round().index < round().cards.length ? "game" : "results",true);
}
function renderMenu() {
  const bar = $("menu-bar"), p = program();
  if (bar.dataset.edition !== state.edition) {
    bar.replaceChildren(); bar.dataset.edition = state.edition;
    for (const name of p.menus) {
      const b = document.createElement("button"); b.textContent = name; b.type="button";
      if (name === "Window") {
        b.id = "window-button"; b.className = "window-btn"; b.setAttribute("aria-haspopup","menu");
        b.setAttribute("aria-expanded","false"); b.setAttribute("aria-controls","root-menu");
        WindowMenu.bind(b,p,answer);
      } else b.disabled = true;
      bar.append(b);
    }
  }
  $("window-button").disabled = Boolean(card().resolution);
}
function revealWindow() {
  if (state.screen !== "game" || card().resolution) return;
  closeDialogs();
  const b = $("window-button"), rect = b.getBoundingClientRect();
  if (rect.top < 0 || rect.bottom > innerHeight - 78) b.scrollIntoView({block:"center"});
  b.focus({preventScroll:true}); WindowMenu.open(b, program(), answer);
}
function renderArt() {
  const t = task(), captions = MARSH_CAPTIONS[t.effect] || MARSH_CAPTIONS.inspect;
  const currentCaption = t.before || captions[0], desiredCaption = t.target || captions[1];
  const both = state.view === "compare";
  const makeView = target => {
    const name = target ? "Target" : "Before", desc = target ? desiredCaption : currentCaption;
    return '<figure>' + (both ? '<figcaption class="sample-label">'+name+'</figcaption>' : '') +
      '<div class="art-sheet">'+(state.edition === "id" ? inDesignArt(t,target) : marshArt({edition:state.edition,effect:t.effect,target}))+'</div>'+
      (both ? '<p class="sample-caption">'+safeText(desc)+'</p>' : '')+'</figure>';
  };
  $("pasteboard").classList.toggle("comparing",both);
  $("art-views").innerHTML = both ? makeView(false) + makeView(true) : makeView(state.view === "target");
  $("art-note").hidden = both;
  $("art-note").textContent = state.view === "target" ? desiredCaption : currentCaption;
  for (const btn of document.querySelectorAll("[data-view]")) btn.setAttribute("aria-pressed", String(btn.dataset.view === state.view));
}
function paintVerdict(el, text, good) {
  el.className = "verdict " + (good ? "good" : "miss");
  el.innerHTML = icon(good ? "check" : "note") + "<span>"+safeText(text)+"</span>";
}
function renderPrompt() {
  const r = round(), c = card(), p = program(), attempted = c.choices.length > 0;
  $("brief-count").textContent = (r.index+1) + " / " + r.cards.length;
  $("brief-heading").textContent = task().prompt;
  $("brief-project").textContent = r.kind === "practice" ? "Missed-panel practice" : "Gulf Coast field guide";
  $("app-badge").setAttribute("href", "#i-app-"+state.edition);
  $("app-name").textContent = p.name + " 2025"; $("doc-name").textContent = p.file;
  $("instruction").hidden = attempted;
  $("hint-wrap").hidden = Boolean(c.resolution);
  $("hint-text").textContent = targetPanel().cue; $("hint-text").hidden = !c.hinted;
  $("hint").setAttribute("aria-expanded",String(Boolean(c.hinted)));
  $("hint").querySelector("span").textContent = c.hinted ? "Hide hint" : "Show a hint";
  $("brief-feedback").hidden = !attempted;
  if (attempted) {
    const found = c.resolution === "found", shown = c.resolution === "shown";
    const label = found ? (firstTry(c) ? "Correct on the first try" : "Found on retry") : shown ? "Target panel reviewed" : "Try another panel";
    paintVerdict($("brief-verdict"), label, found);
    $("brief-response").textContent = c.resolution ? panelPath(targetPanel()) : "You opened " + c.choices.at(-1) + ".";
    $("brief-action").textContent = c.resolution ? nextLabel() : "Open Window again";
    $("reopen-panel").textContent = shown ? "Compare panels" : "View panel";
  }
  const done = r.cards.filter(x => x.resolution).length;
  $("completed").textContent = done + " / " + r.cards.length + " complete";
  $("points").textContent = firstTryTotal(r) + " / " + r.cards.length;
  $("marks").innerHTML = r.cards.map((v,i) => '<i class="'+(firstTry(v) ? "hit" : v.choices.length ? "miss" : i === r.index ? "current" : "")+'"></i>').join("");
}
function renderGame() { renderMenu(); renderPrompt(); renderArt(); }

function nextLabel() { return round().index + 1 === round().cards.length ? "See results" : "Next brief"; }
function showPanel(name, source="answer") {
  const panel = program().byName.get(name), review = source !== "answer";
  const c = review ? null : card(), correct = !review && c.panel === name;
  revealContext = {name,source};
  $("panel-stage").replaceChildren(panelFigure(state.edition,panel));
  $("reveal-heading").textContent = name;
  $("reveal-use").textContent = panel.use; $("reveal-cue").textContent = previewCue($("panel-stage").firstElementChild);
  $("reveal-path").textContent = panelPath(panel);
  if (review) {
    $("reveal-verdict").className = "verdict"; $("reveal-verdict").textContent = "Panel reference";
    $("reveal-primary").textContent = "Back to review"; $("reveal-secondary").hidden = true;
  } else {
    const verdict = correct ? (firstTry(c) ? "Correct · 1 first-try point" : "Correct on retry") : "Try again · You opened";
    paintVerdict($("reveal-verdict"),verdict,correct);
    $("reveal-primary").textContent = correct ? nextLabel() : "Try Window again";
    $("reveal-secondary").hidden = false;
    $("reveal-secondary").textContent = correct ? (firstTry(c) ? "Back to artwork" : "Compare with first choice") : "Compare with target";
  }
  showDialog("reveal","reveal-heading");
}
function answer(name) {
  if (state.screen !== "game" || card().resolution || !program().byName.has(name)) return;
  choosePanel(card(),name); persist(state); renderMenu(); renderPrompt();
  tone(card().panel === name); showPanel(name);
}
function comparePanels() {
  const c = card(), p = program();
  const wrong = c.resolution === "found" ? c.choices[0] : c.choices.at(-1);
  if (!wrong || wrong === c.panel) return;
  if (!c.resolution) c.resolution = "shown";
  persist(state); renderMenu(); renderPrompt();
  const columns = [[p.byName.get(wrong),"Your choice",false],[p.byName.get(c.panel),"Target panel",true]];
  $("comparison-prompt").textContent = task().prompt;
  $("compare-panels").innerHTML = columns.map(([panel,label,correct]) =>
    '<section class="compare-card"><p class="verdict '+(correct ? "good" : "miss")+'">'+icon(correct?"check":"note")+safeText(label)+'</p>'+
    '<h3>'+safeText(panel.name)+'</h3><div class="compare-stage"></div>'+
    '<p>'+safeText(panel.use)+'</p><p class="path">'+safeText(panelPath(panel))+'</p></section>').join("");
  $("compare-panels").querySelectorAll(".compare-stage").forEach((stage,i) => stage.append(panelFigure(state.edition,columns[i][0])));
  $("compare-next").textContent = nextLabel(); showDialog("comparison","comparison-heading");
}
function advance() {
  if (state.screen !== "game" || !card().resolution) return;
  round().index++; changeScreen(round().index < round().cards.length ? "game" : "results",true);
}
function reviewList(element, source) {
  const r = round(), p = program(); element.replaceChildren();
  for (const c of r.cards) {
    if (!c.choices.length) continue;
    const row = document.createElement("li"), first = document.createElement("div"), second = document.createElement("div");
    const panel = p.byName.get(c.panel); first.textContent = panel.tasks[c.task].prompt;
    const status = document.createElement("span"); status.className = firstTry(c) ? "hit-text" : "miss-text";
    status.textContent = firstTry(c) ? "First try" : c.resolution === "found" ? "Found on retry" : c.resolution ? "Compared" : "In progress";
    const choice = document.createElement("span"); choice.className="meta-note"; choice.textContent = "First choice · " + c.choices[0];
    second.append(status,choice);
    if (c.resolution) {
      const link = document.createElement("button"); link.className="text-btn review-path"; link.textContent = panelPath(panel);
      link.setAttribute("aria-label","View " + panel.name + " panel"); link.addEventListener("click",() => showPanel(panel.name,source));
      second.append(link);
    }
    row.append(first,second); element.append(row);
  }
}
function openRecap() {
  const r = round(), count = r.cards.filter(c => c.choices.length).length;
  $("recap-summary").textContent = count ? program().name+" · "+firstTryTotal(r)+" first-try points · "+count+" of "+r.cards.length+" attempted" : "Your panel choices will appear here after your first answer.";
  reviewList($("recap-list"),"recap"); showDialog("recap-dialog");
}
function renderResults() {
  const r = round(), points = firstTryTotal(r), missed = r.cards.length - points;
  $("result-edition").textContent = program().name+" 2025"+(r.kind==="practice"?" · Missed-panel practice":"");
  $("score").textContent = points+" / "+r.cards.length;
  $("result-copy").textContent = missed ? missed+" "+(missed===1?"panel is":"panels are")+" ready to practice again." : "You found every panel on your first try.";
  $("practice-misses").hidden = !missed; $("new-round").className = missed ? "secondary" : "primary";
  reviewList($("results-list"),"results");
}
function launchNew(missed) {
  startRound(pool(),program(),state.length,missed);
  changeScreen("game",true);
}
function renderSources() {
  const sources = $("sources");
  if (sources.hasChildNodes()) return;
  for (const [edition,p] of Object.entries(Programs)) {
    const h = document.createElement("h3"); h.textContent = p.name;
    const list = document.createElement("ul");
    for (const panel of p.panels) {
      const item = document.createElement("li"), a = document.createElement("a"); a.textContent=panel.name;
      a.href=panel.sources[0]; a.target="_blank"; a.rel="noopener noreferrer"; item.append(a);
      const photo = panelReferences[edition][panel.name];
      if (photo) {
        const source = document.createElement("a");
        source.href = photo.source; source.target = "_blank"; source.rel = "noopener noreferrer";
        source.textContent = referenceLabel(photo); source.title = photo.versionEvidence;
        source.setAttribute("aria-label", panel.name+" "+referenceLabel(photo)+" source");
        item.append(" · ",source);
      }
      list.append(item);
    }
    sources.append(h,list);
  }
}

for (const b of document.querySelectorAll("[data-edition]")) b.addEventListener("click",() => enterEdition(b.dataset.edition));
for (const b of document.querySelectorAll("[data-view]")) b.addEventListener("click",() => {
  state.view = b.dataset.view; renderArt(); persist(state); announce(state.view === "compare" ? "Comparing before and target artwork." : "Showing "+state.view+" artwork.");
});
for (const b of document.querySelectorAll("[data-close]")) b.addEventListener("click",() => b.closest("dialog").close());
for (const d of document.querySelectorAll("dialog")) {
  d.addEventListener("click",e => {
    if (e.target !== d) return;
    const box = d.getBoundingClientRect();
    if (e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom) d.close();
  });
  d.addEventListener("close",() => {
    if (d.open) return;
    if (d.id === "reveal") $("panel-stage").replaceChildren();
    if (d.id === "comparison") $("compare-panels").replaceChildren();
    if (d.id === "enlarged-panel") $("enlarged-stage").replaceChildren();
    if (state.screen === "game" && document.activeElement === document.body && !document.querySelector("dialog[open]")) {
      const dest = card().choices.length ? $("brief-action") : $("window-button");
      dest.focus({preventScroll:true});
    }
  });
}
$("change-program").addEventListener("click",() => changeScreen("lobby",true));
$("result-switch").addEventListener("click",() => changeScreen("lobby",true));
$("help").addEventListener("click",() => { renderSources(); showDialog("help-dialog"); });
$("settings").addEventListener("click",() => {
  $("round-length").value=state.length; $("sound").checked=state.sound;
  $("request-restart").hidden=state.screen!=="game"; showDialog("settings-dialog");
});
$("round-length").addEventListener("change",e => {
  state.length=e.target.value; persist(state);
  if(state.screen==="lobby") $("lobby-length").textContent=state.length==="all"?"Every panel per round":state.length+" briefs per round";
});
$("sound").addEventListener("change",e => {state.sound=e.target.checked; persist(state); if(state.sound)tone(true);});
$("request-restart").addEventListener("click",() => {
  $("restart-note").textContent="This starts a fresh "+program().name+" round and replaces your current choices for this program.";
  showDialog("restart-dialog");
});
$("restart-confirm").addEventListener("click",() => launchNew());
$("hint").addEventListener("click",() => {card().hinted=!card().hinted;renderPrompt();persist(state);if(card().hinted)announce(targetPanel().cue);});
$("brief-action").addEventListener("click",() => card().resolution ? advance() : revealWindow());
$("reopen-panel").addEventListener("click",() => card().resolution==="shown" ? comparePanels() : showPanel(card().choices.at(-1)));
$("reveal-primary").addEventListener("click",() => {
  if (!revealContext) return;
  if (revealContext.source==="recap") {openRecap();return;}
  if (revealContext.source==="results") {closeDialogs();focusHeading("results-heading");return;}
  if (card().resolution==="found") advance(); else revealWindow();
});
$("reveal-secondary").addEventListener("click",() => {
  if (!firstTry(card())) comparePanels(); else {closeDialogs();$("brief-action").focus({preventScroll:true});}
});
$("compare-next").addEventListener("click",advance);
$("open-recap").addEventListener("click",openRecap);
$("new-round").addEventListener("click",() => launchNew());
$("practice-misses").addEventListener("click",() => {
  const missed = round().cards.filter(c=>!firstTry(c)); if(missed.length)launchNew(missed);
});
changeScreen(state.screen);
