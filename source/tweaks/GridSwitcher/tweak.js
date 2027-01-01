let on = true;
const TAG = 3432403;
const original = new WeakMap();
function clamp(v, mn, mx, def) {
  const n = Number(v);
  return Math.max(mn, Math.min(mx, isFinite(n) ? n : def));
}
function apply() {
  const pages = views("SBAppSwitcherPageView");
  if (!on) {
    for (const v of pages) {
      if (!original.has(v)) continue;
      try {
        const o = original.get(v);
        v.setTransform_([1, 0, 0, 1, 0, 0]);
        v.setCenter_([o[0], o[1]]);
      } catch (e) {}
    }
    return;
  }
  if (!pages.length) return;
  const cols = Math.round(clamp(pref("columns"), 2, 4, 2));
  const scale = clamp(pref("scale"), 25, 80, 45) / 100;
  const screen = cls("UIScreen").mainScreen().bounds();
  pages.forEach((v, i) => {
    try {
      let parent = v.superview();
      let b = parent ? parent.bounds() : screen;
      const cur = v.center();
      if (!original.has(v)) original.set(v, [cur[0], cur[1]]);
      if (v.tag() !== TAG) v.setTag_(TAG);
      v.setTransform_([scale, 0, 0, scale, 0, 0]);
      const col = i % cols;
      const row = Math.floor(i / cols);
      const cellW = b[2] / cols;
      const cellH = Math.min(b[3] * 0.42, 260);
      const x = b[0] + (col + 0.5) * cellW;
      const y = b[1] + cellH * (row + 0.5) + 40;
      v.setCenter_([x, y]);
    } catch (e) {}
  });
}
apply();
onPrefs(apply);
onSwitch(s => { on = s; apply(); });
every(1, () => { if (on) apply(); });
