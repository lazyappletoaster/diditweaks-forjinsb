let on = true;
let label = null;
let x = -100;
let last = 0;
let lastText = "";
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
    try { label.removeFromSuperview(); } catch (e) {}
    label = null;
  }
}
function tick() {
  if (!on) return;
  const host = root();
  if (!host) return;
  let b;
  try { b = host.bounds(); } catch (e) { return; }
  const width = Math.max(1, b[2]);
  if (!label) {
    try {
      label = cls("UILabel").alloc().init();
      label.setTag_(TAG);
      label.setBackgroundColor_(cls("UIColor").clearColor());
      label.setUserInteractionEnabled_(false);
      label.setFont_(cls("UIFont").boldSystemFontOfSize_(15));
      label.setTextAlignment_(1);
      host.addSubview_(label);
      x = -100;
      last = Date.now();
    } catch (e) { label = null; return; }
  }
  const text = String(pref("text") || "🐱🌈");
  if (text !== lastText) {
    try { label.setText_(text); } catch (e) {}
    lastText = text;
  }
  let color = cls("UIColor").whiteColor();
  try { color = cls("UIColor").colorWithRed_green_blue_alpha_(1, 1, 1, 0.95); } catch (e) {}
  try { label.setTextColor_(color); } catch (e) {}
  const now = Date.now();
  const dt = last ? Math.min(0.2, (now - last) / 1000) : 0;
  last = now;
  const v = Number(pref("speed"));
  const speed = Math.max(20, Math.min(200, isFinite(v) ? v : 60));
  x += speed * dt;
  if (x > width + 20) x = -110;
  try { label.setFrame_([x, 2, 100, 20]); } catch (e) {}
}
function refresh() {
  if (!on) remove();
}
onPrefs(refresh);
onSwitch(s => { on = s; if (!s) remove(); });
every(0.05, tick);
