import React from 'react';
import { personal, hero, socialLinks, projects, experience } from '../data/data.js';
import { Eyebrow, Status, Button, LinkButton } from '../components/common/UI.jsx';
import Icon from '../components/common/Icon.jsx';
import SystemMap from '../components/visualizations/SystemMap.jsx';
export default function Overview({ navigate, openProject, openContact, exploreSkills }) {
  const featured = projects.find(p => p.featured);
  return <section className="overview page-section">
  <div className="overview-top"><Eyebrow><span className="accent">01</span><span className="slash">/</span> OVERVIEW <span className="muted">—</span> {hero.identityLabel}</Eyebrow><span className="mono muted edition">PROFILE / 2026</span></div>
  <div className="overview-grid">
   <div className="hero-copy"><div className="hero-identity"><div className="name-mark"><span className="tiny-dot"/>{personal.name}</div><span className="identity-separator"/><span className="hero-role">{personal.role}</span></div>
  <h1>{hero.headline.lead}<br className="desktop-break"/> {hero.headline.continuation} <em>{hero.headline.emphasis}</em></h1><p className="hero-intro">{hero.introduction}</p>
  <div className="hero-location"><Icon name="map" size={16}/>{personal.location}<span className="location-divider"/><Icon name="globe" size={16}/><span>Open to {personal.targetLocation}</span></div>
  <div className="hero-buttons"><Button variant="primary" icon="arrow" onClick={() => navigate('projects')}>Explore my work</Button><Button icon="mail" onClick={openContact}>Let's connect</Button></div>
  <div className="socials">{socialLinks.filter(s => s.href).map(s => <a key={s.id} href={s.href} target={s.id === 'email' ? undefined : '_blank'} rel={s.id === 'email' ? undefined : 'noopener noreferrer'}><Icon name={s.icon} size={16}/>{s.label}<Icon name="external" size={12}/></a>)}</div>
   </div>
   <SystemMap onExplore={exploreSkills}/>
  </div>
  <div className="overview-bottom"><div className="status-panel panel"><div className="panel-top"><Eyebrow>PROFESSIONAL SNAPSHOT</Eyebrow><Icon name="briefcase" size={16}/></div><div className="snapshot-grid"><div><small>CURRENTLY</small><strong>{personal.role}</strong><span>{experience[0].company}</span></div><div><small>SPECIALIZATION</small><strong>{personal.specialization}</strong></div><div><small>LOCATION</small><strong>{personal.location}</strong></div><div><small>OPEN TO</small><strong>{personal.openTo}</strong></div></div></div>
   <button className="featured-strip" onClick={() => openProject(featured.id)}><div className="featured-icon"><Icon name="layers" size={27}/></div><div><Eyebrow><span className="accent">FEATURED DELIVERY</span></Eyebrow><strong>{featured.shortTitle}</strong><p>{hero.featuredLabel}</p></div><Icon className="feature-arrow" name="external" size={22}/></button></div>
 </section>;
}
