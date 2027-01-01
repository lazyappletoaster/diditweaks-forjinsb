let on = true;
let host = null;
let box = null;
const TAG = 3432454;
const CHARS = "01ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄ10";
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
  const cols = Math.round(num("columns", 8, 4, 16));
  const speed = num("speed", 1, 0.4, 2.5);
  const NSValue = cls("NSValue");
  const CAK = cls("CAKeyframeAnimation");
  if (!NSValue || !CAK) return;
  try {
    box = cls("UIView").alloc().init();
    box.setTag_(TAG);
    box.setFrame_([0, 0, W, H]);
    box.setUserInteractionEnabled_(false);
    box.setBackgroundColor_(cls("UIColor").clearColor());
    host.addSubview_(box);
  } catch (e) { box = null; host = null; return; }
  for (let i = 0; i < cols; i++) {
    try {
      let text = "";
      const lines = 10 + Math.floor(Math.random() * 6);
      for (let k = 0; k < lines; k++) {
        text += CHARS.charAt(Math.floor(Math.random() * CHARS.length));
        if (k < lines - 1) text += "\n";
      }
      const label = cls("UILabel").alloc().init();
      label.setBackgroundColor_(cls("UIColor").clearColor());
      label.setUserInteractionEnabled_(false);
      label.setTextAlignment_(1);
      label.setTextColor_(cls("UIColor").colorWithRed_green_blue_alpha_(0.2, 1, 0.4, 0.75));
      label.setNumberOfLines_(0);
      try { label.setFont_(cls("UIFont").monospacedSystemFontOfSize_weight_(14, 0.5)); } catch (e) { label.setFont_(cls("UIFont").systemFontOfSize_(14)); }
      label.setText_(text);
      const h = lines * 18 + 20;
      const x = Math.random() * Math.max(1, W - 24);
      label.setFrame_([x, -h, 24, h]);
      box.addSubview_(label);
      const dist = H + h;
      const duration = (H / 90 + 3) / speed * (0.8 + Math.random() * 0.6);
      const anim = CAK.animationWithKeyPath_("transform.translation");
      anim.setValues_([NSValue.valueWithCGPoint_([0, 0]), NSValue.valueWithCGPoint_([0, dist])]);
      anim.setKeyTimes_([0, 1]);
      anim.setDuration_(duration);
      anim.setCalculationMode_("linear");
      anim.setRepeatCount_(1e9);
      anim.setTimeOffset_(Math.random() * duration);
      label.layer().addAnimation_forKey_(anim, "DiditMatrix");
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
