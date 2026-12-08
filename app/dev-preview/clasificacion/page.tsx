import { LeaderboardView } from "@/components/leaderboard/leaderboard-view";
import { PageHeader } from "@/components/ui/PageHeader";
import { shapeLeaderboard, type LeaderboardScope, type LeaderboardWeek } from "@/lib/leaderboard/nickname";

// Development-only preview with made-up people. Add ?oculto=1 to see it as
// someone who stepped out, or ?vacio=1 for an empty week.
const people: Array<[string, string, number, number]> = [
  ["Mitocondria", "Biología y Geología", 610, 6],
  ["Bola 4821", "Biología y Geología", 545, 7],
  ["LaDeLas75", "Geografía e Historia", 480, 5],
  ["Repaso 1203", "Biología y Geología", 415, 5],
  ["Silvia_CLM", "Biología y Geología", 390, 6],
  ["Tema 7719", "Matemáticas", 340, 4],
  ["Opositora en ruta", "Biología y Geología", 275, 4],
  ["Boli 3310", "Inglés", 240, 3],
  ["Esquema 5567", "Biología y Geología", 150, 3],
  ["Apunte 9042", "Física y Química", 95, 2],
  ["Bombo 2288", "Biología y Geología", 35, 1],
];

export default async function DevPreviewClasificacionPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const scope: LeaderboardScope = params.ambito === "general" ? "all" : "specialty";
  const week: LeaderboardWeek = params.semana === "pasada" ? -1 : 0;
  const hidden = params.oculto === "1";
  const me = "Repaso 1203";
  const shown = people
    .filter(([, specialty]) => scope === "all" || specialty === "Biología y Geología")
    .filter(([nickname]) => !(hidden && nickname === me));
  const rows =
    params.vacio === "1"
      ? [{ pos: null, nickname: me, specialty: "Biología y Geología", points: 0, active_days: 0, is_me: true, participants: 0 }]
      : [
          ...shown.map(([nickname, specialty, points, activeDays], index) => ({
            pos: index + 1,
            nickname,
            specialty,
            points: week === -1 ? Math.round(points * 1.3) : points,
            active_days: activeDays,
            is_me: nickname === me,
            participants: shown.length,
          })),
          ...(hidden
            ? [{ pos: null, nickname: me, specialty: "Biología y Geología", points: 415, active_days: 5, is_me: true, participants: shown.length }]
            : []),
        ];

  return (
    <div className="space-y-8">
      <PageHeader
        description="Quién ha sumado más esta semana. Con apodo, y cada lunes se empieza de cero."
        title="Clasificación"
      />
      <LeaderboardView
        available
        basePath="/dev-preview/clasificacion"
        isVisible={!hidden}
        nickname={me}
        scope={scope}
        settingsHref="/dev-preview/clasificacion"
        specialtyName="Biología y Geología"
        table={shapeLeaderboard(rows)}
        week={week}
      />
    </div>
  );
}
