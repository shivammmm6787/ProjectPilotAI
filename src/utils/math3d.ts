/**
 * 3D Mathematics & Perspective Helpers
 * Calculates 3D rotation angles, perspective tilt matrices, and specular lighting reflection.
 */

export interface TiltCoordinates {
  rotateX: number;
  rotateY: number;
  glareX: number;
  glareY: number;
  glareOpacity: number;
}

/**
 * Calculates 3D card rotation angles from cursor position.
 * @param clientX Cursor X position
 * @param clientY Cursor Y position
 * @param rect BoundingClientRect of the card element
 * @param maxTiltDegrees Maximum tilt angle (default: 12 degrees)
 */
export function calculateCard3DTilt(
  clientX: number,
  clientY: number,
  rect: { left: number; top: number; width: number; height: number },
  maxTiltDegrees: number = 12
): TiltCoordinates {
  if (rect.width <= 0 || rect.height <= 0) {
    return { rotateX: 0, rotateY: 0, glareX: 50, glareY: 50, glareOpacity: 0 };
  }

  // Relative cursor offset from card center (-1 to +1)
  const relativeX = (clientX - rect.left) / rect.width;
  const relativeY = (clientY - rect.top) / rect.height;

  const clampedX = Math.max(0, Math.min(1, relativeX));
  const clampedY = Math.max(0, Math.min(1, relativeY));

  const normalizedX = (clampedX - 0.5) * 2; // -1 to 1
  const normalizedY = (clampedY - 0.5) * 2; // -1 to 1

  // Rotation around X axis (tilting up/down) depends on Y position
  const rotateX = -normalizedY * maxTiltDegrees;
  // Rotation around Y axis (tilting left/right) depends on X position
  const rotateY = normalizedX * maxTiltDegrees;

  // Specular glare position percentage
  const glareX = clampedX * 100;
  const glareY = clampedY * 100;
  const glareOpacity = Math.min(0.25, Math.hypot(normalizedX, normalizedY) * 0.2);

  return {
    rotateX: Number(rotateX.toFixed(2)),
    rotateY: Number(rotateY.toFixed(2)),
    glareX: Number(glareX.toFixed(1)),
    glareY: Number(glareY.toFixed(1)),
    glareOpacity: Number(glareOpacity.toFixed(3)),
  };
}

/**
 * Normalizes a 3D vector [x, y, z] to unit length
 */
export function normalizeVector3D(v: [number, number, number]): [number, number, number] {
  const length = Math.hypot(v[0], v[1], v[2]);
  if (length === 0) return [0, 0, 0];
  return [v[0] / length, v[1] / length, v[2] / length];
}

/**
 * Computes 3D isometric perspective projection point (X, Y) from 3D space (x, y, z)
 */
export function projectIsometric(
  x: number,
  y: number,
  z: number,
  angleRad: number = Math.PI / 6
): { screenX: number; screenY: number } {
  const cos = Math.cos(angleRad);
  const sin = Math.sin(angleRad);
  return {
    screenX: (x - z) * cos,
    screenY: y + (x + z) * sin,
  };
}
