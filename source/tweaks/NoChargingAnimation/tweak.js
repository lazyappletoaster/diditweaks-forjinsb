let on = true;
function hideIn(root, depth) {
  if (depth > 3) return;
  for (const sub of root.subviews()) {
    const n = String(sub.class());
    if (/Bolt|Charging|Lightning/i.test(n)) {
      try { sub.setHidden_(on); } catch (e) {}
      continue;
    }
    hideIn(sub, depth + 1);
  }
}
function apply() {
  for (const c of ["UIStatusBarBatteryView", "UIStatusBarBatteryItemView", "UIStatusBarBatteryPercentItemView"]) {
    for (const root of views(c)) hideIn(root, 0);
  }
}
apply();
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
