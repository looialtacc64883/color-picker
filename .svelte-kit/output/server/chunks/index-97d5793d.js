import { c as create_ssr_component, e as escape, a as add_attribute, b as each } from "./app-cb224145.js";
var index_svelte_svelte_type_style_lang = "";
const css = {
  code: `.container.svelte-1ryyxu6.svelte-1ryyxu6{max-width:1000px;margin:0 auto;padding:2rem;font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif}.header.svelte-1ryyxu6.svelte-1ryyxu6{text-align:center;margin-bottom:2rem}.header.svelte-1ryyxu6 h1.svelte-1ryyxu6{font-size:2.5rem;background:linear-gradient(135deg, #667eea 0%, #764ba2 100%);-webkit-background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:0.5rem}.header.svelte-1ryyxu6 p.svelte-1ryyxu6{color:#666;font-size:1.1rem}.input-section.svelte-1ryyxu6.svelte-1ryyxu6{background:#f8f9fa;padding:2rem;border-radius:12px;margin-bottom:2rem}.input-form.svelte-1ryyxu6.svelte-1ryyxu6{display:flex;gap:1rem;align-items:center;margin-bottom:1rem}.color-preview.svelte-1ryyxu6.svelte-1ryyxu6{width:60px;height:60px;border-radius:8px;border:3px solid #ddd;flex-shrink:0;transition:all 0.2s}input[type="text"].svelte-1ryyxu6.svelte-1ryyxu6{flex:1;padding:12px 16px;font-size:1.1rem;font-family:'Courier New', monospace;border:2px solid #e0e0e0;border-radius:8px;transition:border-color 0.2s}input[type="text"].svelte-1ryyxu6.svelte-1ryyxu6:focus{outline:none;border-color:#667eea}.btn.svelte-1ryyxu6.svelte-1ryyxu6{padding:12px 24px;border:none;border-radius:8px;font-size:1rem;font-weight:600;cursor:pointer;transition:all 0.2s}.btn.svelte-1ryyxu6.svelte-1ryyxu6:hover{transform:translateY(-2px);box-shadow:0 4px 12px rgba(0,0,0,0.15)}.btn-primary.svelte-1ryyxu6.svelte-1ryyxu6{background:#667eea;color:white}.btn-secondary.svelte-1ryyxu6.svelte-1ryyxu6{background:#e53e3e;color:white}.btn-success.svelte-1ryyxu6.svelte-1ryyxu6{background:#48bb78;color:white}.validation-result.svelte-1ryyxu6.svelte-1ryyxu6{padding:1rem;border-radius:8px;margin-top:1rem;animation:svelte-1ryyxu6-slideIn 0.3s ease-out}@keyframes svelte-1ryyxu6-slideIn{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}.validation-result.valid.svelte-1ryyxu6.svelte-1ryyxu6{background:#d4edda;border:2px solid #28a745}.validation-result.invalid.svelte-1ryyxu6.svelte-1ryyxu6{background:#f8d7da;border:2px solid #dc3545}.validation-preview.svelte-1ryyxu6.svelte-1ryyxu6{display:flex;gap:1rem;align-items:center;margin-top:0.5rem}.validation-swatch.svelte-1ryyxu6.svelte-1ryyxu6{width:80px;height:80px;border-radius:8px;border:2px solid #333}.validation-details.svelte-1ryyxu6.svelte-1ryyxu6{flex:1}.validation-details.svelte-1ryyxu6 code.svelte-1ryyxu6{background:rgba(0,0,0,0.1);padding:2px 6px;border-radius:4px;font-family:'Courier New', monospace}.palette-header.svelte-1ryyxu6.svelte-1ryyxu6{display:flex;justify-content:space-between;align-items:center;margin-bottom:1.5rem}.palette-header.svelte-1ryyxu6 h2.svelte-1ryyxu6{font-size:1.8rem;color:#333}.palette-stats.svelte-1ryyxu6.svelte-1ryyxu6{font-size:1rem;color:#666}.color-grid.svelte-1ryyxu6.svelte-1ryyxu6{display:grid;grid-template-columns:repeat(auto-fill, minmax(220px, 1fr));gap:1.5rem}.color-card.svelte-1ryyxu6.svelte-1ryyxu6{background:white;border-radius:12px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.1);transition:transform 0.2s, box-shadow 0.2s}.color-card.svelte-1ryyxu6.svelte-1ryyxu6:hover{transform:translateY(-4px);box-shadow:0 8px 16px rgba(0,0,0,0.15)}.color-swatch.svelte-1ryyxu6.svelte-1ryyxu6{height:140px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-family:'Courier New', monospace;font-size:1.2rem;font-weight:bold;cursor:pointer;position:relative}.color-swatch.svelte-1ryyxu6.svelte-1ryyxu6:hover::after{content:'\u{1F4CB} Click to copy';position:absolute;bottom:10px;background:rgba(0,0,0,0.7);color:white;padding:4px 8px;border-radius:4px;font-size:0.8rem}.color-info.svelte-1ryyxu6.svelte-1ryyxu6{padding:1rem}.color-info.svelte-1ryyxu6 h3.svelte-1ryyxu6{margin:0 0 0.5rem 0;font-size:1rem;color:#333}.color-info.svelte-1ryyxu6 p.svelte-1ryyxu6{margin:0.25rem 0;font-size:0.9rem;color:#666;font-family:'Courier New', monospace}.color-actions.svelte-1ryyxu6.svelte-1ryyxu6{padding:0 1rem 1rem 1rem}.btn-delete.svelte-1ryyxu6.svelte-1ryyxu6{width:100%;background:#e53e3e;color:white;padding:8px;border:none;border-radius:6px;cursor:pointer;font-size:0.9rem;transition:background 0.2s}.btn-delete.svelte-1ryyxu6.svelte-1ryyxu6:hover{background:#c53030}.empty-state.svelte-1ryyxu6.svelte-1ryyxu6{text-align:center;padding:4rem 2rem;color:#999}.empty-state.svelte-1ryyxu6 h3.svelte-1ryyxu6{font-size:2rem;margin-bottom:1rem}.empty-state.svelte-1ryyxu6 p.svelte-1ryyxu6{font-size:1.1rem;margin-bottom:0.5rem}`,
  map: null
};
function isValidHex(color) {
  const hexPattern = /^#?([0-9A-F]{3}){1,2}$/i;
  return hexPattern.test(color);
}
function normalizeHex(color) {
  let normalized = color.replace("#", "").toUpperCase();
  if (normalized.length === 3) {
    normalized = normalized.split("").map((char) => char + char).join("");
  }
  return "#" + normalized;
}
function hexToRgb(hex) {
  const normalized = normalizeHex(hex);
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(normalized);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}
const Routes = create_ssr_component(($$result, $$props, $$bindings, slots) => {
  let hexString;
  let colorInput = "";
  let colorsList = [
    {
      id: 1,
      hex: "#FF6347",
      rgb: { r: 255, g: 99, b: 71 },
      rgbString: "rgb(255, 99, 71)",
      name: "Tomato"
    },
    {
      id: 2,
      hex: "#87CEEB",
      rgb: { r: 135, g: 206, b: 235 },
      rgbString: "rgb(135, 206, 235)",
      name: "SkyBlue"
    },
    {
      id: 3,
      hex: "#FFD700",
      rgb: { r: 255, g: 215, b: 0 },
      rgbString: "rgb(255, 215, 0)",
      name: "Gold"
    }
  ];
  function getContrastColor(hex) {
    const rgb = hexToRgb(hex);
    if (!rgb)
      return "#000000";
    const luminance = (0.299 * rgb.r + 0.587 * rgb.g + 0.114 * rgb.b) / 255;
    return luminance > 0.5 ? "#000000" : "#FFFFFF";
  }
  let red = 120;
  let green = 200;
  let blue = 50;
  const toHex = (v) => Number(v).toString(16).padStart(2, "0");
  $$result.css.add(css);
  hexString = `#${toHex(red)}${toHex(green)}${toHex(blue)}`.toUpperCase();
  return `



<div class="${"container svelte-1ryyxu6"}">
  <div class="${"header svelte-1ryyxu6"}"><h1 class="${"svelte-1ryyxu6"}">\u{1F3A8} Play With Colours</h1>
    <p class="${"svelte-1ryyxu6"}">Create and manage your color palette with hex codes</p></div>

  
  <div class="${"input-section svelte-1ryyxu6"}">
    <form class="${"input-form svelte-1ryyxu6"}">
      <div class="${"color-preview svelte-1ryyxu6"}" style="${"background-color: " + escape(isValidHex(colorInput) ? normalizeHex(colorInput) : hexString)}"></div>

      
      <input type="${"text"}" placeholder="${"Enter color (e.g., #FF5733 or F90)"}" class="${"svelte-1ryyxu6"}"${add_attribute("value", colorInput, 0)}>

      
      <div style="${"display:flex; flex-direction:column; gap:0.5rem; width:320px;"}"><div style="${"display:flex; align-items:center; gap:0.5rem;"}"><label style="${"width:48px; font-weight:700;"}">R</label>
          <input type="${"range"}" min="${"0"}" max="${"255"}"${add_attribute("value", red, 0)}>
          <div style="${"width:40px; text-align:right; font-weight:700;"}">${escape(red)}</div></div>
        <div style="${"display:flex; align-items:center; gap:0.5rem;"}"><label style="${"width:48px; font-weight:700;"}">G</label>
          <input type="${"range"}" min="${"0"}" max="${"255"}"${add_attribute("value", green, 0)}>
          <div style="${"width:40px; text-align:right; font-weight:700;"}">${escape(green)}</div></div>
        <div style="${"display:flex; align-items:center; gap:0.5rem;"}"><label style="${"width:48px; font-weight:700;"}">B</label>
          <input type="${"range"}" min="${"0"}" max="${"255"}"${add_attribute("value", blue, 0)}>
          <div style="${"width:40px; text-align:right; font-weight:700;"}">${escape(blue)}</div></div></div>

      
      <button type="${"submit"}" class="${"btn btn-primary svelte-1ryyxu6"}">Validate
      </button></form>

    
    ${``}</div>

  
  
  ${colorsList.length > 0 ? `<div class="${"palette-section"}"><div class="${"palette-header svelte-1ryyxu6"}"><div><h2 class="${"svelte-1ryyxu6"}">My Color Palette</h2>
          <p class="${"palette-stats svelte-1ryyxu6"}"><strong>${escape(colorsList.length)}</strong> ${escape(colorsList.length === 1 ? "color" : "colors")} in your palette
          </p></div>
        <button class="${"btn btn-secondary svelte-1ryyxu6"}">\u{1F5D1}\uFE0F Clear All
        </button></div>

      
      <div class="${"color-grid svelte-1ryyxu6"}">${each(colorsList, (color) => `<div class="${"color-card svelte-1ryyxu6"}">
            <div class="${"color-swatch svelte-1ryyxu6"}" style="${"background-color: " + escape(color.hex) + "; color: " + escape(getContrastColor(color.hex)) + ";"}"><span>${escape(color.hex)}</span></div>

            
            <div class="${"color-info svelte-1ryyxu6"}"><h3 class="${"svelte-1ryyxu6"}">${escape(color.name)}</h3>
              <p class="${"svelte-1ryyxu6"}"><strong>HEX:</strong> ${escape(color.hex)}</p>
              <p class="${"svelte-1ryyxu6"}"><strong>RGB:</strong> ${escape(color.rgbString)}</p></div>

            
            <div class="${"color-actions svelte-1ryyxu6"}"><button class="${"btn-delete svelte-1ryyxu6"}">Delete
              </button></div>
          </div>`)}</div></div>` : `
    <div class="${"empty-state svelte-1ryyxu6"}"><h3 class="${"svelte-1ryyxu6"}">\u{1F3A8} No colors yet!</h3>
      <p class="${"svelte-1ryyxu6"}">Start building your palette by adding a hex color code above.</p>
      <p style="${"margin-top: 1rem; color: #667eea;"}" class="${"svelte-1ryyxu6"}"><strong>Try these:</strong> #FF6347 \u2022 #87CEEB \u2022 #FFD700 \u2022 #98FB98</p></div>`}</div>

`;
});
export { Routes as default };
