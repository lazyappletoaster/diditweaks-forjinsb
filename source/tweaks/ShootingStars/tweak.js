let on = true;
let host = null;
let box = null;
const TAG = 3432455;
function num() {
  const v = Number(pref("count"));
  return Math.max(2, Math.min(12, isFinite(v) ? v : 6));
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
  const n = Math.round(num());
  for (let i = 0; i < n; i++) {
    try {
      const star = cls("UIView").alloc().init();
      const x = Math.random() * W * 0.7;
      const y = Math.random() * H * 0.45;
      star.setFrame_([x, y, 3, 26]);
      star.setUserInteractionEnabled_(false);
      star.setBackgroundColor_(cls("UIColor").colorWithRed_green_blue_alpha_(1, 1, 1, 0.9));
      star.layer().setCornerRadius_(1.5);
      try { star.setTransform_([0.7, 0.7, -0.7, 0.7, 0, 0]); } catch (e) {}
      box.addSubview_(star);
      const dx = 170 + Math.random() * 140;
      const dy = dx * 0.6;
      const duration = 2.8 + Math.random() * 2.5;
      const offset = Math.random() * duration;
      const move = CAK.animationWithKeyPath_("transform.translation");
      move.setValues_([NSValue.valueWithCGPoint_([0, 0]), NSValue.valueWithCGPoint_([0, 0]), NSValue.valueWithCGPoint_([dx, dy]), NSValue.valueWithCGPoint_([dx, dy])]);
      move.setKeyTimes_([0, 0.55, 0.78, 1]);
      move.setDuration_(duration);
      move.setRepeatCount_(1e9);
      move.setTimeOffset_(offset);
      star.layer().addAnimation_forKey_(move, "DiditStarMove");
      const fade = CAK.animationWithKeyPath_("opacity");
      fade.setValues_([0, 0, 1, 1, 0, 0]);
      fade.setKeyTimes_([0, 0.55, 0.6, 0.72, 0.78, 1]);
      fade.setDuration_(duration);
      fade.setRepeatCount_(1e9);
      fade.setTimeOffset_(offset);
      star.layer().addAnimation_forKey_(fade, "DiditStarFade");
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
