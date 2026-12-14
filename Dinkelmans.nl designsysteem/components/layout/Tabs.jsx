import React from "react";

const cx = (...a) => a.filter(Boolean).join(" ");
export function Tabs({ items = [], value, onChange, className }) {
  return (
    <div role="tablist" className={cx("dk-tabs", className)}>
      {items.map((it) => (
        <button key={it.id} role="tab" aria-selected={value === it.id} className="dk-tab" onClick={() => onChange && onChange(it.id)}>
          {it.icon && <i className={"ph-bold ph-" + it.icon} />}
          {it.label}
        </button>
      ))}
    </div>
  );
}
