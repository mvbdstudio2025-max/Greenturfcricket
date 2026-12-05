#!/usr/bin/env python3
"""Embeds assets/brand/green-turf-logo.png into assets/logo-data.js so the logo also works when index.html
is opened from disk (file://). Run from the project root:  python3 tools/embed-logo.py"""
import base64, pathlib
root = pathlib.Path(__file__).resolve().parent.parent
png = root / "assets/brand/green-turf-logo.png"
if not png.exists():
    raise SystemExit(f"Missing {png}. Download the logo PNG and save it there first.")
data = base64.b64encode(png.read_bytes()).decode()
(root / "assets/logo-data.js").write_text(f'window.GT_LOGO_DATA = "data:image/png;base64,{data}";\n')
print("Wrote assets/logo-data.js")
