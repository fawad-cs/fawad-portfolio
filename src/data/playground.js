/**
 * PLAYGROUND — interactive experiments.
 *
 * kind: 'built-in'  → runs inside the site; `component` names one of:
 *                     'MagneticField' | 'OrbLab' | 'TypeLab' | 'WarpDrive' | 'OrbitSandbox'
 *       'external'  → your own demo hosted elsewhere; set `url` (CodePen, Vercel, Netlify…).
 *                     It gets a card and a page with a "Launch experiment" button.
 *
 * show: false hides an experiment. Order in this list = order on the site.
 * Each experiment's page lives at /playground/<slug>.
 *
 * TO ADD YOUR OWN: copy the commented example at the bottom, fill it in, set show: true.
 */
export const playgroundIntro = {
  title: { before: 'The', accent: 'playground' },
  lead: 'Small interactive experiments with motion, physics, type and 3D. Move, click, drag and play — each one opens in its own lab.',
};

export const experiments = [
  {
    slug: 'magnetic-field',
    code: 'EXP-01',
    title: 'Magnetic Field',
    tagline: 'A grid of particles that bends around your cursor.',
    description: [
      'Hundreds of particles sit on a grid, each pulled back to its home position by a spring. Your pointer pushes them away (or pulls them in), and a click sends a shockwave rippling through the field.',
      'Everything is drawn on a 2D canvas at the screen’s native resolution, and the animation pauses automatically when the field is off screen.',
    ],
    howTo: 'Move your cursor or finger across the field · Click or tap to send a ripple',
    tags: ['Canvas 2D', 'JavaScript', 'Spring physics'],
    kind: 'built-in',
    component: 'MagneticField',
    accent: '#a855f7',
    show: true,
  },
  {
    slug: 'energy-orb',
    code: 'EXP-02',
    title: 'Energy Orb',
    tagline: 'Shape a living 3D orb with noise, light and colour.',
    description: [
      'A sphere whose surface is pushed in and out by animated 3D simplex noise in a custom GLSL vertex shader. A fresnel term in the fragment shader gives it a dark core and a glowing violet rim.',
      'Every slider updates the shader uniforms live, without rebuilding the scene. Drag the orb to spin it.',
    ],
    howTo: 'Use the sliders to shape the orb · Drag to rotate it',
    tags: ['Three.js', 'React Three Fiber', 'GLSL shaders'],
    kind: 'built-in',
    component: 'OrbLab',
    accent: '#8b5cf6',
    show: true,
  },
  {
    slug: 'variable-type',
    code: 'EXP-03',
    title: 'Variable Type',
    tagline: 'Stretch and weigh a variable font in real time.',
    description: [
      'Archivo — the display face of this site — is a variable font with two axes: weight (100–900) and width (62–125). Instead of separate font files, one file holds every style in between.',
      'Type your own word, drag the axes, or let the letters follow your pointer. The exact CSS is generated as you play.',
    ],
    howTo: 'Type a word · Drag the sliders · Turn on "Follow pointer"',
    tags: ['CSS', 'Variable fonts', 'React'],
    kind: 'built-in',
    component: 'TypeLab',
    accent: '#c4b5fd',
    show: true,
  },
  {
    slug: 'warp-drive',
    code: 'EXP-04',
    title: 'Warp Drive',
    tagline: 'Hold to jump to lightspeed.',
    description: [
      'Thousands of stars arranged in a cylinder stream toward the camera. All the movement happens on the GPU: a vertex shader moves and stretches each star, so the frame rate stays smooth even at full speed.',
      'Hold the button, the stage or the space bar to accelerate; let go and the ship coasts back to cruising speed.',
    ],
    howTo: 'Hold the stage, the Boost button or the Space bar',
    tags: ['Three.js', 'GLSL shaders', 'Interaction'],
    kind: 'built-in',
    component: 'WarpDrive',
    accent: '#7c3aed',
    show: true,
  },
  {
    slug: 'orbit-sandbox',
    code: 'EXP-05',
    title: 'Orbit Sandbox',
    tagline: 'Drop planets and watch gravity take over.',
    description: [
      'A tiny gravity simulation. Every planet is pulled toward the star; click to drop one into a circular orbit, or drag to launch it with your own speed and direction.',
      'Planets that fall into the star are absorbed, and those that escape drift away into the dark. The physics runs in small fixed steps so orbits stay stable.',
    ],
    howTo: 'Click to add a planet · Drag to launch one with your own speed',
    tags: ['Canvas 2D', 'Physics', 'JavaScript'],
    kind: 'built-in',
    component: 'OrbitSandbox',
    accent: '#a855f7',
    show: true,
  },

  // ── Example of your own experiment hosted elsewhere ──────────────────────
  // {
  //   slug: 'my-css-animation',
  //   code: 'EXP-06',
  //   title: 'My CSS Animation',
  //   tagline: 'One line about it.',
  //   description: ['A few sentences about what you explored.'],
  //   howTo: '',
  //   tags: ['CSS'],
  //   kind: 'external',
  //   url: 'https://codepen.io/your-name/pen/xxxx',
  //   accent: '#8b5cf6',
  //   show: true,
  // },
];
