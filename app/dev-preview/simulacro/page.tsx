import { SimulacroClient } from "@/components/simulacro/simulacro-client";
import { PageHeader } from "@/components/ui/PageHeader";
import { madridDateKey } from "@/lib/study/sessions";

export const dynamic = "force-dynamic";

// Development-only preview: nothing is saved. With ?rapido the clock runs 60
// times faster (2 hours in 2 minutes) to see the warnings and the end.
export default async function DevPreviewSimulacroPage({
  searchParams,
}: {
  searchParams: Promise<{ rapido?: string }>;
}) {
  const params = await searchParams;
  const todayKey = madridDateKey();

  return (
    <div className="space-y-8">
      <PageHeader
        description="Hazlo como el día del examen: la pantalla en morado, la cuenta atrás y nada más."
        title="Simulacro"
      />
      <SimulacroClient
        initialSessionId={null}
        preview
        sessions={[
          {
            id: "preview-sim",
            title: "Simulacro: Tema 12",
            taskDate: todayKey,
            taskType: "study_topic",
            userTopicId: null,
            userPracticalId: null,
          },
        ]}
        speed={params.rapido === undefined ? 1 : Math.max(1, Number(params.rapido) || 60)}
        todayHref="/dev-preview/hoy"
        todayKey={todayKey}
        userId="preview"
      />
    </div>
  );
}
