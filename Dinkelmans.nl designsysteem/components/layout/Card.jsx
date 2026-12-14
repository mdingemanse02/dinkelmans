import React from "react";

const cx = (...a) => a.filter(Boolean).join(" ");
export function Card({ as: Tag = "div", variant = "default", interactive, className, style, children, ...rest }) {
  return (
    <Tag className={cx("dk-card", variant !== "default" && "dk-card--" + variant, interactive && "dk-card--interactive", className)} style={style} {...rest}>
      {children}
    </Tag>
  );
}
