import { DrawClient, type DrawBall } from "@/components/draw/draw-client";
import type { BallState } from "@/components/ui/Ball";
import { PageHeader } from "@/components/ui/PageHeader";

// Development-only preview with made-up data: 75 topics, 30 of them taken.
// Never reaches production (the dev-preview layout refuses it there).
const states: BallState[] = ["selected", "started", "studied", "mastered"];

const balls: DrawBall[] = Array.from({ length: 75 }, (_, index) => {
  const number = index + 1;
  const taken = (number * 7) % 5 < 2; // 30 of the 75

  return {
    id: `sample-${number}`,
    number,
    title: `Tema de muestra número ${number}`,
    state: taken ? states[number % states.length] : "off",
  };
});

export default function DevPreviewSorteoPage() {
  return (
    <div className="space-y-8">
      <PageHeader
        description="Gira el bombo como el tribunal y mira qué posibilidades tienes de que salga un tema que llevas."
        title="Sorteo"
      />
      <DrawClient balls={balls} ballsSource="community" examBalls={4} />
    </div>
  );
}
