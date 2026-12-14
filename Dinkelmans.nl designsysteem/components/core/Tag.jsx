import React from "react";

const cx = (...a) => a.filter(Boolean).join(" ");
export function Tag({ icon, onRemove, className, children, ...rest }) {
  return (
    <span className={cx("dk-tag", className)} {...rest}>
      {icon && <i className={"ph-duotone ph-" + icon} />}
      {children}
      {onRemove && <button aria-label="Verwijder" onClick={onRemove}><i className="ph-bold ph-x" /></button>}
    </span>
  );
}
