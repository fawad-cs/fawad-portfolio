/**
 * Single place where GSAP plugins are registered. Always import gsap from here:
 *   import { gsap, ScrollTrigger, SplitText, useGSAP } from '@/animations/gsap';
 * useGSAP() scopes and automatically cleans up every tween and ScrollTrigger on unmount.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';
import { EASE, DURATION } from './presets';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

gsap.defaults({
  ease: EASE.outExpo,
  duration: DURATION.base,
});

// Avoid jumps when mobile browser bars show/hide.
ScrollTrigger.config({ ignoreMobileResize: true });

export { gsap, ScrollTrigger, SplitText, useGSAP };
