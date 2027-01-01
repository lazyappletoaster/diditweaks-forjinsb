let on = true;
const classes = ["UIStatusBarBatteryView", "UIStatusBarBatteryItemView", "UIStatusBarBatteryPercentItemView", "SBStatusBarBatteryView"];
for (const c of classes) {
  hook(c, "setAlpha:", (self, orig, alpha) => orig(0));
  hook(c, "setHidden:", (self, orig, hidden) => orig(1));
}
function apply() {
  for (const c of classes) {
    for (const v of views(c)) {
      try {
        v.setAlpha_(on ? 0 : 1);
        v.setHidden_(on);
      } catch (e) {}
    }
  }
}
apply();
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
