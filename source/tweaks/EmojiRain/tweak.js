let on = true;
let host = null;
let box = null;
let items = [];
const TAG = 3432440;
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
  for (const it of items) {
    try { it.layer().removeAllAnimations(); } catch (e) {}
  }
  items = [];
  if (box) { try { box.removeFromSuperview(); } catch (e) {} }
  box = null;
  host = null;
}
function emojis() {
  const s = String(pref("text") || "😀 🎉 ⭐ 💖 🌈");
  const parts = s.split(/\s+/).filter(Boolean);
  return parts.length ? parts : ["😀"];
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
  const list = emojis();
  const n = Math.round(num("count", 22, 4, 70));
  const speed = num("speed", 1, 0.3, 3);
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
  for (let i = 0; i < n; i++) {
    try {
      const size = 14 + Math.random() * 18;
      const label = cls("UILabel").alloc().init();
      label.setBackgroundColor_(cls("UIColor").clearColor());
      label.setUserInteractionEnabled_(false);
      label.setTextAlignment_(1);
      label.setText_(list[Math.floor(Math.random() * list.length)]);
      label.setFont_(cls("UIFont").systemFontOfSize_(size));
      const x = Math.random() * Math.max(1, W - size);
      const startY = -size;
      label.setFrame_([x, startY, size, size + 8]);
      box.addSubview_(label);
      const dist = H + size * 2;
      const dir = 1;
      const vy = (30 + Math.random() * 30);
      const duration = (dist) / (vy * speed);
      const amp = 8 + Math.random() * 16;
      const phase = Math.random() * Math.PI * 2;
      const drift = (Math.random() - 0.5) * 80;
      const base = Math.sin(phase);
      const vals = [], times = [];
      const steps = 10;
      for (let k = 0; k <= steps; k++) {
        const t = k / steps;
        const dx = drift * t + amp * (Math.sin(phase + t * Math.PI * 2) - base);
        vals.push(NSValue.valueWithCGPoint_([dx, dir * dist * t]));
        times.push(t);
      }
      const anim = CAK.animationWithKeyPath_("transform.translation");
      anim.setValues_(vals);
      anim.setKeyTimes_(times);
      anim.setDuration_(duration);
      anim.setCalculationMode_("linear");
      anim.setRepeatCount_(1e9);
      anim.setTimeOffset_(Math.random() * duration);
      label.layer().addAnimation_forKey_(anim, "DiditFall");
      if (true) {
        const spin = cls("CABasicAnimation").animationWithKeyPath_("transform.rotation.z");
        if (spin) {
          spin.setFromValue_(0);
          spin.setToValue_((Math.random() > 0.5 ? 1 : -1) * Math.PI * 2);
          spin.setDuration_(3 + Math.random() * 4);
          spin.setRepeatCount_(1e9);
          label.layer().addAnimation_forKey_(spin, "DiditFallSpin");
        }
      }
      items.push(label);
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
function refresh() {
  if (!on) { clear(); return; }
  build();
}
onPrefs(refresh);
onSwitch(s => { on = s; if (on) build(); else clear(); });
build();
every(2, ensure);
