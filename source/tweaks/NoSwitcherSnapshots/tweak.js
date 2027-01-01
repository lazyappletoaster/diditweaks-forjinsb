let on = true;
const classes = ["SBAppSwitcherSnapshotView", "SBAppSwitcherSnapshotViewContainer", "SBAppSwitcherSnapshotLockScreenView"];
function hideIn(root, depth) {
  if (depth > 3) return;
  for (const sub of root.subviews()) {
    const n = String(sub.class());
    if (/Snapshot|Preview/i.test(n)) {
      try { sub.setHidden_(on); } catch (e) {}
      continue;
    }
    hideIn(sub, depth + 1);
  }
}
function apply() {
  for (const c of classes) {
    for (const v of views(c)) {
      try { v.setHidden_(on); } catch (e) {}
    }
  }
  for (const page of views("SBAppSwitcherPageView")) hideIn(page, 0);
}
apply();
onSwitch(s => { on = s; apply(); });
every(1.5, () => { if (on) apply(); });
