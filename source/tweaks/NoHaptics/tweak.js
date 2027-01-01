let on = true;
hook("UIImpactFeedbackGenerator", "impactOccurred", (self, orig) => {
  if (on) return;
  return orig();
});
hook("UIImpactFeedbackGenerator", "impactOccurredWithIntensity:", (self, orig, intensity) => {
  if (on) return;
  return orig(intensity);
});
hook("UINotificationFeedbackGenerator", "notificationOccurred:", (self, orig, type) => {
  if (on) return;
  return orig(type);
});
hook("UISelectionFeedbackGenerator", "selectionChanged", (self, orig) => {
  if (on) return;
  return orig();
});
onSwitch(s => { on = s; });
