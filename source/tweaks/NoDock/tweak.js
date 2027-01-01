let on = true;
function alpha() {
  if (!on) return 1;
  const v = Number(pref("opacity"));
  return Math.min(100, Math.max(0, isFinite(v) ? v : 0)) / 100;
}
function apply() {
  const a = alpha();
  for (const c of ["SBDockView", "SBFloatingDockView"]) {
    for (const v of views(c)) {
      try {
        v.setAlpha_(a);
        v.setUserInteractionEnabled_(a > 0.05);
      } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
