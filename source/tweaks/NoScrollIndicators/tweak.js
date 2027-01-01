let on = true;
hook("UIScrollView", "setShowsVerticalScrollIndicator:", (self, orig, value) => orig(on ? false : value));
hook("UIScrollView", "setShowsHorizontalScrollIndicator:", (self, orig, value) => orig(on ? false : value));
function apply() {
  if (!on) return;
  for (const v of views("UIScrollView")) {
    try {
      v.setShowsVerticalScrollIndicator_(false);
      v.setShowsHorizontalScrollIndicator_(false);
    } catch (e) {}
  }
}
apply();
onSwitch(s => { on = s; if (on) apply(); });
every(3, apply);
