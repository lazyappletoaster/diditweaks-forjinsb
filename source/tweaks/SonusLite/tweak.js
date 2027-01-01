let on = true;
let token = 0;
const TAG = 3432404;
const stock = ["SBVolumeHUDView", "MPVolumeHUDView", "SBVolumeHUDViewControllerView"];
function mainWindow() {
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
function hidePill() {
  for (const w of views("UIWindow")) {
    try {
      const v = w.viewWithTag_(TAG);
      if (v) v.setHidden_(true);
    } catch (e) {}
  }
}
function show() {
  if (!on) return;
  const w = mainWindow();
  if (!w) return;
  let widthRaw = Number(pref("width"));
  const width = Math.max(80, Math.min(200, isFinite(widthRaw) ? widthRaw : 130));
  let b;
  try { b = w.bounds(); } catch (e) { return; }
  let vol = "?";
  try {
    const session = cls("AVAudioSession").sharedInstance();
    const v = Number(session.outputVolume());
    if (isFinite(v)) vol = Math.round(v * 100) + "%";
  } catch (e) {}
  const text = "🔊 " + (pref("showPercent") === false ? "" : vol);
  let pill = null;
  try { pill = w.viewWithTag_(TAG); } catch (e) {}
  if (!pill) {
    try {
      pill = cls("UIView").alloc().init();
      pill.setTag_(TAG);
      pill.setUserInteractionEnabled_(false);
      pill.setBackgroundColor_(cls("UIColor").colorWithRed_green_blue_alpha_(0.1, 0.1, 0.1, 0.85));
      pill.layer().setCornerRadius_(18);
      const label = cls("UILabel").alloc().init();
      label.setTag_(TAG + 1);
      label.setBackgroundColor_(cls("UIColor").clearColor());
      label.setTextColor_(cls("UIColor").whiteColor());
      label.setTextAlignment_(1);
      label.setFont_(cls("UIFont").boldSystemFontOfSize_(14));
      pill.addSubview_(label);
      w.addSubview_(pill);
    } catch (e) { pill = null; }
  }
  if (pill) {
    try {
      pill.setFrame_([(b[2] - width) / 2, b[3] * 0.68, width, 36]);
      pill.setHidden_(false);
      const label = pill.viewWithTag_(TAG + 1);
      if (label) {
        label.setFrame_([0, 10, width, 18]);
        label.setText_(text);
      }
    } catch (e) {}
  }
  const my = ++token;
  after(1.2, () => { if (my === token) hidePill(); });
}
for (const c of ["SBVolumeHUDView", "MPVolumeHUDView"]) {
  hook(c, "setAlpha:", (self, orig, alpha) => {
    if (on) {
      if (Number(alpha) > 0.01) show();
      return orig(0);
    }
    return orig(alpha);
  });
  hook(c, "setHidden:", (self, orig, hidden) => {
    if (on) {
      if (!hidden) show();
      return orig(1);
    }
    return orig(hidden);
  });
}
function hideStock() {
  if (!on) return;
  for (const c of stock) {
    for (const v of views(c)) {
      try { v.setAlpha_(0); } catch (e) {}
    }
  }
}
function restoreStock() {
  token++;
  hidePill();
  for (const c of stock) {
    for (const v of views(c)) {
      try { v.setAlpha_(1); } catch (e) {}
    }
  }
}
onPrefs(() => { if (on) hideStock(); });
onSwitch(s => { on = s; if (s) hideStock(); else restoreStock(); });
every(2, () => { if (on) hideStock(); });
