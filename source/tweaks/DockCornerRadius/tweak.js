let on = true;
function val() {
  const v = Number(pref("radius"));
  return Math.min(40, Math.max(0, isFinite(v) ? v : 28));
}
function apply() {
  const r = on ? val() : 0;
  for (const c of ["SBDockView", "SBFloatingDockPlatterView"]) {
    for (const v of views(c)) {
      try { v.layer().setCornerRadius_(r); v.setClipsToBounds_(r > 0); } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
