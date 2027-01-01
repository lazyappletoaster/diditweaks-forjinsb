let on = true;
let fmt = null;
function format() { return pref("twentyFour") === false ? "h:mm:ss a" : "HH:mm:ss"; }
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
every(1, () => { if (on) refresh(); });
