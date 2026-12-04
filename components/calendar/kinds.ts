import type { SessionKind } from "@/lib/study/sessions";

// One colour per kind of session, the same in the week, the months and the PDF.
export const kindDotClasses: Record<SessionKind, string> = {
  study: "bg-boli",
  review: "bg-azul",
  simulation: "bg-rojo",
  practical: "bg-subrayador-edge",
  rest: "bg-slate-400",
};

export const kindBorderClasses: Record<SessionKind, string> = {
  study: "border-l-boli",
  review: "border-l-azul",
  simulation: "border-l-rojo",
  practical: "border-l-subrayador-edge",
  rest: "border-l-slate-400",
};

export const kindOrder: SessionKind[] = ["study", "review", "simulation", "practical", "rest"];

export const kindLegend: Array<{ kind: SessionKind; label: string }> = [
  { kind: "study", label: "Tema nuevo" },
  { kind: "review", label: "Repaso" },
  { kind: "simulation", label: "Simulacro" },
  { kind: "practical", label: "Práctico" },
  { kind: "rest", label: "Descanso" },
];
