let on = true;
const colors = {
  White: [1, 1, 1], Yellow: [1, 0.85, 0.2], Pink: [1, 0.4, 0.7], Blue: [0.3, 0.6, 1],
  Green: [0.25, 0.9, 0.45], Red: [1, 0.25, 0.2], Cyan: [0.25, 0.85, 0.95],
  Purple: [0.7, 0.45, 1], Orange: [1, 0.6, 0.15],
};
const saved = new WeakMap();
function color() {
  const c = colors[pref("color")] || colors.White;
  return cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 1);
}
function walk(root, depth) {
  if (depth > 4) return;
  for (const sub of root.subviews()) {
    const n = String(sub.class());
    if (n.indexOf("Label") >= 0) {
      try {
        if (on) {
          if (!saved.has(sub)) saved.set(sub, sub.textColor());
          sub.setTextColor_(color());
        } else if (saved.has(sub)) {
          sub.setTextColor_(saved.get(sub));
        }
      } catch (e) {}
      continue;
    }
    walk(sub, depth + 1);
  }
}
function apply() {
  for (const c of ["SBFLockScreenDateView", "SBLockScreenDateView", "SBLockScreenClockView"]) {
    for (const root of views(c)) walk(root, 0);
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, apply);
