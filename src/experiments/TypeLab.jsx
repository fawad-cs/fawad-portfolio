import { useEffect, useRef, useState } from 'react';
import { Check, Copy, RotateCcw } from 'lucide-react';
import { Lab } from '@/components/playground/Lab';
import { ControlButton, ControlPanel, ControlRow, Segmented, Slider } from '@/components/playground/Controls';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import styles from './experiments.module.css';

const DEFAULTS = { text: 'FAWAD', wght: 900, wdth: 125, size: 160, tracking: -0.04, face: 'display' };

/** EXP-03 Variable Type — play with Archivo's weight and width axes. */
export default function TypeLab() {
  const reduced = useReducedMotion();
  const [v, setV] = useState(DEFAULTS);
  const [follow, setFollow] = useState(false);
  const [breathe, setBreathe] = useState(false);
  const [copied, setCopied] = useState(false);
  const textRef = useRef(null);
  const set = (key) => (value) => setV((s) => ({ ...s, [key]: value }));
  const serif = v.face === 'serif';

  // "Breathe": axes swing slowly back and forth (written straight to the element, no re-renders)
  useEffect(() => {
    if (!breathe || serif) return undefined;
    const el = textRef.current;
    let raf;
    const start = performance.now();
    const tick = (now) => {
      const t = (now - start) / 1000;
      const wght = 500 + Math.sin(t * 1.3) * 400;
      const wdth = 93.5 + Math.sin(t * 0.9 + 1) * 31.5;
      if (el) el.style.fontVariationSettings = `'wght' ${wght.toFixed(0)}, 'wdth' ${wdth.toFixed(1)}`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      if (el) el.style.fontVariationSettings = '';
    };
  }, [breathe, serif]);

  const onMove = (e) => {
    if (!follow || breathe || serif) return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
    const y = Math.min(Math.max((e.clientY - r.top) / r.height, 0), 1);
    setV((s) => ({ ...s, wdth: Math.round(62 + x * 63), wght: Math.round(900 - y * 800) }));
  };

  const css = serif
    ? `font-family: 'Instrument Serif', serif;\nfont-style: italic;\nfont-size: ${v.size}px;\nletter-spacing: ${v.tracking}em;`
    : `font-family: 'Archivo Variable', sans-serif;\nfont-variation-settings: 'wght' ${v.wght}, 'wdth' ${v.wdth};\nfont-size: ${v.size}px;\nletter-spacing: ${v.tracking}em;`;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(css);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard unavailable */
    }
  };

  const style = serif
    ? { fontSize: `min(${v.size}px, 16vw)`, letterSpacing: `${v.tracking}em` }
    : {
        fontSize: `min(${v.size}px, 16vw)`,
        letterSpacing: `${v.tracking}em`,
        fontVariationSettings: `'wght' ${v.wght}, 'wdth' ${v.wdth}`,
      };

  return (
    <Lab
      label="EXP-03 · Variable type"
      hint={follow && !serif ? 'Left ↔ right: width · up ↕ down: weight' : 'Type a word, then play with the axes'}
      stageClassName={styles.typeStage}
      stageProps={{ onPointerMove: onMove }}
      stage={
        <>
          {!serif && (
            <p className={styles.hud} aria-hidden="true">
              <span>
                wght <b>{breathe ? '~' : v.wght}</b>
              </span>
              <span>
                wdth <b>{breathe ? '~' : v.wdth}</b>
              </span>
            </p>
          )}
          <p ref={textRef} className={`${styles.typeText} ${serif ? styles.typeSerif : ''}`} style={style}>
            {v.text || ' '}
          </p>
        </>
      }
      controls={
        <ControlPanel title="Type controls">
          <label className={styles.fieldLabel}>
            Your text
            <input
              className={styles.textInput}
              value={v.text}
              maxLength={16}
              onChange={(e) => set('text')(e.target.value)}
              spellCheck={false}
            />
          </label>
          <Segmented
            label="Typeface"
            value={v.face}
            onChange={set('face')}
            options={[
              { id: 'display', label: 'Archivo' },
              { id: 'serif', label: 'Serif italic' },
            ]}
          />
          {!serif && (
            <>
              <Slider label="Weight (wght)" value={v.wght} min={100} max={900} step={10} onChange={set('wght')} />
              <Slider label="Width (wdth)" value={v.wdth} min={62} max={125} step={1} onChange={set('wdth')} />
            </>
          )}
          <Slider label="Size" value={v.size} min={40} max={240} step={4} unit="px" onChange={set('size')} />
          <Slider label="Letter spacing" value={v.tracking} min={-0.1} max={0.2} step={0.01} format={(x) => x.toFixed(2)} unit="em" onChange={set('tracking')} />
          {!serif && (
            <ControlRow>
              <ControlButton pressed={follow} onClick={() => setFollow((f) => !f)}>
                Follow pointer
              </ControlButton>
              <ControlButton pressed={breathe} onClick={() => setBreathe((b) => !b)} title={reduced ? 'Animated' : undefined}>
                Breathe
              </ControlButton>
            </ControlRow>
          )}
          <div>
            <pre className={styles.code}>
              {css}
              <button type="button" className={styles.copy} onClick={copy} aria-label={copied ? 'CSS copied' : 'Copy CSS'}>
                {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
              </button>
            </pre>
          </div>
          <ControlRow>
            <ControlButton
              icon={RotateCcw}
              onClick={() => {
                setV(DEFAULTS);
                setFollow(false);
                setBreathe(false);
              }}
            >
              Reset
            </ControlButton>
          </ControlRow>
        </ControlPanel>
      }
    />
  );
}
