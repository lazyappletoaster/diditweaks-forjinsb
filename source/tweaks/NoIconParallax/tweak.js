let on = true;
hook("SBIconView", "setMotionEffect:", (self, orig, effect) => {
  if (on) return orig(null);
  return orig(effect);
});
hook("SBIconView", "addMotionEffect:", (self, orig, effect) => {
  if (on) return;
  return orig(effect);
});
function apply() {
  for (const v of views("SBIconView")) {
    try { v.setMotionEffect_(null); } catch (e) {}
  }
}
apply();
onSwitch(s => { on = s; if (s) apply(); });
every(3, () => { if (on) apply(); });
