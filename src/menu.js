// The fixed layers stay aligned with the menu bar while escaping the artwork's clipping region.
const WindowMenu = (() => {
  const parent = document.getElementById("root-menu");
  const child = document.getElementById("sub-menu");
  let anchor = null;
  let groupRow = null;
  let edition = null;
  let onChoose = null;
  let hoverTimer = 0;
  let replacement = false;
  let lastQuery = "", lastTyped = 0;
  const margin = 5;
  const items = menu => [...menu.querySelectorAll('button[role="menuitem"]:enabled')];
  const visible = () => Boolean(anchor && !parent.hidden);
  const viewportWidth = () => document.documentElement.clientWidth || innerWidth;
  const stopHover = () => clearTimeout(hoverTimer);
  const limit = (value, min, max) => Math.max(min, Math.min(value, max));

  function aim(row) {
    if (!row) return;
    row.focus({preventScroll:true});
    const menu = row.parentElement;
    const bounds = menu.getBoundingClientRect(), cell = row.getBoundingClientRect();
    if (cell.top < bounds.top + 4) menu.scrollTop += cell.top - bounds.top - 5;
    if (cell.bottom > bounds.bottom - 4) menu.scrollTop += cell.bottom - bounds.bottom + 5;
  }
  function row(label, {shortcut="", group=false, disabled=false, back=false} = {}) {
    const button = document.createElement("button");
    button.type = "button"; button.className = "menu-row"; button.tabIndex = -1;
    button.setAttribute("role","menuitem"); button.disabled = disabled;
    const gutter = document.createElement("span"), name = document.createElement("span"), accelerator = document.createElement("span");
    gutter.setAttribute("aria-hidden","true"); accelerator.setAttribute("aria-hidden","true");
    accelerator.className = "accel"; accelerator.textContent = shortcut; name.textContent = label;
    if (group) {
      button.dataset.group = label; button.setAttribute("aria-haspopup","menu");
      button.setAttribute("aria-controls","sub-menu"); button.setAttribute("aria-expanded","false");
      accelerator.innerHTML = icon("chevron");
    } else if (back) {
      button.classList.add("menu-back"); button.dataset.back="1"; gutter.innerHTML=icon("chevron");
      button.setAttribute("aria-label","Back to Window menu");
    } else if (!disabled) button.dataset.panel = label;
    button.append(gutter,name,accelerator);
    return button;
  }
  function separator() {
    const line = document.createElement("div"); line.className = "menu-separator"; line.setAttribute("role","separator");
    return line;
  }
  function rootEntries(program) {
    parent.replaceChildren();
    const context = program === Programs.ai ? [["New Window",""],["Arrange","▸"],["Workspace","▸"]] : [["Arrange","▸"],["Workspace","▸"]];
    for (const [label, shortcut] of context) parent.append(row(label,{disabled:true, shortcut}));
    parent.append(separator());
    const groups = new Set();
    for (const panel of program.panels) {
      if (panel.group) {
        if (!groups.has(panel.group)) {
          groups.add(panel.group); parent.append(row(panel.group,{group:true}));
        }
      } else parent.append(row(panel.name,{shortcut:panel.shortcut}));
    }
  }
  function positionRoot() {
    if (!visible()) return;
    const box = anchor.getBoundingClientRect();
    if (box.bottom < 0 || box.top > innerHeight) { close(false); return; }
    parent.style.visibility = "visible";
    parent.style.width = Math.min(235, viewportWidth() - margin*2) + "px";
    const width = parent.offsetWidth;
    const below = innerHeight - box.bottom - margin;
    const above = box.top - margin;
    const up = below < 165 && above > below;
    parent.style.maxHeight = Math.max(70, Math.min(450, up ? above - 1 : below - 1)) + "px";
    parent.style.left = limit(box.left, margin, viewportWidth() - width - margin) + "px";
    parent.style.top = limit(up ? box.top - parent.offsetHeight : box.bottom, margin, innerHeight - parent.offsetHeight - margin) + "px";
    if (groupRow) positionChild();
  }
  function positionChild() {
    if (!groupRow || child.hidden) return;
    const rootBox = parent.getBoundingClientRect(), group = groupRow.getBoundingClientRect();
    if (group.bottom < rootBox.top || group.top > rootBox.bottom) { closeChild(false); return; }
    const childWidth = Math.min(205,viewportWidth() - margin*2);
    const rightSpace = viewportWidth() - rootBox.right - margin, leftSpace = rootBox.left - margin;
    replacement = Math.max(leftSpace,rightSpace) < childWidth - 4;
    const back = child.querySelector("[data-back]"); back.hidden = !replacement;
    const separatorAfterBack = back.nextElementSibling; separatorAfterBack.hidden = !replacement;
    parent.style.visibility = replacement ? "hidden" : "visible";
    child.style.width = (replacement ? rootBox.width : childWidth) + "px";
    child.style.maxHeight = Math.min(440, innerHeight - margin*2) + "px";
    const top = replacement ? rootBox.top : group.top - 4;
    const left = replacement ? rootBox.left : rightSpace >= childWidth - 4 ? rootBox.right - 2 : rootBox.left - childWidth + 2;
    child.style.top = limit(top, margin, innerHeight - child.offsetHeight - margin) + "px";
    child.style.left = limit(left, margin, viewportWidth() - child.offsetWidth - margin) + "px";
  }
  function openGroup(button, focus) {
    stopHover();
    if (groupRow !== button) {
      closeChild(false); groupRow = button; groupRow.classList.add("open-group");
      groupRow.setAttribute("aria-expanded","true");
      const name = button.dataset.group;
      child.setAttribute("aria-label", "Window, " + name);
      child.replaceChildren(row("Window",{back:true}), separator());
      for (const panel of edition.panels.filter(p => p.group === name)) child.append(row(panel.name,{shortcut:panel.shortcut}));
      child.scrollTop = 0;
    }
    child.hidden = false;
    positionChild();
    if (focus) aim(child.querySelector("[data-panel]"));
  }
  function closeChild(focus) {
    stopHover();
    if (groupRow) {
      groupRow.classList.remove("open-group"); groupRow.setAttribute("aria-expanded","false");
      const previous = groupRow; groupRow = null;
      child.hidden = true; parent.style.visibility = "visible"; replacement = false;
      if (focus) aim(previous);
    } else child.hidden = true;
  }
  function close(focus = false) {
    stopHover();
    const previous = anchor;
    closeChild(false); parent.hidden = true; parent.style.visibility = "";
    if (previous) previous.setAttribute("aria-expanded","false");
    anchor = null; lastQuery = "";
    if (focus && previous?.isConnected) previous.focus({preventScroll:true});
  }
  function open(button, program, choose, end = false) {
    close(false); anchor = button; edition = program; onChoose = choose;
    anchor.setAttribute("aria-expanded","true"); rootEntries(program);
    parent.hidden = false; parent.scrollTop = 0; positionRoot();
    const list = items(parent); aim(end ? list.at(-1) : list[0]);
  }
  function activate(button) {
    if (button.dataset.back) { closeChild(true); return; }
    if (button.dataset.group) { openGroup(button,true); return; }
    if (button.dataset.panel) {
      const choice = button.dataset.panel, action = onChoose;
      close(true); action(choice);
    }
  }
  for (const menu of [parent,child]) {
    menu.addEventListener("click",event => {
      const button = event.target.closest('button:enabled'); if (button) activate(button);
    });
    menu.addEventListener("pointerover",event => {
      if (event.pointerType !== "mouse") return;
      const button = event.target.closest(".menu-row");
      if (!button || button.contains(event.relatedTarget)) return;
      stopHover();
      if (menu === child) return;
      if (button.dataset.group) {
        // A flyout that replaces its parent must wait for a click. Opening it on hover
        // would move the intended click target out from under the pointer.
        const bounds = parent.getBoundingClientRect();
        const sideRoom = Math.max(bounds.left - margin, viewportWidth() - bounds.right - margin);
        if (sideRoom >= 201) hoverTimer = setTimeout(() => {if (visible()) openGroup(button,false);},140);
      }
      else if (groupRow) hoverTimer = setTimeout(() => closeChild(false),200);
    });
    menu.addEventListener("keydown",event => {
      const active = event.target.closest("button");
      if (!active || event.altKey || event.ctrlKey || event.metaKey) return;
      const list = items(menu).filter(b => !b.hidden), index = list.indexOf(active);
      const key = event.key;
      if (key === "Escape") { menu === child ? closeChild(true) : close(true); }
      else if (key === "ArrowLeft" && menu === child) closeChild(true);
      else if (key === "ArrowRight" && active.dataset.group) openGroup(active,true);
      else if (key === "ArrowDown" || /^s$/i.test(key)) aim(list[(index+1)%list.length]);
      else if (key === "ArrowUp" || /^w$/i.test(key)) aim(list[(index-1+list.length)%list.length]);
      else if (key === "Home") aim(list[0]);
      else if (key === "End") aim(list.at(-1));
      else if (key === "Enter" || key === " ") { if (!event.repeat) activate(active); }
      else if (key === "Tab") { close(true); return; }
      else if (key.length === 1 && /[a-z]/i.test(key)) {
        const now = Date.now(), letter = key.toLowerCase();
        lastQuery = now - lastTyped < 650 ? lastQuery + letter : letter; lastTyped = now;
        const match = list.find(b => (b.dataset.panel || b.dataset.group || "").toLowerCase().startsWith(lastQuery));
        if (match) aim(match);
      } else return;
      event.preventDefault();event.stopPropagation();
    });
  }
  parent.addEventListener("scroll", () => { if (groupRow) positionChild(); },{passive:true});
  document.addEventListener("pointerdown",e => {
    if (visible() && !parent.contains(e.target) && !child.contains(e.target) && !anchor.contains(e.target)) close();
  });
  window.addEventListener("resize",positionRoot);
  window.addEventListener("scroll",positionRoot,{passive:true});
  function bind(button,program,choose) {
    button.addEventListener("click", () => visible() ? close(true) : open(button,program,choose));
    button.addEventListener("keydown",e => {
      if (["ArrowDown","ArrowUp"].includes(e.key)) {
        e.preventDefault(); open(button,program,choose,e.key === "ArrowUp");
      }
    });
  }
  return {bind, open, close};
})();
