import React from "react";

const cx = (...a) => a.filter(Boolean).join(" ");
export function Input({ label, hint, error, icon, id, className, ...rest }) {
  const fid = id || (label ? "in-" + String(label).toLowerCase().replace(/\W+/g, "-") : undefined);
  return (
    <div className={cx("dk-field", className)}>
      {label && <label className="dk-field__label" htmlFor={fid}>{label}</label>}
      <div className="dk-inputwrap">
        {icon && <i className={"ph-bold ph-" + icon} />}
        <input id={fid} className={cx("dk-input", error && "dk-input--error")} {...rest} />
      </div>
      {error ? <span className="dk-field__error">{error}</span> : hint && <span className="dk-field__hint">{hint}</span>}
    </div>
  );
}
