// charts.js — small canvas chart helpers for NaijaStats. No libraries: plain canvas 2D.
// Every chart draws from the series passed in, with axis labels and values drawn on the canvas.

const GREEN = "#0b3d2e";
const GREEN2 = "#14563f";
const GOLD = "#e8a317";
const MUTED = "#5c6b62";
const GRID = "#e7e1cf";

/** Size a canvas to its CSS box at the device pixel ratio and return the 2d context. */
export function setupCanvas(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = Math.max(1, Math.round(w * dpr));
  canvas.height = Math.max(1, Math.round(h * dpr));
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function niceMax(value) {
  if (value <= 0) return 1;
  const pow = Math.pow(10, Math.floor(Math.log10(value)));
  const n = value / pow;
  const nice = n <= 1 ? 1 : n <= 2 ? 2 : n <= 3 ? 3 : n <= 5 ? 5 : 10;
  return nice * pow;
}

/** A line chart with labelled points. series: { points: [{year, value}], unit } */
export function drawLineChart(canvas, series) {
  const { ctx, w, h } = setupCanvas(canvas);
  const padL = 44, padR = 14, padT = 18, padB = 30;
  const values = series.points.map((p) => p.value);
  const min = Math.min(0, ...values);
  const max = niceMax(Math.max(...values));
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const x = (i) => padL + (i / (series.points.length - 1)) * plotW;
  const y = (v) => padT + (1 - (v - min) / (max - min)) * plotH;

  ctx.font = "12px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  ctx.fillStyle = MUTED;
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  // gridlines + y labels
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4;
    const gy = y(v);
    ctx.beginPath();
    ctx.moveTo(padL, gy);
    ctx.lineTo(w - padR, gy);
    ctx.stroke();
    ctx.textAlign = "right";
    ctx.fillText(String(Math.round(v * 10) / 10), padL - 8, gy + 4);
  }
  // line
  ctx.beginPath();
  series.points.forEach((p, i) => {
    if (i === 0) ctx.moveTo(x(i), y(p.value));
    else ctx.lineTo(x(i), y(p.value));
  });
  ctx.strokeStyle = GREEN2;
  ctx.lineWidth = 2.5;
  ctx.stroke();
  // points + value labels
  series.points.forEach((p, i) => {
    ctx.beginPath();
    ctx.arc(x(i), y(p.value), 4, 0, Math.PI * 2);
    ctx.fillStyle = GOLD;
    ctx.fill();
    ctx.strokeStyle = GREEN;
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.fillStyle = GREEN;
    ctx.textAlign = "center";
    ctx.fillText(String(p.value), x(i), y(p.value) - 10);
    ctx.fillStyle = MUTED;
    ctx.fillText(p.year, x(i), h - 10);
  });
}

/** A vertical bar chart. Negative values draw below the zero line. */
export function drawBarChart(canvas, series) {
  const { ctx, w, h } = setupCanvas(canvas);
  const padL = 44, padR = 14, padT = 22, padB = 30;
  const values = series.points.map((p) => p.value);
  const min = Math.min(0, ...values);
  const max = niceMax(Math.max(...values));
  const plotW = w - padL - padR;
  const plotH = h - padT - padB;
  const slot = plotW / series.points.length;
  const barW = Math.min(46, slot * 0.6);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * plotH;

  ctx.font = "12px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  ctx.fillStyle = MUTED;
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  for (let g = 0; g <= 4; g++) {
    const v = min + ((max - min) * g) / 4;
    const gy = y(v);
    ctx.beginPath();
    ctx.moveTo(padL, gy);
    ctx.lineTo(w - padR, gy);
    ctx.stroke();
    ctx.textAlign = "right";
    ctx.fillText(String(Math.round(v * 10) / 10), padL - 8, gy + 4);
  }
  // zero line
  ctx.strokeStyle = "#b9b29a";
  ctx.beginPath();
  ctx.moveTo(padL, y(0));
  ctx.lineTo(w - padR, y(0));
  ctx.stroke();

  series.points.forEach((p, i) => {
    const cx = padL + slot * i + slot / 2;
    const top = Math.min(y(p.value), y(0));
    const height = Math.abs(y(p.value) - y(0));
    ctx.fillStyle = p.value < 0 ? "#b3402e" : i % 2 === 0 ? GREEN2 : GOLD;
    ctx.fillRect(cx - barW / 2, top, barW, Math.max(1, height));
    ctx.fillStyle = GREEN;
    ctx.textAlign = "center";
    ctx.fillText(String(p.value) + (series.unit === "% per year" ? "%" : ""), cx, p.value < 0 ? y(p.value) + 16 : top - 6);
    ctx.fillStyle = MUTED;
    ctx.fillText(p.year, cx, h - 10);
  });
}

/** A horizontal bar list rendered as HTML (see views.js) needs no canvas;
 *  this draws a simple donut for a share breakdown on a canvas. */
export function drawDonut(canvas, rows) {
  const { ctx, w, h } = setupCanvas(canvas);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) / 2 - 14;
  const total = rows.reduce((s, row) => s + row.value, 0);
  const palette = ["#0b3d2e", "#14563f", "#e8a317", "#c98a12", "#7fb069", "#5c6b62", "#d9c98a"];
  let angle = -Math.PI / 2;
  rows.forEach((row, i) => {
    const sweep = (row.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, angle, angle + sweep);
    ctx.closePath();
    ctx.fillStyle = palette[i % palette.length];
    ctx.fill();
    angle += sweep;
  });
  // hole
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.58, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.fillStyle = GREEN;
  ctx.font = "bold 20px Georgia, 'Times New Roman', serif";
  ctx.textAlign = "center";
  ctx.fillText("100%", cx, cy - 2);
  ctx.font = "12px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
  ctx.fillStyle = MUTED;
  ctx.fillText("of GDP", cx, cy + 16);
}
