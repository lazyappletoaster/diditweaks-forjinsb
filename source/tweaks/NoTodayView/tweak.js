let on = true;
const classes = ["SBTodayView", "SBTodayViewControllerView", "SBTodayWidgetView", "WGWidgetViewControllerView"];
function apply() {
  for (const c of classes) {
    for (const v of views(c)) {
      try {
        v.setHidden_(on);
        v.setAlpha_(on ? 0 : 1);
      } catch (e) {}
    }
  }
}
apply();
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
