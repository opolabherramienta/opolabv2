import { PartBClient } from "@/components/part-b/part-b-client";
import { PageHeader } from "@/components/ui/PageHeader";
import { buildUnits, parsePartBSettings } from "@/lib/part-b/units";
import { addDays, madridDateKey } from "@/lib/study/sessions";

// Development-only preview with made-up data; nothing is saved. Add
// ?rapido=60 to make the rehearsal clock run 60 times faster.
const titles = [
  "La célula: unidad de vida",
  "La nutrición en el ser humano",
  "Genética mendeliana",
  "Ecosistemas de Castilla-La Mancha",
  "Tectónica de placas",
  "Minerales y rocas",
  "La evolución de los seres vivos",
];

export default async function DevPreviewParteBPage({
  searchParams,
}: {
  searchParams: Promise<{ rapido?: string | string[] }>;
}) {
  const params = await searchParams;
  const speed = Math.min(600, Math.max(1, Number(params.rapido) || 1));
  const todayKey = madridDateKey();
  const settings = parsePartBSettings({
    programming_status: "doing",
    programming_pages: 38,
    delivery_date: addDays(todayKey, 142),
    notes: "Falta la atención a la diversidad y revisar los anexos.",
  });
  const units = buildUnits(
    titles.map((title, index) => ({
      unit_number: index + 1,
      title,
      status: index < 3 ? "done" : index < 5 ? "doing" : "todo",
      rehearsal_count: index < 3 ? 3 - index : 0,
      last_rehearsed_on: index < 3 ? addDays(todayKey, -(index + 2)) : null,
    })),
    settings.unitsTotal,
  );

  return (
    <div className="space-y-8">
      <PageHeader
        description="La segunda prueba: tu programación didáctica y tus unidades, con su sorteo y sus ensayos con reloj."
        title="Parte B"
      />
      <PartBClient
        initialSettings={settings}
        initialUnits={units}
        preview
        speed={speed}
        todayKey={todayKey}
        userId="preview"
      />
    </div>
  );
}
