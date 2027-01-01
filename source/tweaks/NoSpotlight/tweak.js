let on = true;
const turns = [];
for (const [c, s] of [
  ["SBIconController", "isSpotlightVisible"],
  ["SBIconController", "_isSpotlightVisible"],
  ["SBIconController", "spotlightIsVisible"],
  ["SBSpotlightController", "isSpotlightVisible"],
  ["SBSpotlightController", "isActive"],
]) {
  try { turns.push(always(c, s, 0)); } catch (e) {}
}
function apply() {
  for (const c of ["SBSpotlightViewController", "SBSpotlightTransientViewController", "SBSpotlightView"]) {
    for (const v of views(c)) {
      try { v.setHidden_(on); } catch (e) {}
    }
  }
}
function turnsTo(state) {
  for (const turn of turns) {
    try { turn(state); } catch (e) {}
  }
}
apply();
onSwitch(s => { on = s; turnsTo(s); apply(); });
every(2, () => { if (on) apply(); });
