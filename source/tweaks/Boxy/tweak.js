let on = true;
function pct(key, def) {
  const v = Number(pref(key));
  return Math.max(50, Math.min(150, isFinite(v) ? v : def)) / 100;
}
hook("SBIconListView", "iconSpacing", (self, orig) => {
  const base = Number(orig());
  return isFinite(base) ? base * (on ? pct("spacing", 100) : 1) : base;
});
hook("SBIconListView", "verticalIconSpacing", (self, orig) => {
  const base = Number(orig());
  return isFinite(base) ? base * (on ? pct("vspacing", 100) : 1) : base;
});
onSwitch(s => { on = s; });
