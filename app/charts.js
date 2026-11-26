// Hearth & Ledger — small SVG charts, drawn from the household's own figures.
// No library, no network: every chart is plain inline SVG built here.
import { CATEGORIES, money0 } from './data.js';

function polar(cx, cy, r, angleDeg) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

function arcPath(cx, cy, r, startAngle, endAngle) {
  const [sx, sy] = polar(cx, cy, r, startAngle);
  const [ex, ey] = polar(cx, cy, r, endAngle);
  const large = endAngle - startAngle > 180 ? 1 : 0;
  return `M ${sx.toFixed(1)} ${sy.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${ex.toFixed(1)} ${ey.toFixed(1)}`;
}

// Donut of spending by category. `spent` maps category id -> dollars.
export function donutChart(spent, size = 220) {
  const total = Object.values(spent).reduce((a, b) => a + b, 0);
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = 34;
  if (total <= 0) {
    return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="No spending recorded"><circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#eee7d6" stroke-width="${inner}"/><text x="${cx}" y="${cy}" text-anchor="middle" font-size="15" fill="#5c6656">No spending</text></svg>`;
  }
  let angle = 0;
  let parts = '';
  for (const c of CATEGORIES) {
    const v = spent[c.id] || 0;
    if (v <= 0) continue;
    const sweep = (v / total) * 360;
    // A hair of gap between slices so each category reads on its own.
    const gap = 1.2;
    parts += `<path d="${arcPath(cx, cy, r, angle + gap / 2, angle + sweep - gap / 2)}" fill="none" stroke="${c.color}" stroke-width="${inner}"><title>${c.label}: ${money0(v)}</title></path>`;
    angle += sweep;
  }
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Spending by category, total ${money0(total)}">${parts}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="13" fill="#5c6656">Spent</text><text x="${cx}" y="${cy + 18}" text-anchor="middle" font-size="19" font-weight="700" fill="#22301f">${money0(total)}</text></svg>`;
}

// Grouped bars: income vs spending for each month in `rows`
// rows: [{ label, income, spent }]
export function monthBars(rows, width = 640, height = 260) {
  const max = Math.max(1, ...rows.flatMap(r => [r.income, r.spent]));
  const padL = 46, padB = 26, padT = 12;
  const plotW = width - padL - 8, plotH = height - padT - padB;
  const groupW = plotW / rows.length;
  const barW = Math.min(30, (groupW - 18) / 2);
  let bars = '';
  let labels = '';
  rows.forEach((r, i) => {
    const x0 = padL + i * groupW + (groupW - barW * 2 - 6) / 2;
    const hIn = (r.income / max) * plotH;
    const hOut = (r.spent / max) * plotH;
    bars += `<rect x="${x0.toFixed(1)}" y="${(padT + plotH - hIn).toFixed(1)}" width="${barW}" height="${hIn.toFixed(1)}" rx="3" fill="#2e6b34"><title>${r.label} income ${money0(r.income)}</title></rect>`;
    bars += `<rect x="${(x0 + barW + 6).toFixed(1)}" y="${(padT + plotH - hOut).toFixed(1)}" width="${barW}" height="${hOut.toFixed(1)}" rx="3" fill="#c96f3f"><title>${r.label} spending ${money0(r.spent)}</title></rect>`;
    labels += `<text x="${(padL + i * groupW + groupW / 2).toFixed(1)}" y="${(height - 8).toFixed(1)}" text-anchor="middle" font-size="12" fill="#5c6656">${r.label}</text>`;
  });
  const grid = [0.5, 1].map(f => {
    const y = padT + plotH * (1 - f);
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${width - 8}" y2="${y.toFixed(1)}" stroke="#e4dccb" stroke-width="1"/><text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#5c6656">${money0(max * f)}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="Income versus spending by month">${grid}${bars}<line x1="${padL}" y1="${padT + plotH}" x2="${width - 8}" y2="${padT + plotH}" stroke="#cfc6ae" stroke-width="1"/>${labels}</svg>`;
}
