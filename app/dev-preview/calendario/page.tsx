import { notFound } from "next/navigation";
import { CalendarClient } from "@/components/calendar/calendar-client";
import { PageHeader } from "@/components/ui/PageHeader";
import { dateKeyFromToday, previewSessions } from "./samples";

export const dynamic = "force-dynamic";

// Development-only preview with made-up sessions; never reaches the network.
export default function CalendarPreviewPage() {
  if (process.env.NODE_ENV === "production") {
    notFound();
  }

  const sessions = previewSessions();

  return (
    <div className="space-y-8">
      <PageHeader
        description="Reparte tus sesiones por días y marca lo que vas cumpliendo."
        title="Calendario"
      />
      <CalendarClient
        examDateKey={dateKeyFromToday(200)}
        initialSessions={sessions}
        monthNotes={{ [`${dateKeyFromToday(0).slice(0, 7)}-01`]: "Terminar la primera vuelta de los temas 1 a 20." }}
        notesAvailable
        printPath="/dev-preview/calendario/imprimir"
        timesEnabled
        practicalOptions={[
          { id: "p1", name: "Claves dicotómicas" },
          { id: "p2", name: "Cortes geológicos" },
        ]}
        topicOptions={[
          { userTopicId: "u3", baseTopicId: "b3", number: 3, title: "La célula eucariota" },
          { userTopicId: "u7", baseTopicId: "b7", number: 7, title: "Metabolismo celular" },
          { userTopicId: "u15", baseTopicId: "b15", number: 15, title: "El sistema inmunitario" },
        ]}
        userId="preview"
      />
    </div>
  );
}
