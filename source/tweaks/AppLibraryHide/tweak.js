let on = true;
const turns = [];
for (const [c, s] of [
  ["SBIconController", "isAppLibraryVisible"],
  ["SBIconController", "isShowingAppLibrary"],
  ["SBAppLibraryViewController", "isVisible"],
]) {
  try { turns.push(always(c, s, 0)); } catch (e) {}
}
function apply() {
  for (const c of ["SBAppLibraryView", "SBAppLibraryIconView", "SBAppLibrarySearchView", "SBAppLibraryPodView"]) {
    for (const v of views(c)) {
      try { v.setHidden_(on); } catch (e) {}
    }
  }
  for (const v of views("SBAppLibraryViewController")) {
    try { v.view().setAlpha_(on ? 0 : 1); } catch (e) {}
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
