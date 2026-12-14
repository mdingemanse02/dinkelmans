import React from "react";

const cx = (...a) => a.filter(Boolean).join(" ");
export function Checkbox({ label, description, className, ...rest }) {
  return (
    <label className={cx("dk-choice", className)}>
      <input type="checkbox" className="dk-check" {...rest} />
      {(label || description) && <span>{label}{description && <small>{description}</small>}</span>}
    </label>
  );
}
