import { EdgesGeometry, Group, IcosahedronGeometry, LineBasicMaterial, LineSegments, Mesh, MeshStandardMaterial } from "three";
import type { Palette, Spin } from "./types";

export const PALETTES: readonly Palette[] = [
  { name: "Emerald", color: 0x2ecc8f },
  { name: "Ruby", color: 0xe8395f },
  { name: "Sapphire", color: 0x3f7cff },
  { name: "Amber", color: 0xffb02e },
];

export class Gem {
  readonly group = new Group();
  readonly spin: Spin = { x: 0.002, y: 0.008 };
  private readonly material: MeshStandardMaterial;
  private index = 0;

  constructor(radius: number) {
    const shape = new IcosahedronGeometry(radius, 1);
    this.material = new MeshStandardMaterial({ color: this.palette.color, flatShading: true, metalness: 0.25, roughness: 0.3 });
    const edges = new LineSegments(
      new EdgesGeometry(shape),
      new LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35 }),
    );
    this.group.add(new Mesh(shape, this.material), edges);
  }

  get palette(): Palette {
    return PALETTES[this.index];
  }

  nextColor(): void {
    this.index = (this.index + 1) % PALETTES.length;
    this.material.color.setHex(this.palette.color);
  }

  turn(dx: number, dy: number): void {
    this.group.rotation.y += dx;
    this.group.rotation.x += dy;
  }
}
