#!/usr/bin/env python3
"""Build source/ into a jinsb source (public/repo.json + packages + icons).

    python3 tools/build_source.py              # writes public/
    python3 tools/build_source.py --inline out.json
"""
import argparse
import base64
import hashlib
import json
import os
import re
import shutil
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SOURCE = os.path.join(ROOT, "source")
KINDS = {"switch", "slider", "text", "choice", "note"}
INDEX = ("id", "name", "version", "author", "description", "section", "only", "app")


def die(message):
    sys.exit("build_source: " + message)


def load(path):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except Exception as e:
        die(f"{path}: {e}")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("-o", "--out", default=ROOT)
    ap.add_argument("--inline")
    args = ap.parse_args()

    src = load(os.path.join(SOURCE, "source.json"))
    if not isinstance(src.get("name"), str):
        die('source.json needs "name"')
    tweaks_dir = os.path.join(SOURCE, "tweaks")
    packages = []
    seen = set()
    for name in sorted(os.listdir(tweaks_dir)) if os.path.isdir(tweaks_dir) else []:
        folder = os.path.join(tweaks_dir, name)
        pkg_path = os.path.join(folder, "package.json")
        if not os.path.isfile(pkg_path):
            continue
        pkg = load(pkg_path)
        for key in ("id", "name", "version"):
            if not isinstance(pkg.get(key), str) or not pkg[key]:
                die(f'{name}/package.json needs "{key}" (text)')
        if not re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._-]{0,99}", pkg["id"]):
            die(f'{name}: bad "id"')
        if pkg["id"] in seen:
            die(f'{name}: id {pkg["id"]} is used twice')
        seen.add(pkg["id"])
        if pkg.get("only") not in (None, "duo", "bar"):
            die(f'{name}: "only" must be "duo" or "bar"')
        if "app" in pkg and not (isinstance(pkg["app"], str) and re.fullmatch(r"[A-Za-z0-9.-]+", pkg["app"])):
            die(f'{name}: bad "app"')
        js_path = os.path.join(folder, "tweak.js")
        if not os.path.isfile(js_path):
            die(f"{name}: no tweak.js")
        for row in pkg.get("prefs", []):
            if row.get("kind") not in KINDS:
                die(f"{name}: setting needs a valid kind")
            if row["kind"] != "note" and not row.get("key"):
                die(f'{name}: setting needs "key"')
        icon_path = os.path.join(folder, "icon.png")
        with open(js_path, encoding="utf-8") as f:
            script = f.read()
        packages.append((pkg, script, icon_path if os.path.isfile(icon_path) else None))
    if not packages:
        die("no tweak found in source/tweaks")

    src_icon = os.path.join(SOURCE, src.get("icon", "icon.png"))

    if args.inline:
        repo = {"name": src["name"], "description": src.get("description", ""), "packages": []}
        if os.path.isfile(src_icon):
            repo["iconData"] = base64.b64encode(open(src_icon, "rb").read()).decode()
        for pkg, script, icon in packages:
            entry = {k: pkg[k] for k in INDEX if k in pkg}
            entry["prefs"] = pkg.get("prefs", [])
            entry["script"] = script
            if icon:
                entry["iconData"] = base64.b64encode(open(icon, "rb").read()).decode()
            repo["packages"].append(entry)
        with open(args.inline, "w", encoding="utf-8") as f:
            json.dump(repo, f, ensure_ascii=False, indent=1)
        print(f'{args.inline}: {len(packages)} tweak(s)')
        return

    out = args.out
    if os.path.abspath(out) == os.path.abspath(ROOT):
        # Write next to the source files: remove only old build output.
        for name in ("packages", "icons"):
            path = os.path.join(out, name)
            if os.path.isdir(path):
                shutil.rmtree(path)
        for name in ("repo.json", "icon.png"):
            path = os.path.join(out, name)
            if os.path.isfile(path):
                os.remove(path)
    elif os.path.isdir(out):
        shutil.rmtree(out)
    os.makedirs(os.path.join(out, "packages"), exist_ok=True)
    os.makedirs(os.path.join(out, "icons"), exist_ok=True)
    repo = {"name": src["name"], "description": src.get("description", ""), "packages": []}
    if os.path.isfile(src_icon):
        shutil.copyfile(src_icon, os.path.join(out, "icon.png"))
        repo["icon"] = "icon.png"
    for pkg, script, icon in packages:
        body = {k: pkg[k] for k in INDEX if k in pkg}
        body["prefs"] = pkg.get("prefs", [])
        body["script"] = script
        data = json.dumps(body, ensure_ascii=False, indent=1).encode("utf-8")
        rel = f'packages/{pkg["id"]}-{pkg["version"]}.json'
        with open(os.path.join(out, rel), "wb") as f:
            f.write(data)
        entry = {k: pkg[k] for k in INDEX if k in pkg}
        entry["file"] = rel
        entry["sha256"] = hashlib.sha256(data).hexdigest()
        if icon:
            shutil.copyfile(icon, os.path.join(out, "icons", pkg["id"] + ".png"))
            entry["icon"] = f'icons/{pkg["id"]}.png'
        repo["packages"].append(entry)
    with open(os.path.join(out, "repo.json"), "w", encoding="utf-8") as f:
        json.dump(repo, f, ensure_ascii=False, indent=1)
    print(f'{out}/repo.json: {len(packages)} tweak(s)')


if __name__ == "__main__":
    main()
