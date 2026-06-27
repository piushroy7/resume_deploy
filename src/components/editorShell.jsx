import { Plus, Trash2, GripVertical } from 'lucide-react';
import './editorShell.css';

export function PanelSection({ icon: Icon, title, description, children }) {
  return (
    <section className="ed-panel">
      <div className="ed-panel__head">
        <div className="ed-panel__head-icon"><Icon size={15} /></div>
        <div>
          <h3 className="ed-panel__title">{title}</h3>
          {description && <p className="ed-panel__desc">{description}</p>}
        </div>
      </div>
      <div className="ed-panel__body">{children}</div>
    </section>
  );
}

export function EntryCard({ children, onRemove, removeLabel = 'Remove entry' }) {
  return (
    <div className="ed-entry">
      <div className="ed-entry__drag"><GripVertical size={14} /></div>
      <div className="ed-entry__content">{children}</div>
      {onRemove && (
        <button className="ed-entry__remove" onClick={onRemove} aria-label={removeLabel} title={removeLabel}>
          <Trash2 size={14} />
        </button>
      )}
    </div>
  );
}

export function AddButton({ onClick, label }) {
  return (
    <button className="ed-add" onClick={onClick}>
      <Plus size={14} />
      {label}
    </button>
  );
}

export function Row({ children, cols = 2 }) {
  return <div className="ed-row" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>{children}</div>;
}
