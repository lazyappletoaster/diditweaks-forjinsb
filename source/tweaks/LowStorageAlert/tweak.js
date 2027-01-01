let on = true;
const TAG = 3432433;
function num() {
  const v = Number(pref("gb"));
  return Math.max(1, Math.min(20, isFinite(v) ? v : 2));
}
function freeGB() {
  try {
    const dict = cls("NSFileManager").defaultManager().attributesOfFileSystemForPath_error_("/", null);
    if (!dict) return -1;
    const obj = dict.objectForKey_("NSFileSystemFreeSize");
    if (!obj) return -1;
    const bytes = Number(obj.longLongValue());
    if (!isFinite(bytes)) return -1;
    return bytes / 1073741824;
  } catch (e) { return -1; }
}
function apply() {
  if (!on) return;
  const free = freeGB();
  const show = free >= 0 && free < num();
  let best = null, area = 0;
  for (const w of views("UIWindow")) {
    try {
      if (w.isHidden()) continue;
      const r = w.bounds();
      const a = r[2] * r[3];
      if (a > area) { area = a; best = w; }
    } catch (e) {}
  }
  for (const w of views("UIWindow")) {
    if (w !== best) {
      try { const old = w.viewWithTag_(TAG); if (old) old.removeFromSuperview(); } catch (e) {}
    }
  }
  if (!best) return;
  let label = null;
  try { label = best.viewWithTag_(TAG); } catch (e) {}
  if (!label) {
    try {
      label = cls("UILabel").alloc().init();
      label.setTag_(TAG);
      label.setUserInteractionEnabled_(false);
      label.setTextAlignment_(1);
      label.setNumberOfLines_(0);
      label.setBackgroundColor_(cls("UIColor").colorWithRed_green_blue_alpha_(0.75, 0.15, 0.1, 0.9));
      label.setTextColor_(cls("UIColor").whiteColor());
      label.setFont_(cls("UIFont").boldSystemFontOfSize_(14));
      label.layer().setCornerRadius_(14);
      label.layer().setMasksToBounds_(true);
      best.addSubview_(label);
    } catch (e) { return; }
  }
  try {
    const r = best.bounds();
    const w = Math.min(300, r[2] - 40);
    label.setFrame_([(r[2] - w) / 2, r[3] * 0.12, w, 44]);
    label.setText_("💾 Only " + (free >= 0 ? free.toFixed(1) : "?") + " GB free. Free some space.");
    label.setHidden_(!show);
  } catch (e) {}
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(30, apply);
