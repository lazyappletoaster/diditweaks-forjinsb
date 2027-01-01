let on = true;
hook("UIWindow", "setMotionEffect:", (self, orig, effect) => {
  if (on && pref("disableParallax")) return orig(null);
  return orig(effect);
});
for (const c of ["SBIconView", "SBIconListView", "SBAppSwitcherPageView"]) {
  hook(c, "setMotionEffect:", (self, orig, effect) => {
    if (on && pref("disableIconMotion")) return orig(null);
    return orig(effect);
  });
}
for (const s of ["setParallaxFactor:", "_setParallaxFactor:", "setZoomFactor:"]) {
  hook("SBWallpaperController", s, (self, orig, value) => orig(on && pref("disableParallax") ? 0 : value));
}
function apply() {
  if (!on) return;
  for (const c of ["UIWindow", "SBIconView", "SBIconListView", "SBAppSwitcherPageView"]) {
    for (const v of views(c)) {
      try { v.setMotionEffect_(null); } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
