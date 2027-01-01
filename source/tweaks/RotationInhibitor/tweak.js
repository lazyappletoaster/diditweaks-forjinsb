let on = true;
const classes = ["UIViewController", "SBHomeScreenViewController", "SBLockScreenViewController", "SBApplication"];
for (const c of classes) {
  try { hook(c, "supportedInterfaceOrientations", (self, orig) => (on ? 2 : orig())); } catch (e) {}
}
function apply() {
  if (!on) return;
  for (const c of classes) {
    for (const v of views(c)) {
      try { if (v.respondsToSelector_("setNeedsUpdateOfSupportedInterfaceOrientations")) v.setNeedsUpdateOfSupportedInterfaceOrientations(); } catch (e) {}
    }
  }
}
apply();
onSwitch(s => { on = s; if (on) apply(); });
every(2, () => { if (on) apply(); });
