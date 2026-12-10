import * as THREE from 'three';

const limits = [[-2.61, 3.05], [0, 3.66], [0, 3.66], [-1.57, 1.57], [-1.57, 1.57]];
const smooth = t => { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * smooth(t);
const v = a => new THREE.Vector3(...a);
const ink = new THREE.MeshStandardMaterial({ color: 0x484848, roughness: .8 });
const metal = new THREE.MeshStandardMaterial({ color: 0x858585, roughness: .65 });
const pale = new THREE.MeshStandardMaterial({ color: 0xb2b2b2, roughness: .8 });
const part = new THREE.MeshStandardMaterial({ color: 0xc73b32, roughness: .8 });

function box(parent, size, position, material = metal) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
  mesh.position.fromArray(position);
  parent.add(mesh);
  return mesh;
}

function cylinder(parent, radius, height, position, material = metal) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, 24), material);
  mesh.position.fromArray(position);
  parent.add(mesh);
  return mesh;
}

function tray(parent, x, z, width = .18, depth = .17) {
  box(parent, [width, .009, depth], [x, .005, z], pale);
  for (const sign of [-1, 1]) {
    box(parent, [width, .025, .01], [x, .018, z + sign * depth / 2], ink);
    box(parent, [.01, .025, depth], [x + sign * width / 2, .018, z], ink);
  }
}

export function makeTask(index, station) {
  const task = { index, station, source: [.00, .041, .20], destination: [.25, .041, .04], cache: [], errors: [] };
  const movingMaterial = part.clone();
  movingMaterial.transparent = true;
  task.material = movingMaterial;
  if (index === 0) {
    task.name = 'transfer a block';
    tray(station, .00, .20); tray(station, .25, .04);
    task.object = box(station, [.065, .065, .065], task.source, movingMaterial);
  } else if (index === 1) {
    task.name = 'stack blocks';
    task.source = [.17, .034, .18]; task.destination = [.01, .169, .11];
    box(station, [.15, .012, .14], [.01, .006, .11], ink);
    for (let n = 0; n < 2; n++) box(station, [.065, .065, .065], [.01, .039 + n * .065, .11], part);
    task.object = box(station, [.065, .065, .065], task.source, movingMaterial);
  } else if (index === 2) {
    task.name = 'insert a peg';
    task.source = [-.01, .062, .20]; task.destination = [.25, .077, .08];
    box(station, [.15, .055, .15], [.25, .0275, .08], ink);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.028, .008, 8, 24), pale);
    ring.rotation.x = Math.PI / 2; ring.position.set(.25, .06, .08); station.add(ring);
    task.object = cylinder(station, .018, .12, task.source, movingMaterial);
  } else if (index === 3) {
    task.name = 'rotate a part for inspection';
    task.source = [.10, .026, .20]; task.destination = [...task.source];
    tray(station, .10, .20, .23, .18);
    box(station, [.035, .23, .035], [.29, .115, -.04], ink);
    box(station, [.10, .07, .07], [.26, .23, -.04], pale);
    cylinder(station, .022, .035, [.235, .23, .005], ink).rotation.x = Math.PI / 2;
    task.object = box(station, [.115, .032, .065], task.source, movingMaterial);
    box(task.object, [.065, .004, .02], [0, .018, 0], ink);
  } else if (index === 4) {
    task.name = 'press a button';
    task.source = [.15, .112, .16]; task.destination = [...task.source];
    box(station, [.23, .08, .19], [.15, .04, .16], pale);
    cylinder(station, .055, .02, [.15, .09, .16], ink);
    task.button = cylinder(station, .034, .024, [.15, .112, .16], part);
    box(station, [.024, .01, .024], [.22, .086, .11], ink);
  } else {
    task.name = 'slide a part along a guide';
    task.source = [-.015, .032, .20]; task.destination = [.23, .032, .20];
    for (const z of [.143, .257]) box(station, [.40, .025, .014], [.13, .014, z], ink);
    box(station, [.014, .05, .13], [.34, .025, .20], ink);
    task.object = box(station, [.065, .06, .075], task.source, movingMaterial);
  }
  task.initialQuaternion = task.object?.quaternion.clone();
  return task;
}

function interpolate(keys, t) {
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) {
      const [a, from] = keys[i - 1], [b, to] = keys[i];
      return from.map((value, j) => mix(value, to[j], (t - a) / (b - a)));
    }
  }
  return keys.at(-1)[1];
}

export function taskState(task, t) {
  const {source:s, destination:d, index} = task;
  const high = point => [point[0], Math.max(.29, point[1] + .14), point[2]];
  let keys = [[0, high(s)], [.12, s], [.21, s], [.34, high(s)], [.52, high(d)], [.66, d], [.76, d], [.87, high(d)], [1, high(s)]];
  let roll = 0;
  if (index === 3) {
    const inspection = [.11, .30, .10];
    keys = [[0, high(s)], [.12, s], [.21, s], [.35, inspection], [.66, inspection], [.77, s], [.84, s], [1, high(s)]];
    if (t > .35 && t < .66) roll = Math.sin((t - .35) / .31 * Math.PI * 2) * .95;
  }
  if (index === 4) {
    const down = [s[0], s[1] - .018, s[2]];
    keys = [[0, high(s)], [.22, s], [.32, down], [.44, s], [.54, down], [.66, s], [.82, high(s)], [1, high(s)]];
    return { point: interpolate(keys, t), grip: .006, roll: 0, held: false };
  }
  if (index === 5) {
    const start = [s[0] - .05, .045, s[2]], end = [d[0] - .05, .045, d[2]];
    keys = [[0, high(start)], [.19, start], [.28, start], [.68, end], [.76, end], [.86, high(end)], [1, high(start)]];
    return { point: interpolate(keys, t), grip: .004, roll: 0, held: false };
  }
  const release = index === 3 ? .81 : .72;
  const held = t >= .18 && t < release;
  const grip = t < .12 ? .032 : t < .21 ? mix(.032, .006, (t - .12) / .09)
    : t < release ? .006 : mix(.006, .032, (t - release) / .06);
  return { point: interpolate(keys, t), grip, roll, held, release };
}

function applyAngles(arm, q) {
  q.forEach((angle, i) => arm.joints.get(`joint${i + 1}`).object.rotation.z = angle);
  arm.station.updateMatrixWorld(true);
}

function endpoint(arm) {
  const point = arm.tip.getWorldPosition(new THREE.Vector3());
  const direction = new THREE.Vector3(0, 0, 1).applyQuaternion(arm.tip.getWorldQuaternion(new THREE.Quaternion()));
  return [point.x, point.y, point.z, direction.x * .18, direction.y * .18, direction.z * .18];
}

function linearSolve(matrix, rhs) {
  const rows = matrix.map((row, i) => [...row, rhs[i]]);
  for (let i = 0; i < rhs.length; i++) {
    let pivot = i;
    for (let j = i + 1; j < rhs.length; j++) if (Math.abs(rows[j][i]) > Math.abs(rows[pivot][i])) pivot = j;
    [rows[i], rows[pivot]] = [rows[pivot], rows[i]];
    const scale = rows[i][i];
    if (Math.abs(scale) < 1e-12) return rhs.map(() => 0);
    for (let k = i; k <= rhs.length; k++) rows[i][k] /= scale;
    for (let j = 0; j < rhs.length; j++) if (j !== i) {
      const factor = rows[j][i];
      for (let k = i; k <= rhs.length; k++) rows[j][k] -= rows[i][k] * factor;
    }
  }
  return rows.map(row => row[rhs.length]);
}

function solvePose(arm, state, initial) {
  const target = arm.station.localToWorld(v(state.point));
  const radial = new THREE.Vector3(state.point[0] + .17, 0, state.point[2] + .11).normalize();
  const tilt = Math.max(0, Math.min(1.05, (state.point[1] - .075) * 4));
  const goal = [target.x, target.y, target.z, radial.x * Math.sin(tilt) * .18, -Math.cos(tilt) * .18, radial.z * Math.sin(tilt) * .18];
  const q = [...initial]; q[5] = state.roll;
  for (let iteration = 0; iteration < 48; iteration++) {
    applyAngles(arm, q);
    const current = endpoint(arm), error = goal.map((value, k) => value - current[k]);
    if (Math.hypot(...error) < .0005) break;
    const jacobian = Array.from({length: 6}, () => Array(5).fill(0));
    for (let joint = 0; joint < 5; joint++) {
      const perturbed = [...q]; perturbed[joint] += .0002;
      applyAngles(arm, perturbed);
      endpoint(arm).forEach((value, axis) => jacobian[axis][joint] = (value - current[axis]) / .0002);
    }
    const normal = Array.from({length: 5}, (_, r) => Array.from({length: 5}, (_, c) =>
      jacobian.reduce((sum, axis) => sum + axis[r] * axis[c], r === c ? .00012 : 0)));
    const rhs = Array.from({length: 5}, (_, r) => jacobian.reduce((sum, axis, k) => sum + axis[r] * error[k], 0));
    linearSolve(normal, rhs).forEach((delta, i) => {
      q[i] = Math.max(limits[i][0], Math.min(limits[i][1], q[i] + Math.max(-.18, Math.min(.18, delta))));
    });
  }
  applyAngles(arm, q);
  const actual = arm.tip.getWorldPosition(new THREE.Vector3());
  return {q, error: actual.distanceTo(target)};
}

export function animateTask(arm, frame, count) {
  const {task} = arm;
  const t = ((frame / count) + task.index * .075) % 1;
  const state = taskState(task, t);
  if (!task.cache[frame]) {
    const prior = task.cache[frame - 1]?.q || [0, 2.2, 1.2, -.6, 0, 0];
    task.cache[frame] = solvePose(arm, state, prior);
  }
  applyAngles(arm, task.cache[frame].q);
  arm.joints.get('left_finger').object.position.z = state.grip;
  arm.joints.get('right_finger').object.position.z = -state.grip;
  if (task.button) task.button.position.y = Math.min(.112, state.point[1]);
  if (!task.object) return;
  task.object.quaternion.copy(task.initialQuaternion);
  task.material.opacity = 1;
  if (task.index === 5) {
    const progress = smooth((t - .28) / .4);
    task.object.position.lerpVectors(v(task.source), v(task.destination), progress);
  } else if (state.held) {
    task.object.position.copy(arm.station.worldToLocal(arm.tip.getWorldPosition(new THREE.Vector3())));
    const up = new THREE.Vector3(0, 0, -1).applyQuaternion(arm.tip.getWorldQuaternion(new THREE.Quaternion()));
    task.object.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), up);
    task.object.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), state.roll));
  } else {
    task.object.position.fromArray(t < .18 ? task.source : task.destination);
  }
  // Fade only the reset between loops; carried parts always stay attached to the gripper.
  if (task.index !== 3 && t > .89) task.material.opacity = 1 - smooth((t - .89) / .09);
  if (task.index !== 3 && t < .07) task.material.opacity = smooth(t / .07);
}
