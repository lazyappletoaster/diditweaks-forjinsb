let on = true;
function apply() {
  for (const c of ["SBLockScreenViewController"]) {
    for (const v of views(c)) {
      try { v.setHidden_(on); } catch (e) {}
    }
  }
}
apply();
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
