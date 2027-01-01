let on = true;
hook("CALayer", "setShadowOpacity:", (self, orig, value) => orig(on ? 0 : value));
function apply() {
  if (!on) return;
  for (const c of ["SBIconView", "SBDockView", "SBAppSwitcherPageView", "SBFolderView", "NCNotificationBannerView", "BNBannerView"]) {
    for (const v of views(c)) {
      try { v.layer().setShadowOpacity_(0); } catch (e) {}
    }
  }
}
apply();
onSwitch(s => { on = s; if (on) apply(); });
every(2, apply);
