let on = true;
function scale() {
  if (!on) return 1;
  const v = Number(pref("scale"));
  return Math.max(50, Math.min(150, isFinite(v) ? v : 100)) / 100;
}
function apply() {
  const s = scale();
  for (const v of views("SBIconBadgeView")) {
    try { v.setTransform_([s, 0, 0, s, 0, 0]); } catch (e) {}
  }
}
hook("SBIconBadgeView", "setText:", (self, orig, text) => {
  orig(text);
  after(0.02, apply);
});
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
