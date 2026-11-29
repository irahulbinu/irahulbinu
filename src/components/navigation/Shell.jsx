import React from 'react';
import { personal, navigation, contact } from '../../data/data.js';
import Icon from '../common/Icon.jsx';
import { Status, LinkButton, pad } from '../common/UI.jsx';
export default function Shell({ view, navigate, openPalette, openTerminal, openContact, children }) {
  const current = navigation.find(n => n.id === view);
  return <div className="shell">
  <a className="skip-link" href="#main-content" onClick={e => { e.preventDefault(); document.getElementById('main-content')?.focus(); }}>Skip to content</a>
  <aside className="sidebar">
   <button className="brand" onClick={() => navigate('overview')} aria-label={`${personal.name} home`}><span className="monogram">{personal.initials}<span>.</span></span><span className="brand-text"><b>{personal.name}</b><small>ENGINEER'S SPACE</small></span></button>
   <div className="side-label">WORKSPACE <span>01—05</span></div>
   <nav aria-label="Main navigation" className="desktop-nav">{navigation.map((n, i) => <button key={n.id} className={`nav-item ${view === n.id ? 'active' : ''}`} aria-current={view === n.id ? 'page' : undefined} onClick={() => navigate(n.id)}><Icon name={n.icon}/><span>{n.label}</span><small>{pad(i + 1)}</small></button>)}</nav>
   <div className="side-utilities"><div className="side-label">UTILITIES</div><button className="nav-item utility" onClick={openPalette}><Icon name="search"/><span>Quick search</span><kbd>⌘ K</kbd></button><button className="nav-item utility" onClick={openTerminal}><Icon name="terminal"/><span>Terminal</span><Icon name="external" size={12}/></button></div>
   <div className="side-bottom"><div className="side-availability"><Status>Open to opportunities</Status><small>{personal.targetLocation} · International</small></div><button className="side-contact" onClick={openContact}><Icon name="mail"/> Get in touch <Icon name="external" size={14}/></button><LinkButton icon="download" className="resume-link" href={contact.resume.href} download={contact.resume.filename}>Résumé</LinkButton><div className="side-caption">DESIGNED TO BE EXPLORED.</div></div>
  </aside>
  <div className="workspace">
   <header className="topbar"><div className="top-context"><span className="mobile-brand"><button aria-label="Go to overview" onClick={() => navigate('overview')} className="monogram">{personal.initials}<span>.</span></button></span><span className="top-location">PORTFOLIO</span><span className="slash">/</span><span className="top-current">{current.label}</span></div><div className="top-actions"><span className="top-availability"><Status>OPEN TO {personal.region} ROLES</Status></span><button className="icon-button top-terminal" onClick={openTerminal} aria-label="Open developer terminal"><Icon name="terminal"/></button><button className="quick-trigger" onClick={openPalette} aria-label="Open command palette"><Icon name="search" size={17}/><span>Search</span><kbd>Ctrl K</kbd></button><button className="icon-button mobile-contact" onClick={openContact} aria-label="Contact and résumé"><Icon name="mail"/></button></div></header>
   <main id="main-content" className="main-content" tabIndex={-1}><div className="view" key={view}>{children}</div></main>
   <footer className="workspace-footer"><span><span className="tiny-dot"/> SYSTEM ONLINE <span className="footer-separator">/</span> ALL VIEWS AVAILABLE</span><span>{personal.name.toUpperCase()} <span className="footer-separator">·</span> DIGITAL SPACE</span><button onClick={openPalette}>QUICK NAV <kbd>CTRL K</kbd></button></footer>
  </div>
  <nav className="mobile-nav" aria-label="Mobile navigation">{navigation.map(n => <button key={n.id} aria-current={view === n.id ? 'page' : undefined} className={view === n.id ? 'active' : ''} onClick={() => navigate(n.id)}><Icon name={n.icon} size={20}/><span>{n.label}</span></button>)}</nav>
 </div>;
}
