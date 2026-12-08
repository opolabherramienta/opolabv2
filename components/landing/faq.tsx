import { faqItems } from "@/lib/faq";
import { homeStructuredData } from "@/lib/structured-data";

// Questions and answers on the public page, and the same ones in the
// format search engines read. `open` is false on the coming-soon page.
export function Faq({ open }: { open: boolean }) {
  const items = faqItems(open);

  return (
    <section className="mx-auto w-full max-w-6xl px-5 pb-16 sm:pb-20" id="preguntas">
      <h2 className="text-3xl font-extrabold text-slate-950 sm:text-4xl">Preguntas frecuentes</h2>
      <div className="mt-8 grid grid-cols-1 gap-3">
        {items.map((item) => (
          <details className="edge group px-5 py-4 sm:px-6" key={item.question}>
            <summary className="flex min-h-10 cursor-pointer list-none items-center justify-between gap-4 text-lg font-extrabold text-slate-950 [&::-webkit-details-marker]:hidden">
              <h3>{item.question}</h3>
              <span
                aria-hidden
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-violet-100 text-xl leading-none font-extrabold text-violet-700 transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-2 max-w-3xl text-base leading-7 text-slate-600">{item.answer}</p>
          </details>
        ))}
      </div>
      <script
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(homeStructuredData(open)).replace(/</g, "\\u003c"),
        }}
        type="application/ld+json"
      />
    </section>
  );
}
