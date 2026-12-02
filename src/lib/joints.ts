import { Object3D, Quaternion, Vector3 } from "three";

/** A joint exported by sand3d: a GLB node named after the joint, with its description in `extras.s3d_joint`
 *  (axis in the parent's frame, Y up; revolute range in radians, prismatic range in metres). */
export type Joint = {
  name: string;
  node: Object3D;
  type: "revolute" | "continuous" | "prismatic" | "free";
  axis: Vector3;
  q0: Quaternion;
  p0: Vector3;
  lower: number;
  upper: number;
  /** world scale of the node's parent (sand3d writes millimetres under a 0.001 root) */
  unit: number;
  mimic?: { joint: string; multiplier: number };
};
export type Joints = Record<string, Joint>;

type Extras = {
  name?: string;
  type: Joint["type"];
  axis?: [number, number, number];
  lower?: number;
  upper?: number;
  mimic?: { joint: string; multiplier: number };
};

export function collectJoints(root: Object3D): Joints {
  const joints: Joints = {};
  root.updateMatrixWorld(true);
  root.traverse((o) => {
    const j = o.userData?.s3d_joint as Extras | undefined;
    if (!j) return;
    const ws = new Vector3();
    (o.parent ?? o).getWorldScale(ws);
    const name = j.name ?? o.name;
    joints[name] = {
      name,
      node: o,
      type: j.type,
      axis: new Vector3(...(j.axis ?? [0, 1, 0])).normalize(),
      q0: o.quaternion.clone(),
      p0: o.position.clone(),
      lower: j.lower ?? -Infinity,
      upper: j.upper ?? Infinity,
      unit: ws.x || 1,
      mimic: j.mimic,
    };
  });
  return joints;
}

const _q = new Quaternion();

/** Pose a joint at `value` (radians or metres) relative to the pose it was exported in. Followers (mimic) move with it. */
export function setJoint(joints: Joints, name: string, value: number) {
  const j = joints[name];
  if (!j) return;
  const v = Math.min(j.upper, Math.max(j.lower, value));
  if (j.type === "prismatic") j.node.position.copy(j.p0).addScaledVector(j.axis, v / j.unit);
  else j.node.quaternion.copy(_q.setFromAxisAngle(j.axis, v)).multiply(j.q0);
  for (const f of Object.values(joints)) if (f.mimic?.joint === name) setJoint(joints, f.name, v * f.mimic.multiplier);
}
