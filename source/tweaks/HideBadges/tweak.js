let on = true;
hook("SBIconBadgeView", "setAlpha:", (self, orig, alpha) => orig(0));
hook("SBIconBadgeView", "setHidden:", (self, orig, hidden) => orig(1));
function apply() {
  for (const v of views("SBIconBadgeView")) {
    try {
      v.setAlpha_(on ? 0 : 1);
      v.setHidden_(on);
    } catch (e) {}
  }
}
apply();
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
