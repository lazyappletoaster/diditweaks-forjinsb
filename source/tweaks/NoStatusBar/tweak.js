let on = true;
hook("UIStatusBar", "setAlpha:", (self, orig, alpha) => orig(on ? 0 : alpha));
hook("UIStatusBar", "setHidden:", (self, orig, hidden) => orig(on ? 1 : hidden));
function apply() {
  for (const v of views("UIStatusBar")) {
    try {
      v.setAlpha_(on ? 0 : 1);
      v.setHidden_(on);
    } catch (e) {}
  }
}
apply();
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
