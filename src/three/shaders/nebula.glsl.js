/**
 * Slow, soft violet nebula on a large plane behind the scene (fbm value noise).
 * Cheap: one plane, 4 noise octaves. Not used on the low quality tier.
 */
export const nebulaVertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

export const nebulaFragment = /* glsl */ `
  uniform float uTime;
  uniform vec3 uDeep;
  uniform vec3 uNeon;
  uniform vec2 uCenter;
  uniform float uOpacity;
  varying vec2 vUv;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p *= 2.03;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float t = uTime * 0.015;
    float n = fbm(uv * 3.0 + vec2(t, -t * 0.6));
    n = fbm(uv * 2.2 + n * 1.4 + vec2(-t * 0.4, t));
    float glow = 1.0 - smoothstep(0.0, 0.62, distance(uv, uCenter));
    float cloud = smoothstep(0.35, 0.85, n) * glow;
    vec3 color = mix(uDeep, uNeon, smoothstep(0.5, 0.95, n));
    gl_FragColor = vec4(color, cloud * uOpacity);
  }
`;
