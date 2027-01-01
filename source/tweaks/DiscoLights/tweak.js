let on = true;
let host = null;
let box = null;
const TAG = 3432452;
const palette = [[1, 0.3, 0.35], [1, 0.7, 0.2], [1, 0.95, 0.3], [0.3, 0.9, 0.5], [0.3, 0.65, 1], [0.7, 0.4, 1]];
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
  const W = Math.max(1, b[2]);
  const H = Math.max(1, b[3]);
  const n = Math.round(num("count", 8, 4, 16));
  try {
    box = cls("UIView").alloc().init();
    box.setTag_(TAG);
    box.setFrame_([0, 0, W, H]);
    box.setUserInteractionEnabled_(false);
    box.setBackgroundColor_(cls("UIColor").clearColor());
    host.addSubview_(box);
  } catch (e) { box = null; host = null; return; }
  for (let i = 0; i < n; i++) {
    try {
      const size = 80 + Math.random() * 90;
      const onEdge = i % 2 === 0;
      const x = onEdge ? (Math.random() * W - size / 2) : (Math.random() < 0.5 ? -size * 0.3 : W - size * 0.7);
      const y = onEdge ? (Math.random() < 0.5 ? -size * 0.3 : H - size * 0.7) : (Math.random() * H - size / 2);
      const c = palette[Math.floor(Math.random() * palette.length)];
      const light = cls("UIView").alloc().init();
      light.setFrame_([x, y, size, size]);
      light.setUserInteractionEnabled_(false);
      light.setBackgroundColor_(cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 0.35));
      light.layer().setCornerRadius_(size / 2);
      box.addSubview_(light);
      const dur = 1.2 + Math.random() * 1.8;
      const pulse = cls("CABasicAnimation").animationWithKeyPath_("opacity");
      if (pulse) {
        pulse.setFromValue_(0.15);
        pulse.setToValue_(0.65);
        pulse.setDuration_(dur);
        pulse.setAutoreverses_(true);
        pulse.setRepeatCount_(1e9);
        pulse.setTimeOffset_(Math.random() * dur);
        light.layer().addAnimation_forKey_(pulse, "DiditDiscoPulse");
      }
      const scale = cls("CABasicAnimation").animationWithKeyPath_("transform.scale");
      if (scale) {
        scale.setFromValue_(0.8);
        scale.setToValue_(1.25);
        scale.setDuration_(dur);
        scale.setAutoreverses_(true);
        scale.setRepeatCount_(1e9);
        scale.setTimeOffset_(Math.random() * dur);
        light.layer().addAnimation_forKey_(scale, "DiditDiscoScale");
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
every(3, ensure);
