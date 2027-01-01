let on = true;
const KEY = "DiditDockWave";
function num() {
  const v = Number(pref("height"));
  return Math.max(2, Math.min(18, isFinite(v) ? v : 8));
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
function clear() {
  for (const icon of views("SBIconView")) {
    try { icon.layer().removeAnimationForKey_(KEY); } catch (e) {}
  }
}
function apply() {
  if (!on) { clear(); return; }
  const h = num();
  let idx = 0;
  for (const icon of views("SBIconView")) {
    if (!inDock(icon)) continue;
    try {
      const layer = icon.layer();
      if (layer.animationForKey_(KEY)) { idx++; continue; }
      const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("transform.translation.y");
      if (!anim) return;
      anim.setValues_([0, -h, 0]);
      anim.setKeyTimes_([0, 0.5, 1]);
      anim.setDuration_(1.6);
      anim.setRepeatCount_(1e9);
      anim.setTimeOffset_(idx * 0.12);
      layer.addAnimation_forKey_(anim, KEY);
      idx++;
    } catch (e) {}
  }
}
apply();
onPrefs(() => { clear(); if (on) apply(); });
onSwitch(s => { on = s; apply(); });
every(3, apply);
