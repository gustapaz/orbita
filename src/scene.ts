import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { worlds, position } from "./data";
export function createScene(host: HTMLElement, onSelect: (id: string) => void) {
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
    powerPreference: "low-power",
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.6));
  renderer.setClearColor(0x000000, 0);
  host.append(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");
  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(38, 1, 0.1, 200);
  camera.position.set(0, 1, 9);
  const controls = new OrbitControls(camera, renderer.domElement);
  renderer.domElement.style.touchAction = "pan-y";
  controls.enablePan = false;
  controls.enableDamping = true;
  controls.minDistance = 4.5;
  controls.maxDistance = 16;
  controls.enableZoom = false;
  scene.add(new THREE.AmbientLight(0xc1d0ff, 2.2));
  const key = new THREE.DirectionalLight(0xffe0c4, 4);
  key.position.set(-4, 3, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x4278ff, 3);
  rim.position.set(4, -1, -3);
  scene.add(rim);
  const detail = new THREE.Group();
  scene.add(detail);
  const system = new THREE.Group();
  scene.add(system);
  system.visible = false;
  const resources: { dispose: () => void }[] = [];
  const sphere = new THREE.SphereGeometry(2.1, 72, 48);
  resources.push(sphere);
  function texture(index: number) {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 512;
    const ctx = c.getContext("2d")!;
    const w = worlds[index];
    ctx.fillStyle = w.color;
    ctx.fillRect(0, 0, 1024, 512);
    let seed = index * 173 + 42;
    const rand = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    if (w.type === "Gasoso") {
      for (let y = 0; y < 512; y += 4) {
        ctx.fillStyle = y % 32 < 16 ? w.accent : "#171e37";
        ctx.globalAlpha = 0.1 + rand() * 0.22;
        ctx.fillRect(0, y, 1024, 3 + rand() * 13);
      }
      ctx.globalAlpha = 0.25;
      ctx.fillStyle = w.accent;
      ctx.beginPath();
      ctx.ellipse(650, 280, 110, 35, 0, 0, Math.PI * 2);
      ctx.fill();
    } else {
      for (let i = 0; i < 180; i++) {
        const x = rand() * 1024,
          y = rand() * 512;
        ctx.globalAlpha = 0.08 + rand() * 0.3;
        ctx.fillStyle = i % 3 === 0 ? w.accent : "#152b3b";
        ctx.beginPath();
        ctx.ellipse(
          x,
          y,
          5 + rand() * 80,
          3 + rand() * 30,
          rand() * 3,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
      for (let i = 0; i < 24; i++) {
        ctx.globalAlpha = 0.2;
        ctx.strokeStyle = w.accent;
        ctx.lineWidth = 2 + rand() * 12;
        ctx.beginPath();
        const y = rand() * 512;
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(300, y - 60, 650, y + 60, 1024, y - 10);
        ctx.stroke();
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    resources.push(t);
    return t;
  }
  const maps = worlds.map((_, i) => texture(i));
  const mats = worlds.map(
    (w, i) =>
      new THREE.MeshStandardMaterial({
        map: maps[i],
        roughness: 0.8,
        metalness: 0.08,
      }),
  );
  resources.push(...mats);
  const planet = new THREE.Mesh(sphere, mats[1]);
  planet.rotation.z = 0.13;
  detail.add(planet);
  const glowgeo = new THREE.SphereGeometry(2.14, 48, 32),
    glowmat = new THREE.MeshBasicMaterial({
      color: 0x7fcfff,
      transparent: true,
      opacity: 0.06,
      side: THREE.BackSide,
    });
  resources.push(glowgeo, glowmat);
  const glow = new THREE.Mesh(glowgeo, glowmat);
  detail.add(glow);
  const ringgeo = new THREE.RingGeometry(2.65, 3.65, 128),
    ringmat = new THREE.MeshBasicMaterial({
      color: 0xd7bf90,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.5,
    });
  resources.push(ringgeo, ringmat);
  const ring = new THREE.Mesh(ringgeo, ringmat);
  ring.rotation.x = 1.2;
  ring.rotation.y = 0.1;
  ring.visible = false;
  detail.add(ring);
  const moongeo = new THREE.SphereGeometry(0.16, 20, 16),
    moonmat = new THREE.MeshStandardMaterial({ color: 0xbdc1cb, roughness: 1 });
  resources.push(moongeo, moonmat);
  const moon = new THREE.Mesh(moongeo, moonmat);
  moon.position.set(2.8, 1.2, -0.4);
  detail.add(moon);
  const sungeo = new THREE.SphereGeometry(1.2, 32, 24),
    sunmat = new THREE.MeshBasicMaterial({ color: 0xffd69c });
  resources.push(sungeo, sunmat);
  system.add(new THREE.Mesh(sungeo, sunmat));
  const orbitBodies = worlds.map((w, i) => {
    const geo = new THREE.SphereGeometry(
      0.24 + Math.sqrt(w.radius) * 0.23,
      28,
      20,
    );
    resources.push(geo);
    const mesh = new THREE.Mesh(geo, mats[i]);
    mesh.userData.id = w.id;
    system.add(mesh);
    const pts = Array.from(
      { length: 129 },
      (_, n) =>
        new THREE.Vector3(
          Math.cos((n / 128) * Math.PI * 2) * (4 + i * 2.1),
          0,
          Math.sin((n / 128) * Math.PI * 2) * (4 + i * 2.1),
        ),
    );
    const g = new THREE.BufferGeometry().setFromPoints(pts),
      m = new THREE.LineBasicMaterial({
        color: 0x688092,
        transparent: true,
        opacity: 0.27,
      });
    resources.push(g, m);
    system.add(new THREE.Line(g, m));
    return mesh;
  });
  const ray = new THREE.Raycaster(),
    pointer = new THREE.Vector2();
  let down: [number, number] | null = null,
    orbital = false,
    paused = matchMedia("(prefers-reduced-motion: reduce)").matches,
    visible = true,
    last = 0,
    time = 0,
    frame = 0;
  const downHandler = (e: PointerEvent) => {
    down = [e.clientX, e.clientY];
  };
  const upHandler = (e: PointerEvent) => {
    if (
      !orbital ||
      !down ||
      Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 8
    )
      return;
    const r = host.getBoundingClientRect();
    pointer.set(
      ((e.clientX - r.left) / r.width) * 2 - 1,
      (-(e.clientY - r.top) / r.height) * 2 + 1,
    );
    ray.setFromCamera(pointer, camera);
    const hit = ray.intersectObjects(orbitBodies)[0];
    if (hit) onSelect(hit.object.userData.id);
  };
  renderer.domElement.addEventListener("pointerdown", downHandler);
  renderer.domElement.addEventListener("pointerup", upHandler);
  renderer.domElement.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    host.classList.add("context-lost");
  });
  const resize = new ResizeObserver(() => {
    const r = host.getBoundingClientRect();
    renderer.setSize(r.width, r.height);
    camera.aspect = r.width / r.height;
    camera.updateProjectionMatrix();
  });
  resize.observe(host);
  function render(now: number) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    if (visible) {
      if (!paused) {
        time += dt;
        planet.rotation.y += dt * 0.075;
        orbitBodies.forEach((p, i) => p.position.set(...position(i, time)));
      }
      controls.update();
      renderer.render(scene, camera);
    }
    frame = requestAnimationFrame(render);
  }
  orbitBodies.forEach((p, i) => p.position.set(...position(i, 0)));
  frame = requestAnimationFrame(render);
  const visibility = () => {
    visible = !document.hidden;
  };
  document.addEventListener("visibilitychange", visibility);
  return {
    select(index: number) {
      planet.material = mats[index];
      ring.visible = !!worlds[index].rings;
      ringmat.color.set(worlds[index].accent);
      moon.visible = worlds[index].moons > 0;
      glowmat.color.set(worlds[index].color);
      planet.rotation.y = index * 0.7;
    },
    mode(value: boolean) {
      orbital = value;
      system.visible = value;
      detail.visible = !value;
      controls.reset();
      camera.position.set(
        ...((value ? [0, 23, 28] : [0, 1, 9]) as [number, number, number]),
      );
      controls.minDistance = value ? 20 : 4.5;
      controls.maxDistance = value ? 55 : 16;
      controls.target.set(0, 0, 0);
      controls.update();
    },
    pause(value: boolean) {
      paused = value;
    },
    reset() {
      controls.reset();
      camera.position.set(
        ...((orbital ? [0, 23, 28] : [0, 1, 9]) as [number, number, number]),
      );
      controls.target.set(0, 0, 0);
      controls.update();
    },
    dispose() {
      cancelAnimationFrame(frame);
      resize.disconnect();
      document.removeEventListener("visibilitychange", visibility);
      controls.dispose();
      resources.forEach((r) => r.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
