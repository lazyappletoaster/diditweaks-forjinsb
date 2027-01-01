let on = true;
let fmt = null;
function format() {
  const v = pref("format");
  return v == null || v === "" ? "EEE HH:mm" : String(v);
}
function rebuild() {
  try {
    fmt = cls("NSDateFormatter").alloc().init();
    fmt.setDateFormat_(format());
  } catch (e) { fmt = null; }
}
function text() {
  try { return fmt ? String(fmt.stringFromDate_(cls("NSDate").date())) : null; } catch (e) { return null; }
}
hook("UIStatusBarTimeItemView", "setText:", (self, orig, value) => {
  if (on) {
    const s = text();
    if (s) return orig(s);
  }
  return orig(value);
});
function refresh() {
  if (!on) return;
  const s = text();
  if (!s) return;
  for (const v of views("UIStatusBarTimeItemView")) {
    try { v.setText_(s); } catch (e) {}
  }
}
rebuild();
refresh();
onPrefs(() => { rebuild(); refresh(); });
onSwitch(s => { on = s; if (s) refresh(); });
every(5, () => { if (on) refresh(); });
