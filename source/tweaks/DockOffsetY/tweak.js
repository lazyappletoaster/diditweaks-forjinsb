let on = true;
const bases = new Map();
function vx() { const v = Number(pref("offsetX")); return isFinite(v) ? v : 0; }
function vy() { const v = Number(pref("offsetY")); return isFinite(v) ? v : 0; }
function apply() {
  const dx = on ? vx() : 0;
  const dy = on ? vy() : 0;
  for (const c of ["SBDockView", "SBFloatingDockPlatterView"]) {
    for (const v of views(c)) {
      try {
        if (!bases.has(v)) bases.set(v, [v.frame()[0], v.frame()[1], v.frame()[2], v.frame()[3]]);
        const b = bases.get(v);
        v.setFrame_([b[0]+dx, b[1]+dy, b[2], b[3]]);
      } catch (e) {}
    }
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(2, () => { if (on) apply(); });
