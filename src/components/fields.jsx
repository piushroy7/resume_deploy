import './fields.css';

export function Field({ label, children, hint }) {
  return (
    <label className="f-field">
      <span className="f-field__label">{label}</span>
      {children}
      {hint && <span className="f-field__hint">{hint}</span>}
    </label>
  );
}

export function TextInput({ value, onChange, placeholder, type = 'text' }) {
  return (
    <input
      type={type}
      className="f-input"
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export function TextArea({ value, onChange, placeholder, rows = 3 }) {
  return (
    <textarea
      className="f-textarea"
      value={value}
      placeholder={placeholder}
      rows={rows}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}

export function Checkbox({ checked, onChange, label }) {
  return (
    <label className="f-checkbox">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}
