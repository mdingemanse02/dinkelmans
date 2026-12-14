import React from "react";

const cx = (...a) => a.filter(Boolean).join(" ");
export function NavItem({ icon, active, as: Tag = "button", className, children, ...rest }) {
  return (
    <Tag className={cx("dk-navitem", active && "is-active", className)} aria-current={active ? "page" : undefined} {...rest}>
      {icon && <i className={"ph-duotone ph-" + icon} />}
      {children}
    </Tag>
  );
}
