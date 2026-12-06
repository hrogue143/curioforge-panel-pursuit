// Named tabs shown together in the desktop workspaces used for the references.
// Other panels use their individual tab, as when a panel is docked on its own.
const previewTabGroups = {
  ai: [
    ["Properties", "Layers", "Libraries"], ["Transform", "Align", "Pathfinder"],
    ["Swatches", "Brushes", "Symbols"], ["Appearance", "Graphic Styles"],
    ["Color", "Color Guide"], ["Stroke", "Gradient", "Transparency"],
    ["Character", "Paragraph", "OpenType"]
  ],
  ps: [
    ["Layers", "Channels", "Paths"], ["Color", "Swatches", "Gradients", "Patterns"],
    ["Properties", "Adjustments", "Libraries"], ["Navigator", "Histogram"],
    ["Brush Settings", "Brushes"], ["Character", "Paragraph"]
  ],
  id: [["Pages", "Layers", "Links"], ["Paragraph Styles", "Character Styles"]]
};
const standardPanelWidth = {ai:290, ps:282, id:288};
const panelWidths = {
  ai: {"Align":280, "Character":266, "Image Trace":312, "Paragraph":270, "Pathfinder":260, "Properties":286},
  ps: {"Actions":300, "Adjustments":298, "Brush Settings":342, "Character":260, "Clone Source":268, "Paragraph":260, "Timeline":420},
  id: {"Properties":292, "Preflight":320, "Paragraph":250, "Table":255, "Glyphs":300, "Character":244,
    "Character Styles":250, "Paragraph Styles":250, "Object Styles":250, "Cell Styles":250, "Table Styles":250}
};
function desktopPanel(edition, panel) {
  const group = previewTabGroups[edition].find(tabs => tabs.includes(panel.name)) || [panel.name];
  const tabs = group.map(name => '<span class="native-tab'+(name===panel.name?' is-active':'')+'">'+safeText(name)+'</span>').join('');
  const description = Programs[edition].name + ' ' + panel.name + ' panel in the Marsh Studies practice file. ' + panel.cue;
  return '<div class="adobe-panel native-'+edition+'" role="img" aria-label="'+safeText(description)+'"><div aria-hidden="true" inert>'+
    '<div class="dock-rail"><svg viewBox="0 0 12 9" fill="none"><path d="m2.2 2 2.9 2.5L2.2 7m3.7-5 2.9 2.5L5.9 7"/></svg></div>'+
    '<div class="adobe-tabs"><div class="native-tab-list">'+tabs+'</div><svg class="native-panel-menu" viewBox="0 0 14 14"><path d="M2 4h10M2 7h10M2 10h10"/></svg></div>'+
    '<div class="panel-interior">'+panel.body+'</div></div></div>';
}
function nativeScreenshot(ref, panelName) {
  return '<img class="native-screen" src="'+ref.image+'" width="'+ref.width+'" height="'+ref.height+'" alt="'+
    safeText(panelName+'. '+ref.context)+'">';
}
function referenceLabel(ref) {
  return ref.label || '2025 screenshot';
}
function isProductionReference(ref) {
  return ref && ['2025 screenshot','2025 reference photo'].includes(referenceLabel(ref));
}
function previewCue(figure) {
  const {edition, name, mode} = figure.dataset;
  const ref = panelReferences[edition][name];
  return (mode === 'screen' && ref?.cue) || Programs[edition].byName.get(name).cue;
}
function previewLink(url, label, description) {
  return '<a href="'+safeText(url)+'" target="_blank" rel="noopener noreferrer" aria-label="'+safeText(description)+'">'+label+'</a>';
}
function drawPanelPreview(figure, mode) {
  const {edition, name} = figure.dataset;
  const panel = Programs[edition].byName.get(name);
  const ref = panelReferences[edition][name];
  const screenshot = mode === 'screen' && Boolean(ref);
  figure.dataset.mode = screenshot ? 'screen' : 'practice';
  for (const button of figure.querySelectorAll('[data-preview-mode]')) {
    button.setAttribute('aria-pressed', String(button.dataset.previewMode === figure.dataset.mode));
  }
  const width = panelWidths[edition][name] || standardPanelWidth[edition];
  figure.style.setProperty('--native-width', width+'px');
  if (ref) figure.style.setProperty('--screen-width', Math.min(ref.width, name === 'Timeline' ? 430 : 350)+'px');
  const board = figure.querySelector('.panel-board');
  board.innerHTML = screenshot ? nativeScreenshot(ref, name) : desktopPanel(edition,panel);
  board.scrollTop = 0;
  board.scrollLeft = 0;
  const caption = figure.querySelector('.preview-credit');
  caption.innerHTML = screenshot
    ? '<span>'+safeText(ref.context)+'</span> '+previewLink(ref.source, 'Image source', name+' screenshot source')
    : '<span>Practice-file reconstruction</span> '+previewLink(panel.sources[0], 'Adobe guide', 'Adobe guide to the '+name+' panel');
  if (figure.parentElement?.id === 'panel-stage') $('reveal-cue').textContent = previewCue(figure);
}
function panelFigure(edition, panel) {
  const ref = panelReferences[edition][panel.name];
  const dock = panelDockIcons[edition][panel.name];
  const figure = document.createElement('figure');
  figure.className = 'panel-example';
  figure.dataset.edition = edition;
  figure.dataset.name = panel.name;
  let modes = '';
  if (ref) {
    const screen = '<button type="button" data-preview-mode="screen">'+safeText(referenceLabel(ref))+'</button>';
    const practice = '<button type="button" data-preview-mode="practice">Practice file</button>';
    modes = '<div class="preview-modes" role="group" aria-label="'+safeText(panel.name)+' panel view">'+
      (isProductionReference(ref) ? screen + practice : practice + screen)+'</div>';
  }
  const dockSample = dock ? '<span class="dock-key"><img src="'+dock.image+'" width="21" height="21" alt="">'+
    previewLink(dock.source,'Dock icon',panel.name+' dock icon source')+'</span>' : '';
  figure.innerHTML = modes+'<div class="panel-board"></div><figcaption><div class="preview-tools">'+dockSample+
    '<button type="button" class="enlarge-panel" data-enlarge aria-haspopup="dialog" aria-label="Enlarge '+safeText(panel.name)+' panel">'+
    '<svg aria-hidden="true" viewBox="0 0 16 16"><path d="M9.5 2H14v4.5M14 2 8.8 7.2M6.5 14H2V9.5M2 14l5.2-5.2"/></svg>Enlarge</button></div><div class="preview-credit"></div></figcaption>';
  drawPanelPreview(figure, isProductionReference(ref) ? 'screen' : 'practice');
  return figure;
}
function openLargePanel(figure) {
  const {edition, name, mode} = figure.dataset;
  const panel = Programs[edition].byName.get(name), ref = panelReferences[edition][name];
  const width = panelWidths[edition][name] || standardPanelWidth[edition];
  const stage = $('enlarged-stage');
  stage.replaceChildren();
  const inner = document.createElement('div');
  inner.className = 'large-panel-inner';
  inner.style.setProperty('--native-width', width+'px');
  if (mode === 'screen') inner.style.setProperty('--screen-width', Math.min(ref.width, name === 'Timeline' ? 430 : 350)+'px');
  inner.innerHTML = mode === 'screen' ? nativeScreenshot(ref,name) : desktopPanel(edition,panel);
  stage.append(inner);
  $('enlarged-heading').textContent = name + ' · ' + (mode === 'screen' ? referenceLabel(ref) : 'Practice file');
  $('enlarged-panel').showModal();
  stage.scrollTop = stage.scrollLeft = 0;
}
document.addEventListener('click', event => {
  const button = event.target.closest('button[data-preview-mode],button[data-enlarge]');
  const figure = button?.closest('.panel-example');
  if (!figure) return;
  if (button.hasAttribute('data-enlarge')) openLargePanel(figure);
  else drawPanelPreview(figure,button.dataset.previewMode);
});
