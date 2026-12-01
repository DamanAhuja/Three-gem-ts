import "./style.css";
import { AmbientLight, DirectionalLight, PerspectiveCamera, REVISION, Scene, WebGLRenderer } from "three";
import { Gem } from "./gem";

function find<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) throw new Error(`Missing #${id}`);
  return el as T;
}

const hud = find<HTMLDivElement>("hud");
const renderer = new WebGLRenderer({ antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setClearColor(0x0d1020);
document.body.appendChild(renderer.domElement);

const scene = new Scene();
const camera = new PerspectiveCamera(50, 1, 0.1, 50);
const light = new DirectionalLight(0xffffff, 3);
light.position.set(2, 3, 4);
const gem = new Gem(1);
scene.add(gem.group, light, new AmbientLight(0xffffff, 0.8));

let taps = 0;
function showHud(): void {
  hud.textContent = `${gem.palette.name} · taps: ${taps}\nDrag to spin, tap to change colour\nTypeScript + three.js r${REVISION}`;
}

function resize(): void {
  const { innerWidth: w, innerHeight: h } = window;
  camera.aspect = w / h;
  camera.position.z = w < h ? 5.5 : 4; // further back on a tall phone, so the gem fits
  camera.updateProjectionMatrix();
  renderer.setSize(w, h);
}

// Dragging turns the gem and it keeps spinning when you let go. A touch that barely moves is a tap.
const TAP_DISTANCE = 8;
let last: { x: number; y: number } | null = null;
let moved = 0;
const canvas = renderer.domElement;

canvas.addEventListener("pointerdown", (e: PointerEvent) => {
  if (!e.isPrimary) return;
  canvas.setPointerCapture(e.pointerId);
  last = { x: e.clientX, y: e.clientY };
  moved = 0;
});
canvas.addEventListener("pointermove", (e: PointerEvent) => {
  if (!last || !e.isPrimary) return;
  const dx = e.clientX - last.x;
  const dy = e.clientY - last.y;
  last = { x: e.clientX, y: e.clientY };
  moved += Math.hypot(dx, dy);
  gem.spin.y = dx * 0.01;
  gem.spin.x = dy * 0.01;
  gem.turn(gem.spin.y, gem.spin.x);
});
canvas.addEventListener("pointerup", (e: PointerEvent) => {
  if (!last || !e.isPrimary) return;
  last = null;
  if (moved < TAP_DISTANCE) {
    taps++;
    gem.nextColor();
    showHud();
  }
});
canvas.addEventListener("pointercancel", () => { last = null; });

window.addEventListener("resize", resize);
resize();
showHud();

renderer.setAnimationLoop(() => {
  if (!last) {
    gem.turn(gem.spin.y, gem.spin.x);
    gem.spin.y += (0.008 - gem.spin.y) * 0.02; // ease back to a slow spin
    gem.spin.x += (0.002 - gem.spin.x) * 0.02;
  }
  renderer.render(scene, camera);
});
