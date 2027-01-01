const apply = () => {
  for (const icon of views("SBIconView")) {
    try { icon.setIconLabelAlpha_(1); } catch (e) {}
  }
};
hook("SBIconView", "setIconLabelAlpha:", (self, orig, alpha) => {
  orig(0);
});
apply();
onPrefs(apply);
onSwitch(() => apply());
