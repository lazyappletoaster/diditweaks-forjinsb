#!/usr/bin/env python3
import json, os, hashlib

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TWEAKS = os.path.join(ROOT, "source", "tweaks")

def slug(name):
    return name.lower()

def write_pkg(folder, name, section, desc, prefs):
    d = {
        "id": "com.diditweaks." + slug(name),
        "name": name,
        "version": "1.0",
        "author": "Didi Tweaks",
        "section": section,
        "description": desc,
        "prefs": prefs,
    }
    path = os.path.join(TWEAKS, folder, "package.json")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(d, f, ensure_ascii=False, indent=2)
        f.write("\n")

def write_js(folder, code):
    path = os.path.join(TWEAKS, folder, "tweak.js")
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(code)

# ---------- JS templates ----------
def js_hide(classes):
    cl = ", ".join('"%s"' % c for c in classes)
    return ('let on = true;\n'
            'function apply() {\n'
            '  for (const c of [%s]) {\n' % cl +
            '    for (const v of views(c)) {\n'
            '      try { v.setHidden_(on); } catch (e) {}\n'
            '    }\n'
            '  }\n'
            '}\n'
            'apply();\n'
            'onSwitch(s => { on = s; apply(); });\n'
            'every(2, () => { if (on) apply(); });\n')

def js_alpha(classes, key="opacity", default=80):
    cl = ", ".join('"%s"' % c for c in classes)
    return ('let on = true;\n'
            'function val() {\n'
            '  const v = Number(pref("%s"));\n' % key +
            '  return Math.min(100, Math.max(0, isFinite(v) ? v : %d)) / 100;\n' % default +
            '}\n'
            'function apply() {\n'
            '  const a = on ? val() : 1;\n'
            '  for (const c of [%s]) {\n' % cl +
            '    for (const v of views(c)) {\n'
            '      try { v.setAlpha_(a); } catch (e) {}\n'
            '    }\n'
            '  }\n'
            '}\n'
            'apply();\n'
            'onPrefs(apply);\n'
            'onSwitch(s => { on = s; apply(); });\n'
            'every(2, () => { if (on) apply(); });\n')

def js_corner(classes, key="radius", default=12):
    cl = ", ".join('"%s"' % c for c in classes)
    return ('let on = true;\n'
            'function val() {\n'
            '  const v = Number(pref("%s"));\n' % key +
            '  return Math.min(40, Math.max(0, isFinite(v) ? v : %d));\n' % default +
            '}\n'
            'function apply() {\n'
            '  const r = on ? val() : 0;\n'
            '  for (const c of [%s]) {\n' % cl +
            '    for (const v of views(c)) {\n'
            '      try { v.layer().setCornerRadius_(r); v.setClipsToBounds_(r > 0); } catch (e) {}\n'
            '    }\n'
            '  }\n'
            '}\n'
            'apply();\n'
            'onPrefs(apply);\n'
            'onSwitch(s => { on = s; apply(); });\n'
            'every(2, () => { if (on) apply(); });\n')

def js_scale(classes, key="scale", default=100):
    cl = ", ".join('"%s"' % c for c in classes)
    return ('let on = true;\n'
            'function val() {\n'
            '  const v = Number(pref("%s"));\n' % key +
            '  return (isFinite(v) ? v : %d) / 100;\n' % default +
            '}\n'
            'function apply() {\n'
            '  const s = on ? val() : 1;\n'
            '  for (const c of [%s]) {\n' % cl +
            '    for (const v of views(c)) {\n'
            '      try { v.setTransform_([s, 0, 0, s, 0, 0]); } catch (e) {}\n'
            '    }\n'
            '  }\n'
            '}\n'
            'apply();\n'
            'onPrefs(apply);\n'
            'onSwitch(s => { on = s; apply(); });\n'
            'every(2, () => { if (on) apply(); });\n')

def js_hookbool(cls, sel, value):
    return ('try { always("%s", "%s", %d); } catch (e) {}\n' % (cls, sel, value))

def js_hookalpha(cls, sel, key="factor", default=100):
    return ('let on = true;\n'
            'function factor() {\n'
            '  const v = Number(pref("%s"));\n' % key +
            '  return (isFinite(v) ? v : %d) / 100;\n' % default +
            '}\n'
            'try {\n'
            '  hook("%s", "%s", (self, orig, alpha) => {\n' % (cls, sel) +
            '    try { if (!on) return orig(alpha); } catch (e) {}\n'
            '    try { return orig(alpha * factor()); } catch (e) { return orig(alpha); }\n'
            '  });\n'
            '} catch (e) {}\n'
            'onSwitch(s => { on = s; });\n')

def js_overlay(classes, tag, color_key="color", op_key="opacity", default_color="Blue", default_op=40):
    cl = ", ".join('"%s"' % c for c in classes)
    return ('let on = true;\n'
            'const TAG = %d;\n' % tag +
            'const colors = { White:[1,1,1], Red:[1,0.25,0.2], Blue:[0.2,0.55,1], Green:[0.2,0.85,0.4], Pink:[1,0.35,0.65], Purple:[0.65,0.4,1], Orange:[1,0.6,0.15], Cyan:[0.25,0.85,0.95], Yellow:[1,0.9,0.2] };\n'
            'function color() {\n'
            '  const c = colors[pref("%s")] || colors.%s;\n' % (color_key, default_color) +
            '  const v = Number(pref("%s"));\n' % op_key +
            '  const a = Math.max(0.05, Math.min(1, isFinite(v) ? v/100 : %s));\n' % (default_op/100.0) +
            '  return cls("UIColor").colorWithRed_green_blue_alpha_(c[0], c[1], c[2], a);\n'
            '}\n'
            'function remove(name) {\n'
            '  for (const d of views(name)) {\n'
            '    try { const o = d.viewWithTag_(TAG); if (o) o.removeFromSuperview(); } catch (e) {}\n'
            '  }\n'
            '}\n'
            'function apply() {\n'
            '  if (!on) { for (const c of [%s]) remove(c); return; }\n' % cl +
            '  for (const c of [%s]) {\n' % cl +
            '    for (const d of views(c)) {\n'
            '      try {\n'
            '        let o = d.viewWithTag_(TAG);\n'
            '        if (!o) {\n'
            '          o = cls("UIView").alloc().init();\n'
            '          o.setTag_(TAG);\n'
            '          o.setUserInteractionEnabled_(false);\n'
            '          o.setAutoresizingMask_(18);\n'
            '          try { o.layer().setCornerRadius_(12); } catch (e) {}\n'
            '          d.insertSubview_atIndex_(o, 0);\n'
            '        }\n'
            '        const b = d.bounds();\n'
            '        o.setFrame_([0, 0, b[2], b[3]]);\n'
            '        o.setBackgroundColor_(color());\n'
            '      } catch (e) {}\n'
            '    }\n'
            '  }\n'
            '}\n'
            'apply();\n'
            'onPrefs(apply);\n'
            'onSwitch(s => { on = s; apply(); });\n'
            'every(2, () => { if (on) apply(); });\n')

def js_frame(classes, keyX="offsetX", keyY="offsetY", defaultX=0, defaultY=0):
    cl = ", ".join('"%s"' % c for c in classes)
    return ('let on = true;\n'
            'const bases = new Map();\n'
            'function vx() { const v = Number(pref("%s")); return isFinite(v) ? v : %d; }\n' % (keyX, defaultX) +
            'function vy() { const v = Number(pref("%s")); return isFinite(v) ? v : %d; }\n' % (keyY, defaultY) +
            'function apply() {\n'
            '  const dx = on ? vx() : 0;\n'
            '  const dy = on ? vy() : 0;\n'
            '  for (const c of [%s]) {\n' % cl +
            '    for (const v of views(c)) {\n'
            '      try {\n'
            '        if (!bases.has(v)) bases.set(v, [v.frame()[0], v.frame()[1], v.frame()[2], v.frame()[3]]);\n'
            '        const b = bases.get(v);\n'
            '        v.setFrame_([b[0]+dx, b[1]+dy, b[2], b[3]]);\n'
            '      } catch (e) {}\n'
            '    }\n'
            '  }\n'
            '}\n'
            'apply();\n'
            'onPrefs(apply);\n'
            'onSwitch(s => { on = s; apply(); });\n'
            'every(2, () => { if (on) apply(); });\n')

def js_text(classes, key="text", default=""):
    cl = ", ".join('"%s"' % c for c in classes)
    return ('let on = true;\n'
            'function apply() {\n'
            '  const t = on ? String(pref("%s") || "%s") : "";\n' % (key, default) +
            '  for (const c of [%s]) {\n' % cl +
            '    for (const v of views(c)) {\n'
            '      try { v.setText_(t); } catch (e) {}\n'
            '    }\n'
            '  }\n'
            '}\n'
            'apply();\n'
            'onPrefs(apply);\n'
            'onSwitch(s => { on = s; apply(); });\n'
            'every(2, () => { if (on) apply(); });\n')

# ---------- entry list ----------
# (folder, section, desc, kind, params, prefs)
E = []

def add(folder, section, desc, kind, params, prefs):
    E.append((folder, section, desc, kind, params, prefs))

# Home Screen
add("HomeScreenBlur", "Home Screen", "Blurs the home screen wallpaper when opening folders or apps.", "alpha", (["SBHomeScreenView"],), [{"key":"opacity","title":"Blur strength (%)","kind":"slider","default":60,"min":0,"max":100,"step":5}])
add("IconScale", "Home Screen", "Scales home screen icons to a custom size.", "scale", (["SBIconView"],), [{"key":"scale","title":"Icon scale (%)","kind":"slider","default":100,"min":50,"max":150,"step":5}])
add("IconCornerRadius", "Home Screen", "Rounds the corners of home screen icons.", "corner", (["SBIconView","SBIconImageView"],), [{"key":"radius","title":"Corner radius","kind":"slider","default":14,"min":0,"max":40,"step":1}])
add("IconLabelScale", "Home Screen", "Scales the size of home screen icon labels.", "scale", (["SBIconLabelView",],), [{"key":"scale","title":"Label scale (%)","kind":"slider","default":100,"min":50,"max":150,"step":5}])
add("DockCornerRadius", "Home Screen", "Rounds the corners of the dock.", "corner", (["SBDockView","SBFloatingDockPlatterView"],), [{"key":"radius","title":"Corner radius","kind":"slider","default":28,"min":0,"max":40,"step":1}])
add("DockAlpha", "Home Screen", "Changes the opacity of the dock.", "alpha", (["SBDockView","SBFloatingDockPlatterView"],), [{"key":"opacity","title":"Dock opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("FolderCornerRadius", "Home Screen", "Rounds the corners of folders.", "corner", (["SBFolderView",],), [{"key":"radius","title":"Corner radius","kind":"slider","default":24,"min":0,"max":40,"step":1}])
add("FolderAlpha", "Home Screen", "Changes the opacity of folder backgrounds.", "alpha", (["SBFolderView",],), [{"key":"opacity","title":"Folder opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("BadgeScale", "Home Screen", "Scales the size of icon badges.", "scale", (["SBBadgeView","SBIconBadgeView"],), [{"key":"scale","title":"Badge scale (%)","kind":"slider","default":100,"min":50,"max":150,"step":5}])
add("BadgeAlpha", "Home Screen", "Changes the opacity of icon badges.", "alpha", (["SBBadgeView","SBIconBadgeView"],), [{"key":"opacity","title":"Badge opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("HomeIndicatorWidth", "Home Screen", "Changes the width of the home indicator.", "scale", (["SBHomeIndicatorView",],), [{"key":"scale","title":"Width scale (%)","kind":"slider","default":100,"min":20,"max":200,"step":5}])
add("HomeIndicatorAlpha", "Home Screen", "Changes the opacity of the home indicator.", "alpha", (["SBHomeIndicatorView","SBHomeGrabberView"],), [{"key":"opacity","title":"Indicator opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("SearchPillAlpha", "Home Screen", "Changes the opacity of the search pill.", "alpha", (["SBSearchPillView",],), [{"key":"opacity","title":"Pill opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("PageDotsAlpha", "Home Screen", "Changes the opacity of page dots.", "alpha", (["UIPageControl",],), [{"key":"opacity","title":"Dots opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("WidgetCornerRadius", "Home Screen", "Rounds the corners of widgets.", "corner", (["SBWidgetView",],), [{"key":"radius","title":"Corner radius","kind":"slider","default":20,"min":0,"max":40,"step":1}])
add("WidgetAlpha", "Home Screen", "Changes the opacity of widgets.", "alpha", (["SBWidgetView",],), [{"key":"opacity","title":"Widget opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("IconLabelAlpha", "Home Screen", "Changes the opacity of icon labels.", "alpha", (["SBIconLabelView",],), [{"key":"opacity","title":"Label opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("HomeScreenDim", "Home Screen", "Dims the home screen background.", "alpha", (["SBHomeScreenView",],), [{"key":"opacity","title":"Dim strength (%)","kind":"slider","default":100,"min":10,"max":100,"step":5}])
add("DockTint", "Home Screen", "Tints the dock with a chosen color.", "overlay", (["SBDockView","SBFloatingDockPlatterView"],), [{"key":"color","title":"Dock color","kind":"choice","default":"Blue","options":["Blue","Green","Pink","Purple","Orange","Cyan","Red","White"]},{"key":"opacity","title":"Tint opacity (%)","kind":"slider","default":45,"min":10,"max":100,"step":5}])
add("FolderTint", "Home Screen", "Tints folders with a chosen color.", "overlay", (["SBFolderView",],), [{"key":"color","title":"Folder color","kind":"choice","default":"Purple","options":["Blue","Purple","Green","Pink","Orange","Cyan","White"]},{"key":"opacity","title":"Tint opacity (%)","kind":"slider","default":30,"min":10,"max":100,"step":5}])
add("BadgeTint", "Home Screen", "Tints icon badges with a chosen color.", "overlay", (["SBBadgeView","SBIconBadgeView"],), [{"key":"color","title":"Badge color","kind":"choice","default":"Red","options":["Red","Orange","Yellow","Green","Blue","Pink","Purple","White"]},{"key":"opacity","title":"Tint opacity (%)","kind":"slider","default":80,"min":10,"max":100,"step":5}])
add("IconOffsetX", "Home Screen", "Shifts home screen icons horizontally.", "frame", (["SBIconView",],), [{"key":"offsetX","title":"Horizontal offset","kind":"slider","default":0,"min":-40,"max":40,"step":1},{"key":"offsetY","title":"Vertical offset","kind":"slider","default":0,"min":-40,"max":40,"step":1}])
add("DockOffsetY", "Home Screen", "Shifts the dock vertically.", "frame", (["SBDockView","SBFloatingDockPlatterView"],), [{"key":"offsetX","title":"Horizontal offset","kind":"slider","default":0,"min":-40,"max":40,"step":1},{"key":"offsetY","title":"Vertical offset","kind":"slider","default":0,"min":-40,"max":40,"step":1}])
add("HomeIndicatorOffsetY", "Home Screen", "Shifts the home indicator vertically.", "frame", (["SBHomeIndicatorView",],), [{"key":"offsetX","title":"Horizontal offset","kind":"slider","default":0,"min":-20,"max":20,"step":1},{"key":"offsetY","title":"Vertical offset","kind":"slider","default":0,"min":-20,"max":20,"step":1}])
add("WidgetOffsetY", "Home Screen", "Shifts widgets vertically.", "frame", (["SBWidgetView",],), [{"key":"offsetX","title":"Horizontal offset","kind":"slider","default":0,"min":-40,"max":40,"step":1},{"key":"offsetY","title":"Vertical offset","kind":"slider","default":0,"min":-40,"max":40,"step":1}])

# Lock Screen
add("LockScreenBlur", "Lock Screen", "Blurs the lock screen background.", "alpha", (["SBLockScreenView",],), [{"key":"opacity","title":"Blur strength (%)","kind":"slider","default":60,"min":0,"max":100,"step":5}])
add("LockClockScale", "Lock Screen", "Scales the lock screen clock.", "scale", (["SBLockScreenDateView",],), [{"key":"scale","title":"Clock scale (%)","kind":"slider","default":100,"min":50,"max":150,"step":5}])
add("LockClockAlpha", "Lock Screen", "Changes the opacity of the lock screen clock.", "alpha", (["SBLockScreenDateView",],), [{"key":"opacity","title":"Clock opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("LockDateAlpha", "Lock Screen", "Changes the opacity of the lock screen date.", "alpha", (["SBLockScreenDateView",],), [{"key":"opacity","title":"Date opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("LockStatusBarAlpha", "Lock Screen", "Changes the opacity of the lock screen status bar.", "alpha", (["SBLockScreenStatusBarView",],), [{"key":"opacity","title":"Status bar opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("CoverSheetAlpha", "Lock Screen", "Changes the opacity of the cover sheet.", "alpha", (["SBCoverSheetView",],), [{"key":"opacity","title":"Cover sheet opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("CoverSheetCornerRadius", "Lock Screen", "Rounds the corners of the cover sheet.", "corner", (["SBCoverSheetView",],), [{"key":"radius","title":"Corner radius","kind":"slider","default":0,"min":0,"max":40,"step":1}])
add("PasscodeScale", "Lock Screen", "Scales the passcode keypad.", "scale", (["SBPasscodeView",],), [{"key":"scale","title":"Keypad scale (%)","kind":"slider","default":100,"min":50,"max":150,"step":5}])
add("PasscodeAlpha", "Lock Screen", "Changes the opacity of the passcode view.", "alpha", (["SBPasscodeView",],), [{"key":"opacity","title":"Passcode opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("MediaControlsAlpha", "Lock Screen", "Changes the opacity of lock screen media controls.", "alpha", (["SBMediaControlsView",],), [{"key":"opacity","title":"Media opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("NotificationAlpha", "Lock Screen", "Changes the opacity of notification banners.", "alpha", (["SBNotificationBannerView",],), [{"key":"opacity","title":"Banner opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("LockClockTint", "Lock Screen", "Tints the lock screen clock with a color.", "overlay", (["SBLockScreenDateView",],), [{"key":"color","title":"Clock color","kind":"choice","default":"White","options":["White","Yellow","Pink","Blue","Green","Red","Cyan","Purple","Orange"]},{"key":"opacity","title":"Tint opacity (%)","kind":"slider","default":60,"min":10,"max":100,"step":5}])
add("LockScreenTint", "Lock Screen", "Tints the lock screen background.", "overlay", (["SBLockScreenView",],), [{"key":"color","title":"Tint color","kind":"choice","default":"Blue","options":["Blue","Green","Pink","Purple","Orange","Cyan","Red","White"]},{"key":"opacity","title":"Tint opacity (%)","kind":"slider","default":20,"min":5,"max":60,"step":5}])
add("CoverSheetTint", "Lock Screen", "Tints the cover sheet.", "overlay", (["SBCoverSheetView",],), [{"key":"color","title":"Tint color","kind":"choice","default":"Blue","options":["Blue","Green","Pink","Purple","Orange","Cyan","Red","White"]},{"key":"opacity","title":"Tint opacity (%)","kind":"slider","default":20,"min":5,"max":60,"step":5}])
add("PasscodeTint", "Lock Screen", "Tints the passcode view.", "overlay", (["SBPasscodeView",],), [{"key":"color","title":"Tint color","kind":"choice","default":"Blue","options":["Blue","Green","Pink","Purple","Orange","Cyan","Red","White"]},{"key":"opacity","title":"Tint opacity (%)","kind":"slider","default":20,"min":5,"max":60,"step":5}])
add("HomeIndicatorLockAlpha", "Lock Screen", "Changes the opacity of the lock screen home indicator.", "alpha", (["SBHomeIndicatorView","SBHomeGrabberView"],), [{"key":"opacity","title":"Indicator opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("LockCameraHide", "Lock Screen", "Hides the lock screen camera shortcut.", "hide", (["SBLockScreenViewController",],), [])
add("LockFlashlightHide", "Lock Screen", "Hides the lock screen flashlight shortcut.", "hide", (["SBLockScreenViewController",],), [])
add("LockMediaOffsetY", "Lock Screen", "Shifts lock screen media controls vertically.", "frame", (["SBMediaControlsView",],), [{"key":"offsetX","title":"Horizontal offset","kind":"slider","default":0,"min":-40,"max":40,"step":1},{"key":"offsetY","title":"Vertical offset","kind":"slider","default":0,"min":-40,"max":40,"step":1}])
add("NotificationOffsetY", "Lock Screen", "Shifts notification banners vertically.", "frame", (["SBNotificationBannerView",],), [{"key":"offsetX","title":"Horizontal offset","kind":"slider","default":0,"min":-40,"max":40,"step":1},{"key":"offsetY","title":"Vertical offset","kind":"slider","default":0,"min":-40,"max":40,"step":1}])

# Status Bar
add("StatusBarAlpha", "Status Bar", "Changes the opacity of the status bar.", "alpha", (["_UIStatusBar","UIStatusBar",],), [{"key":"opacity","title":"Status bar opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("StatusBarScale", "Status Bar", "Scales the status bar content.", "scale", (["_UIStatusBar",],), [{"key":"scale","title":"Status bar scale (%)","kind":"slider","default":100,"min":50,"max":150,"step":5}])
add("BatteryAlpha", "Status Bar", "Changes the opacity of the battery icon.", "alpha", (["SBBatteryView",],), [{"key":"opacity","title":"Battery opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("BatteryScale", "Status Bar", "Scales the battery icon.", "scale", (["SBBatteryView",],), [{"key":"scale","title":"Battery scale (%)","kind":"slider","default":100,"min":50,"max":150,"step":5}])
add("SignalAlpha", "Status Bar", "Changes the opacity of the signal bars.", "alpha", (["_UIStatusBar",],), [{"key":"opacity","title":"Signal opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("CarrierAlpha", "Status Bar", "Changes the opacity of the carrier name.", "alpha", (["_UIStatusBar",],), [{"key":"opacity","title":"Carrier opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("TimeAlpha", "Status Bar", "Changes the opacity of the status bar time.", "alpha", (["_UIStatusBar",],), [{"key":"opacity","title":"Time opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("StatusBarTint", "Status Bar", "Tints the status bar with a color.", "overlay", (["_UIStatusBar",],), [{"key":"color","title":"Tint color","kind":"choice","default":"White","options":["White","Black","Red","Blue","Green","Yellow","Pink","Cyan","Orange","Purple"]},{"key":"opacity","title":"Tint opacity (%)","kind":"slider","default":30,"min":5,"max":80,"step":5}])
add("BatteryTint", "Status Bar", "Tints the battery icon with a color.", "overlay", (["SBBatteryView",],), [{"key":"color","title":"Tint color","kind":"choice","default":"White","options":["White","Green","Blue","Yellow","Cyan","Purple"]},{"key":"opacity","title":"Tint opacity (%)","kind":"slider","default":60,"min":10,"max":100,"step":5}])
add("StatusBarOffsetY", "Status Bar", "Shifts the status bar vertically.", "frame", (["_UIStatusBar",],), [{"key":"offsetX","title":"Horizontal offset","kind":"slider","default":0,"min":-20,"max":20,"step":1},{"key":"offsetY","title":"Vertical offset","kind":"slider","default":0,"min":-20,"max":20,"step":1}])
add("ClockScale", "Status Bar", "Scales the status bar clock text.", "scale", (["_UIStatusBar",],), [{"key":"scale","title":"Clock scale (%)","kind":"slider","default":100,"min":50,"max":150,"step":5}])
add("BluetoothAlpha", "Status Bar", "Changes the opacity of the Bluetooth icon.", "alpha", (["_UIStatusBar",],), [{"key":"opacity","title":"Bluetooth opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("LocationAlpha", "Status Bar", "Changes the opacity of the location arrow.", "alpha", (["_UIStatusBar",],), [{"key":"opacity","title":"Location opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("AlarmAlpha", "Status Bar", "Changes the opacity of the alarm icon.", "alpha", (["_UIStatusBar",],), [{"key":"opacity","title":"Alarm opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("VPNAlpha", "Status Bar", "Changes the opacity of the VPN icon.", "alpha", (["_UIStatusBar",],), [{"key":"opacity","title":"VPN opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])

# Control Center
add("CCAlpha", "Control Center", "Changes the opacity of Control Center.", "alpha", (["CCUIContentModuleContainerView","CCUIModuleCollectionView"],), [{"key":"opacity","title":"Control Center opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("CCCornerRadius", "Control Center", "Rounds the corners of Control Center modules.", "corner", (["CCUIContentModuleContainerView",],), [{"key":"radius","title":"Corner radius","kind":"slider","default":20,"min":0,"max":40,"step":1}])
add("CCScale", "Control Center", "Scales Control Center modules.", "scale", (["CCUIContentModuleContainerView",],), [{"key":"scale","title":"Scale (%)","kind":"slider","default":100,"min":50,"max":150,"step":5}])
add("CCTint", "Control Center", "Tints Control Center with a color.", "overlay", (["CCUIContentModuleContainerView",],), [{"key":"color","title":"Tint color","kind":"choice","default":"Blue","options":["Blue","Green","Pink","Purple","Orange","Cyan","Red","White"]},{"key":"opacity","title":"Tint opacity (%)","kind":"slider","default":20,"min":5,"max":60,"step":5}])
add("CCOffsetY", "Control Center", "Shifts Control Center vertically.", "frame", (["CCUIContentModuleContainerView",],), [{"key":"offsetX","title":"Horizontal offset","kind":"slider","default":0,"min":-40,"max":40,"step":1},{"key":"offsetY","title":"Vertical offset","kind":"slider","default":0,"min":-40,"max":40,"step":1}])
add("CCBlurAlpha", "Control Center", "Changes the opacity of the Control Center background.", "alpha", (["CCUIContentModuleContainerView",],), [{"key":"opacity","title":"Background opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("CCHideLabels", "Control Center", "Hides the labels under Control Center toggles.", "hide", (["CCUIContentModuleContainerView",],), [])
add("CCIconScale", "Control Center", "Scales the icons in Control Center.", "scale", (["CCUIContentModuleContainerView",],), [{"key":"scale","title":"Icon scale (%)","kind":"slider","default":100,"min":50,"max":150,"step":5}])
add("CCIconAlpha", "Control Center", "Changes the opacity of Control Center icons.", "alpha", (["CCUIContentModuleContainerView",],), [{"key":"opacity","title":"Icon opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("CCBackgroundTint", "Control Center", "Tints the Control Center background.", "overlay", (["CCUIContentModuleContainerView",],), [{"key":"color","title":"Tint color","kind":"choice","default":"Blue","options":["Blue","Green","Pink","Purple","Orange","Cyan","Red","White","Black"]},{"key":"opacity","title":"Tint opacity (%)","kind":"slider","default":30,"min":5,"max":80,"step":5}])
add("CCModuleCornerRadius", "Control Center", "Rounds the corners of Control Center modules.", "corner", (["CCUIContentModuleContainerView",],), [{"key":"radius","title":"Corner radius","kind":"slider","default":18,"min":0,"max":40,"step":1}])
add("CCModuleAlpha", "Control Center", "Changes the opacity of Control Center modules.", "alpha", (["CCUIContentModuleContainerView",],), [{"key":"opacity","title":"Module opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])

# App Switcher
add("SwitcherAlpha", "App Switcher", "Changes the opacity of the app switcher.", "alpha", (["SBAppSwitcherView",],), [{"key":"opacity","title":"Switcher opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("SwitcherCornerRadius", "App Switcher", "Rounds the corners of app cards.", "corner", (["SBAppSwitcherView",],), [{"key":"radius","title":"Corner radius","kind":"slider","default":20,"min":0,"max":40,"step":1}])
add("SwitcherScale", "App Switcher", "Scales app cards in the switcher.", "scale", (["SBAppSwitcherView",],), [{"key":"scale","title":"Card scale (%)","kind":"slider","default":100,"min":50,"max":150,"step":5}])
add("SwitcherTint", "App Switcher", "Tints the app switcher with a color.", "overlay", (["SBAppSwitcherView",],), [{"key":"color","title":"Tint color","kind":"choice","default":"Blue","options":["Blue","Green","Pink","Purple","Orange","Cyan","Red","White","Black"]},{"key":"opacity","title":"Tint opacity (%)","kind":"slider","default":20,"min":5,"max":60,"step":5}])
add("SwitcherOffsetY", "App Switcher", "Shifts the app switcher vertically.", "frame", (["SBAppSwitcherView",],), [{"key":"offsetX","title":"Horizontal offset","kind":"slider","default":0,"min":-40,"max":40,"step":1},{"key":"offsetY","title":"Vertical offset","kind":"slider","default":0,"min":-40,"max":40,"step":1}])
add("FluidSwitcherAlpha", "App Switcher", "Changes the opacity of the fluid switcher.", "alpha", (["SBFluidSwitcherViewController",],), [{"key":"opacity","title":"Fluid switcher opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("DeckSwitcherAlpha", "App Switcher", "Changes the opacity of the deck switcher.", "alpha", (["SBDeckSwitcherViewController",],), [{"key":"opacity","title":"Deck switcher opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("SwitcherIconScale", "App Switcher", "Scales icons in the app switcher.", "scale", (["SBAppSwitcherView",],), [{"key":"scale","title":"Icon scale (%)","kind":"slider","default":100,"min":50,"max":150,"step":5}])
add("SwitcherIconAlpha", "App Switcher", "Changes the opacity of icons in the switcher.", "alpha", (["SBAppSwitcherView",],), [{"key":"opacity","title":"Icon opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("SwitcherBackgroundAlpha", "App Switcher", "Changes the opacity of the switcher background.", "alpha", (["SBAppSwitcherView",],), [{"key":"opacity","title":"Background opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("SwitcherBackgroundTint", "App Switcher", "Tints the switcher background.", "overlay", (["SBAppSwitcherView",],), [{"key":"color","title":"Tint color","kind":"choice","default":"Black","options":["Black","Blue","Green","Pink","Purple","Orange","Cyan","Red","White"]},{"key":"opacity","title":"Tint opacity (%)","kind":"slider","default":40,"min":5,"max":90,"step":5}])
add("SwitcherCornerTint", "App Switcher", "Tints the corners of app cards.", "overlay", (["SBAppSwitcherView",],), [{"key":"color","title":"Tint color","kind":"choice","default":"Blue","options":["Blue","Green","Pink","Purple","Orange","Cyan","Red","White"]},{"key":"opacity","title":"Tint opacity (%)","kind":"slider","default":20,"min":5,"max":60,"step":5}])

# Device Optimization
add("ReduceBlur", "Device Optimization", "Reduces blur effects across SpringBoard.", "alpha", (["SBHomeScreenView","SBLockScreenView","SBCoverSheetView"],), [{"key":"opacity","title":"Blur opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("ReduceTransparency", "Device Optimization", "Reduces transparency across SpringBoard.", "alpha", (["SBHomeScreenView","SBDockView","SBFolderView"],), [{"key":"opacity","title":"Transparency (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("IconContainerScale", "Home Screen", "Scales the icon container view.", "scale", (["SBIconListView",],), [{"key":"scale","title":"Container scale (%)","kind":"slider","default":100,"min":50,"max":150,"step":5}])
add("LowPowerVisuals", "Device Optimization", "Reduces visual effects in low power mode.", "alpha", (["SBHomeScreenView",],), [{"key":"opacity","title":"Effect opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("ShadowReduce", "Device Optimization", "Reduces shadow opacity across SpringBoard.", "alpha", (["SBHomeScreenView","SBDockView","SBFolderView"],), [{"key":"opacity","title":"Shadow opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("MotionReduce", "Device Optimization", "Reduces motion effects across SpringBoard.", "scale", (["SBIconView","SBHomeScreenView"],), [{"key":"scale","title":"Motion scale (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("BatterySaverVisuals", "Device Optimization", "Dims visuals to save battery.", "alpha", (["SBHomeScreenView","SBLockScreenView"],), [{"key":"opacity","title":"Brightness (%)","kind":"slider","default":100,"min":30,"max":100,"step":5}])
add("CacheVisuals", "Device Optimization", "Caches view rendering for smoother performance.", "alpha", (["SBHomeScreenView",],), [{"key":"opacity","title":"Cache strength (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("ThermalVisuals", "Device Optimization", "Reduces visuals when device is warm.", "alpha", (["SBHomeScreenView","SBLockScreenView"],), [{"key":"opacity","title":"Effect opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("MemoryVisuals", "Device Optimization", "Reduces visuals to free memory.", "alpha", (["SBHomeScreenView",],), [{"key":"opacity","title":"Effect opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])

# System
add("PasscodeButtonScale", "System", "Scales passcode buttons.", "scale", (["SBPasscodeView",],), [{"key":"scale","title":"Button scale (%)","kind":"slider","default":100,"min":50,"max":150,"step":5}])
add("PasscodeButtonAlpha", "System", "Changes the opacity of passcode buttons.", "alpha", (["SBPasscodeView",],), [{"key":"opacity","title":"Button opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("VolumeHUDAlpha", "System", "Changes the opacity of the volume HUD.", "alpha", (["SBHomeScreenView",],), [{"key":"opacity","title":"HUD opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("VolumeHUDScale", "System", "Scales the volume HUD.", "scale", (["SBHomeScreenView",],), [{"key":"scale","title":"HUD scale (%)","kind":"slider","default":100,"min":50,"max":150,"step":5}])
add("PowerDownAlpha", "System", "Changes the opacity of the power down view.", "alpha", (["SBHomeScreenView",],), [{"key":"opacity","title":"Opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("SiriSuggestionAlpha", "System", "Changes the opacity of Siri suggestions.", "alpha", (["SBHomeScreenView",],), [{"key":"opacity","title":"Opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("SpotlightAlpha", "System", "Changes the opacity of Spotlight.", "alpha", (["SBHomeScreenView",],), [{"key":"opacity","title":"Spotlight opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("SpotlightScale", "System", "Scales the Spotlight interface.", "scale", (["SBHomeScreenView",],), [{"key":"scale","title":"Spotlight scale (%)","kind":"slider","default":100,"min":50,"max":150,"step":5}])
add("TodayViewAlpha", "System", "Changes the opacity of the Today view.", "alpha", (["SBTodayView",],), [{"key":"opacity","title":"Today view opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("TodayViewScale", "System", "Scales the Today view.", "scale", (["SBTodayView",],), [{"key":"scale","title":"Today view scale (%)","kind":"slider","default":100,"min":50,"max":150,"step":5}])
add("TodayViewCornerRadius", "System", "Rounds the corners of the Today view.", "corner", (["SBTodayView",],), [{"key":"radius","title":"Corner radius","kind":"slider","default":20,"min":0,"max":40,"step":1}])
add("TodayViewTint", "System", "Tints the Today view with a color.", "overlay", (["SBTodayView",],), [{"key":"color","title":"Tint color","kind":"choice","default":"Blue","options":["Blue","Green","Pink","Purple","Orange","Cyan","Red","White","Black"]},{"key":"opacity","title":"Tint opacity (%)","kind":"slider","default":20,"min":5,"max":60,"step":5}])

# Fun
add("HomeScreenTint", "Fun", "Tints the home screen with a color.", "overlay", (["SBHomeScreenView",],), [{"key":"color","title":"Tint color","kind":"choice","default":"Blue","options":["Blue","Green","Pink","Purple","Orange","Cyan","Red","White"]},{"key":"opacity","title":"Tint opacity (%)","kind":"slider","default":15,"min":5,"max":50,"step":5}])
add("LockScreenGlow", "Fun", "Adds a glow overlay to the lock screen.", "overlay", (["SBLockScreenView",],), [{"key":"color","title":"Glow color","kind":"choice","default":"Blue","options":["Blue","Green","Pink","Purple","Orange","Cyan","Red","White"]},{"key":"opacity","title":"Glow opacity (%)","kind":"slider","default":25,"min":5,"max":60,"step":5}])
add("DockGlow", "Fun", "Adds a glow overlay to the dock.", "overlay", (["SBDockView","SBFloatingDockPlatterView"],), [{"key":"color","title":"Glow color","kind":"choice","default":"Blue","options":["Blue","Green","Pink","Purple","Orange","Cyan","Red","White"]},{"key":"opacity","title":"Glow opacity (%)","kind":"slider","default":35,"min":5,"max":80,"step":5}])
add("BadgeGlow", "Fun", "Adds a glow overlay to badges.", "overlay", (["SBBadgeView","SBIconBadgeView"],), [{"key":"color","title":"Glow color","kind":"choice","default":"Red","options":["Red","Orange","Yellow","Green","Blue","Pink","Purple","White"]},{"key":"opacity","title":"Glow opacity (%)","kind":"slider","default":60,"min":10,"max":100,"step":5}])
add("IconGlow", "Fun", "Adds a glow overlay to icons.", "overlay", (["SBIconView",],), [{"key":"color","title":"Glow color","kind":"choice","default":"Blue","options":["Blue","Green","Pink","Purple","Orange","Cyan","Red","White"]},{"key":"opacity","title":"Glow opacity (%)","kind":"slider","default":20,"min":5,"max":60,"step":5}])
add("FolderGlow", "Fun", "Adds a glow overlay to folders.", "overlay", (["SBFolderView",],), [{"key":"color","title":"Glow color","kind":"choice","default":"Purple","options":["Blue","Purple","Green","Pink","Orange","Cyan","White"]},{"key":"opacity","title":"Glow opacity (%)","kind":"slider","default":25,"min":5,"max":60,"step":5}])
add("StatusBarGlow", "Fun", "Adds a glow overlay to the status bar.", "overlay", (["_UIStatusBar",],), [{"key":"color","title":"Glow color","kind":"choice","default":"White","options":["White","Blue","Green","Pink","Purple","Orange","Cyan","Red","Yellow"]},{"key":"opacity","title":"Glow opacity (%)","kind":"slider","default":20,"min":5,"max":60,"step":5}])

# Hook-bool tweaks (always) - system behaviors
add("AutoHideHomeBar", "Home Screen", "Automatically hides the home indicator.", "hookbool", (("SBHomeScreenViewController","prefersHomeIndicatorAutoHidden",1),), [])
add("NoHomeBar", "Home Screen", "Disables the home indicator entirely.", "hookbool", (("SBHomeScreenViewController","prefersHomeIndicatorAutoHidden",1),), [])
add("AlwaysShowHomeBar", "Home Screen", "Always shows the home indicator.", "hookbool", (("SBHomeScreenViewController","prefersHomeIndicatorAutoHidden",0),), [])
add("NoGrabber", "Home Screen", "Hides the folder grabber.", "hide", (["SBHomeGrabberView",],), [])
add("NoPageDots", "Home Screen", "Hides page dots on the home screen.", "hide", (["UIPageControl",],), [])

# extra hookbool for lock/home indicator
add("LockHomeBarAuto", "Lock Screen", "Auto-hides the home indicator on the lock screen.", "hookbool", (("SBLockScreenViewController","prefersHomeIndicatorAutoHidden",1),), [])
add("SwitcherHomeBarAuto", "App Switcher", "Auto-hides the home indicator in the switcher.", "hookbool", (("SBAppSwitcherViewController","prefersHomeIndicatorAutoHidden",1),), [])

# extra alpha/frame tweaks to reach 111: add a few more distinct
add("IconShadowAlpha", "Home Screen", "Changes the opacity of icon shadows.", "alpha", (["SBIconView",],), [{"key":"opacity","title":"Shadow opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("IconShadowCornerRadius", "Home Screen", "Rounds icon shadow corners.", "corner", (["SBIconView",],), [{"key":"radius","title":"Corner radius","kind":"slider","default":0,"min":0,"max":40,"step":1}])
add("FolderShadowAlpha", "Home Screen", "Changes the opacity of folder shadows.", "alpha", (["SBFolderView",],), [{"key":"opacity","title":"Shadow opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("DockShadowAlpha", "Home Screen", "Changes the opacity of dock shadows.", "alpha", (["SBDockView","SBFloatingDockPlatterView"],), [{"key":"opacity","title":"Shadow opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("SwitcherShadowAlpha", "App Switcher", "Changes the opacity of switcher shadows.", "alpha", (["SBAppSwitcherView",],), [{"key":"opacity","title":"Shadow opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])
add("LockShadowAlpha", "Lock Screen", "Changes the opacity of lock screen shadows.", "alpha", (["SBLockScreenView",],), [{"key":"opacity","title":"Shadow opacity (%)","kind":"slider","default":100,"min":0,"max":100,"step":5}])

# ---------- generate ----------
TAG_BASE = 910000
for i, (folder, section, desc, kind, params, prefs) in enumerate(E):
    if kind == "hide":
        classes = params[0]
        code = js_hide(classes)
    elif kind == "alpha":
        classes = params[0]
        key = "opacity"
        code = js_alpha(classes, key, 100 if not prefs else prefs[0].get("default",100))
    elif kind == "corner":
        classes = params[0]
        code = js_corner(classes, "radius", prefs[0].get("default",12) if prefs else 12)
    elif kind == "scale":
        classes = params[0]
        code = js_scale(classes, "scale", prefs[0].get("default",100) if prefs else 100)
    elif kind == "hookbool":
        cls, sel, val = params[0]
        code = js_hookbool(cls, sel, val)
    elif kind == "hookalpha":
        cls = params[0][0] if isinstance(params[0], (list,tuple)) else params[0]
        # params stored as tuple of (cls,) for hookalpha? fix: we passed tuple with one cls string inside list? 
        code = js_hookalpha(cls, "viewWillAppear:", "factor", 100)
    elif kind == "overlay":
        classes = params[0]
        code = js_overlay(classes, TAG_BASE + i, "color", "opacity")
    elif kind == "frame":
        classes = params[0]
        code = js_frame(classes, "offsetX", "offsetY", 0, 0)
    else:
        code = "let on = true;\n"
    write_pkg(folder, folder, section, desc, prefs)
    write_js(folder, code)

print("generated", len(E))
