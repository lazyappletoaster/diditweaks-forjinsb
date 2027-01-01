let on = true;
let host = null;
let box = null;
const TAG = 3432446;
function num(key, def, mn, mx) {
  const v = Number(pref(key));
  return Math.max(mn, Math.min(mx, isFinite(v) ? v : def));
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
  if (box) { try { box.layer().removeAllAnimations(); box.removeFromSuperview(); } catch (e) {} }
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
  const W = Math.max(1, b[2]);
  const H = Math.max(1, b[3]);
  const symbol = String(pref("text") || "✦");
  const count = Math.round(num("count", 24, 6, 60));
  const speed = num("speed", 1, 0.3, 2.5);
  try {
    box = cls("UIView").alloc().init();
    box.setTag_(TAG);
    box.setFrame_([0, 0, W, H]);
    box.setUserInteractionEnabled_(false);
    box.setBackgroundColor_(cls("UIColor").clearColor());
    host.addSubview_(box);
  } catch (e) { box = null; host = null; return; }
  for (let i = 0; i < count; i++) {
    try {
      const size = 8 + Math.random() * 12;
      const label = cls("UILabel").alloc().init();
      label.setBackgroundColor_(cls("UIColor").clearColor());
      label.setUserInteractionEnabled_(false);
      label.setTextAlignment_(1);
      label.setText_(symbol);
      label.setFont_(cls("UIFont").systemFontOfSize_(size));
      label.setTextColor_(cls("UIColor").colorWithRed_green_blue_alpha_(1, 0.96, 0.8, 0.95));
      label.setFrame_([Math.random() * Math.max(1, W - size), Math.random() * Math.max(1, H - size), size + 4, size + 4]);
      box.addSubview_(label);
      const anim = cls("CABasicAnimation").animationWithKeyPath_("opacity");
      if (anim) {
        anim.setFromValue_(0.15);
        anim.setToValue_(1);
        anim.setDuration_((0.8 + Math.random() * 1.8) / speed);
        anim.setAutoreverses_(true);
        anim.setRepeatCount_(1e9);
        anim.setTimeOffset_(Math.random() * 2);
        label.layer().addAnimation_forKey_(anim, "DiditTwinkle");
      }
    } catch (e) {}
  }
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
