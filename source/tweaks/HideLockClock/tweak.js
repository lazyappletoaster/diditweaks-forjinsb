let on = true;
const TIME = /^\s*\d{1,2}\s*[:.]\s*\d{2}/;
function hideIn(root, depth) {
  if (depth > 3) return;
  for (const sub of root.subviews()) {
    const n = String(sub.class());
    if (n.indexOf("Time") >= 0 || n.indexOf("Clock") >= 0) {
      try { sub.setHidden_(on); } catch (e) {}
      continue;
    }
    if (n.indexOf("UILabel") >= 0) {
      try {
        const t = String(sub.text() || "");
        if (TIME.test(t)) sub.setHidden_(on);
      } catch (e) {}
    }
    hideIn(sub, depth + 1);
  }
}
function apply() {
  for (const c of ["SBFLockScreenClockView", "SBLockScreenClockView", "_UILockScreenClockView"]) {
    for (const v of views(c)) {
      try { v.setHidden_(on); } catch (e) {}
    }
  }
  for (const v of views("SBFLockScreenDateView")) {
    hideIn(v, 0);
  }
}
apply();
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
