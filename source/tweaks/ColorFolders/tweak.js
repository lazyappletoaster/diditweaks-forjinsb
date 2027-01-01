let on = true;
const TAG = 3432408;
const colors = {
  Blue: [0.2, 0.55, 1], Purple: [0.65, 0.4, 1], Green: [0.2, 0.85, 0.4],
  Pink: [1, 0.35, 0.65], Orange: [1, 0.6, 0.15], Cyan: [0.25, 0.85, 0.95], White: [1, 1, 1],
};
function color() {
  const c = colors[pref("color")] || colors.Purple;
  const v = Number(pref("opacity"));
  const a = Math.max(0.1, Math.min(1, isFinite(v) ? v / 100 : 0.4));
  return cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], a);
}
function removeFrom(name) {
  for (const v of views(name)) {
    try {
      const o = v.viewWithTag_(TAG);
      if (o) o.removeFromSuperview();
    } catch (e) {}
  }
}
function apply() {
  if (!on) {
    removeFrom("SBFolderBackgroundView");
    removeFrom("SBFolderView");
    return;
  }
  let folders = views("SBFolderBackgroundView");
  if (folders.length) removeFrom("SBFolderView");
  else { folders = views("SBFolderView"); removeFrom("SBFolderBackgroundView"); }
  for (const folder of folders) {
    try {
      let o = folder.viewWithTag_(TAG);
      if (!o) {
        o = cls("UIView").alloc().init();
        o.setTag_(TAG);
        o.setUserInteractionEnabled_(false);
        o.setAutoresizingMask_(18);
        try { o.layer().setCornerRadius_(30); } catch (e) {}
        folder.insertSubview_atIndex_(o, 0);
      }
      const b = folder.bounds();
      o.setFrame_([0, 0, b[2], b[3]]);
      o.setBackgroundColor_(color());
    } catch (e) {}
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
