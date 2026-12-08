import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { requireAdmin } from "@/lib/auth/authorization";
import { friendlyError } from "@/lib/errors";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

type InterestRow = { specialty_id: string | null; created_at: string };

// Who pressed "Avísame" in Temarios, counted by specialty: where to start
// when there are developed topics to sell.
export default async function AdminInteresTemariosPage() {
  await requireAdmin();

  const supabase = await createClient();
  const [interestResult, specialtiesResult] = await Promise.all([
    supabase
      .from("topic_store_interest")
      .select("specialty_id, created_at")
      .order("created_at", { ascending: false })
      .limit(5000),
    supabase.from("specialties").select("id, name"),
  ]);
  const rows = (interestResult.data ?? []) as InterestRow[];
  const names = new Map(
    ((specialtiesResult.data ?? []) as Array<{ id: string; name: string }>).map((item) => [
      String(item.id),
      item.name,
    ]),
  );
  const counts = new Map<string, number>();

  for (const row of rows) {
    const name = row.specialty_id ? (names.get(row.specialty_id) ?? "Especialidad desconocida") : "Sin especialidad";

    counts.set(name, (counts.get(name) ?? 0) + 1);
  }

  const sorted = [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "es"));

  return (
    <div className="space-y-8">
      <PageHeader
        description="Opositores que han pulsado «Avísame» en Temarios, por la especialidad que tenían al apuntarse."
        title="Interés en temarios"
      />

      {interestResult.error ? (
        <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-sm font-medium text-red-700">
          No se pudo cargar la lista. {friendlyError(interestResult.error)} Si es la primera vez, falta
          ejecutar el SQL de la fase F.
        </p>
      ) : rows.length === 0 ? (
        <Card>
          <p className="text-sm leading-6 text-slate-600">Todavía no se ha apuntado nadie.</p>
        </Card>
      ) : (
        <Card>
          <p className="text-sm font-semibold text-slate-500">
            {rows.length === 1 ? "1 persona apuntada" : `${rows.length} personas apuntadas`}
          </p>
          <ul className="mt-4 grid grid-cols-1 gap-2">
            {sorted.map(([name, count]) => (
              <li className="flex items-center justify-between gap-4 text-[15px]" key={name}>
                <span className="min-w-0 truncate font-semibold text-slate-900">{name}</span>
                <span className="shrink-0 font-extrabold text-violet-700 tabular-nums">{count}</span>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </div>
  );
}
