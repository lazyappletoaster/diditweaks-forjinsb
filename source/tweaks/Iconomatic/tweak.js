let on = true;
function num(key, def, mn, mx) {
  const v = Number(pref(key));
  return Math.max(mn, Math.min(mx, isFinite(v) ? v : def));
}
function apply() {
  if (!on) {
    for (const icon of views("SBIconView")) {
      try { icon.layer().setShadowOpacity_(0); } catch (e) {}
    }
    return;
  }
  const op = num("opacity", 60, 0, 100) / 100;
  const radius = num("radius", 6, 0, 20);
  const offset = num("offset", 2, -20, 20);
  for (const icon of views("SBIconView")) {
    try {
      const layer = icon.layer();
      layer.setShadowOpacity_(op);
      layer.setShadowRadius_(radius);
      layer.setShadowOffset_([0, offset]);
      layer.setMasksToBounds_(false);
    } catch (e) {}
  }
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(3, () => { if (on) apply(); });
