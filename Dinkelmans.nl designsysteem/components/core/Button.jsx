import React from "react";

const cx = (...a) => a.filter(Boolean).join(" ");
export function Button({ variant = "primary", size = "md", icon, iconRight, block, className, children, ...rest }) {
  return (
    <button className={cx("dk-btn", "dk-btn--" + variant, size !== "md" && "dk-btn--" + size, block && "dk-btn--block", className)} {...rest}>
      {icon && <i className={"ph-bold ph-" + icon} />}
      {children}
      {iconRight && <i className={"ph-bold ph-" + iconRight} />}
    </button>
  );
}
