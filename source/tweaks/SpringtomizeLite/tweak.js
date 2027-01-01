let on = true;
function pct(key) {
  const v = Number(pref(key));
  return Math.min(100, Math.max(0, isFinite(v) ? v : 100)) / 100;
}
hook("SBIconView", "setIconLabelAlpha:", (self, orig, alpha) => {
  orig(on && pref("noLabels") ? 0 : alpha);
});
hook("SBIconView", "setMotionEffect:", (self, orig, effect) => {
  if (on && pref("noParallax")) return orig(null);
  return orig(effect);
});
function apply() {
  const shrink = on ? pct("shrink") : 1;
  const alpha = on ? pct("iconOpacity") : 1;
  for (const v of views("SBIconView")) {
    try { v.setTransform_([shrink, 0, 0, shrink, 0, 0]); } catch (e) {}
  }
  for (const v of views("SBIconImageView")) {
    try { v.setAlpha_(alpha); } catch (e) {}
  }
  for (const v of views("SBIconBadgeView")) {
    try { v.setHidden_(on && !!pref("noBadges")); } catch (e) {}
  }
  for (const c of ["SBSearchPillView", "SBSpotlightSearchPillView", "SBIconSearchPillView", "SBSearchButtonView"]) {
    for (const v of views(c)) {
      try { v.setHidden_(on && !!pref("hideSearchPill")); } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
