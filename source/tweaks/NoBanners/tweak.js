let on = true;
const classes = ["BNBannerView", "NCNotificationBannerView", "SBNotificationBannerView", "NCNotificationBannerContentView", "SBUINotificationBannerView"];
for (const c of classes) {
  hook(c, "setAlpha:", (self, orig, alpha) => orig(on ? 0 : alpha));
  hook(c, "setHidden:", (self, orig, hidden) => orig(on ? 1 : hidden));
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
every(1, () => { if (on) apply(); });
