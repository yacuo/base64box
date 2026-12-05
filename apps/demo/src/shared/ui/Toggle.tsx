export interface ToggleProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export function Toggle({ label, checked, onChange }: ToggleProps) {
  return (
    <button
      type="button"
      className="toggle-chip"
      aria-pressed={checked}
      onClick={() => onChange(!checked)}
    >
      <span className="toggle-chip__dot" aria-hidden="true" />
      {label}
    </button>
  );
}
