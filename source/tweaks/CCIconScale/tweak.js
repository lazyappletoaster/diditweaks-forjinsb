let on = true;
function val() {
  const v = Number(pref("scale"));
  return (isFinite(v) ? v : 100) / 100;
}
function apply() {
  const s = on ? val() : 1;
  for (const c of ["CCUIContentModuleContainerView"]) {
    for (const v of views(c)) {
      try { v.setTransform_([s, 0, 0, s, 0, 0]); } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
