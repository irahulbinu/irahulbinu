import React, { useState } from 'react';
import { skills, hero } from '../../data/data.js';
import Icon from '../common/Icon.jsx';
import { Eyebrow } from '../common/UI.jsx';
const locations = [['13%', '16%'], ['87%', '16%'], ['13%', '84%'], ['87%', '84%']];
export default function SystemMap({ onExplore }) {
  const [selected, setSelected] = useState('backend');
  const group = skills.find(s => s.id === selected);
  return <div className="system-panel panel"><div className="panel-top"><Eyebrow><span className="tiny-dot"/> SYSTEM MAP</Eyebrow><span className="mono muted">FIG. 01</span></div><div className="system-graph" aria-label="Interactive engineering concept map">
 <svg className="graph-lines" viewBox="0 0 400 280" preserveAspectRatio="none" aria-hidden="true"><defs><pattern id="grid-pattern" width="20" height="20" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r=".85" fill="#3a473e"/></pattern></defs><rect width="400" height="280" fill="url(#grid-pattern)"/><circle cx="200" cy="140" r="66" fill="none" stroke="#344137" strokeDasharray="3 5"/><circle cx="200" cy="140" r="94" fill="none" stroke="#29352d"/><path d="M52 45H126V140H200 M348 45H274V140H200 M52 235H126V140H200 M348 235H274V140H200" fill="none" stroke="#4f6352" strokeWidth="1.3"/><path className="signal" d="M52 45H126V140H200H274V235H348" fill="none" stroke="#b7e36a" strokeWidth="1.5" strokeDasharray="3 15"/><path className="signal reverse" d="M348 45H274V140H200H126V235H52" fill="none" stroke="#809a68" strokeWidth="1.5" strokeDasharray="3 17"/></svg>
 <div className="graph-core"><Icon name="code" size={30}/><span>JAVA</span><small>CORE</small></div>
 {skills.map((g, i) => <button key={g.id} type="button" style={{ left: locations[i][0], top: locations[i][1] }} aria-pressed={selected === g.id} className={`graph-node ${selected === g.id ? 'selected' : ''}`} onClick={() => setSelected(g.id)}><Icon name={g.icon} size={20}/><span>{g.id === 'tools' ? 'Tools' : g.label}</span></button>)}
 <span className="graph-coordinate">X: 02 / Y: 04</span><span className="graph-live">CONCEPT MAP</span></div>
 <div className="graph-info"><div><div className="eyebrow accent">{group.label}</div><p>{group.description}</p><span className="mono muted">{group.items.map(i => i.name).slice(0, 3).join(' / ')}</span></div><button className="icon-button" aria-label={`Explore ${group.label} skills`} onClick={() => onExplore(group.id)}><Icon name="arrow" size={22}/></button></div><div className="graph-caption">{hero.systemCaption}</div></div>;
}
