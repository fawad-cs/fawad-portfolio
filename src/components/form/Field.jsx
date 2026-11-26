import { cn } from '@/utils/cn';
import styles from './Field.module.css';

/**
 * Labelled input or textarea with an accessible error message.
 * The error is linked with aria-describedby and announced; aria-invalid marks the field.
 */
export function Field({ id, label, error, multiline = false, hint, maxLength, value, className, ...props }) {
  const errorId = `${id}-error`;
  const hintId = hint ? `${id}-hint` : undefined;
  const describedBy = [error ? errorId : null, hintId].filter(Boolean).join(' ') || undefined;
  const Control = multiline ? 'textarea' : 'input';

  return (
    <div className={cn(styles.field, error && styles.invalid, className)}>
      <div className={styles.labelRow}>
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
        {multiline && maxLength && (
          <span className={styles.counter} aria-hidden="true">
            {value.length} / {maxLength}
          </span>
        )}
      </div>
      <Control
        id={id}
        value={value}
        className={cn(styles.control, multiline && styles.textarea)}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        maxLength={maxLength}
        {...props}
      />
      {hint && !error && (
        <p id={hintId} className={styles.hint}>
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className={styles.error} role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
