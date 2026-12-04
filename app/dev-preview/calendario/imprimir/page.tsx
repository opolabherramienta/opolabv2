import { PrintPage } from "@/components/calendar/print-sheet";
import { getPrintRange } from "@/lib/study/print-range";
import { madridDateKey } from "@/lib/study/sessions";
import { dateKeyFromToday, previewSessions } from "../samples";

export const dynamic = "force-dynamic";

// Development-only preview of the printed planning, with made-up sessions.
export default async function DevPreviewImprimirPage({
  searchParams,
}: {
  searchParams: Promise<{ vista?: string; desde?: string }>;
}) {
  const params = await searchParams;
  const todayKey = madridDateKey();

  return (
    <PrintPage
      basePath="/dev-preview/calendario/imprimir"
      calendarHref="/dev-preview/calendario"
      examDateKey={dateKeyFromToday(200)}
      notes={{ [`${todayKey.slice(0, 7)}-01`]: "Terminar la primera vuelta de los temas 1 a 20." }}
      range={getPrintRange(params.vista, params.desde, todayKey)}
      sessions={previewSessions().map((session) => ({
        id: session.id,
        title: session.title,
        taskDate: session.taskDate,
        taskType: session.taskType,
        status: session.status,
        startTime: session.startTime ?? null,
        estimatedMinutes: session.estimatedMinutes ?? null,
      }))}
      specialtyName="Biología y Geología"
      todayKey={todayKey}
    />
  );
}
