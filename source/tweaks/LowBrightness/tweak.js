let on = true;
function max() {
  const v = Number(pref("max"));
  return Math.max(10, Math.min(100, isFinite(v) ? v : 50)) / 100;
}
function apply() {
  if (!on) return;
  try {
    const screen = cls("UIScreen").mainScreen();
    const b = Number(screen.brightness());
    if (isFinite(b) && b > max()) screen.setBrightness_(max());
  } catch (e) {}
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; if (on) apply(); });
every(1.5, apply);
