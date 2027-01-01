let on = true;
function num() {
  const v = Number(pref("size"));
  return Math.max(10, Math.min(40, isFinite(v) ? v : 18));
}
function spawn(win, x, y) {
  const base = num();
  const NSValue = cls("NSValue");
  const CAK = cls("CAKeyframeAnimation");
  if (!NSValue || !CAK) return;
  for (let i = 0; i < 5; i++) {
    try {
      const size = base * (0.6 + Math.random() * 0.8);
      const label = cls("UILabel").alloc().init();
      label.setBackgroundColor_(cls("UIColor").clearColor());
      label.setUserInteractionEnabled_(false);
      label.setTextAlignment_(1);
      label.setText_(i % 2 ? "✦" : "✨");
      label.setFont_(cls("UIFont").systemFontOfSize_(size));
      label.setTextColor_(cls("UIColor").colorWithRed_green_blue_alpha_(1, 0.95, 0.7, 1));
      const ox = (Math.random() - 0.5) * base * 3;
      const oy = (Math.random() - 0.5) * base * 3;
      label.setFrame_([x + ox - size / 2, y + oy - size / 2, size + 6, size + 8]);
      win.addSubview_(label);
      const scale = CAK.animationWithKeyPath_("transform.scale");
      scale.setValues_([0.2, 1.15, 0.7]);
      scale.setKeyTimes_([0, 0.45, 1]);
      scale.setDuration_(0.6);
      label.layer().addAnimation_forKey_(scale, "DiditSparkleScale");
      const fade = cls("CABasicAnimation").animationWithKeyPath_("opacity");
      if (fade) {
        fade.setFromValue_(1);
        fade.setToValue_(0);
        fade.setDuration_(0.6);
        label.layer().addAnimation_forKey_(fade, "DiditSparkleFade");
      }
      after(0.65, () => { try { label.layer().removeAllAnimations(); label.removeFromSuperview(); } catch (e) {} });
    } catch (e) {}
  }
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
onSwitch(s => { on = s; });
