let on = true;
const colors = {
  White: [1, 1, 1], Black: [0, 0, 0], Red: [1, 0.23, 0.19], Blue: [0, 0.48, 1],
  Green: [0.2, 0.78, 0.35], Yellow: [1, 0.8, 0], Pink: [1, 0.18, 0.33],
  Cyan: [0.2, 0.8, 1], Orange: [1, 0.58, 0], Purple: [0.69, 0.32, 0.87],
};
const saved = new WeakMap();
function color() {
  const c = colors[pref("color")] || colors.White;
  return cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 1);
}
for (const c of ["UIStatusBarTimeItemView", "SBStatusBarTimeItemView"]) {
  hook(c, "setTextColor:", (self, orig, value) => {
    if (on) {
      const now = color();
      try { if (!saved.has(self)) saved.set(self, value); } catch (e) {}
      return orig(now);
    }
    return orig(value);
  });
}
function apply() {
  const now = on ? color() : null;
  for (const c of ["UIStatusBarTimeItemView", "SBStatusBarTimeItemView"]) {
    for (const v of views(c)) {
      try {
        if (now) {
          if (!saved.has(v)) saved.set(v, v.textColor());
          v.setTextColor_(now);
        } else if (saved.has(v)) {
          v.setTextColor_(saved.get(v));
        }
      } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, apply);
