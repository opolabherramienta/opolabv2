import { ProTeaser } from "@/components/pro/pro-teaser";
import { PageHeader } from "@/components/ui/PageHeader";

// Development-only preview. Add ?apuntado=1 to see it after "Avísame" and
// ?sinsql=1 to see it before the SQL of fase G has been run.
export default async function DevPreviewProPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;

  return (
    <div className="space-y-8">
      <PageHeader
        description="La parte de pago de OpoLab, con el Coach de exposición. Todavía no está: dinos si te interesa."
        title="OpoLab Pro"
      />
      <ProTeaser available={params.sinsql !== "1"} interested={params.apuntado === "1"} />
    </div>
  );
}
