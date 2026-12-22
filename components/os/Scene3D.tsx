"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useUI } from "./UI";

type Name = "code" | "chat" | "arrow" | "chart" | "layers" | "spark" | "db" | "cloud" | "graph" | "term" | "shield" | "cube";
type G = CanvasRenderingContext2D;

const rr = (g: G, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
};
const line = (g: G, pts: number[][], close = false) => {
  g.beginPath();
  pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y)));
  if (close) g.closePath();
  g.stroke();
};

const DRAW: Record<Name, (g: G) => void> = {
  code: (g) => { line(g, [[96, 84], [52, 128], [96, 172]]); line(g, [[160, 84], [204, 128], [160, 172]]); line(g, [[142, 66], [114, 190]]); },
  chat: (g) => { rr(g, 50, 60, 156, 108, 28); g.stroke(); line(g, [[92, 168], [80, 204], [124, 168]]); [98, 128, 158].forEach((x) => { g.beginPath(); g.arc(x, 114, 8, 0, 7); g.fill(); }); },
  arrow: (g) => { line(g, [[78, 178], [176, 80]]); line(g, [[104, 78], [178, 78], [178, 152]]); },
  chart: (g) => { line(g, [[82, 176], [82, 138]]); line(g, [[128, 176], [128, 96]]); line(g, [[174, 176], [174, 118]]); line(g, [[56, 198], [200, 198]]); },
  layers: (g) => { line(g, [[128, 56], [204, 96], [128, 136], [52, 96]], true); line(g, [[52, 128], [128, 168], [204, 128]]); line(g, [[52, 160], [128, 200], [204, 160]]); },
  spark: (g) => { g.beginPath(); g.moveTo(128, 48); g.quadraticCurveTo(136, 120, 208, 128); g.quadraticCurveTo(136, 136, 128, 208); g.quadraticCurveTo(120, 136, 48, 128); g.quadraticCurveTo(120, 120, 128, 48); g.closePath(); g.stroke(); },
  db: (g) => { g.beginPath(); g.ellipse(128, 76, 64, 24, 0, 0, 7); g.stroke(); line(g, [[64, 76], [64, 176]]); line(g, [[192, 76], [192, 176]]); g.beginPath(); g.ellipse(128, 126, 64, 24, 0, 0, Math.PI); g.stroke(); g.beginPath(); g.ellipse(128, 176, 64, 24, 0, 0, Math.PI); g.stroke(); },
  cloud: (g) => { g.beginPath(); g.moveTo(78, 184); g.bezierCurveTo(40, 184, 40, 132, 84, 130); g.bezierCurveTo(88, 86, 160, 80, 172, 126); g.bezierCurveTo(214, 122, 224, 184, 180, 184); g.closePath(); g.stroke(); },
  graph: (g) => { [[70, 176], [186, 176], [128, 70]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 17, 0, 7); g.stroke(); }); line(g, [[80, 160], [118, 86]]); line(g, [[138, 86], [176, 160]]); line(g, [[90, 176], [166, 176]]); },
  term: (g) => { rr(g, 48, 62, 160, 132, 22); g.stroke(); line(g, [[82, 108], [108, 130], [82, 152]]); line(g, [[122, 152], [162, 152]]); },
  shield: (g) => { g.beginPath(); g.moveTo(128, 50); g.lineTo(200, 78); g.lineTo(200, 128); g.bezierCurveTo(200, 168, 166, 192, 128, 208); g.bezierCurveTo(90, 192, 56, 168, 56, 128); g.lineTo(56, 78); g.closePath(); g.stroke(); line(g, [[98, 126], [122, 150], [164, 104]]); },
  cube: (g) => { line(g, [[128, 50], [198, 90], [198, 166], [128, 206], [58, 166], [58, 90]], true); line(g, [[58, 90], [128, 130], [198, 90]]); line(g, [[128, 130], [128, 206]]); },
};

function iconTexture(n: Name) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  const g = c.getContext("2d")!;
  g.strokeStyle = "#fff";
  g.fillStyle = "#fff";
  g.lineWidth = 16;
  g.lineCap = "round";
  g.lineJoin = "round";
  DRAW[n](g);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const SIZE = 0.8;
const TILES: { n: Name; p: [number, number, number]; s: number; ry: number }[] = [
  { n: "chart", p: [3.6, 2.4, 0.4], s: 1.05, ry: -0.35 },
  { n: "layers", p: [6.6, 3.4, -1.2], s: 0.82, ry: -0.5 },
  { n: "arrow", p: [1.3, 4.6, -1.5], s: 0.72, ry: 0.3 },
  { n: "code", p: [4.4, 4.8, -2.4], s: 0.78, ry: 0.4 },
  { n: "chat", p: [7.3, 5.3, -3.2], s: 0.56, ry: 0.2 },
  { n: "spark", p: [2.2, 3.2, -3.4], s: 0.62, ry: -0.3 },
  { n: "db", p: [6.3, 0.9, -0.5], s: 0.62, ry: 0.5 },
  { n: "cloud", p: [0.3, 2.2, -3.8], s: 0.68, ry: -0.1 },
  { n: "graph", p: [8, 2.2, -2.6], s: 0.62, ry: -0.6 },
  { n: "term", p: [-0.4, 5.5, -4.8], s: 0.56, ry: 0.15 },
  { n: "shield", p: [5.2, 1.3, 1.6], s: 0.58, ry: -0.4 },
  { n: "cube", p: [3.2, 6.1, -5], s: 0.5, ry: 0.1 },
];

const VERT = `varying vec3 vP;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vP = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`;
const FRAG = `uniform float uTime;
uniform vec3 uColor;
uniform float uOpacity;
varying vec3 vP;
void main() {
  float cell = 1.8;
  vec2 p = vec2(vP.x, vP.z - uTime * 0.5) / cell;
  vec2 f = abs(fract(p - 0.5) - 0.5);
  vec2 g = f / max(fwidth(p), vec2(0.0001));
  float ln = 1.0 - smoothstep(0.0, 1.2, min(g.x, g.y));
  vec2 q = f * cell;
  float pl = max(step(q.x, 0.045) * step(q.y, 0.3), step(q.y, 0.045) * step(q.x, 0.3));
  float dist = length(vP.xz - vec2(0.0, 4.0));
  float fade = exp(-dist * 0.06);
  float a = (ln * 0.35 + pl * 0.85) * fade * uOpacity;
  gl_FragColor = vec4(uColor, a);
  #include <colorspace_fragment>
}`;

export default function Scene3D() {
  const mount = useRef<HTMLDivElement>(null);
  const api = useRef<((dark: boolean) => void) | null>(null);
  const { theme, tick } = useUI();
  const dark = theme === "dark";
  const tickRef = useRef(tick);
  tickRef.current = tick;
  const darkRef = useRef(dark);
  darkRef.current = dark;

  useEffect(() => {
    const el = mount.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      return;
    }
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(1.5, window.devicePixelRatio || 1));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    el.appendChild(renderer.domElement);
    renderer.domElement.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block";

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
    let envTex: THREE.Texture | null = null;
    try {
      const pm = new THREE.PMREMGenerator(renderer);
      envTex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
      scene.environment = envTex;
      pm.dispose();
    } catch {
      envTex = null;
    }

    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(-4, 8, 6);
    const glow = new THREE.PointLight(0xffffff, 40, 30, 1.6);
    glow.position.set(2, 3, 5);
    scene.add(key, glow, new THREE.AmbientLight(0xffffff, 0.35));

    const gridMat = new THREE.ShaderMaterial({
      vertexShader: VERT,
      fragmentShader: FRAG,
      transparent: true,
      depthWrite: false,
      uniforms: { uTime: { value: 0 }, uColor: { value: new THREE.Color("#ffffff") }, uOpacity: { value: 1 } },
    });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), gridMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.z = -30;
    scene.add(floor);

    const root = new THREE.Group();
    scene.add(root);
    const boxGeo = new RoundedBoxGeometry(1.6, 1.6, 0.5, 4, 0.18);
    const planeGeo = new THREE.PlaneGeometry(1.05, 1.05);
    const tileMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.22, metalness: 0.12, envMapIntensity: 1.4 });
    const textures: THREE.Texture[] = [];
    const meshes: THREE.Mesh[] = [];
    const tiles = TILES.map((d, i) => {
      const group = new THREE.Group();
      const body = new THREE.Mesh(boxGeo, tileMat);
      body.userData.i = i;
      const tex = iconTexture(d.n);
      textures.push(tex);
      const face = new THREE.Mesh(planeGeo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, toneMapped: false, depthWrite: false }));
      face.position.z = 0.26;
      group.add(body, face);
      group.position.set(...d.p);
      group.scale.setScalar(d.s * SIZE);
      root.add(group);
      meshes.push(body);
      return { group, face, y0: d.p[1], s: d.s * SIZE, ry: d.ry, ph: Math.random() * 6.28, spin: 0, spinT: 0, hov: 1 };
    });

    const N = 300;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 26;
      pos[i * 3 + 1] = Math.random() * 9;
      pos[i * 3 + 2] = Math.random() * 18 - 12;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const dustMat = new THREE.PointsMaterial({ size: 0.055, color: 0xffffff, transparent: true, opacity: 0.7, depthWrite: false, sizeAttenuation: true });
    const dust = new THREE.Points(dustGeo, dustMat);
    scene.add(dust);

    const apply = (isDark: boolean) => {
      const raw = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || (isDark ? "#f2a65a" : "#b4532a");
      const acc = new THREE.Color(raw);
      tileMat.color.copy(acc);
      tileMat.envMapIntensity = isDark ? 1.4 : 1.15;
      glow.color.copy(acc);
      gridMat.uniforms.uColor.value.copy(acc);
      gridMat.uniforms.uOpacity.value = isDark ? 1 : 0.85;
      dustMat.color.set(isDark ? 0xffffff : raw);
      dustMat.opacity = isDark ? 0.7 : 0.45;
    };
    apply(darkRef.current);
    api.current = apply;

    const ndc = new THREE.Vector2(0, 0);
    const smooth = new THREE.Vector2(0, 0);
    const ray = new THREE.Raycaster();
    let hovered = -1;
    let inside = false;
    let visible = true;
    let baseZ = 9.5;

    const resize = () => {
      const w = el.clientWidth || 1;
      const h = el.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      const a = camera.aspect;
      baseZ = 9.5 + Math.max(0, 1.3 - a) * 5;
      root.scale.setScalar(Math.min(1, 0.55 + a * 0.35));
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);

    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
      if (!inside) {
        hovered = -1;
        el.style.cursor = "";
        return;
      }
      ray.setFromCamera(ndc, camera);
      const hit = ray.intersectObjects(meshes, false)[0];
      const idx = hit ? (hit.object.userData.i as number) : -1;
      if (idx !== hovered) {
        hovered = idx;
        el.style.cursor = idx >= 0 ? "pointer" : "";
        if (idx >= 0) tickRef.current(idx);
      }
    };
    const onDown = () => {
      if (inside && hovered >= 0) tiles[hovered].spinT += Math.PI * 2;
    };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);

    const clock = new THREE.Clock();
    let raf = 0;
    const look = new THREE.Vector3();
    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible || document.hidden) return;
      const t = clock.getElapsedTime();
      const mot = reduce ? 0 : 1;
      const sc = reduce ? 0 : Math.min(1, Math.max(0, window.scrollY / (el.clientHeight * 0.9)));
      smooth.lerp(ndc, 0.05);
      camera.position.set(-1.3 + smooth.x * 0.9, 4 - sc * 1.6 - smooth.y * 0.25, baseZ - sc * 5.5);
      look.set(-1.3 + smooth.x * 0.3, 1.2 + sc * 1.6, 0);
      camera.lookAt(look);
      glow.position.set(smooth.x * 6, 3 + smooth.y * 2, 5);
      gridMat.uniforms.uTime.value = t * mot;
      tiles.forEach((u, i) => {
        u.spin += (u.spinT - u.spin) * 0.1;
        u.hov += ((hovered === i ? 1.14 : 1) - u.hov) * 0.14;
        u.group.position.y = u.y0 + Math.sin(t * 0.8 + u.ph) * 0.18 * mot;
        u.group.rotation.y = u.ry + Math.sin(t * 0.45 + u.ph) * 0.3 * mot + smooth.x * 0.35 + u.spin;
        u.group.rotation.x = Math.sin(t * 0.35 + u.ph * 1.3) * 0.12 * mot - smooth.y * 0.2;
        u.group.scale.setScalar(u.s * u.hov);
      });
      dust.rotation.y = t * 0.012 * mot;
      dust.position.y = Math.sin(t * 0.2) * 0.15 * mot;
      renderer.render(scene, camera);
    };
    loop();

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      api.current = null;
      boxGeo.dispose();
      planeGeo.dispose();
      dustGeo.dispose();
      dustMat.dispose();
      tileMat.dispose();
      gridMat.dispose();
      floor.geometry.dispose();
      tiles.forEach((u) => (u.face.material as THREE.Material).dispose());
      textures.forEach((x) => x.dispose());
      envTex?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  useEffect(() => {
    api.current?.(dark);
  }, [dark]);

  return <div ref={mount} className="absolute inset-0" />;
}
