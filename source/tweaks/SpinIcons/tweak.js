let on = true;
let lastSpin = 0;
function num(key, def, mn, mx, step) {
  const v = Number(pref(key));
  let n = Math.max(mn, Math.min(mx, isFinite(v) ? v : def));
  if (step) n = Math.round(n / step) * step;
  return n;
}
function spin() {
  if (!on) return;
  const now = Date.now();
  if (now - lastSpin < 1000) return;
  lastSpin = now;
  const icons = views("SBIconView");
  if (!icons.length) return;
  const turns = Math.round(num("turns", 1, 1, 5));
  const duration = num("duration", 1.2, 0.5, 3, 0.5);
  let timing = null;
  try { timing = cls("CAMediaTimingFunction").functionWithName_("easeInEaseOut"); } catch (e) {}
  for (const icon of icons) {
    try {
      const anim = cls("CABasicAnimation").animationWithKeyPath_("transform.rotation.z");
      if (!anim) return;
      anim.setFromValue_(0);
      anim.setToValue_(turns * Math.PI * 2);
      anim.setDuration_(duration);
      if (timing) anim.setTimingFunction_(timing);
      icon.layer().addAnimation_forKey_(anim, "DiditSpin");
    } catch (e) {}
  }
}
hook("UIApplication", "motionEnded:withEvent:", (self, orig, subtype, event) => {
  orig(subtype, event);
  if (on && Number(subtype) === 1) {
    try { spin(); } catch (e) { log("SpinIcons: " + e); }
  }
});
onSwitch(s => { on = s; });
