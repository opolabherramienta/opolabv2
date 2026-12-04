// Medallas (fase E, 4 de diciembre de 2026). Derived from what the user has
// already done, so they can never disagree with the rest of the app.

export type MedalIcon = "check" | "balls" | "repeat" | "target" | "flask" | "flame" | "star" | "clock";

export type MedalStats = {
  sessionsDone: number;
  topicsSelected: number;
  topicsStudied: number;
  reviewsDone: number;
  simulationsDone: number;
  practicalsMastered: number;
  /** Best streak of study days. */
  bestStudyStreak: number;
  /** Best run of days in a row opening the app. */
  bestCheckInStreak: number;
  level: number;
};

export type Medal = {
  id: string;
  name: string;
  description: string;
  icon: MedalIcon;
  earned: boolean;
  current: number;
  target: number;
};

type MedalRule = {
  id: string;
  name: string;
  description: string;
  icon: MedalIcon;
  value: (stats: MedalStats) => number;
  target: (stats: MedalStats) => number;
};

const rules: MedalRule[] = [
  {
    id: "primera-sesion",
    name: "Primer paso",
    description: "Completa tu primera sesión.",
    icon: "check",
    value: (s) => s.sessionsDone,
    target: () => 1,
  },
  {
    id: "diez-temas",
    name: "Diez bolas",
    description: "Estudia 10 temas.",
    icon: "balls",
    value: (s) => s.topicsStudied,
    target: () => 10,
  },
  {
    id: "primera-vuelta",
    name: "Primera vuelta al temario",
    description: "Estudia todos los temas que llevas.",
    icon: "star",
    value: (s) => s.topicsStudied,
    // With no topics chosen yet it cannot be earned: the target is one more.
    target: (s) => Math.max(s.topicsSelected, 1),
  },
  {
    id: "cincuenta-repasos",
    name: "Cincuenta repasos",
    description: "Haz 50 repasos.",
    icon: "repeat",
    value: (s) => s.reviewsDone,
    target: () => 50,
  },
  {
    id: "primer-simulacro",
    name: "Primer simulacro",
    description: "Haz tu primer simulacro.",
    icon: "target",
    value: (s) => s.simulationsDone,
    target: () => 1,
  },
  {
    id: "diez-simulacros",
    name: "Diez simulacros",
    description: "Haz 10 simulacros.",
    icon: "clock",
    value: (s) => s.simulationsDone,
    target: () => 10,
  },
  {
    id: "practico-dominado",
    name: "Práctico dominado",
    description: "Marca un práctico como dominado.",
    icon: "flask",
    value: (s) => s.practicalsMastered,
    target: () => 1,
  },
  {
    id: "racha-7",
    name: "Una semana de racha",
    description: "Llega a 7 días de estudio en tu racha.",
    icon: "flame",
    value: (s) => s.bestStudyStreak,
    target: () => 7,
  },
  {
    id: "racha-30",
    name: "Un mes de racha",
    description: "Llega a 30 días de estudio en tu racha.",
    icon: "flame",
    value: (s) => s.bestStudyStreak,
    target: () => 30,
  },
  {
    id: "entrar-7",
    name: "Siete mañanas",
    description: "Abre OpoLab 7 días seguidos.",
    icon: "check",
    value: (s) => s.bestCheckInStreak,
    target: () => 7,
  },
  {
    id: "entrar-30",
    name: "Treinta mañanas",
    description: "Abre OpoLab 30 días seguidos.",
    icon: "star",
    value: (s) => s.bestCheckInStreak,
    target: () => 30,
  },
  {
    id: "nivel-5",
    name: "Especialista",
    description: "Llega al nivel 5.",
    icon: "star",
    value: (s) => s.level,
    target: () => 5,
  },
];

export function getMedals(stats: MedalStats): Medal[] {
  return rules.map((rule) => {
    const target = rule.target(stats);
    const value = rule.value(stats);
    const earned = rule.id === "primera-vuelta" ? stats.topicsSelected > 0 && value >= target : value >= target;

    return {
      id: rule.id,
      name: rule.name,
      description: rule.description,
      icon: rule.icon,
      earned,
      current: Math.min(value, target),
      target,
    };
  });
}
