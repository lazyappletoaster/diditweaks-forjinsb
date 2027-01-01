let on = true;
let names = {};
function parse() {
  const out = {};
  const raw = String(pref("names") || "");
  for (const part of raw.split(",")) {
    const i = part.indexOf("=");
    if (i > 0) {
      const key = part.slice(0, i).trim();
      const value = part.slice(i + 1).trim();
      if (key && value) out[key] = value;
    }
  }
  return out;
}
names = parse();
function bundleOf(icon) {
  if (!icon) return "";
  for (const sel of ["applicationBundleID", "bundleIdentifier"]) {
    try {
      if (icon.respondsToSelector_(sel)) {
        const value = icon.call(sel);
        if (value) return String(value);
      }
    } catch (e) {}
  }
  return "";
}
hook("SBIcon", "displayName", (self, orig) => {
  if (on) {
    try {
      const id = bundleOf(self);
      if (id && names[id]) return names[id];
    } catch (e) {}
  }
  return orig();
});
function refresh() {
  names = parse();
  for (const v of views("SBIconView")) {
    try { v.setNeedsLayout(); } catch (e) {}
  }
  for (const v of views("SBIconListView")) {
    try { v.setNeedsLayout(); } catch (e) {}
  }
}
onPrefs(refresh);
onSwitch(s => { on = s; refresh(); });
