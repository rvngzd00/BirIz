import * as T from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

// A teaching model of the five layers in Diagram. Coordinates are arbitrary.
function buildModels() {
  const cut = new T.Group(),
    windowFrame = new T.Group();
  const groups = Array.from({ length: 5 }, () => new T.Group());
  cut.add(...groups);
  const materials = [0x697b88, 0x40525e, 0x87c9e6, 0x191f24, 0xab7242].map(
    (color, i) =>
      new T.MeshStandardMaterial({
        color,
        metalness: i < 2 ? 0.55 : 0.04,
        roughness: i < 2 ? 0.34 : 0.63,
        transparent: i === 2,
        opacity: i === 2 ? 0.46 : 1,
        depthWrite: i !== 2,
        side: T.DoubleSide,
      }),
  );
  const line = new T.LineBasicMaterial({
    color: 0x182633,
    transparent: true,
    opacity: 0.42,
  });
  function add(parent, geo, x, y, z, id) {
    const mesh = new T.Mesh(geo, materials[id]);
    mesh.position.set(x, y, z);
    const edges = new T.LineSegments(new T.EdgesGeometry(geo, 23), line);
    mesh.add(edges);
    parent.add(mesh);
  }
  function profile(id, x, y, w, h, wall = 0) {
    const shape = new T.Shape();
    function rect(path, inset) {
      path.moveTo(inset, inset);
      path.lineTo(w - inset, inset);
      path.lineTo(w - inset, h - inset);
      path.lineTo(inset, h - inset);
      path.closePath();
    }
    rect(shape, 0);
    if (wall) {
      const hole = new T.Path();
      rect(hole, wall);
      shape.holes.push(hole);
    }
    const geo = new T.ExtrudeGeometry(shape, {
      depth: 120,
      bevelThickness: 0.45,
      bevelSize: 0.45,
      bevelSegments: 2,
    });
    geo.scale(0.01, 0.01, 0.01);
    add(groups[id], geo, (x - 235) / 100, (165 - y - h) / 100, -0.6, id);
  }
  profile(0, 104, 237, 80, 67, 6);
  profile(0, 257, 237, 90, 67, 6);
  profile(0, 104, 189, 9, 48);
  profile(0, 347, 286, 23, 18, 4);
  profile(0, 361, 214, 9, 72);
  profile(1, 145, 111, 40, 52, 5);
  profile(1, 145, 163, 60, 62, 6);
  profile(1, 262, 164, 54, 61, 6);
  profile(1, 278, 112, 38, 52, 5);
  profile(2, 200, 25, 12, 130);
  profile(2, 250, 25, 12, 130);
  profile(3, 185, 117, 15, 14);
  profile(3, 262, 117, 16, 14);
  profile(3, 113, 207, 32, 10);
  profile(3, 280, 225, 24, 12);
  profile(3, 149, 225, 12, 12);
  profile(3, 216, 155, 28, 8);
  for (const y of [247, 287]) profile(4, 184, y, 73, 7);
  for (const y of [173, 210]) profile(4, 205, y, 57, 7);
  const pivot = new T.Group();
  pivot.position.x = -1.05;
  windowFrame.add(pivot);
  function border(parent, w, h, s, z, id, cx) {
    for (const sign of [-1, 1]) {
      add(
        parent,
        new T.BoxGeometry(w, s, 0.16),
        cx,
        (sign * (h - s)) / 2,
        z,
        id,
      );
      add(
        parent,
        new T.BoxGeometry(s, h - s * 2, 0.16),
        cx + (sign * (w - s)) / 2,
        0,
        z,
        id,
      );
    }
  }
  border(windowFrame, 2.4, 2.9, 0.14, 0, 0, 0);
  border(pivot, 2.1, 2.6, 0.11, 0.08, 1, 1.05);
  add(pivot, new T.BoxGeometry(1.88, 2.38, 0.05), 1.05, 0, 0.08, 2);
  add(pivot, new T.BoxGeometry(0.07, 0.38, 0.085), 2.045, 0.04, 0.205, 1);
  const anchors = [
    [-0.92, -1.03, 0.62],
    [0.62, -0.25, 0.62],
    [-0.29, 1, 0.62],
    [0.35, 0.4, 0.62],
    [-0.15, -0.88, 0.62],
  ];

  const points = anchors.map((a, i) => [groups[i], new T.Vector3(...a)]);
  const windows = [
    [windowFrame, new T.Vector3(-1.14, 0.2, 0.1)],
    [pivot, new T.Vector3(2.04, 0.55, 0.18)],
    [pivot, new T.Vector3(1, 0.08, 0.14)],
  ];
  // A separate generic two-track opening study, with lift before translation.
  const track = new T.Group(),
    panel = new T.Group();
  track.add(panel);
  border(track, 3.54, 2.52, 0.11, 0, 0, 0);
  border(track, 3.54, 2.52, 0.11, 0.18, 0, 0);
  border(track, 1.66, 2.28, 0.09, 0, 0, 0.83);
  border(panel, 1.66, 2.23, 0.09, 0.18, 1, 0);
  add(track, new T.BoxGeometry(1.48, 2.1, 0.04), 0.83, 0, 0, 2);
  add(panel, new T.BoxGeometry(1.48, 2.05, 0.04), 0, 0, 0.18, 2);
  add(panel, new T.BoxGeometry(0.04, 0.32, 0.06), -0.78, 0, 0.3, 1);
  const sliding = [
    [track, new T.Vector3(1.7, -0.5, 0.18)],
    [panel, new T.Vector3(-0.78, 0.5, 0.28)],
    [panel, new T.Vector3(0, 0, 0.18)],
  ];
  const displacement = [
    [-0.28, -0.48, 0],
    [0.33, 0.16, 0],
    [0, 0.78, 0],
    [0.48, 0.46, 0.74],
    [0, -0.08, 0.87],
  ];
  return {
    cut,
    track,
    panel,
    sliding,
    windowFrame,
    materials,
    pivot,
    points,
    windows,
    groups,
    displacement,
  };
}

export function createScene(host, fail, onRotate) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", {
    antialias: true,
    alpha: true,
    failIfMajorPerformanceCaveat: false,
  });
  if (!context) throw Error("WebGL2 unavailable");
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  canvas.addEventListener("webglcontextlost", fail);
  canvas.setAttribute("aria-hidden", "true");
  host.appendChild(canvas);
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-2, 2, 2, -2, 0.1, 80);
  const controls = new OrbitControls(camera, canvas);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const m = buildModels();
  const key = new T.DirectionalLight(0xfff5e6, 3.8);
  key.position.set(4, 6, 5);
  const rim = new T.DirectionalLight(0xd0eaff, 3);
  rim.position.set(-5, 3, -4);
  scene.add(
    m.cut,
    m.track,
    m.windowFrame,
    key,
    rim,
    new T.HemisphereLight(0xf3faff, 0x9ca7b1, 2.2),
  );
  const home = new T.Vector3(4.2, 3.3, 8),
    goal = home.clone(),
    center = new T.Vector3(),
    v = new T.Vector3();
  camera.position.copy(home);
  controls.enableDamping = !reduced.matches;
  controls.dampingFactor = 0.12;
  controls.minZoom = 0.65;
  controls.maxZoom = 3.4;
  controls.autoRotateSpeed = 0.65;
  let dirty = true;
  let opened = 0,
    apart = false,
    amount = 0,
    tween = true,
    targetZoom = 1,
    index = -1,
    frame,
    visible = true,
    last = 0;
  function rotate(enabled) {
    controls.autoRotate = enabled;
    onRotate(enabled);
  }
  function stop() {
    tween = false;
    rotate(false);
  }
  controls.addEventListener("start", stop);
  controls.addEventListener("change", () => {
    dirty = true;
  });
  function respectMotion() {
    controls.enableDamping = !reduced.matches;
    if (reduced.matches) rotate(false);
  }
  reduced.addEventListener("change", respectMotion);
  function resize() {
    dirty = true;
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, w < 600 ? 1.25 : 1.75));
    renderer.setSize(w, h, false);
    const half = 2.05 * Math.max(1, h / w);
    camera.top = half;
    camera.bottom = -half;
    camera.left = (-half * w) / h;
    camera.right = -camera.left;
    camera.updateProjectionMatrix();
  }
  const size = new ResizeObserver(resize);
  size.observe(host);
  resize();
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  });
  observer.observe(host);
  function aim() {
    dirty = true;
    tween = true;
    rotate(false);
  }
  function reset(mode) {
    opened = mode;
    home.x = mode === 1 ? -4.2 : 4.2;
    m.cut.visible = mode === 0;
    m.windowFrame.visible = mode === 1;
    m.track.visible = mode === 2;
    index = -1;
    apart = false;
    targetZoom = 1;
    center.set(0, 0, 0);
    goal.copy(home);
    m.materials.forEach((mat) => mat.emissive.set(0));
    aim();
  }
  reset(0);
  rotate(!reduced.matches);
  function draw(now) {
    frame = requestAnimationFrame(draw);
    if (!visible || document.hidden) return;
    if (now - last < 1000 / (host.clientWidth < 600 ? 30 : 60) - 1) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    if (!dirty && !tween && !controls.autoRotate && !controls.update(dt))
      return;
    dirty = false;
    const k = reduced.matches ? 1 : 1 - Math.exp(-7 * dt);
    const end = apart ? 1 : 0;
    amount += (end - amount) * k;
    if (Math.abs(amount - end) < 0.001) amount = end;
    else dirty = true;
    m.groups.forEach((g, i) =>
      g.position.fromArray(m.displacement[i]).multiplyScalar(amount),
    );
    m.pivot.rotation.y = -amount * 1.12;
    m.panel.position.x = -0.83 + Math.max(0, amount - 0.18) * 1.95;
    m.panel.position.y = -0.025 + Math.min(1, amount / 0.18) * 0.05;
    const anchors = opened === 2 ? m.sliding : opened ? m.windows : m.points;
    if (tween) {
      if (index >= 0) {
        const [parent, pos] = anchors[index];
        center.copy(pos);
        parent.localToWorld(center);
        center.multiplyScalar(0.62);
      }
      controls.target.lerp(center, k);
      camera.position.lerp(v.copy(goal).add(center), k);
      camera.zoom += (targetZoom - camera.zoom) * k;
      camera.updateProjectionMatrix();
      if (
        camera.position.distanceTo(v) < 0.001 &&
        Math.abs(camera.zoom - targetZoom) < 0.001 &&
        amount === end
      )
        tween = false;
    }
    controls.update(dt);
    try {
      renderer.render(scene, camera);
    } catch {
      fail();
      return;
    }
    host.querySelectorAll("[data-part]").forEach((el, i) => {
      const [parent, pos] = anchors[i];
      v.copy(pos);
      parent.localToWorld(v);
      v.project(camera);
      el.style.left = 50 * (1 + v.x) + "%";
      el.style.top = 50 * (1 - v.y) + "%";
      el.hidden = Math.abs(v.x) > 0.95 || Math.abs(v.y) > 0.94;
    });
  }
  frame = requestAnimationFrame(draw);
  return {
    reset,
    rotate,
    separate(value) {
      apart = value;
      index = -1;
      center.set(0, 0, 0);
      targetZoom = value && !opened ? 0.81 : 1;
      goal.copy(home);
      aim();
      m.materials.forEach((mat) => mat.emissive.set(0));
    },
    preset(front) {
      aim();
      goal.copy(front ? new T.Vector3(0, 0, 9) : home);
      center.copy(controls.target);
      targetZoom = camera.zoom;
    },
    focus(i) {
      index = i;
      aim();
      targetZoom = 1.42;
      goal.set(opened || i % 2 ? -3.2 : 3.2, 1.6, 8);
      m.materials.forEach((mat, j) => mat.emissive.set(j === i ? 0xb26206 : 0));
    },
    zoom(f) {
      aim();
      goal.copy(camera.position).sub(controls.target);
      center.copy(controls.target);
      targetZoom = T.MathUtils.clamp(camera.zoom * f, 0.65, 3.4);
    },
    dispose() {
      reduced.removeEventListener("change", respectMotion);
      cancelAnimationFrame(frame);
      observer.disconnect();
      size.disconnect();
      controls.dispose();
      canvas.removeEventListener("webglcontextlost", fail);
      const resources = new Set();
      scene.traverse((o) => {
        if (o.geometry) resources.add(o.geometry);
        if (o.material) resources.add(o.material);
      });
      resources.forEach((r) => r.dispose());
      renderer.dispose();
      canvas.remove();
    },
  };
}
