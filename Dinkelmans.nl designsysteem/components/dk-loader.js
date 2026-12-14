/* Resolves the component namespace from _ds_bundle.js; falls back to compiling the .jsx sources in-browser when the bundle is not there yet. Needs React + Babel standalone loaded first. */
(function () {
  for (const k of Object.keys(window)) { try { const v = window[k]; if (v && typeof v === "object" && v.AppTile && v.Wordmark) { window.DK = v; return; } } catch (e) {} }
  const base = document.currentScript.src.replace(/dk-loader\.js.*$/, "");
  const files = ["core/Button", "core/IconButton", "core/Badge", "core/Tag", "forms/Input", "forms/Select", "forms/Checkbox", "forms/Radio", "forms/Switch", "layout/Card", "layout/Tabs", "layout/NavItem", "overlay/Dialog", "overlay/Toast", "overlay/Tooltip", "brand/Wordmark", "brand/AppTile", "brand/Avatar"];
  const DK = {};
  files.forEach(function (f) {
    const name = f.split("/")[1];
    const x = new XMLHttpRequest(); x.open("GET", base + f + ".jsx", false); x.send();
    let src = x.responseText.replace(/^import .*$/m, "").replace(/export function/g, "function");
    const code = Babel.transform("(function(){" + src + "\nreturn " + name + ";})()", { presets: ["react"] }).code;
    DK[name] = (0, eval)(code);
  });
  window.DK = DK;
})();
