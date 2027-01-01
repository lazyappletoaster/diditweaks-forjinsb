let on = true;
hook("CALayer", "setCornerRadius:", (self, orig, value) => orig(on ? 0 : value));
function apply() {
  if (!on) return;
  for (const c of ["SBIconView", "SBDockView", "SBAppSwitcherPageView", "SBFolderView", "NCNotificationBannerView"]) {
    for (const v of views(c)) {
      try { v.layer().setCornerRadius_(0); } catch (e) {}
    }
  }
}
apply();
onSwitch(s => { on = s; if (on) apply(); });
every(2, apply);
