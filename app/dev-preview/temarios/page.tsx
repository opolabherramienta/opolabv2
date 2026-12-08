import { StoreTeaser } from "@/components/store/store-teaser";
import { PageHeader } from "@/components/ui/PageHeader";
import { storeWhatsappMessage, whatsappLink } from "@/lib/contact";

// Development-only preview. Add ?apuntado=1 to see it after "Avísame" and
// ?whatsapp=0 to see it without a WhatsApp number (as it is until one is set).
export default async function DevPreviewTemariosPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const specialtyName = "Biología y Geología";

  return (
    <div className="space-y-8">
      <PageHeader
        description="Los temas de tu especialidad, ya desarrollados. Todavía no están: dinos si los quieres."
        title="Temarios"
      />
      <StoreTeaser
        available
        interested={params.apuntado === "1"}
        specialtyName={specialtyName}
        whatsappUrl={
          params.whatsapp === "0" ? null : whatsappLink("34600000000", storeWhatsappMessage(specialtyName))
        }
      />
    </div>
  );
}
