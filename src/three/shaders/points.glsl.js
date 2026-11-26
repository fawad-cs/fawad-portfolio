/**
 * Shared point-cloud shader for stars and dust.
 * - per-point size and twinkle phase (attributes)
 * - uDrift: slow upward drift that wraps inside uBox (dust); 0 for stars
 * - soft round sprite, additive blending
 */
export const pointsVertex = /* glsl */ `
  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uDrift;
  uniform float uBoxHeight;
  uniform float uSize;
  attribute float aSize;
  attribute float aPhase;
  varying float vTwinkle;
  varying float vTint;

  void main() {
    vec3 p = position;
    if (uDrift > 0.0) {
      p.y = mod(p.y + uTime * uDrift * (0.4 + aPhase * 0.6) + uBoxHeight * 0.5, uBoxHeight) - uBoxHeight * 0.5;
      p.x += sin(uTime * 0.2 + aPhase * 6.2831) * 0.15;
    }
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * aSize * uPixelRatio * (300.0 / -mv.z);
    vTwinkle = 0.55 + 0.45 * sin(uTime * (0.6 + aPhase * 1.6) + aPhase * 6.2831);
    vTint = aPhase;
  }
`;

export const pointsFragment = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform float uOpacity;
  varying float vTwinkle;
  varying float vTint;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float alpha = smoothstep(0.5, 0.0, d);
    alpha *= alpha;
    vec3 color = mix(uColorA, uColorB, step(0.82, vTint));
    gl_FragColor = vec4(color, alpha * vTwinkle * uOpacity);
  }
`;
