/**
 * Warp tunnel: points arranged in a cylinder stream toward the camera; uSpeed stretches them
 * into short streaks (point size grows with speed) — speed follows the visitor's scrolling.
 */
export const warpVertex = /* glsl */ `
  uniform float uTime;
  uniform float uDepth;
  uniform float uPixelRatio;
  uniform float uSpeed;
  attribute float aSeed;
  varying float vFade;
  varying float vSeed;
  void main() {
    vec3 p = position;
    p.z = mod(p.z + uTime, uDepth) - uDepth + 2.0;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float depth = -mv.z;
    vFade = smoothstep(uDepth, uDepth * 0.4, depth) * smoothstep(0.5, 3.0, depth);
    vSeed = aSeed;
    gl_PointSize = (1.2 + aSeed * 1.6 + uSpeed * 2.5) * uPixelRatio * (24.0 / depth);
  }
`;

export const warpFragment = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vFade;
  varying float vSeed;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    vec3 c = mix(uColorA, uColorB, step(0.7, vSeed));
    gl_FragColor = vec4(c, a * vFade * 0.9);
  }
`;
