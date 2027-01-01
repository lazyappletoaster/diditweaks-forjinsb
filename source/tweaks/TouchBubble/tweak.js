let on = true;
function num() {
  const v = Number(pref("size"));
  return Math.max(20, Math.min(90, isFinite(v) ? v : 44));
}
function spawn(win, x, y) {
  try {
    const s = num();
    const bubble = cls("UIView").alloc().init();
    bubble.setFrame_([x - s / 2, y - s / 2, s, s]);
    bubble.setUserInteractionEnabled_(false);
    bubble.setBackgroundColor_(cls("UIColor").colorWithRed_green_blue_alpha_(0.7, 0.85, 1, 0.35));
    const layer = bubble.layer();
    layer.setCornerRadius_(s / 2);
    layer.setBorderWidth_(2);
    layer.setBorderColor_(cls("UIColor").colorWithRed_green_blue_alpha_(1, 1, 1, 0.75).CGColor());
    win.addSubview_(bubble);
    const NSValue = cls("NSValue");
    const CAK = cls("CAKeyframeAnimation");
    if (NSValue && CAK) {
      const move = CAK.animationWithKeyPath_("transform.translation");
      move.setValues_([NSValue.valueWithCGPoint_([0, 0]), NSValue.valueWithCGPoint_([0, -50])]);
      move.setKeyTimes_([0, 1]);
      move.setDuration_(0.8);
      layer.addAnimation_forKey_(move, "DiditBubbleMove");
      const scale = CAK.animationWithKeyPath_("transform.scale");
      scale.setValues_([0.4, 1.15, 1]);
      scale.setKeyTimes_([0, 0.6, 1]);
      scale.setDuration_(0.8);
      layer.addAnimation_forKey_(scale, "DiditBubbleScale");
    }
    const fade = cls("CABasicAnimation").animationWithKeyPath_("opacity");
    if (fade) {
      fade.setFromValue_(0.9);
      fade.setToValue_(0);
      fade.setDuration_(0.8);
      layer.addAnimation_forKey_(fade, "DiditBubbleFade");
    }
    after(0.9, () => { try { bubble.layer().removeAllAnimations(); bubble.removeFromSuperview(); } catch (e) {} });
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
