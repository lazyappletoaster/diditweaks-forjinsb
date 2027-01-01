let on = true;
let host = null;
let box = null;
const TAG = 3432451;
const colors = {
  Blue: [0.25, 0.6, 1], Pink: [1, 0.3, 0.7], Green: [0.25, 0.95, 0.5],
  Purple: [0.65, 0.35, 1], Orange: [1, 0.55, 0.15], Cyan: [0.25, 0.9, 0.95],
};
function num() {
  const v = Number(pref("thickness"));
  return Math.max(2, Math.min(16, isFinite(v) ? v : 6));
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
function edge(x, y, w, h, c) {
  try {
    const v = cls("UIView").alloc().init();
    v.setFrame_([x, y, w, h]);
    v.setUserInteractionEnabled_(false);
    v.setBackgroundColor_(cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 1));
    box.addSubview_(v);
    const anim = cls("CABasicAnimation").animationWithKeyPath_("opacity");
    if (anim) {
      anim.setFromValue_(0.25);
      anim.setToValue_(0.95);
      anim.setDuration_(1.5);
      anim.setAutoreverses_(true);
      anim.setRepeatCount_(1e9);
      anim.setTimingFunction_(cls("CAMediaTimingFunction").functionWithName_("easeInEaseOut"));
      v.layer().addAnimation_forKey_(anim, "DiditNeonPulse");
    }
  } catch (e) {}
}
function build() {
  clear();
  if (!on) return;
  host = largestWindow();
  if (!host) return;
  let b;
  try { b = host.bounds(); } catch (e) { host = null; return; }
  const W = Math.max(1, b[2]);
  const H = Math.max(1, b[3]);
  const t = num();
  const c = colors[pref("color")] || colors.Blue;
  try {
    box = cls("UIView").alloc().init();
    box.setTag_(TAG);
    box.setFrame_([0, 0, W, H]);
    box.setUserInteractionEnabled_(false);
    box.setBackgroundColor_(cls("UIColor").clearColor());
    host.addSubview_(box);
  } catch (e) { box = null; host = null; return; }
  edge(0, 0, W, t, c);
  edge(0, H - t, W, t, c);
  edge(0, 0, t, H, c);
  edge(W - t, 0, t, H, c);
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
