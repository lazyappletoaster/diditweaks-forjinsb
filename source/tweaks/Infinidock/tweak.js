let on = true;
function count() {
  const v = Number(pref("count"));
  return Math.max(5, Math.min(12, isFinite(v) ? v : 8));
}
for (const c of ["SBDockIconListView", "SBFloatingDockView", "SBDockView"]) {
  for (const s of ["maxIconCount", "maximumIconCount", "maxNumberOfIcons"]) {
    hook(c, s, (self, orig) => (on ? count() : orig()));
  }
  for (const s of ["isPagingEnabled", "pagingEnabled"]) {
    hook(c, s, (self, orig) => (on && pref("paging") ? 1 : orig()));
  }
}
onSwitch(s => { on = s; });
