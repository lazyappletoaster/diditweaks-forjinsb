let on = true;
let last = 0;
const colors = {
  White: [1, 1, 1], Blue: [0.35, 0.7, 1], Pink: [1, 0.45, 0.75],
  Yellow: [1, 0.9, 0.3], Green: [0.35, 0.9, 0.5],
};
function num() {
  const v = Number(pref("size"));
  return Math.max(4, Math.min(20, isFinite(v) ? v : 9));
}
function drop(win, x, y) {
  try {
    const s = num();
    const c = colors[pref("color")] || colors.White;
    const dot = cls("UIView").alloc().init();
    dot.setFrame_([x - s / 2, y - s / 2, s, s]);
    dot.setUserInteractionEnabled_(false);
    dot.setBackgroundColor_(cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 0.8));
    dot.layer().setCornerRadius_(s / 2);
    win.addSubview_(dot);
    const fade = cls("CABasicAnimation").animationWithKeyPath_("opacity");
    if (fade) {
      fade.setFromValue_(0.8);
      fade.setToValue_(0);
      fade.setDuration_(0.5);
      dot.layer().addAnimation_forKey_(fade, "DiditTrailFade");
    }
    const scale = cls("CABasicAnimation").animationWithKeyPath_("transform.scale");
    if (scale) {
      scale.setFromValue_(1);
      scale.setToValue_(0.3);
      scale.setDuration_(0.5);
      dot.layer().addAnimation_forKey_(scale, "DiditTrailScale");
    }
    after(0.55, () => { try { dot.layer().removeAllAnimations(); dot.removeFromSuperview(); } catch (e) {} });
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
        const phase = Number(t.phase());
        if (phase !== 0 && phase !== 1) continue;
        const p = t.locationInWindow();
        if (!p) continue;
        const now = Date.now();
        if (now - last < 30) continue;
        last = now;
        drop(self, p[0], p[1]);
      } catch (e) {}
    }
  } catch (e) {}
});
onPrefs(() => {});
onSwitch(s => { on = s; });
