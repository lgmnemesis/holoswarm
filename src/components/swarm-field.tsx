import { useEffect, useRef } from "react";

type Node = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

const COUNT = 40;
const LINK = 126;
const NS = "http://www.w3.org/2000/svg";

export function SwarmField() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const root = svgRef.current;
    if (root === null) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes: Node[] = [];
    const dots: SVGCircleElement[] = [];
    const nearPath = document.createElementNS(NS, "path");
    const farPath = document.createElementNS(NS, "path");
    nearPath.setAttribute("fill", "none");
    nearPath.setAttribute("stroke", "rgb(23 23 22 / 0.22)");
    nearPath.setAttribute("stroke-width", "1");
    farPath.setAttribute("fill", "none");
    farPath.setAttribute("stroke", "rgb(23 23 22 / 0.1)");
    farPath.setAttribute("stroke-width", "1");
    root.append(farPath, nearPath);

    let width = 0;
    let height = 0;
    let raf = 0;
    let running = true;

    const seed = () => {
      nodes.length = 0;
      for (const dot of dots) dot.remove();
      dots.length = 0;
      for (let i = 0; i < COUNT; i += 1) {
        nodes.push({
          x: 24 + Math.random() * Math.max(1, width - 48),
          y: 24 + Math.random() * Math.max(1, height - 48),
          vx: (Math.random() - 0.5) * 0.28,
          vy: (Math.random() - 0.5) * 0.28,
        });
        const circle = document.createElementNS(NS, "circle");
        circle.setAttribute("r", "2.2");
        circle.setAttribute("fill", "rgb(30 61 58 / 0.82)");
        root.append(circle);
        dots.push(circle);
      }
    };

    const resize = () => {
      const parent = root.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      root.setAttribute("viewBox", `0 0 ${width} ${height}`);
      if (nodes.length === 0) seed();
      for (const n of nodes) {
        n.x = Math.min(width - 16, Math.max(16, n.x));
        n.y = Math.min(height - 16, Math.max(16, n.y));
      }
    };

    const draw = () => {
      let near = "";
      let far = "";
      for (let i = 0; i < nodes.length; i += 1) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j += 1) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist >= LINK) continue;
          const seg = `M${a.x.toFixed(1)} ${a.y.toFixed(1)}L${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
          if (dist < LINK * 0.55) near += seg;
          else far += seg;
        }
      }
      nearPath.setAttribute("d", near);
      farPath.setAttribute("d", far);
      for (let i = 0; i < nodes.length; i += 1) {
        dots[i]?.setAttribute("cx", nodes[i].x.toFixed(1));
        dots[i]?.setAttribute("cy", nodes[i].y.toFixed(1));
      }
    };

    const step = () => {
      if (!running) return;
      if (!reduce) {
        for (const n of nodes) {
          n.x += n.vx;
          n.y += n.vy;
          if (n.x < 16 || n.x > width - 16) n.vx *= -1;
          if (n.y < 16 || n.y > height - 16) n.vy *= -1;
          n.x = Math.min(width - 16, Math.max(16, n.x));
          n.y = Math.min(height - 16, Math.max(16, n.y));
        }
      }
      draw();
      if (!reduce) raf = window.requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        running = Boolean(entry?.isIntersecting);
        if (running && !reduce) {
          cancelAnimationFrame(raf);
          raf = window.requestAnimationFrame(step);
        } else {
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(root);

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    if (root.parentElement) ro.observe(root.parentElement);
    resize();
    step();

    return () => {
      running = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      ro.disconnect();
    };
  }, []);

  return <svg ref={svgRef} className="absolute inset-0 size-full" aria-hidden="true" />;
}
