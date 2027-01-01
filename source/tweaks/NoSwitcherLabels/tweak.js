let on = true;
function hideIn(root, depth) {
  if (depth > 3) return;
  for (const sub of root.subviews()) {
    const n = String(sub.class());
    if (/Label|Title/i.test(n)) {
      try { sub.setHidden_(on); } catch (e) {}
      continue;
    }
    hideIn(sub, depth + 1);
  }
}
function apply() {
  for (const page of views("SBAppSwitcherPageView")) {
    hideIn(page, 0);
  }
}
apply();
onSwitch(s => { on = s; apply(); });
every(1.5, () => { if (on) apply(); });
