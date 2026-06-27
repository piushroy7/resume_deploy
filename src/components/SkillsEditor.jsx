import { useState } from 'react';
import { X, Plus, Trash2 } from 'lucide-react';
import './SkillsEditor.css';

function SkillGroupCard({ group, onUpdate, onRemove }) {
  const [draft, setDraft] = useState('');

  function addItem() {
    const val = draft.trim();
    if (!val) return;
    onUpdate({ ...group, items: [...group.items, val] });
    setDraft('');
  }

  function removeItem(idx) {
    onUpdate({ ...group, items: group.items.filter((_, i) => i !== idx) });
  }

  return (
    <div className="se-group">
      <div className="se-group__head">
        <input
          className="se-group__name"
          value={group.name}
          placeholder="Category name (e.g. Languages)"
          onChange={(e) => onUpdate({ ...group, name: e.target.value })}
        />
        <button className="se-group__remove" onClick={onRemove} aria-label="Remove skill group">
          <Trash2 size={13} />
        </button>
      </div>
      <div className="se-group__chips">
        {group.items.map((item, idx) => (
          <span className="se-chip" key={`${item}-${idx}`}>
            {item}
            <button onClick={() => removeItem(idx)} aria-label={`Remove ${item}`}>
              <X size={11} />
            </button>
          </span>
        ))}
      </div>
      <div className="se-group__input-row">
        <input
          className="se-group__input"
          value={draft}
          placeholder="Type a skill and press Enter"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              addItem();
            }
          }}
        />
        <button className="se-group__add" onClick={addItem}><Plus size={13} /></button>
      </div>
    </div>
  );
}

export default function SkillsEditor({ skillGroups, onChange }) {
  function updateGroup(idx, updated) {
    const next = [...skillGroups];
    next[idx] = updated;
    onChange(next);
  }

  function removeGroup(idx) {
    onChange(skillGroups.filter((_, i) => i !== idx));
  }

  function addGroup() {
    onChange([...skillGroups, { id: `skillgroup-${Date.now()}`, name: '', items: [] }]);
  }

  return (
    <div className="se">
      {skillGroups.map((group, idx) => (
        <SkillGroupCard
          key={group.id}
          group={group}
          onUpdate={(updated) => updateGroup(idx, updated)}
          onRemove={() => removeGroup(idx)}
        />
      ))}
      <button className="ed-add" onClick={addGroup}>
        <Plus size={14} /> Add skill category
      </button>
    </div>
  );
}
