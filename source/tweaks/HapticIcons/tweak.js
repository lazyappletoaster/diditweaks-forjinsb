let on = true;
const styles = { Light: 0, Medium: 1, Heavy: 2, Soft: 3, Rigid: 4 };
const cache = {};
function fire() {
  try {
    let style = styles[pref("style")];
    if (style === undefined) style = 1;
    let gen = cache[style];
    if (!gen) {
      gen = cls("UIImpactFeedbackGenerator").alloc().initWithStyle_(style);
      cache[style] = gen;
    }
    gen.prepare();
    gen.impactOccurred();
  } catch (e) {}
}
hook("SBIconView", "setHighlighted:", (self, orig, highlighted) => {
  orig(highlighted);
  if (on && highlighted) fire();
});
onSwitch(s => { on = s; });
