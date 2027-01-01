let on = true;
const colors = {
  White: [1, 1, 1], Black: [0, 0, 0], Red: [1, 0.23, 0.19],
  Blue: [0, 0.48, 1], Green: [0.2, 0.78, 0.35], Yellow: [1, 0.8, 0],
  Pink: [1, 0.18, 0.33], Cyan: [0.2, 0.8, 1], Orange: [1, 0.58, 0], Purple: [0.69, 0.32, 0.87],
};
function color() {
  const c = colors[pref("color")] || colors.White;
  return cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 1);
}
function tintTree(view, c, depth) {
  if (depth > 2) return;
  for (const sub of view.subviews()) {
    try {
      const n = String(sub.class());
      if (n.indexOf("Label") >= 0) sub.setTextColor_(c);
      sub.setTintColor_(c);
    } catch (e) {}
    tintTree(sub, c, depth + 1);
  }
}
function apply() {
  const c = on ? color() : null;
  for (const bar of views("UIStatusBar")) {
    try { bar.setTintColor_(c); } catch (e) {}
    if (c) {
      try { if (bar.respondsToSelector_("_setForegroundColor:")) bar.call("_setForegroundColor:", c); } catch (e) {}
      tintTree(bar, c, 0);
    }
  }
  if (!c) return;
  for (const cn of ["UIStatusBarItemView", "UIStatusBarTimeItemView", "UIStatusBarBatteryView", "UIStatusBarSignalStrengthItemView", "UIStatusBarCarrierView"]) {
    for (const v of views(cn)) {
      try { v.setTintColor_(c); } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(3, () => { if (on) apply(); });
