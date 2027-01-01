let on = true;
const colors = {
  White: [1, 1, 1], Blue: [0.2, 0.55, 1], Green: [0.2, 0.85, 0.4],
  Pink: [1, 0.35, 0.65], Red: [1, 0.25, 0.2], Yellow: [1, 0.85, 0.2], Purple: [0.65, 0.4, 1],
};
function num(key, def, mn, mx) {
  const v = Number(pref(key));
  return Math.max(mn, Math.min(mx, isFinite(v) ? v : def));
}
function color() {
  const c = colors[pref("color")] || colors.White;
  return cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 0.45);
}
function showDot(window, x, y) {
  try {
    const size = num("size", 44, 20, 100);
    const dot = cls("UIView").alloc().init();
    dot.setFrame_([x - size / 2, y - size / 2, size, size]);
    dot.setUserInteractionEnabled_(false);
    dot.setBackgroundColor_(color());
    dot.layer().setCornerRadius_(size / 2);
    window.addSubview_(dot);
    const sec = num("duration", 0.5, 0.2, 1.5);
    after(sec, () => { try { dot.removeFromSuperview(); } catch (e) {} });
  } catch (e) {}
}
hook("UIWindow", "sendEvent:", (self, orig, event) => {
  orig(event);
  if (!on) return;
  try {
    const touches = event.allTouches();
    if (!touches) return;
    const list = touches.allObjects();
    const count = Number(list.count());
    for (let i = 0; i < count; i++) {
      try {
        const t = list.objectAtIndex_(i);
        if (Number(t.phase()) !== 0) continue;
        const p = t.locationInWindow();
        if (p) showDot(self, p[0], p[1]);
      } catch (e) {}
    }
  } catch (e) {}
});
onSwitch(s => { on = s; });
