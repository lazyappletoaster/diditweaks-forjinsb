let on = true;
const KEY = "DiditBreath";
function num() {
  const v = Number(pref("amount"));
  return Math.max(2, Math.min(15, isFinite(v) ? v : 6)) / 100;
}
function isTimeLabel(sub) {
  try {
    const t = String(sub.text() || "");
    return /^\s*\d{1,2}\s*[:.]\s*\d{2}/.test(t);
  } catch (e) { return false; }
}
function collect(root, depth, out) {
  if (depth > 4) return;
  for (const sub of root.subviews()) {
    const n = String(sub.class());
    if (n.indexOf("Label") >= 0) {
      if (isTimeLabel(sub)) out.push(sub);
      continue;
    }
    collect(sub, depth + 1, out);
  }
}
function pulse(v) {
  try {
    const layer = v.layer();
    if (layer.animationForKey_(KEY)) return;
    const anim = cls("CABasicAnimation").animationWithKeyPath_("transform.scale");
    if (!anim) return;
    anim.setFromValue_(1);
    anim.setToValue_(1 + num());
    anim.setDuration_(2.5);
    anim.setAutoreverses_(true);
    anim.setRepeatCount_(1e9);
    anim.setTimingFunction_(cls("CAMediaTimingFunction").functionWithName_("easeInEaseOut"));
    layer.addAnimation_forKey_(anim, KEY);
  } catch (e) {}
}
function apply() {
  const targets = [];
  for (const c of ["SBFLockScreenClockView", "SBLockScreenClockView"]) {
    for (const v of views(c)) targets.push(v);
  }
  for (const c of ["SBFLockScreenDateView", "SBLockScreenDateView"]) {
    for (const v of views(c)) collect(v, 0, targets);
  }
  for (const v of targets) {
    if (on) pulse(v);
    else { try { v.layer().removeAnimationForKey_(KEY); } catch (e) {} }
  }
}
apply();
onPrefs(() => { if (on) apply(); });
onSwitch(s => { on = s; apply(); });
every(2, apply);
