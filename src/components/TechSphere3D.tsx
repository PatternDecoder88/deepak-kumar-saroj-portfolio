"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { RotateCw } from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";

interface SphereNode {
  label: string;
  categoryId: string;
  accent: string;
  x: number;
  y: number;
  z: number;
}

interface TechSphere3DProps {
  activeCategoryId: string;
  onSelectCategory: (categoryId: string) => void;
}

export default function TechSphere3D({
  activeCategoryId,
  onSelectCategory,
}: TechSphere3DProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotRef = useRef({ x: 0.28, y: 0.45, vx: 0.0012, vy: 0.0038 });
  const dragRef = useRef<{
    dragging: boolean;
    moved: boolean;
    lastX: number;
    lastY: number;
  }>({ dragging: false, moved: false, lastX: 0, lastY: 0 });
  const projectedRef = useRef<
    { label: string; categoryId: string; sx: number; sy: number; r: number; z: number }[]
  >([]);
  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  // Build deterministic Fibonacci sphere distribution of Deepak's real technologies
  const nodes: SphereNode[] = useMemo(() => {
    const seen = new Set<string>();
    const raw: { label: string; categoryId: string; accent: string }[] = [];
    for (const cat of SKILL_CATEGORIES) {
      for (const skill of cat.skills) {
        if (!seen.has(skill) && raw.length < 34) {
          seen.add(skill);
          raw.push({ label: skill, categoryId: cat.id, accent: cat.accent });
        }
      }
    }
    const n = raw.length;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    return raw.map((item, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        ...item,
        x: Math.cos(theta) * radiusAtY,
        y,
        z: Math.sin(theta) * radiusAtY,
      };
    });
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      ctx.clearRect(0, 0, w, h);

      const cx = w / 2;
      const cy = h / 2;
      const radius = Math.min(w, h) * 0.36;

      // Update rotation with gentle inertia
      if (!dragRef.current.dragging && !reducedMotion) {
        rotRef.current.y += rotRef.current.vy;
        rotRef.current.x += rotRef.current.vx;
        // Dampen velocity back to gentle ambient drift
        rotRef.current.vy += (0.0032 - rotRef.current.vy) * 0.03;
        rotRef.current.vx += (0.0008 - rotRef.current.vx) * 0.03;
      }

      const cosX = Math.cos(rotRef.current.x);
      const sinX = Math.sin(rotRef.current.x);
      const cosY = Math.cos(rotRef.current.y);
      const sinY = Math.sin(rotRef.current.y);

      // Subtle wireframe orbital rings
      ctx.save();
      ctx.strokeStyle = "rgba(11, 21, 38, 0.06)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.02, 0, Math.PI * 2);
      ctx.stroke();

      ctx.beginPath();
      ctx.ellipse(cx, cy, radius * 1.02, radius * 0.36, 0.25, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      const projected = nodes.map((node) => {
        // Rotate around Y
        const x1 = node.x * cosY - node.z * sinY;
        const z1 = node.z * cosY + node.x * sinY;
        // Rotate around X
        const y2 = node.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + node.y * sinX;

        const perspective = 2.6 / (2.6 - z2);
        const sx = cx + x1 * radius * perspective;
        const sy = cy + y2 * radius * perspective;
        return {
          ...node,
          sx,
          sy,
          z: z2,
          scale: perspective,
        };
      });

      // Draw subtle constellation connections between nearby front-facing nodes
      ctx.save();
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const a = projected[i];
          const b = projected[j];
          if (a.categoryId !== b.categoryId) continue;
          const dx = a.sx - b.sx;
          const dy = a.sy - b.sy;
          const dist = Math.hypot(dx, dy);
          if (dist < radius * 0.92) {
            const isHighlighted =
              activeCategoryId === "all" || activeCategoryId === a.categoryId;
            const alpha =
              ((a.z + b.z + 2) / 4) * (isHighlighted ? 0.22 : 0.04);
            ctx.strokeStyle =
              a.accent === "#1D5B9B"
                ? `rgba(29, 91, 155, ${alpha})`
                : `rgba(13, 115, 119, ${alpha})`;
            ctx.lineWidth = isHighlighted ? 1.1 : 0.7;
            ctx.beginPath();
            ctx.moveTo(a.sx, a.sy);
            ctx.lineTo(b.sx, b.sy);
            ctx.stroke();
          }
        }
      }
      ctx.restore();

      // Depth sort back-to-front
      projected.sort((a, b) => a.z - b.z);
      projectedRef.current = projected.map((p) => ({
        label: p.label,
        categoryId: p.categoryId,
        sx: p.sx,
        sy: p.sy,
        r: 18,
        z: p.z,
      }));

      for (const p of projected) {
        const depthNorm = (p.z + 1) / 2; // 0 (back) to 1 (front)
        const isMatch =
          activeCategoryId === "all" || activeCategoryId === p.categoryId;
        const isHovered = hoveredLabel === p.label;

        const opacity = isMatch
          ? 0.28 + depthNorm * 0.72
          : 0.09 + depthNorm * 0.14;
        const dotRadius = (isHovered ? 4.5 : 2.8) * (0.75 + depthNorm * 0.45);

        // Node dot
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, dotRadius, 0, Math.PI * 2);
        ctx.fillStyle = isMatch
          ? p.accent === "#1D5B9B"
            ? `rgba(29, 91, 155, ${opacity})`
            : `rgba(13, 115, 119, ${opacity})`
          : `rgba(100, 116, 139, ${opacity})`;
        ctx.fill();

        // Crisp pill label for front/highlighted nodes
        const fontSize = Math.round(10 + depthNorm * 2.5);
        ctx.font = `${isHovered || (isMatch && activeCategoryId !== "all") ? "600" : "500"} ${fontSize}px Inter, system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        if (isHovered) {
          const textW = ctx.measureText(p.label).width;
          ctx.fillStyle = "rgba(11, 21, 38, 0.92)";
          ctx.beginPath();
          ctx.roundRect(p.sx - textW / 2 - 8, p.sy - 21, textW + 16, 20, 6);
          ctx.fill();
          ctx.fillStyle = "#FBFBF8";
          ctx.fillText(p.label, p.sx, p.sy - 11);
        } else {
          ctx.fillStyle = isMatch
            ? `rgba(11, 21, 38, ${opacity})`
            : `rgba(100, 116, 139, ${opacity})`;
          ctx.fillText(p.label, p.sx, p.sy - 12);
        }
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [nodes, activeCategoryId, hoveredLabel, reducedMotion]);

  const getPointerPos = (clientX: number, clientY: number) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return { x: clientX - rect.left, y: clientY - rect.top };
  };

  const findNearestNode = (x: number, y: number) => {
    let best: (typeof projectedRef.current)[number] | null = null;
    let bestDist = 26;
    for (const p of projectedRef.current) {
      const d = Math.hypot(p.sx - x, p.sy - y);
      if (d < bestDist && p.z > -0.35) {
        bestDist = d;
        best = p;
      }
    }
    return best;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    dragRef.current = {
      dragging: true,
      moved: false,
      lastX: e.clientX,
      lastY: e.clientY,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const pos = getPointerPos(e.clientX, e.clientY);
    if (dragRef.current.dragging) {
      const dx = e.clientX - dragRef.current.lastX;
      const dy = e.clientY - dragRef.current.lastY;
      if (Math.abs(dx) > 2 || Math.abs(dy) > 2) {
        dragRef.current.moved = true;
      }
      rotRef.current.y += dx * 0.007;
      rotRef.current.x += dy * 0.007;
      rotRef.current.vy = dx * 0.003;
      rotRef.current.vx = dy * 0.003;
      dragRef.current.lastX = e.clientX;
      dragRef.current.lastY = e.clientY;
    } else {
      const hit = findNearestNode(pos.x, pos.y);
      setHoveredLabel(hit ? hit.label : null);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const wasMoved = dragRef.current.moved;
    dragRef.current.dragging = false;
    if (!wasMoved) {
      const pos = getPointerPos(e.clientX, e.clientY);
      const hit = findNearestNode(pos.x, pos.y);
      if (hit) {
        onSelectCategory(hit.categoryId);
      }
    }
  };

  return (
    <div className="relative h-[340px] sm:h-[400px] w-full glass-panel rounded-2xl overflow-hidden select-none">
      <div className="absolute top-3.5 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted bg-canvas/90 border border-border px-2.5 py-1 rounded-md">
          3D Technology Constellation
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-teal-accent bg-canvas/90 border border-border px-2.5 py-1 rounded-md">
          <RotateCw className="w-3 h-3" aria-hidden="true" />
          Drag to rotate · Click node
        </span>
      </div>

      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={() => {
          dragRef.current.dragging = false;
          setHoveredLabel(null);
        }}
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none"
        aria-label="Interactive 3D rotating sphere of Deepak Kumar Saroj's technologies. Use the domain buttons below for keyboard navigation."
      />
    </div>
  );
}
