let on = true;
const classes = [
  "SBLockScreenSuggestionView", "SBLockScreenSuggestionsView", "SBSuggestionsViewControllerView",
  "ATXLockScreenSuggestionView", "SBHomeScreenSuggestionsView", "SBSuggestionsView",
];
function apply() {
  for (const c of classes) {
    for (const v of views(c)) {
      try { v.setHidden_(on); } catch (e) {}
    }
  }
}
apply();
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
