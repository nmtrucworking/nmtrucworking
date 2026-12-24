'use client';

import React, { useEffect, useRef } from 'react';

export type SculptureMode = 'icosa' | 'torus' | 'lattice';

interface LuxuryGoldSculptureProps {
  mode?: SculptureMode;
  className?: string;
}

type Vec3 = [number, number, number];

// Form 1: Golden Ratio Icosahedron
const PHI = (1 + Math.sqrt(5)) / 2;
const ICOSA_VERTS: Vec3[] = [
  [-1, PHI, 0], [1, PHI, 0], [-1, -PHI, 0], [1, -PHI, 0],
  [0, -1, PHI], [0, 1, PHI], [0, -1, -PHI], [0, 1, -PHI],
  [PHI, 0, -1], [PHI, 0, 1], [-PHI, 0, -1], [-PHI, 0, 1],
].map(([x, y, z]) => {
  const len = Math.hypot(x, y, z);
  return [x / len, y / len, z / len];
});

const ICOSA_EDGES: [number, number][] = [];
for (let i = 0; i < ICOSA_VERTS.length; i++) {
  for (let j = i + 1; j < ICOSA_VERTS.length; j++) {
    const d = Math.hypot(
      ICOSA_VERTS[i][0] - ICOSA_VERTS[j][0],
      ICOSA_VERTS[i][1] - ICOSA_VERTS[j][1],
      ICOSA_VERTS[i][2] - ICOSA_VERTS[j][2]
    );
    if (d < 1.15) ICOSA_EDGES.push([i, j]);
  }
}

// Form 2: Parametric 3D Torus Knot (p=2, q=3)
const TORUS_STEPS = 72;
const TORUS_VERTS: Vec3[] = Array.from({ length: TORUS_STEPS }, (_, i) => {
  const t = (i / TORUS_STEPS) * Math.PI * 2;
  const r = Math.cos(3 * t) + 2;
  const x = (r * Math.cos(2 * t)) / 3.2;
  const y = (r * Math.sin(2 * t)) / 3.2;
  const z = -Math.sin(3 * t) / 2.2;
  return [x, y, z];
});

// Form 3: Architectural Geodesic Sphere Lattice
const LATTICE_RINGS = 6;
const LATTICE_SEGS = 14;
const LATTICE_VERTS: Vec3[] = [];
const LATTICE_EDGES: [number, number][] = [];
for (let r = 1; r < LATTICE_RINGS; r++) {
  const phi = (r / LATTICE_RINGS) * Math.PI;
  for (let s = 0; s < LATTICE_SEGS; s++) {
    const theta = (s / LATTICE_SEGS) * Math.PI * 2;
    LATTICE_VERTS.push([
      Math.sin(phi) * Math.cos(theta) * 0.96,
      Math.cos(phi) * 0.96,
      Math.sin(phi) * Math.sin(theta) * 0.96,
    ]);
  }
}
for (let r = 0; r < LATTICE_RINGS - 1; r++) {
  for (let s = 0; s < LATTICE_SEGS; s++) {
    const idx = r * LATTICE_SEGS + s;
    const nextS = r * LATTICE_SEGS + ((s + 1) % LATTICE_SEGS);
    LATTICE_EDGES.push([idx, nextS]);
    if (r < LATTICE_RINGS - 2) {
      LATTICE_EDGES.push([idx, (r + 1) * LATTICE_SEGS + s]);
    }
  }
}

function rotatePoint([x, y, z]: Vec3, rx: number, ry: number): Vec3 {
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = x * cosY - z * sinY;
  const z1 = x * sinY + z * cosY;

  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;

  return [x1, y2, z2];
}

export function LuxuryGoldSculpture({
  mode = 'icosa',
  className = '',
}: LuxuryGoldSculptureProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<SculptureMode>(mode);
  modeRef.current = mode;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    let targetMouseX = 0;
    let targetMouseY = 0;
    let currentMouseX = 0;
    let currentMouseY = 0;

    // Interactive drag-to-spin with momentum
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let spinVelX = 0;
    let spinVelY = 0;
    let dragRotX = 0;
    let dragRotY = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
      if (isDragging) {
        const dx = e.clientX - lastX;
        const dy = e.clientY - lastY;
        spinVelY = dx * 0.008;
        spinVelX = dy * 0.008;
        dragRotY += spinVelY;
        dragRotX += spinVelX;
        lastX = e.clientX;
        lastY = e.clientY;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp);

    let rafId = 0;
    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      currentMouseX += (targetMouseX - currentMouseX) * 0.06;
      currentMouseY += (targetMouseY - currentMouseY) * 0.06;

      if (!isDragging) {
        dragRotX += spinVelX;
        dragRotY += spinVelY;
        spinVelX *= 0.94;
        spinVelY *= 0.94;
      }

      if (!reduceMotion) {
        angle += 0.0045;
      }

      const rx = 0.35 + currentMouseY * 0.45 + dragRotX;
      const ry = angle + currentMouseX * 0.65 + dragRotY;

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.36;
      const fov = 3.1;

      // Ambient warm champagne glow
      const glow = ctx.createRadialGradient(cx, cy, radius * 0.05, cx, cy, radius * 1.35);
      glow.addColorStop(0, 'rgba(212, 175, 106, 0.16)');
      glow.addColorStop(0.55, 'rgba(212, 175, 106, 0.04)');
      glow.addColorStop(1, 'rgba(212, 175, 106, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const project = (v: Vec3) => {
        const [x, y, z] = rotatePoint(v, rx, ry);
        const scale = fov / (fov - z);
        return { x: cx + x * radius * scale, y: cy + y * radius * scale, z };
      };

      const activeMode = modeRef.current;

      if (activeMode === 'icosa') {
        const pts = ICOSA_VERTS.map(project);
        const sorted = ICOSA_EDGES.map(([a, b]) => ({
          a: pts[a],
          b: pts[b],
          avgZ: (pts[a].z + pts[b].z) * 0.5,
        })).sort((e1, e2) => e1.avgZ - e2.avgZ);

        for (const e of sorted) {
          const depth = (e.avgZ + 1) * 0.5;
          ctx.beginPath();
          ctx.moveTo(e.a.x, e.a.y);
          ctx.lineTo(e.b.x, e.b.y);
          ctx.strokeStyle = `rgba(212, 175, 106, ${(0.1 + depth * 0.5).toFixed(3)})`;
          ctx.lineWidth = 0.75 + depth * 0.9;
          ctx.stroke();
        }

        for (const p of pts) {
          const depth = (p.z + 1) * 0.5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 1.4 + depth * 2.2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(242, 217, 160, ${(0.25 + depth * 0.72).toFixed(3)})`;
          ctx.fill();
        }
      } else if (activeMode === 'torus') {
        const pts = TORUS_VERTS.map(project);
        for (let i = 0; i < pts.length; i++) {
          const a = pts[i];
          const b = pts[(i + 1) % pts.length];
          const depth = ((a.z + b.z) * 0.5 + 1) * 0.5;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(212, 175, 106, ${(0.14 + depth * 0.65).toFixed(3)})`;
          ctx.lineWidth = 1.1 + depth * 1.4;
          ctx.stroke();

          if (i % 3 === 0) {
            ctx.beginPath();
            ctx.arc(a.x, a.y, 1.2 + depth * 1.8, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(242, 217, 160, ${(0.3 + depth * 0.65).toFixed(3)})`;
            ctx.fill();
          }
        }
      } else {
        const pts = LATTICE_VERTS.map(project);
        for (const [ia, ib] of LATTICE_EDGES) {
          const a = pts[ia];
          const b = pts[ib];
          const depth = ((a.z + b.z) * 0.5 + 1) * 0.5;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(212, 175, 106, ${(0.07 + depth * 0.4).toFixed(3)})`;
          ctx.lineWidth = 0.6 + depth * 0.65;
          ctx.stroke();
        }
        for (let i = 0; i < pts.length; i += 2) {
          const p = pts[i];
          const depth = (p.z + 1) * 0.5;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 0.9 + depth * 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(242, 217, 160, ${(0.2 + depth * 0.68).toFixed(3)})`;
          ctx.fill();
        }
      }

      // Fine orbital ring
      ctx.beginPath();
      for (let i = 0; i <= 64; i++) {
        const t = (i / 64) * Math.PI * 2;
        const p = rotatePoint([Math.cos(t) * 1.25, Math.sin(t) * 0.28, Math.sin(t) * 1.18], rx * 0.55, ry * 0.65);
        const scale = fov / (fov - p[2]);
        const px = cx + p[0] * radius * scale;
        const py = cy + p[1] * radius * scale;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.strokeStyle = 'rgba(212, 175, 106, 0.2)';
      ctx.lineWidth = 0.9;
      ctx.stroke();

      if (!reduceMotion) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className={`block h-full w-full cursor-grab active:cursor-grabbing ${className}`}
      aria-label="Interactive 3D geometric sculpture — drag to rotate"
    />
  );
}
