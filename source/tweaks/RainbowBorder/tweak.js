let on = true;
let host = null;
let box = null;
const TAG = 3432450;
const rainbow = [[1, 0.2, 0.25], [1, 0.6, 0.1], [1, 0.9, 0.2], [0.2, 0.8, 0.4], [0.2, 0.6, 1], [0.5, 0.3, 1]];
function num() {
  const v = Number(pref("thickness"));
  return Math.max(2, Math.min(12, isFinite(v) ? v : 4));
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
function edge(x, y, w, h, vals, idx) {
  try {
    const v = cls("UIView").alloc().init();
    v.setFrame_([x, y, w, h]);
    v.setUserInteractionEnabled_(false);
    v.setBackgroundColor_(cls("UIColor").clearColor());
    box.addSubview_(v);
    const anim = cls("CAKeyframeAnimation").animationWithKeyPath_("backgroundColor");
    if (anim) {
      anim.setValues_(vals);
      anim.setDuration_(5);
      anim.setRepeatCount_(1e9);
      anim.setTimeOffset_(-idx * 0.4);
      v.layer().addAnimation_forKey_(anim, "DiditRainbowEdge");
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
  const vals = [];
  for (const c of rainbow) vals.push(cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], 0.85));
  try {
    box = cls("UIView").alloc().init();
    box.setTag_(TAG);
    box.setFrame_([0, 0, W, H]);
    box.setUserInteractionEnabled_(false);
    box.setBackgroundColor_(cls("UIColor").clearColor());
    host.addSubview_(box);
  } catch (e) { box = null; host = null; return; }
  edge(0, 0, W, t, vals, 0);
  edge(0, H - t, W, t, vals, 1);
  edge(0, 0, t, H, vals, 2);
  edge(W - t, 0, t, H, vals, 3);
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
