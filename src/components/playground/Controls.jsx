import { useId } from 'react';
import { useSound } from '@/context/SoundContext';
import { cn } from '@/utils/cn';
import styles from './Controls.module.css';

/** Panel that holds an experiment's controls. */
export function ControlPanel({ title = 'Controls', children, className }) {
  return (
    <div className={cn(styles.panel, className)} role="group" aria-label={title}>
      <p className={styles.panelTitle}>
        <span className={styles.dot} aria-hidden="true" />
        {title}
      </p>
      <div className={styles.panelBody}>{children}</div>
    </div>
  );
}

/**
 * Labelled range slider. The filled track shows the value; the current value is printed
 * beside the label (and announced to screen readers through aria-valuetext).
 */
export function Slider({ label, value, min, max, step = 1, onChange, format = (v) => v, unit = '' }) {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;
  const text = `${format(value)}${unit}`;
  return (
    <div className={styles.slider}>
      <div className={styles.sliderHead}>
        <label htmlFor={id}>{label}</label>
        <output htmlFor={id} className={styles.value}>
          {text}
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-valuetext={text}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ '--pct': `${pct}%` }}
        className={styles.range}
      />
    </div>
  );
}

/** Small control button. `pressed` makes it a toggle (aria-pressed). */
export function ControlButton({ children, pressed, onClick, icon: Icon, variant = 'default', className, ...rest }) {
  const { play } = useSound();
  return (
    <button
      type="button"
      className={cn(styles.button, variant === 'primary' && styles.primary, pressed && styles.pressed, className)}
      aria-pressed={typeof pressed === 'boolean' ? pressed : undefined}
      onClick={(e) => {
        play('click');
        onClick?.(e);
      }}
      data-cursor="hover"
      {...rest}
    >
      {Icon && <Icon size={16} aria-hidden="true" />}
      {children}
    </button>
  );
}

/** Row of controls (buttons side by side). */
export function ControlRow({ children }) {
  return <div className={styles.row}>{children}</div>;
}

/** Choice between a few options (rendered as pressed/unpressed buttons). */
export function Segmented({ label, options, value, onChange }) {
  return (
    <div className={styles.segmented}>
      <p className={styles.segLabel}>{label}</p>
      <div className={styles.row} role="group" aria-label={label}>
        {options.map((o) => (
          <ControlButton key={o.id} pressed={value === o.id} onClick={() => onChange(o.id)}>
            {o.swatch && <span className={styles.swatch} style={{ background: o.swatch }} aria-hidden="true" />}
            {o.label}
          </ControlButton>
        ))}
      </div>
    </div>
  );
}
