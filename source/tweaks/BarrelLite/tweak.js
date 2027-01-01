let on = true;
function type() {
  const v = String(pref("effect") || "Cube");
  if (v === "Flip") return "flip";
  if (v === "Page Curl") return "pageCurl";
  if (v === "Fade") return "fade";
  if (v === "Ripple") return "ripple";
  return "cube";
}
hook("SBIconScrollView", "setContentOffset:animated:", (self, orig, point, animated) => {
  if (on && animated) {
    try {
      const layer = self.layer();
      if (!layer.animationForKey_("DiditBarrel")) {
        const t = cls("CATransition").animation();
        t.setType_(type());
        t.setSubtype_("fromLeft");
        t.setDuration_(0.35);
        t.setTimingFunction_(cls("CAMediaTimingFunction").functionWithName_("easeInEaseOut"));
        layer.addAnimation_forKey_(t, "DiditBarrel");
      }
    } catch (e) {}
  }
  return orig(point, animated);
});
onSwitch(s => { on = s; });
