import { useRef } from "react";

export function useDragScroll() {
  const ref = useRef<HTMLDivElement>(null);
  const onMouseDown = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;

    el.style.cursor = "grabbing";
    el.style.userSelect = "none";

    const startX = e.pageX - el.offsetLeft;
    const scrollLeft = el.scrollLeft;

    const onMouseMove = (ev: MouseEvent) => {
      const x = ev.pageX - el.offsetLeft;
      const walk = x - startX;
      el.scrollLeft = scrollLeft - walk;
    };

    const onMouseUp = () => {
      el.style.cursor = "grab";
      el.style.removeProperty("user-select");
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
  };

  return { ref, onMouseDown };
}
