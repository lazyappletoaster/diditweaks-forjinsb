let on = true;
hook("CAEmitterLayer", "setBirthRate:", (self, orig, rate) => orig(on ? 0 : rate));
hook("CAEmitterLayer", "setEmitterCells:", (self, orig, cells) => orig(on ? null : cells));
onSwitch(s => { on = s; });
