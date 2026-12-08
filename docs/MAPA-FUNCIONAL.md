# OpoLab: qué hace la app, pantalla a pantalla

Auditoría funcional en lenguaje llano, para Silvia y para cualquiera que no
programe. Hecha leyendo el código el 24 de noviembre de 2026 y corregida
el 27 con lo arreglado el día 26 (y al día con lo hecho hasta la fase F,
8 de diciembre). Si algo de
aquí no coincide con lo que ves en la app, manda la app: díselo a Claude con
`/silvia` y lo corregimos.

Leyenda: ✅ lo hace · ⚠️ a medias o con fallos conocidos · ❌ no lo hace.
Lo que está pendiente y su orden está en `docs/ESTADO.md`.

## Lo que ve hoy el público (opolab.net)

La web está en modo "próximamente": no se puede crear cuenta. Quien ya
tiene cuenta (Dani, Silvia, la beta) entra por "Ya tengo acceso".

**Página "próximamente"**
- ✅ Dice "Abrimos en enero de 2027" y "Las 69 especialidades de
  Secundaria, desde Castilla-La Mancha" (temarios oficiales: ESO y
  Bachillerato, idiomas, FP por familias y lenguas propias).
- ✅ Explica el bombo, el plan que se hace solo, los repasos (a la semana
  y después por rondas, más seguidas al acercarse el examen) y la racha,
  experiencia y niveles. Con el vídeo de un minuto (⚠️ el vídeo aún enseña
  los repasos antiguos, a 3, 7, 14 y 30 días).
- ✅ Formulario de lista de espera: correo (obligatorio), especialidad y
  comunidad (opcionales, con "Prefiero no decirlo") y casilla de
  consentimiento.
  - Especialidades del formulario: las 69, por los mismos grupos que en la
    app, las lenguas propias con su comunidad ("Lengua y Literatura Vasca
    (Navarra)") y "Otra especialidad" al final.
  - Comunidades: las 17 más Ceuta y Melilla.
- ✅ Al apuntarse llega un correo de bienvenida ("Estás dentro"). Dice que
  el planificador será gratis y que más adelante habrá un Coach de pago para
  ensayar la exposición. Si alguien repite correo, no recibe otro.
- ✅ Freno a abusos: 5 intentos por hora desde la misma conexión.
- ❌ Darse de baja de la lista uno mismo (hay que escribir por correo).

**Buscadores y enlaces compartidos** (8 de diciembre)
- ✅ `robots.txt` y `sitemap.xml`: Google puede leer la portada y las
  páginas legales; lo de dentro de la app queda cerrado.
- ✅ Al pegar un enlace de opolab.net en WhatsApp o redes sale una imagen
  con el logo y "Que la bola que salga sea una de las tuyas."
- ✅ "Preguntas frecuentes" al final de la portada (ocho preguntas; se
  abren al tocarlas) y las mismas en el formato que lee Google.
- ✅ `opolab.net/llms.txt`: resumen para ChatGPT, Gemini y compañía.
- ✅ Google Search Console: opolab.net verificado y sitemap enviado (8 de
  diciembre). ❌ Bing Webmaster Tools (Dani).
- ✅ Temarios públicos, sin cuenta: `opolab.net/temario` (las 69
  especialidades) y una página por cada una con todos sus temas y la
  probabilidad de que salga uno según cuántos lleves (con 4 bolas).
  ⚠️ 68 temarios están sin revisar; cada página pide avisar de erratas.
- ✅ Bloque "Contigo desde el primer día hasta el examen" en la portada:
  gratis para organizar, Pro más adelante para ensayar, y que no
  sustituye a la academia.
- ✅ Calculadora de bolas pública, sin cuenta
  (`opolab.net/calculadora-de-bolas`): el bombo del Sorteo con los temas
  y las bolas que diga el visitante.
- ❌ Páginas por comunidad o convocatoria (fase H1).

**Entrar y contraseña**
- ✅ Entrar con correo y contraseña. "He olvidado mi contraseña" manda un
  enlace por correo.
- ⚠️ Recuperar la contraseña en opolab.net está sin probar de principio a fin.
- ⚠️ Algunos errores salen en inglés o sin tildes ("sesion").
- ❌ Entrar con Google, "recordarme".

## Primera vez: configurar la oposición

Obligatorio antes de usar la app. Pide 9 cosas de golpe:
- Etapa educativa, comunidad autónoma y especialidad (en ese orden). Las
  especialidades salen por grupos: Asignaturas de ESO y Bachillerato,
  Idiomas, Lenguas de cada comunidad, Artes y Educación Física,
  Orientación y FP por familias ("FP · Sanidad", "FP · Informática y
  comunicaciones"...). Las lenguas propias (gallego, catalán, valenciano,
  euskera) solo salen si eliges su comunidad, y no se pueden guardar con
  otra.
- Fecha del examen (opcional desde el 26 de noviembre; no admite fechas
  pasadas).
- Tus franjas de estudio: por cada día de la semana, a qué horas estudias
  ("de 16:00 a 19:00"), y varias en un día si quieres. De ahí salen las
  horas por semana y los días (ya no se preguntan). Viene propuesto de
  lunes a viernes de 16:00 a 18:00. ⚠️ Las horas solo se guardan cuando
  Dani ejecute el SQL del 1 de diciembre; hasta entonces cuentan los días
  y el total de horas.
- Bolas que salen en el sorteo del examen (opcional; desde el 4 de
  diciembre). Vacío: las de tu comunidad (Castilla-La Mancha, 4) o 4 si
  aún no sabemos las suyas.
- Minutos por tema (60) y por práctico (90).
- Objetivo principal (primera vuelta, repasar, prácticos, simulacros,
  preparación general).

Cosas a saber:
- ⚠️ **La comunidad casi no cambia nada**: decide las bolas del Sorteo,
  pero no las fechas ni el plan.
- ⚠️ **El objetivo principal se guarda pero no se usa** en ningún sitio.
- ✅ Cada día tiene el tiempo de sus franjas: se puede decir "el martes 3
  horas y el jueves 1". ❌ No se pueden marcar vacaciones o semanas
  bloqueadas.
- ✅ Las 69 especialidades del Excel de Silvia con su temario oficial
  (4.755 temas, de 49 a 75 por especialidad). ⚠️ Los enunciados vienen de
  transcripciones de academias (Oporama, Convocia...) y pueden traer
  alguna errata; Biología y Geología es la única revisada.

## El menú

- Ordenador: Inicio, Hoy, Tus temas, Prácticos, Calendario, Progreso, Sorteo,
  Simulacro, Parte B, Clasificación, Temarios, OpoLab Pro (desde la fase
  G, también en el "Más" del móvil), Ajustes y Cerrar sesión.
- Móvil: abajo Inicio, Hoy, Temas (es "Tus temas", acortado), Prácticos y Agenda;
  arriba, el botón "Más" abre un menú con Progreso, Sorteo, Simulacro,
  Parte B, Clasificación, Temarios y Ajustes (desde la fase F, 8 de
  diciembre: antes eran iconos sueltos y ya no cabían). Cerrar sesión solo
  desde Ajustes.
- Premio por entrar (fase E, 4 de diciembre): la primera vez que abres la
  app cada día sale abajo una tarjeta "Premio de hoy: +5 XP · N días
  seguidos entrando". ⚠️ Necesita su SQL (ver ESTADO); sin él no sale.

## Inicio

Resumen de cómo vas. Casi todo es para mirar.
- ✅ Cuenta atrás: "N días para tu examen", con fecha, especialidad y
  comunidad.
- ✅ Esta semana: sesiones hechas de las previstas (de lunes a domingo).
- ✅ Racha y nivel con su experiencia (ver "Racha, experiencia y niveles").
- ✅ Tu bombo: todas las bolas coloreadas según cómo las llevas. Tocar una
  la elige o la quita (si ya tiene trabajo, pregunta antes). Al lado,
  enlace al Sorteo.
- ✅ Lo siguiente: las 5 próximas sesiones.
- ✅ Botón "Crear mi plan" si aún no hay plan.
- ⚠️ Al crear el plan desaparece la tarjeta con el resumen (y con ella el
  aviso de "no te da tiempo").
- ✅ Primeros pasos guiados el primer día (elegir temas y luego crear el
  plan).

## El plan automático: cómo decide

Se crea desde Inicio o Calendario y se recalcula desde Calendario.
- Usa: fecha del examen, tus franjas de estudio, cada cuántos días
  repasas, minutos por tema y práctico, los
  temas que marcaste "Lo llevo" (con su prioridad) y tus prácticos no
  dominados.
- **No usa** la comunidad ni el objetivo principal.
- Orden de los temas nuevos: prioridad alta, media, baja; dentro de cada
  una, por número de tema.
- **Ritmo**: intenta terminar la primera vuelta al temario cuando ha pasado
  el 75 % del tiempo hasta el examen, para dejar el último cuarto a repasar.
- **Repasos**: cada tema vuelve por primera vez a la semana de estudiarlo
  y después cada N días, hasta el examen (cada repaso dura la mitad que el
  tema, mínimo 20 minutos). N lo eliges en Ajustes, por etapas: con más de
  3 meses por delante, en los últimos 3 meses y en el último mes. Si no
  eliges: tantos días como temas llevas (20 temas, cada 20 días), la mitad
  en los últimos tres meses y la cuarta parte en el último. Nunca dos
  repasos del mismo tema en la misma semana, salvo al final si el ritmo
  es de menos de 7 días.
- Todos los temas estudiados entran en las rondas, también los que tenías
  de antes y los que dominas. Si un día no caben todos, van primero los
  que llevan más tiempo sin verse y los que peor dominas; el resto espera.
- Los temas nuevos van antes que los repasos.
- **Horas**: con franjas, cada sesión sale con su hora dentro de una
  franja ("16:00–17:00"), sin pisarse. ⚠️ No sabe que una franja de hoy ya
  ha pasado.
- **Práctico**: uno por semana, el penúltimo día de estudio, rotando entre
  los no dominados.
- **Simulacro**: uno cada dos semanas, el último día de estudio, de un tema
  ya estudiado. Texto: "escribe o canta el tema completo con el tiempo del
  examen, sin apuntes".
- Planifica como mucho 40 semanas.
- Con poco tiempo, el práctico y el simulacro siguen entrando si caben en
  las horas de la semana; los temas nuevos se reparten lo que queda. No hay
  aviso de "no te da tiempo"; si un tema no cabe, se dice que no cabe
  todavía.
- Recalcular sustituye las sesiones automáticas pendientes; respeta las que
  pusiste a mano y las hechas.

Fallos conocidos del plan (en arreglo, ver ESTADO.md):
- ⚠️ Con pocas horas se pasa: un día vacío siempre admite una sesión aunque
  no quepa.
- ⚠️ Al recalcular, el práctico y el simulacro empiezan siempre por el mismo.
- ⚠️ Cambiar franjas, repasos, fecha o temas no recalcula el plan: hay que
  recalcular a mano (Ajustes lo recuerda al guardar).
- ❌ No contempla la parte B (programación y exposición), ni el número de
  bolas que se sacan en cada comunidad.

## Hoy

Lo que toca hoy, lo atrasado y un vistazo a mañana.
- ✅ Marcar cada sesión como hecha (confeti y "+XP") o desmarcarla.
- ✅ "Dejar para mañana" y "Mover a…" (eliges el día, de hoy en adelante).
- ✅ Barra "Esta semana": sesiones hechas de las de lunes a domingo, en %.
- ✅ Cada sesión con su hora ("16:00–17:30") y en orden, si el plan se hizo
  con franjas.
- ✅ "Se te ha quedado atrás": lo pendiente de días pasados, con "Hacerla
  hoy".
- ✅ Al completar: un tema nuevo pasa a "estudiado", un repaso o simulacro
  suma uno al tema, un práctico suma un intento.
- ✅ En las sesiones de simulacro, "Empezar simulacro" abre la cuenta atrás
  (ver Simulacro).
- ❌ Crear, editar o borrar sesiones (eso en Calendario), ver el tema.

## Tus temas (antes "Temas")

Elegir qué temas llevas y apuntar cómo los tienes.
- ✅ El bombo con todas las bolas (75 en Biología y Geología). Colores: gris
  sin elegir, blanco elegido, amarillo en marcha, azul estudiado, verde
  dominado.
- ✅ El bombo tiene dos modos: "Elegir temas" (todas las bolas; tocar una
  la elige o la quita) y "Tus temas" (solo las tuyas; tocar abre el tema).
- ✅ Filtros: los míos (el de entrada si ya has elegido), en marcha,
  estudiados, dominados, no los llevo y todos.
- ✅ En cada tema: "Lo llevo", "Resumen hecho", "Estudiado", contadores de
  repasos y simulacros, cuánto lo dominas (bajo, medio, alto), prioridad y
  notas libres. Se guarda solo.
- ✅ "Llevar todos" y "No llevar ninguno", los dos con confirmación.
- ✅ Marcar "Estudiado" aquí cuenta: da experiencia y racha y programa los
  repasos.
- ❌ Buscador, añadir un tema propio, adjuntar archivos.

## Sorteo

El bombo del examen, para probar suerte (hecho el 4 de diciembre).
- ✅ Un bombo con todas tus bolas, con sus colores. "Girar el bombo": da
  dos vueltas, salen las bolas una a una y dice cuáles llevas ("¡Sale un
  tema tuyo! Elegirías el 12").
- ✅ Cuántas bolas salen: las tuyas de Ajustes, si no las de tu comunidad,
  si no 4. Con − y + se prueban otras sin guardarlas.
- ✅ Tus posibilidades: la probabilidad de que salga al menos un tema
  tuyo (con 75 temas, 4 bolas y 30 elegidos, un 88 %).
- ✅ "¿Y si llevaras más?": una barra para probar con más o menos temas, y
  cuántos hacen falta para un 50, un 75 y un 90 %.
- ✅ Tras varios sorteos compara lo que ha salido con la cuenta ("en 8 de
  10 ha salido un tema tuyo; la cuenta dice 88 %").
- ✅ Enlazado desde el bombo de Inicio y el de Temas ("Girarlo").

## Simulacro

El examen con reloj, a pantalla completa (hecho el 4 de diciembre, fase E).
- ✅ Eliges qué parte: Teoría (2 h), Práctico (2 h) o Día completo (2 h de
  teoría, media hora de descanso y 2 h de práctico).
- ✅ Si tienes sesiones de simulacro en el plan (de dos semanas antes a
  dos después), eliges cuál es; desde Hoy llega ya elegida.
- ✅ La pantalla entera en morado con la cuenta atrás. Pausar y seguir;
  terminar antes (pide confirmación). Pantalla completa en ordenador y
  Android; en iPhone el morado tapa la página pero se ve la barra del
  navegador.
- ✅ Avisa (pitido, vibración y un cartel amarillo) cuando quedan 15
  minutos de cada parte y al cambiar de parte. El descanso va en un morado
  más claro.
- ✅ La pantalla no se apaga mientras dura (en los navegadores que lo
  permiten). Si recargas o sales, el tiempo sigue y lo retoma.
- ✅ Al terminar: "Marcar la sesión como hecha" (suma XP y un simulacro al
  tema) o, si no era del plan, "Apuntarlo en el calendario" de hoy.
- ❌ Sacar las bolas dentro del simulacro (hay un enlace al Sorteo) o
  guardar lo escrito. La parte B se cronometra en su pantalla (Parte B).

## Parte B

La segunda prueba: programación didáctica y unidades didácticas (hecho el
8 de diciembre, fase F). ⚠️ Necesita su SQL (ver ESTADO); sin él la
pantalla dice que todavía no está disponible.
- ✅ Arriba, cómo es la prueba según Silvia (Castilla-La Mancha):
  programación de 60 páginas como máximo defendida en media hora; de tus
  12 unidades salen 3 bolas, eliges una y la expones en media hora. Los
  tres números se pueden cambiar.
- ✅ Tu programación: cómo la llevas (sin empezar, en marcha, terminada),
  páginas escritas y máximo (avisa en rojo si te pasas), fecha de entrega
  con los días que faltan y notas.
- ✅ Tus unidades didácticas: 12 por defecto (de 1 a 30), cada una con su
  título, cómo la llevas (sin empezar, en marcha, lista) y cuántas veces
  la has ensayado y cuándo la última.
- ✅ El sorteo de la unidad: saca 3 bolas (de 1 a 10) de tus unidades y
  dice la probabilidad de que salga al menos una que tienes lista (con 3
  listas de 12 y 3 bolas, 62 %).
- ✅ Ensayo con cuenta atrás: de una unidad o de la defensa de la
  programación, a pantalla morada como el simulacro. 30 minutos por
  defecto (15, 20, 30, 45 o 60). Pausar, terminar antes, aviso con pitido
  cuando quedan 5 minutos y al acabar; la pantalla no se apaga y si
  recargas lo retoma. Al terminar, "Apuntar el ensayo" suma uno a la
  unidad (y la pasa a "en marcha" si estaba sin empezar) o a la defensa.
- ❌ Los ensayos no dan experiencia ni salen en el calendario, y el plan
  automático no reparte tiempo para la parte B: es una pantalla aparte.
- ❌ Guardar la programación o las unidades escritas (solo títulos y
  estado), ni el Coach de exposición con IA (parte de pago).

## Clasificación

Quién ha sumado más esta semana (hecho el 8 de diciembre, fase F).
⚠️ Necesita su SQL; sin él dice que todavía no está disponible.
- ✅ Dos tablas: "Mi especialidad" y "General". Y dos semanas: esta y la
  pasada. Podio con los tres primeros y lista hasta el puesto 50; tu fila
  sale marcada, también si vas por debajo del 50.
- ✅ De cada persona se ve solo el apodo, la especialidad (en General),
  los puntos de la semana y cuántos días ha estudiado. Nunca nombre ni
  correo.
- ✅ Todos salen desde el primer día con un apodo inventado ("Bola 4821",
  "Repaso 1203"...). Se cambia en Ajustes (de 3 a 20 caracteres, sin
  repetir el de otro) y ahí mismo se puede dejar de salir: entonces nadie
  te ve y tú sigues viendo tus puntos.
- ✅ Puntos: los de la experiencia por sesión completada (tema nuevo 20,
  repaso 10, práctico 15, simulacro 30) más 5 por cada día que abres la
  app. Sin el extra por racha. Como mucho 120 puntos de sesiones al día.
  Semana de lunes a domingo; el lunes todos a cero.
- ⚠️ Los puntos no son iguales que "XP de la semana" de Hoy y Progreso
  (aquí no cuenta el extra por racha y hay tope diario). La pantalla lo
  explica.
- ⚠️ Se puede hacer trampa marcando sesiones sin hacerlas, pero el tope
  diario lo limita y nadie puede escribirse puntos: los calcula la base de
  datos.
- ❌ Premios por ganar la semana, historial de semanas anteriores a la
  pasada, amigos o grupos, y avisar o moderar un apodo ofensivo (hay una
  lista corta de palabras que no se aceptan).

## Temarios

"Próximamente": temas desarrollados (hecho el 8 de diciembre, fase F).
- ✅ Cuenta que vendrán los temas desarrollados de tu especialidad.
- ✅ "Avísame cuando estén": te apunta con tu especialidad de ese
  momento; se puede quitar. ⚠️ Necesita su SQL; sin él dice que muy pronto
  te podrás apuntar.
- ✅ "Pregúntanos por WhatsApp": abre un chat con el mensaje ya escrito.
  ⚠️ Solo sale si Dani pone el número (variable
  `NEXT_PUBLIC_WHATSAPP_NUMBER` en Vercel); sin número, no hay botón.
- ✅ Dani ve en `/admin/interes-temarios` cuántos se han apuntado por
  especialidad.
- ❌ No hay temas, precios ni compra: se venderán sueltos, después de
  abrir, cuando haya un temario completo (decidido en la fase G).

## OpoLab Pro

"Próximamente": la parte de pago (hecho el 8 de diciembre, fase G). OpoLab
abre gratis; no se cobra nada hasta que exista el Coach.
- ✅ Cuenta que todo lo de hoy es gratis y lo seguirá siendo, y que Pro
  llegará con un Coach para ensayar la exposición. Sin precio.
- ✅ "Avísame cuando llegue": te apunta con tu especialidad; se puede
  quitar. Antes, opcional, "¿Cuánto te parecería razonable?" (menos de
  10 €, de 10 a 15, de 15 a 25 o más de 25 al mes). ⚠️ Necesita su SQL;
  sin él dice que muy pronto te podrás apuntar.
- ✅ Dani ve en `/admin/interes-pro` cuántos se han apuntado, qué precio
  les parece razonable y de qué especialidades son.
- ✅ La portada (antes y después de abrir) y el correo de bienvenida
  dicen lo mismo: "¿Y cuánto cuesta?".
- ❌ No hay Coach, precios ni cobros (Stripe): después de abrir.

## Prácticos

Tu lista de supuestos prácticos. Empieza vacía: los apunta cada uno.
- ✅ Añadir práctico (nombre y notas), cambiarle el nombre.
- ✅ Estado: sin empezar, trabajado, dominado. "+1 intento".
- ❌ Borrar un práctico, restar un intento, ligarlo a un tema, filtrar,
  ver las fechas de cada intento.
- ❌ No hay catálogo de prácticos tipo por especialidad.
- ⚠️ No van por especialidad: si cambias, sigues viendo los mismos.

## Calendario

Tus sesiones por mes, por semana o varios meses a la vista.
- ✅ Tres pestañas: Mes, Semana y Varios meses (fase E, 4 de diciembre).
- ✅ Vista de mes, con puntos de color por tipo (tema, práctico, descanso,
  hecha).
- ✅ Vista de semana: un renglón por día con sus sesiones (hora, título,
  hecha), la barra "Esta semana" con su % y flechas para ir de semana en
  semana. Pulsar un día lo abre al lado para editarlo.
- ✅ Varios meses (3 o 6): los días que quedan para el examen, el día del
  examen en rojo, un punto por cada tipo de sesión del día (tema nuevo,
  repaso, simulacro, práctico, descanso) y una nota por mes que se guarda
  sola al salir de la casilla. Pulsar un día lleva a ese mes. ⚠️ Las notas
  necesitan su SQL (ver ESTADO); sin él se ve todo salvo las notas.
- ✅ "Descargar PDF": abre el planning listo para imprimir (semana, mes o
  trimestre, con flechas para cambiar de periodo). "Guardar en PDF" abre la
  ventana de imprimir del navegador, donde se elige "Guardar como PDF". Sale
  en A4 apaisado: cada sesión con su hora, su color y ✓ si está hecha,
  también las puestas a mano; el día del examen, los días que quedan y las
  notas del mes. En trimestre, un mes por hoja.
- ✅ Pulsar un día: ver sus sesiones por orden de hora, marcarlas,
  editarlas (título, día, hora, tipo, estado, notas) o borrarlas.
- ✅ Cada sesión enseña su hora ("16:00–17:00") si el plan se hizo con
  franjas o se la pusiste tú.
- ✅ Añadir una sesión a mano (tipo, día, notas). Con tipo Tema o Práctico se elige de un desplegable uno de tus temas (y si toca estudiar, repasar o simulacro) o de tus prácticos, y al completarla cuenta en su progreso; o "Otro" para escribirla libre.
- ✅ Crear o recalcular el plan.
- ⚠️ Borrar una sesión suelta no pide confirmación.
- ✅ "Borrar varias sesiones": esta semana, este mes o todo el plan
  automático, con confirmación. Solo lo pendiente; lo hecho se queda.
- ⚠️ Repasos y simulacros salen como "Tema", con el mismo color.
- ❌ Una sesión puesta a mano no se puede ligar a un tema concreto.
- ❌ Duración de una sesión a mano, sesiones que se repiten, arrastrar
  de un día a otro, pasarlo a Google Calendar, sacar el planning como
  imagen.

## Progreso

Cómo va la semana y desglose. Solo para mirar.
- ✅ Un porcentaje: sesiones hechas de las de esta semana (de lunes a
  domingo). Antes era una media de todo, que nunca llega a 100 % porque el
  temario se repasa hasta el examen (Silvia, 27 de noviembre).
- ✅ Bloques de temas, prácticos y sesiones.
- ✅ "Tu siguiente paso": consejos según reglas fijas (p. ej. "recalcula el
  plan" si hay 5 o más atrasadas).
- ✅ Premio por entrar (fase E): días seguidos entrando, tu mejor racha,
  días libres guardados, XP ganada y cuántos días faltan para el próximo
  día libre.
- ✅ Medallas (fase E): 12, conseguidas en color y las demás en gris con
  cuánto falta ("3 de 10"). Ver "Racha, experiencia y niveles".
- ❌ Gráficas en el tiempo, horas hechas frente a previstas, racha o nivel.
  La probabilidad de que salga un tema tuyo está en Sorteo.

## Ajustes

- ✅ Cambiar todo lo de la configuración inicial, franjas incluidas. Si
  cambias de especialidad, lo de la anterior se conserva por si vuelves.
- ✅ Bolas del sorteo del examen (ver configuración inicial).
- ✅ "Cada cuántos días repasas un tema": tres casillas (más de 3 meses,
  últimos 3 meses, último mes). Vacías, lo calcula OpoLab y enseña el
  número que usaría.
- ✅ Clasificación (fase F): tu apodo y la casilla "Salir en la
  clasificación".
- ✅ Cambiar contraseña (⚠️ no pide la actual) y cerrar sesión.
- ✅ Borrar la cuenta (con doble confirmación; ⚠️ sin probar en opolab.net).
- ❌ Cambiar el nombre o el correo, descargar tus datos, avisos o
  recordatorios.

## Racha, experiencia y niveles

Todo sale de las sesiones marcadas como hechas en Hoy o Calendario.
- Experiencia por sesión: tema nuevo 20, repaso 10, práctico 15,
  simulacro 30, descanso 0. Con racha de 5 días o más, +5 por sesión.
- Racha: días con alguna sesión hecha. ⚠️ Solo se rompe tras 7 días sin
  estudiar, no hace falta estudiar a diario (y la app no lo explica bien).
- 10 niveles: Opositor novel (0), Estudiante constante (200), Preparador
  dedicado (500), Especialista (900), Opositor experto (1400), Maestro del
  temario (2000), Opositor élite (2800), Crack de la oposición (3800), Gran
  maestro (5000), Catedrático supremo (6500).
- Premio por entrar (fase E): 5 XP el primer día que abres la app; desde 7
  días seguidos, 10. Cada 7 días seguidos se guarda un día libre (como
  mucho 2): si un día no entras, se gasta solo y la racha de entrar sigue.
  Esta racha es aparte de la de estudio (que ya aguanta 6 días sin
  estudiar). La XP del premio cuenta para el nivel.
- Medallas (fase E): Primer paso (1 sesión), Diez bolas (10 temas
  estudiados), Primera vuelta al temario (todos los tuyos estudiados),
  Cincuenta repasos, Primer simulacro, Diez simulacros, Práctico dominado,
  Una semana de racha (7 días de estudio), Un mes de racha (30), Siete
  mañanas (7 días seguidos entrando), Treinta mañanas (30) y Especialista
  (nivel 5).
- ✅ Clasificación semanal con apodos (fase F): ver "Clasificación".
- ❌ Recordatorios.

## Lo que no existe todavía

- ✅ "Cuéntanos qué falla": enlace al pie de cada pantalla, con su
  formulario (⚠️ sin probar en opolab.net).
- ✅ Panel de control de administrador en `/admin` (8 de diciembre; solo
  lo ve la cuenta de Dani): si algo está caído (portada, temarios
  públicos, entrar, base de datos, cuentas, correo, SQL sin ejecutar),
  visitas por día, lista de espera, cuentas y uso, mensajes e interés.
  Las visitas se cuentan con un contador propio, sin cookies. ❌ Las
  pantallas de Especialidades, Temas y Usuarios siguen vacías: los
  temarios se cargan a mano con SQL.
- ✅ Aviso legal, privacidad y cookies, y páginas de error propias (hechos
  el 26 de noviembre).
- El Coach de exposición con IA, que será la parte de pago. La Parte B
  (programación y unidades, con sorteo y ensayos) ya existe desde la fase
  F; lo que no hay es que el plan automático le reparta tiempo.
- Vender temas desarrollados: hay pantalla "Próximamente" (Temarios); la
  venta va con la fase G.
- Datos por comunidad: fechas de convocatoria de Castilla-La Mancha (es lo
  que debe estar bien al abrir). Las bolas ya están (4, fase D).

## Para Claude: dónde mirar en el código

Pantallas en `app/(private)/*` y `components/*` (Hoy: `components/today`,
Temas: `components/topics`, Calendario: `components/calendar`...). Plan:
`lib/study/planner.ts` y `app/plan/actions.ts`. Experiencia y niveles:
`lib/study/gamification.ts`; premio diario `lib/study/checkins.ts` y
`app/rewards/actions.ts`; medallas `lib/study/medals.ts`. Simulacro:
`components/simulacro/`, `lib/study/simulacro.ts`. Vistas de semana y
meses: `components/calendar/week-view.tsx` y `months-view.tsx`; PDF:
`components/calendar/print-sheet.tsx` y `app/(private)/calendario/imprimir`. Sorteo: `components/draw/`, la cuenta en
`lib/exam/draw.ts`. Página próximamente y lista de espera:
`components/landing/`, `app/waitlist/actions.ts`, `lib/email/`. Admin:
`app/admin/`. Fase F: clasificación en `lib/leaderboard/` (apodos y forma
de la tabla), `components/leaderboard/`, `app/leaderboard/actions.ts` y la
función `get_weekly_leaderboard` del SQL del 8 de diciembre, que es quien
calcula los puntos (si cambian los XP de `lib/study/gamification.ts` hay
que cambiarlos también ahí; una prueba lo vigila); Parte B en
`lib/part-b/units.ts` y `components/part-b/part-b-client.tsx`; Temarios en
`components/store/`, `app/store/actions.ts` y `lib/contact.ts` (WhatsApp);
menú "Más" del móvil en `components/layout/Sidebar.tsx`. Buscadores: `lib/site.ts`
(dirección, páginas públicas y rutas cerradas), `app/robots.ts`,
`app/sitemap.ts`, `app/opengraph-image.tsx`, `lib/faq.ts`,
`lib/structured-data.ts`, `components/landing/faq.tsx` y `app/llms.txt/route.ts`. Temarios
públicos: `app/temario/`, `components/temario/PublicFrame.tsx`,
`lib/specialties/public.ts` y `lib/specialties/temarios-data.json`.
