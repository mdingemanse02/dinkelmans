import React from "react";

const cx = (...a) => a.filter(Boolean).join(" ");
export function Select({ label, hint, options = [], id, className, ...rest }) {
  const fid = id || (label ? "sel-" + String(label).toLowerCase().replace(/\W+/g, "-") : undefined);
  return (
    <div className={cx("dk-field", className)}>
      {label && <label className="dk-field__label" htmlFor={fid}>{label}</label>}
      <select id={fid} className="dk-select" {...rest}>
        {options.map((o) => {
          const v = typeof o === "string" ? o : o.value;
          return <option key={v} value={v}>{typeof o === "string" ? o : o.label}</option>;
        })}
      </select>
      {hint && <span className="dk-field__hint">{hint}</span>}
    </div>
  );
}
