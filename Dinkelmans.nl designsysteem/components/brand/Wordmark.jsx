import React from "react";

const cx = (...a) => a.filter(Boolean).join(" ");
export function Wordmark({ size = 28, variant = "full", inverse, className }) {
  if (variant === "mark") {
    return <span className={cx("dk-mark", className)} style={{ width: size, height: size, fontSize: size * 0.62 }} aria-label="dinkelmans.nl">d<span>.</span></span>;
  }
  return (
    <span className={cx("dk-wordmark", inverse && "dk-wordmark--inverse", className)} style={{ fontSize: size }} aria-label="dinkelmans.nl">
      dinkelmans<span className="dk-wordmark__tld">.nl</span>
    </span>
  );
}
