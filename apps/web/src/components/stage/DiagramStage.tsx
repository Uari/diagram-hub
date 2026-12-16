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

  const animRef = useRef(animRunning);
  const speedRef = useRef(speed);
  animRef.current = animRunning;
  speedRef.current = speed;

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

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    svg.innerHTML = '';
    if (!diagram) return;

    const particles: Particle[] = [];

    const defs = svgEl('defs');
    const cardShadow = svgEl('filter', {
      id: 'cardShadow',
      x: '-10%',
      y: '-10%',
      width: '125%',
      height: '130%'
    });
    cardShadow.appendChild(
      svgEl('feDropShadow', {
        dx: '0',
        dy: '6',
        stdDeviation: '6',
        'flood-color': '#0f172a',
        'flood-opacity': '0.10'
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
    pktGlow.appendChild(svgEl('feGaussianBlur', { stdDeviation: '2.4', result: 'blur' }));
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
    const gPackets = svgEl('g');
    const gFx = svgEl('g') as SVGGElement;
    svg.appendChild(gBanners);
    svg.appendChild(gWires);
    svg.appendChild(gNodes);
    svg.appendChild(gPackets);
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
            'stroke-width': 2.5,
            'stroke-dasharray': '7 5'
          })
        );
        const pillW = Math.max(150, b.label.length * 8.2);
        gBanners.appendChild(
          svgEl('rect', {
            x: b.x - pillW / 2,
            y: b.y1 - 14,
            width: pillW,
            height: 22,
            rx: 11,
            fill: b.tone === 'red' ? 'var(--red-soft)' : 'var(--green)',
            stroke: color,
            'stroke-width': 1.4
          })
        );
        const txt = svgEl('text', {
          x: b.x,
          y: b.y1 + 1,
          'text-anchor': 'middle',
          class: 'svg-badge-txt',
          fill: b.tone === 'red' ? 'var(--red-ink)' : 'var(--green-ink)'
        });
        txt.textContent = b.label;
        gBanners.appendChild(txt);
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
        const lw = Math.max(66, w.label.length * 8.2 + 14);
        const lx = w.labelX || 0;
        const ly = w.labelY || 0;
        gWires.appendChild(
          svgEl('rect', {
            x: lx - lw / 2,
            y: ly - 10,
            width: lw,
            height: 19,
            rx: 6,
            class: 'svg-label-bg'
          })
        );
        const lt = svgEl('text', {
          x: lx,
          y: ly + 3.5,
          'text-anchor': 'middle',
          class: 'svg-mono',
          style: 'font-size: 9.8px;'
        });
        lt.textContent = w.label;
        gWires.appendChild(lt);
      }
    });

    // 3. Nodes
    (diagram.nodes || []).forEach((n) => {
      const accent = TONE_ACCENT[n.tone] || '#3b82f6';
      const grp = svgEl('g', {
        class: 'node-box',
        opacity: n.faded ? '0.60' : '1'
      });

      if (n.pulse) {
        grp.appendChild(
          svgEl('rect', {
            x: n.x - 5,
            y: n.y - 5,
            width: n.w + 10,
            height: n.h + 10,
            rx: 16,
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

      const headerH = n.sub ? 50 : 36;
      grp.appendChild(
        svgEl('path', {
          d: `M ${n.x + 13} ${n.y} H ${n.x + n.w - 13} Q ${n.x + n.w} ${n.y} ${n.x + n.w} ${n.y + 13} V ${n.y + headerH} H ${n.x} V ${n.y + 13} Q ${n.x} ${n.y} ${n.x + 13} ${n.y} Z`,
          fill: TONE_HEADER[n.tone] || 'var(--card-2)'
        })
      );
      grp.appendChild(
        svgEl('rect', {
          x: n.x + 14,
          y: n.y,
          width: n.w - 28,
          height: 3,
          rx: 1.5,
          fill: accent
        })
      );
      grp.appendChild(
        svgEl('line', {
          x1: n.x + 1,
          y1: n.y + headerH,
          x2: n.x + n.w - 1,
          y2: n.y + headerH,
          stroke: 'var(--line)',
          'stroke-width': 1
        })
      );

      const titleEl = svgEl('text', { x: n.x + 13, y: n.y + 23, class: 'svg-title' });
      titleEl.textContent = n.title;
      grp.appendChild(titleEl);

      if (n.sub) {
        const subEl = svgEl('text', { x: n.x + 13, y: n.y + 40, class: 'svg-sub' });
        subEl.textContent = n.sub;
        grp.appendChild(subEl);
      }

      if (n.badge) {
        const bs = BADGE_STYLE[n.badgeTone || 'blue'] || BADGE_STYLE.blue;
        const bw = Math.max(54, n.badge.length * 7.5 + 16);
        const bx = n.x + n.w - bw - 8;
        const by = n.y - 10;
        grp.appendChild(
          svgEl('rect', {
            x: bx,
            y: by,
            width: bw,
            height: 20,
            rx: 10,
            fill: bs.bg,
            stroke: bs.stroke,
            'stroke-width': 1.2
          })
        );
        const bt = svgEl('text', {
          x: bx + bw / 2,
          y: by + 13.5,
          'text-anchor': 'middle',
          class: 'svg-badge-txt',
          fill: bs.fg
        });
        bt.textContent = n.badge;
        grp.appendChild(bt);
      }

      let contentY = n.y + headerH + 20;
      (n.lines || []).forEach((line) => {
        const t = svgEl('text', {
          x: n.x + 12,
          y: contentY,
          class: 'svg-sub',
          style: 'fill: var(--ink-2); font-size: 11px; font-weight: 500;'
        });
        t.textContent = line;
        grp.appendChild(t);
        contentY += 18;
      });

      if (n.chart) {
        const cx = n.x + 14;
        const cy = Math.max(contentY + 2, n.y + headerH + 14);
        const cw = n.w - 28;
        const ch = n.y + n.h - cy - 14;

        if (ch >= 52) {
          grp.appendChild(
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
            grp.appendChild(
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
            const padX = 12;
            const padY = 14;
            const innerW = cw - padX * 2;
            const innerH = ch - padY * 2 - 12;

            n.chart.series.forEach((s, sIdx) => {
              const pts = s.points;
              const coords = pts.map((v, i) => {
                const px = cx + padX + (i / (pts.length - 1)) * innerW;
                const py = cy + padY + ((100 - v) / 100) * innerH;
                return [px, py];
              });
              const d = coords.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
              const pathAttrs: Record<string, string | number> = {
                d,
                fill: 'none',
                stroke: s.color,
                'stroke-width': s.dashed ? 1.8 : 2.6,
                'stroke-linecap': 'round',
                'stroke-linejoin': 'round'
              };
              if (s.dashed) pathAttrs['stroke-dasharray'] = '4 4';
              const lineEl = svgEl('path', pathAttrs) as SVGPathElement;
              grp.appendChild(lineEl);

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
              grp.appendChild(
                svgEl('circle', {
                  cx: last[0],
                  cy: last[1],
                  r: 3.6,
                  fill: s.color,
                  stroke: 'var(--surface)',
                  'stroke-width': 1.4
                })
              );

              const lgX = cx + 10 + sIdx * 92;
              const lgY = cy + ch - 6;
              grp.appendChild(
                svgEl('line', {
                  x1: lgX,
                  y1: lgY - 3,
                  x2: lgX + 12,
                  y2: lgY - 3,
                  stroke: s.color,
                  'stroke-width': 2.2,
                  ...(s.dashed ? { 'stroke-dasharray': '3 2' } : {})
                })
              );
              const lgT = svgEl('text', {
                x: lgX + 16,
                y: lgY,
                class: 'svg-mono',
                style: 'font-size: 9px; fill: var(--muted);'
              });
              lgT.textContent = s.label;
              grp.appendChild(lgT);
            });
          } else if (n.chart.type === 'bars') {
            const items = n.chart.items;
            const gap = 12;
            const barW = Math.min(40, (cw - 24 - gap * (items.length - 1)) / items.length);
            const totalW = barW * items.length + gap * (items.length - 1);
            const startX = cx + (cw - totalW) / 2;
            const baseY = cy + ch - 20;
            const maxH = ch - 34;

            items.forEach((it, idx) => {
              const bh = Math.max(6, (it.value / 100) * maxH);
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
                'stroke-width': 1.2
              });
              rect.style.transition = 'all 0.65s cubic-bezier(.2,.7,.2,1)';
              grp.appendChild(rect);
              requestAnimationFrame(() => {
                rect.setAttribute('y', String(by));
                rect.setAttribute('height', String(bh));
              });

              const lbl = svgEl('text', {
                x: bx + barW / 2,
                y: baseY + 13,
                'text-anchor': 'middle',
                class: 'svg-mono',
                style: 'font-size: 9.5px; fill: var(--muted);'
              });
              lbl.textContent = it.label;
              grp.appendChild(lbl);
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
              r: 5.2,
              fill: spec.fill,
              stroke: spec.stroke,
              'stroke-width': 1.5
            })
          );
        } else if (spec.shape === 'rect') {
          pg.appendChild(
            svgEl('rect', {
              x: -5.2,
              y: -5.2,
              width: 10.4,
              height: 10.4,
              rx: 3,
              fill: spec.fill,
              stroke: spec.stroke,
              'stroke-width': 1.4
            })
          );
        } else if (spec.shape === 'bad') {
          pg.appendChild(
            svgEl('rect', {
              x: -6,
              y: -6,
              width: 12,
              height: 12,
              rx: 3.5,
              fill: spec.fill,
              stroke: spec.stroke,
              'stroke-width': 1.4
            })
          );
          pg.appendChild(
            svgEl('path', {
              d: 'M -2.6 -2.6 L 2.6 2.6 M 2.6 -2.6 L -2.6 2.6',
              stroke: '#ffffff',
              'stroke-width': 1.7,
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
        r: 5,
        fill: 'none',
        stroke: color,
        'stroke-width': 2,
        opacity: '0.85'
      });
      fxLayer.appendChild(ring);
      const start = performance.now();
      function stepFx(now: number) {
        const p = (now - start) / 480;
        if (p >= 1) {
          ring.remove();
          return;
        }
        ring.setAttribute('r', (5 + p * 12).toFixed(1));
        ring.setAttribute('opacity', (0.85 * (1 - p)).toFixed(2));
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
  }, [diagram]);

  return (
    <section className={`card stage${isFull ? ' is-full' : ''}`} aria-label="움직이는 다이어그램 무대">
      <div className="stage__hud">
        {hud.map((chip, idx) => (
          <div key={`${chip.label}-${idx}`} className="chip is-flash" data-level={chip.level}>
            <span className="chip__label">{chip.label}</span>
            <span className="chip__value">{chip.value}</span>
          </div>
        ))}
      </div>

      <div className="stage__tools">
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
          {isZoomed ? '화면 맞춤' : '확대 보기'}
        </button>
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

      <div className={`stage__canvas${isZoomed ? ' is-zoomed' : ''}`} ref={canvasRef}>
        <svg ref={svgRef} className="stage-svg" viewBox="0 0 820 430" width="820" height="430" role="img" aria-label="인터랙티브 다이어그램" />
      </div>

      <div className="stage__legend">
        {legend.map((l, idx) => (
          <span key={`${l.kind}-${idx}`}>
            <i className={`lg lg--${l.kind}`} />
            {l.label}
          </span>
        ))}
      </div>
    </section>
  );
};
