let on = true;
function text() {
  const v = pref("carrier");
  return v == null ? "" : String(v);
}
const classes = ["UIStatusBarCarrierView", "SBStatusBarCarrierItemView", "UIStatusBarNameItemView", "UIStatusBarCarrierItemView"];
for (const c of classes) {
  hook(c, "setText:", (self, orig, value) => {
    if (on && text()) return orig(text());
    return orig(value);
  });
}
hook("SBStatusBarStateAggregator", "setCarrierName:", (self, orig, value) => {
  if (on && text()) return orig(text());
  return orig(value);
});
function apply() {
  if (!on || !text()) return;
  for (const c of classes) {
    for (const v of views(c)) {
      try { v.setText_(text()); } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; if (s) apply(); });
every(5, () => { if (on) apply(); });
