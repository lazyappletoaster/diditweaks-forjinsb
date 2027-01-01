let on = true;
hook("SBIconView", "setEditing:animated:", (self, orig, editing, animated) => {
  orig(on ? 0 : editing, animated);
});
hook("SBIconView", "handleLongPress:", (self, orig, gesture) => {
  if (on) return;
  return orig(gesture);
});
hook("SBIconView", "_handleLongPress:", (self, orig, gesture) => {
  if (on) return;
  return orig(gesture);
});
onSwitch(s => { on = s; });
