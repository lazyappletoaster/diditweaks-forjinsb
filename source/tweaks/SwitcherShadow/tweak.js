let on = true;
function num() {
  const v = Number(pref("opacity"));
  return Math.max(5, Math.min(80, isFinite(v) ? v : 35)) / 100;
}
function apply() {
  for (const v of views("SBAppSwitcherPageView")) {
    try {
      const l = v.layer();
      l.setShadowOpacity_(on ? num() : 0);
      l.setShadowRadius_(12);
      l.setShadowOffset_([0, 4]);
      l.setMasksToBounds_(false);
      if (on) l.setShadowColor_(cls("UIColor").blackColor().CGColor());
    } catch (e) {}
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(1.5, apply);
