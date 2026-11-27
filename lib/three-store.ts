/**
 * Mutable, render-free state shared between DOM scroll logic and the R3F scene.
 * Writing here never triggers React renders; the scene reads it every frame.
 */
export const SHAPES = { sphere: 0, phone: 1, cube: 2, wave: 3 } as const;
export type ShapeId = (typeof SHAPES)[keyof typeof SHAPES];

export const coreState = {
  /** target shape the core should morph into */
  target: SHAPES.sphere as ShapeId,
  /** layout preset: hero (right-hand orb) or services (smaller, top-right) */
  stage: "hero" as "hero" | "services",
  /** pointer in normalised device coords (-1..1), tracked on window */
  pointer: { x: 9, y: 9 }, // parked off-screen until a real pointer moves (touch devices never do)
};

export function setCoreShape(shape: ShapeId) {
  coreState.target = shape;
}
