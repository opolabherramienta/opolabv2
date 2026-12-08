import { LogoutButton } from "@/components/auth/LogoutButton";
import { FeedbackLink } from "@/components/feedback/FeedbackLink";
import { LegalLinks } from "@/components/legal/LegalPage";
import { Sidebar, type SidebarItem } from "@/components/layout/Sidebar";
import { DailyCheckIn } from "@/components/rewards/DailyCheckIn";

const privateItems: SidebarItem[] = [
  { href: "/dashboard", label: "Inicio", icon: "home" },
  { href: "/hoy", label: "Hoy", icon: "check" },
  { href: "/temas", label: "Tus temas", icon: "balls", shortLabel: "Temas" },
  { href: "/practicos", label: "Prácticos", icon: "flask" },
  { href: "/calendario", label: "Calendario", icon: "calendar", shortLabel: "Agenda" },
  { href: "/progreso", label: "Progreso", icon: "chart" },
  { href: "/sorteo", label: "Sorteo", icon: "target" },
  { href: "/simulacro", label: "Simulacro", icon: "clock" },
  { href: "/parte-b", label: "Parte B", icon: "board" },
  { href: "/clasificacion", label: "Clasificación", icon: "trophy" },
  { href: "/temarios", label: "Temarios", icon: "book" },
  { href: "/pro", label: "OpoLab Pro", icon: "star" },
  { href: "/ajustes", label: "Ajustes", icon: "settings" },
];

export default function PrivateLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen lg:flex">
      <Sidebar
        footerAction={<LogoutButton />}
        items={privateItems}
        productName="OpoLab"
      />
      <main className="min-w-0 flex-1 px-4 pt-6 pb-28 sm:px-6 lg:px-10 lg:py-10 print:p-0">
        <div className="mx-auto w-full max-w-5xl print:max-w-none">
          {children}
          <div className="print:hidden">
            <FeedbackLink />
            <LegalLinks className="mt-3 justify-center text-xs font-medium text-slate-400" />
          </div>
        </div>
      </main>
      <DailyCheckIn />
    </div>
  );
}
