let on = true;
const FACES = ["🕛", "🕐", "🕑", "🕒", "🕓", "🕔", "🕕", "🕖", "🕗", "🕘", "🕙", "🕚"];
function pad(n) { return (n < 10 ? "0" : "") + n; }
function clockText() {
  const d = new Date();
  const face = FACES[d.getHours() % 12];
  const mode = pref("mode") || "Emoji + minutes";
  if (mode === "Emoji") return face;
  if (mode === "Emoji + time") return face + " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
  return face + " " + pad(d.getMinutes());
}
function plainTime() {
  const d = new Date();
  return pad(d.getHours()) + ":" + pad(d.getMinutes());
}
hook("UIStatusBarTimeItemView", "setText:", (self, orig, value) => {
  if (on) return orig(clockText());
  return orig(value);
});
function refresh() {
  const text = on ? clockText() : plainTime();
  for (const v of views("UIStatusBarTimeItemView")) {
    try { v.setText_(text); } catch (e) {}
  }
}
refresh();
onPrefs(refresh);
onSwitch(s => { on = s; refresh(); });
every(5, () => { if (on) refresh(); });
