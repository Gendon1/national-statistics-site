// Small SVG charts, drawn by hand so the site needs no chart library:
// every chart is a string of SVG the views drop into the page. Colours
// come from the site palette: deep teal for the main series, amber for the
// comparison, slate for axes and labels.

export const PALETTE = {
  teal: '#0f766e',
  tealLight: '#99d5cf',
  amber: '#d97706',
  amberLight: '#fcd9a0',
  slate: '#475569',
  faint: '#e2e8f0',
  ink: '#0f172a',
};

function esc(text) {
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

// A line chart with labelled axes, gridlines and a dot on each year.
export function lineChart({ labels, values, width = 640, height = 260, color = PALETTE.teal, unit = '', decimals = 1 }) {
  const padL = 52;
  const padR = 14;
  const padT = 14;
  const padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const low = min - span * 0.12;
  const high = max + span * 0.12;
  const x = (i) => padL + (i / (values.length - 1)) * innerW;
  const y = (v) => padT + (1 - (v - low) / (high - low)) * innerH;
  const ticks = 4;
  let grid = '';
  for (let t = 0; t <= ticks; t++) {
    const v = low + ((high - low) * t) / ticks;
    const gy = y(v);
    grid += `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" stroke="${PALETTE.faint}" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="${PALETTE.slate}">${v.toFixed(decimals)}</text>`;
  }
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const dots = values.map((v, i) =>
    `<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="#ffffff" stroke="${color}" stroke-width="2"/>`).join('');
  const xlabels = labels.map((lab, i) =>
    (i % 2 === 0 || i === labels.length - 1)
      ? `<text x="${x(i)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${PALETTE.slate}">${esc(lab)}</text>`
      : '').join('');
  const last = values[values.length - 1];
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Line chart, latest value ${last.toFixed(decimals)} ${esc(unit)}" style="width:100%;height:auto;display:block">` +
    grid +
    `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>` +
    dots + xlabels + `</svg>`;
}

// A vertical bar chart, one bar per label, value shown above each bar.
export function barChart({ labels, values, width = 640, height = 280, color = PALETTE.teal, decimals = 0, unit = '' }) {
  const padL = 52;
  const padR = 10;
  const padT = 24;
  const padB = 30;
  const innerW = width - padL - padR;
  const innerH = height - padT - padB;
  const max = Math.max(...values) * 1.12 || 1;
  const slot = innerW / values.length;
  const barW = Math.min(46, slot * 0.62);
  let bars = '';
  values.forEach((v, i) => {
    const h = (v / max) * innerH;
    const bx = padL + i * slot + (slot - barW) / 2;
    const by = padT + innerH - h;
    bars += `<rect x="${bx.toFixed(1)}" y="${by.toFixed(1)}" width="${barW}" height="${h.toFixed(1)}" rx="3" fill="${color}"/>` +
      `<text x="${(bx + barW / 2).toFixed(1)}" y="${(by - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="600" fill="${PALETTE.ink}">${v.toFixed(decimals)}</text>` +
      `<text x="${(bx + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" font-size="11" fill="${PALETTE.slate}">${esc(labels[i])}</text>`;
  });
  const grid = [0, 0.5, 1].map((f) => {
    const gy = padT + innerH - f * innerH;
    return `<line x1="${padL}" y1="${gy}" x2="${width - padR}" y2="${gy}" stroke="${PALETTE.faint}" stroke-width="1"/>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Bar chart, ${esc(unit)}" style="width:100%;height:auto;display:block">` +
    grid + bars + `</svg>`;
}

// A donut chart with a legend; slices are drawn as SVG arcs.
export function donutChart({ items, size = 260, hole = 0.62 }) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 6;
  const total = items.reduce((a, b) => a + b.value, 0);
  let angle = -Math.PI / 2;
  const colors = [PALETTE.teal, PALETTE.amber, '#2563eb', '#7c3aed', '#0891b2', '#65a30d'];
  let paths = '';
  items.forEach((item, i) => {
    const frac = item.value / total;
    const a0 = angle;
    const a1 = angle + frac * Math.PI * 2;
    angle = a1;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const ir = r * hole;
    const xi1 = cx + ir * Math.cos(a1);
    const yi1 = cy + ir * Math.sin(a1);
    const xi0 = cx + ir * Math.cos(a0);
    const yi0 = cy + ir * Math.sin(a0);
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${xi1.toFixed(1)} ${yi1.toFixed(1)} A ${ir.toFixed(1)} ${ir.toFixed(1)} 0 ${large} 0 ${xi0.toFixed(1)} ${yi0.toFixed(1)} Z" fill="${colors[i % colors.length]}"/>`;
  });
  const legend = items.map((item, i) =>
    `<div class="legend-row"><span class="legend-swatch" style="background:${colors[i % colors.length]}"></span>` +
    `<span>${esc(item.label)}</span><strong>${item.value.toFixed(1)}%</strong></div>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" role="img" aria-label="Donut chart" style="width:${size}px;max-width:100%;height:auto;display:block">` +
    paths +
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="26" font-weight="700" fill="${PALETTE.ink}">${total.toFixed(0)}%</text>` +
    `<text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="12" fill="${PALETTE.slate}">of total</text></svg>` +
    `<div class="legend">${legend}</div></div>`;
}

// An age pyramid: male bars to the left, female bars to the right.
export function pyramidChart({ groups, width = 640, height = 460 }) {
  const padT = 8;
  const padB = 30;
  const rowH = (height - padT - padB) / groups.length;
  const max = Math.max(...groups.flatMap((g) => [g.male, g.female]));
  const gap = 22; // white gutter in the middle, where the age labels sit
  const half = width / 2 - 34 - gap;
  let rows = '';
  groups.forEach((g, i) => {
    const y = padT + i * rowH;
    const barH = rowH * 0.72;
    const mw = (g.male / max) * half;
    const fw = (g.female / max) * half;
    rows += `<rect x="${(width / 2 - gap - mw).toFixed(1)}" y="${y.toFixed(1)}" width="${mw.toFixed(1)}" height="${barH.toFixed(1)}" rx="2" fill="${PALETTE.teal}"/>` +
      `<rect x="${(width / 2 + gap).toFixed(1)}" y="${y.toFixed(1)}" width="${fw.toFixed(1)}" height="${barH.toFixed(1)}" rx="2" fill="${PALETTE.amber}"/>` +
      `<text x="${width / 2}" y="${(y + barH / 2 + 4).toFixed(1)}" text-anchor="middle" font-size="11" fill="${PALETTE.ink}">${esc(g.group)}</text>`;
  });
  const head = `<text x="${width / 4}" y="${height - 8}" text-anchor="middle" font-size="12" font-weight="600" fill="${PALETTE.teal}">Male</text>` +
    `<text x="${(width * 3) / 4}" y="${height - 8}" text-anchor="middle" font-size="12" font-weight="600" fill="${PALETTE.amber}">Female</text>`;
  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Population pyramid, thousands of people by age group" style="width:100%;height:auto;display:block">` +
    rows + head + `</svg>`;
}

// A horizontal bar list used for enrolment and other rates out of 100.
export function rateBars({ items, color = PALETTE.teal }) {
  return items.map((item) =>
    `<div class="rate-row"><div class="rate-label">${esc(item.label)}</div>` +
    `<div class="rate-track"><div class="rate-fill" style="width:${item.value}%;background:${color}"></div></div>` +
    `<div class="rate-value">${item.value.toFixed(1)}%</div></div>`).join('');
}
