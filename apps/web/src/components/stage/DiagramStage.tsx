import React, { useEffect, useRef, useState } from 'react';
import type { DiagramSpec, HudChip, LessonLegend } from '@diagram-hub/shared';

const SVG_NS = 'http://www.w3.org/2000/svg';

const TONE_FILL: Record<string, string> = {
  green: 'var(--surface)',
  blue: 'var(--surface)',
  violet: 'var(--surface)',
  sand: 'var(--surface)',
  amber: 'var(--surface)',
  red: 'var(--red-tile)',
  neutral: 'var(--surface)'
};

const TONE_HEADER: Record<string, string> = {
  green: 'var(--green-tile)',
  blue: 'var(--blue-tile)',
  violet: 'var(--violet-tile)',
  sand: 'var(--sand)',
  amber: 'var(--amber-tile)',
  red: 'var(--red-soft)',
  neutral: 'var(--card-2)'
};

const TONE_ACCENT: Record<string, string> = {
  green: '#10b981',
  blue: '#3b82f6',
  violet: '#8b5cf6',
  sand: '#06b6d4',
  amber: '#f59e0b',
  red: '#f43f5e',
  neutral: '#64748b'
};

const BADGE_STYLE: Record<string, { bg: string; fg: string; stroke: string }> = {
  green: { bg: 'var(--green)', fg: 'var(--green-ink)', stroke: '#10b981' },
  blue: { bg: 'var(--blue)', fg: 'var(--blue-ink)', stroke: '#3b82f6' },
  violet: { bg: 'var(--violet)', fg: 'var(--violet-ink)', stroke: '#8b5cf6' },
  amber: { bg: 'var(--amber)', fg: 'var(--amber-ink)', stroke: '#f59e0b' },
  red: { bg: 'var(--red-soft)', fg: 'var(--red-ink)', stroke: '#f43f5e' }
};

const PKT_COLORS: Record<string, { fill: string; stroke: string; shape: 'circle' | 'rect' | 'bad' }> = {
  data: { fill: '#3b82f6', stroke: '#ffffff', shape: 'circle' },
  signal: { fill: '#6366f1', stroke: '#ffffff', shape: 'circle' },
  ok: { fill: '#10b981', stroke: '#ffffff', shape: 'circle' },
  warn: { fill: '#f59e0b', stroke: '#ffffff', shape: 'rect' },
  bad: { fill: '#f43f5e', stroke: '#ffffff', shape: 'bad' },
  meta: { fill: '#06b6d4', stroke: '#ffffff', shape: 'circle' }
};

function svgEl(tag: string, attrs: Record<string, string | number> = {}) {
  const node = document.createElementNS(SVG_NS, tag);
  Object.entries(attrs).forEach(([k, v]) => node.setAttribute(k, String(v)));
  return node;
}

function fitSvgText(
  textEl: SVGTextElement,
  maxWidth: number,
  baseSize: number,
  minSize: number
): void {
  if (maxWidth <= 20) return;
  try {
    let size = baseSize;
    textEl.style.fontSize = `${size}px`;
    let len = textEl.getComputedTextLength();
    if (len <= maxWidth) return;

    const target = Math.max(minSize, (baseSize * maxWidth) / len);
    size = Number(target.toFixed(2));
    textEl.style.fontSize = `${size}px`;
    len = textEl.getComputedTextLength();
    if (len <= maxWidth) return;

    const raw = textEl.textContent || '';
    let lo = 1;
    let hi = raw.length;
    while (lo < hi) {
      const mid = Math.ceil((lo + hi) / 2);
      textEl.textContent = `${raw.slice(0, mid)}…`;
      if (textEl.getComputedTextLength() <= maxWidth) lo = mid;
      else hi = mid - 1;
    }
    textEl.textContent = `${raw.slice(0, Math.max(1, lo))}…`;
  } catch {
    // ignore measurement failures
  }
}

interface Particle {
  el: SVGGElement;
  path: SVGPathElement;
  totalLen: number;
  t: number;
  speed: number;
  kind: string;
  fxLayer: SVGGElement;
}

interface DiagramStageProps {
  diagram?: DiagramSpec;
  hud?: HudChip[];
  legend?: LessonLegend[];
  autoStep: boolean;
  onToggleAutoStep: () => void;
  speed: number;
  onCycleSpeed: () => void;
}

/** Mobile-native vertical flow diagram renderer (zero horizontal overflow, 100% readable) */
const MobileDiagramFlow: React.FC<{ diagram?: DiagramSpec }> = ({ diagram }) => {
  if (!diagram) return null;
  const nodes = diagram.nodes || [];
  const banners = diagram.banners || [];
  const wires = diagram.wires || [];

  return (
    <div className="mflow">
      {banners.map((b, i) => (
        <div key={`b-${i}`} className={`mflow__banner mflow__banner--${b.tone}`}>
          <span>{b.label}</span>
        </div>
      ))}

      {nodes.map((n, idx) => {
        const accent = TONE_ACCENT[n.tone] || '#3b82f6';
        const wire = wires[idx];
        return (
          <React.Fragment key={n.id || idx}>
            <article
              className={`mflow__card${n.faded ? ' is-faded' : ''}${n.tone === 'red' ? ' is-red' : ''}`}
              style={{ borderTopColor: accent }}
            >
              <div className="mflow__head">
                <div className="mflow__titles">
                  <h4 className="mflow__title">{n.title}</h4>
                  {n.sub && <p className="mflow__sub">{n.sub}</p>}
                </div>
                {n.badge && (
                  <span className={`chapter chapter--${n.badgeTone || 'blue'}`}>{n.badge}</span>
                )}
              </div>

              {n.lines && n.lines.length > 0 && (
                <ul className="mflow__lines">
                  {n.lines.map((line, lIdx) => (
                    <li key={lIdx}>{line.replace(/^[•·\-]\s*/, '')}</li>
                  ))}
                </ul>
              )}

              {n.chart?.type === 'bars' && (
                <div className="mflow__bars">
                  {n.chart.items.map((it, bIdx) => (
                    <div key={bIdx} className="mflow__bar-row">
                      <div className="mflow__bar-meta">
                        <span>{it.label}</span>
                        <b>{it.value}%</b>
                      </div>
                      <div className="mflow__bar-track">
                        <span
                          style={{
                            width: `${Math.min(100, Math.max(4, it.value))}%`,
                            background: it.color
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {n.chart?.type === 'equity' && (
                <div className="mflow__spark">
                  <svg viewBox="0 0 260 88" preserveAspectRatio="none" className="mflow__spark-svg">
                    {n.chart.series.map((s, sIdx) => {
                      const d = s.points
                        .map((v, pIdx) => {
                          const px = 8 + (pIdx / Math.max(1, s.points.length - 1)) * 244;
                          const py = 10 + ((100 - v) / 100) * 68;
                          return `${pIdx === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
                        })
                        .join(' ');
                      return (
                        <path
                          key={sIdx}
                          d={d}
                          fill="none"
                          stroke={s.color}
                          strokeWidth={s.dashed ? 1.8 : 2.5}
                          strokeDasharray={s.dashed ? '4 4' : undefined}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      );
                    })}
                  </svg>
                  <div className="mflow__spark-legend">
                    {n.chart.series.map((s, sIdx) => (
                      <span key={sIdx}>
                        <i style={{ background: s.color }} />
                        {s.label}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </article>

            {idx < nodes.length - 1 && (
              <div className={`mflow__conn${wire?.style ? ` mflow__conn--${wire.style}` : ''}`}>
                <span className="mflow__arrow" aria-hidden="true">
                  ↓
                </span>
                {wire?.label && <span className="mflow__conn-label">{wire.label}</span>}
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export const DiagramStage: React.FC<DiagramStageProps> = ({
  diagram,
  hud = [],
  legend = [],
  autoStep,
  onToggleAutoStep,
  speed,
  onCycleSpeed
}) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const [animRunning, setAnimRunning] = useState(true);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isFull, setIsFull] = useState(false);
  const [fontsLoaded, setFontsLoaded] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 680px)').matches : false
  );
  const [mobileMode, setMobileMode] = useState<'flow' | 'svg'>('flow');

  const animRef = useRef(animRunning);
  const speedRef = useRef(speed);
  animRef.current = animRunning;
  speedRef.current = speed;

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 680px)');
    const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    setIsMobile(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    let active = true;
    document.fonts?.ready.then(() => {
      if (active) setFontsLoaded((n) => n + 1);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    document.body.classList.toggle('has-full', isFull);
    return () => {
      document.body.classList.remove('has-full');
    };
  }, [isFull]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFull) setIsFull(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isFull]);

  const showMobileFlow = isMobile && mobileMode === 'flow' && !isFull;

  useEffect(() => {
    if (showMobileFlow) return;
    const svg = svgRef.current;
    if (!svg) return;
    svg.innerHTML = '';
    if (!diagram) return;

    const particles: Particle[] = [];

    const defs = svgEl('defs');
    const cardShadow = svgEl('filter', {
      id: 'cardShadow',
      x: '-8%',
      y: '-8%',
      width: '120%',
      height: '124%'
    });
    cardShadow.appendChild(
      svgEl('feDropShadow', {
        dx: '0',
        dy: '4',
        stdDeviation: '4.5',
        'flood-color': '#0f172a',
        'flood-opacity': '0.08'
      })
    );
    defs.appendChild(cardShadow);

    const pktGlow = svgEl('filter', {
      id: 'pktGlow',
      x: '-60%',
      y: '-60%',
      width: '220%',
      height: '220%'
    });
    pktGlow.appendChild(svgEl('feGaussianBlur', { stdDeviation: '2', result: 'blur' }));
    const merge = svgEl('feMerge');
    merge.appendChild(svgEl('feMergeNode', { in: 'blur' }));
    merge.appendChild(svgEl('feMergeNode', { in: 'SourceGraphic' }));
    pktGlow.appendChild(merge);
    defs.appendChild(pktGlow);

    const makeMarker = (id: string, color: string) => {
      const m = svgEl('marker', {
        id,
        viewBox: '0 0 10 10',
        refX: '8.5',
        refY: '5',
        markerWidth: '6.5',
        markerHeight: '6.5',
        orient: 'auto-start-reverse'
      });
      m.appendChild(svgEl('path', { d: 'M 0 1.5 L 9 5 L 0 8.5 z', fill: color }));
      return m;
    };
    defs.appendChild(makeMarker('arr-normal', 'var(--wire)'));
    defs.appendChild(makeMarker('arr-ok', 'var(--green-3)'));
    defs.appendChild(makeMarker('arr-bad', 'var(--red)'));
    defs.appendChild(makeMarker('arr-warn', '#f59e0b'));
    defs.appendChild(makeMarker('arr-muted', 'var(--line-strong)'));
    svg.appendChild(defs);

    const gBanners = svgEl('g');
    const gWires = svgEl('g');
    const gNodes = svgEl('g');
    const gWireLabels = svgEl('g');
    const gPackets = svgEl('g');
    const gFx = svgEl('g') as SVGGElement;
    svg.appendChild(gBanners);
    svg.appendChild(gWires);
    svg.appendChild(gNodes);
    svg.appendChild(gPackets);
    svg.appendChild(gWireLabels);
    svg.appendChild(gFx);

    // 1. Banners / Walls
    (diagram.banners || []).forEach((b) => {
      if (b.type === 'wall') {
        const color = b.tone === 'red' ? 'var(--red)' : 'var(--green-3)';
        gBanners.appendChild(
          svgEl('line', {
            x1: b.x,
            y1: b.y1,
            x2: b.x,
            y2: b.y2,
            stroke: color,
            'stroke-width': 2.2,
            'stroke-dasharray': '7 5'
          })
        );
        const pillY = Math.max(4, b.y1 - 14);
        const pillRect = svgEl('rect', {
          x: b.x - 90,
          y: pillY,
          width: 180,
          height: 22,
          rx: 11,
          fill: b.tone === 'red' ? 'var(--red-soft)' : 'var(--green)',
          stroke: color,
          'stroke-width': 1.3
        });
        gBanners.appendChild(pillRect);

        const txt = svgEl('text', {
          x: b.x,
          y: pillY + 14.5,
          'text-anchor': 'middle',
          class: 'svg-badge-txt',
          fill: b.tone === 'red' ? 'var(--red-ink)' : 'var(--green-ink)'
        }) as SVGTextElement;
        txt.textContent = b.label;
        gBanners.appendChild(txt);

        try {
          const measured = txt.getComputedTextLength();
          const pillW = Math.min(340, Math.max(120, measured + 22));
          const clampedX = Math.max(6, Math.min(814 - pillW, b.x - pillW / 2));
          pillRect.setAttribute('x', clampedX.toFixed(1));
          pillRect.setAttribute('width', pillW.toFixed(1));
          txt.setAttribute('x', (clampedX + pillW / 2).toFixed(1));
        } catch {
          // ignore
        }
      }
    });

    // 2. Wires
    const wireMap: Record<string, SVGPathElement> = {};
    (diagram.wires || []).forEach((w) => {
      const style = w.style || 'normal';
      const markerKey =
        style === 'ok'
          ? 'arr-ok'
          : style === 'bad'
            ? 'arr-bad'
            : style === 'warn'
              ? 'arr-warn'
              : style === 'muted'
                ? 'arr-muted'
                : 'arr-normal';

      const path = svgEl('path', {
        d: w.d,
        class: `wire${style !== 'normal' ? ` wire--${style}` : ''}`,
        'marker-end': `url(#${markerKey})`
      }) as SVGPathElement;
      gWires.appendChild(path);
      wireMap[w.id] = path;

      if (w.label) {
        const lx = w.labelX ?? 410;
        const ly = w.labelY ?? 215;
        const bgRect = svgEl('rect', {
          x: lx - 40,
          y: ly - 10,
          width: 80,
          height: 19,
          rx: 6,
          class: 'svg-label-bg'
        });
        gWireLabels.appendChild(bgRect);

        const lt = svgEl('text', {
          x: lx,
          y: ly + 3.5,
          'text-anchor': 'middle',
          class: 'svg-mono',
          style: 'font-size: 9.8px;'
        }) as SVGTextElement;
        lt.textContent = w.label;
        gWireLabels.appendChild(lt);

        try {
          const measured = lt.getComputedTextLength();
          const lw = Math.min(260, Math.max(48, measured + 14));
          const clampedX = Math.max(4, Math.min(816 - lw, lx - lw / 2));
          const clampedY = Math.max(4, Math.min(410, ly - 10));
          bgRect.setAttribute('x', clampedX.toFixed(1));
          bgRect.setAttribute('y', clampedY.toFixed(1));
          bgRect.setAttribute('width', lw.toFixed(1));
          lt.setAttribute('x', (clampedX + lw / 2).toFixed(1));
          lt.setAttribute('y', (clampedY + 13.5).toFixed(1));
          fitSvgText(lt, lw - 10, 9.8, 8.2);
        } catch {
          // ignore
        }
      }
    });

    // 3. Nodes
    (diagram.nodes || []).forEach((n, nodeIdx) => {
      const accent = TONE_ACCENT[n.tone] || '#3b82f6';
      const clipId = `node-clip-${nodeIdx}`;

      const clip = svgEl('clipPath', { id: clipId });
      clip.appendChild(svgEl('rect', { x: n.x, y: n.y, width: n.w, height: n.h, rx: 13 }));
      defs.appendChild(clip);

      const grp = svgEl('g', {
        class: 'node-box',
        opacity: n.faded ? '0.62' : '1'
      });

      if (n.pulse) {
        grp.appendChild(
          svgEl('rect', {
            x: n.x - 4,
            y: n.y - 4,
            width: n.w + 8,
            height: n.h + 8,
            rx: 15,
            class: 'node-pulse' + (n.pulse === 'bad' ? ' node-pulse--bad' : '')
          })
        );
      }

      const bodyAttrs: Record<string, string | number> = {
        x: n.x,
        y: n.y,
        width: n.w,
        height: n.h,
        rx: 13,
        fill: TONE_FILL[n.tone] || 'var(--surface)',
        class: 'node-rect',
        filter: 'url(#cardShadow)'
      };
      if (n.faded) bodyAttrs['stroke-dasharray'] = '5 4';
      grp.appendChild(svgEl('rect', bodyAttrs));

      const inner = svgEl('g', { 'clip-path': `url(#${clipId})` });
      grp.appendChild(inner);

      const headerH = n.sub ? 48 : 35;
      inner.appendChild(
        svgEl('rect', {
          x: n.x,
          y: n.y,
          width: n.w,
          height: headerH,
          fill: TONE_HEADER[n.tone] || 'var(--card-2)'
        })
      );
      inner.appendChild(
        svgEl('rect', {
          x: n.x + 12,
          y: n.y,
          width: Math.max(20, n.w - 24),
          height: 3,
          rx: 1.5,
          fill: accent
        })
      );
      inner.appendChild(
        svgEl('line', {
          x1: n.x,
          y1: n.y + headerH,
          x2: n.x + n.w,
          y2: n.y + headerH,
          stroke: 'var(--line)',
          'stroke-width': 1
        })
      );

      if (n.badge) {
        const bs = BADGE_STYLE[n.badgeTone || 'blue'] || BADGE_STYLE.blue;
        const badgeRect = svgEl('rect', {
          x: n.x + n.w - 64,
          y: n.y - 11,
          width: 56,
          height: 19,
          rx: 9.5,
          fill: bs.bg,
          stroke: bs.stroke,
          'stroke-width': 1.15
        });
        grp.appendChild(badgeRect);

        const bt = svgEl('text', {
          x: n.x + n.w - 36,
          y: n.y + 1.8,
          'text-anchor': 'middle',
          class: 'svg-badge-txt',
          fill: bs.fg
        }) as SVGTextElement;
        bt.textContent = n.badge;
        grp.appendChild(bt);

        try {
          const measured = bt.getComputedTextLength();
          const bw = Math.min(n.w - 24, Math.max(44, measured + 14));
          const bx = n.x + n.w - bw - 8;
          badgeRect.setAttribute('x', bx.toFixed(1));
          badgeRect.setAttribute('width', bw.toFixed(1));
          bt.setAttribute('x', (bx + bw / 2).toFixed(1));
          fitSvgText(bt, bw - 8, 9.2, 7.8);
        } catch {
          // ignore
        }
      }

      const padX = 11;
      const availW = n.w - padX * 2;

      const titleEl = svgEl('text', { x: n.x + padX, y: n.y + 23, class: 'svg-title' }) as SVGTextElement;
      titleEl.textContent = n.title;
      inner.appendChild(titleEl);
      fitSvgText(titleEl, availW, 12.6, 9.6);

      if (n.sub) {
        const subEl = svgEl('text', { x: n.x + padX, y: n.y + 39, class: 'svg-sub' }) as SVGTextElement;
        subEl.textContent = n.sub;
        inner.appendChild(subEl);
        fitSvgText(subEl, availW, 10.3, 8.6);
      }

      const lines = n.lines || [];
      let contentY = n.y + headerH + 17;
      if (lines.length > 0) {
        const chartReserve = n.chart ? 72 : 8;
        const availH = Math.max(20, n.h - headerH - chartReserve - 10);
        const stepY = Math.min(18, Math.max(13.5, availH / lines.length));
        const baseLineFont = stepY < 15.5 ? 10 : 10.8;

        lines.forEach((line, idx) => {
          const ly = n.y + headerH + 16 + idx * stepY;
          if (ly > n.y + n.h - 6) return;
          const t = svgEl('text', {
            x: n.x + padX,
            y: ly,
            class: 'svg-sub',
            style: `fill: var(--ink-2); font-size: ${baseLineFont}px; font-weight: 500;`
          }) as SVGTextElement;
          t.textContent = line;
          inner.appendChild(t);
          fitSvgText(t, availW, baseLineFont, 8.6);
          contentY = ly + 8;
        });
      }

      if (n.chart) {
        const cx = n.x + 12;
        const cy = Math.max(contentY + 2, n.y + headerH + 10);
        const cw = n.w - 24;
        const ch = n.y + n.h - cy - 10;

        if (ch >= 46) {
          inner.appendChild(
            svgEl('rect', {
              x: cx,
              y: cy,
              width: cw,
              height: ch,
              rx: 7,
              fill: 'var(--surface)',
              stroke: 'var(--line-strong)',
              'stroke-width': 1
            })
          );

          for (let g = 1; g <= 2; g++) {
            const gy = cy + (ch * g) / 3;
            inner.appendChild(
              svgEl('line', {
                x1: cx + 6,
                y1: gy,
                x2: cx + cw - 6,
                y2: gy,
                stroke: 'var(--line)',
                'stroke-width': 1,
                'stroke-dasharray': '3 3'
              })
            );
          }

          if (n.chart.type === 'equity') {
            const padCX = 10;
            const padCY = 12;
            const innerW = cw - padCX * 2;
            const innerH = ch - padCY * 2 - 12;
            const legendSlotW = cw / Math.max(1, n.chart.series.length);

            n.chart.series.forEach((s, sIdx) => {
              const pts = s.points;
              const coords = pts.map((v, i) => {
                const px = cx + padCX + (i / Math.max(1, pts.length - 1)) * innerW;
                const py = cy + padCY + ((100 - v) / 100) * innerH;
                return [px, py];
              });
              const d = coords.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
              const pathAttrs: Record<string, string | number> = {
                d,
                fill: 'none',
                stroke: s.color,
                'stroke-width': s.dashed ? 1.8 : 2.4,
                'stroke-linecap': 'round',
                'stroke-linejoin': 'round'
              };
              if (s.dashed) pathAttrs['stroke-dasharray'] = '4 4';
              const lineEl = svgEl('path', pathAttrs) as SVGPathElement;
              inner.appendChild(lineEl);

              if (!s.dashed) {
                try {
                  const totalLen = lineEl.getTotalLength ? lineEl.getTotalLength() : 260;
                  lineEl.style.strokeDasharray = `${totalLen}`;
                  lineEl.style.strokeDashoffset = `${totalLen}`;
                  lineEl.style.transition = 'stroke-dashoffset 0.9s cubic-bezier(.2,.7,.2,1)';
                  requestAnimationFrame(() => {
                    lineEl.style.strokeDashoffset = '0';
                  });
                } catch {
                  // ignore
                }
              }

              const last = coords[coords.length - 1];
              inner.appendChild(
                svgEl('circle', {
                  cx: last[0],
                  cy: last[1],
                  r: 3.4,
                  fill: s.color,
                  stroke: 'var(--surface)',
                  'stroke-width': 1.4
                })
              );

              const lgX = cx + 8 + sIdx * legendSlotW;
              const lgY = cy + ch - 5;
              inner.appendChild(
                svgEl('line', {
                  x1: lgX,
                  y1: lgY - 3,
                  x2: lgX + 10,
                  y2: lgY - 3,
                  stroke: s.color,
                  'stroke-width': 2.2,
                  ...(s.dashed ? { 'stroke-dasharray': '3 2' } : {})
                })
              );
              const lgT = svgEl('text', {
                x: lgX + 14,
                y: lgY,
                class: 'svg-mono',
                style: 'font-size: 8.8px; fill: var(--muted);'
              }) as SVGTextElement;
              lgT.textContent = s.label;
              inner.appendChild(lgT);
              fitSvgText(lgT, legendSlotW - 20, 8.8, 7.5);
            });
          } else if (n.chart.type === 'bars') {
            const items = n.chart.items;
            const gap = 10;
            const barW = Math.min(38, (cw - 20 - gap * Math.max(0, items.length - 1)) / Math.max(1, items.length));
            const totalW = barW * items.length + gap * Math.max(0, items.length - 1);
            const startX = cx + (cw - totalW) / 2;
            const baseY = cy + ch - 18;
            const maxH = Math.max(12, ch - 30);

            items.forEach((it, idx) => {
              const bh = Math.max(5, (Math.min(100, Math.max(0, it.value)) / 100) * maxH);
              const bx = startX + idx * (barW + gap);
              const by = baseY - bh;

              const rect = svgEl('rect', {
                x: bx,
                y: baseY,
                width: barW,
                height: 0,
                rx: 4,
                fill: it.color,
                stroke: 'var(--ink)',
                'stroke-width': 1
              });
              rect.style.transition = 'all 0.65s cubic-bezier(.2,.7,.2,1)';
              inner.appendChild(rect);
              requestAnimationFrame(() => {
                rect.setAttribute('y', String(by));
                rect.setAttribute('height', String(bh));
              });

              const lbl = svgEl('text', {
                x: bx + barW / 2,
                y: baseY + 12,
                'text-anchor': 'middle',
                class: 'svg-mono',
                style: 'font-size: 9px; fill: var(--muted);'
              }) as SVGTextElement;
              lbl.textContent = it.label;
              inner.appendChild(lbl);
              fitSvgText(lbl, barW + gap - 2, 9, 7.5);
            });
          }
        }
      }

      gNodes.appendChild(grp);
    });

    // 4. Live Animated Glowing Packets
    (diagram.packets || []).forEach((pDef) => {
      const path = wireMap[pDef.wire];
      if (!path) return;
      const totalLen = path.getTotalLength();
      if (!totalLen || totalLen < 1) return;

      const count = pDef.count || 2;
      const spec = PKT_COLORS[pDef.kind] || PKT_COLORS.data;

      for (let i = 0; i < count; i++) {
        const pg = svgEl('g', { filter: 'url(#pktGlow)' }) as SVGGElement;
        if (spec.shape === 'circle') {
          pg.appendChild(
            svgEl('circle', {
              cx: 0,
              cy: 0,
              r: 4.8,
              fill: spec.fill,
              stroke: spec.stroke,
              'stroke-width': 1.4
            })
          );
        } else if (spec.shape === 'rect') {
          pg.appendChild(
            svgEl('rect', {
              x: -4.8,
              y: -4.8,
              width: 9.6,
              height: 9.6,
              rx: 2.8,
              fill: spec.fill,
              stroke: spec.stroke,
              'stroke-width': 1.4
            })
          );
        } else if (spec.shape === 'bad') {
          pg.appendChild(
            svgEl('rect', {
              x: -5.5,
              y: -5.5,
              width: 11,
              height: 11,
              rx: 3,
              fill: spec.fill,
              stroke: spec.stroke,
              'stroke-width': 1.3
            })
          );
          pg.appendChild(
            svgEl('path', {
              d: 'M -2.4 -2.4 L 2.4 2.4 M 2.4 -2.4 L -2.4 2.4',
              stroke: '#ffffff',
              'stroke-width': 1.6,
              'stroke-linecap': 'round'
            })
          );
        }
        gPackets.appendChild(pg);

        particles.push({
          el: pg,
          path,
          totalLen,
          t: i / count,
          speed: pDef.speed || 0.35,
          kind: pDef.kind,
          fxLayer: gFx
        });
      }
    });

    function spawnArrivalFx(fxLayer: SVGGElement, x: number, y: number, kind: string) {
      const color = kind === 'bad' ? 'var(--red)' : kind === 'warn' ? '#e8a33a' : 'var(--green-3)';
      const ring = svgEl('circle', {
        cx: x,
        cy: y,
        r: 4.5,
        fill: 'none',
        stroke: color,
        'stroke-width': 1.8,
        opacity: '0.8'
      });
      fxLayer.appendChild(ring);
      const start = performance.now();
      function stepFx(now: number) {
        const p = (now - start) / 480;
        if (p >= 1) {
          ring.remove();
          return;
        }
        ring.setAttribute('r', (4.5 + p * 11).toFixed(1));
        ring.setAttribute('opacity', (0.8 * (1 - p)).toFixed(2));
        requestAnimationFrame(stepFx);
      }
      requestAnimationFrame(stepFx);
    }

    let rafId = 0;
    let lastTs = 0;
    function tick(ts: number) {
      if (!lastTs) lastTs = ts;
      const dt = Math.min(0.05, (ts - lastTs) / 1000);
      lastTs = ts;

      if (animRef.current) {
        particles.forEach((p) => {
          const prevT = p.t;
          p.t = (p.t + dt * p.speed * speedRef.current) % 1;
          const pt = p.path.getPointAtLength(p.t * p.totalLen);
          p.el.setAttribute('transform', `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`);

          if (p.t < prevT && (p.kind === 'bad' || p.kind === 'ok')) {
            const endPt = p.path.getPointAtLength(p.totalLen);
            spawnArrivalFx(p.fxLayer, endPt.x, endPt.y, p.kind);
          }
        });
      }
      rafId = requestAnimationFrame(tick);
    }
    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [diagram, fontsLoaded, showMobileFlow]);

  return (
    <section className={`card stage${isFull ? ' is-full' : ''}`} aria-label="움직이는 다이어그램 무대">
      <div className="stage__bar">
        <div className="stage__hud">
          {hud.map((chip, idx) => (
            <div key={`${chip.label}-${idx}`} className="chip is-flash" data-level={chip.level}>
              <span className="chip__label">{chip.label}</span>
              <span className="chip__value">{chip.value}</span>
            </div>
          ))}
        </div>

        <div className="stage__tools">
          {isMobile && !isFull && (
            <div className="mflow-switch" role="group" aria-label="모바일 보기 모드">
              <button
                type="button"
                className={`tool${mobileMode === 'flow' ? ' is-on' : ''}`}
                onClick={() => {
                  setMobileMode('flow');
                  setIsZoomed(false);
                }}
              >
                카드 보기
              </button>
              <button
                type="button"
                className={`tool${mobileMode === 'svg' ? ' is-on' : ''}`}
                onClick={() => setMobileMode('svg')}
              >
                도식 보기
              </button>
            </div>
          )}

          {!showMobileFlow && (
            <>
              <button
                type="button"
                id="playPauseBtn"
                className={`tool${!animRunning ? ' is-on' : ''}`}
                onClick={() => setAnimRunning((v) => !v)}
              >
                <span>{animRunning ? '일시정지' : '재생'}</span>
              </button>
              <button
                type="button"
                id="autoStepBtn"
                className={`tool${autoStep ? ' is-on' : ''}`}
                onClick={onToggleAutoStep}
              >
                <span>{autoStep ? '자동진행 중' : '자동진행'}</span>
              </button>
              <button type="button" id="speedBtn" className="tool" onClick={onCycleSpeed}>
                {speed.toFixed(1)}x
              </button>
              <button
                type="button"
                className={`tool tool--mobile-zoom${isZoomed ? ' is-on' : ''}`}
                onClick={() => {
                  setIsZoomed((z) => {
                    if (z && canvasRef.current) {
                      canvasRef.current.scrollLeft = 0;
                      canvasRef.current.scrollTop = 0;
                    }
                    return !z;
                  });
                }}
              >
                {isZoomed ? '화면 맞춤' : '확대 패닝'}
              </button>
            </>
          )}

          <button
            type="button"
            className={`tool tool--expand${isFull ? ' is-on' : ''}`}
            onClick={() => setIsFull((f) => !f)}
            title="전체화면 확대"
            aria-label="전체화면 전환"
          >
            {isFull ? '닫기' : '전체화면'}
          </button>
        </div>
      </div>

      {showMobileFlow ? (
        <div className="stage__mflow">
          <MobileDiagramFlow diagram={diagram} />
        </div>
      ) : (
        <div className={`stage__canvas${isZoomed ? ' is-zoomed' : ''}`} ref={canvasRef}>
          <svg
            ref={svgRef}
            className="stage-svg"
            viewBox="-10 -12 840 454"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="인터랙티브 다이어그램"
          />
        </div>
      )}

      {legend.length > 0 && !showMobileFlow && (
        <div className="stage__legend">
          {legend.map((l, idx) => (
            <span key={`${l.kind}-${idx}`}>
              <i className={`lg lg--${l.kind}`} />
              {l.label}
            </span>
          ))}
        </div>
      )}
    </section>
  );
};
