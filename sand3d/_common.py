"""Shared helpers for the sand3d programs. Units are millimetres; export() converts to metres."""
import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
PROFILE = json.loads((ROOT / "src" / "data" / "profile.json").read_text(encoding="utf-8"))
