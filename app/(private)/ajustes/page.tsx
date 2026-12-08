import { DeleteAccountCard } from "@/components/account/DeleteAccountCard";
import { LogoutButton } from "@/components/auth/LogoutButton";
import { NicknameForm } from "@/components/leaderboard/NicknameForm";
import { OnboardingForm } from "@/components/onboarding/OnboardingForm";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PageHeader } from "@/components/ui/PageHeader";
import { DEFAULT_EXAM_BALLS } from "@/lib/exam/draw";
import { ensureLeaderboardProfile } from "@/lib/leaderboard/data";
import { loadOnboardingData } from "@/lib/onboarding/data";
import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function AjustesPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const [data, params, leaderboard] = await Promise.all([
    loadOnboardingData(supabase, user.id),
    searchParams,
    ensureLeaderboardProfile(supabase, user.id),
  ]);

  if (!data.errorMessage && !data.profile) {
    redirect("/onboarding");
  }

  return (
    <div className="space-y-8">
      <PageHeader
        description="Cambia tu oposición, la fecha del examen, tus franjas de estudio y cada cuánto repasas."
        title="Ajustes"
      />

      {params.guardado === "1" ? (
        <p
          className="rounded-md bg-green-50 px-3 py-2 text-sm leading-6 text-green-800"
          role="status"
        >
          Cambios guardados. Si has cambiado tus franjas, tus repasos o la
          fecha del examen,{" "}
          <Link className="font-bold underline" href="/calendario">
            recalcula tu plan en Calendario
          </Link>{" "}
          para que los tenga en cuenta.
        </p>
      ) : null}

      {params.franjas === "pendiente" ? (
        <p
          className="rounded-md bg-amber-50 px-3 py-2 text-sm leading-6 text-amber-900"
          role="status"
        >
          Las horas de tus franjas y tus días de repaso todavía no se pueden
          guardar. De momento el plan reparte tu tiempo entre los días que
          has puesto, sin horas.
        </p>
      ) : null}

      {params.bolas === "pendiente" ? (
        <p
          className="rounded-md bg-amber-50 px-3 py-2 text-sm leading-6 text-amber-900"
          role="status"
        >
          Las bolas del sorteo todavía no se pueden guardar. De momento el
          Sorteo cuenta {DEFAULT_EXAM_BALLS} bolas.
        </p>
      ) : null}

      <Card>
        <h2 className="text-lg font-semibold text-slate-950">Tu oposición</h2>
        <p className="mt-1 mb-6 text-sm leading-6 text-slate-600">
          Si cambias de especialidad verás el temario de la nueva. Lo que
          tenías marcado en la anterior se conserva por si vuelves.
        </p>
        {data.errorMessage ? (
          <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
            No se pudieron cargar tus ajustes. Inténtalo de nuevo en un momento.
          </p>
        ) : (
          <OnboardingForm
            autonomousCommunities={data.autonomousCommunities}
            educationStages={data.educationStages}
            examBalls={data.examBalls}
            chosenTopicCount={data.chosenTopicCount}
            mode="settings"
            planSettings={data.planSettings}
            profile={data.profile}
            specialties={data.specialties}
          />
        )}
      </Card>

      {leaderboard.profile ? (
        <Card id="clasificacion">
          <h2 className="text-lg font-semibold text-slate-950">Clasificación</h2>
          <p className="mt-1 mb-6 text-sm leading-6 text-slate-600">
            En la{" "}
            <Link className="font-bold text-violet-700 underline" href="/clasificacion">
              clasificación de la semana
            </Link>{" "}
            sales con un apodo, nunca con tu nombre ni tu correo. Te pusimos
            uno al empezar: cámbialo por el que quieras, o deja de salir.
          </p>
          <NicknameForm
            isVisible={leaderboard.profile.isVisible}
            nickname={leaderboard.profile.nickname}
          />
        </Card>
      ) : null}

      <Card>
        <h2 className="text-lg font-semibold text-slate-950">Tu cuenta</h2>
        <p className="mt-1 text-sm leading-6 text-slate-600">
          Has iniciado sesión como {user.email}.
        </p>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button href="/reset-password" variant="secondary">
            Cambiar contraseña
          </Button>
          <LogoutButton />
        </div>
      </Card>

      <DeleteAccountCard />
    </div>
  );
}
