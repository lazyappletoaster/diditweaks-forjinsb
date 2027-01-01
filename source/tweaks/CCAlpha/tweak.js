let on = true;
function val() {
  const v = Number(pref("opacity"));
  return Math.min(100, Math.max(0, isFinite(v) ? v : 100)) / 100;
}
function apply() {
  const a = on ? val() : 1;
  for (const c of ["CCUIContentModuleContainerView", "CCUIModuleCollectionView"]) {
    for (const v of views(c)) {
      try { v.setAlpha_(a); } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
