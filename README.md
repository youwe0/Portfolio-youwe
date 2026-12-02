# 3D portfolio room (Next.js + React Three Fiber + drei + Tailwind + sand3d)

A cozy room you walk into: click the door, then explore. Camera-focused (no walkable character), Tailwind for all HTML, models generated with **sand3d** and committed as GLBs.

## Run

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Make it yours

1. Edit **`src/data/profile.json`**: name, role, pitch, experience, projects, skills, certificates, links, mug emblem (`gear` or `thread`).
2. Replace **`public/resume.pdf`** with your resume.
3. If you changed skills/certificates (book spines) or the mug, regenerate the models (below).

## Regenerate the sand3d models (optional)

```bash
python3 -m venv .venv && source .venv/bin/activate     # Python 3.11 - 3.13
pip install -r requirements.txt                         # installs sand3d (bundles Blender's bpy)
python sand3d/build.py                                  # all models -> public/models/*.glb
python sand3d/build.py lamp mug                         # or only some
npm run models:compress                                 # optional Draco compression
python scripts/inspect_glb.py public/models/lamp.glb    # sizes + named joints
python scripts/render_glb.py out public/models/*.glb    # quick PNG previews
```
Every model is a parametric function (`build(width=..., color=...)`) in `sand3d/*.py`. Joints are named and read from the GLB node `extras.s3d_joint` by `src/lib/joints.ts`.

## Creative objects (what they do)

| Model | sand3d verbs | Joints / interaction |
|---|---|---|
| door | box, knurl | `door_hinge`: click opens the door, camera walks in |
| desk | box, knurl | `drawer_slide` (prismatic): drawer opens for Contact |
| monitor | extrude, box | `monitor_tilt`: leans on hover, levels when zoomed |
| keyboard | grid, box | keys generated with `grid()` |
| mug | revolve, torus, gear/thread | role emblem from `profile.mug.emblem`; steam in the scene |
| lamp | box, sphere, revolve | `lamp_arm`, `lamp_elbow`, `lamp_head`: click toggles light and folds the arm |
| bookshelf | box | `book_<i>` generated from skills + certificates; click a book |
| clock | tube, ring, box | `hour_hand`, `minute_hand`, `second_hand` driven by real time |
| robot | extrude, gear, thread | `robot_head` looks around, `robot_arm` waves on click |
| gears | gear | `gear_big` + `gear_small` (mimic): meshing gear train, click to spin |
| radio | grid, knurl, thread | `dial_knob`: click toggles the ambient music |
| plaques | text, extrude | LinkedIn / GitHub, glow on hover, open in a new tab |
| bike | torus, extrude, cylinder | outside the door: click = headlight + beam + exhaust smoke, click again = off |
| plant, trophy | revolve, scale, ring, text | plant shakes on click |

Also in r3f: bean bag + gaming table (click for hobbies, edit `hobbies` in profile.json), sleeping cat, window with real-time day/night light, floating dust, posters, rug, resume paper (downloads `/resume.pdf`), muted-by-default WebAudio ambient pad.

## Quality, accessibility, SEO

- `Canvas` is loaded with `dynamic(..., { ssr: false })` + `Suspense` + a Tailwind loader (`useProgress`).
- Adaptive DPR, soft shadows (off on phones), parallax off on touch.
- A plain-Tailwind **simple version** shows when WebGL fails, `prefers-reduced-motion` is set, or via the "View simple version" button. It is always in the DOM (visually hidden while 3D is shown) so crawlers and screen readers get the real text. Metadata, Open Graph and JSON-LD are in `src/app/`.
- Esc or Back always returns to the overview.

## Deploy

Push to GitHub and import in Vercel. No Python runs at build time; the `.glb` files are committed.
