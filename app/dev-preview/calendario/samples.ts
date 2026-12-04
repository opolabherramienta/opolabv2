import type { CalendarSession } from "@/components/calendar/calendar-client";

// Made-up sessions shared by the calendar previews; never reach the network.
export function dateKeyFromToday(offsetDays: number) {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

const samples: Array<
  [number, string, CalendarSession["taskType"], CalendarSession["status"], string, string?, number?]
> = [
  [-9, "Tema 3: La célula eucariota", "study_topic", "completed", ""],
  [-8, "Supuesto práctico de genética", "practical", "completed", "Problemas de ligamiento."],
  [-6, "Tema 7: Metabolismo celular", "study_topic", "completed", ""],
  [-5, "Descanso", "rest", "completed", ""],
  [-3, "Tema 12: Tectónica de placas", "study_topic", "cancelled", "Lo paso a la semana que viene."],
  [-2, "Repaso: Tema 3", "study_topic", "completed", ""],
  [-1, "Práctico de cortes geológicos", "practical", "pending", ""],
  [0, "Tema 15: El sistema inmunitario", "study_topic", "pending", "Apartados 1 a 4 y esquema.", "16:00", 60],
  [0, "Práctico de claves dicotómicas", "practical", "pending", "", "17:30", 90],
  [0, "Cantar el tema 3", "study_topic", "completed", "", "13:00", 60],
  [0, "Repaso: Tema 7", "study_topic", "pending", "", "17:00", 30],
  [1, "Tema 16: Genética mendeliana", "study_topic", "pending", "", "16:00", 60],
  [3, "Simulacro de tema escrito", "study_topic", "pending", "Dos horas, a mano."],
  [4, "Descanso", "rest", "pending", ""],
  [6, "Práctico de microscopía", "practical", "pending", ""],
];


// A plan further ahead, so the long view and the quarter PDF have something.
function laterPlan(): CalendarSession[] {
  const later: CalendarSession[] = [];

  for (let offset = 8; offset <= 150; offset++) {
    const kind =
      offset % 14 === 0
        ? "Simulacro: Tema " + ((offset % 75) + 1)
        : offset % 7 === 2
          ? "Práctico: problemas de genética"
          : offset % 3 === 0
            ? "Repaso: Tema " + ((offset % 40) + 1)
            : offset % 3 === 1
              ? `Tema ${(offset % 75) + 1}: Tema de muestra`
              : null;

    if (!kind) continue;

    later.push({
      id: `preview-later-${offset}`,
      title: kind,
      description: "",
      taskDate: dateKeyFromToday(offset),
      taskType: kind.startsWith("Práctico") ? "practical" : "study_topic",
      status: "pending",
      completedAt: null,
      createdAt: null,
      startTime: "16:00",
      estimatedMinutes: 60,
    });
  }

  return later;
}

export function previewSessions(): CalendarSession[] {
  return [...samples.map(
    ([offset, title, taskType, status, description, startTime, minutes], index) => ({
      id: `preview-${index}`,
      title,
      description,
      taskDate: dateKeyFromToday(offset),
      taskType,
      status,
      completedAt: status === "completed" ? new Date().toISOString() : null,
      createdAt: null,
      startTime: startTime ?? null,
      estimatedMinutes: minutes ?? null,
    }),
  ), ...laterPlan()];
}
