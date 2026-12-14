import React from "react";

const cx = (...a) => a.filter(Boolean).join(" ");
export function Avatar({ name = "", size = 36, className }) {
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((s) => s[0].toUpperCase()).join("");
  return <span className={cx("dk-avatar", className)} style={{ width: size, height: size, fontSize: size * 0.4 }} aria-label={name}>{initials}</span>;
}
