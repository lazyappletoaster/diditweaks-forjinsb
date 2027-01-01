let on = true;
const colors = {
  Blue: [0.2, 0.55, 1], Purple: [0.65, 0.4, 1], Green: [0.2, 0.85, 0.4],
  Pink: [1, 0.35, 0.65], Orange: [1, 0.6, 0.15], White: [1, 1, 1], Cyan: [0.25, 0.85, 0.95],
};
function color() {
  const c = colors[pref("color")] || colors.Blue;
  return cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 1);
}
function tintTree(view, c, depth) {
  if (depth > 3) return;
  for (const sub of view.subviews()) {
    try { sub.setTintColor_(c); } catch (e) {}
    tintTree(sub, c, depth + 1);
  }
}
function apply() {
  const c = on ? color() : null;
  for (const name of ["CCUIControlCenterContainerView", "CCUIControlCenterView", "CCUIModuleCollectionView"]) {
    for (const root of views(name)) {
      try { root.setTintColor_(c); } catch (e) {}
      tintTree(root, c, 0);
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
