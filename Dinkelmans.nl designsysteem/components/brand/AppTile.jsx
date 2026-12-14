import React from "react";

const cx = (...a) => a.filter(Boolean).join(" ");
export function AppTile({ icon, title, subtitle, tone = "orange", href, badge, className, ...rest }) {
  const Tag = href ? "a" : "button";
  return (
    <Tag className={cx("dk-tile", className)} href={href} {...rest}>
      <span className={"dk-tile__icon dk-tone--" + tone}><i className={"ph-duotone ph-" + icon} /></span>
      {badge ? <span style={{ position: "absolute", top: 16, right: 16 }}>{badge}</span> : <i className="ph-bold ph-arrow-up-right dk-tile__arrow" />}
      <span>
        <span className="dk-tile__title" style={{ display: "block" }}>{title}</span>
        {subtitle && <span className="dk-tile__sub" style={{ display: "block" }}>{subtitle}</span>}
      </span>
    </Tag>
  );
}
