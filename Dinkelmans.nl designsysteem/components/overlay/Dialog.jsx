import React from "react";

export function Dialog({ open, title, onClose, actions, children }) {
  if (!open) return null;
  return (
    <div className="dk-backdrop" onClick={(e) => e.target === e.currentTarget && onClose && onClose()}>
      <div className="dk-dialog" role="dialog" aria-modal="true" aria-label={title}>
        <div className="dk-dialog__head">
          <div className="dk-dialog__title">{title}</div>
          {onClose && <button className="dk-iconbtn dk-iconbtn--sm" aria-label="Sluiten" onClick={onClose}><i className="ph-bold ph-x" /></button>}
        </div>
        {children}
        {actions && <div className="dk-dialog__actions">{actions}</div>}
      </div>
    </div>
  );
}
