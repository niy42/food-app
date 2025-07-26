import { ApiResponse } from "@/types/local";
import { motion, useMotionValue } from "framer-motion";
import { useEffect, useRef } from "react";

const KEY = "pantryFabPos:v2";
const PAD = 12;

type Props = {
  handleOpenPantryModal: () => void;
  selectedMeal: ApiResponse[];
};

export function PantryFloatingButton({
  handleOpenPantryModal,
  selectedMeal,
}: Props) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const ref = useRef<HTMLDivElement>(null);

  // Initialize position
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const saved = safeParse(localStorage.getItem(KEY));
    const rect = el.getBoundingClientRect();
    const w = window.innerWidth,
      h = window.innerHeight;
    const init = saved ?? {
      x: w - rect.width - PAD,
      y: h - rect.height - PAD - 250,
    };
    x.set(init.x);
    y.set(init.y);
  }, [x, y]);

  const snap = () => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const w = window.innerWidth,
      h = window.innerHeight;
    const nx = x.get() + rect.width / 2 < w / 2 ? PAD : w - rect.width - PAD;
    const ny = clamp(y.get(), PAD, h - rect.height - PAD);
    x.set(nx);
    y.set(ny);
    localStorage.setItem(KEY, JSON.stringify({ x: nx, y: ny }));
  };

  return (
    <motion.div
      ref={ref}
      drag
      dragMomentum={false}
      onDragEnd={snap}
      style={{ x, y, position: "fixed", top: 0, left: 0 }}
      className="flex rounded-full bg-white p-1 shadow-lg cursor-grab active:cursor-grabbing"
    >
      <button
        onClick={handleOpenPantryModal}
        className="bg-orange text-white font-semibold py-2 px-6 rounded-full flex items-center gap-2"
      >
        My Pantry ({selectedMeal.length})
      </button>
    </motion.div>
  );
}

function clamp(v: number, min: number, max: number) {
  return Math.min(Math.max(v, min), max);
}

function safeParse(v: string | null) {
  if (!v) return null;
  try {
    const p = JSON.parse(v);
    if (typeof p?.x === "number" && typeof p?.y === "number") return p;
  } catch {}
  return null;
}
