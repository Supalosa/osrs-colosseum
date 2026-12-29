import type { Point } from "./arena";

// Board coordinates are the trainer's translated by (-10, -9). The solver uses the trainer's.
const OFFSET = { x: 10, y: 9 };

export function toLosPoint({ x, y }: Point): Point {
  return { x: x - OFFSET.x, y: y - OFFSET.y };
}

export function fromLosPoint({ x, y }: Point): Point {
  return { x: x + OFFSET.x, y: y + OFFSET.y };
}
