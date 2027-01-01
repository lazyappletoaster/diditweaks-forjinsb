let on = true;
function scale() {
  if (!on) return 1;
  const v = Number(pref("scale"));
  return Math.max(100, Math.min(130, isFinite(v) ? v : 110)) / 100;
}
function apply() {
  const s = scale();
  for (const v of views("SBIconView")) {
    try { v.setTransform_([s, 0, 0, s, 0, 0]); } catch (e) {}
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
