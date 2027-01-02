/*!
 * portfolio-flow-v2.js
 * Dependency-free animated case-study pipeline component.
 * API: window.flowDiagram(container, steps, rtl)
 */
(function () {
  'use strict';

  var STYLE_ID = 'pf2-flow-diagram-styles-v2';
  var SVG_NS = 'http://www.w3.org/2000/svg';

  var SCOPED_CSS = [
    '.pf2-root {',
    '  --pf2-count: 4;',
    '  --pf2-gap: 12px;',
    '  --pf2-cycle: 4.2s;',
    '  --pf2-ease-spring: cubic-bezier(0.25, 1, 0.5, 1);',
    '  --pf2-ease-out: cubic-bezier(0.16, 1, 0.3, 1);',
    '  --pf2-card-bg: color-mix(in srgb, var(--surface, #0B2B26) 72%, transparent);',
    '  --pf2-shell-bg: color-mix(in srgb, var(--surface, #0B2B26) 84%, transparent);',
    '  --pf2-node-bg: var(--surface, #0B2B26);',
    '  --pf2-node-tint: color-mix(in srgb, var(--cyan, #8EB69B) 14%, var(--surface, #0B2B26));',
    '  --pf2-border-hover: color-mix(in srgb, var(--cyan, #8EB69B) 46%, var(--line, rgba(142, 182, 155, 0.2)));',
    '  --pf2-halo: color-mix(in srgb, var(--cyan, #8EB69B) 20%, transparent);',
    '  position: relative;',
    '  width: 100%;',
    '  max-width: 100%;',
    '  box-sizing: border-box;',
    '  padding: 20px 16px 18px;',
    '  border-radius: 20px;',
    '  border: 1px solid var(--line, rgba(142, 182, 155, 0.2));',
    '  background-color: var(--surface, #0B2B26);',
    '  background: linear-gradient(180deg, color-mix(in srgb, var(--lime, #DAF1DE) 4%, transparent) 0%, transparent 56%), var(--pf2-shell-bg);',
    '  backdrop-filter: blur(16px) saturate(160%);',
    '  -webkit-backdrop-filter: blur(16px) saturate(160%);',
    '  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.06), 0 14px 32px rgba(0, 0, 0, 0.14);',
    '  color: var(--text, #DAF1DE);',
    '  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Display", "Manrope", "Helvetica Neue", sans-serif;',
    '  overflow: hidden;',
    '  isolation: isolate;',
    '}',
    '',
    ':where(body.light-mode, .light-mode, [data-theme="light"]) .pf2-root {',
    '  --pf2-card-bg: color-mix(in srgb, var(--surface, #E8F0EB) 62%, #FFFFFF 38%);',
    '  --pf2-shell-bg: color-mix(in srgb, var(--surface, #E8F0EB) 82%, #FFFFFF 18%);',
    '  --pf2-node-bg: color-mix(in srgb, var(--surface, #E8F0EB) 40%, #FFFFFF 60%);',
    '  --pf2-node-tint: color-mix(in srgb, var(--cyan, #163832) 9%, #FFFFFF 91%);',
    '  --pf2-halo: color-mix(in srgb, var(--cyan, #163832) 13%, transparent);',
    '  box-shadow: 0 2px 4px rgba(5, 31, 32, 0.04), 0 12px 28px rgba(5, 31, 32, 0.07);',
    '}',
    '',
    '.pf2-root[dir="rtl"] {',
    '  font-family: "Noto Kufi Arabic", -apple-system, BlinkMacSystemFont, "SF Arabic", "Manrope", sans-serif;',
    '}',
    '',
    '.pf2-root *, .pf2-root *::before, .pf2-root *::after {',
    '  box-sizing: border-box;',
    '}',
    '',
    '.pf2-stage {',
    '  position: relative;',
    '  width: 100%;',
    '}',
    '',
    '/* Horizontal Conduit (> 550px) */',
    '.pf2-track-h {',
    '  position: absolute;',
    '  top: 23px;',
    '  height: 20px;',
    '  inset-inline: calc((100% - (var(--pf2-count) - 1) * var(--pf2-gap)) / (2 * var(--pf2-count)));',
    '  pointer-events: none;',
    '  z-index: 1;',
    '}',
    '',
    '.pf2-track-svg {',
    '  display: block;',
    '  width: 100%;',
    '  height: 20px;',
    '  overflow: visible;',
    '}',
    '',
    '.pf2-rail-base {',
    '  stroke: var(--line, rgba(142, 182, 155, 0.2));',
    '  stroke-width: 1.5;',
    '}',
    '',
    '.pf2-rail-cadence {',
    '  stroke: var(--muted, #8EB69B);',
    '  stroke-opacity: 0.28;',
    '  stroke-width: 1.25;',
    '  stroke-dasharray: 2 7;',
    '}',
    '',
    '.pf2-rail-glow {',
    '  stroke: var(--cyan, #8EB69B);',
    '  stroke-opacity: 0.34;',
    '  stroke-width: 4.5;',
    '  stroke-dasharray: 210 1200;',
    '  stroke-dashoffset: 220;',
    '  animation: pf2-beam-flow var(--pf2-cycle) cubic-bezier(0.37, 0, 0.22, 1) infinite;',
    '}',
    '',
    '.pf2-rail-beam {',
    '  stroke: var(--lime, #DAF1DE);',
    '  stroke-opacity: 0.88;',
    '  stroke-width: 1.75;',
    '  stroke-dasharray: 140 1270;',
    '  stroke-dashoffset: 165;',
    '  animation: pf2-beam-flow var(--pf2-cycle) cubic-bezier(0.37, 0, 0.22, 1) infinite;',
    '}',
    '',
    ':where(body.light-mode, .light-mode, [data-theme="light"]) .pf2-rail-beam {',
    '  stroke: var(--cyan, #163832);',
    '}',
    '',
    '.pf2-mid-badge {',
    '  position: absolute;',
    '  top: 2px;',
    '  width: 16px;',
    '  height: 16px;',
    '  margin-inline-start: -8px;',
    '  border-radius: 999px;',
    '  background: var(--pf2-node-bg);',
    '  border: 1px solid var(--line, rgba(142, 182, 155, 0.2));',
    '  color: var(--muted, #8EB69B);',
    '  display: flex;',
    '  align-items: center;',
    '  justify-content: center;',
    '  z-index: 2;',
    '}',
    '',
    '.pf2-mid-svg {',
    '  width: 9px;',
    '  height: 9px;',
    '  display: block;',
    '  transition: transform 0.24s var(--pf2-ease-spring);',
    '}',
    '',
    '.pf2-root[dir="rtl"] .pf2-mid-svg {',
    '  transform: scaleX(-1);',
    '}',
    '',
    '/* Ordered Stage Grid */',
    '.pf2-list {',
    '  list-style: none;',
    '  margin: 0;',
    '  padding: 0;',
    '  display: grid;',
    '  grid-template-columns: repeat(var(--pf2-count), minmax(0, 1fr));',
    '  gap: var(--pf2-gap);',
    '  position: relative;',
    '  z-index: 2;',
    '}',
    '',
    '.pf2-step {',
    '  position: relative;',
    '  margin: 0;',
    '  padding: 10px 8px 12px;',
    '  border-radius: 14px;',
    '  border: 1px solid transparent;',
    '  display: flex;',
    '  flex-direction: column;',
    '  align-items: center;',
    '  text-align: center;',
    '  min-width: 0;',
    '  opacity: 0;',
    '  transform: translateY(8px);',
    '  animation: pf2-step-enter 0.48s var(--pf2-ease-out) forwards;',
    '  animation-delay: calc(var(--pf2-idx, 0) * 65ms);',
    '  transition: transform 0.26s var(--pf2-ease-spring), background-color 0.26s var(--pf2-ease-spring), border-color 0.26s var(--pf2-ease-spring);',
    '}',
    '',
    '@media (hover: hover) {',
    '  .pf2-step:hover {',
    '    transform: translateY(-3px);',
    '    background-color: var(--pf2-card-bg);',
    '    border-color: var(--pf2-border-hover);',
    '  }',
    '  .pf2-step:hover .pf2-node {',
    '    border-color: var(--cyan, #8EB69B);',
    '    box-shadow: 0 0 0 4px var(--pf2-halo), 0 6px 16px rgba(0, 0, 0, 0.14);',
    '    color: var(--lime, #DAF1DE);',
    '  }',
    '  :where(body.light-mode, .light-mode, [data-theme="light"]) .pf2-step:hover .pf2-node {',
    '    color: var(--cyan, #163832);',
    '  }',
    '}',
    '',
    '/* Stage Icon Medallion */',
    '.pf2-node {',
    '  position: relative;',
    '  width: 44px;',
    '  height: 44px;',
    '  flex: 0 0 44px;',
    '  border-radius: 13px;',
    '  background-color: var(--pf2-node-bg);',
    '  background-image: radial-gradient(circle at 30% 24%, color-mix(in srgb, var(--cyan, #8EB69B) 16%, transparent), transparent 72%);',
    '  border: 1px solid var(--line, rgba(142, 182, 155, 0.2));',
    '  color: var(--cyan, #8EB69B);',
    '  display: flex;',
    '  align-items: center;',
    '  justify-content: center;',
    '  z-index: 3;',
    '  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);',
    '  transition: border-color 0.24s var(--pf2-ease-spring), box-shadow 0.24s var(--pf2-ease-spring), color 0.24s var(--pf2-ease-spring), transform 0.24s var(--pf2-ease-spring);',
    '  animation: pf2-node-pulse var(--pf2-cycle) var(--pf2-ease-spring) infinite;',
    '  animation-delay: var(--pf2-pulse-delay, 0s);',
    '}',
    '',
    '.pf2-icon {',
    '  width: 19px;',
    '  height: 19px;',
    '  display: block;',
    '  flex-shrink: 0;',
    '}',
    '',
    '/* Text Copy & Wrapping */',
    '.pf2-copy {',
    '  margin-top: 11px;',
    '  display: flex;',
    '  flex-direction: column;',
    '  align-items: center;',
    '  gap: 4px;',
    '  width: 100%;',
    '  min-width: 0;',
    '}',
    '',
    '.pf2-index {',
    '  display: inline-flex;',
    '  align-items: center;',
    '  justify-content: center;',
    '  padding: 1px 7px;',
    '  border-radius: 999px;',
    '  border: 1px solid var(--line, rgba(142, 182, 155, 0.2));',
    '  background: color-mix(in srgb, var(--cyan, #8EB69B) 8%, transparent);',
    '  font-family: "SF Mono", "DM Mono", ui-monospace, Menlo, Consolas, monospace;',
    '  font-size: 10px;',
    '  font-weight: 500;',
    '  line-height: 1.5;',
    '  letter-spacing: 0.08em;',
    '  color: var(--muted, #8EB69B);',
    '}',
    '',
    '.pf2-label {',
    '  margin: 0;',
    '  width: 100%;',
    '  font-size: clamp(12.5px, 1.3vw, 13.5px);',
    '  font-weight: 600;',
    '  line-height: 1.42;',
    '  letter-spacing: -0.012em;',
    '  color: var(--text, #DAF1DE);',
    '  white-space: normal;',
    '  overflow-wrap: break-word;',
    '  word-break: normal;',
    '  text-wrap: balance;',
    '}',
    '',
    '.pf2-root[dir="rtl"] .pf2-label {',
    '  line-height: 1.6;',
    '  letter-spacing: 0;',
    '}',
    '',
    '/* Vertical Segment Connector (Hidden on Desktop, Active <= 550px) */',
    '.pf2-seg-v {',
    '  display: none;',
    '}',
    '',
    '/* Mobile <= 550px Switch to Vertical */',
    '@media (max-width: 550px) {',
    '  .pf2-root {',
    '    padding: 14px 14px;',
    '    border-radius: 18px;',
    '  }',
    '',
    '  .pf2-track-h {',
    '    display: none;',
    '  }',
    '',
    '  .pf2-list {',
    '    display: flex;',
    '    flex-direction: column;',
    '    gap: 12px;',
    '  }',
    '',
    '  .pf2-step {',
    '    z-index: calc(20 - var(--pf2-idx, 0));',
    '    display: grid;',
    '    grid-template-columns: 40px minmax(0, 1fr);',
    '    align-items: start;',
    '    gap: 12px;',
    '    padding: 11px 12px;',
    '    text-align: start;',
    '    background-color: var(--pf2-card-bg);',
    '    border-color: var(--line, rgba(142, 182, 155, 0.2));',
    '  }',
    '',
    '  .pf2-node {',
    '    width: 40px;',
    '    height: 40px;',
    '    flex: 0 0 40px;',
    '    border-radius: 11px;',
    '  }',
    '',
    '  .pf2-icon {',
    '    width: 18px;',
    '    height: 18px;',
    '  }',
    '',
    '  .pf2-copy {',
    '    margin-top: 0;',
    '    align-items: flex-start;',
    '    align-self: center;',
    '    gap: 3px;',
    '  }',
    '',
    '  .pf2-label {',
    '    font-size: 13.5px;',
    '    text-wrap: pretty;',
    '  }',
    '',
    '  .pf2-step:not(:last-child) .pf2-seg-v {',
    '    display: block;',
    '    position: absolute;',
    '    top: 51px;',
    '    bottom: -25px;',
    '    inset-inline-start: 26px;',
    '    width: 12px;',
    '    pointer-events: none;',
    '    z-index: 2;',
    '  }',
    '',
    '  .pf2-seg-v-svg {',
    '    display: block;',
    '    width: 12px;',
    '    height: 100%;',
    '    overflow: visible;',
    '  }',
    '',
    '  .pf2-mid-v-badge {',
    '    position: absolute;',
    '    bottom: 11px;',
    '    inset-inline-start: -1px;',
    '    width: 14px;',
    '    height: 14px;',
    '    border-radius: 999px;',
    '    background: var(--pf2-node-bg);',
    '    border: 1px solid var(--line, rgba(142, 182, 155, 0.2));',
    '    color: var(--muted, #8EB69B);',
    '    display: flex;',
    '    align-items: center;',
    '    justify-content: center;',
    '  }',
    '',
    '  .pf2-mid-v-svg {',
    '    width: 8px;',
    '    height: 8px;',
    '    display: block;',
    '  }',
    '',
    '  .pf2-seg-v-glow {',
    '    stroke: var(--cyan, #8EB69B);',
    '    stroke-opacity: 0.34;',
    '    stroke-width: 4;',
    '    stroke-dasharray: 340 1200;',
    '    stroke-dashoffset: 360;',
    '    animation: pf2-beam-flow var(--pf2-cycle) cubic-bezier(0.37, 0, 0.22, 1) infinite;',
    '    animation-delay: var(--pf2-pulse-delay, 0s);',
    '  }',
    '',
    '  .pf2-seg-v-beam {',
    '    stroke: var(--lime, #DAF1DE);',
    '    stroke-opacity: 0.9;',
    '    stroke-width: 1.75;',
    '    stroke-dasharray: 240 1300;',
    '    stroke-dashoffset: 270;',
    '    animation: pf2-beam-flow var(--pf2-cycle) cubic-bezier(0.37, 0, 0.22, 1) infinite;',
    '    animation-delay: var(--pf2-pulse-delay, 0s);',
    '  }',
    '',
    '  :where(body.light-mode, .light-mode, [data-theme="light"]) .pf2-seg-v-beam {',
    '    stroke: var(--cyan, #163832);',
    '  }',
    '}',
    '',
    '@keyframes pf2-beam-flow {',
    '  0% {',
    '    stroke-dashoffset: 240;',
    '    opacity: 0;',
    '  }',
    '  12% {',
    '    opacity: 1;',
    '  }',
    '  84% {',
    '    opacity: 1;',
    '  }',
    '  100% {',
    '    stroke-dashoffset: -1040;',
    '    opacity: 0;',
    '  }',
    '}',
    '',
    '@keyframes pf2-node-pulse {',
    '  0%, 100% {',
    '    border-color: var(--line, rgba(142, 182, 155, 0.2));',
    '    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);',
    '  }',
    '  18% {',
    '    border-color: color-mix(in srgb, var(--cyan, #8EB69B) 65%, var(--line, rgba(142, 182, 155, 0.2)));',
    '    box-shadow: 0 0 0 4px var(--pf2-halo), 0 4px 12px rgba(0, 0, 0, 0.12);',
    '  }',
    '  38% {',
    '    border-color: var(--line, rgba(142, 182, 155, 0.2));',
    '    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);',
    '  }',
    '}',
    '',
    '@keyframes pf2-step-enter {',
    '  from {',
    '    opacity: 0;',
    '    transform: translateY(8px);',
    '  }',
    '  to {',
    '    opacity: 1;',
    '    transform: translateY(0);',
    '  }',
    '}',
    '',
    '/* Reduced Motion Compliance */',
    '@media (prefers-reduced-motion: reduce) {',
    '  .pf2-step,',
    '  .pf2-node,',
    '  .pf2-rail-glow,',
    '  .pf2-rail-beam,',
    '  .pf2-seg-v-glow,',
    '  .pf2-seg-v-beam,',
    '  .pf2-mid-svg {',
    '    animation: none !important;',
    '    transition: none !important;',
    '  }',
    '',
    '  .pf2-step {',
    '    opacity: 1 !important;',
    '    transform: none !important;',
    '  }',
    '',
    '  .pf2-rail-glow,',
    '  .pf2-seg-v-glow {',
    '    display: none !important;',
    '  }',
    '',
    '  .pf2-rail-beam,',
    '  .pf2-seg-v-beam {',
    '    stroke-dasharray: none !important;',
    '    stroke-dashoffset: 0 !important;',
    '    stroke-opacity: 0.35 !important;',
    '  }',
    '}'
  ].join('\n');

  function ensureScopedStyles() {
    if (typeof document === 'undefined' || !document.head) return;
    if (document.getElementById(STYLE_ID)) return;
    var styleEl = document.createElement('style');
    styleEl.id = STYLE_ID;
    styleEl.textContent = SCOPED_CSS;
    document.head.appendChild(styleEl);
  }

  function svgEl(tag, attrs) {
    var node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      var keys = Object.keys(attrs);
      for (var i = 0; i < keys.length; i++) {
        node.setAttribute(keys[i], String(attrs[keys[i]]));
      }
    }
    return node;
  }

  // Bespoke miniature 24x24 outline SVG icon definitions
  var ICON_DRAWERS = {
    ingest: function (svg) {
      svg.appendChild(svgEl('path', { d: 'M4 15.2v1.8a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3v-1.8' }));
      svg.appendChild(svgEl('path', { d: 'M12 4v10' }));
      svg.appendChild(svgEl('path', { d: 'M8.4 10.4L12 14l3.6-3.6' }));
    },
    clean: function (svg) {
      svg.appendChild(svgEl('path', { d: 'M4 5.2h16l-6.2 7.1v4.7l-3.6 2v-6.7L4 5.2z' }));
      svg.appendChild(svgEl('path', { d: 'M7.2 8.6h9.6' }));
    },
    transform: function (svg) {
      svg.appendChild(svgEl('circle', { cx: '6.5', cy: '6.5', r: '2.3' }));
      svg.appendChild(svgEl('circle', { cx: '17.5', cy: '6.5', r: '2.3' }));
      svg.appendChild(svgEl('circle', { cx: '12', cy: '17.8', r: '2.5' }));
      svg.appendChild(svgEl('path', { d: 'M6.5 8.8v1.4c0 2.3 5.5 2.1 5.5 5.1' }));
      svg.appendChild(svgEl('path', { d: 'M17.5 8.8v1.4c0 2.3-5.5 2.1-5.5 5.1' }));
    },
    database: function (svg) {
      svg.appendChild(svgEl('ellipse', { cx: '12', cy: '5.8', rx: '6.8', ry: '2.5' }));
      svg.appendChild(svgEl('path', { d: 'M5.2 5.8v12.4c0 1.4 3 2.5 6.8 2.5s6.8-1.1 6.8-2.5V5.8' }));
      svg.appendChild(svgEl('path', { d: 'M5.2 12c0 1.4 3 2.5 6.8 2.5s6.8-1.1 6.8-2.5' }));
    },
    security: function (svg) {
      svg.appendChild(svgEl('path', { d: 'M12 3.2l6.8 3v5.3c0 4.5-2.9 8.2-6.8 9.3-3.9-1.1-6.8-4.8-6.8-9.3V6.2l6.8-3z' }));
      svg.appendChild(svgEl('path', { d: 'M9.4 12.1l1.8 1.8 3.5-3.6' }));
    },
    network: function (svg) {
      svg.appendChild(svgEl('path', { d: 'M4.5 12h3.2l2.1-4.8 4.4 9.6 2.1-4.8h3.2' }));
      svg.appendChild(svgEl('circle', { cx: '3.4', cy: '12', r: '1.2' }));
      svg.appendChild(svgEl('circle', { cx: '20.6', cy: '12', r: '1.2' }));
    },
    inspect: function (svg) {
      svg.appendChild(svgEl('circle', { cx: '10.8', cy: '10.8', r: '6.1' }));
      svg.appendChild(svgEl('path', { d: 'M15.3 15.3L19.8 19.8' }));
      svg.appendChild(svgEl('path', { d: 'M8.3 10.8h5' }));
      svg.appendChild(svgEl('path', { d: 'M10.8 8.3v5' }));
    },
    code: function (svg) {
      svg.appendChild(svgEl('path', { d: 'M8.2 8.6L4.6 12l3.6 3.4' }));
      svg.appendChild(svgEl('path', { d: 'M15.8 8.6l3.6 3.4-3.6 3.4' }));
      svg.appendChild(svgEl('path', { d: 'M13.3 6.8l-2.6 10.4' }));
    },
    layers: function (svg) {
      svg.appendChild(svgEl('path', { d: 'M12 4.2L3.8 8.5 12 12.8l8.2-4.3L12 4.2z' }));
      svg.appendChild(svgEl('path', { d: 'M3.8 12.4L12 16.7l8.2-4.3' }));
      svg.appendChild(svgEl('path', { d: 'M3.8 16.2L12 20.5l8.2-4.3' }));
    },
    ui: function (svg) {
      svg.appendChild(svgEl('rect', { x: '3.6', y: '4.6', width: '16.8', height: '14.8', rx: '3' }));
      svg.appendChild(svgEl('path', { d: 'M3.6 9.4h16.8' }));
      svg.appendChild(svgEl('path', { d: 'M7 7h.01' }));
      svg.appendChild(svgEl('path', { d: 'M9.8 7h.01' }));
    },
    chart: function (svg) {
      svg.appendChild(svgEl('path', { d: 'M4 19.4h16' }));
      svg.appendChild(svgEl('rect', { x: '5.6', y: '12.4', width: '2.8', height: '7', rx: '1' }));
      svg.appendChild(svgEl('rect', { x: '10.6', y: '8.8', width: '2.8', height: '10.6', rx: '1' }));
      svg.appendChild(svgEl('rect', { x: '15.6', y: '5.2', width: '2.8', height: '14.2', rx: '1' }));
    },
    deliver: function (svg) {
      svg.appendChild(svgEl('circle', { cx: '12', cy: '12', r: '8' }));
      svg.appendChild(svgEl('path', { d: 'M8.7 12.2l2.2 2.3 4.6-4.8' }));
    }
  };

  var SEMANTIC_MATCHERS = [
    { key: 'security', rx: /secur|auth|shield|encrypt|firewall|threat|cyber|defen|token|أمان|حماي|تشفير|جدار|تهديد|صلاح/i },
    { key: 'clean', rx: /clean|filter|sanit|dedup|norm|scrub|prep|wrangl|تنظيف|فلتر|تنقي|تهيئ|تحضير/i },
    { key: 'inspect', rx: /audit|valid|verify|scan|check|detect|anomal|recon|profil|quality|فحص|تدقيق|تحقق|كشف|جود|استكشاف/i },
    { key: 'network', rx: /packet|stream|kafka|event|socket|api|webhook|sync|traffic|telemetry|شبك|حزم|تدفق|بث|مزامن|ربط/i },
    { key: 'database', rx: /sql|db|databas|warehous|lake|parquet|store|storag|schema|table|postgres|قواعد|قاعدة|مستودع|تخزين|جداول|بيانات مخزن/i },
    { key: 'chart', rx: /bi\b|power\s*bi|tableau|chart|dash|insight|metric|report|visual|kpi|analy|لوح|مؤشر|تقرير|تقارير|تحليل|بصر|رؤى/i },
    { key: 'ui', rx: /ui\b|ux\b|front|catalog|view|render|web|app|client|interface|store|واجه|تطبيق|عرض|متجر|مستخدم/i },
    { key: 'code', rx: /python|pandas|script|code|model|train|ml\b|algorith|query|compile|برمج|كود|نموذج|سكربت|خوارزم/i },
    { key: 'ingest', rx: /ingest|raw|source|collect|fetch|import|input|extract|scrape|crawl|csv|log|جمع|استخراج|إدخال|مصدر|مصادر|خام|سجلات/i },
    { key: 'transform', rx: /etl|elt|transform|process|pipelin|orchestr|comput|enrich|map|معالج|تحويل|أنابيب|تشغيل|إثراء/i },
    { key: 'layers', rx: /aggregat|model|structur|layer|partition|index|shard|batch|تجميع|هيكل|طبق|فهرس|تقسيم/i },
    { key: 'deliver', rx: /deploy|deliver|publish|ship|export|output|serve|alert|action|final|إطلاق|تسليم|نشر|تصدير|نتيج|تنبيه|اعتماد/i }
  ];

  var FALLBACK_MID_SEQUENCE = ['transform', 'layers', 'inspect', 'database', 'chart', 'code'];

  function resolveStageIcons(cleanSteps) {
    var total = cleanSteps.length;
    var used = Object.create(null);
    var chosen = new Array(total);

    for (var i = 0; i < total; i++) {
      var text = cleanSteps[i];
      var matchedKey = null;
      for (var m = 0; m < SEMANTIC_MATCHERS.length; m++) {
        var rule = SEMANTIC_MATCHERS[m];
        if (!used[rule.key] && rule.rx.test(text)) {
          matchedKey = rule.key;
          break;
        }
      }
      if (matchedKey) {
        chosen[i] = matchedKey;
        used[matchedKey] = true;
      }
    }

    for (var j = 0; j < total; j++) {
      if (chosen[j]) continue;
      if (j === 0 && !used.ingest) {
        chosen[j] = 'ingest';
        used.ingest = true;
      } else if (j === total - 1 && !used.deliver) {
        chosen[j] = 'deliver';
        used.deliver = true;
      } else if (j === total - 1 && !used.chart) {
        chosen[j] = 'chart';
        used.chart = true;
      } else {
        var picked = 'transform';
        for (var f = 0; f < FALLBACK_MID_SEQUENCE.length; f++) {
          var candidate = FALLBACK_MID_SEQUENCE[f];
          if (!used[candidate]) {
            picked = candidate;
            break;
          }
        }
        chosen[j] = picked;
        used[picked] = true;
      }
    }

    return chosen;
  }

  function createStageIcon(iconKey) {
    var svg = svgEl('svg', {
      class: 'pf2-icon',
      viewBox: '0 0 24 24',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '1.65',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    var drawer = ICON_DRAWERS[iconKey] || ICON_DRAWERS.transform;
    drawer(svg);
    return svg;
  }

  function createHorizontalTrack(count, isRtl) {
    var track = document.createElement('div');
    track.className = 'pf2-track-h';
    track.setAttribute('aria-hidden', 'true');

    var svg = svgEl('svg', {
      class: 'pf2-track-svg',
      viewBox: '0 0 1000 20',
      preserveAspectRatio: 'none',
      'aria-hidden': 'true',
      focusable: 'false'
    });

    var pathData = isRtl ? 'M 1000 10 L 0 10' : 'M 0 10 L 1000 10';

    svg.appendChild(svgEl('path', {
      class: 'pf2-rail-base',
      d: pathData,
      fill: 'none'
    }));

    svg.appendChild(svgEl('path', {
      class: 'pf2-rail-cadence',
      d: pathData,
      fill: 'none',
      pathLength: '1000'
    }));

    svg.appendChild(svgEl('path', {
      class: 'pf2-rail-glow',
      d: pathData,
      fill: 'none',
      pathLength: '1000'
    }));

    svg.appendChild(svgEl('path', {
      class: 'pf2-rail-beam',
      d: pathData,
      fill: 'none',
      pathLength: '1000'
    }));

    track.appendChild(svg);

    if (count > 1) {
      var segments = count - 1;
      for (var i = 0; i < segments; i++) {
        var pct = ((2 * i + 1) / (2 * segments)) * 100;
        var badge = document.createElement('span');
        badge.className = 'pf2-mid-badge';
        badge.style.insetInlineStart = pct.toFixed(4) + '%';

        var chev = svgEl('svg', {
          class: 'pf2-mid-svg',
          viewBox: '0 0 12 12',
          fill: 'none',
          stroke: 'currentColor',
          'stroke-width': '1.6',
          'stroke-linecap': 'round',
          'stroke-linejoin': 'round',
          'aria-hidden': 'true',
          focusable: 'false'
        });
        chev.appendChild(svgEl('path', { d: 'M4.4 2.6L7.8 6l-3.4 3.4' }));
        badge.appendChild(chev);
        track.appendChild(badge);
      }
    }

    return track;
  }

  function createVerticalSegment() {
    var wrap = document.createElement('span');
    wrap.className = 'pf2-seg-v';
    wrap.setAttribute('aria-hidden', 'true');

    var svg = svgEl('svg', {
      class: 'pf2-seg-v-svg',
      viewBox: '0 0 12 100',
      preserveAspectRatio: 'none',
      'aria-hidden': 'true',
      focusable: 'false'
    });

    svg.appendChild(svgEl('path', {
      class: 'pf2-rail-base',
      d: 'M 6 0 L 6 100',
      fill: 'none'
    }));

    svg.appendChild(svgEl('path', {
      class: 'pf2-seg-v-glow',
      d: 'M 6 0 L 6 100',
      fill: 'none',
      pathLength: '1000'
    }));

    svg.appendChild(svgEl('path', {
      class: 'pf2-seg-v-beam',
      d: 'M 6 0 L 6 100',
      fill: 'none',
      pathLength: '1000'
    }));

    wrap.appendChild(svg);

    var vBadge = document.createElement('span');
    vBadge.className = 'pf2-mid-v-badge';
    var vChev = svgEl('svg', {
      class: 'pf2-mid-v-svg',
      viewBox: '0 0 12 12',
      fill: 'none',
      stroke: 'currentColor',
      'stroke-width': '1.65',
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
      'aria-hidden': 'true',
      focusable: 'false'
    });
    vChev.appendChild(svgEl('path', { d: 'M2.8 4.6L6 7.8l3.2-3.2' }));
    vBadge.appendChild(vChev);
    wrap.appendChild(vBadge);

    return wrap;
  }

  function formatStepNumber(index) {
    var n = index + 1;
    return n < 10 ? '0' + String(n) : String(n);
  }

  window.flowDiagram = function (container, steps, rtl) {
    if (!container || !(container instanceof HTMLElement)) {
      return null;
    }

    ensureScopedStyles();

    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }

    if (!Array.isArray(steps)) {
      return null;
    }

    var cleanSteps = [];
    for (var i = 0; i < steps.length; i++) {
      if (steps[i] === null || steps[i] === undefined) continue;
      var label = String(steps[i]).trim();
      if (label.length > 0) {
        cleanSteps.push(label);
      }
    }

    if (cleanSteps.length === 0) {
      return null;
    }

    var isRtl = Boolean(rtl);
    var count = cleanSteps.length;
    var iconKeys = resolveStageIcons(cleanSteps);
    var cycleSeconds = 4.2;

    var root = document.createElement('div');
    root.className = 'pf2-root';
    root.setAttribute('dir', isRtl ? 'rtl' : 'ltr');
    root.style.setProperty('--pf2-count', String(count));
    root.style.setProperty('--pf2-cycle', cycleSeconds + 's');

    var stageArea = document.createElement('div');
    stageArea.className = 'pf2-stage';

    if (count > 1) {
      stageArea.appendChild(createHorizontalTrack(count, isRtl));
    }

    var list = document.createElement('ol');
    list.className = 'pf2-list';

    for (var idx = 0; idx < count; idx++) {
      var item = document.createElement('li');
      item.className = 'pf2-step';
      item.style.setProperty('--pf2-idx', String(idx));

      var pulseRatio = count > 1 ? idx / (count - 1) : 0;
      var pulseDelay = (0.18 + pulseRatio * (cycleSeconds * 0.68)).toFixed(2) + 's';
      item.style.setProperty('--pf2-pulse-delay', pulseDelay);

      var medallion = document.createElement('div');
      medallion.className = 'pf2-node';
      medallion.setAttribute('aria-hidden', 'true');
      medallion.appendChild(createStageIcon(iconKeys[idx]));

      var copy = document.createElement('div');
      copy.className = 'pf2-copy';

      var indexBadge = document.createElement('span');
      indexBadge.className = 'pf2-index';
      indexBadge.setAttribute('aria-hidden', 'true');
      indexBadge.textContent = formatStepNumber(idx);

      var title = document.createElement('p');
      title.className = 'pf2-label';
      title.textContent = cleanSteps[idx];

      copy.appendChild(indexBadge);
      copy.appendChild(title);

      item.appendChild(medallion);
      item.appendChild(copy);

      if (idx < count - 1) {
        item.appendChild(createVerticalSegment());
      }

      list.appendChild(item);
    }

    stageArea.appendChild(list);
    root.appendChild(stageArea);
    container.appendChild(root);

    return root;
  };
})();
