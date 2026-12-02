import { Color, Mesh, type MeshStandardMaterial, type Object3D } from "three";

const GLOW = new Color("#ff9d4d");

/** Warm emissive highlight on every standard material under `root` that does not already emit light. */
export function setGlow(root: Object3D, on: boolean, strength = 0.35) {
  root.traverse((o) => {
    const mesh = o as Mesh;
    if (!mesh.isMesh) return;
    for (const mat of Array.isArray(mesh.material) ? mesh.material : [mesh.material]) {
      const m = mat as MeshStandardMaterial;
      if (!m.emissive) continue;
      const saved = (m.userData.__glow ??= { c: m.emissive.clone(), i: m.emissiveIntensity });
      if (saved.c.r + saved.c.g + saved.c.b > 0.001) continue; // already a light source (screen, bulb, eyes)
      if (on) {
        m.emissive.copy(GLOW);
        m.emissiveIntensity = strength;
      } else {
        m.emissive.copy(saved.c);
        m.emissiveIntensity = saved.i;
      }
    }
  });
}

/** Open a link in a new tab the safe way. */
export function openExternal(url: string) {
  const a = document.createElement("a");
  a.href = url;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  document.body.appendChild(a);
  a.click();
  a.remove();
}

export function download(url: string, filename: string) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}
