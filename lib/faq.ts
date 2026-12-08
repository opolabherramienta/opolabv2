// The questions people (and the assistants they ask: ChatGPT, Gemini,
// Perplexity, Claude) put about OpoLab, with short answers that can be
// quoted on their own. One list feeds the section on the home page, the
// structured data for Google and /llms.txt, so the three always agree.
// Every figure here is checked by tests/logic/seo.test.mjs.

export type FaqItem = { question: string; answer: string };

/** `open` is false while the site only shows the coming-soon page. */
export function faqItems(open: boolean): FaqItem[] {
  return [
    {
      question: "¿Qué es OpoLab?",
      answer:
        "OpoLab es un planificador de estudio para opositores a profesorado de Secundaria en España. Carga el temario oficial de tu especialidad, convierte cada tema en una bola y, con tu fecha de examen y tus franjas de estudio, reparte solo los temas nuevos, los repasos, los prácticos y los simulacros en un calendario.",
    },
    {
      question: "¿Para qué oposiciones sirve?",
      answer:
        "Para las oposiciones a profesorado de Secundaria, con los temarios oficiales de 69 especialidades y 4.755 temas: las asignaturas de ESO y Bachillerato, los idiomas, Orientación, la Formación Profesional por familias y las lenguas propias de cada comunidad. Empezamos por Castilla-La Mancha, pero sirve en cualquier comunidad: tú eliges cuántas bolas saca tu tribunal.",
    },
    {
      question: "¿Cuántos temas hay que estudiar para que salga uno en el sorteo?",
      answer:
        "Depende de cuántos temas tenga tu temario y de cuántas bolas saque el tribunal. Con un temario de 75 temas y 4 bolas, si llevas 20 temas tienes un 72 % de probabilidad de que salga al menos uno de los tuyos; con 30 temas, un 88 %; y a partir de 33 temas pasas del 90 %. OpoLab hace esa cuenta con tus números y te deja girar el bombo para verlo; sin cuenta, en opolab.net/calculadora-de-bolas.",
    },
    {
      question: "¿Cómo organiza OpoLab los repasos?",
      answer:
        "Cada tema vuelve por primera vez a la semana de estudiarlo y después por rondas hasta el examen. Si no dices otra cosa, repasas cada tema cada tantos días como temas llevas (con 20 temas, cada 20 días), el doble de seguido en los últimos tres meses y cuatro veces más seguido en el último mes. Puedes cambiar esos ritmos en Ajustes.",
    },
    {
      question: "¿Qué más tiene además del plan de estudio?",
      answer:
        "Un sorteo con bombo que calcula tus posibilidades, un simulacro de examen con cuenta atrás de dos horas, la segunda prueba (programación didáctica y unidades, con sorteo y ensayo con reloj), calendario por semanas y meses que se descarga en PDF, racha y niveles, y una clasificación semanal con apodos.",
    },
    {
      question: "¿Cuánto cuesta OpoLab?",
      answer: open
        ? "El planificador es gratis: temas, plan, calendario, sorteo, simulacros y la segunda prueba. Más adelante llegará OpoLab Pro, de pago, con un Coach para ensayar la exposición. Todavía no tiene precio, y lo gratis seguirá siéndolo."
        : "El planificador será gratis: temas, plan, calendario, sorteo, simulacros y la segunda prueba. Más adelante llegará OpoLab Pro, de pago, con un Coach para ensayar la exposición. Todavía no tiene precio, y lo gratis seguirá siéndolo.",
    },
    {
      question: "¿Sustituye a la academia o al preparador?",
      answer:
        "No. OpoLab no da clase ni escribe los temas: organiza tu estudio. Te dice qué toca cada día, cuándo repasar y cómo vas, y se usa junto a tu academia, tu preparador o tus propios temas.",
    },
    ...(open
      ? []
      : [
          {
            question: "¿Cuándo se puede empezar a usar?",
            answer:
              "OpoLab abre el registro en enero de 2027. Hasta entonces puedes apuntarte gratis a la lista de espera en opolab.net: quien esté en la lista entra primero.",
          },
        ]),
  ];
}
