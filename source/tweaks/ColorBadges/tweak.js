let on = true;
const known = {
  "com.apple.MobileSMS": [0.20, 0.78, 0.35],
  "com.apple.mobilemail": [0.00, 0.48, 1.00],
  "com.apple.mobilesafari": [0.00, 0.48, 1.00],
  "com.apple.AppStore": [0.00, 0.48, 1.00],
  "com.apple.mobilephone": [0.20, 0.78, 0.35],
  "com.apple.Maps": [0.20, 0.78, 0.35],
  "com.apple.Music": [1.00, 0.18, 0.33],
  "com.apple.mobilenotes": [1.00, 0.80, 0.00],
  "com.apple.reminders": [1.00, 0.58, 0.00],
  "com.apple.camera": [0.60, 0.60, 0.65],
  "com.apple.mobilecal": [1.00, 1.00, 1.00],
  "com.apple.Health": [1.00, 0.18, 0.33],
};
const palette = [
  [1.00, 0.23, 0.19], [1.00, 0.58, 0.00], [1.00, 0.80, 0.00],
  [0.20, 0.78, 0.35], [0.00, 0.78, 0.75], [0.00, 0.48, 1.00],
  [0.35, 0.34, 0.84], [0.69, 0.32, 0.87], [1.00, 0.18, 0.33],
];
const saved = new WeakMap();
function alpha() {
  const v = Number(pref("opacity"));
  return Math.max(0.5, Math.min(1, isFinite(v) ? v / 100 : 0.95));
}
function colorFor(id) {
  const c = known[id] || palette[hash(id) % palette.length];
  return cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], alpha());
}
function hash(s) {
  let h = 0;
  s = String(s || "app");
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}
function iconViewFor(view) {
  let p = view;
  for (let i = 0; i < 8 && p; i++) {
    try {
      if (String(p.class()).indexOf("SBIconView") >= 0) return p;
      p = p.superview();
    } catch (e) { return null; }
  }
  return null;
}
function bundleOf(iconView) {
  try {
    const icon = iconView.icon();
    if (!icon) return "";
    for (const sel of ["applicationBundleID", "bundleIdentifier"]) {
      try {
        if (icon.respondsToSelector_(sel)) {
          const value = icon.call(sel);
          if (value) return String(value);
        }
      } catch (e) {}
    }
  } catch (e) {}
  return "";
}
function style(view) {
  if (!on) return;
  const iv = iconViewFor(view);
  const id = iv ? bundleOf(iv) : "";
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
  for (const view of views("SBIconBadgeView")) {
    if (on) style(view); else restore(view);
  }
}
hook("SBIconBadgeView", "setText:", (self, orig, text) => {
  orig(text);
  style(self);
});
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
