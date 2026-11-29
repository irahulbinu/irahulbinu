import React, { useEffect, useState } from 'react';
import { projects, personal } from './data/data.js';
import useNavigation from './hooks/useNavigation.js';
import Shell from './components/navigation/Shell.jsx';
import Overview from './sections/Overview.jsx';
import Experience from './sections/Experience.jsx';
import Projects from './sections/Projects.jsx';
import Engineering from './sections/Engineering.jsx';
import About from './sections/About.jsx';
import CommandPalette from './components/command-palette/CommandPalette.jsx';
import Terminal from './components/terminal/Terminal.jsx';
import ProjectModal from './components/common/ProjectModal.jsx';
import ContactModal from './components/common/ContactModal.jsx';
export default function App() {
  const [view, navigate] = useNavigation(), [overlay, setOverlay] = useState(null), [skillGroup, setSkillGroup] = useState('backend');
  const close = () => setOverlay(null), openPalette = () => setOverlay({ type: 'palette' }), openTerminal = () => setOverlay({ type: 'terminal' }), openContact = () => setOverlay({ type: 'contact' }), openProject = id => setOverlay({ type: 'project', id });
  function go(id) { if (id === 'engineering')
    setSkillGroup('backend'); navigate(id); close(); }
  function exploreSkills(group) { setSkillGroup(group); navigate('engineering'); }
  useEffect(() => { function keyboard(e) { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    setOverlay(o => o?.type === 'palette' ? null : { type: 'palette' });
  } } window.addEventListener('keydown', keyboard); return () => window.removeEventListener('keydown', keyboard); }, []);
  useEffect(() => { document.title = `${personal.name} — ${view === 'overview' ? personal.role : view[0].toUpperCase() + view.slice(1)}`; const main = document.getElementById('main-content'); main?.scrollTo(0, 0); }, [view]);
  const views = { overview: <Overview navigate={go} openProject={openProject} openContact={openContact} exploreSkills={exploreSkills}/>, experience: <Experience navigate={go}/>, projects: <Projects openProject={openProject}/>, engineering: <Engineering initialGroup={skillGroup} openProject={openProject}/>, about: <About openContact={openContact}/> };
  return <><Shell view={view} navigate={go} openPalette={openPalette} openTerminal={openTerminal} openContact={openContact}>{views[view]}</Shell>{overlay?.type === 'palette' && <CommandPalette onClose={close} navigate={go} openTerminal={openTerminal} openContact={openContact}/>}{overlay?.type === 'terminal' && <Terminal onClose={close}/>}{overlay?.type === 'contact' && <ContactModal onClose={close}/>}{overlay?.type === 'project' && <ProjectModal key={overlay.id} project={projects.find(p => p.id === overlay.id)} onClose={close}/>}</>;
}
