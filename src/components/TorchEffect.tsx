import { useEffect, useRef } from "react";

const TorchEffect = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let x = -200, y = -200;
    let targetX = -200, targetY = -200;
    let rafId: number;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
    };

    const onLeave = () => {
      targetX = -200;
      targetY = -200;
    };

    // Smooth lerp for performance
    const tick = () => {
      x += (targetX - x) * 0.15;
      y += (targetY - y) * 0.15;
      el.style.setProperty("--torch-x", `${x}px`);
      el.style.setProperty("--torch-y", `${y}px`);
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    tick();

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={ref}
      className="fixed inset-0 pointer-events-none z-[1] torch-overlay"
    />
  );
};

export default TorchEffect;
