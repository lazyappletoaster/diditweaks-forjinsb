let on = true;
let host = null;
let box = null;
const TAG = 3432453;
const colors = {
  White: [1, 1, 1], Blue: [0.3, 0.65, 1], Pink: [1, 0.45, 0.75],
  Green: [0.3, 0.9, 0.5], Purple: [0.65, 0.4, 1], Orange: [1, 0.6, 0.2],
};
function num() {
  const v = Number(pref("strength"));
  return Math.max(3, Math.min(30, isFinite(v) ? v : 12)) / 100;
}
function largestWindow() {
  let best = null, area = 0;
  for (const w of views("UIWindow")) {
    try {
      if (w.isHidden()) continue;
      const b = w.bounds();
      const a = b[2] * b[3];
      if (a > area) { area = a; best = w; }
    } catch (e) {}
  }
  return best;
}
function clear() {
  if (box) { try { box.removeFromSuperview(); } catch (e) {} }
  box = null;
  host = null;
}
function build() {
  clear();
  if (!on) return;
  host = largestWindow();
  if (!host) return;
  let b;
  try { b = host.bounds(); } catch (e) { host = null; return; }
  const c = colors[pref("color")] || colors.Blue;
  const a = num();
  try {
    box = cls("UIView").alloc().init();
    box.setTag_(TAG);
    box.setFrame_([0, 0, b[2], b[3]]);
    box.setUserInteractionEnabled_(false);
    box.setBackgroundColor_(cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], a));
    host.addSubview_(box);
    const anim = cls("CABasicAnimation").animationWithKeyPath_("opacity");
    if (anim) {
      anim.setFromValue_(0.2);
      anim.setToValue_(1);
      anim.setDuration_(2.5);
      anim.setAutoreverses_(true);
      anim.setRepeatCount_(1e9);
      anim.setTimingFunction_(cls("CAMediaTimingFunction").functionWithName_("easeInEaseOut"));
      box.layer().addAnimation_forKey_(anim, "DiditScreenGlow");
    }
  } catch (e) { box = null; host = null; }
}
function ensure() {
  if (!on) return;
  if (!box || !box.superview()) { build(); return; }
  try {
    const b = host && host.bounds ? host.bounds() : null;
    const c = box.bounds();
    if (!b || Math.abs(b[2] - c[2]) > 1 || Math.abs(b[3] - c[3]) > 1) build();
  } catch (e) { build(); }
}
onPrefs(() => { if (on) build(); });
onSwitch(s => { on = s; if (on) build(); else clear(); });
build();
every(2, ensure);
