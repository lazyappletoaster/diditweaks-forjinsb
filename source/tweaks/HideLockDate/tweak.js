let on = true;
const TIME = /^\s*\d{1,2}\s*[:.]\s*\d{2}/;
function hideIn(root, depth) {
  if (depth > 3) return;
  for (const sub of root.subviews()) {
    const n = String(sub.class());
    if (n.indexOf("Date") >= 0) {
      try { sub.setHidden_(on); } catch (e) {}
      continue;
    }
    if (n.indexOf("UILabel") >= 0) {
      try {
        const t = String(sub.text() || "").trim();
        if (t && !TIME.test(t) && !/^(AM|PM)$/i.test(t)) sub.setHidden_(on);
      } catch (e) {}
    }
    hideIn(sub, depth + 1);
  }
}
function apply() {
  for (const c of ["SBFLockScreenDateLabel", "SBLockScreenDateLabel"]) {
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
