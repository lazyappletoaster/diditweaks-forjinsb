let on = true;
let label = null;
let host = null;
const TAG = 3432405;
function root() {
  if (pref("area") !== "Home Screen") {
    const bars = views("UIStatusBar");
    if (bars.length) return bars[0];
  }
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
function remove() {
  if (label) {
    try { label.layer().removeAllAnimations(); } catch (e) {}
    try { label.removeFromSuperview(); } catch (e) {}
  }
  label = null;
  host = null;
}
function place(hostView) {
  remove();
  if (!on) return;
  let b;
  try { b = hostView.bounds(); } catch (e) { return; }
  const W = Math.max(1, b[2]);
  const text = String(pref("text") || "🐱🌈");
  const v = Number(pref("speed"));
  const speed = Math.max(20, Math.min(200, isFinite(v) ? v : 60));
  try {
    const lbl = cls("UILabel").alloc().init();
    lbl.setTag_(TAG);
    lbl.setBackgroundColor_(cls("UIColor").clearColor());
    lbl.setUserInteractionEnabled_(false);
    lbl.setFont_(cls("UIFont").boldSystemFontOfSize_(15));
    lbl.setTextAlignment_(1);
    lbl.setTextColor_(cls("UIColor").colorWithRed_green_blue_alpha_(1, 1, 1, 0.95));
    lbl.setText_(text);
    const w = 140;
    lbl.setFrame_([-w, 2, w, 20]);
    hostView.addSubview_(lbl);
    label = lbl;
    host = hostView;
    const NSValue = cls("NSValue");
    const CAK = cls("CAKeyframeAnimation");
    if (NSValue && CAK) {
      const dist = W + w + 20;
      const dur = Math.max(1, dist / speed);
      const anim = CAK.animationWithKeyPath_("transform.translation");
      anim.setValues_([NSValue.valueWithCGPoint_([0, 0]), NSValue.valueWithCGPoint_([dist, 0])]);
      anim.setKeyTimes_([0, 1]);
      anim.setDuration_(dur);
      anim.setCalculationMode_("linear");
      anim.setRepeatCount_(1e9);
      lbl.layer().addAnimation_forKey_(anim, "DiditNyan");
    }
  } catch (e) { remove(); }
}
function tick() {
  if (!on) return;
  const h = root();
  if (!h) return;
  let present = null;
  try { present = h.viewWithTag_(TAG); } catch (e) {}
  if (present && label) return;
  if (label) remove();
  place(h);
}
function refresh() {
  if (!on) { remove(); return; }
  remove();
  tick();
}
onPrefs(refresh);
onSwitch(s => { on = s; if (!on) remove(); });
tick();
every(1, tick);
