let on = true;
let fmt = null;
function format() {
  const v = pref("format");
  return v == null || v === "" ? "HH:mm" : String(v);
}
function rebuild() {
  try {
    const f = cls("NSDateFormatter").alloc().init();
    f.setDateFormat_(format());
    fmt = f;
  } catch (e) { fmt = null; }
}
function now() {
  try { return fmt ? String(fmt.stringFromDate_(cls("NSDate").date())) : null; } catch (e) { return null; }
}
hook("UIStatusBarTimeItemView", "setText:", (self, orig, value) => {
  if (on) {
    const s = now();
    if (s) return orig(s);
  }
  return orig(value);
});
function refresh() {
  if (!on) return;
  const s = now();
  if (!s) return;
  for (const v of views("UIStatusBarTimeItemView")) {
    try { v.setText_(s); } catch (e) {}
  }
}
rebuild();
refresh();
onPrefs(() => { rebuild(); refresh(); });
onSwitch(s => { on = s; if (s) refresh(); });
every(1, () => { if (on && format().indexOf("s") >= 0) refresh(); });
