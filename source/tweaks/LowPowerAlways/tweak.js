let on = true;
function apply() {
  if (!on) return;
  try { cls("NSProcessInfo").processInfo().setLowPowerModeEnabled_(true); } catch (e) {}
}
apply();
onSwitch(s => { on = s; if (on) apply(); });
every(5, apply);
