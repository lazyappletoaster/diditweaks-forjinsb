let on = true;
hook("UIScrollView", "setBounces:", (self, orig, value) => orig(on ? false : value));
hook("UIScrollView", "setAlwaysBounceVertical:", (self, orig, value) => orig(on ? false : value));
hook("UIScrollView", "setAlwaysBounceHorizontal:", (self, orig, value) => orig(on ? false : value));
function apply() {
  if (!on) return;
  for (const v of views("UIScrollView")) {
    try { v.setBounces_(false); } catch (e) {}
  }
}
apply();
onSwitch(s => { on = s; if (on) apply(); });
every(3, apply);
