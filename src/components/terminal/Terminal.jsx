import React, { useEffect, useRef, useState } from 'react';
import { personal, about, skills, experience, projects, socialLinks } from '../../data/data.js';
import Modal from '../common/Modal.jsx';
import Icon from '../common/Icon.jsx';
const commands = ['help', 'about', 'skills', 'experience', 'projects', 'contact', 'clear'];
function output(cmd) { switch (cmd) {
  case 'help': return ['Available commands:', ...commands.map(c => `  ${c}`), 'Use ↑ / ↓ to recall your command history.'];
  case 'about': return [personal.name + ' — ' + personal.role, personal.specialization, about.intro];
  case 'skills': return skills.map(g => `${g.label}: ${g.items.map(t => t.name).join(', ')}`);
  case 'experience': return experience.map(e => `${e.role} @ ${e.company} | ${e.period}`);
  case 'projects': return projects.map(p => `${p.number}  ${p.title}${p.status ? ' — ' + p.status : ''}`);
  case 'contact': return [...socialLinks.filter(s => s.href).map(s => `${s.label}: ${s.value}`), `${personal.location} · Open to ${personal.targetLocation}`];
  default: return [`Command not found: ${cmd}. Type 'help' to see available commands.`];
} }
export default function Terminal({ onClose }) {
  const [history, setHistory] = useState([]), [input, setInput] = useState(''), [recall, setRecall] = useState(-1);
  const inputRef = useRef(null), logRef = useRef(null), commandsRef = useRef([]);
  useEffect(() => { logRef.current?.scrollTo({ top: logRef.current.scrollHeight }); }, [history]);
  function run(raw) { const cmd = raw.trim().toLowerCase(); if (!cmd)
    return; commandsRef.current.push(cmd); setRecall(-1); setInput(''); if (cmd === 'clear')
    setHistory([]);
  else
    setHistory(h => [...h, { cmd, lines: output(cmd) }]); inputRef.current?.focus(); }
  function keyDown(e) { if (e.key === 'ArrowUp') {
    e.preventDefault();
    const n = commandsRef.current.length;
    if (!n)
      return;
    const idx = recall < 0 ? n - 1 : Math.max(0, recall - 1);
    setRecall(idx);
    setInput(commandsRef.current[idx]);
  } if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (recall < 0)
      return;
    const idx = recall + 1;
    if (idx >= commandsRef.current.length) {
      setRecall(-1);
      setInput('');
    }
    else {
      setRecall(idx);
      setInput(commandsRef.current[idx]);
    }
  } }
  return <Modal title="Developer terminal" subtitle="INTERACTIVE PROFILE / SHELL" onClose={onClose} initialFocus={inputRef} className="terminal-modal"><div className="terminal-bar"><span className="term-dots"><i /><i /><i /></span><span>rahul@portfolio:~</span><span className="accent">● READY</span></div><div className="terminal-log" ref={logRef} role="log" aria-live="polite"><p className="accent">{personal.name} / Digital Space</p><p>Welcome. Type <b>help</b> to explore this portfolio.</p>{history.map((h, i) => <div className="terminal-entry" key={i}><div><span className="accent">❯</span> {h.cmd}</div>{h.lines.map((line, j) => <p key={j}>{line}</p>)}</div>)}</div><form className="terminal-input" onSubmit={e => { e.preventDefault(); run(input); }}><label htmlFor="terminal-command" className="accent">❯</label><input id="terminal-command" ref={inputRef} placeholder="Type a command…" value={input} onChange={e => setInput(e.target.value)} onKeyDown={keyDown} autoComplete="off" spellCheck={false} aria-label="Terminal command"/><button aria-label="Run command" type="submit"><Icon name="arrow"/></button></form><div className="terminal-shortcuts">{commands.map(c => <button key={c} onClick={() => run(c)}>{c}</button>)}</div></Modal>;
}
