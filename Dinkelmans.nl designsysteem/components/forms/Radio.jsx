import React from "react";

const cx = (...a) => a.filter(Boolean).join(" ");
export function Radio({ label, description, className, ...rest }) {
  return (
    <label className={cx("dk-choice", className)}>
      <input type="radio" className="dk-radio" {...rest} />
      {(label || description) && <span>{label}{description && <small>{description}</small>}</span>}
    </label>
  );
}
