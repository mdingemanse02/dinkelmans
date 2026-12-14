import React from "react";

const cx = (...a) => a.filter(Boolean).join(" ");
export function IconButton({ icon, label, variant = "ghost", size = "md", className, ...rest }) {
  return (
    <button aria-label={label} title={label} className={cx("dk-iconbtn", variant !== "ghost" && "dk-iconbtn--" + variant, size === "sm" && "dk-iconbtn--sm", className)} {...rest}>
      <i className={"ph-bold ph-" + icon} />
    </button>
  );
}
