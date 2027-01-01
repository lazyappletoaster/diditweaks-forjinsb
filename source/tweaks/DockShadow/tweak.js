let on = true;
function num() {
  const v = Number(pref("opacity"));
  return Math.max(5, Math.min(80, isFinite(v) ? v : 35)) / 100;
}
function apply() {
  for (const c of ["SBDockView", "SBFloatingDockView", "SBDockIconListView"]) {
    for (const v of views(c)) {
      try {
        const l = v.layer();
        l.setShadowOpacity_(on ? num() : 0);
        l.setShadowRadius_(14);
        l.setShadowOffset_([0, 6]);
        l.setMasksToBounds_(false);
        if (on) l.setShadowColor_(cls("UIColor").blackColor().CGColor());
      } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, apply);
