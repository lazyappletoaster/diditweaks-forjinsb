let on = true;
const last = new WeakMap();
function num() {
  const v = Number(pref("strength"));
  return Math.max(5, Math.min(40, isFinite(v) ? v : 20)) / 100;
}
function inDock(view) {
  let p = view;
  for (let i = 0; i < 8 && p; i++) {
    try {
      if (/Dock/i.test(String(p.class()))) return true;
      p = p.superview();
    } catch (e) { return false; }
  }
  return false;
}
function bounce(icon) {
  if (!on || !inDock(icon)) return;
  const now = Date.now();
  if (last.has(icon) && now - last.get(icon) < 120) return;
  last.set(icon, now);
  const s = num();
  const dip = 1 - s;
  const up = 1 + s;
  try {
    const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("transform.scale");
    if (!anim) return;
    anim.setValues_([1, dip, up, 1]);
    anim.setKeyTimes_([0, 0.35, 0.7, 1]);
    anim.setDuration_(0.22);
    icon.layer().addAnimation_forKey_(anim, "DiditDockBounce");
  } catch (e) {}
}
hook("SBIconView", "setHighlighted:", (self, orig, highlighted) => {
  orig(highlighted);
  if (highlighted) bounce(self);
});
hook("SBIconView", "touchesEnded:withEvent:", (self, orig, touches, event) => {
  orig(touches, event);
  bounce(self);
});
onSwitch(s => { on = s; });
