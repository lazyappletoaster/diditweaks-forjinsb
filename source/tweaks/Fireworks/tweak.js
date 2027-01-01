let on = true;
let host = null;
let box = null;
const TAG = 3432447;
const styles = {
  Rainbow: [[1, 0.3, 0.35], [1, 0.65, 0.2], [1, 0.95, 0.3], [0.3, 0.85, 0.45], [0.3, 0.65, 1], [0.75, 0.4, 1]],
  Warm: [[1, 0.3, 0.2], [1, 0.55, 0.1], [1, 0.85, 0.3], [1, 0.45, 0.5]],
  Cool: [[0.2, 0.65, 1], [0.3, 0.9, 0.95], [0.6, 0.5, 1], [0.4, 0.9, 0.55]],
};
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
  const bursts = Math.round(num("bursts", 5, 2, 8));
  const palette = styles[pref("color")] || styles.Rainbow;
  for (let i = 0; i < bursts; i++) {
    const cx = 40 + Math.random() * Math.max(1, W - 80);
    const cy = 60 + Math.random() * Math.max(1, H * 0.55);
    const duration = 3.2 + Math.random() * 2.2;
    const offset = Math.random() * duration;
    const dots = 10;
    for (let k = 0; k < dots; k++) {
      try {
        const size = 4 + Math.random() * 3;
        const dot = cls("UIView").alloc().init();
        dot.setFrame_([cx, cy, size, size]);
        dot.setUserInteractionEnabled_(false);
        const c = palette[Math.floor(Math.random() * palette.length)];
        dot.setBackgroundColor_(cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 1));
        dot.layer().setCornerRadius_(size / 2);
        box.addSubview_(dot);
        const ang = (Math.PI * 2 * k) / dots + Math.random() * 0.4;
        const dist = 28 + Math.random() * 42;
        const dx = Math.cos(ang) * dist;
        const dy = Math.sin(ang) * dist + 12;
        const move = CAK.animationWithKeyPath_("transform.translation");
        move.setValues_([NSValue.valueWithCGPoint_([0, 0]), NSValue.valueWithCGPoint_([0, 0]), NSValue.valueWithCGPoint_([dx, dy]), NSValue.valueWithCGPoint_([dx, dy])]);
        move.setKeyTimes_([0, 0.1, 0.3, 1]);
        move.setDuration_(duration);
        move.setRepeatCount_(1e9);
        move.setTimeOffset_(offset);
        dot.layer().addAnimation_forKey_(move, "DiditFireworkMove");
        const fade = CAK.animationWithKeyPath_("opacity");
        fade.setValues_([0, 0, 1, 1, 0, 0]);
        fade.setKeyTimes_([0, 0.1, 0.14, 0.3, 0.34, 1]);
        fade.setDuration_(duration);
        fade.setRepeatCount_(1e9);
        fade.setTimeOffset_(offset);
        dot.layer().addAnimation_forKey_(fade, "DiditFireworkFade");
      } catch (e) {}
    }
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
