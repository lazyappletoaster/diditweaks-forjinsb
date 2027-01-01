let on = true;
hook("UILabel", "setShadowColor:", (self, orig, color) => orig(on ? null : color));
hook("UILabel", "setShadowOffset:", (self, orig, offset) => orig(on ? [0, -1] : offset));
function apply() {
  if (!on) return;
  for (const v of views("UILabel")) {
    try { v.setShadowColor_(null); } catch (e) {}
  }
}
apply();
onSwitch(s => { on = s; if (on) apply(); });
every(3, apply);
