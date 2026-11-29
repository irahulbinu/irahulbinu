import React, { useState } from 'react';
import { projects } from '../data/data.js';
import { SectionHeader, Eyebrow, Tags, Button, Status } from '../components/common/UI.jsx';
import Icon from '../components/common/Icon.jsx';
import ProjectVisual from '../components/visualizations/ProjectVisual.jsx';
export default function Projects({ openProject }) {
  const [selected, setSelected] = useState(projects[0].id);
  const project = projects.find(p => p.id === selected);
  return <section className="page-section"><SectionHeader number="03" eyebrow="PROJECT EXPLORER" title="Software, in practice." description="Independent product delivery and selected enterprise software projects." actions={<span className="mono muted">{String(projects.length).padStart(2, '0')} PROJECTS / INDEX</span>}/>
 <div className="projects-grid"><div className="project-index panel"><div className="panel-top"><Eyebrow>PROJECT INDEX</Eyebrow><span className="mono muted">SELECT</span></div>{projects.map(p => <button className={`project-row ${selected === p.id ? 'selected' : ''}`} key={p.id} aria-pressed={selected === p.id} onClick={() => setSelected(p.id)}><span className="project-num">{p.number}</span><div className="mini-visual"><ProjectVisual type={p.visual} compact/></div><div><strong>{p.shortTitle}</strong><small>{p.category}</small></div><Icon name="chevron" size={17}/></button>)}<div className="project-index-footer"><Icon name="info" size={15}/> Visuals are original concept illustrations, not product screenshots.</div></div>
 <article className="project-preview panel" key={project.id}><div className="project-preview-top"><Eyebrow><span className="accent">PROJECT {project.number}</span> / {project.category}</Eyebrow>{project.featured && <span className="featured-tag">FEATURED</span>}</div><ProjectVisual type={project.visual}/><div className="project-copy"><h2>{project.title}</h2><p>{project.description}</p>{project.status && <Status>{project.status}</Status>}<Tags items={project.stack}/><Button variant="primary" icon="external" onClick={() => openProject(project.id)}>{project.featured ? 'Explore case study' : 'View project details'}</Button></div></article></div>
 <div className="project-note"><span className="mono accent">FIELD NOTES</span><p>Real work, presented with care. Technical details and deployment claims are included only where confirmed.</p></div></section>;
}
