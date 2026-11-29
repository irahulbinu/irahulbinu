import React from 'react';
import Icon from './Icon.jsx';
export const pad = n => String(n).padStart(2, '0');
export function Eyebrow({ children, className = '' }) { return <div className={`eyebrow ${className}`}>{children}</div>; }
export function SectionHeader({ number, eyebrow, title, description, actions }) { return <header className="section-header"><div><Eyebrow><span className="accent">{number}</span><span className="slash">/</span>{eyebrow}</Eyebrow><h1>{title}</h1>{description && <p>{description}</p>}</div>{actions && <div className="section-actions">{actions}</div>}</header>; }
export function Button({ icon, children, variant = 'secondary', className = '', ...props }) { return <button type="button" className={`button ${variant} ${className}`} {...props}>{icon && <Icon name={icon}/>}<span>{children}</span></button>; }
export function LinkButton({ icon, children, variant = 'secondary', className = '', ...props }) { return <a className={`button ${variant} ${className}`} {...props}>{icon && <Icon name={icon}/>}<span>{children}</span></a>; }
export function Tags({ items = [] }) { return items.length > 0 && <div className="tags">{items.map(x => <span className="tag" key={x}>{x}</span>)}</div>; }
export function Status({ children }) { return <span className="status"><span className="status-dot"/>{children}</span>; }
