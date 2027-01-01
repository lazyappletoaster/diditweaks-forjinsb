let on = true;
const TAG = 3432407;
const colors = {
  Blue: [0.2, 0.55, 1], Green: [0.2, 0.85, 0.4], Pink: [1, 0.35, 0.65],
  Purple: [0.65, 0.4, 1], Orange: [1, 0.6, 0.15], Cyan: [0.25, 0.85, 0.95],
  Red: [1, 0.25, 0.2], White: [1, 1, 1],
};
function color() {
  const c = colors[pref("color")] || colors.Blue;
  const v = Number(pref("opacity"));
  const a = Math.max(0.1, Math.min(1, isFinite(v) ? v / 100 : 0.45));
  return cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], a);
}
function removeFrom(name) {
  for (const d of views(name)) {
    try {
      const o = d.viewWithTag_(TAG);
      if (o) o.removeFromSuperview();
    } catch (e) {}
  }
}
function apply() {
  if (!on) {
    removeFrom("SBFloatingDockPlatterView");
    removeFrom("SBDockView");
    return;
  }
  let docks = views("SBFloatingDockPlatterView");
  if (docks.length) removeFrom("SBDockView");
  else { docks = views("SBDockView"); removeFrom("SBFloatingDockPlatterView"); }
  for (const dock of docks) {
    try {
      let o = dock.viewWithTag_(TAG);
      if (!o) {
        o = cls("UIView").alloc().init();
        o.setTag_(TAG);
        o.setUserInteractionEnabled_(false);
        o.setAutoresizingMask_(18);
        try { o.layer().setCornerRadius_(28); } catch (e) {}
        dock.insertSubview_atIndex_(o, 0);
      }
      const b = dock.bounds();
      o.setFrame_([0, 0, b[2], b[3]]);
      o.setBackgroundColor_(color());
    } catch (e) {}
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
