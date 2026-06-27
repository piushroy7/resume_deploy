import { Plus, X } from 'lucide-react';
import './BulletEditor.css';

export default function BulletEditor({ bullets, onChange, placeholder = 'Describe an outcome, using a metric where possible...' }) {
  function updateBullet(i, value) {
    const next = [...bullets];
    next[i] = value;
    onChange(next);
  }

  function removeBullet(i) {
    onChange(bullets.filter((_, idx) => idx !== i));
  }

  function addBullet() {
    onChange([...bullets, '']);
  }

  return (
    <div className="be">
      <span className="be__label">Bullet points</span>
      {bullets.map((b, i) => (
        <div className="be__row" key={i}>
          <span className="be__marker">—</span>
          <textarea
            className="be__textarea"
            value={b}
            placeholder={placeholder}
            rows={1}
            onChange={(e) => updateBullet(i, e.target.value)}
            onInput={(e) => {
              e.target.style.height = 'auto';
              e.target.style.height = `${e.target.scrollHeight}px`;
            }}
          />
          <button className="be__remove" onClick={() => removeBullet(i)} aria-label="Remove bullet">
            <X size={13} />
          </button>
        </div>
      ))}
      <button className="be__add" onClick={addBullet}>
        <Plus size={12} /> Add bullet
      </button>
    </div>
  );
}
