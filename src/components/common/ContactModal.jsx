import React, { useState } from 'react';
import { contact, personal, socialLinks } from '../../data/data.js';
import Modal from './Modal.jsx';
import Icon from './Icon.jsx';
import { Eyebrow, LinkButton, Status } from './UI.jsx';
export default function ContactModal({ onClose }) { const [copied, setCopied] = useState(false), [copyError, setCopyError] = useState(false); const email = socialLinks.find(s => s.id === 'email'); async function copy() { try {
  await navigator.clipboard.writeText(email.value);
  setCopied(true);
  setCopyError(false);
}
catch {
  const selection = window.getSelection();
  const target = document.querySelector('.contact-row a strong');
  if (selection && target) {
    const range = document.createRange();
    range.selectNodeContents(target);
    selection.removeAllRanges();
    selection.addRange(range);
    try {
      const ok = document.execCommand('copy');
      setCopied(ok);
      setCopyError(!ok);
      if (ok)
        selection.removeAllRanges();
    }
    catch {
      setCopyError(true);
    }
  }
  else
    setCopyError(true);
} } return <Modal title="Let's connect." subtitle="CONTACT / OPEN TO OPPORTUNITIES" onClose={onClose}><p className="contact-intro">{contact.headline}</p><Status>Open to {personal.targetLocation} opportunities</Status><div className="contact-links">{socialLinks.filter(s => s.href).map(s => <div className="contact-row" key={s.id}><a href={s.href} target={s.id === 'email' ? undefined : '_blank'} rel={s.id === 'email' ? undefined : 'noopener noreferrer'}><Icon name={s.icon}/><div><small>{s.label}</small><strong>{s.value}</strong></div><Icon name="external" size={17}/></a>{s.id === 'email' && <button aria-label="Copy email address" className="icon-button" onClick={copy}><Icon name={copied ? 'check' : 'copy'}/></button>}</div>)}<div className="contact-row"><div className="contact-static"><Icon name="map"/><div><small>Current location</small><strong>{personal.location}</strong></div></div></div></div><div role="status" className="copy-status">{copied ? 'Email copied to clipboard.' : copyError ? 'Clipboard unavailable. Select and copy the email address.' : ''}</div><div className="resume-block"><div><Eyebrow>RÉSUMÉ / PDF</Eyebrow><p>{contact.resume.note}</p></div><LinkButton href={contact.resume.href} download={contact.resume.filename} variant="primary" icon="download">Download résumé</LinkButton></div></Modal>; }
