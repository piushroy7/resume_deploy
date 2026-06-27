import { useState, useMemo } from 'react';
import { ROLE_GROUPS } from '../data/roles';
import { ChevronRight, Search, Terminal, ArrowRight } from 'lucide-react';
import './RoleSelect.css';

export default function RoleSelect({ onSelectRole }) {
  const [query, setQuery] = useState('');
  const [activeGroup, setActiveGroup] = useState('technical');
  const [highlighted, setHighlighted] = useState(null);

  const filteredGroups = useMemo(() => {
    if (!query.trim()) return ROLE_GROUPS;
    const q = query.toLowerCase();
    return ROLE_GROUPS.map((group) => ({
      ...group,
      roles: group.roles.filter(
        (r) =>
          r.label.toLowerCase().includes(q) ||
          r.tags.some((t) => t.toLowerCase().includes(q))
      ),
    })).filter((g) => g.roles.length > 0);
  }, [query]);

  const visibleGroups = query.trim()
    ? filteredGroups
    : filteredGroups.filter((g) => g.id === activeGroup);

  return (
    <div className="role-screen">
      <div className="role-screen__inner">
        <header className="role-header">
          <div className="role-header__brand">
            <span className="role-header__prompt">
              <Terminal size={15} strokeWidth={2.25} />
            </span>
            <span className="role-header__name">resume.build</span>
          </div>
          <p className="role-header__tagline">
            Pick the role you're targeting. The builder loads matching sections, skills, and phrasing — ready to edit.
          </p>
        </header>

        <div className="role-search">
          <Search size={16} className="role-search__icon" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="grep role-title or skill..."
            aria-label="Search roles"
            className="role-search__input"
          />
        </div>

        {!query.trim() && (
          <div className="role-tabs" role="tablist" aria-label="Role category">
            {ROLE_GROUPS.map((g) => (
              <button
                key={g.id}
                role="tab"
                aria-selected={activeGroup === g.id}
                className={`role-tab ${activeGroup === g.id ? 'role-tab--active' : ''}`}
                onClick={() => setActiveGroup(g.id)}
              >
                <span className="role-tab__bracket">[</span>
                {g.dirLabel}
                <span className="role-tab__bracket">]</span>
              </button>
            ))}
          </div>
        )}

        <div className="role-groups">
          {visibleGroups.map((group) => (
            <section key={group.id} className="role-group">
              <div className="role-group__heading">
                <span className="role-group__dir">{group.dirLabel}/</span>
                <span className="role-group__desc">{group.description}</span>
              </div>

              <div className="role-grid">
                {group.roles.map((role) => (
                  <button
                    key={role.id}
                    className={`role-card ${highlighted === role.id ? 'role-card--hover' : ''}`}
                    onMouseEnter={() => setHighlighted(role.id)}
                    onMouseLeave={() => setHighlighted(null)}
                    onClick={() => onSelectRole(role)}
                  >
                    <div className="role-card__top">
                      <ChevronRight size={14} className="role-card__chevron" />
                      <span className="role-card__label">{role.label}</span>
                    </div>
                    <div className="role-card__tags">
                      {role.tags.slice(0, 4).map((t) => (
                        <span key={t} className="role-card__tag">{t}</span>
                      ))}
                    </div>
                    <div className="role-card__cta">
                      Build this resume <ArrowRight size={13} />
                    </div>
                  </button>
                ))}
              </div>
            </section>
          ))}

          {visibleGroups.every((g) => g.roles.length === 0) && (
            <p className="role-empty">No roles match "{query}". Try a different search term.</p>
          )}
        </div>

        <footer className="role-footer">
          <span>Don't see your exact title? Pick the closest match — every section stays fully editable.</span>
        </footer>
      </div>
    </div>
  );
}
