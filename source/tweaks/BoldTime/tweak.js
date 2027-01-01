let on = true;
function num() {
  const v = Number(pref("size"));
  return Math.max(10, Math.min(20, isFinite(v) ? v : 15));
}
function apply() {
  for (const c of ["UIStatusBarTimeItemView", "SBStatusBarTimeItemView"]) {
    for (const v of views(c)) {
      try { v.setFont_(cls("UIFont").boldSystemFontOfSize_(num())); } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
