/* ARCHIVO GENERADO por tools/build-jsx.mjs — no editar a mano.
   Fuentes: jsx/tweaks-panel.jsx, jsx/coyongos.jsx, jsx/sections.jsx, jsx/carnival-section.jsx, jsx/app.jsx
   Tras cambiar esos .jsx, ejecuta: node tools/build-jsx.mjs */
/* ---- jsx/tweaks-panel.jsx ---- */
"use strict";

function _toArray(r) { return _arrayWithHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableRest(); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)
// Copied omelette starter. Re-running copy_starter_component with this kind overwrites this file with the latest version (page content is unaffected).

/* BEGIN USAGE */
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
// Exports (to window): useTweaks, TweaksPanel, TweakSection, TweakRow, TweakSlider,
//   TweakToggle, TweakRadio, TweakSelect, TweakText, TweakNumber, TweakColor, TweakButton.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "palette": ["#D97757", "#29261b", "#f6f4ef"],
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        options={['#D97757', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakColor  label="Palette" value={t.palette}
//                        options={[['#D97757', '#29261b', '#f6f4ef'],
//                                  ['#475569', '#0f172a', '#f1f5f9']]}
//                        onChange={(v) => setTweak('palette', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// TweakRadio is the segmented control for 2–3 short options (auto-falls-back to
// TweakSelect past ~16/~10 chars per label); reach for TweakSelect directly when
// options are many or long. For color tweaks always curate 3-4 options rather than
// a free picker; an option can also be a whole 2–5 color palette (the stored value
// is the array). The Tweak* controls are a floor, not a ceiling — build custom
// controls inside the panel if a tweak calls for UI they don't cover.
/* END USAGE */
// ─────────────────────────────────────────────────────────────────────────────

var __TWEAKS_STYLE = "\n  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;\n    max-height:calc(100vh - 32px);display:flex;flex-direction:column;\n    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;\n    background:rgba(250,249,247,.78);color:#29261b;\n    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);\n    border:.5px solid rgba(255,255,255,.6);border-radius:14px;\n    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);\n    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}\n  .twk-hd{display:flex;align-items:center;justify-content:space-between;\n    padding:10px 8px 10px 14px;cursor:move;user-select:none}\n  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}\n  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);\n    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}\n  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}\n  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;\n    overflow-y:auto;overflow-x:hidden;min-height:0;\n    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}\n  .twk-body::-webkit-scrollbar{width:8px}\n  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}\n  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;\n    border:2px solid transparent;background-clip:content-box}\n  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);\n    border:2px solid transparent;background-clip:content-box}\n  .twk-row{display:flex;flex-direction:column;gap:5px}\n  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}\n  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;\n    color:rgba(41,38,27,.72)}\n  .twk-lbl>span:first-child{font-weight:500}\n  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}\n\n  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;\n    color:rgba(41,38,27,.45);padding:10px 0 0}\n  .twk-sect:first-child{padding-top:0}\n\n  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;\n    border:.5px solid rgba(0,0,0,.1);border-radius:7px;\n    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}\n  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}\n  select.twk-field{padding-right:22px;\n    background-image:url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>\");\n    background-repeat:no-repeat;background-position:right 8px center}\n\n  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;\n    border-radius:999px;background:rgba(0,0,0,.12);outline:none}\n  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;\n    width:14px;height:14px;border-radius:50%;background:#fff;\n    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}\n  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;\n    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}\n\n  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;\n    background:rgba(0,0,0,.06);user-select:none}\n  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;\n    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);\n    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}\n  .twk-seg.dragging .twk-seg-thumb{transition:none}\n  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;\n    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;\n    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;\n    overflow-wrap:anywhere}\n\n  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;\n    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}\n  .twk-toggle[data-on=\"1\"]{background:#34c759}\n  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;\n    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}\n  .twk-toggle[data-on=\"1\"] i{transform:translateX(14px)}\n\n  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;\n    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}\n  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;\n    user-select:none;padding-right:8px}\n  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;\n    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;\n    outline:none;color:inherit;-moz-appearance:textfield}\n  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{\n    -webkit-appearance:none;margin:0}\n  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}\n\n  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;\n    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}\n  .twk-btn:hover{background:rgba(0,0,0,.88)}\n  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}\n  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}\n\n  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;\n    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;\n    background:transparent;flex-shrink:0}\n  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}\n  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}\n  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}\n\n  .twk-chips{display:flex;gap:6px}\n  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;\n    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;\n    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);\n    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}\n  .twk-chip:hover{transform:translateY(-1px);\n    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}\n  .twk-chip[data-on=\"1\"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),\n    0 2px 6px rgba(0,0,0,.15)}\n  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;\n    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}\n  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}\n  .twk-chip>span>i:first-child{box-shadow:none}\n  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;\n    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}\n";

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  var _React$useState = React.useState(defaults),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    values = _React$useState2[0],
    setValues = _React$useState2[1];
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  var setTweak = React.useCallback(function (keyOrEdits, val) {
    var edits = _typeof(keyOrEdits) === 'object' && keyOrEdits !== null ? keyOrEdits : _defineProperty({}, keyOrEdits, val);
    setValues(function (prev) {
      return _objectSpread(_objectSpread({}, prev), edits);
    });
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits: edits
    }, '*');
    // Same-window signal so in-page listeners (deck-stage rail thumbnails)
    // can react — the parent message only reaches the host, not peers.
    window.dispatchEvent(new CustomEvent('tweakchange', {
      detail: edits
    }));
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel(_ref2) {
  var _ref2$title = _ref2.title,
    title = _ref2$title === void 0 ? 'Tweaks' : _ref2$title,
    children = _ref2.children;
  var _React$useState3 = React.useState(false),
    _React$useState4 = _slicedToArray(_React$useState3, 2),
    open = _React$useState4[0],
    setOpen = _React$useState4[1];
  var dragRef = React.useRef(null);
  var offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  var PAD = 16;
  var clampToViewport = React.useCallback(function () {
    var panel = dragRef.current;
    if (!panel) return;
    var w = panel.offsetWidth,
      h = panel.offsetHeight;
    var maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    var maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(function () {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return function () {
        return window.removeEventListener('resize', clampToViewport);
      };
    }
    var ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return function () {
      return ro.disconnect();
    };
  }, [open, clampToViewport]);
  React.useEffect(function () {
    var onMsg = function onMsg(e) {
      var _e$data;
      var t = e === null || e === void 0 || (_e$data = e.data) === null || _e$data === void 0 ? void 0 : _e$data.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return function () {
      return window.removeEventListener('message', onMsg);
    };
  }, []);
  var dismiss = function dismiss() {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  var onDragStart = function onDragStart(e) {
    var panel = dragRef.current;
    if (!panel) return;
    var r = panel.getBoundingClientRect();
    var sx = e.clientX,
      sy = e.clientY;
    var startRight = window.innerWidth - r.right;
    var startBottom = window.innerHeight - r.bottom;
    var move = function move(ev) {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    var _up = function up() {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', _up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', _up);
  };

  // data-om-starter: inert presence marker — Claude Design's starter-usage
  // probe reads it. The closed panel renders nothing, so the marker rides
  // the <html> element as an attribute instead of a rendered node — zero
  // elements added, so page CSS (even structural selectors like
  // :nth-child) can never observe it. It records that the page WIRES a
  // tweaks panel, whether or not the panel is open. Keep this effect.
  React.useEffect(function () {
    document.documentElement.setAttribute('data-om-starter', 'tweaks-panel');
    return function () {
      return document.documentElement.removeAttribute('data-om-starter');
    };
  }, []);
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    "data-omelette-chrome": "",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: function onMouseDown(e) {
      return e.stopPropagation();
    },
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children)));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection(_ref3) {
  var label = _ref3.label,
    children = _ref3.children;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow(_ref4) {
  var label = _ref4.label,
    value = _ref4.value,
    children = _ref4.children,
    _ref4$inline = _ref4.inline,
    inline = _ref4$inline === void 0 ? false : _ref4$inline;
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider(_ref5) {
  var label = _ref5.label,
    value = _ref5.value,
    _ref5$min = _ref5.min,
    min = _ref5$min === void 0 ? 0 : _ref5$min,
    _ref5$max = _ref5.max,
    max = _ref5$max === void 0 ? 100 : _ref5$max,
    _ref5$step = _ref5.step,
    step = _ref5$step === void 0 ? 1 : _ref5$step,
    _ref5$unit = _ref5.unit,
    unit = _ref5$unit === void 0 ? '' : _ref5$unit,
    _onChange = _ref5.onChange;
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: "".concat(value).concat(unit)
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: function onChange(e) {
      return _onChange(Number(e.target.value));
    }
  }));
}
function TweakToggle(_ref6) {
  var label = _ref6.label,
    value = _ref6.value,
    onChange = _ref6.onChange;
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: function onClick() {
      return onChange(!value);
    }
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio(_ref7) {
  var _$3$options$length;
  var label = _ref7.label,
    value = _ref7.value,
    options = _ref7.options,
    _onChange2 = _ref7.onChange;
  var trackRef = React.useRef(null);
  var _React$useState5 = React.useState(false),
    _React$useState6 = _slicedToArray(_React$useState5, 2),
    dragging = _React$useState6[0],
    setDragging = _React$useState6[1];
  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  var valueRef = React.useRef(value);
  valueRef.current = value;

  // Segments wrap mid-word once per-segment width runs out. The track is
  // ~248px (280 panel − 28 body pad − 4 seg pad), each button loses 12px
  // to its own padding, and 11.5px system-ui averages ~6.3px/char — so 2
  // options fit ~16 chars each, 3 fit ~10. Past that (or >3 options), fall
  // back to a dropdown rather than wrap.
  var labelLen = function labelLen(o) {
    return String(_typeof(o) === 'object' ? o.label : o).length;
  };
  var maxLen = options.reduce(function (m, o) {
    return Math.max(m, labelLen(o));
  }, 0);
  var fitsAsSegments = maxLen <= ((_$3$options$length = {
    2: 16,
    3: 10
  }[options.length]) !== null && _$3$options$length !== void 0 ? _$3$options$length : 0);
  if (!fitsAsSegments) {
    // <select> emits strings — map back to the original option value so the
    // fallback stays type-preserving (numbers, booleans) like the segment path.
    var resolve = function resolve(s) {
      var m = options.find(function (o) {
        return String(_typeof(o) === 'object' ? o.value : o) === s;
      });
      return m === undefined ? s : _typeof(m) === 'object' ? m.value : m;
    };
    return /*#__PURE__*/React.createElement(TweakSelect, {
      label: label,
      value: value,
      options: options,
      onChange: function onChange(s) {
        return _onChange2(resolve(s));
      }
    });
  }
  var opts = options.map(function (o) {
    return _typeof(o) === 'object' ? o : {
      value: o,
      label: o
    };
  });
  var idx = Math.max(0, opts.findIndex(function (o) {
    return o.value === value;
  }));
  var n = opts.length;
  var segAt = function segAt(clientX) {
    var r = trackRef.current.getBoundingClientRect();
    var inner = r.width - 4;
    var i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  var onPointerDown = function onPointerDown(e) {
    setDragging(true);
    var v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) _onChange2(v0);
    var move = function move(ev) {
      if (!trackRef.current) return;
      var v = segAt(ev.clientX);
      if (v !== valueRef.current) _onChange2(v);
    };
    var _up2 = function up() {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', _up2);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', _up2);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: "calc(2px + ".concat(idx, " * (100% - 4px) / ").concat(n, ")"),
      width: "calc((100% - 4px) / ".concat(n, ")")
    }
  }), opts.map(function (o) {
    return /*#__PURE__*/React.createElement("button", {
      key: o.value,
      type: "button",
      role: "radio",
      "aria-checked": o.value === value
    }, o.label);
  })));
}
function TweakSelect(_ref8) {
  var label = _ref8.label,
    value = _ref8.value,
    options = _ref8.options,
    _onChange3 = _ref8.onChange;
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: function onChange(e) {
      return _onChange3(e.target.value);
    }
  }, options.map(function (o) {
    var v = _typeof(o) === 'object' ? o.value : o;
    var l = _typeof(o) === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText(_ref9) {
  var label = _ref9.label,
    value = _ref9.value,
    placeholder = _ref9.placeholder,
    _onChange4 = _ref9.onChange;
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: function onChange(e) {
      return _onChange4(e.target.value);
    }
  }));
}
function TweakNumber(_ref0) {
  var label = _ref0.label,
    value = _ref0.value,
    min = _ref0.min,
    max = _ref0.max,
    _ref0$step = _ref0.step,
    step = _ref0$step === void 0 ? 1 : _ref0$step,
    _ref0$unit = _ref0.unit,
    unit = _ref0$unit === void 0 ? '' : _ref0$unit,
    _onChange5 = _ref0.onChange;
  var clamp = function clamp(n) {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  var startRef = React.useRef({
    x: 0,
    val: 0
  });
  var onScrubStart = function onScrubStart(e) {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    var decimals = (String(step).split('.')[1] || '').length;
    var move = function move(ev) {
      var dx = ev.clientX - startRef.current.x;
      var raw = startRef.current.val + dx * step;
      var snapped = Math.round(raw / step) * step;
      _onChange5(clamp(Number(snapped.toFixed(decimals))));
    };
    var _up3 = function up() {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', _up3);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', _up3);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: function onChange(e) {
      return _onChange5(clamp(Number(e.target.value)));
    }
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}

// Relative-luminance contrast pick — checkmarks drawn over a swatch need to
// read on both #111 and #fafafa without per-option configuration. Hex input
// only (#rgb / #rrggbb); named or rgb()/hsl() colors fall through to "light".
function __twkIsLight(hex) {
  var h = String(hex).replace('#', '');
  var x = h.length === 3 ? h.replace(/./g, function (c) {
    return c + c;
  }) : h.padEnd(6, '0');
  var n = parseInt(x.slice(0, 6), 16);
  if (Number.isNaN(n)) return true;
  var r = n >> 16 & 255,
    g = n >> 8 & 255,
    b = n & 255;
  return r * 299 + g * 587 + b * 114 > 148000;
}
var __TwkCheck = function __TwkCheck(_ref1) {
  var light = _ref1.light;
  return /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 14 14",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 7.2 5.8 10 11 4.2",
    fill: "none",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    stroke: light ? 'rgba(0,0,0,.78)' : '#fff'
  }));
};

// TweakColor — curated color/palette picker. Each option is either a single
// hex string or an array of 1-5 hex strings; the card adapts — a lone color
// renders solid, a palette renders colors[0] as the hero (left ~2/3) with the
// rest stacked in a sharp column on the right. onChange emits the
// option in the shape it was passed (string stays string, array stays array).
// Without options it falls back to the native color input for back-compat.
function TweakColor(_ref10) {
  var label = _ref10.label,
    value = _ref10.value,
    options = _ref10.options,
    _onChange6 = _ref10.onChange;
  if (!options || !options.length) {
    return /*#__PURE__*/React.createElement("div", {
      className: "twk-row twk-row-h"
    }, /*#__PURE__*/React.createElement("div", {
      className: "twk-lbl"
    }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
      type: "color",
      className: "twk-swatch",
      value: value,
      onChange: function onChange(e) {
        return _onChange6(e.target.value);
      }
    }));
  }
  // Native <input type=color> emits lowercase hex per the HTML spec, so
  // compare case-insensitively. String() guards JSON.stringify(undefined),
  // which returns the primitive undefined (no .toLowerCase).
  var key = function key(o) {
    return String(JSON.stringify(o)).toLowerCase();
  };
  var cur = key(value);
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-chips",
    role: "radiogroup"
  }, options.map(function (o, i) {
    var colors = Array.isArray(o) ? o : [o];
    var _colors = _toArray(colors),
      hero = _colors[0],
      rest = _arrayLikeToArray(_colors).slice(1);
    var sup = rest.slice(0, 4);
    var on = key(o) === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: "twk-chip",
      role: "radio",
      "aria-checked": on,
      "data-on": on ? '1' : '0',
      "aria-label": colors.join(', '),
      title: colors.join(' · '),
      style: {
        background: hero
      },
      onClick: function onClick() {
        return _onChange6(o);
      }
    }, sup.length > 0 && /*#__PURE__*/React.createElement("span", null, sup.map(function (c, j) {
      return /*#__PURE__*/React.createElement("i", {
        key: j,
        style: {
          background: c
        }
      });
    })), on && /*#__PURE__*/React.createElement(__TwkCheck, {
      light: __twkIsLight(hero)
    }));
  })));
}
function TweakButton(_ref11) {
  var label = _ref11.label,
    onClick = _ref11.onClick,
    _ref11$secondary = _ref11.secondary,
    secondary = _ref11$secondary === void 0 ? false : _ref11$secondary;
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks: useTweaks,
  TweaksPanel: TweaksPanel,
  TweakSection: TweakSection,
  TweakRow: TweakRow,
  TweakSlider: TweakSlider,
  TweakToggle: TweakToggle,
  TweakRadio: TweakRadio,
  TweakSelect: TweakSelect,
  TweakText: TweakText,
  TweakNumber: TweakNumber,
  TweakColor: TweakColor,
  TweakButton: TweakButton
});

/* ---- jsx/coyongos.jsx ---- */
"use strict";

function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
/* global React */
var _React = React,
  useState = _React.useState,
  useRef = _React.useRef,
  useEffect = _React.useEffect;

/* ============================================================
   Carnavarium logo assets.
   media/logo-animation.webm    the animation with a transparent background (Chrome, Edge, Firefox)
   media/logo-animation.mp4     the original After Effects export (light background; Safari fallback,
                                blended with "multiply" so its background disappears on the page)
   images/logo-carnavarium.png  final lockup (also the fallback)
   images/logo-mark.png         the three coyongos alone, square
   ============================================================ */

/* Plays the animation once, then holds on the crisp PNG.
   Falls back to the PNG if the video can't play (or reduced motion). */
function LogoAnimation() {
  var hostRef = useRef(null);
  var _useState = useState(false),
    _useState2 = _slicedToArray(_useState, 2),
    done = _useState2[0],
    setDone = _useState2[1];
  useEffect(function () {
    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDone(true);
      return;
    }
    var host = hostRef.current;
    if (!host) return;
    /* Reutiliza el video que index.html empezó a descargar desde el primer instante (window.__cvLogoPre);
       si no existe, crea uno igual. Así el video no se descarga dos veces. */
    var v = window.__cvLogoPre;
    if (!v) {
      v = document.createElement("video");
      v.src = v.canPlayType('video/webm; codecs="vp9"') ? "media/logo-animation.webm" : "media/logo-animation.mp4";
      v.preload = "auto";
    }
    v.muted = true;
    v.playsInline = true;
    v.setAttribute("playsinline", "");
    v.setAttribute("aria-label", "Carnavarium logo animation");
    if (/\.mp4($|\?)/.test(v.currentSrc || v.src)) v.style.mixBlendMode = "multiply";
    host.insertBefore(v, host.firstChild);
    var finished = false;
    var finish = function finish() {
      if (finished) return;
      finished = true;
      setDone(true);
    };
    var onPlaying = function onPlaying() {
      clearTimeout(guard);
      var d = isFinite(v.duration) ? Math.max(.6, v.duration - v.currentTime) : 4;
      window.__cvLogoStart = d;
      window.dispatchEvent(new CustomEvent("cv:logo-start", {
        detail: d
      }));
    };
    v.addEventListener("playing", onPlaying, {
      once: true
    });
    v.addEventListener("ended", finish);
    v.addEventListener("error", finish);
    var guard = setTimeout(function () {
      if (v.paused || v.readyState < 2) finish();
    }, 6000);
    var tryPlay = function tryPlay() {
      return v.play()["catch"](function () {
        var _kick = function kick() {
          v.play()["catch"](finish);
          window.removeEventListener("pointerdown", _kick);
          window.removeEventListener("keydown", _kick);
        };
        window.addEventListener("pointerdown", _kick, {
          once: true
        });
        window.addEventListener("keydown", _kick, {
          once: true
        });
      });
    };
    if (v.readyState >= 2) tryPlay();else {
      v.addEventListener("canplay", tryPlay, {
        once: true
      });
      if (v.networkState === 0 || v.networkState === 3) v.load();
    }
    return function () {
      clearTimeout(guard);
      v.removeEventListener("ended", finish);
      v.removeEventListener("error", finish);
    };
  }, []);
  useEffect(function () {
    if (!done) return;
    var v = window.__cvLogoPre || hostRef.current && hostRef.current.querySelector("video");
    if (v && v.parentNode) {
      try {
        v.pause();
      } catch (e) {}
      v.parentNode.removeChild(v);
    }
    window.__cvLogoDone = true;
    window.dispatchEvent(new Event("cv:logo-done"));
  }, [done]);
  return /*#__PURE__*/React.createElement("div", {
    ref: hostRef,
    className: "hero-logo" + (done ? " is-done" : "")
  }, /*#__PURE__*/React.createElement("img", {
    src: "images/logo-carnavarium.png",
    alt: "Carnavarium"
  }));
}
function LogoLockup(_ref) {
  var _ref$height = _ref.height,
    height = _ref$height === void 0 ? 38 : _ref$height,
    _ref$className = _ref.className,
    className = _ref$className === void 0 ? "" : _ref$className;
  return /*#__PURE__*/React.createElement("img", {
    src: "images/logo-carnavarium.png",
    alt: "Carnavarium",
    className: "logo-lockup " + className,
    style: {
      height: height,
      width: "auto"
    }
  });
}
function LogoMark(_ref2) {
  var _ref2$size = _ref2.size,
    size = _ref2$size === void 0 ? 40 : _ref2$size,
    _ref2$className = _ref2.className,
    className = _ref2$className === void 0 ? "" : _ref2$className;
  return /*#__PURE__*/React.createElement("img", {
    src: "images/logo-mark.png",
    alt: "",
    "aria-hidden": "true",
    className: "logo-mark " + className,
    style: {
      height: size,
      width: "auto"
    }
  });
}
window.LogoAnimation = LogoAnimation;
window.LogoLockup = LogoLockup;
window.LogoMark = LogoMark;

/* ---- jsx/sections.jsx ---- */
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _toConsumableArray(r) { return _arrayWithoutHoles(r) || _iterableToArray(r) || _unsupportedIterableToArray(r) || _nonIterableSpread(); }
function _nonIterableSpread() { throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _iterableToArray(r) { if ("undefined" != typeof Symbol && null != r[Symbol.iterator] || null != r["@@iterator"]) return Array.from(r); }
function _arrayWithoutHoles(r) { if (Array.isArray(r)) return _arrayLikeToArray(r); }
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
/* global React */
var _React = React,
  useState = _React.useState;

/* Trilingual helper — same mechanism as special-calypso.html (html[data-lang] + [data-l]) */
var T = function T(es, en, de) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
    "data-l": "es"
  }, es), /*#__PURE__*/React.createElement("span", {
    "data-l": "en"
  }, en), /*#__PURE__*/React.createElement("span", {
    "data-l": "de"
  }, de));
};
var LANGS = ["en", "de", "es"];
var getLang = function getLang() {
  return document.documentElement.getAttribute("data-lang") || "en";
};
var TITLES = {
  en: "Carnavarium — Where Carnival World Goes Digital Unfurled",
  es: "Carnavarium — Archivo, revista y laboratorio digital del carnaval",
  de: "Carnavarium — Archiv, Magazin und digitales Labor des Karnevals"
};
function applyLang(l) {
  document.documentElement.setAttribute("data-lang", l);
  document.documentElement.lang = l;
  document.title = TITLES[l];
  try {
    localStorage.setItem("carnavarium-lang", l);
  } catch (e) {}
  var u = new URL(location.href);
  u.searchParams.set("lang", l);
  history.replaceState(null, "", u);
}
applyLang(getLang());
function LangSwitch() {
  var _useState = useState(getLang()),
    _useState2 = _slicedToArray(_useState, 2),
    lang = _useState2[0],
    setLang = _useState2[1];
  return /*#__PURE__*/React.createElement("div", {
    className: "lang-sw",
    role: "group",
    "aria-label": "Idioma / Language / Sprache"
  }, ["es", "en", "de"].map(function (l) {
    return /*#__PURE__*/React.createElement("button", {
      key: l,
      type: "button",
      "aria-pressed": lang === l,
      onClick: function onClick() {
        applyLang(l);
        setLang(l);
      }
    }, l.toUpperCase());
  }));
}
function UtilityBar() {
  var msg = T("¡Bienvenidos a Carnavarium! Where carnival world goes digital unfurled.", "Welcome to Carnavarium! Where carnival world goes digital unfurled.", "Willkommen bei Carnavarium! Where carnival world goes digital unfurled.");
  return /*#__PURE__*/React.createElement("div", {
    className: "utility"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "marquee"
  }, /*#__PURE__*/React.createElement("span", null, [0, 1].map(function (k) {
    return /*#__PURE__*/React.createElement(React.Fragment, {
      key: k
    }, /*#__PURE__*/React.createElement("span", null, "\u25E6 ", msg), NEWS[0] && /*#__PURE__*/React.createElement("a", {
      className: "mq-news",
      href: "#news"
    }, /*#__PURE__*/React.createElement("b", null, T("Agenda", "Agenda", "Agenda")), " ", NEWS[0]["short"]));
  }))), /*#__PURE__*/React.createElement(LangSwitch, null)));
}
function Nav() {
  var _React$useState = React.useState(false),
    _React$useState2 = _slicedToArray(_React$useState, 2),
    open = _React$useState2[0],
    setOpen = _React$useState2[1];
  React.useEffect(function () {
    var onKey = function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return function () {
      return window.removeEventListener("keydown", onKey);
    };
  }, []);
  var close = function close() {
    return setOpen(false);
  };
  return /*#__PURE__*/React.createElement("nav", {
    className: "nav" + (open ? " is-open" : "")
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell row"
  }, /*#__PURE__*/React.createElement("a", {
    className: "wordmark",
    href: "#"
  }, /*#__PURE__*/React.createElement(window.LogoMark, {
    size: 36
  }), /*#__PURE__*/React.createElement("span", null, "carnavarium")), /*#__PURE__*/React.createElement("div", {
    className: "nav-links",
    onClick: close
  }, /*#__PURE__*/React.createElement("a", {
    href: "#project"
  }, T("Proyecto", "Project", "Projekt")), /*#__PURE__*/React.createElement("a", {
    href: "#timeline"
  }, T("El Carnaval", "The Carnival", "Der Karneval")), /*#__PURE__*/React.createElement("a", {
    href: "#world"
  }, T("Atlas", "Atlas", "Atlas")), /*#__PURE__*/React.createElement("a", {
    href: "#archive"
  }, T("Archivo", "Archive", "Archiv")), /*#__PURE__*/React.createElement("a", {
    href: "#library"
  }, T("Biblioteca", "Library", "Bibliothek")), /*#__PURE__*/React.createElement("a", {
    href: "#research"
  }, T("Taller", "Workshop", "Werkstatt")), /*#__PURE__*/React.createElement("a", {
    href: "#news"
  }, T("Noticias", "News", "News")), /*#__PURE__*/React.createElement("a", {
    className: "nav-links-cta",
    href: "support.html"
  }, T("Apoya el proyecto", "Support the project", "Projekt unterstützen"), " ", /*#__PURE__*/React.createElement("span", null, "\u2192"))), /*#__PURE__*/React.createElement("div", {
    className: "nav-end"
  }, /*#__PURE__*/React.createElement("a", {
    className: "nav-cta",
    href: "support.html"
  }, T("Apoya el proyecto", "Support the project", "Projekt unterstützen"), " ", /*#__PURE__*/React.createElement("span", null, "\u2192")), /*#__PURE__*/React.createElement("button", {
    className: "nav-toggle",
    type: "button",
    "aria-expanded": open,
    "aria-label": T("Menú", "Menu", "Menü"),
    onClick: function onClick() {
      return setOpen(!open);
    }
  }, /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null), /*#__PURE__*/React.createElement("span", null)))));
}
function useTopBars() {
  React.useEffect(function () {
    var set = function set() {
      var u = document.querySelector(".utility"),
        n = document.querySelector(".nav");
      var h = (u ? u.offsetHeight : 0) + (n ? n.offsetHeight : 0);
      if (h) document.documentElement.style.setProperty("--top-bars", h + "px");
    };
    set();
    var t = setTimeout(set, 300);
    window.addEventListener("resize", set);
    return function () {
      clearTimeout(t);
      window.removeEventListener("resize", set);
    };
  }, []);
}
function HeroHighlights() {
  useTopBars();
  /* en celular y tablet (≤1180 px) los Destacados se ven desde el principio, sin esperar a que termine la animación del logo */
  var isSmall = function isSmall() {
    return window.matchMedia("(max-width: 1180px)").matches;
  };
  var _useState3 = useState(!!window.__cvLogoDone || isSmall()),
    _useState4 = _slicedToArray(_useState3, 2),
    open = _useState4[0],
    setOpen = _useState4[1];
  var _useState5 = useState(false),
    _useState6 = _slicedToArray(_useState5, 2),
    wide = _useState6[0],
    setWide = _useState6[1];
  var hhRef = React.useRef(null);
  var _useState7 = useState(0),
    _useState8 = _slicedToArray(_useState7, 2),
    hh = _useState8[0],
    setHh = _useState8[1];
  var wideRef = React.useRef(false);
  var busy = React.useRef(0);
  React.useEffect(function () {
    var measure = function measure() {
      var el = hhRef.current;
      if (!el) return;
      var top = el.parentNode,
        lg = top && top.querySelector(".hero-logo-wrap"),
        hl = top && top.querySelector(".hero-headline"),
        mn = top && top.querySelector(".hero-main");
      if (top && window.innerWidth <= 1180) {
        top.style.setProperty("--lgo", "0px");
        top.style.setProperty("--hlo", "0px");
      }
      if (lg && hl && mn && window.innerWidth > 1180) {
        /* el logo no puede ser tan ancho que, centrado con la línea de abajo, choque con Destacados */
        var tb = top.getBoundingClientRect(),
          railL = wideRef.current ? +el.dataset.hl || 0 : el.getBoundingClientRect().left;
        if (railL) top.style.setProperty("--gmax", Math.floor(Math.max(320, 2 * (railL - 24 - (tb.left + tb.width / 2)))) + "px");
        var r = document.createRange();
        r.selectNodeContents(hl);
        var Gl = lg.offsetWidth,
          Gh = hlWidth(hl) || r.getBoundingClientRect().width,
          G = Math.max(Gl, Gh),
          C = mn.clientWidth;
        /* logo y titular centrados entre sí: el más estrecho se desplaza al centro del más ancho */
        top.style.setProperty("--lgo", Math.round((G - Gl) / 2) + "px");
        top.style.setProperty("--hlo", Math.round((G - Gh) / 2) + "px");
        var tl = top.getBoundingClientRect().left,
          er = el.getBoundingClientRect().right;
        if (!wideRef.current) {
          el.dataset.wc = el.offsetWidth;
          el.dataset.hl = el.getBoundingClientRect().left;
        }
        var wc = +el.dataset.wc || el.offsetWidth;
        var hc = parseFloat(getComputedStyle(el).getPropertyValue("--hh-c")) || 190;
        var ww = wc - hc + Math.min(580, window.innerWidth * .4);
        /* logo y titular centrados respecto a todo el ancho de la página (la línea de abajo), sin chocar con Destacados */
        var W = top.getBoundingClientRect().width,
          hlx = +el.dataset.hl || tl + C;
        var sx = Math.max(0, Math.min((W - G) / 2, hlx - tl - G - 24));
        var sxw = Math.max(0, Math.min(sx, er - ww - 24 - G - tl));
        top.style.setProperty("--sx", Math.round(sx) + "px");
        top.style.setProperty("--sxw", Math.round(sxw) + "px");
        el.style.setProperty("--hh-avail", Math.round(er - tl - G - 24) + "px");
      }
      if (wideRef.current || Date.now() < busy.current) return;
      var main = el.parentNode && el.parentNode.querySelector(".hero-main");
      if (!main) return;
      var h = Math.round(main.getBoundingClientRect().height);
      if (h > 120) setHh(h);
    };
    var t1 = setTimeout(measure, 60),
      t2 = setTimeout(measure, 900);
    var onDone = function onDone() {
      return setTimeout(measure, 60);
    };
    window.addEventListener("cv:logo-done", onDone);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    var rt;
    var onR = function onR() {
      clearTimeout(rt);
      rt = setTimeout(measure, 150);
    };
    window.addEventListener("resize", onR);
    return function () {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(rt);
      window.removeEventListener("resize", onR);
      window.removeEventListener("cv:logo-done", onDone);
    };
  }, []);
  var openRef = React.useRef(open);
  openRef.current = open;
  var toggle = function toggle() {
    if (!openRef.current) return;
    busy.current = Date.now() + 900;
    wideRef.current = !wide;
    setWide(!wide);
  };
  var leaveT = React.useRef(0);
  var setW = function setW(v) {
    clearTimeout(leaveT.current);
    var go = function go() {
      if (wideRef.current === v || v && !openRef.current) return;
      busy.current = Date.now() + 900;
      wideRef.current = v;
      setWide(v);
    };
    if (v) go();else leaveT.current = setTimeout(go, 180);
  };
  var hov = true;
  var canHov = function canHov() {
    return openRef.current && window.innerWidth > 1180;
  };
  var _useState9 = useState(window.__cvLogoStart || 0),
    _useState0 = _slicedToArray(_useState9, 2),
    dur = _useState0[0],
    setDur = _useState0[1];
  React.useEffect(function () {
    if (open) return;
    if (isSmall()) {
      setOpen(true);
      return;
    }
    var mq = window.matchMedia("(max-width: 1180px)"),
      onMq = function onMq() {
        if (mq.matches) setOpen(true);
      };
    mq.addEventListener ? mq.addEventListener("change", onMq) : mq.addListener(onMq);
    var st = function st() {};
    var on = function on() {
      return setTimeout(function () {
        return setOpen(true);
      }, 200);
    };
    window.addEventListener("cv:logo-start", st);
    window.addEventListener("cv:logo-done", on);
    var fb = setTimeout(function () {
      return setOpen(true);
    }, 9000);
    return function () {
      window.removeEventListener("cv:logo-start", st);
      window.removeEventListener("cv:logo-done", on);
      clearTimeout(fb);
      mq.removeEventListener ? mq.removeEventListener("change", onMq) : mq.removeListener(onMq);
    };
  }, [open]);
  var nEl = (window.ELEMENTOS || []).length;
  var items = [{
    ac: "var(--teal)",
    pos: "50% 45%",
    href: "constelacion.html",
    img: "images/thumbs/constelacion.webp",
    k: T("Laboratorio", "Lab", "Labor"),
    t: T("Constelación del carnaval", "Carnival Constellation", "Karnevalskonstellation"),
    d: T(nEl + " danzas, ritmos, personajes y objetos del carnaval, y cómo se conectan.", nEl + " carnival dances, rhythms, characters and objects, and how they connect.", nEl + " Tänze, Rhythmen, Figuren und Objekte des Karnevals und ihre Verbindungen.")
  }, {
    ac: "var(--amber)",
    pos: "64% 30%",
    href: FEATURES.samba.href,
    img: FEATURES.samba.img,
    k: T("Dataset", "Dataset", "Datensatz"),
    t: FEATURES.samba.title,
    d: T("Letras del Carnaval de Río con metadatos abiertos.", "Rio Carnival lyrics with open metadata.", "Liedtexte des Karnevals von Rio mit offenen Metadaten.")
  }, {
    ac: "var(--pink)",
    pos: "24% 45%",
    href: FEATURES.calypso.href,
    img: FEATURES.calypso.img,
    k: T("Especial", "Special", "Spezial"),
    t: T("La ruta del calipso", "The Calypso Route", "Die Calypso-Route"),
    d: T("Ocho capítulos con música, mapas y archivo.", "Eight chapters with music, maps and archive.", "Acht Kapitel mit Musik, Karten und Archiv.")
  }];
  return /*#__PURE__*/React.createElement("aside", {
    ref: hhRef,
    style: _objectSpread(_objectSpread({}, hh ? {
      "--hh-h": hh + "px"
    } : {}), dur ? {
      "--hh-in": dur + "s"
    } : {}),
    className: "hh" + (open ? " open" : "") + (wide ? " wide" : ""),
    "aria-label": "Destacados / Highlights",
    onMouseEnter: function onMouseEnter() {
      return canHov() && setW(true);
    },
    onMouseLeave: function onMouseLeave() {
      return canHov() && setW(false);
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "hh-win"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hh-bar"
  }, /*#__PURE__*/React.createElement("span", {
    className: "hh-dots"
  }, /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null)), /*#__PURE__*/React.createElement("span", {
    className: "hh-title"
  }, T("Destacados", "Highlights", "Highlights")), /*#__PURE__*/React.createElement("span", {
    className: "hh-n"
  }, "0", items.length), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "hh-toggle",
    onClick: toggle,
    "aria-expanded": wide
  }, /*#__PURE__*/React.createElement("b", {
    className: "hh-spark",
    "aria-hidden": "true"
  }, "\u2726"), /*#__PURE__*/React.createElement("span", {
    className: "hh-word",
    "aria-label": "Highlights"
  }, [["es", "Destacados"], ["en", "Highlights"], ["de", "Highlights"]].map(function (_ref) {
    var _ref2 = _slicedToArray(_ref, 2),
      l = _ref2[0],
      w = _ref2[1];
    return /*#__PURE__*/React.createElement("span", {
      key: l,
      "data-l": l,
      className: "hh-wl"
    }, w.split("").map(function (c, i) {
      return /*#__PURE__*/React.createElement("span", {
        key: i,
        className: "hh-ch",
        style: {
          "--i": i
        },
        "aria-hidden": "true"
      }, c);
    }));
  })), /*#__PURE__*/React.createElement("i", {
    "aria-hidden": "true"
  }, wide ? "→" : "←"))), /*#__PURE__*/React.createElement("div", {
    className: "hh-list"
  }, items.map(function (it, i) {
    return /*#__PURE__*/React.createElement("a", _extends({
      key: i,
      className: "hh-item" + (i === 0 ? " hh-feat" : ""),
      href: it.href,
      style: {
        "--d": 0.55 + i * 0.14 + "s",
        "--ac": it.ac
      }
    }, it.ext ? {
      target: "_blank",
      rel: "noopener"
    } : {}), it.logo ? /*#__PURE__*/React.createElement("span", {
      className: "hh-img hh-logo"
    }, /*#__PURE__*/React.createElement("img", {
      src: it.logo,
      alt: "NFDI4Culture"
    })) : it.img ? /*#__PURE__*/React.createElement("span", {
      className: "hh-img"
    }, /*#__PURE__*/React.createElement("img", {
      src: it.img,
      alt: "",
      style: it.pos ? {
        objectPosition: it.pos
      } : null
    })) : /*#__PURE__*/React.createElement("span", {
      className: "hh-img hh-date"
    }, /*#__PURE__*/React.createElement("b", null, it.date.day), /*#__PURE__*/React.createElement("span", null, it.date.month)), /*#__PURE__*/React.createElement("span", {
      className: "hh-txt"
    }, /*#__PURE__*/React.createElement("span", {
      className: "hh-k"
    }, it.k), /*#__PURE__*/React.createElement("span", {
      className: "hh-t"
    }, it.t), /*#__PURE__*/React.createElement("span", {
      className: "hh-d"
    }, it.d)), /*#__PURE__*/React.createElement("span", {
      className: "hh-go",
      "aria-hidden": "true"
    }, it.ext ? "↗" : "→"));
  }))));
}

/* Lema con «digital» como bisagra: «digital» no cambia nunca; el resto se descifra.
   Mientras el titular se desliza hacia el centro (transición de «left» en .hero-main), sus letras se revuelven
   con letras sacadas de las tres versiones del lema y van encajando de izquierda a derecha, al ritmo del
   deslizamiento, hasta leerse en el idioma elegido justo al llegar. Donde no hay deslizamiento (≤1180 px),
   el descifrado ocurre al cargar. El texto real del <h1> (para buscadores y lectores de pantalla) es solo
   el del idioma elegido; la capa animada es aria-hidden. */
var HL = {
  en: {
    l1: "Where carnival",
    pre: "world goes",
    post: "",
    l3: "unfurled."
  },
  es: {
    l1: "Donde el carnaval",
    pre: "del mundo,",
    post: ",",
    l3: "se despliega."
  },
  de: {
    l1: "Wo die Karnevalswelt",
    pre: "sich schon",
    post: "",
    l3: "entfaltet."
  }
};
var HL_ORDER = ["es", "en", "de"];
/* Ancho del lema en el idioma elegido (para centrarlo bajo el logo); no cuenta las otras versiones ni el texto oculto */
var hlWidth = function hlWidth(hl) {
  var vis = hl.querySelector(".hl-vis");
  if (!vis) return 0;
  if (hl.classList.contains("hl-scr")) return +hl.dataset.w || 0; /* mientras se descifra, el ancho del texto final */
  var L = vis.getBoundingClientRect().left,
    l = getLang();
  return Math.max.apply(Math, _toConsumableArray(_toConsumableArray(vis.querySelectorAll(".hl-line")).map(function (line) {
    return Math.max.apply(Math, _toConsumableArray(_toConsumableArray(line.querySelectorAll(".hl-v[data-hl=\"".concat(l, "\"], em"))).map(function (e) {
      return e.getBoundingClientRect().right;
    }))) - L;
  })));
};
/* Letras para revolver: las de las tres versiones del lema, más ñ ä ö ü ß é aunque no aparezcan en él */
var isLetter = function isLetter(c) {
  return c.toLowerCase() !== c.toUpperCase();
};
var HL_POOL = _toConsumableArray(new Set([].concat(_toConsumableArray(Object.values(HL).flatMap(function (h) {
  return _toConsumableArray((h.l1 + h.pre + h.l3).toLowerCase());
})), _toConsumableArray("ñäöüßé")).filter(isLetter)));
/* cada letra se cambia por otra de anchura parecida (estrecha, media o ancha), para que las líneas apenas cambien de ancho */
var hlCls = function hlCls(c) {
  var l = c.toLowerCase();
  return "ijlftr".includes(l) ? 0 : "mw".includes(l) ? 2 : 1;
};
var HL_POOLS = [0, 1, 2].map(function (k) {
  return HL_POOL.filter(function (c) {
    return hlCls(c) === k;
  });
});
var hlRand = function hlRand(c) {
  var p = HL_POOLS[hlCls(c)].length ? HL_POOLS[hlCls(c)] : HL_POOL,
    r = p[Math.random() * p.length | 0];
  return c === c.toLowerCase() || r === "ß" ? r : r.toUpperCase();
}; /* ß en mayúscula sería «SS» (dos letras) */
var HL_PARTS = ["l1", "pre", "l3"];
/* cubic-bezier(.7,0,.2,1), la misma curva del deslizamiento de .hero-main */
var hlEase = function hlEase(t) {
  var bx = function bx(u) {
    return 3 * u * (1 - u) * (1 - u) * .7 + 3 * u * u * (1 - u) * .2 + u * u * u;
  };
  var by = function by(u) {
    return 3 * u * u * (1 - u) + u * u * u;
  };
  var lo = 0,
    hi = 1;
  for (var k = 0; k < 24; k++) {
    var m = (lo + hi) / 2;
    if (bx(m) < t) lo = m;else hi = m;
  }
  return by((lo + hi) / 2);
};
var hlFull = function hlFull(l) {
  var h = HL[l];
  return "".concat(h.l1, " ").concat(h.pre, " digital").concat(h.post, " ").concat(h.l3);
};
function HeroHeadline() {
  var _useState1 = useState(getLang()),
    _useState10 = _slicedToArray(_useState1, 2),
    show = _useState10[0],
    setShow = _useState10[1];
  var _useState11 = useState(null),
    _useState12 = _slicedToArray(_useState11, 2),
    out = _useState12[0],
    setOut = _useState12[1];
  var _useState13 = useState(null),
    _useState14 = _slicedToArray(_useState13, 2),
    scr = _useState14[0],
    setScr = _useState14[1];
  var cur = React.useRef(show);
  var h1 = React.useRef(null);
  React.useEffect(function () {
    var timers = [];
    var clear = function clear() {
      while (timers.length) clearTimeout(timers.pop());
    };
    var step = function step(l) {
      if (l === cur.current) return;
      setOut(cur.current);
      cur.current = l;
      setShow(l);
      timers.push(setTimeout(function () {
        return setOut(null);
      }, 900));
    };
    /* si el lector cambia de idioma, se corta la vuelta, el lema pasa a su idioma y el titular se recentra con una transición */
    var mo = new MutationObserver(function () {
      clear();
      stopScr();
      step(getLang());
      var h = h1.current;
      if (h) {
        h.classList.add("hl-move");
        timers.push(setTimeout(function () {
          return h.classList.remove("hl-move");
        }, 1000));
      }
      window.dispatchEvent(new Event("resize"));
    });
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-lang"]
    });
    /* descifrado: las letras aún no encajadas cambian ~20 veces por segundo; encajan de izquierda a derecha según
       el avance del deslizamiento (misma curva y duración), y la última encaja al llegar */
    var h = h1.current,
      main = h && h.closest(".hero-main");
    var raf = 0,
      spun = false;
    function stopScr() {
      cancelAnimationFrame(raf);
      raf = 0;
      setScr(null);
      if (h) {
        h.classList.remove("hl-scr");
        var p = h.querySelector(".hl-pre");
        if (p) {
          p.style.width = "";
          p.style.gridTemplateColumns = "";
        }
      }
    }
    var scramble = function scramble(dur) {
      if (spun || !h) return;
      spun = true;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      var txt = HL[getLang()],
        N = HL_PARTS.reduce(function (n, p) {
          return n + txt[p].length;
        }, 0);
      /* se fija el ancho del texto final y el de la columna antes de «digital», para que nada se mueva */
      h.dataset.w = hlWidth(h);
      h.classList.add("hl-scr");
      /* si las letras revueltas salen más anchas, desbordan hacia la izquierda y no pisan «digital» */
      var pre = h.querySelector(".hl-pre");
      if (pre) {
        pre.style.width = pre.getBoundingClientRect().width + "px";
        pre.style.gridTemplateColumns = "100%";
      }
      var t0 = performance.now();
      var last = 0;
      var _frame = function frame(now) {
        var t = Math.min(1, (now - t0) / dur);
        /* la curva es muy lenta al final: el titular llega a la vista hacia el 97 % del recorrido */
        var fixed = Math.floor(Math.min(1, hlEase(t) / .97) * N);
        if (t >= 1 || fixed >= N) {
          stopScr();
          return;
        }
        if (now - last > 48) {
          last = now;
          var k = 0;
          var o = {};
          HL_PARTS.forEach(function (p) {
            o[p] = _toConsumableArray(txt[p]).map(function (c) {
              return k++ < fixed || !isLetter(c) ? c : hlRand(c);
            }).join("");
          });
          setScr(o);
        }
        raf = requestAnimationFrame(_frame);
      };
      raf = requestAnimationFrame(_frame);
    };
    var onRun = function onRun(e) {
      if (e.target === main && e.propertyName === "left") scramble((parseFloat(getComputedStyle(main).transitionDuration) || .6) * 1000);
    };
    if (main) main.addEventListener("transitionrun", onRun);
    /* sin deslizamiento (pantallas estrechas): el descifrado ocurre al cargar */
    if (window.innerWidth <= 1180) timers.push(setTimeout(function () {
      return scramble(700);
    }, 250));
    return function () {
      clear();
      stopScr();
      mo.disconnect();
      if (main) main.removeEventListener("transitionrun", onRun);
    };
  }, []);
  var stack = function stack(part, cls) {
    return /*#__PURE__*/React.createElement("span", {
      className: "hl-stack" + (cls ? " " + cls : "")
    }, HL_ORDER.map(function (l) {
      return /*#__PURE__*/React.createElement("span", {
        key: l,
        "data-hl": l,
        className: "hl-v" + (l === show ? " on" : "") + (l === out ? " out" : "")
      }, (scr && l === show && scr[part] != null ? scr[part] : HL[l][part]).split(" ").filter(Boolean).map(function (w, k, a) {
        return /*#__PURE__*/React.createElement(React.Fragment, {
          key: k
        }, /*#__PURE__*/React.createElement("span", {
          className: "w",
          style: {
            "--i": k
          }
        }, w), k < a.length - 1 ? " " : "");
      }));
    }));
  };
  return /*#__PURE__*/React.createElement("h1", {
    ref: h1,
    className: "hero-headline hl-hinge"
  }, /*#__PURE__*/React.createElement("span", {
    className: "hl-sr"
  }, T(hlFull("es"), hlFull("en"), hlFull("de"))), /*#__PURE__*/React.createElement("span", {
    className: "hl-vis",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", {
    className: "hl-line"
  }, stack("l1")), /*#__PURE__*/React.createElement("span", {
    className: "hl-line hl-mid"
  }, stack("pre", "hl-pre"), /*#__PURE__*/React.createElement("em", null, "digital"), stack("post")), /*#__PURE__*/React.createElement("span", {
    className: "hl-line"
  }, stack("l3"))));
}
function Hero() {
  /* Cifras del inicio: carnavales y regiones salen de js/carnavales.js; las publicaciones son los textos del Taller (TX en Research) */
  var CD = window.CARNAVALES || [];
  var nCarn = CD.length || 57,
    nReg = new Set(CD.map(function (c) {
      return c.region && c.region.es;
    }).filter(Boolean)).size || 10,
    nPubs = 11;
  return /*#__PURE__*/React.createElement("section", {
    className: "hero"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-main"
  }, /*#__PURE__*/React.createElement("div", {
    className: "hero-logo-wrap"
  }, /*#__PURE__*/React.createElement(window.LogoAnimation, null)), /*#__PURE__*/React.createElement(HeroHeadline, null)), /*#__PURE__*/React.createElement(HeroHighlights, null)), /*#__PURE__*/React.createElement("div", {
    className: "hero-meta"
  }, /*#__PURE__*/React.createElement("p", {
    className: "lede"
  }, T("Un espacio digital para archivar, investigar y vivir el carnaval: un laboratorio abierto que entreteje fiesta, máscara, sonido y exceso en una forma crítica de conocimiento.", "A digital space to archive, research and experience carnival — an open laboratory weaving festival, mask, sound and excess into a critical form of knowledge.", "Ein digitaler Raum, um Karneval zu archivieren, zu erforschen und zu erleben – ein offenes Labor, das Fest, Maske, Klang und Exzess zu einer kritischen Form des Wissens verwebt.")), /*#__PURE__*/React.createElement("div", {
    className: "stats"
  }, /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, nCarn), /*#__PURE__*/React.createElement("span", {
    className: "lab"
  }, T("Carnavales en el atlas", "Carnivals in the Atlas", "Karnevale im Atlas"))), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, nReg), /*#__PURE__*/React.createElement("span", {
    className: "lab"
  }, T("Regiones culturales", "Cultural Regions", "Kulturregionen"))), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, nPubs), /*#__PURE__*/React.createElement("span", {
    className: "lab"
  }, T("Publicaciones", "Publications", "Publikationen"))), /*#__PURE__*/React.createElement("div", {
    className: "stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "num"
  }, "1"), /*#__PURE__*/React.createElement("span", {
    className: "lab"
  }, T("Dataset abierto", "Open Dataset", "Offener Datensatz")))))));
}
function ProjectSection() {
  return /*#__PURE__*/React.createElement("section", {
    id: "project",
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "num"
  }, "\xA7 01"), /*#__PURE__*/React.createElement("h2", {
    className: "title"
  }, T("El proyecto", "The Project", "Das Projekt"))), /*#__PURE__*/React.createElement("div", {
    className: "project"
  }, /*#__PURE__*/React.createElement("div", {
    className: "text"
  }, /*#__PURE__*/React.createElement("p", null, T(/*#__PURE__*/React.createElement(React.Fragment, null, "Carnavarium funciona a la vez como ", /*#__PURE__*/React.createElement("em", null, "archivo, revista y laboratorio digital"), ": re\xFAne la historia y la teor\xEDa del carnaval, sus manifestaciones en el mundo y los congresos, iniciativas estatales y proyectos privados que se ocupan de esta pr\xE1ctica."), /*#__PURE__*/React.createElement(React.Fragment, null, "Carnavarium acts at once as ", /*#__PURE__*/React.createElement("em", null, "archive, magazine and digital laboratory"), ", gathering the history and theory of carnival, its global manifestations, and the conferences, state initiatives and private projects that engage with this practice."), /*#__PURE__*/React.createElement(React.Fragment, null, "Carnavarium ist zugleich ", /*#__PURE__*/React.createElement("em", null, "Archiv, Magazin und digitales Labor"), ": Es versammelt Geschichte und Theorie des Karnevals, seine weltweiten Erscheinungsformen sowie Tagungen, staatliche Initiativen und private Projekte, die sich mit dieser Praxis befassen."))), /*#__PURE__*/React.createElement("p", null, T("Abre espacio al trabajo creativo —ensayo, periodismo cultural, arte y literatura— junto a la investigación desde la etnomusicología, la antropología, la ciencia política, los estudios de género y el análisis cultural comparado. Se está construyendo un corpus y, con él, nuevas herramientas de humanidades digitales.", "It opens space for creative work — essays, cultural journalism, art and literature — alongside research from ethnomusicology, anthropology, political science, gender studies and comparative cultural analysis. A corpus is being built, and with it, new digital humanities tools.", "Es öffnet Raum für kreative Arbeit – Essays, Kulturjournalismus, Kunst und Literatur – neben Forschung aus Musikethnologie, Anthropologie, Politikwissenschaft, Gender Studies und vergleichender Kulturanalyse. Ein Korpus entsteht und mit ihm neue Werkzeuge der Digital Humanities."))))));
}
function Pillars() {
  var data = [{
    n: "02",
    href: "#timeline",
    title: T("El Carnaval", "The Carnival", "Der Karneval"),
    blurb: T("Fundamentos culturales y teóricos: del mundo al revés de Bajtín a la práctica festiva encarnada.", "Cultural and theoretical foundations: from Bakhtin's inverted world to embodied festival practice.", "Kulturelle und theoretische Grundlagen: von Bachtins verkehrter Welt bis zur verkörperten Festpraxis."),
    bullets: [T("Cronología 1268 — hoy", "Timeline 1268 — Now", "Chronik 1268 — heute"), T("Contexto histórico", "Historical context", "Historischer Kontext"), T("Teoría del carnaval", "Carnival theory", "Karnevalstheorie")]
  }, {
    n: "03",
    href: "#world",
    title: T("Atlas", "Atlas", "Atlas"),
    blurb: T("Una perspectiva global y comparada de las tradiciones del carnaval: calendario anual y estudios regionales.", "A global, comparative perspective on carnival traditions — annual calendar, regional studies.", "Eine globale, vergleichende Perspektive auf Karnevalstraditionen – Jahreskalender, Regionalstudien."),
    bullets: [T("Atlas de 57 carnavales", "Atlas of 57 carnivals", "Atlas mit 57 Karnevalen"), T("10 regiones culturales", "10 cultural regions", "10 Kulturregionen"), T("Calendario de próximas ediciones", "Calendar of upcoming editions", "Kalender der nächsten Ausgaben")]
  }, {
    n: "04",
    href: "#archive",
    title: T("Archivo", "Archive", "Archiv"),
    blurb: T("Fuentes primarias digitalizadas —textos, grabaciones, fotografías y videos— con metadatos abiertos. En construcción.", "Digitised primary sources — texts, recordings, photographs and videos — with open metadata. In progress.", "Digitalisierte Primärquellen – Texte, Aufnahmen, Fotografien und Videos – mit offenen Metadaten. Im Aufbau."),
    bullets: [T("Textos y documentos", "Texts & documents", "Texte & Dokumente"), T("Sonido e imagen", "Sound & image", "Ton & Bild"), T("Búsqueda por tipo", "Search by type", "Suche nach Typ")]
  }, {
    n: "05",
    href: "#library",
    title: T("Biblioteca", "Library", "Bibliothek"),
    blurb: T("Textos para pensar el carnaval, en sus propias palabras: citas literales con su página y un grafo de sus conceptos.", "Texts for thinking carnival, in their own words: verbatim quotations with their page and a graph of their concepts.", "Texte, um den Karneval zu denken, in ihren eigenen Worten: wörtliche Zitate mit Seitenangabe und ein Graph ihrer Begriffe."),
    bullets: [T("Fuentes y citas", "Sources & quotations", "Quellen & Zitate"), T("Temas y conceptos", "Themes & concepts", "Themen & Begriffe"), T("Grafo de conceptos", "Concept graph", "Begriffsgraph")]
  }, {
    n: "06",
    href: "#research",
    title: T("Taller", "Workshop", "Werkstatt"),
    blurb: T("Donde la investigación humanística se encuentra con la experimentación digital. Ensayos, datasets, visualizaciones.", "Where humanistic research meets digital experimentation. Essays, datasets, visualizations.", "Wo geisteswissenschaftliche Forschung auf digitales Experimentieren trifft. Essays, Datensätze, Visualisierungen."),
    bullets: [T("Artículos y especiales", "Articles & specials", "Artikel & Spezials"), T("Datasets abiertos", "Open datasets", "Offene Datensätze"), T("Líneas de investigación", "Research lines", "Forschungslinien")]
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "carnival",
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell"
  }, /*#__PURE__*/React.createElement("div", {
    className: "entries-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "k"
  }, "\xA7 01 \xB7 ", T("Cómo explorar Carnavarium", "How to explore Carnavarium", "Carnavarium erkunden")), /*#__PURE__*/React.createElement("h2", null, T("Cinco entradas al proyecto", "Five ways into the project", "Fünf Zugänge zum Projekt"))), /*#__PURE__*/React.createElement("div", {
    className: "pillars"
  }, data.map(function (p, i) {
    return /*#__PURE__*/React.createElement("a", {
      className: "pillar",
      key: i,
      href: p.href,
      style: {
        color: "inherit",
        textDecoration: "none"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "badge"
    }, p.n), /*#__PURE__*/React.createElement("h3", null, p.title), /*#__PURE__*/React.createElement("p", null, p.blurb), /*#__PURE__*/React.createElement("ul", null, p.bullets.map(function (b, j) {
      return /*#__PURE__*/React.createElement("li", {
        key: j
      }, b);
    })), /*#__PURE__*/React.createElement("span", {
      className: "arrow"
    }, "\u2192"));
  })), /*#__PURE__*/React.createElement("a", {
    className: "entries-news",
    href: "#news"
  }, /*#__PURE__*/React.createElement("span", {
    className: "en-badge"
  }, "07"), /*#__PURE__*/React.createElement("span", {
    className: "en-main"
  }, /*#__PURE__*/React.createElement("span", {
    className: "en-k"
  }, T("Además", "Also", "Außerdem")), /*#__PURE__*/React.createElement("span", {
    className: "en-t"
  }, T("Noticias y convocatorias", "News & Calls", "News & Calls")), /*#__PURE__*/React.createElement("span", {
    className: "en-d"
  }, T("La actualidad de los carnavales y de su investigación: novedades, congresos y convocatorias.", "The latest on carnivals and their research: news, conferences and calls.", "Aktuelles aus den Karnevalen und ihrer Erforschung: Neuigkeiten, Tagungen und Calls."))), /*#__PURE__*/React.createElement("span", {
    className: "arrow"
  }, "\u2192"))));
}
var WORLD_BANNERS = {
  barranquilla: 1,
  "port-of-spain": 1,
  colonia: 1,
  venecia: 1,
  "nueva-orleans": 1,
  rio: 1,
  oruro: 1,
  cadiz: 1,
  pasto: 1,
  recife: 1,
  basilea: 1,
  "buenos-aires": 1,
  montevideo: 1,
  salvador: 1,
  binche: 1,
  gualeguaychu: 1
};
function WorldCarousel(_ref3) {
  var children = _ref3.children;
  var ref = React.useRef(null);
  var _useState15 = useState({
      page: 0,
      pages: 1
    }),
    _useState16 = _slicedToArray(_useState15, 2),
    st = _useState16[0],
    setSt = _useState16[1];
  var update = function update() {
    var el = ref.current;
    if (!el) return;
    var pages = Math.max(1, Math.round(el.scrollWidth / el.clientWidth));
    var page = Math.round(el.scrollLeft / el.clientWidth);
    setSt({
      page: page,
      pages: pages
    });
  };
  React.useEffect(function () {
    update();
    window.addEventListener("resize", update);
    return function () {
      return window.removeEventListener("resize", update);
    };
  }, []);
  var hold = React.useRef(false);
  React.useEffect(function () {
    var el = ref.current;
    if (!el) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.style.scrollSnapType = "none";
    var pos = el.scrollLeft,
      raf,
      last = performance.now(),
      wait = 0,
      ours = false;
    var SPEED = 28; // px per second
    var _tick = function tick(now) {
      var dt = Math.min(64, now - last);
      last = now;
      if (!hold.current && !document.hidden) {
        var max = el.scrollWidth - el.clientWidth;
        if (wait > 0) wait -= dt;else if (pos >= max - 1) {
          wait = 1800;
          pos = 0;
          ours = true;
          el.scrollTo({
            left: 0,
            behavior: "smooth"
          });
        } else {
          pos += SPEED * dt / 1000;
          ours = true;
          el.scrollLeft = pos;
        }
      }
      raf = requestAnimationFrame(_tick);
    };
    var onScroll = function onScroll() {
      if (!ours) pos = el.scrollLeft;
      ours = false;
    };
    el.addEventListener("scroll", onScroll, {
      passive: true
    });
    raf = requestAnimationFrame(_tick);
    // occasional reveal of a hidden banner
    var peeked = null;
    var peek = function peek() {
      if (peeked) {
        peeked.classList.remove("peek");
        peeked = null;
      }
      if (hold.current) return;
      var r = el.getBoundingClientRect();
      var vis = _toConsumableArray(el.querySelectorAll(".world-cell.has-img")).filter(function (c) {
        var b = c.getBoundingClientRect();
        return b.left >= r.left - 2 && b.right <= r.right + 2;
      });
      if (!vis.length) return;
      peeked = vis[Math.floor(Math.random() * vis.length)];
      peeked.classList.add("peek");
      setTimeout(function () {
        if (peeked) {
          peeked.classList.remove("peek");
          peeked = null;
        }
      }, 2600);
    };
    var pi = setInterval(peek, 4200);
    return function () {
      cancelAnimationFrame(raf);
      clearInterval(pi);
      el.removeEventListener("scroll", onScroll);
    };
  }, []);
  var pause = function pause(v) {
    return function () {
      hold.current = v;
      if (v) ref.current && ref.current.querySelectorAll(".peek").forEach(function (c) {
        return c.classList.remove("peek");
      });
    };
  };
  var go = function go(d) {
    var el = ref.current;
    hold.current = true;
    setTimeout(function () {
      hold.current = false;
    }, 5000);
    el.scrollTo({
      left: el.scrollLeft + d * el.clientWidth,
      behavior: "smooth"
    });
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "world-carousel",
    onMouseEnter: pause(true),
    onMouseLeave: pause(false),
    onFocus: pause(true),
    onBlur: pause(false),
    onTouchStart: pause(true),
    onTouchEnd: function onTouchEnd() {
      return setTimeout(pause(false), 4000);
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "world-grid",
    ref: ref,
    onScroll: update
  }, children), /*#__PURE__*/React.createElement("div", {
    className: "wc-nav"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return go(-1);
    },
    disabled: st.page <= 0,
    "aria-label": "\u2190"
  }, "\u2190"), /*#__PURE__*/React.createElement("span", {
    className: "wc-dots"
  }, Array.from({
    length: st.pages
  }, function (_, i) {
    return /*#__PURE__*/React.createElement("button", {
      type: "button",
      key: i,
      className: i === st.page ? "on" : "",
      "aria-label": "" + (i + 1),
      onClick: function onClick() {
        var el = ref.current;
        el.scrollTo({
          left: i * el.clientWidth,
          behavior: "smooth"
        });
      }
    });
  })), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return go(1);
    },
    disabled: st.page >= st.pages - 1,
    "aria-label": "\u2192"
  }, "\u2192")));
}

/* Coordenadas [lon, lat] de cada carnaval (las mismas del atlas) */
var WORLD_XY = {
  barranquilla: [-74.80, 10.96],
  venecia: [12.32, 45.44],
  salvador: [-38.50, -12.97],
  basilea: [7.59, 47.56],
  colonia: [6.96, 50.94],
  "port-of-spain": [-61.51, 10.66],
  oruro: [-67.11, -17.97],
  "nueva-orleans": [-90.07, 29.95],
  rio: [-43.17, -22.91],
  pasto: [-77.28, 1.21],
  cadiz: [-6.29, 36.53],
  binche: [4.17, 50.41],
  montevideo: [-56.16, -34.90],
  gualeguaychu: [-58.52, -33.01],
  "buenos-aires": [-58.38, -34.60],
  recife: [-34.88, -8.05],
  bijagos: [-15.83, 11.28],
  calabar: [8.33, 4.95],
  puno: [-70.02, -15.84],
  tilcara: [-65.40, -23.58],
  providencia: [-81.37, 13.35],
  riosucio: [-75.70, 5.42],
  cayena: [-52.33, 4.94],
  kandy: [80.64, 7.29],
  surakarta: [110.82, -7.57],
  ivrea: [7.88, 45.47],
  mohacs: [18.68, 45.99],
  viareggio: [10.25, 43.87],
  dunkerque: [2.38, 51.03],
  "jacmel": [-72.53, 18.23],
  "bridgetown": [-59.61, 13.1],
  "el-callao": [-61.82, 7.35],
  "veracruz": [-96.13, 19.17],
  "mazatlan": [-106.42, 23.25],
  "cajamarca": [-78.51, -7.16],
  "encarnacion": [-55.87, -27.33],
  "olinda": [-34.85, -8.01],
  "sao-luis": [-44.3, -2.53],
  "niza": [7.26, 43.7],
  "tenerife": [-16.25, 28.46],
  "las-palmas": [-15.43, 28.12],
  "rottweil": [8.63, 48.17],
  "lucerna": [8.31, 47.05],
  "aalst": [4.04, 50.94],
  "patras": [21.73, 38.25],
  "rijeka": [14.44, 45.33],
  "ptuj": [15.87, 46.42],
  "mindelo": [-24.98, 16.89],
  "luanda": [13.23, -8.84],
  "victoria": [55.45, -4.62],
  "goa": [73.83, 15.49],
  "sydney": [151.21, -33.87],
  "las-tablas": [-80.27, 7.76],
  limon: [-83.03, 9.99],
  mazatenango: [-91.50, 14.53],
  "san-miguel": [-88.18, 13.48],
  "notting-hill": [-0.205, 51.515]
};
var fmtCoord = function fmtCoord(xy) {
  if (!xy) return null;
  var f = function f(v, p, n) {
    var a = Math.abs(v),
      d = Math.floor(a),
      m = Math.round((a - d) * 60);
    return d + "°" + String(m === 60 ? 0 : m).padStart(2, "0") + "′" + (v >= 0 ? p : n);
  };
  return f(xy[1], "N", "S") + " · " + f(xy[0], "E", "W");
};
var CompassRose = function CompassRose() {
  return /*#__PURE__*/React.createElement("svg", {
    className: "wa-rose",
    viewBox: "-50 -50 100 100",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("circle", {
    r: "34",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: ".8"
  }), /*#__PURE__*/React.createElement("circle", {
    r: "29",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: ".5",
    strokeDasharray: "1.5 2.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M0-40 6-6 40 0 6 6 0 40-6 6-40 0-6-6Z",
    fill: "currentColor",
    opacity: ".18"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M0-40 6-6 0 0ZM40 0 6 6 0 0ZM0 40-6 6 0 0ZM-40 0-6-6 0 0Z",
    fill: "currentColor"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M0-40-6-6 0 0ZM40 0 6-6 0 0ZM0 40 6 6 0 0ZM-40 0-6 6 0 0Z",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: ".8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M0-24 3-3 24 0 3 3 0 24-3 3-24 0-3-3Z",
    transform: "rotate(45)",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: ".6"
  }), /*#__PURE__*/React.createElement("text", {
    y: "-43",
    textAnchor: "middle",
    fontSize: "9",
    fontFamily: "var(--mono)",
    fill: "currentColor"
  }, "N"));
};
var SUB = {
  display: "block",
  marginTop: 6,
  fontFamily: "var(--serif)",
  fontStyle: "italic",
  fontSize: "clamp(18px, 1.9vw, 25px)",
  fontWeight: 400,
  letterSpacing: 0,
  textTransform: "none",
  color: "var(--pink-text)",
  lineHeight: 1.25
};
/* Miniaturas livianas (WebP) para el inicio: las imágenes originales de 2–3 MB quedan para las páginas propias. */
var THUMBS = new Set(["aalst", "banner-corpus-samba", "banner-garabato", "banner-macta", "banner-tesis", "barranquilla", "basilea", "bijagos", "binche", "bridgetown", "buenos-aires", "cadiz", "cajamarca", "calabar", "calypso-card", "cayena", "colonia", "cumbia-card", "dunkerque", "el-callao", "encarnacion", "goa", "gualeguaychu", "ivrea", "jacmel", "kandy", "las-palmas", "las-tablas", "limon", "luanda", "lucerna", "mazatenango", "mazatlan", "mindelo", "mohacs", "montevideo", "musica-carnaval", "niza", "notting-hill", "nueva-orleans", "olinda", "oruro", "oscar-aquite", "pasto", "patras", "port-of-spain", "providencia", "ptuj", "puno", "recife", "rijeka", "rio", "riosucio", "rottweil", "salvador", "san-miguel", "sao-luis", "surakarta", "sydney", "tenerife", "tilcara", "venecia", "veracruz", "viareggio", "victoria"]);
var thumb = function thumb(p) {
  var m = p && String(p).match(/^images\/(?:banners\/)?([a-z0-9-]+)\.(?:png|jpg)$/);
  return m && THUMBS.has(m[1]) ? "images/thumbs/" + m[1] + ".webp" : p;
};
/* Atlas (portada): tarjeta de la Constelación de elementos, la otra sala del Atlas */
function ConstellationCard() {
  var EL = window.ELEMENTOS || [],
    ETY = window.ELEMENTO_TIPOS || {};
  var nRel = EL.reduce(function (n, e) {
    return n + (e.rel || []).length;
  }, 0);
  var nCarn = new Set(EL.flatMap(function (e) {
    return e.carnavales || [];
  })).size;
  var types = Object.keys(ETY);
  var stars = EL.slice().sort(function (x, y) {
    return types.indexOf(x.tipo) - types.indexOf(y.tipo);
  }).slice(0, 140).map(function (e, i) {
    var a = i * 2.39996,
      r = 5.2 * Math.sqrt(i + 1);
    return {
      x: 80 + r * Math.cos(a) * 1.25,
      y: 50 + r * Math.sin(a) * 0.62,
      c: (ETY[e.tipo] || {}).color || "#f1e9d6",
      s: i % 11 === 0 ? 2.1 : i % 4 === 0 ? 1.5 : 1.1
    };
  });
  return /*#__PURE__*/React.createElement("a", {
    className: "wa-const",
    href: "constelacion.html"
  }, /*#__PURE__*/React.createElement("svg", {
    viewBox: "0 0 160 100",
    "aria-hidden": "true"
  }, stars.slice(0, 24).map(function (p, i) {
    return i && i % 3 === 0 ? /*#__PURE__*/React.createElement("line", {
      key: "l" + i,
      x1: stars[i - 3].x,
      y1: stars[i - 3].y,
      x2: p.x,
      y2: p.y
    }) : null;
  }), stars.map(function (p, i) {
    return /*#__PURE__*/React.createElement("circle", {
      key: i,
      cx: p.x,
      cy: p.y,
      r: p.s,
      fill: p.c
    });
  })), /*#__PURE__*/React.createElement("span", {
    className: "wa-const-t"
  }, /*#__PURE__*/React.createElement("span", {
    className: "k"
  }, T("Lámina IV · La otra sala del Atlas", "Plate IV · The Atlas’s other room", "Tafel IV · Der andere Raum des Atlas")), /*#__PURE__*/React.createElement("b", null, T("Constelación de elementos", "Constellation of elements", "Konstellation der Elemente")), /*#__PURE__*/React.createElement("span", {
    className: "d"
  }, T("Danzas, ritmos, personajes y objetos, y cómo unen a los carnavales entre sí.", "Dances, rhythms, characters and objects, and how they tie carnivals together.", "Tänze, Rhythmen, Figuren und Objekte, und wie sie die Karnevale verbinden.")), EL.length > 0 && /*#__PURE__*/React.createElement("span", {
    className: "n"
  }, T(EL.length + " elementos · " + nRel + " relaciones · " + nCarn + " carnavales", EL.length + " elements · " + nRel + " links · " + nCarn + " carnivals", EL.length + " Elemente · " + nRel + " Relationen · " + nCarn + " Karnevale"))), /*#__PURE__*/React.createElement("span", {
    className: "wa-const-go",
    "aria-hidden": "true"
  }, "\u2192"));
}
function World() {
  React.useEffect(function () {
    var els = [].slice.call(document.querySelectorAll(".world-cell[data-img]"));
    var show = function show(el) {
      return el.style.setProperty("--img", "url(" + el.dataset.img + ")");
    };
    if (!("IntersectionObserver" in window)) {
      els.forEach(show);
      return;
    }
    var io = new IntersectionObserver(function (es) {
      return es.forEach(function (e) {
        if (e.isIntersecting) {
          show(e.target);
          io.unobserve(e.target);
        }
      });
    }, {
      rootMargin: "300px 900px"
    });
    els.forEach(function (el) {
      return io.observe(el);
    });
    return function () {
      return io.disconnect();
    };
  }, []);
  var cells = [{
    slug: "barranquilla",
    place: "Barranquilla",
    country: T("Colombia", "Colombia", "Kolumbien"),
    date: T("6 — 9 feb 2027", "Feb 6 — 9, 2027", "6.–9. Feb. 2027"),
    color: "var(--coral)"
  }, {
    slug: "venecia",
    place: T("Venecia", "Venice", "Venedig"),
    country: T("Italia", "Italy", "Italien"),
    date: T("23 ene — 9 feb 2027", "Jan 23 — Feb 9, 2027", "23. Jan. – 9. Feb. 2027"),
    color: "var(--teal)"
  }, {
    slug: "salvador",
    alias: T("Carnaval de Bahía", "Carnaval da Bahia", "Karneval von Bahia"),
    place: "Salvador",
    country: T("Brasil", "Brazil", "Brasilien"),
    date: T("4 — 10 feb 2027", "Feb 4 — 10, 2027", "4.–10. Feb. 2027"),
    color: "var(--amber)"
  }, {
    slug: "basilea",
    alias: T("Basler Fasnacht", "Basler Fasnacht", "Basler Fasnacht"),
    place: T("Basilea", "Basel", "Basel"),
    country: T("Suiza", "Switzerland", "Schweiz"),
    date: T("15 — 17 feb 2027", "Feb 15 — 17, 2027", "15.–17. Feb. 2027"),
    color: "var(--green)"
  }, {
    slug: "colonia",
    alias: T("Kölner Karneval", "Kölner Karneval", "Kölner Karneval"),
    place: T("Colonia", "Cologne", "Köln"),
    country: T("Alemania", "Germany", "Deutschland"),
    date: T("4 — 9 feb 2027", "Feb 4 — 9, 2027", "4.–9. Feb. 2027"),
    color: "var(--green)"
  }, {
    slug: "port-of-spain",
    alias: T("Carnaval de Trinidad y Tobago", "Trinidad and Tobago Carnival", "Karneval von Trinidad und Tobago"),
    place: T("Puerto España", "Port of Spain", "Port of Spain"),
    country: T("Trinidad y Tobago", "Trinidad & Tobago", "Trinidad und Tobago"),
    date: T("8 — 9 feb 2027", "Feb 8 — 9, 2027", "8.–9. Feb. 2027"),
    color: "var(--coral)"
  }, {
    slug: "oruro",
    place: "Oruro",
    country: T("Bolivia", "Bolivia", "Bolivien"),
    date: T("6 — 9 feb 2027", "Feb 6 — 9, 2027", "6.–9. Feb. 2027"),
    color: "var(--purple)"
  }, {
    slug: "nueva-orleans",
    alias: T("Mardi Gras", "Mardi Gras", "Mardi Gras"),
    place: T("Nueva Orleans", "New Orleans", "New Orleans"),
    country: T("EE. UU.", "USA", "USA"),
    date: T("9 feb 2027 (Mardi Gras)", "Feb 9, 2027 (Mardi Gras)", "9. Feb. 2027 (Mardi Gras)"),
    color: "var(--coral)"
  }, {
    slug: "rio",
    place: T("Río de Janeiro", "Rio de Janeiro", "Rio de Janeiro"),
    country: T("Brasil", "Brazil", "Brasilien"),
    date: T("5 — 10 feb 2027", "Feb 5 — 10, 2027", "5.–10. Feb. 2027"),
    color: "var(--amber)"
  }, {
    slug: "pasto",
    alias: T("Carnaval de Negros y Blancos", "Carnival of Blacks and Whites", "Karneval der Schwarzen und Weißen"),
    place: T("Pasto", "Pasto", "Pasto"),
    country: T("Colombia", "Colombia", "Kolumbien"),
    date: T("2 — 7 ene 2027", "Jan 2 — 7, 2027", "2.–7. Jan. 2027"),
    color: "var(--purple)"
  }, {
    slug: "cadiz",
    place: T("Cádiz", "Cádiz", "Cádiz"),
    country: T("España", "Spain", "Spanien"),
    date: T("4 — 14 feb 2027", "Feb 4 — 14, 2027", "4.–14. Feb. 2027"),
    color: "var(--teal)"
  }, {
    slug: "binche",
    place: T("Binche", "Binche", "Binche"),
    country: T("Bélgica", "Belgium", "Belgien"),
    date: T("7 — 9 feb 2027", "Feb 7 — 9, 2027", "7.–9. Feb. 2027"),
    color: "var(--green)"
  }, {
    slug: "montevideo",
    place: T("Montevideo", "Montevideo", "Montevideo"),
    country: T("Uruguay", "Uruguay", "Uruguay"),
    date: T("21 ene — 6 feb 2027", "Jan 21 — Feb 6, 2027", "21. Jan. – 6. Feb. 2027"),
    color: "var(--blue)"
  }, {
    slug: "gualeguaychu",
    alias: T("Carnaval del País", "Carnaval del País", "Carnaval del País"),
    place: T("Gualeguaychú", "Gualeguaychú", "Gualeguaychú"),
    country: T("Argentina", "Argentina", "Argentinien"),
    date: T("Ene — feb 2027", "Jan — Feb 2027", "Jan. – Feb. 2027"),
    color: "var(--blue)"
  }, {
    slug: "buenos-aires",
    alias: T("Carnaval porteño", "Carnaval porteño", "Carnaval porteño"),
    place: T("Buenos Aires", "Buenos Aires", "Buenos Aires"),
    country: T("Argentina", "Argentina", "Argentinien"),
    date: T("Feb 2027", "Feb 2027", "Feb. 2027"),
    color: "var(--blue)"
  }, {
    slug: "recife",
    place: T("Recife", "Recife", "Recife"),
    country: T("Brasil", "Brazil", "Brasilien"),
    date: T("6 — 10 feb 2027", "Feb 6 — 10, 2027", "6.–10. Feb. 2027"),
    color: "var(--amber)"
  }];
  /* Todos los carnavales del atlas (carnavales.js): primero la selección de arriba, luego el resto */
  var DATA = window.CARNAVALES || [];
  var curated = {};
  cells.forEach(function (c) {
    curated[c.slug] = c;
  });
  var tr = function tr(o) {
    return o ? T(o.es, o.en, o.de) : null;
  };
  var all = DATA.length ? [].concat(_toConsumableArray(cells.filter(function (c) {
    return DATA.some(function (d) {
      return d.slug === c.slug;
    });
  }).map(function (c) {
    var d = DATA.find(function (x) {
      return x.slug === c.slug;
    });
    return _objectSpread(_objectSpread({}, c), {}, {
      banner: d.banner,
      color: d.color,
      date: tr(d.dates)
    });
  })), _toConsumableArray(DATA.filter(function (d) {
    return !curated[d.slug];
  }).map(function (d) {
    return {
      slug: d.slug,
      place: tr(d.place),
      alias: tr(d.alias),
      country: tr(d.country),
      date: tr(d.dates),
      color: d.color,
      banner: d.banner
    };
  }))) : cells.map(function (c) {
    return _objectSpread(_objectSpread({}, c), {}, {
      banner: WORLD_BANNERS[c.slug] ? "images/banners/" + c.slug + ".png" : null
    });
  });
  var regions = (window.CARNAVAL_REGIONES || []).filter(function (r) {
    return DATA.some(function (d) {
      return d.region && d.region.es === r.es;
    });
  });
  var legendOrder = ["Gran Caribe", "Brasil", "Andes", "Río de la Plata", "Centroamérica", "Europa mediterránea", "Europa central", "África", "Asia", "Oceanía"];
  var rank = function rank(r) {
    var k = legendOrder.indexOf(r.es);
    return k < 0 ? 99 : k;
  };
  regions.sort(function (a, b) {
    return rank(a) - rank(b);
  });
  return /*#__PURE__*/React.createElement("section", {
    id: "world",
    className: "section wa"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "num"
  }, "\xA7 03"), /*#__PURE__*/React.createElement("h2", {
    className: "title"
  }, "Atlas", /*#__PURE__*/React.createElement("span", {
    className: "sec-sub",
    style: SUB
  }, T("del carnaval en el mundo", "of carnival around the world", "des Karnevals weltweit"))), /*#__PURE__*/React.createElement("a", {
    href: "atlas.html",
    className: "rs-finder ec-btn"
  }, T("Explorar el Atlas →", "Explore the Atlas →", "Atlas entdecken →"))), /*#__PURE__*/React.createElement("div", {
    className: "world"
  }, /*#__PURE__*/React.createElement("div", {
    className: "world-intro wa-cartouche"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wa-ct-head"
  }, /*#__PURE__*/React.createElement("span", {
    className: "wa-ct-k"
  }, T("Lámina III · Atlas de carnavales", "Plate III · Carnival Atlas", "Tafel III · Karnevalsatlas")), /*#__PURE__*/React.createElement(CompassRose, null)), /*#__PURE__*/React.createElement("p", null, T("El carnaval es un fenómeno cultural global. Cada tradición habla su propio dialecto de máscara, ritmo y exceso, pero todas comparten una gramática común de inversión y renovación.", "Carnival is a global cultural phenomenon. Each tradition speaks its own dialect of mask, rhythm and excess — yet shares a common grammar of inversion and renewal.", "Karneval ist ein globales kulturelles Phänomen. Jede Tradition spricht ihren eigenen Dialekt aus Maske, Rhythmus und Exzess – und teilt doch eine gemeinsame Grammatik der Umkehrung und Erneuerung.")), /*#__PURE__*/React.createElement("p", null, T("Recorra el calendario; haga clic en una ciudad para entrar en su dossier de prácticas, sonidos, imágenes y bibliografía.", "Browse the calendar; click any city to enter its dossier of practices, sounds, images and bibliography.", "Stöbern Sie im Kalender; klicken Sie auf eine Stadt, um ihr Dossier mit Praktiken, Klängen, Bildern und Bibliografie zu öffnen.")), /*#__PURE__*/React.createElement("div", {
    className: "wa-scale",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", {
    className: "bar"
  }, /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null), /*#__PURE__*/React.createElement("i", null)), /*#__PURE__*/React.createElement("span", {
    className: "lab"
  }, /*#__PURE__*/React.createElement("b", null, "0"), /*#__PURE__*/React.createElement("b", null, "2500"), /*#__PURE__*/React.createElement("b", null, "5000 km")))), /*#__PURE__*/React.createElement("a", {
    className: "atlas-teaser",
    href: "atlas.html"
  }, /*#__PURE__*/React.createElement("span", {
    className: "at-img"
  }, /*#__PURE__*/React.createElement("img", {
    loading: "lazy",
    decoding: "async",
    src: "images/atlas-preview.svg",
    alt: ""
  }), /*#__PURE__*/React.createElement("span", {
    className: "at-pill"
  }, T("Explorar el Atlas", "Explore the Atlas", "Atlas erkunden"), /*#__PURE__*/React.createElement("i", {
    "aria-hidden": "true"
  }, "\u2192"))), /*#__PURE__*/React.createElement("span", {
    className: "at-txt"
  }, /*#__PURE__*/React.createElement("span", {
    className: "at-k"
  }, T("57 carnavales · 10 regiones culturales", "57 carnivals · 10 cultural regions", "57 Karnevale · 10 Kulturregionen")))), /*#__PURE__*/React.createElement(WorldCarousel, null, all.map(function (c, i) {
    return /*#__PURE__*/React.createElement("a", {
      className: "world-cell" + (c.banner ? " has-img" : ""),
      key: c.slug,
      href: "carnival.html?c=" + c.slug,
      "data-img": c.banner ? thumb(c.banner) : undefined,
      style: {
        "--c": c.color,
        "--img": "none"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "wc-bg",
      "aria-hidden": "true"
    }), /*#__PURE__*/React.createElement("span", {
      className: "swatch",
      style: {
        background: c.color
      }
    }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "place"
    }, c.place), c.alias && /*#__PURE__*/React.createElement("div", {
      className: "wc-alias"
    }, c.alias), /*#__PURE__*/React.createElement("div", {
      className: "country"
    }, c.country), fmtCoord(WORLD_XY[c.slug]) && /*#__PURE__*/React.createElement("div", {
      className: "wc-coord"
    }, fmtCoord(WORLD_XY[c.slug]))), /*#__PURE__*/React.createElement("div", {
      className: "date"
    }, /*#__PURE__*/React.createElement("span", null, c.date), /*#__PURE__*/React.createElement("span", {
      className: "wc-num"
    }, String(i + 1).padStart(2, "0"), /*#__PURE__*/React.createElement("span", {
      className: "wc-go"
    }, "\u2192"))));
  }))), /*#__PURE__*/React.createElement("div", {
    className: "wa-foot"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wa-legend"
  }, /*#__PURE__*/React.createElement("div", {
    className: "wa-legend-k"
  }, T("Leyenda · regiones culturales", "Legend · cultural regions", "Legende · Kulturregionen")), /*#__PURE__*/React.createElement("ul", {
    className: "world-legend"
  }, (regions.length ? regions.map(function (r) {
    return [r.color, T(r.es, r.en, r.de)];
  }) : [["var(--coral)", T("Gran Caribe", "Greater Caribbean", "Großkaribik")], ["var(--amber)", T("Brasil", "Brazil", "Brasilien")], ["var(--purple)", T("Andes", "Andes", "Anden")], ["var(--blue)", T("Río de la Plata", "Río de la Plata", "Río de la Plata")], ["var(--teal)", T("Europa mediterránea", "Mediterranean Europe", "Mittelmeer-Europa")], ["var(--green)", T("Europa central", "Central Europe", "Mitteleuropa")]]).map(function (_ref4, i) {
    var _ref5 = _slicedToArray(_ref4, 2),
      col = _ref5[0],
      lab = _ref5[1];
    return /*#__PURE__*/React.createElement("li", {
      key: i
    }, /*#__PURE__*/React.createElement("span", {
      className: "swatch",
      style: {
        background: col
      }
    }), lab);
  }))), /*#__PURE__*/React.createElement(ConstellationCard, null))));
}
var ARCHIVE_TYPES = {
  All: T("Todo", "All", "Alle"),
  Texts: T("Textos", "Texts", "Texte"),
  Photographs: T("Fotografías", "Photographs", "Fotografien"),
  Illustrations: T("Ilustraciones", "Illustrations", "Illustrationen"),
  Videos: T("Videos", "Videos", "Videos"),
  Music: T("Música", "Music", "Musik")
};
function Archive() {
  var _useState17 = useState("All"),
    _useState18 = _slicedToArray(_useState17, 2),
    filter = _useState18[0],
    setFilter = _useState18[1];
  /* Solo los objetos que de verdad están en el archivo (los mismos de archive.jsx). */
  var items = [{
    id: "AR-1303",
    title: T("Otra ola que nos lleva", "Otra ola que nos lleva", "Otra ola que nos lleva"),
    author: "José Palacio (JIPS)",
    year: "2021",
    origin: "Barranquilla, CO",
    type: "Illustrations",
    img: "images/archivo/jips-otra-ola-que-nos-lleva.jpg"
  }, {
    id: "AR-1304",
    title: T("Reconstrucción de la memoria", "Reconstrucción de la memoria", "Reconstrucción de la memoria"),
    author: "José Palacio (JIPS)",
    year: "2020",
    origin: "Barranquilla, CO",
    type: "Illustrations",
    img: "images/archivo/jips-reconstruccion-de-la-memoria.jpg"
  }, {
    id: "AR-1305",
    title: T("Bocadillo de carnaval", "Bocadillo de carnaval", "Bocadillo de carnaval"),
    author: "José Palacio (JIPS)",
    year: "2020",
    origin: "Barranquilla, CO",
    type: "Illustrations",
    img: "images/archivo/jips-bocadillo-de-carnaval.jpg"
  }, {
    id: "AR-1302",
    title: T("Danza de las marimondas", "Danza de las marimondas", "Danza de las marimondas"),
    author: "José Palacio (JIPS)",
    year: "2019",
    origin: "Barranquilla, CO",
    type: "Illustrations",
    img: "images/archivo/jips-danza-de-las-marimondas.jpg"
  }, {
    id: "AR-1306",
    title: T("Batalla de Flores 2.0", "Batalla de Flores 2.0", "Batalla de Flores 2.0"),
    author: "José Palacio (JIPS)",
    year: "2018",
    origin: "Barranquilla, CO",
    type: "Illustrations",
    img: "images/archivo/jips-batalla-de-flores-2-0.jpg"
  }, {
    id: "AR-1307",
    title: T("Noche de verbena en la Popular", "Noche de verbena en la Popular", "Noche de verbena en la Popular"),
    author: "José Palacio (JIPS)",
    year: "2018",
    origin: "Barranquilla, CO",
    type: "Illustrations",
    img: "images/archivo/jips-noche-de-verbena-en-la-popular.jpg"
  }, {
    id: "AR-1301",
    title: T("Música en la calle — Carnaval de Barranquilla", "Street music — Barranquilla Carnival", "Straßenmusik — Karneval von Barranquilla"),
    author: "Javier Jara",
    year: "2017",
    origin: "Bogotá, CO",
    type: "Illustrations",
    img: "images/thumbs/musica-carnaval.webp"
  }];
  var filters = Object.keys(ARCHIVE_TYPES).filter(function (f) {
    return f === "All" || items.some(function (i) {
      return i.type === f;
    });
  });
  var visible = filter === "All" ? items : items.filter(function (i) {
    return i.type === filter;
  });
  /* portada: siempre primero las marimondas (JIPS) y luego Javier Jara; después, el resto en su orden */
  var PINNED = ["AR-1302", "AR-1301", "AR-1303"];
  var pinRank = function pinRank(it) {
    var k = PINNED.indexOf(it.id);
    return k < 0 ? PINNED.length + items.indexOf(it) : k;
  };
  var noSave = {
    draggable: false,
    onContextMenu: function onContextMenu(e) {
      return e.preventDefault();
    }
  };
  return /*#__PURE__*/React.createElement("section", {
    id: "archive",
    className: "section ab"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "num"
  }, "\xA7 04"), /*#__PURE__*/React.createElement("h2", {
    className: "title"
  }, T("Archivo", "Archive", "Archiv"), /*#__PURE__*/React.createElement("span", {
    className: "sec-sub",
    style: SUB
  }, T("de fuentes primarias", "of primary sources", "der Primärquellen"))), /*#__PURE__*/React.createElement("a", {
    href: "archive.html",
    className: "rs-finder ec-btn"
  }, T("Ver todo el archivo →", "View full archive →", "Ganzes Archiv →"))), /*#__PURE__*/React.createElement("p", {
    className: "sec-intro"
  }, T(/*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("b", null, "Lo que hay."), " Las fuentes primarias: fotograf\xEDas, videos, grabaciones, carteles y corpus de textos, descritos con metadatos abiertos para buscar, filtrar y consultar."), /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("b", null, "What there is."), " The primary sources: photographs, videos, recordings, posters and text corpora, described with open metadata to search, filter and consult."), /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("b", null, "Was es gibt."), " Die Prim\xE4rquellen: Fotografien, Videos, Aufnahmen, Plakate und Textkorpora, beschrieben mit offenen Metadaten zum Suchen, Filtern und Nachschlagen."))), /*#__PURE__*/React.createElement("div", {
    className: "ab-drawer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ab-plate",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", null, T("Gaveta", "Drawer", "Schublade"), " 01"), /*#__PURE__*/React.createElement("b", null, T("Archivo Carnavarium", "Carnavarium Archive", "Carnavarium-Archiv")), /*#__PURE__*/React.createElement("span", null, items.length, " ", T("objetos", "objects", "Objekte"))), filters.length > 2 && /*#__PURE__*/React.createElement("div", {
    className: "ab-filters"
  }, filters.map(function (f) {
    return /*#__PURE__*/React.createElement("button", {
      key: f,
      type: "button",
      className: filter === f ? "active" : "",
      onClick: function onClick() {
        return setFilter(f);
      }
    }, ARCHIVE_TYPES[f]);
  })), /*#__PURE__*/React.createElement("div", {
    className: "ab-cards"
  }, PINNED.map(function (id) {
    return visible.find(function (x) {
      return x.id === id;
    });
  }).filter(Boolean).map(function (it, i) {
    return /*#__PURE__*/React.createElement("a", {
      className: "ab-card",
      key: it.id,
      href: "archive.html?id=" + it.id,
      style: {
        "--r": (i % 2 ? 1.1 : -1.3) + "deg"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "ab-photo",
      onContextMenu: function onContextMenu(e) {
        return e.preventDefault();
      }
    }, /*#__PURE__*/React.createElement("img", _extends({
      src: it.img,
      alt: "",
      loading: "lazy"
    }, noSave)), /*#__PURE__*/React.createElement("i", {
      className: "ab-tape",
      "aria-hidden": "true"
    })), /*#__PURE__*/React.createElement("span", {
      className: "ab-row"
    }, /*#__PURE__*/React.createElement("span", {
      className: "ab-id"
    }, it.id), /*#__PURE__*/React.createElement("span", {
      className: "ab-type"
    }, ARCHIVE_TYPES[it.type])), /*#__PURE__*/React.createElement("span", {
      className: "ab-title"
    }, it.title), /*#__PURE__*/React.createElement("span", {
      className: "ab-meta"
    }, /*#__PURE__*/React.createElement("span", null, it.author), /*#__PURE__*/React.createElement("span", null, it.origin, " \xB7 ", it.year)), /*#__PURE__*/React.createElement("span", {
      className: "ab-go",
      "aria-hidden": "true"
    }, T("Abrir ficha", "Open record", "Eintrag öffnen"), " \u2192"));
  }), /*#__PURE__*/React.createElement("a", {
    className: "ab-card ab-blank",
    href: "mailto:oscaraquite.x@gmail.com?subject=Carnavarium%20%E2%80%94%20Material%20para%20el%20archivo"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ab-plus",
    "aria-hidden": "true"
  }, "+"), /*#__PURE__*/React.createElement("span", {
    className: "ab-title"
  }, T("Esta ficha puede ser suya", "This record could be yours", "Dieser Eintrag könnte Ihrer sein")), /*#__PURE__*/React.createElement("span", {
    className: "ab-desc"
  }, T("¿Tiene fotos, grabaciones, carteles o documentos de carnaval? Compártalos con el archivo.", "Do you have carnival photos, recordings, posters or documents? Share them with the archive.", "Haben Sie Fotos, Aufnahmen, Plakate oder Dokumente vom Karneval? Teilen Sie sie mit dem Archiv.")), /*#__PURE__*/React.createElement("span", {
    className: "ab-go"
  }, T("Enviar material", "Send material", "Material senden"), " \u2192"))))));
}

/* § 05 Biblioteca — carga sus datos (citas y grafo) solo cuando la sección se acerca a la pantalla */
function loadScriptOnce(src) {
  window.__ldd = window.__ldd || {};
  if (!window.__ldd[src]) window.__ldd[src] = new Promise(function (ok, ko) {
    var s = document.createElement("script");
    s.src = src;
    s.onload = ok;
    s.onerror = ko;
    document.head.appendChild(s);
  });
  return window.__ldd[src];
}
function Library() {
  var ref = React.useRef(null);
  var _useState19 = useState(!!(window.BIBLIOTECA && window.CONCEPTOS_TEORIA)),
    _useState20 = _slicedToArray(_useState19, 2),
    ready = _useState20[0],
    setReady = _useState20[1];
  var _useState21 = useState(-1),
    _useState22 = _slicedToArray(_useState21, 2),
    qi = _useState22[0],
    setQi = _useState22[1];
  React.useEffect(function () {
    if (ready) return;
    var go = function go() {
      return Promise.all([loadScriptOnce("js/biblioteca-datos.js?v=14"), loadScriptOnce("js/conceptos-teoria.js?v=13")]).then(function () {
        return setReady(true);
      })["catch"](function () {});
    };
    if (!("IntersectionObserver" in window)) {
      go();
      return;
    }
    var io = new IntersectionObserver(function (es) {
      if (es[0].isIntersecting) {
        io.disconnect();
        go();
      }
    }, {
      rootMargin: "600px 0px"
    });
    io.observe(ref.current);
    return function () {
      return io.disconnect();
    };
  }, [ready]);
  var B = window.BIBLIOTECA,
    G = window.CONCEPTOS_TEORIA;
  var fu = ready ? B.fuentes.slice().sort(function (a, b) {
    return (a.anioOrig || a.anio) - (b.anioOrig || b.anio);
  }) : [];
  var fById = {};
  fu.forEach(function (x) {
    fById[x.id] = x;
  });
  var pool = ready ? B.citas.filter(function (c) {
    return c.o.length < 240;
  }) : [];
  React.useEffect(function () {
    if (ready && qi < 0 && pool.length) setQi(Math.floor(Math.random() * pool.length));
  }, [ready]);
  var q = qi >= 0 ? pool[qi] : null,
    qf = q && fById[q.f];
  var qText = function qText(l) {
    return qf.idioma === l ? q.o : q.t && q.t[l] || q.o;
  };
  var next = function next() {
    if (pool.length > 1) {
      var k;
      do {
        k = Math.floor(Math.random() * pool.length);
      } while (k === qi);
      setQi(k);
    }
  };
  var perF = function perF(id) {
    return B.citas.filter(function (c) {
      return c.f === id;
    }).length;
  };
  var maxC = ready ? Math.max.apply(Math, [1].concat(_toConsumableArray(fu.map(function (x) {
    return perF(x.id);
  })))) : 1;
  var nC = ready ? B.citas.length : 0,
    nT = ready ? (B.temas || []).length : 0;
  var nCon = ready ? (G.conceptos || []).length : 0,
    nRel = ready ? (G.relaciones || []).length : 0,
    nTeo = ready ? (G.teorias || []).length : 0;
  return /*#__PURE__*/React.createElement("section", {
    id: "library",
    className: "section lb",
    ref: ref
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "num"
  }, "\xA7 05"), /*#__PURE__*/React.createElement("h2", {
    className: "title"
  }, T("Biblioteca", "Library", "Bibliothek"), /*#__PURE__*/React.createElement("span", {
    className: "sec-sub",
    style: SUB
  }, T("para pensar el carnaval", "for thinking carnival", "um den Karneval zu denken"))), /*#__PURE__*/React.createElement("a", {
    href: "biblioteca.html",
    className: "rs-finder ec-btn"
  }, T("Abrir la Biblioteca →", "Open the Library →", "Bibliothek öffnen →"))), /*#__PURE__*/React.createElement("p", {
    className: "sec-intro"
  }, T(/*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("b", null, "Lo que se ha pensado."), " Textos para pensar el carnaval, vengan o no de \xE9l, en sus propias palabras: citas literales con su p\xE1gina, ordenadas por fuente, tema y concepto, y un grafo que muestra c\xF3mo se relacionan sus ideas."), /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("b", null, "What has been thought."), " Texts for thinking carnival, whether or not they come from it, in their own words: verbatim quotations with their page, sorted by source, theme and concept, and a graph that shows how their ideas relate."), /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("b", null, "Was gedacht wurde."), " Texte, um den Karneval zu denken, ob sie von ihm handeln oder nicht, in ihren eigenen Worten: w\xF6rtliche Zitate mit Seitenangabe, geordnet nach Quelle, Thema und Begriff, und ein Graph, der zeigt, wie ihre Ideen zusammenh\xE4ngen."))), /*#__PURE__*/React.createElement("div", {
    className: "lb-grid"
  }, /*#__PURE__*/React.createElement("figure", {
    className: "lb-quote",
    style: qf ? {
      "--lc": qf.color
    } : null
  }, /*#__PURE__*/React.createElement("span", {
    className: "lb-k"
  }, T("Una cita al azar", "A random quotation", "Ein zufälliges Zitat")), q ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("blockquote", null, ["es", "en", "de"].map(function (l) {
    return /*#__PURE__*/React.createElement("span", {
      key: l,
      "data-l": l
    }, "\xAB", qText(l), "\xBB");
  })), /*#__PURE__*/React.createElement("figcaption", null, /*#__PURE__*/React.createElement("b", null, qf.nombre), " \xB7 ", /*#__PURE__*/React.createElement("i", null, qf.titulo), " (", qf.anioOrig || qf.anio, ") \xB7 ", T("p.", "p.", "S."), " ", q.p), /*#__PURE__*/React.createElement("div", {
    className: "lb-act"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "lb-btn",
    onClick: next
  }, T("Otra cita", "Another quotation", "Anderes Zitat"), " \u21BB"), /*#__PURE__*/React.createElement("a", {
    className: "lb-lnk",
    href: "biblioteca.html?fuente=" + qf.id
  }, T("Ver en la Biblioteca", "See in the Library", "In der Bibliothek ansehen"), " \u2192"))) : /*#__PURE__*/React.createElement("blockquote", {
    className: "lb-wait"
  }, "\u2026")), /*#__PURE__*/React.createElement("div", {
    className: "lb-side"
  }, /*#__PURE__*/React.createElement("a", {
    className: "lb-card",
    href: "biblioteca.html"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lb-card-hd"
  }, /*#__PURE__*/React.createElement("b", null, T("Estantería", "Bookshelf", "Bücherregal")), /*#__PURE__*/React.createElement("span", null, "\u2192")), /*#__PURE__*/React.createElement("div", {
    className: "lb-shelf",
    "aria-hidden": "true"
  }, fu.map(function (x) {
    return /*#__PURE__*/React.createElement("i", {
      key: x.id,
      style: {
        background: x.color,
        height: 46 + 54 * perF(x.id) / maxC + "%"
      }
    }, /*#__PURE__*/React.createElement("span", null, x.anioOrig || x.anio));
  })), /*#__PURE__*/React.createElement("div", {
    className: "lb-cap"
  }, ready ? T(fu.length + " fuentes · " + nC + " citas · " + nT + " temas", fu.length + " sources · " + nC + " quotations · " + nT + " themes", fu.length + " Quellen · " + nC + " Zitate · " + nT + " Themen") : "…")), /*#__PURE__*/React.createElement("a", {
    className: "lb-card",
    href: "grafo-teorias.html"
  }, /*#__PURE__*/React.createElement("div", {
    className: "lb-card-hd"
  }, /*#__PURE__*/React.createElement("b", null, T("Grafo de conceptos", "Concept graph", "Begriffsgraph")), /*#__PURE__*/React.createElement("span", null, "\u2192")), /*#__PURE__*/React.createElement("svg", {
    className: "lb-graph",
    viewBox: "0 0 300 110",
    "aria-hidden": "true"
  }, fu.map(function (x, i) {
    var a = -Math.PI / 2 + i * 2 * Math.PI / fu.length,
      cx = 150 + 100 * Math.cos(a),
      cy = 57 + 42 * Math.sin(a);
    return /*#__PURE__*/React.createElement("g", {
      key: x.id
    }, /*#__PURE__*/React.createElement("line", {
      x1: "150",
      y1: "57",
      x2: cx,
      y2: cy
    }), /*#__PURE__*/React.createElement("circle", {
      cx: cx,
      cy: cy,
      r: "9",
      fill: x.color
    }));
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "150",
    cy: "57",
    r: "5",
    fill: "var(--ink)"
  })), /*#__PURE__*/React.createElement("div", {
    className: "lb-cap"
  }, ready ? T(nCon + " conceptos · " + nRel + " relaciones · " + nTeo + " teorías", nCon + " concepts · " + nRel + " relations · " + nTeo + " theories", nCon + " Begriffe · " + nRel + " Relationen · " + nTeo + " Theorien") : "…"))))));
}
function Timeline() {
  var events = [{
    year: "1296",
    event: T("Primera referencia escrita al carnevale en un decreto del dux de Venecia.", "Earliest written reference to carnevale in Venetian doge's decree.", "Früheste schriftliche Erwähnung des carnevale in einem Dekret des venezianischen Dogen."),
    place: T("Venecia, IT", "Venice, IT", "Venedig, IT")
  }, {
    year: "1500s",
    event: T("El carnaval llega a las colonias españolas en América y se funde con tradiciones indígenas y africanas.", "Carnival arrives in the Spanish American colonies, fused with Indigenous and African traditions.", "Der Karneval erreicht die spanischen Kolonien in Amerika und verschmilzt mit indigenen und afrikanischen Traditionen."),
    place: T("Costa Caribe", "Caribbean Coast", "Karibikküste")
  }, {
    year: "1857",
    event: T("La Mistick Krewe of Comus desfila por primera vez en el Mardi Gras.", "The Mistick Krewe of Comus parades for the first time at Mardi Gras.", "Die Mistick Krewe of Comus zieht erstmals beim Mardi Gras."),
    place: T("Nueva Orleans, US", "New Orleans, US", "New Orleans, US")
  }, {
    year: "1881",
    event: T("Revueltas de Canboulay: Puerto España resiste la prohibición de las procesiones con antorchas.", "Canboulay riots: Port of Spain resists the ban on torch processions.", "Canboulay-Unruhen: Port of Spain widersetzt sich dem Verbot der Fackelumzüge."),
    place: "Port of Spain, TT"
  }, {
    year: "1903",
    event: T("Primera Batalla de Flores en Barranquilla, al terminar la Guerra de los Mil Días.", "First Batalla de Flores in Barranquilla, at the end of the Thousand Days' War.", "Erste Batalla de Flores in Barranquilla zum Ende des Tausend-Tage-Krieges."),
    place: "Barranquilla, CO"
  }, {
    year: "1965",
    event: T("Se publica La cultura popular en la Edad Media y en el Renacimiento de Bajtín: lo carnavalesco entra en la teoría.", "Bakhtin's Rabelais and His World published — the carnivalesque enters theory.", "Bachtins Rabelais und seine Welt erscheint – das Karnevaleske hält Einzug in die Theorie."),
    place: T("Moscú, RU", "Moscow, RU", "Moskau, RU")
  }, {
    year: "2001",
    event: T("La UNESCO proclama el Carnaval de Oruro Obra Maestra del Patrimonio Oral e Inmaterial.", "UNESCO proclaims the Oruro Carnival a Masterpiece of the Oral and Intangible Heritage.", "Die UNESCO erklärt den Karneval von Oruro zum Meisterwerk des mündlichen und immateriellen Erbes."),
    place: "Oruro, BO"
  }, {
    year: "2024",
    event: T("Carnavarium empieza a construir su corpus de metadatos abiertos.", "Carnavarium begins building its open metadata corpus.", "Carnavarium beginnt mit dem Aufbau seines offenen Metadatenkorpus."),
    place: "Regensburg / Barranquilla"
  }];
  return /*#__PURE__*/React.createElement("section", {
    id: "timeline",
    className: "section"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "num"
  }, "\xA7 02"), /*#__PURE__*/React.createElement("h2", {
    className: "title"
  }, T("El Carnaval", "The Carnival", "Der Karneval")), /*#__PURE__*/React.createElement("a", {
    href: "the-carnival.html",
    className: "rs-finder ec-btn"
  }, T("Explorar El Carnaval →", "Explore The Carnival →", "Den Karneval entdecken →"))), /*#__PURE__*/React.createElement(window.CarnivalTeaser, null)));
}
var FEATURES = {
  barranquilla: {
    href: "essay-carnival-music.html",
    img: "images/thumbs/musica-carnaval.webp",
    alt: "Música durante el Carnaval de Barranquilla",
    kicker: T("Destacado · Lectura larga · ES · EN · DE", "Feature · Long Read · ES · EN · DE", "Feature · Longread · ES · EN · DE"),
    title: T("La música del Carnaval de Barranquilla: patrimonio vivo", "The Music of the Barranquilla Carnival: A Living Heritage", "Die Musik des Karnevals von Barranquilla: lebendiges Erbe"),
    deck: T("Cumbias, papayeras, Congos de Oro, verbenas y picós. Un recorrido por los circuitos donde suena el Carnaval de Barranquilla, y por las formas en que esa música se sostiene, se disputa y se renueva.", "Cumbias, papayeras, Congos de Oro, verbenas and picós. A journey through the circuits where the Barranquilla Carnival sounds, and the ways that music is sustained, contested and renewed.", "Cumbias, Papayeras, Congos de Oro, Verbenas und Picós. Ein Streifzug durch die Orte, an denen der Karneval von Barranquilla erklingt, und durch die Weisen, wie diese Musik bewahrt, umkämpft und erneuert wird."),
    byline: T("Por Oscar Aquite · 13 min de lectura", "By Oscar Aquite · 13 min read", "Von Oscar Aquite · 13 Min. Lesezeit")
  },
  garabato: {
    href: "essay-garabato.html",
    img: "images/thumbs/banner-garabato.webp",
    alt: "Carnaval de Barranquilla",
    kicker: T("Ensayo · Barranquilla · Texto en inglés", "Essay · Barranquilla · English", "Essay · Barranquilla · Englisch"),
    title: T("¿Realeza venida a menos? Música, dinámicas de clase y moral en el Carnaval de Barranquilla", "Royalty downgrade? Music, class dynamics, and morality in the Carnival of Barranquilla", "Königlicher Abstieg? Musik, Klassendynamik und Moral im Karneval von Barranquilla"),
    deck: T("Cómo una danza de origen esclavo llegó a encabezar uno de los desfiles de la élite barranquillera. Estratos, gusto y violencia simbólica en el carnaval.", "How a dance of enslaved origin came to lead one of the parades of Barranquilla’s elite. Estratos, taste and symbolic violence in carnival.", "Wie ein Tanz versklavter Herkunft an die Spitze eines Umzugs der Elite Barranquillas gelangte. Estratos, Geschmack und symbolische Gewalt im Karneval."),
    byline: T("Por Oscar Aquite · 24 min de lectura", "By Oscar Aquite · 24 min read", "Von Oscar Aquite · 24 Min. Lesezeit")
  },
  macta: {
    href: "essay-macta.html",
    img: "images/thumbs/banner-macta.webp",
    alt: "Carnaval de Barranquilla",
    kicker: T("Ensayo · Barranquilla · ES · EN · DE", "Essay · Barranquilla · ES · EN · DE", "Essay · Barranquilla · ES · EN · DE"),
    title: T(/*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("em", null, "Lleg\xF3 Macta"), ": m\xFAsica, comunidad y redes sociales en el Carnaval de Barranquilla"), /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("em", null, "Macta arrived"), ": Music, community, and social media in Barranquilla\u2019s Carnival"), /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("em", null, "Macta ist da"), ": Musik, Gemeinschaft und soziale Medien im Karneval von Barranquilla")),
    deck: T("Nadie elige la canción del carnaval: la adoptan la calle y las redes. Comunidades virtuales, algoritmos y una champeta irreverente.", "No one chooses the song of the carnival: the street and the networks adopt it. Virtual communities, algorithms and an irreverent champeta.", "Niemand wählt das Karnevalslied: Straße und Netzwerke machen es dazu. Virtuelle Gemeinschaften, Algorithmen und eine respektlose Champeta."),
    byline: T("Por Oscar Aquite · 26 min de lectura", "By Oscar Aquite · 26 min read", "Von Oscar Aquite · 26 Min. Lesezeit")
  },
  samba: {
    href: "samba-enredo-corpus.html",
    img: "images/thumbs/banner-corpus-samba.webp",
    alt: "Carnaval de Río de Janeiro",
    kicker: T("Dataset · Metadatos abiertos · ES · EN · DE", "Dataset · Open metadata · ES · EN · DE", "Datensatz · Offene Metadaten · ES · EN · DE"),
    title: T("Samba-Enredo Corpus (SEC)", "Samba-Enredo Corpus (SEC)", "Samba-Enredo Corpus (SEC)"),
    deck: T("Un corpus estructurado de las letras del Carnaval de Río: escola, año, categoría, posición, puntuación y barrio.", "A structured corpus of Rio carnival lyrics: school, year, category, placement, score and neighbourhood.", "Ein strukturiertes Korpus der Liedtexte des Karnevals von Rio: Escola, Jahr, Kategorie, Platzierung, Punktzahl und Stadtteil."),
    byline: T("Por Oscar Aquite · Universität Regensburg", "By Oscar Aquite · Universität Regensburg", "Von Oscar Aquite · Universität Regensburg")
  },
  calypso: {
    href: "special-calypso.html",
    img: "images/thumbs/calypso-card.webp",
    alt: "Especial Calipso — Trinidad y Tobago",
    kicker: T("Especial · Digital · ES · EN · DE", "Special · Digital · ES · EN · DE", "Spezial · Digital · ES · EN · DE"),
    title: T("Calipso: la voz del carnaval de Trinidad y Tobago", "Calypso: the voice of Trinidad and Tobago's carnival", "Calypso: die Stimme des Karnevals von Trinidad und Tobago"),
    deck: T("Del kaiso de las calles de Port of Spain al Calypso Monarch: ocho capítulos con música, mapas y voces sobre el género que convirtió el carnaval en periódico cantado.", "From the kaiso of Port of Spain's streets to the Calypso Monarch: eight chapters of music, maps and voices on the genre that turned carnival into a sung newspaper.", "Vom Kaiso der Straßen von Port of Spain bis zum Calypso Monarch: acht Kapitel mit Musik, Karten und Stimmen über das Genre, das den Karneval zur gesungenen Zeitung machte."),
    byline: T("Por Oscar Aquite · Especial multimedia", "By Oscar Aquite · Multimedia special", "Von Oscar Aquite · Multimedia-Spezial")
  }
};
var RESEARCH_CATS = {
  All: T("Todo", "All", "Alle"),
  Specials: T("Especiales", "Specials", "Spezials"),
  Articles: T("Artículos", "Articles", "Artikel"),
  "Data Stories": T("Historias de datos", "Data Stories", "Data Stories"),
  Datasets: T("Datasets", "Datasets", "Datensätze"),
  "Field Notes": T("Notas de campo", "Field Notes", "Feldnotizen"),
  Visualizations: T("Visualizaciones", "Visualizations", "Visualisierungen"),
  Interviews: T("Entrevistas", "Interviews", "Interviews")
};
var RESEARCH_LINES = {
  music: T("Música y sonido del carnaval", "Carnival music and sound", "Musik und Klang des Karnevals"),
  corpus: T("Corpus textuales del carnaval", "Carnival text corpora", "Textkorpora des Karnevals"),
  atlas: T("Carnaval comparado", "Comparative carnival", "Karneval im Vergleich"),
  data: T("Datos abiertos y metadatos", "Open data and metadata", "Offene Daten und Metadaten")
};
function Research() {
  var _useState23 = useState("All"),
    _useState24 = _slicedToArray(_useState23, 2),
    cat = _useState24[0],
    setCat = _useState24[1];
  var _useState25 = useState(null),
    _useState26 = _slicedToArray(_useState25, 2),
    hover = _useState26[0],
    setHover = _useState26[1];
  var list = [{
    date: "2026-10-19",
    cat: "Datasets",
    kicker: T("Dataset · En construcción", "Dataset · In progress", "Datensatz · Im Aufbau"),
    title: FEATURES.samba.title,
    byline: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("a", {
      className: "au",
      href: "author-oscar-aquite.html"
    }, /*#__PURE__*/React.createElement("img", {
      className: "av",
      loading: "lazy",
      src: "images/thumbs/oscar-aquite.webp",
      alt: "",
      "aria-hidden": "true"
    }), "Oscar Aquite")),
    href: "samba-enredo-corpus.html",
    feat: "samba",
    lines: ["corpus", "music", "data"]
  }, {
    date: "2026-10-15",
    cat: "Specials",
    kicker: T("Especial · ES · EN · DE", "Special · ES · EN · DE", "Spezial · ES · EN · DE"),
    title: FEATURES.calypso.title,
    byline: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("a", {
      className: "au",
      href: "author-oscar-aquite.html"
    }, /*#__PURE__*/React.createElement("img", {
      className: "av",
      loading: "lazy",
      src: "images/thumbs/oscar-aquite.webp",
      alt: "",
      "aria-hidden": "true"
    }), "Oscar Aquite")),
    href: "special-calypso.html",
    feat: "calypso",
    lines: ["music", "atlas"]
  }, {
    date: "2026-06-01",
    cat: "Articles",
    kicker: T("Artículo · ES · EN · DE", "Article · ES · EN · DE", "Artikel · ES · EN · DE"),
    title: FEATURES.barranquilla.title,
    byline: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("a", {
      className: "au",
      href: "author-oscar-aquite.html"
    }, /*#__PURE__*/React.createElement("img", {
      className: "av",
      loading: "lazy",
      src: "images/thumbs/oscar-aquite.webp",
      alt: "",
      "aria-hidden": "true"
    }), "Oscar Aquite")),
    href: "essay-carnival-music.html",
    feat: "barranquilla",
    lines: ["music"]
  }, {
    date: "2022-03-22",
    cat: "Articles",
    kicker: T("Ensayo · ES · EN · DE", "Essay · ES · EN · DE", "Essay · ES · EN · DE"),
    title: FEATURES.macta.title,
    byline: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("a", {
      className: "au",
      href: "author-oscar-aquite.html"
    }, /*#__PURE__*/React.createElement("img", {
      className: "av",
      loading: "lazy",
      src: "images/thumbs/oscar-aquite.webp",
      alt: "",
      "aria-hidden": "true"
    }), "Oscar Aquite")),
    href: "essay-macta.html",
    feat: "macta",
    lines: ["music"]
  }, {
    date: "2022-02-24",
    cat: "Articles",
    kicker: T("Ensayo · Texto en inglés", "Essay · English", "Essay · Englisch"),
    title: FEATURES.garabato.title,
    byline: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("a", {
      className: "au",
      href: "author-oscar-aquite.html"
    }, /*#__PURE__*/React.createElement("img", {
      className: "av",
      loading: "lazy",
      src: "images/thumbs/oscar-aquite.webp",
      alt: "",
      "aria-hidden": "true"
    }), "Oscar Aquite")),
    href: "essay-garabato.html",
    feat: "garabato",
    lines: ["music"]
  }];
  var cats = Object.keys(RESEARCH_CATS).filter(function (c) {
    return c === "All" || list.some(function (a) {
      return a.cat === c;
    });
  });
  // newest first; the newest item with a feature card is the default featured one
  var _useState27 = useState(null),
    _useState28 = _slicedToArray(_useState27, 2),
    line = _useState28[0],
    setLine = _useState28[1];
  var lineKeys = Object.keys(RESEARCH_LINES).filter(function (k) {
    return list.some(function (a) {
      return (a.lines || []).includes(k);
    });
  });
  var pickLine = function pickLine(k) {
    setLine(line === k ? null : k);
    setHover(null);
  };
  var shown = list.filter(function (a) {
    return (cat === "All" || a.cat === cat) && (!line || (a.lines || []).includes(line));
  }).sort(function (a, b) {
    return b.date.localeCompare(a.date);
  }).slice(0, 3);
  var defFeat = (shown.find(function (a) {
    return a.feat;
  }) || list.filter(function (a) {
    return a.feat;
  }).sort(function (a, b) {
    return b.date.localeCompare(a.date);
  })[0]).feat;
  var featured = hover || defFeat;
  var setFeatured = function setFeatured(k) {
    return setHover(k);
  };
  var pickCat = function pickCat(c) {
    setCat(c);
    setHover(null);
  };
  /* Revista: lo publicado (sin datasets). Laboratorio: lo construido con datos */
  var pubs = list.filter(function (a) {
    return a.cat !== "Datasets" && (!line || (a.lines || []).includes(line));
  }).sort(function (a, b) {
    return b.date.localeCompare(a.date);
  });
  var allPubs = list.filter(function (a) {
    return a.cat !== "Datasets";
  });
  var pubLines = Object.keys(RESEARCH_LINES).filter(function (k) {
    return allPubs.some(function (a) {
      return (a.lines || []).includes(k);
    });
  });
  var featKey = hover || (pubs.find(function (a) {
    return a.feat;
  }) || allPubs.find(function (a) {
    return a.feat;
  })).feat;
  var f = FEATURES[featKey];
  var latest = allPubs.reduce(function (m, a) {
    return a.date > m ? a.date : m;
  }, "0");
  var MES = {
    es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    de: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"]
  };
  var mi = +latest.slice(5, 7) - 1,
    yr = latest.slice(0, 4);
  /* datos reales para el laboratorio */
  var EL = window.ELEMENTOS || [],
    ETY = window.ELEMENTO_TIPOS || {};
  var nRel = EL.reduce(function (n, e) {
    return n + (e.rel || []).length;
  }, 0);
  var nCarnEl = new Set(EL.flatMap(function (e) {
    return e.carnavales || [];
  })).size;
  var CD = window.CARNAVALES || [];
  var nReg = new Set(CD.map(function (c) {
    return c.region && c.region.es;
  })).size;
  var elSorted = EL.slice().sort(function (x, y) {
    return Object.keys(ETY).indexOf(x.tipo) - Object.keys(ETY).indexOf(y.tipo);
  });
  var proj = function proj(xy) {
    return [(xy[0] + 180) / 360 * 300, (90 - xy[1]) / 180 * 150];
  };
  /* Una sola publicación organizada por líneas de investigación: cada línea reúne sus textos y sus datos (figuras) */
  var TX = {
    cumbia: {
      href: "special-cumbia.html",
      img: "images/thumbs/cumbia-card.webp",
      year: "2026",
      k: T("Especial", "Special", "Spezial"),
      title: T("Ruta de la cumbia", "The cumbia route", "Die Route der Cumbia"),
      deck: T("Los imaginarios de la cumbia y la comparsa La Puntica No Ma’, en cinco capítulos.", "The imaginaries of cumbia and the comparsa La Puntica No Ma’, in five chapters.", "Die Imaginarien der Cumbia und die Comparsa La Puntica No Ma’ in fünf Kapiteln.")
    },
    tesis: {
      href: "thesis-la-puntica.html",
      img: "images/thumbs/banner-tesis.webp",
      year: "2024",
      k: T("Tesis de maestría", "Master’s thesis", "Masterarbeit"),
      title: T(/*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("em", null, "Between millo and pic\xF3"), ": la m\xFAsica como enmascaramiento en La Puntica No Ma\u2019"), /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("em", null, "Between millo and pic\xF3"), ": music as discursive masking in La Puntica No Ma\u2019"), /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("em", null, "Between millo and pic\xF3"), ": Musik als diskursive Maskierung in La Puntica No Ma\u2019")),
      deck: T("Cómo la comparsa La Puntica No Ma’ usa el millo y el picó para enmascarar y decir en el Carnaval de Barranquilla.", "How the comparsa La Puntica No Ma’ uses millo and picó to mask and to speak in the Barranquilla Carnival.", "Wie die Comparsa La Puntica No Ma’ Millo und Picó nutzt, um im Karneval von Barranquilla zu maskieren und zu sprechen.")
    },
    macta: {
      href: FEATURES.macta.href,
      img: FEATURES.macta.img,
      year: "2022",
      k: T("Ensayo", "Essay", "Essay"),
      title: FEATURES.macta.title,
      deck: FEATURES.macta.deck
    },
    garabato: {
      href: FEATURES.garabato.href,
      img: FEATURES.garabato.img,
      year: "2022",
      k: T("Ensayo", "Essay", "Essay"),
      title: FEATURES.garabato.title,
      deck: FEATURES.garabato.deck
    },
    barranquilla: {
      href: FEATURES.barranquilla.href,
      img: FEATURES.barranquilla.img,
      year: "2020",
      k: T("Artículo", "Article", "Artikel"),
      title: FEATURES.barranquilla.title,
      deck: FEATURES.barranquilla.deck
    },
    danow: {
      href: "theory-danow.html",
      img: "images/thumbs/danow-card.webp",
      year: "2026",
      k: T("Teoría", "Theory", "Theorie"),
      title: T("El carnaval de dos caras según Danow", "The two-faced carnival according to Danow", "Der doppelgesichtige Karneval nach Danow"),
      deck: T("Una cara ríe, la otra llora: David K. Danow lee el realismo mágico latinoamericano y el realismo grotesco de la literatura de la Shoah como las dos caras de un mismo espíritu del carnaval.", "One face laughs, the other cries: David K. Danow reads Latin American magical realism and the grotesque realism of Holocaust literature as the two faces of a single spirit of carnival.", "Ein Gesicht lacht, das andere weint: David K. Danow liest den lateinamerikanischen Magischen Realismus und den grotesken Realismus der Holocaust-Literatur als die zwei Gesichter eines einzigen Geistes des Karnevals.")
    },
    testa: {
      href: "theory-testa.html",
      img: "images/thumbs/testa-card.webp",
      year: "2026",
      k: T("Teoría", "Theory", "Theorie"),
      title: T("El carnaval reencantado según Testa", "The re-enchanted carnival according to Testa", "Der wiederverzauberte Karneval nach Testa"),
      deck: T("Un puñado de trigo inventado en 1992 que todos creen prehistórico: Alessandro Testa sigue la fertilidad mágica en los carnavales de Europa y encuentra a Frazer convertido en tradición.", "A handful of wheat invented in 1992 that everyone believes is prehistoric: Alessandro Testa follows magical fertility in Europe’s carnivals and finds Frazer turned into tradition.", "Eine 1992 erfundene Handvoll Weizen, die alle für prähistorisch halten: Alessandro Testa verfolgt die magische Fruchtbarkeit in Europas Karnevalen und findet Frazer zur Tradition geworden.")
    },
    friedemann: {
      href: "theory-friedemann.html",
      img: "images/thumbs/friedemann-card.webp",
      year: "2026",
      k: T("Teoría", "Theory", "Theorie"),
      title: T("El carnaval entre folclore y elitelore según Friedemann", "Carnival between folklore and elitelore according to Friedemann", "Der Karneval zwischen Folklore und Elitelore nach Friedemann"),
      deck: T("Los de arriba bailan el folclore de las masas; las masas no comparten el elitelore: Nina S. de Friedemann lee el carnaval de Barranquilla como un espejo de sus clases sociales.", "Those at the top dance the folklore of the masses; the masses do not share elitelore: Nina S. de Friedemann reads the Barranquilla carnival as a mirror of its social classes.", "Die oben tanzen die Folklore der Massen; die Massen teilen die Elitelore nicht: Nina S. de Friedemann liest den Karneval von Barranquilla als Spiegel seiner sozialen Klassen.")
    },
    reyes: {
      href: "theory-reyes.html",
      img: "images/thumbs/reyes-card.webp",
      year: "2026",
      k: T("Teoría", "Theory", "Theorie"),
      title: T("El carnaval como tiempo anómico según Reyes", "Carnival as anomic time according to Reyes", "Der Karneval als anomische Zeit nach Reyes"),
      deck: T("Cuatro días en que ciertas normas dejan de obligar: Víctor Reyes Morris lee el carnaval de Barranquilla con la anomia de Durkheim.", "Four days in which certain norms stop being binding: Víctor Reyes Morris reads the Barranquilla carnival through Durkheim’s anomie.", "Vier Tage, in denen bestimmte Normen nicht mehr binden: Víctor Reyes Morris liest den Karneval von Barranquilla mit Durkheims Anomie.")
    },
    rector: {
      href: "theory-rector.html",
      img: "images/thumbs/rector-card.webp",
      year: "2026",
      k: T("Teoría", "Theory", "Theorie"),
      title: T("El carnaval como código según Rector", "Carnival as code according to Rector", "Der Karneval als Code nach Rector"),
      deck: T("Música, palabras, gestos y objetos: Monica Rector lee el desfile de las escuelas de samba de Río como un mensaje hecho de cuatro códigos.", "Music, words, gestures and objects: Monica Rector reads the parade of Rio’s samba schools as a message made of four codes.", "Musik, Wörter, Gesten und Objekte: Monica Rector liest den Umzug der Sambaschulen von Rio als Botschaft aus vier Codes.")
    },
    ivanov: {
      href: "theory-ivanov.html",
      img: "images/thumbs/ivanov-card.webp",
      year: "2026",
      k: T("Teoría", "Theory", "Theorie"),
      title: T("El carnaval de los opuestos según Ivanov", "Carnival of opposites according to Ivanov", "Der Karneval der Gegensätze nach Iwanow"),
      deck: T("Para Viacheslav Ivanov el carnaval invierte o une los pares opuestos: arriba y abajo, hombre y mujer, gemelos, el rey de un día.", "For Viacheslav Ivanov carnival inverts or unites paired opposites: high and low, man and woman, twins, the king for a day.", "Für Viacheslav Iwanow kehrt der Karneval Gegensatzpaare um oder vereint sie: oben und unten, Mann und Frau, Zwillinge, der König für einen Tag.")
    },
    eco: {
      href: "theory-eco.html",
      img: "images/thumbs/eco-card.webp",
      year: "2026",
      k: T("Teoría", "Theory", "Theorie"),
      title: T("El carnaval autorizado según Eco", "Authorised carnival according to Eco", "Der erlaubte Karneval nach Eco"),
      deck: T("¿Libera el carnaval? Para Umberto Eco solo existe como transgresión autorizada; la crítica está en el humor, un carnaval frío.", "Does carnival liberate? For Umberto Eco it only exists as authorised transgression; criticism lies in humour, a cold carnival.", "Befreit der Karneval? Für Umberto Eco gibt es ihn nur als erlaubte Überschreitung; die Kritik liegt im Humor, einem kalten Karneval.")
    },
    gaignebet: {
      href: "theory-gaignebet.html",
      img: "images/thumbs/gaignebet-card.webp",
      year: "2026",
      k: T("Teoría", "Theory", "Theorie"),
      title: T("El carnaval sagrado según Gaignebet", "The sacred carnival according to Gaignebet", "Der heilige Karneval nach Gaignebet"),
      deck: T("¿Y si el carnaval fuera lo que queda de una religión? Lunas nuevas, osos que despiertan y almas que salen al mundo.", "What if carnival were what remains of a religion? New moons, waking bears and souls let out into the world.", "Was, wenn der Karneval das wäre, was von einer Religion übrig ist? Neumonde, erwachende Bären und Seelen, die in die Welt hinausgehen.")
    },
    schechner: {
      href: "theory-schechner.html",
      img: "images/thumbs/schechner-card.webp",
      year: "2026",
      k: T("Teoría", "Theory", "Theorie"),
      title: T("El carnaval después de Bajtín según Schechner", "Carnival after Bakhtin according to Schechner", "Der Karneval nach Bachtin laut Schechner"),
      deck: T("Si el pueblo se cree soberano, ¿contra quién se hace el carnaval? Bajtín, puesto a prueba en Trinidad.", "If the people believe they are sovereign, against whom is carnival staged? Bakhtin, put to the test in Trinidad.", "Wenn sich das Volk für souverän hält, gegen wen richtet sich der Karneval? Bachtin auf dem Prüfstand in Trinidad.")
    },
    aching: {
      href: "theory-aching.html",
      img: "images/thumbs/aching-card.webp",
      year: "2026",
      k: T("Teoría", "Theory", "Theorie"),
      title: T("El carnaval caribeño según Aching", "Caribbean carnival according to Aching", "Der karibische Karneval nach Aching"),
      deck: T("Una máscara para ser visto: el carnaval de Trinidad, Cuba y Martinica entre quien mira y quien no ve.", "A mask to be seen: the carnival of Trinidad, Cuba and Martinique between those who look and those who do not see.", "Eine Maske, um gesehen zu werden: der Karneval von Trinidad, Kuba und Martinique zwischen denen, die schauen, und denen, die nicht sehen.")
    },
    kinser: {
      href: "theory-kinser.html",
      img: "images/thumbs/kinser-card.webp",
      year: "2026",
      k: T("Teoría", "Theory", "Theorie"),
      title: T("El carnaval de Rabelais según Kinser", "Rabelais’s carnival according to Kinser", "Rabelais’ Karneval nach Kinser"),
      deck: T("Cuaresma, salchichas y comentaristas: cómo cambia el sentido de una fiesta escrita.", "Lent, sausages and commentators: how the meaning of a written feast changes.", "Fastenzeit, Würste und Kommentatoren: wie sich der Sinn eines geschriebenen Festes wandelt.")
    },
    bernstein: {
      href: "theory-bernstein.html",
      img: "images/thumbs/bernstein-card.webp",
      year: "2026",
      k: T("Teoría", "Theory", "Theorie"),
      title: T("El carnaval amargo según Bernstein", "The bitter carnival according to Bernstein", "Der bittere Karneval nach Bernstein"),
      deck: T("Resentimiento, saturnales y héroes abyectos: el lado oscuro de la fiesta.", "Ressentiment, saturnalia and abject heroes: the dark side of the feast.", "Ressentiment, Saturnalien und abjekte Helden: die dunkle Seite des Festes.")
    },
    bakhtin: {
      href: "theory-bakhtin.html",
      img: "images/thumbs/bakhtin-card.webp",
      year: "2026",
      k: T("Teoría", "Theory", "Theorie"),
      title: T("El carnaval según Bajtín", "Carnival according to Bakhtin", "Der Karneval nach Bachtin"),
      deck: T("La segunda vida del pueblo, el mundo al revés y el realismo grotesco.", "The people’s second life, the world upside down and grotesque realism.", "Das zweite Leben des Volkes, die verkehrte Welt und der groteske Realismus.")
    },
    calypso: {
      href: FEATURES.calypso.href,
      img: FEATURES.calypso.img,
      year: "2021",
      k: T("Especial", "Special", "Spezial"),
      title: T("La ruta del calipso", "The calypso route", "Die Route des Calypso"),
      deck: FEATURES.calypso.deck
    }
  };
  var THEO = ["danow", "testa", "friedemann", "reyes", "rector", "ivanov", "eco", "gaignebet", "schechner", "aching", "kinser", "bernstein", "bakhtin"];
  var LINES = [{
    key: "music",
    title: T("Música y sonido", "Music and sound", "Musik und Klang"),
    desc: T("Qué suena en el carnaval, quién lo decide y qué dice esa música de quienes la celebran.", "What sounds at carnival, who decides it and what that music says about those who celebrate it.", "Was im Karneval erklingt, wer darüber entscheidet und was diese Musik über die Feiernden sagt."),
    texts: ["cumbia", "tesis", "macta", "garabato", "calypso", "barranquilla"],
    figs: ["graph", "csec"]
  }, {
    key: "atlas",
    title: T("Carnaval comparado", "Comparative carnival", "Karneval im Vergleich"),
    desc: T("Los carnavales del mundo puestos en relación: rutas, regiones y elementos compartidos.", "The world’s carnivals brought into relation: routes, regions and shared elements.", "Die Karnevale der Welt in Beziehung gesetzt: Routen, Regionen und gemeinsame Elemente."),
    texts: ["calypso"],
    figs: ["atlas", "graph"]
  }, {
    key: "theory",
    title: T("Teoría", "Theory", "Theorie"),
    desc: T("Cómo se ha pensado el carnaval: de Bajtín a sus críticos, explicados paso a paso y puestos en relación.", "How carnival has been thought about: from Bakhtin to his critics, explained step by step and brought into relation.", "Wie der Karneval gedacht wurde: von Bachtin bis zu seinen Kritikern, Schritt für Schritt erklärt und in Beziehung gesetzt."),
    texts: THEO,
    figs: ["tgraph"]
  }];
  var _useState29 = useState({
      music: true
    }),
    _useState30 = _slicedToArray(_useState29, 2),
    openL = _useState30[0],
    setOpenL = _useState30[1];
  var toggleL = function toggleL(k) {
    return setOpenL(function (o) {
      return o[k] ? {} : _defineProperty({}, k, true);
    });
  };
  var FIG = {
    tgraph: function tgraph() {
      var CT = window.CONCEPTOS_TEORIA,
        THC = ["#1e6b52", "#2d4a9a", "#a3243b", "#c06a2b", "#b5487a", "#6a994e", "#3b82c4", "#8a5cc2", "#2a9d8f", "#e2604c", "#f0b429", "#7d5a3c", "#857428"];
      return {
        href: "grafo-teorias.html",
        st: "on",
        t: T("Grafo de conceptos", "Concept graph", "Begriffsgraph"),
        cap: CT ? T(CT.conceptos.length + " conceptos · " + CT.relaciones.length + " relaciones · " + CT.teorias.length + " teorías", CT.conceptos.length + " concepts · " + CT.relaciones.length + " relations · " + CT.teorias.length + " theories", CT.conceptos.length + " Begriffe · " + CT.relaciones.length + " Relationen · " + CT.teorias.length + " Theorien") : T(THEO.length + " teorías · conceptos compartidos", THEO.length + " theories · shared concepts", THEO.length + " Theorien · gemeinsame Begriffe"),
        viz: /*#__PURE__*/React.createElement("svg", {
          className: "rv-map",
          viewBox: "0 0 300 100",
          "aria-hidden": "true"
        }, THC.map(function (c, i) {
          var a = -Math.PI / 2 + i * 2 * Math.PI / THC.length,
            x = 150 + 110 * Math.cos(a) * 0.9,
            y = 52 + 40 * Math.sin(a);
          return /*#__PURE__*/React.createElement("g", {
            key: c
          }, /*#__PURE__*/React.createElement("line", {
            x1: "150",
            y1: "52",
            x2: x,
            y2: y
          }), /*#__PURE__*/React.createElement("circle", {
            cx: x,
            cy: y,
            r: "9",
            fill: c
          }));
        }), /*#__PURE__*/React.createElement("circle", {
          cx: "150",
          cy: "52",
          r: "5",
          fill: "var(--ink)"
        }))
      };
    },
    atlas: function atlas() {
      return {
        href: "atlas.html",
        st: "on",
        t: T("Atlas georreferenciado", "Georeferenced atlas", "Georeferenzierter Atlas"),
        cap: T(CD.length + " carnavales · " + nReg + " regiones", CD.length + " carnivals · " + nReg + " regions", CD.length + " Karnevale · " + nReg + " Regionen"),
        viz: /*#__PURE__*/React.createElement("svg", {
          className: "rv-map",
          viewBox: "0 25 300 100",
          "aria-hidden": "true"
        }, [60, 120, 180, 240].map(function (x) {
          return /*#__PURE__*/React.createElement("line", {
            key: "v" + x,
            x1: x,
            y1: "25",
            x2: x,
            y2: "125"
          });
        }), [50, 75, 100].map(function (y) {
          return /*#__PURE__*/React.createElement("line", {
            key: "h" + y,
            x1: "0",
            y1: y,
            x2: "300",
            y2: y
          });
        }), CD.filter(function (c) {
          return WORLD_XY[c.slug];
        }).map(function (c) {
          var p = proj(WORLD_XY[c.slug]);
          return /*#__PURE__*/React.createElement("circle", {
            key: c.slug,
            cx: p[0].toFixed(1),
            cy: p[1].toFixed(1),
            r: "2.6",
            style: {
              fill: c.color
            }
          });
        }))
      };
    },
    graph: function graph() {
      return {
        href: "constelacion.html",
        st: "on",
        t: T("Constelación del carnaval", "Carnival Constellation", "Karnevalskonstellation"),
        cap: T(EL.length + " elementos · " + nRel + " relaciones · " + nCarnEl + " carnavales", EL.length + " elements · " + nRel + " links · " + nCarnEl + " carnivals", EL.length + " Elemente · " + nRel + " Relationen · " + nCarnEl + " Karnevale"),
        viz: /*#__PURE__*/React.createElement("div", {
          className: "rv-dots sm"
        }, elSorted.map(function (e) {
          return /*#__PURE__*/React.createElement("i", {
            key: e.id,
            style: {
              background: (ETY[e.tipo] || {}).color
            }
          });
        }))
      };
    },
    csec: function csec() {
      return {
        href: "samba-enredo-corpus.html",
        st: "wip",
        t: T("Samba-Enredo Corpus (SEC)", "Samba-Enredo Corpus (SEC)", "Samba-Enredo Corpus (SEC)"),
        cap: T("Esquema de metadatos · en construcción", "Metadata schema · in progress", "Metadatenschema · im Aufbau"),
        viz: /*#__PURE__*/React.createElement("pre", {
          className: "rv-code"
        }, "samba_enredo {\n  escola    · ano\n  categoria · posicao\n  nota      · bairro\n  letra     → interno\n}")
      };
    }
  };
  var nTexts = Object.keys(TX).length;
  var nFigs = new Set(LINES.flatMap(function (L) {
    return L.figs;
  })).size;
  var ST = {
    on: T("En línea", "Live", "Online"),
    wip: T("En construcción", "In progress", "Im Aufbau")
  };
  return /*#__PURE__*/React.createElement("section", {
    id: "research",
    className: "section rv"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "num"
  }, "\xA7 06"), /*#__PURE__*/React.createElement("h2", {
    className: "title"
  }, T("Taller", "Workshop", "Werkstatt"), /*#__PURE__*/React.createElement("span", {
    className: "sec-sub",
    style: SUB
  }, T("de investigación y creación", "for research & creation", "für Forschung & Kreation"))), /*#__PURE__*/React.createElement("a", {
    className: "rs-finder ec-btn",
    href: "workshop.html"
  }, T("Buscador de proyectos →", "Project finder →", "Projektsuche →"))), /*#__PURE__*/React.createElement("p", {
    className: "sec-intro"
  }, T(/*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("b", null, "Lo que significa."), " Nuestras propias interpretaciones a partir de esas fuentes: art\xEDculos, ensayos, especiales digitales, historias de datos y visualizaciones."), /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("b", null, "What it means."), " Our own interpretations built on those sources: articles, essays, digital specials, data stories and visualizations."), /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("b", null, "Was es bedeutet."), " Unsere eigenen Deutungen auf Grundlage dieser Quellen: Artikel, Essays, digitale Spezials, Data Stories und Visualisierungen."))), /*#__PURE__*/React.createElement("div", {
    className: "rv-paper"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rv-mast"
  }, /*#__PURE__*/React.createElement("span", {
    className: "rv-vol"
  }, T(LINES.length + " líneas · " + (nTexts + nFigs) + " piezas (" + nTexts + " textos · " + nFigs + " proyectos)", LINES.length + " lines · " + (nTexts + nFigs) + " pieces (" + nTexts + " texts · " + nFigs + " projects)", LINES.length + " Linien · " + (nTexts + nFigs) + " Stücke (" + nTexts + " Texte · " + nFigs + " Projekte)")), /*#__PURE__*/React.createElement("span", {
    className: "rv-date",
    "aria-hidden": "true"
  })), /*#__PURE__*/React.createElement("div", {
    className: "rv-ruler",
    "aria-hidden": "true"
  }, Array.from({
    length: 31
  }, function (_, i) {
    return /*#__PURE__*/React.createElement("span", {
      key: i
    }, i);
  })), /*#__PURE__*/React.createElement("div", {
    className: "rv-cols",
    role: "presentation"
  }, /*#__PURE__*/React.createElement("span", null, T("Línea", "Line", "Linie")), /*#__PURE__*/React.createElement("span", null, T("Escritorio", "Desk", "Schreibtisch")), /*#__PURE__*/React.createElement("span", null, T("Laboratorio", "Lab", "Labor"))), LINES.map(function (L, li) {
    var figs = L.figs.map(function (k) {
      return _objectSpread({
        k: k
      }, FIG[k]());
    });
    var isOpen = !!openL[L.key];
    return /*#__PURE__*/React.createElement("div", {
      className: "rv-line" + (isOpen ? " open" : " closed"),
      key: L.key
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "rv-line-h",
      "aria-expanded": isOpen,
      onClick: function onClick() {
        return toggleL(L.key);
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "rv-line-n"
    }, String(li + 1).padStart(2, "0")), /*#__PURE__*/React.createElement("h3", null, L.title), /*#__PURE__*/React.createElement("p", null, L.desc), /*#__PURE__*/React.createElement("span", {
      className: "rv-line-c"
    }, T([L.texts.length ? L.texts.length + (L.texts.length === 1 ? " texto" : " textos") : "", figs.length ? figs.length + (figs.length === 1 ? " proyecto" : " proyectos") : ""].filter(Boolean).join(" · "), [L.texts.length ? L.texts.length + (L.texts.length === 1 ? " text" : " texts") : "", figs.length ? figs.length + (figs.length === 1 ? " project" : " projects") : ""].filter(Boolean).join(" · "), [L.texts.length ? L.texts.length + (L.texts.length === 1 ? " Text" : " Texte") : "", figs.length ? figs.length + (figs.length === 1 ? " Projekt" : " Projekte") : ""].filter(Boolean).join(" · "))), /*#__PURE__*/React.createElement("span", {
      className: "rv-line-peek",
      "aria-hidden": "true"
    }, L.texts.slice(0, 6).map(function (k) {
      return /*#__PURE__*/React.createElement("img", {
        key: k,
        src: TX[k].img,
        alt: "",
        loading: "lazy"
      });
    })), /*#__PURE__*/React.createElement("span", {
      className: "rv-line-tg",
      "aria-hidden": "true"
    })), /*#__PURE__*/React.createElement("div", {
      className: "rv-line-txt"
    }, L.texts.length ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("ol", null, L.texts.slice(0, 3).map(function (k) {
      var x = TX[k];
      return /*#__PURE__*/React.createElement("li", {
        key: k
      }, /*#__PURE__*/React.createElement("a", {
        href: x.href
      }, /*#__PURE__*/React.createElement("span", {
        className: "th"
      }, /*#__PURE__*/React.createElement("img", {
        src: x.img,
        alt: "",
        loading: "lazy"
      })), /*#__PURE__*/React.createElement("span", {
        className: "tt"
      }, /*#__PURE__*/React.createElement("span", {
        className: "k"
      }, x.k, " \xB7 ", x.year), /*#__PURE__*/React.createElement("b", null, x.title), x.deck && /*#__PURE__*/React.createElement("span", {
        className: "dk"
      }, x.deck)), /*#__PURE__*/React.createElement("span", {
        className: "ar"
      }, "\u2192")));
    })), /*#__PURE__*/React.createElement("a", {
      className: "rv-see",
      href: "workshop.html"
    }, /*#__PURE__*/React.createElement("span", {
      className: "lb"
    }, T("Ver más", "See more", "Mehr sehen")), /*#__PURE__*/React.createElement("span", {
      className: "ic",
      "aria-hidden": "true"
    }, "\u2192"))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", {
      className: "rv-line-body"
    }, L.body), /*#__PURE__*/React.createElement("a", {
      className: "rv-line-more",
      href: "samba-enredo-corpus.html"
    }, T("Conocer el corpus →", "Explore the corpus →", "Zum Korpus →")), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("a", {
      className: "rv-see",
      href: "workshop.html"
    }, /*#__PURE__*/React.createElement("span", {
      className: "lb"
    }, T("Ver más", "See more", "Mehr sehen")), /*#__PURE__*/React.createElement("span", {
      className: "ic",
      "aria-hidden": "true"
    }, "\u2192")))), /*#__PURE__*/React.createElement("div", {
      className: "rv-line-fig"
    }, figs.map(function (fg) {
      return /*#__PURE__*/React.createElement("a", {
        className: "rv-fig",
        key: fg.k,
        href: fg.href
      }, /*#__PURE__*/React.createElement("div", {
        className: "rv-fig-hd"
      }, /*#__PURE__*/React.createElement("b", null, fg.t)), /*#__PURE__*/React.createElement("div", {
        className: "rv-fig-viz"
      }, fg.viz), /*#__PURE__*/React.createElement("div", {
        className: "rv-fig-cap"
      }, fg.cap), /*#__PURE__*/React.createElement("div", {
        className: "rv-fig-st " + fg.st
      }, /*#__PURE__*/React.createElement("i", null), ST[fg.st], /*#__PURE__*/React.createElement("span", {
        className: "go"
      }, "\u2192")));
    })));
  }), /*#__PURE__*/React.createElement("div", {
    className: "rv-more"
  }, /*#__PURE__*/React.createElement("a", {
    className: "rs-finder ec-btn",
    href: "workshop.html"
  }, T("+ Líneas", "+ Lines", "+ Linien"))))));
}
var NFDI4C_LOGO = "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/NFDI4Culture_Logo.png/1920px-NFDI4Culture_Logo.png";
var NEWS = [{
  logo: NFDI4C_LOGO,
  day: "9–11",
  month: T("nov 2026", "Nov 2026", "Nov. 2026"),
  date: T("Publicado el 20 oct 2026", "Posted 20 Oct 2026", "Veröffentlicht am 20. Okt. 2026"),
  title: T("Carnavarium se presenta en el 6.º Culture Community Plenary de NFDI4Culture", "Carnavarium presents at NFDI4Culture's 6th Culture Community Plenary", "Carnavarium auf dem 6. Culture Community Plenary von NFDI4Culture"),
  "short": T("Carnavarium en el 6.º Plenary de NFDI4Culture · Bochum, 9–11 nov", "Carnavarium at NFDI4Culture's 6th Plenary · Bochum, 9–11 Nov", "Carnavarium beim 6. Plenary von NFDI4Culture · Bochum, 9.–11. Nov."),
  place: "Deutsches Bergbau-Museum · Bochum, DE",
  tag: T("Congreso", "Conference", "Konferenz"),
  href: "https://nfdi4culture.de/de/veranstaltungen/details/6th-culture-community-plenary.html"
}, {
  day: "7",
  month: T("nov 2026", "Nov 2026", "Nov. 2026"),
  date: T("Publicado el 8 nov 2026", "Posted 8 Nov 2026", "Veröffentlicht am 8. Nov. 2026"),
  title: T("Carnavarium en el workshop «Kultursensible Musikvermittlung», con la ponencia y actividad práctica «Ein Karneval voller Spannungen: Musikalische Aneignung in der kolumbianischen Karibik»", "Carnavarium at the workshop “Kultursensible Musikvermittlung”, with the talk and hands-on activity “Ein Karneval voller Spannungen: Musikalische Aneignung in der kolumbianischen Karibik”", "Carnavarium beim Workshop „Kultursensible Musikvermittlung“ mit Vortrag und Praxisübung „Ein Karneval voller Spannungen: Musikalische Aneignung in der kolumbianischen Karibik“"),
  "short": T("Carnavarium en el workshop «Kultursensible Musikvermittlung» · 7 nov", "Carnavarium at the workshop “Kultursensible Musikvermittlung” · 7 Nov", "Carnavarium beim Workshop „Kultursensible Musikvermittlung“ · 7. Nov."),
  tag: T("Workshop", "Workshop", "Workshop")
}];
function News() {
  var first = NEWS[0],
    rest = _arrayLikeToArray(NEWS).slice(1);
  return /*#__PURE__*/React.createElement("section", {
    id: "news",
    className: "section news-sec"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sec-head"
  }, /*#__PURE__*/React.createElement("div", {
    className: "num"
  }, "\xA7 07"), /*#__PURE__*/React.createElement("h2", {
    className: "title"
  }, T("Noticias y convocatorias", "News & Calls", "News & Calls"))), /*#__PURE__*/React.createElement("p", {
    className: "sec-intro"
  }, T(/*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("b", null, "Lo que pasa en el mundo del carnaval."), " Novedades de los carnavales y de su investigaci\xF3n, congresos, convocatorias y noticias del proyecto."), /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("b", null, "What is happening in the world of carnival."), " News from carnivals and their research, conferences, calls and project updates."), /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("b", null, "Was in der Welt des Karnevals geschieht."), " Neues aus den Karnevalen und ihrer Erforschung, Tagungen, Calls und Projektneuigkeiten."))), /*#__PURE__*/React.createElement("div", {
    className: "news-layout"
  }, first && /*#__PURE__*/React.createElement("a", {
    className: "news-feat",
    href: first.href,
    target: "_blank",
    rel: "noopener"
  }, /*#__PURE__*/React.createElement("div", {
    className: "nf-date"
  }, /*#__PURE__*/React.createElement("span", {
    className: "d"
  }, first.day), /*#__PURE__*/React.createElement("span", {
    className: "m"
  }, first.month)), /*#__PURE__*/React.createElement("div", {
    className: "nf-body"
  }, first.logo && /*#__PURE__*/React.createElement("img", {
    className: "nf-logo",
    src: first.logo,
    alt: "NFDI4Culture"
  }), /*#__PURE__*/React.createElement("div", {
    className: "nf-tag"
  }, first.tag), /*#__PURE__*/React.createElement("h3", null, first.title), /*#__PURE__*/React.createElement("div", {
    className: "nf-place"
  }, first.place), /*#__PURE__*/React.createElement("div", {
    className: "nf-foot"
  }, /*#__PURE__*/React.createElement("span", null, first.date), /*#__PURE__*/React.createElement("span", {
    className: "nf-cta"
  }, T("Más información", "More information", "Mehr erfahren"), " ", /*#__PURE__*/React.createElement("i", {
    "aria-hidden": "true"
  }, "\u2197"))))), /*#__PURE__*/React.createElement("aside", {
    className: "news-submit"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ns-k"
  }, T("Comparta una noticia", "Share news", "Neuigkeit teilen")), /*#__PURE__*/React.createElement("p", null, T("¿Tiene una noticia sobre un carnaval, un congreso o una convocatoria? Envíenos la información y la difundimos aquí.", "Have news about a carnival, a conference or a call? Send us the details and we'll share it here.", "Haben Sie Neuigkeiten zu einem Karneval, einer Tagung oder einem Call? Schicken Sie uns die Informationen, wir verbreiten sie hier.")), /*#__PURE__*/React.createElement("a", {
    className: "ns-btn",
    href: "mailto:oscaraquite.x@gmail.com?subject=Carnavarium%20%E2%80%94%20Noticia%20%2F%20Convocatoria"
  }, T("Enviar una noticia", "Submit news", "Neuigkeit einsenden"), " ", /*#__PURE__*/React.createElement("i", {
    "aria-hidden": "true"
  }, "\u2192")))), rest.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "news"
  }, rest.map(function (n, i) {
    return /*#__PURE__*/React.createElement("a", _extends({
      className: "news-item",
      key: i,
      href: n.href || "#news"
    }, n.href ? {
      target: "_blank",
      rel: "noopener"
    } : {}, {
      style: {
        color: "inherit",
        textDecoration: "none"
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "date"
    }, n.day, " ", n.month), /*#__PURE__*/React.createElement("div", {
      className: "title"
    }, n.title), /*#__PURE__*/React.createElement("div", {
      className: "tag"
    }, n.tag, n.href ? " ↗" : ""));
  }))));
}
function Footer() {
  return /*#__PURE__*/React.createElement("footer", {
    className: "footer"
  }, /*#__PURE__*/React.createElement("div", {
    className: "shell footer-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "brand"
  }, /*#__PURE__*/React.createElement(window.LogoMark, {
    size: 64,
    className: "footer-mark"
  }), /*#__PURE__*/React.createElement("div", {
    className: "big"
  }, "Carnavarium"), /*#__PURE__*/React.createElement("div", {
    className: "slogan"
  }, "\"Where carnival world goes digital unfurled.\"")), /*#__PURE__*/React.createElement("div", {
    className: "col"
  }, /*#__PURE__*/React.createElement("h5", null, T("Secciones", "Sections", "Rubriken")), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#project"
  }, T("El proyecto", "The Project", "Das Projekt"))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#timeline"
  }, T("El Carnaval", "The Carnival", "Der Karneval"))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#world"
  }, T("Atlas", "Atlas", "Atlas"))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "archive.html"
  }, T("Archivo", "Archive", "Archiv"))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "biblioteca.html"
  }, T("Biblioteca", "Library", "Bibliothek"))))), /*#__PURE__*/React.createElement("div", {
    className: "col"
  }, /*#__PURE__*/React.createElement("h5", null, T("Abierto", "Open", "Offen")), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, T("Metadatos abiertos", "Open Metadata", "Offene Metadaten"))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, T("API y datasets", "API & Datasets", "API & Datensätze"))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "#"
  }, T("Metodología", "Methodology", "Methodik"))), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("a", {
    href: "support.html"
  }, T("Apoya el proyecto", "Support the project", "Projekt unterstützen"))))), /*#__PURE__*/React.createElement("div", {
    className: "col"
  }, /*#__PURE__*/React.createElement("h5", null, T("Contacto", "Contact", "Kontakt")), /*#__PURE__*/React.createElement("ul", null, /*#__PURE__*/React.createElement("li", null, "oscaraquite.x", /*#__PURE__*/React.createElement("br", null), "@gmail.com"), /*#__PURE__*/React.createElement("li", null, "Luitpoldstrasse 10", /*#__PURE__*/React.createElement("br", null), "93047 Regensburg, DE"))), /*#__PURE__*/React.createElement("div", {
    className: "legal"
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Carnavarium \xB7 ", T("Un proyecto de humanidades digitales", "A Digital Humanities Project", "Ein Digital-Humanities-Projekt")), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("a", {
    href: "impressum.html"
  }, "Impressum"), " \xB7 ", /*#__PURE__*/React.createElement("a", {
    href: "datenschutz.html"
  }, "Datenschutz")))));
}
window.UtilityBar = UtilityBar;
window.Nav = Nav;
window.Hero = Hero;
window.ProjectSection = ProjectSection;
window.Pillars = Pillars;
window.World = World;
window.Archive = Archive;
window.Timeline = Timeline;
window.Research = Research;
window.Library = Library;
window.News = News;
window.Footer = Footer;

/* ---- jsx/carnival-section.jsx ---- */
"use strict";

function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == _typeof(i) ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != _typeof(t) || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != _typeof(i)) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
/* La cinta de palabras (CT_WORDS) es solo decorativa: no enlaza a ninguna página.
   § 02 El Carnaval — calendario móvil y conceptos. Depende de T() y useState (sections.jsx). */

function easterDate(y) {
  var a = y % 19,
    b = Math.floor(y / 100),
    c = y % 100,
    d = Math.floor(b / 4),
    e = b % 4,
    f = Math.floor((b + 8) / 25),
    g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30,
    i = Math.floor(c / 4),
    k = c % 4,
    l = (32 + 2 * e + 2 * i - h - k) % 7,
    m = Math.floor((a + 11 * h + 22 * l) / 451),
    mo = Math.floor((h + l - 7 * m + 114) / 31),
    da = (h + l - 7 * m + 114) % 31 + 1;
  return new Date(Date.UTC(y, mo - 1, da));
}
var addD = function addD(d, n) {
  return new Date(d.getTime() + n * 864e5);
};
var MON = {
  es: ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  de: ["Jan.", "Feb.", "März", "Apr.", "Mai", "Juni", "Juli", "Aug.", "Sep.", "Okt.", "Nov.", "Dez."]
};
var fmtD = function fmtD(d) {
  return T(d.getUTCDate() + " " + MON.es[d.getUTCMonth()], MON.en[d.getUTCMonth()] + " " + d.getUTCDate(), d.getUTCDate() + ". " + MON.de[d.getUTCMonth()]);
};
var fmtR = function fmtR(a, b) {
  return a.getTime() === b.getTime() ? fmtD(a) : /*#__PURE__*/React.createElement(React.Fragment, null, fmtD(a), " \u2013 ", fmtD(b));
};

/* offsets relativos al Domingo de Pascua (E). Martes de Carnaval = E−47. fixed: [mes, día inicio, día fin] */
var CAL_ROWS = [{
  slug: "pasto",
  name: T("Pasto", "Pasto", "Pasto"),
  color: "var(--purple)",
  fixed: [0, 2, 7]
}, {
  slug: "venecia",
  name: T("Venecia", "Venice", "Venedig"),
  color: "var(--teal)",
  o: [-64, -47],
  approx: true
}, {
  slug: "colonia",
  name: T("Colonia", "Cologne", "Köln"),
  color: "var(--green)",
  o: [-52, -47]
}, {
  slug: "cadiz",
  name: T("Cádiz", "Cádiz", "Cádiz"),
  color: "var(--teal)",
  o: [-52, -42]
}, {
  slug: "salvador",
  name: "Salvador",
  color: "var(--amber)",
  o: [-52, -46]
}, {
  slug: "rio",
  name: T("Río de Janeiro", "Rio de Janeiro", "Rio de Janeiro"),
  color: "var(--amber)",
  o: [-51, -46]
}, {
  slug: "recife",
  name: "Recife",
  color: "var(--amber)",
  o: [-50, -46]
}, {
  slug: "barranquilla",
  name: "Barranquilla",
  color: "var(--coral)",
  o: [-50, -47]
}, {
  slug: "oruro",
  name: "Oruro",
  color: "var(--purple)",
  o: [-50, -47]
}, {
  slug: "binche",
  name: "Binche",
  color: "var(--green)",
  o: [-49, -47]
}, {
  slug: "port-of-spain",
  name: T("Puerto España", "Port of Spain", "Port of Spain"),
  color: "var(--coral)",
  o: [-48, -47]
}, {
  slug: "nueva-orleans",
  name: T("Nueva Orleans", "New Orleans", "New Orleans"),
  color: "var(--coral)",
  o: [-47, -47]
}, {
  slug: "basilea",
  name: T("Basilea", "Basel", "Basel"),
  color: "var(--green)",
  o: [-41, -39]
}];
function CarnivalCalendar() {
  var today = new Date();
  var thisY = today.getFullYear();
  var defY = today > addD(easterDate(thisY), -46) ? thisY + 1 : thisY;
  var _useState = useState(defY),
    _useState2 = _slicedToArray(_useState, 2),
    y = _useState2[0],
    setY = _useState2[1];
  var E = easterDate(y),
    tue = addD(E, -47),
    ash = addD(E, -46);
  var start = Date.UTC(y, 0, 1),
    end = Date.UTC(y, 3, 1),
    span = end - start;
  var pct = function pct(d) {
    return (d.getTime() - start) / span * 100;
  };
  var rows = CAL_ROWS.map(function (r) {
    var a = r.fixed ? new Date(Date.UTC(y, r.fixed[0], r.fixed[1])) : addD(E, r.o[0]);
    var b = r.fixed ? new Date(Date.UTC(y, r.fixed[0], r.fixed[2])) : addD(E, r.o[1]);
    return _objectSpread(_objectSpread({}, r), {}, {
      a: a,
      b: b
    });
  });
  var months = [0, 1, 2].map(function (m) {
    return {
      m: m,
      left: pct(new Date(Date.UTC(y, m, 1)))
    };
  });
  return /*#__PURE__*/React.createElement("div", {
    className: "cc"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cc-explain"
  }, /*#__PURE__*/React.createElement("p", {
    className: "cc-lead"
  }, T(/*#__PURE__*/React.createElement(React.Fragment, null, "El carnaval termina el ", /*#__PURE__*/React.createElement("b", null, "Martes de Carnaval"), ", la v\xEDspera del Mi\xE9rcoles de Ceniza, que abre la Cuaresma. Ese martes cae siempre ", /*#__PURE__*/React.createElement("b", null, "47 d\xEDas antes del Domingo de Pascua"), ", y la Pascua es el primer domingo despu\xE9s de la primera luna llena de primavera."), /*#__PURE__*/React.createElement(React.Fragment, null, "Carnival ends on ", /*#__PURE__*/React.createElement("b", null, "Shrove Tuesday"), ", the eve of Ash Wednesday, which opens Lent. That Tuesday always falls ", /*#__PURE__*/React.createElement("b", null, "47 days before Easter Sunday"), ", and Easter is the first Sunday after the first full moon of spring."), /*#__PURE__*/React.createElement(React.Fragment, null, "Der Karneval endet am ", /*#__PURE__*/React.createElement("b", null, "Fastnachtsdienstag"), ", dem Vorabend des Aschermittwochs, mit dem die Fastenzeit beginnt. Dieser Dienstag liegt immer ", /*#__PURE__*/React.createElement("b", null, "47 Tage vor Ostersonntag"), " \u2013 und Ostern ist der erste Sonntag nach dem ersten Fr\xFChlingsvollmond."))), /*#__PURE__*/React.createElement("p", {
    className: "cc-note"
  }, T("Por eso la fecha se mueve cada año entre el 3 de febrero y el 9 de marzo.", "That is why the date moves every year between 3 February and 9 March.", "Deshalb wandert das Datum jedes Jahr zwischen dem 3. Februar und dem 9. März.")), /*#__PURE__*/React.createElement("div", {
    className: "cc-year"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setY(y - 1);
    },
    "aria-label": "\u22121"
  }, "\u2190"), /*#__PURE__*/React.createElement("span", {
    className: "cc-y"
  }, y), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: function onClick() {
      return setY(y + 1);
    },
    "aria-label": "+1"
  }, "\u2192"), y !== defY && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "cc-reset",
    onClick: function onClick() {
      return setY(defY);
    }
  }, T("Próximo", "Next", "Nächster"))), /*#__PURE__*/React.createElement("dl", {
    className: "cc-keys"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, T("Martes de Carnaval", "Shrove Tuesday", "Fastnachtsdienstag")), /*#__PURE__*/React.createElement("dd", null, fmtD(tue))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, T("Miércoles de Ceniza", "Ash Wednesday", "Aschermittwoch")), /*#__PURE__*/React.createElement("dd", null, fmtD(ash))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("dt", null, T("Domingo de Pascua", "Easter Sunday", "Ostersonntag")), /*#__PURE__*/React.createElement("dd", null, fmtD(E))))), /*#__PURE__*/React.createElement("div", {
    className: "cc-chart"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cc-axis"
  }, months.map(function (mm) {
    return /*#__PURE__*/React.createElement("span", {
      key: mm.m,
      style: {
        left: mm.left + "%"
      }
    }, T(MON.es[mm.m], MON.en[mm.m], MON.de[mm.m]));
  })), /*#__PURE__*/React.createElement("div", {
    className: "cc-rows"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cc-over"
  }, months.map(function (mm) {
    return /*#__PURE__*/React.createElement("i", {
      key: mm.m,
      className: "cc-grid",
      style: {
        left: mm.left + "%"
      }
    });
  }), /*#__PURE__*/React.createElement("i", {
    className: "cc-ash",
    style: {
      left: pct(ash) + "%"
    }
  }, /*#__PURE__*/React.createElement("span", null, T("Ceniza", "Ash Wed.", "Aschermittwoch")))), rows.map(function (r) {
    return /*#__PURE__*/React.createElement("a", {
      key: r.slug,
      className: "cc-row",
      href: "carnival.html?c=" + r.slug
    }, /*#__PURE__*/React.createElement("span", {
      className: "cc-name"
    }, r.name), /*#__PURE__*/React.createElement("span", {
      className: "cc-track"
    }, /*#__PURE__*/React.createElement("span", {
      className: "cc-bar" + (r.fixed ? " fixed" : ""),
      style: {
        left: pct(r.a) + "%",
        width: "max(8px, ".concat(pct(addD(r.b, 1)) - pct(r.a), "%)"),
        background: r.color
      }
    }), /*#__PURE__*/React.createElement("span", {
      className: "cc-dates",
      style: {
        left: "calc(".concat(pct(addD(r.b, 1)), "% + 8px)")
      }
    }, fmtR(r.a, r.b), r.approx ? " (≈)" : "")));
  })), /*#__PURE__*/React.createElement("div", {
    className: "cc-legend"
  }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    className: "cc-sw"
  }), T("Fecha móvil, según la Pascua", "Moveable date, set by Easter", "Bewegliches Datum, nach Ostern")), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("i", {
    className: "cc-sw fixed"
  }), T("Fecha fija", "Fixed date", "Festes Datum")), /*#__PURE__*/React.createElement("span", null, T("Colonia abre su temporada el 11.11 a las 11:11", "Cologne opens its season on 11.11 at 11:11", "Köln eröffnet die Session am 11.11. um 11:11 Uhr")))));
}
var CONCEPTS = [{
  k: T("Lo carnavalesco", "The carnivalesque", "Das Karnevaleske"),
  who: "Mijaíl Bajtín",
  year: 1965,
  work: T("La cultura popular en la Edad Media y en el Renacimiento (sobre Rabelais)", "Rabelais and His World", "Rabelais und seine Welt"),
  d: T("El carnaval suspende por un tiempo las jerarquías: todos participan, nadie es espectador. Su risa es colectiva y ambivalente, y su imagen central es el cuerpo grotesco que come, bebe y renace.", "Carnival temporarily suspends hierarchies: everyone takes part, no one is a spectator. Its laughter is collective and ambivalent, and its central image is the grotesque body that eats, drinks and is reborn.", "Der Karneval hebt die Hierarchien auf Zeit auf: Alle machen mit, niemand ist Zuschauer. Sein Lachen ist kollektiv und ambivalent, sein zentrales Bild der groteske Leib, der isst, trinkt und neu geboren wird.")
}, {
  k: T("Liminalidad y communitas", "Liminality & communitas", "Liminalität & Communitas"),
  who: "Victor Turner",
  year: 1969,
  work: T("El proceso ritual", "The Ritual Process", "Das Ritual"),
  d: T("Los rituales abren un umbral entre dos estados en el que las normas quedan en suspenso. En ese umbral surge la communitas, un vínculo igualitario entre quienes lo atraviesan juntos.", "Rituals open a threshold between two states where norms are suspended. In it arises communitas, an egalitarian bond among those who cross together.", "Rituale öffnen eine Schwelle zwischen zwei Zuständen, auf der die Normen ruhen. Dort entsteht Communitas, eine egalitäre Verbindung derer, die sie gemeinsam überschreiten.")
}, {
  k: T("El mundo al revés", "The world turned upside down", "Die verkehrte Welt"),
  who: "Peter Burke",
  year: 1978,
  work: T("La cultura popular en la Europa moderna", "Popular Culture in Early Modern Europe", "Helden, Schurken und Narren"),
  d: T("La inversión es el gran tema del carnaval europeo: el pobre reina, el hombre se viste de mujer, el loco gobierna. ¿Válvula de escape que refuerza el orden o ensayo de su crítica?", "Inversion is the great theme of European carnival: the poor man reigns, men dress as women, the fool rules. A safety valve that reinforces order, or a rehearsal of its critique?", "Die Umkehrung ist das große Thema des europäischen Karnevals: Der Arme regiert, Männer tragen Frauenkleider, der Narr herrscht. Ventil, das die Ordnung stützt, oder Probe ihrer Kritik?")
}, {
  k: T("Carnaval y jerarquía", "Carnival and hierarchy", "Karneval und Hierarchie"),
  who: "Roberto DaMatta",
  year: 1979,
  work: "Carnavais, malandros e heróis",
  d: T("En Brasil, el carnaval es el reverso de una sociedad jerárquica: la calle se impone a la casa y el «¿sabe con quién está hablando?» deja paso, por unos días, a la igualdad.", "In Brazil, carnival is the reverse of a hierarchical society: the street prevails over the house, and “do you know who you're talking to?” gives way, for a few days, to equality.", "In Brasilien ist der Karneval die Kehrseite einer hierarchischen Gesellschaft: Die Straße siegt über das Haus, und das „Wissen Sie, mit wem Sie reden?“ weicht für ein paar Tage der Gleichheit.")
}];
function CarnivalConcepts() {
  return /*#__PURE__*/React.createElement("div", {
    className: "ccp"
  }, CONCEPTS.map(function (c, i) {
    return /*#__PURE__*/React.createElement("article", {
      className: "ccp-card",
      key: i
    }, /*#__PURE__*/React.createElement("div", {
      className: "ccp-y"
    }, c.year), /*#__PURE__*/React.createElement("h4", null, c.k), /*#__PURE__*/React.createElement("p", null, c.d), /*#__PURE__*/React.createElement("div", {
      className: "ccp-src"
    }, /*#__PURE__*/React.createElement("b", null, c.who), " \xB7 ", /*#__PURE__*/React.createElement("i", null, c.work)));
  }));
}
function useCountUp(target, ref) {
  var _useState3 = useState(0),
    _useState4 = _slicedToArray(_useState3, 2),
    v = _useState4[0],
    setV = _useState4[1];
  React.useEffect(function () {
    var el = ref.current;
    if (!el) return;
    var raf,
      done = false;
    var run = function run() {
      var t0 = performance.now(),
        D = 1600;
      var _step = function step(t) {
        var p = Math.min(1, (t - t0) / D),
          e = 1 - Math.pow(1 - p, 4);
        setV(Math.round(target * e));
        if (p < 1) raf = requestAnimationFrame(_step);
      };
      raf = requestAnimationFrame(_step);
    };
    var io = new IntersectionObserver(function (es) {
      if (!done && es[0].isIntersecting) {
        done = true;
        run();
        io.disconnect();
      }
    }, {
      threshold: .35
    });
    io.observe(el);
    return function () {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target]);
  return v;
}

/* Cada entrada tiene su propio color (mismos colores en la cinta de palabras): rosa, verde, azul, ámbar, turquesa, amarillo, morado. */
var TEASE = [{
  h: "#que-es",
  n: "01",
  c: "var(--pink)",
  k: T("Qué es", "What it is", "Was er ist"),
  d: T("Exceso, máscara y burla antes de la Cuaresma.", "Excess, masks and mockery before Lent.", "Überschwang, Maske und Spott vor der Fastenzeit.")
}, {
  h: "#palabra",
  n: "02",
  c: "var(--green)",
  k: T("La palabra", "The word", "Das Wort"),
  d: T("Carne levare, carrus navalis y otras hipótesis.", "Carne levare, carrus navalis and other theories.", "Carne levare, carrus navalis und andere Hypothesen.")
}, {
  h: "#definiciones",
  n: "03",
  c: "var(--blue)",
  k: T("Criterios", "Criteria", "Kriterien"),
  d: T("Qué hace que una fiesta sea carnaval.", "What makes a festival a carnival.", "Was ein Fest zum Karneval macht.")
}, {
  h: "#calendario",
  n: "04",
  c: "var(--amber)",
  k: T("Calendario", "Calendar", "Kalender"),
  d: T("Por qué la fecha baila con la luna.", "Why the date dances with the moon.", "Warum das Datum mit dem Mond tanzt.")
}, {
  h: "#cronologia",
  n: "05",
  c: "var(--teal)",
  k: T("Cronología", "Timeline", "Chronik"),
  d: T("De Venecia, 1094, a hoy.", "From Venice, 1094, to today.", "Von Venedig 1094 bis heute.")
}, {
  h: "#reconocimientos",
  n: "06",
  c: "var(--yellow)",
  k: T("Reconocimiento", "Recognition", "Anerkennung"),
  d: T("De la fiesta local a la lista de la UNESCO.", "From local festival to the UNESCO list.", "Vom lokalen Fest zur UNESCO-Liste.")
}, {
  h: "#conceptos",
  n: "07",
  c: "var(--purple)",
  k: T("Conceptos", "Concepts", "Begriffe"),
  d: T("Bajtín, Turner, Burke, DaMatta.", "Bakhtin, Turner, Burke, DaMatta.", "Bachtin, Turner, Burke, DaMatta.")
}];
var CT_WORDS = [["#que-es", "var(--pink)", T("Carnestolendas", "Shrovetide", "Fastnacht")], ["#palabra", "var(--green)", "Carne levare"], ["#definiciones", "var(--blue)", T("Mundo al revés", "World upside down", "Verkehrte Welt")], ["#calendario", "var(--amber)", T("Miércoles de Ceniza", "Ash Wednesday", "Aschermittwoch")], ["#conceptos", "var(--purple)", T("Liminalidad", "Liminality", "Liminalität")], ["#definiciones", "var(--blue)", T("Máscara", "Mask", "Maske")], ["#palabra", "var(--green)", "Carrus navalis"], ["#reconocimientos", "var(--yellow)", "UNESCO"], ["#cronologia", "var(--teal)", T("Comparsa", "Comparsa", "Comparsa")], ["#calendario", "var(--amber)", T("Cuaresma", "Lent", "Fastenzeit")], ["#conceptos", "var(--purple)", "Communitas"], ["#definiciones", "var(--blue)", T("Sátira", "Satire", "Satire")], ["#que-es", "var(--pink)", T("Rey Momo", "King Momo", "König Momo")], ["#definiciones", "var(--blue)", T("Entierro", "Burial", "Begräbnis")], ["#conceptos", "var(--purple)", T("Cuerpo grotesco", "Grotesque body", "Grotesker Leib")]];
function CarnivalTeaser() {
  var today = new Date();
  var now = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  var y = today.getFullYear(),
    tue = addD(easterDate(y), -47);
  if (tue.getTime() < now) {
    y++;
    tue = addD(easterDate(y), -47);
  }
  var days = Math.round((tue.getTime() - now) / 864e5);
  var ref = React.useRef(null);
  var v = useCountUp(days, ref);
  var row = function row(k, rev) {
    return /*#__PURE__*/React.createElement("div", {
      className: "ct-mq" + (rev ? " rev" : ""),
      "aria-hidden": "true"
    }, /*#__PURE__*/React.createElement("div", {
      className: "ct-mq-in"
    }, [0, 1].map(function (j) {
      return /*#__PURE__*/React.createElement("span", {
        key: j,
        className: "ct-mq-set"
      }, (rev ? CT_WORDS.slice().reverse() : CT_WORDS).map(function (w, i) {
        return /*#__PURE__*/React.createElement("span", {
          key: k + j + i,
          className: "w",
          style: {
            "--c": w[1]
          }
        }, w[2], /*#__PURE__*/React.createElement("i", null, "\u2726"));
      }));
    })));
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "ct",
    ref: ref
  }, /*#__PURE__*/React.createElement("div", {
    className: "ct-top"
  }, /*#__PURE__*/React.createElement("div", {
    className: "ct-count",
    style: {
      "--d": Math.max(2, String(days).length)
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ct-k"
  }, T("Faltan", "Only", "Noch")), /*#__PURE__*/React.createElement("div", {
    className: "ct-num"
  }, v), /*#__PURE__*/React.createElement("div", {
    className: "ct-unit"
  }, T(/*#__PURE__*/React.createElement(React.Fragment, null, "d\xEDas para el ", /*#__PURE__*/React.createElement("b", null, "Martes de Carnaval"), " ", y), /*#__PURE__*/React.createElement(React.Fragment, null, "days to ", /*#__PURE__*/React.createElement("b", null, "Shrove Tuesday"), " ", y), /*#__PURE__*/React.createElement(React.Fragment, null, "Tage bis zum ", /*#__PURE__*/React.createElement("b", null, "Fastnachtsdienstag"), " ", y)), /*#__PURE__*/React.createElement("span", {
    className: "ct-date"
  }, fmtD(tue), " \xB7 ", T("después, la Ceniza", "then, Ash Wednesday", "danach Aschermittwoch")))), /*#__PURE__*/React.createElement("div", {
    className: "ct-tiles"
  }, TEASE.map(function (t) {
    return /*#__PURE__*/React.createElement("a", {
      key: t.n,
      className: "ct-tile",
      href: "the-carnival.html" + t.h,
      style: {
        "--c": t.c
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "n"
    }, t.n), /*#__PURE__*/React.createElement("span", {
      className: "b"
    }, /*#__PURE__*/React.createElement("span", {
      className: "k"
    }, t.k), /*#__PURE__*/React.createElement("span", {
      className: "d"
    }, t.d)), /*#__PURE__*/React.createElement("span", {
      className: "ar",
      "aria-hidden": "true"
    }, "\u2192"));
  }))), row("a", false), row("b", true));
}
Object.assign(window, {
  CarnivalCalendar: CarnivalCalendar,
  CarnivalConcepts: CarnivalConcepts,
  CarnivalTeaser: CarnivalTeaser
});

/* ---- jsx/app.jsx ---- */
"use strict";

function _slicedToArray(r, e) { return _arrayWithHoles(r) || _iterableToArrayLimit(r, e) || _unsupportedIterableToArray(r, e) || _nonIterableRest(); }
function _nonIterableRest() { throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method."); }
function _unsupportedIterableToArray(r, a) { if (r) { if ("string" == typeof r) return _arrayLikeToArray(r, a); var t = {}.toString.call(r).slice(8, -1); return "Object" === t && r.constructor && (t = r.constructor.name), "Map" === t || "Set" === t ? Array.from(r) : "Arguments" === t || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t) ? _arrayLikeToArray(r, a) : void 0; } }
function _arrayLikeToArray(r, a) { (null == a || a > r.length) && (a = r.length); for (var e = 0, n = Array(a); e < a; e++) n[e] = r[e]; return n; }
function _iterableToArrayLimit(r, l) { var t = null == r ? null : "undefined" != typeof Symbol && r[Symbol.iterator] || r["@@iterator"]; if (null != t) { var e, n, i, u, a = [], f = !0, o = !1; try { if (i = (t = t.call(r)).next, 0 === l) { if (Object(t) !== t) return; f = !1; } else for (; !(f = (e = i.call(t)).done) && (a.push(e.value), a.length !== l); f = !0); } catch (r) { o = !0, n = r; } finally { try { if (!f && null != t["return"] && (u = t["return"](), Object(u) !== u)) return; } finally { if (o) throw n; } } return a; } }
function _arrayWithHoles(r) { if (Array.isArray(r)) return r; }
/* global React, ReactDOM */
var _React = React,
  useState = _React.useState,
  useEffect = _React.useEffect;
var TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "palette": ["#f1e9d6", "#201f18", "#e85898", "#ffc840", "#70c0a0"],
  "serif": "Roboto Slab",
  "intensity": "balanced",
  "showGrain": true
} /*EDITMODE-END*/;
var PALETTES = {
  "Parchment": ["#f1e9d6", "#201f18", "#e85898", "#ffc840", "#70c0a0"],
  "Logo White": ["#f8f8f8", "#201f18", "#e85898", "#f0e830", "#70c0a0"],
  "Bando": ["#f6efe1", "#201f18", "#886890", "#ffc840", "#68b030"],
  "Cool Archive": ["#ececea", "#13161c", "#70c0a0", "#e85898", "#f0e830"]
};
var SERIFS = ["Roboto Slab", "Zilla Slab", "DM Serif Display", "Bevan"];
function App() {
  var _Object$entries$find;
  var _window$useTweaks = window.useTweaks(TWEAK_DEFAULTS),
    _window$useTweaks2 = _slicedToArray(_window$useTweaks, 2),
    t = _window$useTweaks2[0],
    setTweak = _window$useTweaks2[1];

  // Apply palette CSS vars
  useEffect(function () {
    var _t$palette = _slicedToArray(t.palette, 5),
      canvas = _t$palette[0],
      ink = _t$palette[1],
      coral = _t$palette[2],
      mustard = _t$palette[3],
      mint = _t$palette[4];
    var root = document.documentElement.style;
    root.setProperty('--canvas', canvas);
    // derive a couple of variants
    root.setProperty('--canvas-soft', mix(canvas, '#ffffff', 0.45));
    root.setProperty('--canvas-deep', mix(canvas, ink, 0.10));
    root.setProperty('--ink', ink);
    root.setProperty('--ink-soft', mix(ink, canvas, 0.35));
    root.setProperty('--ink-faint', mix(ink, canvas, 0.30));
    root.setProperty('--rule', mix(ink, canvas, 0.15));
    root.setProperty('--coral', coral);
    root.setProperty('--pink-text', mix(coral, ink, 0.35));
    root.setProperty('--mustard', mustard);
    root.setProperty('--mint', mint);
    root.setProperty('--serif', "\"".concat(t.serif, "\", \"Rockwell\", Georgia, serif"));

    // intensity → section spacing
    var gap = t.intensity === 'compact' ? '52px' : t.intensity === 'editorial' ? '160px' : '110px';
    root.setProperty('--section-gap', gap);
    document.body.style.backgroundImage = t.showGrain ? "radial-gradient(1100px 600px at 80% -10%, ".concat(withAlpha(coral, 0.10), ", transparent 60%),\n         radial-gradient(900px 500px at -10% 10%, ").concat(withAlpha(mint, 0.10), ", transparent 60%)") : 'none';
  }, [t]);
  var paletteName = ((_Object$entries$find = Object.entries(PALETTES).find(function (_ref) {
    var _ref2 = _slicedToArray(_ref, 2),
      v = _ref2[1];
    return v.join(',') === t.palette.join(',');
  })) === null || _Object$entries$find === void 0 ? void 0 : _Object$entries$find[0]) || "Custom";
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(window.UtilityBar, null), /*#__PURE__*/React.createElement(window.Nav, null), /*#__PURE__*/React.createElement(window.Hero, null), /*#__PURE__*/React.createElement(window.ProjectSection, null), /*#__PURE__*/React.createElement(window.Pillars, null), /*#__PURE__*/React.createElement(window.Timeline, null), /*#__PURE__*/React.createElement(window.World, null), /*#__PURE__*/React.createElement(window.Archive, null), /*#__PURE__*/React.createElement(window.Library, null), /*#__PURE__*/React.createElement(window.Research, null), /*#__PURE__*/React.createElement(window.News, null), /*#__PURE__*/React.createElement(window.Footer, null), /*#__PURE__*/React.createElement(window.TweaksPanel, null, /*#__PURE__*/React.createElement(window.TweakSection, {
    label: "Palette"
  }), /*#__PURE__*/React.createElement(window.TweakSelect, {
    label: "Theme",
    value: paletteName,
    options: ["Parchment", "Logo White", "Bando", "Cool Archive"],
    onChange: function onChange(name) {
      return setTweak('palette', PALETTES[name]);
    }
  }), /*#__PURE__*/React.createElement(window.TweakSection, {
    label: "Typography"
  }), /*#__PURE__*/React.createElement(window.TweakRadio, {
    label: "Display serif",
    value: t.serif,
    options: SERIFS,
    onChange: function onChange(v) {
      return setTweak('serif', v);
    }
  }), /*#__PURE__*/React.createElement(window.TweakSection, {
    label: "Layout"
  }), /*#__PURE__*/React.createElement(window.TweakRadio, {
    label: "Density",
    value: t.intensity,
    options: ["compact", "balanced", "editorial"],
    onChange: function onChange(v) {
      return setTweak('intensity', v);
    }
  }), /*#__PURE__*/React.createElement(window.TweakToggle, {
    label: "Paper grain",
    value: t.showGrain,
    onChange: function onChange(v) {
      return setTweak('showGrain', v);
    }
  })));
}

/* small color helpers */
function hexToRgb(h) {
  h = h.replace('#', '');
  if (h.length === 3) h = h.split('').map(function (c) {
    return c + c;
  }).join('');
  var n = parseInt(h, 16);
  return [n >> 16 & 255, n >> 8 & 255, n & 255];
}
function rgbToHex(_ref3) {
  var _ref4 = _slicedToArray(_ref3, 3),
    r = _ref4[0],
    g = _ref4[1],
    b = _ref4[2];
  var t = function t(v) {
    return Math.round(Math.max(0, Math.min(255, v))).toString(16).padStart(2, '0');
  };
  return '#' + t(r) + t(g) + t(b);
}
function mix(a, b, t) {
  var ra = hexToRgb(a),
    rb = hexToRgb(b);
  return rgbToHex(ra.map(function (c, i) {
    return c * (1 - t) + rb[i] * t;
  }));
}
function withAlpha(hex, a) {
  var _hexToRgb = hexToRgb(hex),
    _hexToRgb2 = _slicedToArray(_hexToRgb, 3),
    r = _hexToRgb2[0],
    g = _hexToRgb2[1],
    b = _hexToRgb2[2];
  return "rgba(".concat(r, ", ").concat(g, ", ").concat(b, ", ").concat(a, ")");
}
ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
