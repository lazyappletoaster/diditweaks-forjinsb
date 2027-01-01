let on = true;
function rows() {
  const v = Number(pref("rows"));
  return Math.max(3, Math.min(8, isFinite(v) ? v : 6));
}
function cols() {
  const v = Number(pref("cols"));
  return Math.max(3, Math.min(8, isFinite(v) ? v : 4));
}
for (const c of ["SBIconListView", "SBRootIconListView", "SBFolderIconListView"]) {
  hook(c, "iconRowsForCurrentOrientation", (self, orig) => (on ? rows() : orig()));
  hook(c, "iconColumnsForCurrentOrientation", (self, orig) => (on ? cols() : orig()));
  hook(c, "maxIconCount", (self, orig) => (on ? rows() * cols() : orig()));
}
onSwitch(s => { on = s; });
