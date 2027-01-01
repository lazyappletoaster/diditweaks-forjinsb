let on = true;
const colors = {
  White: [1, 1, 1], Blue: [0.3, 0.65, 1], Pink: [1, 0.45, 0.75],
  Green: [0.3, 0.9, 0.5], Yellow: [1, 0.9, 0.3],
};
function size() {
  const v = Number(pref("size"));
  return Math.max(30, Math.min(140, isFinite(v) ? v : 70));
}
function spawn(win, x, y) {
  try {
    const s = size();
    const c = colors[pref("color")] || colors.White;
    const ring = cls("UIView").alloc().init();
    ring.setFrame_([x - s / 2, y - s / 2, s, s]);
    ring.setUserInteractionEnabled_(false);
    ring.setBackgroundColor_(cls("UIColor").clearColor());
    const layer = ring.layer();
    layer.setCornerRadius_(s / 2);
    layer.setBorderWidth_(3);
    layer.setBorderColor_(cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 0.9).CGColor());
    win.addSubview_(ring);
    const scale = cls("CAKeyframeAnimation").animationWithKeyPath_("transform.scale");
    if (scale) {
      scale.setValues_([0.15, 1]);
      scale.setKeyTimes_([0, 1]);
      scale.setDuration_(0.55);
      scale.setTimingFunction_(cls("CAMediaTimingFunction").functionWithName_("easeOut"));
      layer.addAnimation_forKey_(scale, "DiditRippleScale");
    }
    const fade = cls("CABasicAnimation").animationWithKeyPath_("opacity");
    if (fade) {
      fade.setFromValue_(0.9);
      fade.setToValue_(0);
      fade.setDuration_(0.55);
      layer.addAnimation_forKey_(fade, "DiditRippleFade");
    }
    after(0.65, () => { try { ring.layer().removeAllAnimations(); ring.removeFromSuperview(); } catch (e) {} });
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
        if (p) spawn(self, p[0], p[1]);
      } catch (e) {}
    }
  } catch (e) {}
});
onPrefs(() => {});
onSwitch(s => { on = s; });
