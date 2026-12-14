import React from "react";

const cx = (...a) => a.filter(Boolean).join(" ");
export function Tooltip({ label, side = "top", children }) {
  return (
    <span className="dk-tipwrap">
      {children}
      <span role="tooltip" className={cx("dk-tip", side === "bottom" && "dk-tip--bottom")}>{label}</span>
    </span>
  );
}
