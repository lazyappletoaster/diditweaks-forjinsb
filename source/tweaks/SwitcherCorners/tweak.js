let on = true;
const orig = new WeakMap();
function num() {
  const v = Number(pref("radius"));
  return Math.max(0, Math.min(40, isFinite(v) ? v : 16));
}
function apply() {
  for (const v of views("SBAppSwitcherPageView")) {
    try {
      const l = v.layer();
      if (!orig.has(v)) {
        let c = 0;
        try { c = Number(l.cornerRadius()); } catch (e) {}
        orig.set(v, c);
      }
      const r = on ? num() : (orig.get(v) || 0);
      l.setCornerRadius_(r);
      l.setMasksToBounds_(r > 0);
    } catch (e) {}
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(1.5, apply);
