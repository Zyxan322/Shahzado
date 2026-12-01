import { useEffect, useRef, useState } from "react";

export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    const ringPos = { ...pos };
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      setVisible(true);
      const el = e.target as HTMLElement | null;
      setActive(Boolean(el?.closest("a,button,[data-cursor='hover']")));
    };

    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.16;
      ringPos.y += (pos.y - ringPos.y) * 0.16;
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x - 3}px, ${pos.y - 3}px, 0)`;
      if (ring.current)
        ring.current.style.transform = `translate3d(${ringPos.x - 20}px, ${ringPos.y - 20}px, 0) scale(${active ? 1.6 : 1})`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [active]);

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[100] hidden [@media(pointer:fine)]:block"
      style={{ opacity: visible ? 1 : 0 }}
      aria-hidden="true"
    >
      <div
        ref={dot}
        className="fixed left-0 top-0 h-1.5 w-1.5 rounded-full"
        style={{ background: "var(--gold-soft)", boxShadow: "var(--shadow-gold)" }}
      />
      <div
        ref={ring}
        className="fixed left-0 top-0 h-10 w-10 rounded-full border transition-[border-color,opacity] duration-300"
        style={{
          borderColor: active ? "var(--gold)" : "var(--border)",
          boxShadow: active ? "var(--shadow-gold)" : "none",
        }}
      />
    </div>
  );
}
