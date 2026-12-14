import React from "react";

const cx = (...a) => a.filter(Boolean).join(" ");
const ICON = { neutral: "info", success: "check-circle", danger: "warning-circle" };
export function Toast({ tone = "neutral", icon, title, message, onClose, className }) {
  return (
    <div role="status" className={cx("dk-toast", tone !== "neutral" && "dk-toast--" + tone, className)}>
      <i className={"ph-duotone ph-" + (icon || ICON[tone])} />
      <div>{title && <strong>{title}</strong>}{message && <span>{message}</span>}</div>
      {onClose && <button aria-label="Sluiten" onClick={onClose}><i className="ph-bold ph-x" /></button>}
    </div>
  );
}
