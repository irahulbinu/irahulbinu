import React, { useEffect, useRef, useId } from 'react';
import Icon from './Icon.jsx';
export default function Modal({ title, subtitle, children, onClose, wide = false, className = '', initialFocus }) {
  const ref = useRef(null), id = useId();
  useEffect(() => { const dialog = ref.current; const previous = document.activeElement; dialog.showModal(); const target = initialFocus?.current || dialog.querySelector('[data-autofocus]') || dialog.querySelector('button'); target?.focus(); return () => { if (dialog.open)
    dialog.close(); if (previous?.isConnected)
    previous.focus(); }; }, []);
  function keyDown(e) { if (e.key !== 'Tab')
    return; const nodes = [...ref.current.querySelectorAll('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex="0"]')].filter(el => el.getClientRects().length); if (!nodes.length)
    return; const first = nodes[0], last = nodes.at(-1); if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  }
  else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  } }
  return <dialog ref={ref} className={`modal ${wide ? 'modal-wide' : ''} ${className}`} aria-labelledby={id} onCancel={e => { e.preventDefault(); onClose(); }} onClick={e => { if (e.target === ref.current) {
    const r = ref.current.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
      onClose();
  } }} onKeyDown={keyDown}>
  <header className="modal-header"><div>{subtitle && <div className="eyebrow">{subtitle}</div>}<h2 id={id}>{title}</h2></div><button type="button" className="icon-button" aria-label="Close dialog" onClick={onClose}><Icon name="close" size={21}/></button></header>
  <div className="modal-body">{children}</div>
 </dialog>;
}
