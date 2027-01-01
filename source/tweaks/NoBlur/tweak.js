let on = true;
const saved = new WeakMap();
hook("UIVisualEffectView", "setEffect:", (self, orig, effect) => {
  if (on && pref("removeEffectViews")) {
    try { if (!saved.has(self)) saved.set(self, effect); } catch (e) {}
    return orig(null);
  }
  return orig(effect);
});
function removeEffect(v) {
  if (!saved.has(v)) {
    try { saved.set(v, v.effect()); } catch (e) {}
  }
  try { v.setEffect_(null); } catch (e) {}
}
function restoreEffect(v) {
  if (saved.has(v)) {
    try { v.setEffect_(saved.get(v)); } catch (e) {}
  }
}
function apply() {
  if (on && pref("removeEffectViews")) {
    for (const v of views("UIVisualEffectView")) removeEffect(v);
  } else {
    for (const v of views("UIVisualEffectView")) restoreEffect(v);
  }
  for (const v of views("_UIBackdropView")) {
    try { v.setAlpha_(on && pref("removeLegacyBackdrops") ? 0 : 1); } catch (e) {}
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
