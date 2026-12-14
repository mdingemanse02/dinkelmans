import React from "react";

const cx = (...a) => a.filter(Boolean).join(" ");
export function Badge({ tone = "neutral", dot, className, children, ...rest }) {
  return (
    <span className={cx("dk-badge", "dk-badge--" + tone, className)} {...rest}>
      {dot && <span className="dk-badge__dot" />}
      {children}
    </span>
  );
}
