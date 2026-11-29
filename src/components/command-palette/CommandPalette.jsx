import React, { useEffect, useMemo, useRef, useState } from 'react';
import { navigation, socialLinks, contact } from '../../data/data.js';
import Modal from '../common/Modal.jsx';
import Icon from '../common/Icon.jsx';
export default function CommandPalette({ onClose, navigate, openTerminal, openContact }) {
  const [query, setQuery] = useState(''), [active, setActive] = useState(0), input = useRef(null), list = useRef(null);
  const commands = useMemo(() => [...navigation.map(n => ({ id: n.id, label: n.command, detail: n.subtitle, icon: n.icon, action: () => navigate(n.id), group: 'Navigation' })), { id: 'terminal', label: 'Open developer terminal', detail: 'Explore using commands', icon: 'terminal', action: openTerminal, group: 'Utilities' }, { id: 'contact', label: 'Contact Rahul', detail: 'Contact and availability', icon: 'mail', action: openContact, group: 'Utilities' }, ...socialLinks.map(s => ({ id: s.id, label: s.command, detail: s.href ? s.value : 'Profile URL not provided', icon: s.icon, href: s.href, unavailable: !s.href, group: 'Links' })), { id: 'resume', label: 'Download résumé', detail: 'PDF · portfolio profile', icon: 'download', href: contact.resume.href, download: contact.resume.filename, group: 'Links' }], []);
  const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  const filtered = commands.filter(c => normalize(`${c.label} ${c.detail} ${c.group}`).includes(normalize(query.trim())));
  const selectable = filtered.filter(c => !c.unavailable);
  const activeItem = selectable[Math.min(active, Math.max(0, selectable.length - 1))];
  useEffect(() => { if (activeItem)
    list.current?.querySelector(`[data-command="${activeItem.id}"]`)?.scrollIntoView({ block: 'nearest' }); }, [activeItem?.id]);
  function execute(c) { if (!c || c.unavailable)
    return; if (c.href) {
    if (c.download) {
      const a = document.createElement('a');
      a.href = c.href;
      a.download = c.download;
      a.click();
    }
    else if (c.id === 'email')
      window.location.href = c.href;
    else
      window.open(c.href, '_blank', 'noopener,noreferrer');
    onClose();
    return;
  } onClose(); c.action(); }
  function keys(e) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    e.preventDefault();
    setActive(i => selectable.length ? (i + (e.key === 'ArrowDown' ? 1 : -1) + selectable.length) % selectable.length : 0);
  }
  else if (e.key === 'Enter' && e.target === input.current) {
    e.preventDefault();
    execute(activeItem);
  } }
  return <Modal title="Quick navigation" subtitle="COMMAND PALETTE / CTRL + K" onClose={onClose} initialFocus={input} className="palette-modal"><div onKeyDown={keys}><div className="palette-input"><Icon name="search" size={23}/><input ref={input} role="combobox" aria-expanded="true" aria-controls="command-results" aria-autocomplete="list" aria-activedescendant={activeItem ? `command-${activeItem.id}` : undefined} value={query} placeholder="Search pages, links, or commands…" onChange={e => { setQuery(e.target.value); setActive(0); }} aria-label="Search commands"/><kbd>ESC</kbd></div><div className="palette-results" ref={list} id="command-results" role="listbox" aria-label="Commands">{filtered.length === 0 && <p className="empty-state">No commands match “{query}”.</p>}{filtered.map((c, i) => <React.Fragment key={c.id}>{(i === 0 || filtered[i - 1].group !== c.group) && <div className="palette-group" role="presentation">{c.group}</div>}<button type="button" id={`command-${c.id}`} role="option" aria-selected={activeItem?.id === c.id} data-command={c.id} disabled={c.unavailable} className={`command-row ${activeItem?.id === c.id ? 'selected' : ''}`} onMouseEnter={() => { if (!c.unavailable)
    setActive(selectable.indexOf(c)); }} onClick={() => execute(c)}><Icon name={c.icon}/><span><strong>{c.label}</strong><small>{c.detail}</small></span>{c.unavailable ? <small>Unavailable</small> : <Icon name="arrow" size={16}/>}</button></React.Fragment>)}</div><div className="palette-footer"><span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span><span><kbd>↵</kbd> Select</span><span><kbd>Esc</kbd> Close</span></div></div></Modal>;
}
