let on = true;
const last = new WeakMap();
function num(key, def, mn, mx) {
  const v = Number(pref(key));
  return Math.max(mn, Math.min(mx, isFinite(v) ? v : def));
}
function spin(icon) {
  if (!on) return;
  const now = Date.now();
  if (last.has(icon) && now - last.get(icon) < 300) return;
  last.set(icon, now);
  const turns = Math.round(num("turns", 1, 1, 3));
  const duration = num("duration", 0.8, 0.3, 2);
  try {
    const anim = cls("CABasicAnimation").animationWithKeyPath_("transform.rotation.z");
    if (!anim) return;
    anim.setFromValue_(0);
    anim.setToValue_(turns * Math.PI * 2);
    anim.setDuration_(duration);
    anim.setTimingFunction_(cls("CAMediaTimingFunction").functionWithName_("easeInEaseOut"));
    icon.layer().addAnimation_forKey_(anim, "DiditTapSpin");
  } catch (e) {}
}
hook("SBIconView", "handleTapGesture:", (self, orig, gesture) => {
  orig(gesture);
  spin(self);
});
hook("SBIconView", "_handleTapGesture:", (self, orig, gesture) => {
  orig(gesture);
  spin(self);
});
onSwitch(s => { on = s; });
