let on = true;
const classes = ["NCNotificationBannerView", "BNBannerView", "SBNotificationBannerView", "NCNotificationBannerContentView"];
const known = {
  "com.apple.MobileSMS": [0.20, 0.78, 0.35],
  "com.apple.mobilemail": [0.00, 0.48, 1.00],
  "com.apple.mobilesafari": [0.00, 0.48, 1.00],
  "com.apple.AppStore": [0.00, 0.48, 1.00],
  "com.apple.mobilephone": [0.20, 0.78, 0.35],
  "com.apple.Music": [1.00, 0.18, 0.33],
  "com.apple.mobilenotes": [1.00, 0.80, 0.00],
  "com.apple.reminders": [1.00, 0.58, 0.00],
  "com.apple.Health": [1.00, 0.18, 0.33],
  "com.apple.mobiletimer": [1.00, 0.58, 0.00],
  "com.apple.Preferences": [0.60, 0.60, 0.65],
  "com.apple.Maps": [0.20, 0.78, 0.35],
};
const palette = [
  [0.18, 0.26, 0.42], [0.36, 0.18, 0.42], [0.14, 0.34, 0.30],
  [0.42, 0.24, 0.12], [0.20, 0.30, 0.20], [0.40, 0.14, 0.20],
];
const saved = new WeakMap();
function alpha() {
  const v = Number(pref("opacity"));
  return Math.max(0.4, Math.min(1, isFinite(v) ? v / 100 : 0.85));
}
function hash(s) {
  let h = 0;
  s = String(s || "app");
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}
function colorFor(id) {
  const c = known[id] || palette[hash(id) % palette.length];
  return cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], alpha());
}
function bundleOf(view) {
  try {
    if (view.respondsToSelector_("request")) {
      const req = view.call("request");
      if (req) {
        for (const sel of ["sectionIdentifier", "bundleIdentifier"]) {
          try {
            if (req.respondsToSelector_(sel)) {
              const value = String(req.call(sel) || "");
              if (value.indexOf(".") > 0) return value;
            }
          } catch (e) {}
        }
      }
    }
  } catch (e) {}
  for (const sel of ["bundleIdentifier", "sectionIdentifier"]) {
    try {
      if (view.respondsToSelector_(sel)) {
        const value = String(view.call(sel) || "");
        if (value.indexOf(".") > 0) return value;
      }
    } catch (e) {}
  }
  return "";
}
function style(view) {
  if (!on || !pref("tintBackground")) return;
  const id = bundleOf(view);
  if (!id) return;
  if (!saved.has(view)) {
    try { saved.set(view, view.backgroundColor()); } catch (e) {}
  }
  try { view.setBackgroundColor_(colorFor(id)); } catch (e) {}
}
function restore(view) {
  if (saved.has(view)) {
    try { view.setBackgroundColor_(saved.get(view)); } catch (e) {}
  }
}
function apply() {
  for (const c of classes) {
    for (const view of views(c)) {
      if (on && pref("tintBackground")) style(view); else restore(view);
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(1, () => { if (on) apply(); });
