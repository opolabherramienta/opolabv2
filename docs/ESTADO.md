# OpoLab Planner: estado y siguientes pasos

Documento de relevo. Una sesión nueva debe leer esto antes de tocar nada.
Última actualización: 8 de diciembre de 2026 (lo último: calculadora de bolas pública en `/calculadora-de-bolas` y 69 páginas públicas de temario en `/temario`; antes, primera tanda de SEO y GEO, con preguntas frecuentes en la portada, datos estructurados y `llms.txt`; antes, `robots`, `sitemap` e imagen para compartir, commit 4cb60c9; detalle en "Lo que queda para abrir", bloque 2. Antes, el mismo día: buzón de Silvia: entrada 20, texto de Temarios más general y "Temas" pasa a "Tus temas", subido el 8 de diciembre con el commit ae70d2c y comprobado en opolab.net. Antes, el mismo día, fase G empezada: propuesta de pago de Claude escrita en "Fase G", pendiente de que Dani decida, y repaso de todo lo que queda para abrir en "Lo que queda para abrir". Antes, el mismo día: fase F hecha en local: clasificación semanal con apodos, pantalla Temarios "próximamente" con "Avísame" y WhatsApp, y Parte B con programación, unidades, sorteo y ensayo con reloj. Dani ejecutó su SQL, está probada con la cuenta de prueba y subida el 8 de diciembre con el commit a31fa80 y comprobada en opolab.net, con el botón de WhatsApp. La fase E quedó cerrada el 4 de diciembre con el commit ab0e286).

## Qué es

Planificador para opositores a profesorado de Secundaria. Objetivo: abrir el
registro en enero de 2027 con todo, aunque haya que retrasarlo un poco
(decidido por Dani el 27 de noviembre; antes era "cuanto antes, empezando
por Biología y Geología"). Rama de trabajo: `opolab-v2` (GitHub `opolabherramienta/opolabv2`).
`main` sigue en el estado de julio.

Se empieza por Castilla-La Mancha: Dani y Silvia son de allí (dicho por Dani
el 23 de noviembre). Al abrir, lo que tiene que estar bien es esa comunidad:
número de bolas del sorteo, fechas de su convocatoria y textos. El resto de
comunidades puede esperar (el opositor elige cuántas bolas salen). Las
especialidades no: se abre con las 69 (decidido el 27 de noviembre).

## Lo que queda para abrir (repaso del 8 de diciembre)

Pedido por Dani el 8 de diciembre al empezar la fase G: repasar todo lo
pendiente para abrir cuanto antes. Esta lista manda sobre el mapa de
abajo, que se conserva por el detalle. Fases A a F: cerradas y publicadas.

**0. Fase G: decidido por Dani el 8 de diciembre: se abre gratis y sin
cobros.** Stripe y el Coach van después de abrir (propuesta completa en
"Fase G"). Siguen sin decidir los precios (propuesta: 9,99 € al mes o
pase de 59 €; a Dani le parece poco, ver "Cómo quedó la fase G"). G2
hecho el 8 de diciembre en local: el modelo contado en la portada y el
correo y la pantalla "OpoLab Pro, próximamente" con "Avísame", con su
SQL ejecutado, probada con la cuenta de prueba y subida (commit
`014983c`): fase G cerrada. El estudio de mercado del precio está hecho
(`docs/ESTUDIO-PRECIOS.md`, 8 de diciembre) y Dani aprobó la tabla ese
día: Pro 14,99 €, Pro+ 29,99 € y pase hasta el examen 119 € (89 € de
lanzamiento). **Decidido por Dani el 8 de diciembre: los precios se
publican cuando haya Coach**, no antes; hasta entonces la portada, el
correo y `/pro` siguen diciendo "todavía no tiene precio". Queda lo que
se trae de Opolevel (`docs/COMPETENCIA-OPOLEVEL.md`). Después, la fase H (Dani, 8 de diciembre:
se hará más adelante, no ahora); de ella, antes de abrir
solo H1 (SEO) y lo básico de H2; H3 y H4 pueden ir con la beta o después.

**1. Solo Dani (nada de esto necesita a Claude)**

- [ ] Supabase: pasar a plan Pro (unos 25 $ al mes) antes de abrir. En
      el gratuito el proyecto se pausa tras una semana sin uso y no hay
      copias diarias.
- [ ] Vercel: pasar a Pro (unos 20 $ al mes). El plan Hobby es solo para
      uso personal no comercial.
- [ ] Decidir si el registro confirma el correo. Recomendación de
      Claude: sí, enviando con Resend (ya configurado), para frenar
      cuentas falsas y que la clasificación no se llene de ellas.
- [ ] Confirmar que están ejecutados `20261126_feedback.sql` y
      `20261126_borrar_cuenta.sql` (el 26 de noviembre dijo que estaban
      bien; no consta que se ejecutaran).
- [ ] Crear la cuenta de Silvia (cómo, en el bloque 2 del mapa) y que
      haga B4: poner sus franjas, recalcular y decir si los repasos se
      parecen a como estudia.
- [ ] Revisar textos escritos por Claude: portada y correo, privacidad
      (apartado "Qué ven otras personas"), Temarios (tres promesas) y el
      grupo "Asignaturas de ESO y Bachillerato".
- [ ] Castilla-La Mancha: fechas de su convocatoria y textos (con
      Silvia). Las bolas ya están.
- [ ] Mandar un WhatsApp de prueba desde Temarios y ver a qué teléfono
      llega; abrir `/admin/interes-temarios` con su cuenta.
- [ ] Borrar de `waitlist` las tres filas de prueba y decidir si se
      manda la bienvenida a quien se apuntó antes del 24 de noviembre.
- [ ] `www.opolab.net`: registro DNS en Namecheap y añadirlo en Vercel.
- [ ] `recharts` y `sonner` en `package.json` (sin subir y sin uso,
      comprobado el 8 de diciembre): Claude recomienda quitarlos.
- [ ] Panel de administrador: ejecutar en Supabase
      `supabase/proposals/20261208_panel_admin.sql`, abrir `/admin` con
      su cuenta (Claude no puede: no es su cuenta) y revisar el párrafo
      nuevo "Contador de visitas" de la política de cookies.

Añadido el 8 de diciembre, al cerrar la sesión de SEO y GEO (lo pidió
Dani para tenerlo a mano en otra sesión):

- [ ] Search Console: mirar en unos días el estado de `sitemap.xml`.
      Recién enviado decía "No se ha podido obtener", que es normal al
      principio; si sigue así, avisar a Claude.
- [ ] Bing Webmaster Tools: en bing.com/webmasters, "Importar desde
      Google Search Console". ChatGPT y Copilot buscan con Bing.
- [ ] Revisar con Silvia los textos que escribió Claude ese día: las
      preguntas frecuentes de la portada, las páginas de temario
      (`/temario` y una de especialidad), la calculadora de bolas, la
      línea de tiempo y el título nuevo de la pestaña.
- [ ] Decidir el titular de la portada: "Algo se está cociendo en el
      laboratorio" no dice qué es OpoLab, y es lo primero que leen
      Google y las IA.
- [ ] Dar permiso a Claude para crear una cuenta de prueba nueva y
      recorrer con ella el camino completo (primer punto del bloque 2).
- [ ] Página de la convocatoria de Castilla-La Mancha 2027: hacen falta
      las plazas y las fechas comprobadas en la fuente oficial; Claude
      no las tiene.
- [ ] Que otros sitios hablen de OpoLab (foros de opositores, academias,
      redes): es lo que más pesa para que las IA lo recomienden y no se
      hace desde el código.

**2. Claude, antes de la beta** (unas 4 o 5 sesiones)

- [ ] Camino de una cuenta nueva de principio a fin, en móvil y
      escritorio: registro (con el modo "próximamente" quitado en
      local), configuración inicial, primeros pasos, plan, recuperar la
      contraseña en opolab.net y borrar la cuenta. Es lo que nunca se ha
      probado entero y lo primero que verá quien llegue.
- [ ] La portada de después de abrir, el correo de bienvenida y el
      formulario, para que cuenten lo que hay hoy (Sorteo, simulacro con
      reloj, Parte B, clasificación, premios, PDF) y lo que se decida en
      la fase G sobre el precio.
- [x] `robots`, `sitemap` e imagen para compartir. Hecho el 8 de
      diciembre y subido ese día (commit `4cb60c9`). Es el principio de
      H1.
      - `opolab.net/robots.txt` (`app/robots.ts`): deja pasar a los
        buscadores a lo público y les cierra todo lo de dentro, `/admin`,
        los enlaces que solo valen desde un correo y `/dev-preview`. Una
        prueba falla si se añade una pantalla privada al `proxy.ts` y no
        aquí (`lib/site.ts`).
      - `opolab.net/sitemap.xml` (`app/sitemap.ts`): la portada y las
        tres páginas legales. Cuando haya páginas públicas nuevas (por
        especialidad, la convocatoria, el Sorteo público), se añaden en
        `publicPages` de `lib/site.ts`.
      - Imagen al compartir un enlace (`app/opengraph-image.tsx`, 1200
        por 630): logo, "Que la bola que salga sea una de las tuyas.",
        "Tu temario en bolas, un plan que se hace solo y repasos que
        llegan cuando toca", cuatro bolas y opolab.net. Sin fechas ni
        precios, para que valga antes y después de abrir (una prueba lo
        vigila). Lleva las dos tipografías de la web (pedido por Dani
        el 8 de diciembre): Bricolage Grotesque en el lema y las bolas y
        Figtree en lo demás. Sus archivos están en `app/_fonts`
        (descargados de Google Fonts, licencia libre OFL), porque la
        imagen no puede usar las que cargan las páginas.
      - De paso: dirección única `https://opolab.net` para los
        buscadores (la portada se declara "canónica"), título y
        descripción para redes en todas las páginas, y `/proximamente`
        marcada para que Google no la guarde (es la misma página que la
        portada mientras dure el "próximamente").
      - Probado en local: tipos, estilo, compilación y 119 pruebas (4
        nuevas); `robots.txt`, `sitemap.xml`, la imagen y las etiquetas
        de la portada, `/proximamente` y `/privacidad` pedidos al
        servidor local. En opolab.net, tras subir: `robots.txt` y
        `sitemap.xml` (4 páginas) responden, la portada anuncia la imagen
        con la dirección de opolab.net, la imagen sale con las dos
        tipografías, `/proximamente` lleva "noindex" y `/pro` sigue
        pidiendo entrar. **Sin probar**: pegar el enlace en WhatsApp (si
        ya se compartió antes, WhatsApp puede tardar en cambiar la vista
        previa).
      - **SEO y GEO, primera tanda** (pedido por Dani el 8 de
        diciembre: "el mejor SEO posible, y también GEO"; adelanta parte
        de H1 y H2). Hecho y subido ese día:
        - Título de la pestaña y de Google: "OpoLab · Planificador de
          oposiciones de Secundaria" (antes "Abrimos en enero de 2027",
          que no lleva ninguna palabra que alguien busque; la fecha
          sigue en la descripción y en la página). **Cambia el título
          que Dani dio por bueno el 26 de noviembre: si no le gusta, se
          vuelve atrás en `app/page.tsx`.**
        - "Preguntas frecuentes" al final de la portada, la de antes y
          la de después de abrir (`components/landing/faq.tsx`, textos
          en `lib/faq.ts`): qué es, para qué oposiciones, cuántos temas
          estudiar para que salga uno (72 % con 20 de 75, 88 % con 30,
          más del 90 % desde 33), cómo van los repasos, qué más tiene,
          cuánto cuesta, si sustituye a la academia (no: la complementa,
          que era uno de los puntos de Opolevel) y cuándo abre. **Textos
          de Claude: que Dani y Silvia los revisen.** Una prueba
          comprueba que las cifras del sorteo son las de la app y que no
          hay precios.
        - Datos estructurados para Google (`lib/structured-data.ts`):
          quién es OpoLab, que es una aplicación educativa gratuita y
          las mismas preguntas y respuestas.
        - `opolab.net/llms.txt` (`app/llms.txt/route.ts`): resumen en
          texto para ChatGPT, Gemini, Perplexity y Claude, con las mismas
          preguntas. Cambia solo al quitar el modo "próximamente".
        - Probado: 122 pruebas (3 nuevas), tipos, estilo y compilación;
          las preguntas vistas en local en escritorio y en móvil (375
          px), sin errores de consola. En opolab.net tras subir (commit
          `9786cb2`): título nuevo, las ocho preguntas, los datos
          estructurados (cuatro bloques, oferta "PreOrder") y `llms.txt`
          diciendo "abre el registro en enero de 2027". **Sin probar**:
          pasar la portada por la "Prueba de resultados enriquecidos" de
          Google.
        - Lo que más pesa y falta (decide Dani): (las páginas de
          temario y la calculadora de bolas ya están, ver abajo) la
          página de la convocatoria de Castilla-La Mancha 2027, y que el
          titular grande de la portada ("Algo se está cociendo en el
          laboratorio") no dice qué es OpoLab. GEO fuera de la web:
          menciones en foros, Reddit y blogs de opositores (H2), que no
          se hacen desde el código.
      - **Páginas públicas de temario** (decidido por Dani el 8 de
        diciembre: las 69 de golpe, con nota para avisar de erratas).
        Hecho y subido ese día:
        - `opolab.net/temario`: índice con las 69 especialidades por los
          mismos grupos que la app. `opolab.net/temario/<especialidad>`
          (por ejemplo `/temario/biologia-y-geologia`): título "Temario
          de oposiciones de…", la norma que lo fija, la probabilidad de
          que salga un tema llevando 10, 15, 20, 25, 30 o 40 (con 4
          bolas, "como en Castilla-La Mancha"), cuántos hacen falta para
          el 50, 75 y 90 %, la lista completa de temas y un botón a la
          lista de espera (a "Crear cuenta gratis" cuando se abra). Sin
          cuenta, y Google puede leerlas: están en el sitemap (74
          direcciones) y en `llms.txt`.
        - Ojo con el nombre: `/temario` (público) no es `/temarios`
          (la pantalla de dentro, "próximamente").
        - Los enunciados salen de `lib/specialties/temarios-data.json`,
          que escribe `scripts/generar-temarios.py` desde el Excel;
          Biología, de su SQL revisado del 23 de noviembre. No leen la
          base de datos: **si se corrige un tema en Supabase, hay que
          corregirlo también en el Excel (o en ese archivo) y volver a
          generar**, o la página pública y la app dirán cosas distintas.
        - Erratas: cada página dice "puede tener alguna errata… dínoslo",
          con un enlace que abre un correo a opolabherramienta@gmail.com.
          Los 68 temarios que no son Biología siguen sin revisar.
        - Enlazadas desde la portada (bloque "Las 69 especialidades" y
          pie). Textos de Claude: que Dani y Silvia los revisen. Las
          bolas de otras comunidades no se saben: la página cuenta
          siempre con 4.
        - Probado: 125 pruebas (3 nuevas: los 69 con todos sus temas,
          Biología sin las erratas del Excel, sitemap), tipos, estilo y
          compilación (102 páginas); visto en local en escritorio y en
          móvil (375 px, sin desbordar con el nombre más largo), sin
          errores de consola; una dirección inventada da 404.
        - En opolab.net tras subir (commit `17da834`): `/temario`, y las
          páginas de Biología y Tecnología responden, con su título, su
          dirección canónica y el botón "Apúntate a la lista"; el sitemap
          lista 74 direcciones; la portada enlaza a `/temario`; una
          dirección inventada da 404 y `/temarios` sigue pidiendo entrar.
          En Search Console, pedida la indexación de `/temario` (las 69
          páginas las encontrará Google por el sitemap y por ese índice;
          tarda días o semanas). **Sin probar**: las 69 una a una en
          opolab.net (se generan todas con la misma plantilla y la
          compilación las hizo todas).
      - **Calculadora de bolas pública** (8 de diciembre; es el "algo
        que se pruebe sin cuenta" de la lista de Opolevel):
        `opolab.net/calculadora-de-bolas`. El mismo bombo del Sorteo de
        dentro, sin cuenta: el visitante dice cuántos temas tiene su
        temario (de 10 a 100) y cuántos lleva, pone las bolas con − y +
        (empieza en 4) y gira. Debajo, cómo se hace la cuenta y ejemplos
        con 75 temas y 3, 4 y 5 bolas, para que Google y las IA tengan
        texto que citar. Cada página de temario enlaza a ella con sus
        temas ya puestos (`?temas=71`). Enlazada desde la portada, el pie
        de las páginas públicas, el sitemap y `llms.txt`.
        - Código: `app/calculadora-de-bolas/page.tsx`,
          `components/draw/public-draw.tsx`, `lib/exam/public-draw.ts`,
          y `components/draw/draw-client.tsx` con el modo "public" (sin
          enlaces a Ajustes ni a Tus temas).
        - Probado: 126 pruebas (1 nueva), tipos, estilo y compilación;
          en local, en escritorio y móvil (375 px, sin desbordar): con
          `?temas=49` carga 49, el bombo gira y saca 4 bolas, sin errores
          de consola.
        - En opolab.net tras subir (commit `b8ebf37`): la calculadora
          responde, con `?temas=49` carga 49, las páginas de temario
          enlazan a ella con sus temas, el sitemap lista 75 direcciones y
          `/sorteo` sigue pidiendo entrar. Pedida su indexación en
          Search Console.
      - **Línea de tiempo en la portada** (8 de diciembre; otros dos
        puntos de la lista de Opolevel): bloque "Contigo desde el primer
        día hasta el examen" en la portada de antes y de después de
        abrir (`components/landing/timeline.tsx`), con tres pasos
        (organiza gratis, comprueba que llegas, ensaya con OpoLab Pro
        cerca del examen) y la frase "OpoLab no sustituye a tu academia
        ni a tu preparador". Sin precios. Textos de Claude: que Dani los
        revise. Visto en local, sin errores de consola.
      - **Ojo, otra sesión trabaja a la vez en esta carpeta** (8 de
        diciembre): panel de administración y contador de visitas
        (`app/api/visita`, `components/analytics`, `components/admin`,
        `lib/admin`, `supabase/proposals/20261208_panel_admin.sql`,
        cambios en `app/layout.tsx` y `app/admin/page.tsx`). Esta sesión
        no ha tocado ni subido nada de eso.
      - Google Search Console: Dani se dio de alta el 8 de diciembre y
        pasó el archivo de verificación, que está en
        `public/googlef28db241101dcc1d.html` (no borrarlo: si desaparece,
        Google retira la verificación). Hecho por Claude el 8 de diciembre en el navegador de la app,
        con la sesión de Google de Dani: propiedad `https://opolab.net/`
        verificada ("Archivo HTML"), `sitemap.xml` enviado (recién
        enviado sale "No se ha podido obtener"; es lo habitual hasta que
        Google lo lee: mirarlo en unos días en Search Console >
        Sitemaps) y pedida la indexación de la portada, que ya estaba en
        Google, para que recoja el título y las preguntas nuevas.
      - GEO, aclarado por Dani el 8 de diciembre: lo que quiere es que
        las IA recomienden OpoLab, sabiendo que es difícil. Lo de dentro
        de la web está hecho (preguntas citables, datos estructurados,
        `llms.txt`, y `robots` deja pasar a sus rastreadores). Lo que
        falta y más cuenta: 1) **Bing Webmaster Tools** (solo Dani: en
        bing.com/webmasters, "Importar desde Google Search Console";
        ChatGPT y Copilot buscan con Bing); 2) que otros sitios hablen
        de OpoLab (foros y grupos de opositores, Reddit, blogs,
        academias, la ficha de Instagram con la misma frase que la web);
        3) páginas con datos que las IA citen: temarios por
        especialidad, calculadora de bolas y convocatoria de Castilla-La
        Mancha; 4) comprobarlo cada mes preguntando a ChatGPT, Gemini,
        Perplexity y Claude "qué planificador hay para oposiciones de
        Secundaria" y apuntando si sale.
- [x] **Panel de control de administrador** (pedido por Dani el 8 de
      diciembre: "un dashboard solo para mí: si hay algo caído, cómo
      están las visitas, si alguien se ha apuntado"). Hecho ese día en
      local. Subido ese día (commit `2412465`). **Su SQL sigue sin
      ejecutar.** En opolab.net tras subir: compila (`npm run build`),
      la portada, `/temario/biologia-y-geologia` y `/login` responden,
      `/cookies` enseña "Contador de visitas", `/admin` sin sesión manda
      a `/login` y `/api/visita` responde 204. Dani no sabía cuál es su
      cuenta de administrador: se mira en Supabase con
      `select email, role from public.profiles order by role, email;`
      y se da el rol con `update public.profiles set role = 'admin'
      where email = '…';`.
      - Está en `/admin` (antes era una pantalla vacía). Solo entra la
        cuenta con rol de administrador; a cualquier otra la manda a
        Inicio (comprobado con la cuenta de prueba).
      - Qué enseña, de arriba abajo: 1) **Estado**, con un punto verde,
        ámbar o rojo por cosa: la portada, `/temario` y `/login` de
        opolab.net (los pide de verdad y mide lo que tardan), la base de
        datos, el servicio de cuentas de Supabase, que estén las 69
        especialidades y los 4.755 temas, la clave de Resend y qué SQL
        falta por ejecutar; 2) cuatro cifras: visitas hoy y en 7 días,
        lista de espera y cuentas; 3) **Visitas**: barras de 30 días,
        páginas más vistas y de dónde llegan; 4) **Lista de espera**:
        altas por día, los últimos apuntados y reparto por especialidad
        y comunidad; 5) **Cuentas y uso**: cuentas nuevas, cuántos
        terminaron la configuración, tienen plan o estudiaron esta
        semana, y las últimas cuentas; 6) mensajes de "Cuéntanos qué
        falla" e interés en Pro y Temarios; 7) **Sistema**: modo
        "próximamente", versión publicada y tamaño de la base de datos
        frente a los 500 MB del plan gratuito.
      - Se actualiza al abrir o recargar la página; no avisa solo. Si
        opolab.net entera está caída, el panel tampoco carga: para eso
        hacen falta avisos de fuera (ver abajo).
      - **Contador de visitas propio** (adelanta la "analítica sin
        cookies" de abajo, sin abrir la CSP ni meter a un tercero): cada
        página avisa a `/api/visita` (`components/analytics/VisitBeacon.tsx`,
        en el diseño raíz) y se guarda el día, la página, la web de
        procedencia (o el `utm_source` del enlace) y un número. Sin
        cookies, sin IP y sin quién. Cuenta páginas abiertas, no
        personas. No cuenta `/admin`, robots ni lo que se abre en local.
        Para saber qué llega de Instagram, poner en la bio
        `opolab.net/?utm_source=instagram`.
      - SQL: `supabase/proposals/20261208_panel_admin.sql` (tabla
        `page_views`, función `record_page_view` y función
        `admin_overview`, que solo responde a un administrador). Sin
        él, el panel funciona con el estado, la lista de espera, los
        mensajes y el interés, y dice que falta en Visitas y en Cuentas.
      - Arrastra, hecho: política de cookies (apartado nuevo "Contador
        de visitas", **texto de Claude: que Dani lo revise**) y el mapa
        funcional. No toca portada, correo ni vídeo.
      - Código: `components/admin/AdminPanel.tsx`, `lib/admin/overview.ts`
        (carga y comprobaciones), `lib/admin/panel.ts` (reglas, con
        pruebas), `app/api/visita/route.ts`. Vista con datos inventados
        en `/dev-preview/admin` (`?sinsql=1`, `?caido=1`).
      - Probado: 136 pruebas (11 nuevas), tipos y estilo; la vista de
        ejemplo en escritorio y en móvil (375 px, sin desbordar), sin
        errores de consola; `/api/visita` responde 204. **Sin probar**:
        el panel con datos reales (hace falta la cuenta de Dani), el
        contador guardando visitas (hace falta el SQL y estar en
        opolab.net).
      - No hace, y sería lo siguiente: avisos por correo cuando algo se
        cae, registro de errores de la app, y las pantallas de
        Usuarios, Especialidades y Temas, que siguen vacías.
- [ ] `/admin/lista-espera` (total, reparto, altas por día, CSV) y el
      aviso del día de la apertura (audiencia de Resend y enlace de
      baja). Ojo: el plan gratuito de Resend limita los envíos por día
      (100, dato de memoria: confirmarlo); si la lista pasa de ahí, un
      mes de plan de pago o enviar en varios días.
- [ ] Avisos de errores en producción (y de caídas, desde fuera). La
      analítica sin cookies ya está: es el contador propio del panel de
      administrador (8 de diciembre), que no necesitó abrir la CSP.
- [ ] Del planificador, lo que más se nota: aviso de "tu plan está
      desactualizado" al cambiar franjas, temas o fecha; y repartir por
      la semana los temas nuevos, que hoy caen juntos el primer día.
- [ ] Limpieza que queda: `README.md`, copiar los SQL ejecutados a
      `supabase/migrations/`.

**3. Beta** (una o dos semanas)

- [ ] Silvia y de 5 a 10 opositores, con cuentas creadas a mano o con el
      registro abierto solo para ellos. Arreglar lo que salga.

**4. Lo último, con las pantallas quietas**

- [ ] Vídeo de presentación con capturas nuevas y vídeo vertical.
- [ ] El día de abrir: quitar `NEXT_PUBLIC_SITE_MODE=teaser`, fusionar
      `opolab-v2` en `main` y mandar el aviso a la lista.

**Puede ir después de abrir:** el Coach y Stripe (si Dani acepta la
propuesta de la fase G), vender temarios, H2 a H4, días bloqueados,
exportar a Google Calendar, PWA y el resto de "Debilidades detectadas".

Cómo lo ve Claude: sin cobros el día 1, lo que separa de abrir son las
decisiones de Dani, unas 4 o 5 sesiones de Claude y la beta. Con cobros
el día 1 hay que sumar el Coach (probarlo con Silvia y construirlo),
Stripe y las condiciones de contratación: varias semanas más.

## Mapa de lo pendiente (24 de noviembre)

Índice para no perderse. Cinco bloques, por orden; el detalle de cada cosa
está en las secciones de más abajo. Al retomar, empezar por "Lo siguiente".

**Lo siguiente**

- Tanda de Silvia del 27 de noviembre: 17 cosas, ordenadas por fases y
  con lo que arrastra cada una, en "Plan de la tanda de Silvia" (justo
  antes del buzón). Fase A hecha (27 de noviembre, y A8 el 1 de
  diciembre) y probada con la cuenta de prueba el 1 de diciembre: todo
  bien. Subida y publicada en opolab.net el mismo día: fase A cerrada.
  Fase B (repasos por etapas y franjas horarias) hecha el 1 de diciembre
  en local, con el SQL ejecutado por Dani y probada con la cuenta de
  prueba. Subida el 1 de diciembre (commit `e36f588`) y publicada en
  opolab.net: fase B cerrada. Lo siguiente, por este orden: 1) que Silvia
  ponga sus franjas en Ajustes, recalcule y diga si el reparto de repasos
  se parece a como estudia (B4); 2) fase C (todas las especialidades):
  hecha el 1 de diciembre, con los tres SQL ejecutados por Dani, probada
  con la cuenta de prueba en escritorio y en móvil, subida (commit
  `4749f68`) y publicada en opolab.net, con Vercel y las comprobaciones
  de GitHub en verde y la portada diciendo ya "Las 69 especialidades":
  fase C cerrada (detalle en la fase C). 3) Fase D (bombo que gira y
  bolas por comunidad): hecha el 4 de diciembre con Opus, con su SQL
  ejecutado por Dani, probada con la cuenta de prueba y subida: fase D
  cerrada (detalle en la fase D). 4) Fase E (simulacro, vistas, PDF y
  premios): hecha el 4 de diciembre en local con Opus, con su SQL
  ejecutado por Dani, probada con la cuenta de prueba y subida: fase E
  cerrada (detalle en "Cómo quedó la fase E"). 5) Fase F (clasificación,
  Temarios y Parte B): hecha el 8 de diciembre en local con Fable, con su
  SQL ejecutado por Dani, probada con la cuenta de prueba y subida
  (commit a31fa80); comprobada en opolab.net, también el botón de WhatsApp (detalle en "Cómo quedó la fase F"). 6) Después, la fase G.
  Decidido por Dani el 27 de
  noviembre: se abre con todo (fases A a G, y desde el 1 de diciembre la
  H: SEO, GEO y plan de ventas; todas las especialidades,
  clasificación, parte B y "vender temas" como "próximamente"), aunque
  la apertura se retrase. Sin fecha de apertura y sin prisa; Claude
  cuenta a Dani cada cierto tiempo cómo lo ve (hecho, pendiente y cuánto
  calcula). Las fechas de la hoja de ruta ya no valen.
- Hoja de ruta con fechas hasta la apertura (11 de enero de 2027):
  `docs/ROADMAP-LANZAMIENTO.md`, propuesta el 26 de noviembre. Se revisa
  con `/lanzamiento`. Hace primero los arreglos del planificador (bloque 2)
  y deja `/admin/lista-espera` para Navidad, al revés de lo acordado el 24
  de noviembre; Dani empezó por ese orden el mismo día 26. Las fechas
  siguen pendientes de que las confirme.
- Para la próxima sesión, por este orden: 1) comprobar que los dos SQL
  del día 26 están ejecutados (Dani dijo que están bien, no consta que
  estén ejecutados) enviando un mensaje desde "Cuéntanos qué falla" y
  mirándolo en `/admin/sugerencias`; 2) probar el borrado de cuenta con
  una cuenta de usar y tirar; 3) simulación con los números de Silvia.
  Todo lo del 26 de noviembre está subido a `opolab-v2` (commit `cc92c19`)
  y publicado en opolab.net. Comprobado tras subir: Vercel desplegó bien,
  las comprobaciones de GitHub salieron en verde a la primera, las tres
  páginas legales y el icono responden, `/test-supabase` da 404 y las
  cabeceras de seguridad llegan. Sin comprobar en opolab.net con una
  cuenta: lo de dentro (solo en local).
- Semana 1 (26 a 29 de noviembre): arreglos 1 a 7 hechos el día 26, sin
  commit y sin probar con cuenta real (la prueba de Dani está en "Dónde lo
  dejamos"). Del punto 8 están hechos "Llevar todos / ninguno" en Temas,
  la fecha de examen opcional, los primeros pasos en Inicio y marcar
  "Estudiado" en Temas (subido en `86cb0a6`). Las erratas y la
  traducción de errores están hechas, sin commit. Queda la simulación
  con los números de Silvia.
- Commit `cb3bfad` del 26 de noviembre en `opolab-v2`, subido y
  desplegado en opolab.net ese día (portada y `/login` responden,
  `/register` sigue cerrado). `package.json` y
  `package-lock.json` (sonner y recharts, de otra sesión) quedan fuera.
- Prueba en la app de los arreglos hecha por Claude el 26 de noviembre con
  una cuenta de prueba: bien en todo salvo el arreglo 1, que no se pudo
  reproducir (detalle en "Dónde lo dejamos").
- Correo de bienvenida: funcionando en opolab.net desde el 24 de noviembre
  (detalle en el bloque 1).

**1. Captar: lista de espera** (casi hecho)

- [x] Página "próximamente" publicada en opolab.net, con vídeo.
- [x] Formulario, aviso del responsable y límite de envíos.
- [ ] Pantalla `/admin/lista-espera`: total, reparto por especialidad y
      comunidad, altas por día y exportar a CSV.
- [x] Correo de bienvenida (24 de noviembre). Sale con Resend en un alta
      nueva (`join_waitlist` devuelve `ok_new`; un correo repetido no recibe
      nada). Texto en `lib/email/welcome.ts`, envío en `lib/email/send.ts`
      (llamada directa a la API, sin dependencia nueva), remitente
      `OpoLab <hola@opolab.net>`, respuestas al Gmail. Imágenes (cabecera
      con bolas, bombo, tres iconos) en `public/email/`, dibujadas desde
      `emails/arte/` con `node emails/arte/render.mjs`.
      Configuración: dominio `opolab.net` verificado en Resend (Irlanda);
      en Namecheap, Advanced DNS, registros `resend._domainkey` (TXT),
      `rsend` y `send` (CNAME) y `_dmarc` (TXT); `RESEND_API_KEY` en el
      proyecto `opolabv2` de Vercel (hay otra, sin uso, en el proyecto viejo
      `opolab`); SQL `20261124_lista_de_espera_bienvenida.sql` ejecutado.
      No añadir el MX de "Enable receiving" de Resend: pisaría el reenvío
      de correo de Namecheap.
      Comprobado: alta desde opolab.net con un alias del Gmail y Resend lo
      marca "Delivered"; llegó a Recibidos (no a spam) de
      opolabherramienta@gmail.com y en Gmail de escritorio se ve bien, con
      las cinco imágenes. Sin comprobar: móvil, Outlook y que repetir un
      correo no envía otro.
      En local no envía (no hay clave en `.env.local`).
- [ ] Dani borra de `waitlist` las filas de prueba
      `opolabherramienta+bienvenida@gmail.com` y `...+bienvenida2@gmail.com`.
- [ ] Mandar la bienvenida a quien se apuntó antes del 24 de noviembre por
      la tarde (no la recibieron). Decide Dani.
- [ ] Aviso del día del lanzamiento: sin empezar. Hará falta pasar la lista
      a una audiencia de Resend y enlace de baja.
- [ ] `www.opolab.net` no existe (registro DNS y añadirlo en Vercel).
- [x] Título de la pestaña en la portada: "OpoLab · Abrimos en enero de
      2027" (hecho el 26 de noviembre).
- [ ] Dani revisa los textos "enero de 2027" y "desde Castilla-La Mancha".
- [ ] Dani borra la fila de prueba `prueba-claude@example.com` de `waitlist`.
- [ ] Ver en pantalla el mensaje del sexto intento del formulario.
- [ ] Vídeo vertical para Instagram.

**2. Que la parte gratuita funcione bien** (a medias; lo que más pesa para enero)

- [ ] Los 8 arreglos del planificador: lista "Falta, por este orden" en
      "Dónde lo dejamos".
- [ ] Limpieza antes de abrir: "Siguientes pasos", punto 2.
- [ ] Prueba completa con la cuenta de Dani y la de Silvia, en móvil y
      escritorio: "Siguientes pasos", punto 1. Incluye entrar y recuperar la
      contraseña en opolab.net, que están sin probar.
- [ ] Lo de Castilla-La Mancha: fechas y textos. El número de bolas (4)
      ya está (fase D).
- [ ] Cuenta de Silvia para probar en opolab.net desde cualquier ordenador
      (pedido por Dani el 24 de noviembre). El registro está cerrado, así
      que Dani la crea en Supabase > Authentication > Users > Add user >
      Create new user, con "Auto Confirm User". El perfil lo crea el trigger
      de registro con el nombre vacío; ponerlo con
      `update public.profiles set full_name = 'Silvia' where email = '…';`.
      Ella entra por opolab.net/login ("Ya tengo acceso") y hace la
      configuración inicial.

**3. Abrir el registro** (sin empezar)

- [ ] Aviso legal, privacidad y cookies, con casilla en el registro
      (escritos el 26 de noviembre; falta que Dani los confirme).
- [ ] Borrado de cuenta desde Ajustes (hecho el 26 de noviembre; falta el
      SQL y probarlo).
- [ ] Decidir si se confirma el correo al registrarse (Dani).
- [ ] Que Supabase no se pause: plan de pago o llamada periódica (Dani).
      Ya afecta: si se pausa, el formulario público deja de guardar.
- [ ] Comprobaciones automáticas en GitHub (hechas el 26 de noviembre,
      sin estrenar) y avisos de errores (sin empezar).
- [ ] Quitar `NEXT_PUBLIC_SITE_MODE=teaser` en Vercel el día que se abra.
- [ ] Fusionar `opolab-v2` en `main`.

**4. Beta y lanzamiento** (sin empezar)

- [ ] Beta cerrada con Silvia y 5 a 10 opositores de Biología.
- [x] Botón "Cuéntanos qué falla" dentro de la app (26 de noviembre;
      falta confirmar que su SQL está ejecutado).
- [ ] Aviso a la lista de espera el día de la apertura.
- [x] Decidir qué especialidades se enseñan al abrir (Dani, 27 de
      noviembre): todas, las 69 del Excel de Silvia.

**5. Parte de pago** (sin empezar; antes de abrir, Claude y Dani la
repasan entera: fase G del "Plan de la tanda de Silvia")

- [ ] Probar el Coach con tres o cuatro exposiciones reales de Silvia.
- [ ] Construir el Coach de exposición. (La Parte B gratuita, con
      ensayo con reloj pero sin IA, existe desde la fase F.)
- [ ] Decidir precio y qué más lleva el plan de pago (Dani).
- [ ] Pagos con Stripe.
- Detalle y criterio gratis/pago: "Siguientes pasos", punto 8.

Mejoras del planificador sin fecha (calculadora de bolas, franjas horarias,
días bloqueados, exportar calendario, PWA, parte B): "Siguientes pasos",
punto 6.

## Plan de la tanda de Silvia (27 de noviembre)

Pedido por Dani el 27 de noviembre: hacer las 17 entradas del buzón de
Silvia en orden, paso a paso, y que nada quede incoherente. Cada cambio
arrastra otros (textos de la portada, vídeo, correo, mapa funcional) y
aquí se apuntan, para no olvidar ninguno. Los números entre corchetes son
los del buzón. Falta encajarlo en las fechas de
`docs/ROADMAP-LANZAMIENTO.md` con `/lanzamiento`.

**Regla para cada paso.** Al terminarlo: 1) marcarlo aquí; 2) corregir
`docs/MAPA-FUNCIONAL.md`; 3) si cambia algo que se ve en la portada, el
correo o el vídeo, añadirlo a "Lo que hay que rehacer al final" (abajo);
4) apuntar en la entrada del buzón que está hecho (la pasa a "Revisado"
Dani).

**Modelo para cada fase** (pedido por Dani el 27 de noviembre: Claude lo
recuerda antes de empezar cada una). Opus para trabajo claro y acotado;
Fable para lo que pide pensar mucho: reglas nuevas, diseño de producto o
muchas piezas a la vez.

| Fase | Modelo | Por qué |
| --- | --- | --- |
| A. Arreglos pequeños | Opus | Cambios concretos en pantallas que ya existen |
| B. El plan como estudia Silvia | Fable | Cambia las reglas del planificador: fácil romper otra cosa |
| C. Todas las especialidades | Opus | Cargar datos y repasar textos; mucho, pero mecánico |
| D. Bombo y calculadora | Opus | Cuenta sencilla; la animación es trabajo de pantalla |
| E. Simulacro, vistas, PDF, premios | Opus | Pantallas nuevas sin reglas difíciles |
| F. Clasificación, vender temas, parte B | Fable | Diseño desde cero, privacidad y trampas |
| G. Pagos | Fable | Estrategia de precios y cobros: decisión de negocio |
| H. Darse a conocer y vender | Fable | SEO, GEO y plan de ventas: estrategia antes que código |

**Fase A. Arreglos pequeños** (horas cada uno; no cambian nada de fuera)

Hecha el 27 de noviembre (commit `00278d3`) y A8 el 1 de diciembre
(commit `ad0f7c8`). Comprobado: tipos, estilo, las 64 pruebas automáticas
y las pantallas de `/dev-preview`.

Probada por Claude el 1 de diciembre en local (`localhost:3000`, base de
datos real) con la cuenta de prueba de Dani. Todo bien, sin errores en
consola ni en el servidor:
- A8: "Repasar" del Tema 2 a mano y completada → Repasos en Temas de 4 a
  5 y la bola 2 pasa a "en marcha". "Estudiar" del Tema 3 → Estudiados de
  1 a 2 y bola 3 azul. Práctico "Práctico de prueba 2" → de "Sin empezar"
  a "Trabajado", intentos de 1 a 2 en total.
- A6: en Inicio, tocar la bola 75 la quita ("2 de 74") y se mantiene al
  recargar; tocarla otra vez la devuelve ("2 de 75"). La bola 2 (con un
  repaso) pregunta antes ("Vas a dejar de llevar el tema 2…") y al
  cancelar no cambia nada.
- A3: en Hoy, "Mover a…" el Repaso del Tema 2 al jueves 3 → sale del día
  ("Te quedan 2 sesiones"), aparece el 3 en Calendario y se mantiene al
  recargar.
- A2: "Borrar varias sesiones" → "Esta semana (11)" pide confirmación con
  el número y las fechas, borra las 11 pendientes (de 366 a 355) y deja
  las 5 completadas. Después se recalculó el plan (360 pendientes).
- La ventana de confirmación es la nativa del navegador; en el navegador
  de pruebas se respondió sustituyéndola en la pestaña.
La cuenta de prueba queda con 3 sesiones más completadas hoy (Repaso Tema
2, Tema 3, Práctico de prueba 2) y el plan recalculado.

Subida el 1 de diciembre (`opolab-v2`, hasta `994ae92`) y publicada en
opolab.net: Vercel y las comprobaciones de GitHub en verde; la portada,
`/login` y `/aviso-legal` responden y `/calendario` manda al login.
**Fase A cerrada.** Silvia ya puede ver las entradas 18 y 19 en
opolab.net con su cuenta (sin comprobar allí con cuenta).

- [x] A1 [12] Confirmación en "Llevar todos" (en `components/topics/`).
- [x] A2 [6] Borrar el plan entero, una semana o un mes, con
      confirmación. Hecho: en Calendario, "Borrar varias sesiones" con
      "Esta semana", "Este mes" y "Todo el plan", cada uno con su número.
      Solo borra lo pendiente. "Todo el plan" borra lo automático de hoy
      en adelante; semana y mes borran también lo puesto a mano (lo dice
      la confirmación). Acción `clearSessionsAction` en
      `app/plan/actions.ts`, que no borra nunca lo hecho aunque se lo
      pidan.
- [x] A3 [7] "Mover a" otro día desde Hoy, con selector de día (en lo
      de hoy y en lo atrasado; desde hoy en adelante).
- [x] A4 [5] Quitar el aviso "Harían falta unas X horas" y que con poco
      tiempo el plan siga metiendo prácticos y simulacros. Hecho con este
      reparto, a falta de que Silvia diga otro: un práctico por semana y un
      simulacro cada dos, siempre que quepan en las horas de la semana; los
      temas nuevos se reparten lo que queda. Con menos de hora y media a
      la semana no cabe el práctico. Si quedan temas fuera, se dice sin
      tono de aviso ("no caben todavía en el calendario").
- [x] A5 [10] En Temas, con temas elegidos, la lista empieza en "Los
      míos"; los demás, en "No los llevo (N)". El bombo tiene dos modos:
      "Mis temas" (solo tus bolas; tocar abre el tema) y "Elegir temas"
      (todas; tocar la elige o la quita).
- [x] A6 [13] Tocar una bola la elige o la quita, sin abrir la ficha.
      Hecho en los dos sitios: Inicio y Temas (modo "Elegir temas"). Si el
      tema ya tiene trabajo (resumen, repasos, notas), pregunta antes de
      quitarlo. Acción `setTopicSelectedAction` en `app/topics/actions.ts`.
      Arrastra: la escena 4 del vídeo enseña cómo se eligen las bolas.
- [x] A7 [8, parte pequeña] Quitar el porcentaje general de Progreso y
      poner en Hoy "hoy: 2 de 3" y "esta semana: N %". Hecho: Hoy ya tenía
      "2 de 3"; ahora también una barra "Esta semana" (de lunes a domingo,
      sin descansos). El círculo de Progreso pasa a ser el de la semana.
      Arrastra: capturas de Progreso en el vídeo, si sale.
- [x] A8 [19] (añadido el 1 de diciembre) Añadir sesión a mano en
      Calendario enlazada a un tema o a un práctico. Con tipo "Tema" sale
      "Qué tema" (solo los que llevas) y "Qué toca" (Estudiar, Repasar,
      Simulacro); con "Práctico", "Qué práctico". El título se pone solo
      con el mismo formato que el plan ("Repaso: Tema 7"), así que al
      completarla cuenta igual que una del plan: tema estudiado, repaso o
      simulacro en Temas, intento en Prácticos, y su XP. "Otro (lo escribo
      yo)" deja la sesión libre de antes. Título con
      `linkedSessionTitle` en `lib/study/sessions.ts` (con prueba).
      Comprobado: tipos, estilo, 64 pruebas y `/dev-preview/calendario`.
      Para probar con cuenta: añadir "Repasar" de un tema, completarla y
      ver en Temas que sube su contador de repasos; lo mismo con un
      práctico. No toca la edición de sesiones ya creadas (siguen sin
      poder enlazarse después).
      Arrastra: nada de portada ni correo; el mapa funcional, sí.

**Fase B. El plan como estudia Silvia** (medio; necesita sus números)

- [x] B0 Respuestas de Silvia (27 de noviembre, por Dani):
      - Repasos: que lo elija quien hace el plan. Valor por defecto:
        repasar cada tema cada tantos días como temas lleva (20 temas,
        cada 20 días).
      - Franjas: con hora de inicio y fin ("de 16:00 a 19:00"), y varias
        en el mismo día ("de 13:00 a 14:00 y de 16:00 a 19:00").
Hecha el 1 de diciembre de 2026.
Comprobado: tipos, estilo, compilación y 72 pruebas (8 nuevas: repasos
por etapas, reparto de los temas marcados a mano, franjas, horas dentro
de las franjas, guardado con y sin las columnas nuevas).

**Falta el SQL.** `supabase/proposals/20261201_franjas_y_repasos.sql`
añade cuatro columnas a la configuración (franjas y los tres ritmos de
repaso) y una al calendario (hora de la sesión). Solo añade columnas
vacías; se puede ejecutar más de una vez. Hasta que Dani lo ejecute, la
app funciona igual que antes más los repasos nuevos: guarda horas y días
(calculados de las franjas), el plan sale sin horas y Ajustes avisa en
ámbar de que las horas aún no se guardan. El orden da igual: se puede
subir el código antes o después del SQL.

Probado por Claude el 1 de diciembre en local (`localhost:3000`, base de
datos real, sin el SQL) con la cuenta de prueba: Ajustes enseña las
franjas (propuestas a partir de sus 12 horas y sus 5 días: de 16:00 a
18:30) y los repasos ("75 (automático)", 38 y 19, porque lleva 75
temas); al guardar sale "Cambios guardados" y el aviso ámbar; Calendario
y Hoy cargan sin error; "Recalcular plan" crea 372 sesiones (73 temas
nuevos a 4 por semana, 259 repasos, 27 prácticos, 13 simulacros) y dice
"cada tema vuelve a la semana de estudiarlo y después cada 75 días (38
en los últimos tres meses y 19 en el último mes)". Las horas en Hoy y
Calendario, vistas en `/dev-preview/hoy` y `/dev-preview/calendario`. La
cuenta de prueba queda con 13 horas a la semana (antes 12: cinco franjas
de dos horas y media) y el plan recalculado.

**Con el SQL** (ejecutado por Dani el 1 de diciembre), probado por
Claude en local con la cuenta de prueba, sin errores: Ajustes guarda una
segunda franja el lunes (de 19:30 a 21:30) y "30" días de repaso con más
de 3 meses, sin el aviso ámbar, y los vuelve a enseñar al recargar;
"Recalcular plan" crea 424 sesiones y dice "cada 30 días (38 en los
últimos tres meses y 19 en el último mes). Cada sesión tiene su hora
dentro de tus franjas"; el lunes 7 salen cuatro sesiones a las 16:00,
17:00, 19:30 y 20:30 (las dos franjas); cambiar a mano la hora de una a
las 12:15 se guarda y pasa a ser la primera del día; Hoy enseña
"16:00–17:00", "17:00–18:00" y "18:00–18:30". La cuenta de prueba queda
así (dos franjas el lunes, repaso cada 30 días, una sesión del lunes 7
a las 12:15).

Subida el 1 de diciembre (`opolab-v2`, commit `e36f588`) y publicada en
opolab.net: Vercel y las comprobaciones de GitHub en verde; la portada
enseña el texto nuevo de los repasos, `/login` y `/aviso-legal`
responden y `/calendario` manda al login. **Fase B cerrada.**

**Sin probar**: que una sesión puesta a mano con hora no se pise con las
del plan al recalcular (solo con pruebas automáticas), el editor de
franjas en móvil y lo de dentro en opolab.net con una cuenta.

Visto al probar, ya pasaba antes: los temas nuevos de la semana caen
juntos el primer día que caben (cuatro temas nuevos el lunes 7).
Convendría repartirlos por la semana; preguntar a Silvia (B4).

- [x] B1 [3] Repasos por etapas. Cada tema vuelve por primera vez a la
      semana de estudiarlo y después cada N días hasta el examen. N lo
      elige el opositor en Ajustes ("Cada cuántos días repasas un tema"),
      con tres etapas: con más de 3 meses por delante, en los últimos 3
      meses y en el último mes. Si lo deja vacío: tantos días como temas
      lleva (20 temas, cada 20 días: sale un repaso al día), la mitad en
      los últimos tres meses y la cuarta parte en el último (20, 10 y 5;
      con 75 temas, 75, 38 y 19). Sin fecha de examen solo cuenta la
      primera etapa.
      Decidido por Claude, a falta de que Silvia lo vea:
      - De los repasos a 3 y 7 días se queda uno, a la semana. Así nunca
        hay dos repasos del mismo tema en la misma semana (su queja),
        salvo en el último mes si el ritmo es menor de 7 días, que es lo
        que ella hace al final.
      - Ya no hay "4 repasos y luego mantenimiento si sobra hueco": todos
        los temas estudiados, también los que dominas, vuelven en cada
        ronda hasta el examen. Si un día no caben todos, pasan primero
        los que llevan más tiempo esperando y, a igualdad, los que peor
        dominas; el resto espera (la ronda se alarga, no se pierde).
      - Los temas nuevos van antes que los repasos: con muy poco tiempo
        se ve todo el temario una vez antes que parte dos veces.
      - Los temas marcados "Estudiado" a mano, sin fecha, no caen todos
        el primer día: se reparten a lo largo de la primera ronda.
      Simulado (examen el 19 de junio, 12 horas, de lunes a viernes): con
      20 temas, cada tema se repasa a los 7, 20, 21, 21, 21, 21, 10, 11,
      11, 12, 13, 7, 8, 7 y 9 días; diciembre tiene 5 repasos y mayo 59.
      Con 75 temas, 4 repasos por tema (a los 8, 77, 49 y 36 días).
      Ojo, ya pasaba antes: con 20 temas y 12 horas el plan solo usa unas
      4 horas a la semana al principio (un tema por semana, porque reparte
      la primera vuelta en el 75 % del tiempo). Si Silvia lo ve vacío,
      se puede adelantar la primera vuelta o bajar el ritmo de repaso
      por defecto. Preguntárselo.
      Código: `lib/study/planner.ts` (`defaultReviewDays`,
      `resolveReviewDays`, `FIRST_REVIEW_DAYS`, `REVIEW_STAGE_DAYS`).
      Arrastra, hecho: portada (`components/landing/teaser.tsx`: el texto
      y las cuatro fichas "+7, 20, 10, 5"), correo de bienvenida
      (`lib/email/welcome.ts`), la tarjeta del plan y el mapa funcional.
      Arrastra, pendiente: el vídeo (escena 5, fichas "+3, +7, +14, +30")
      y que Dani revise el texto nuevo de portada y correo.
- [x] B2 [4] Franjas horarias. En la configuración inicial y en Ajustes,
      "Tus franjas de estudio": por cada día de la semana, las franjas
      que quieras con hora de inicio y fin (hasta 6 por día, de un cuarto
      de hora como mínimo). Sustituyen a "horas por semana" y "días
      disponibles", que se calculan de las franjas y se siguen guardando
      (Progreso los usa). Cada día tiene el tiempo de sus franjas (antes
      se repartía igual entre los días) y cada sesión del plan sale con
      su hora dentro de una franja, sin pisarse con otra. Hoy y
      Calendario enseñan "16:00–17:00" y ordenan por hora; en Calendario
      se puede poner o cambiar la hora de una sesión a mano ("Hora
      (opcional)").
      Quien ya tenía cuenta (Silvia) ve en Ajustes unas franjas propuestas
      a partir de sus horas y días (misma duración cada día, desde las
      16:00): tiene que corregirlas, guardar y recalcular el plan. Hasta
      que guarde, su plan sigue como antes, sin horas. Ajustes lo recuerda
      al guardar, con enlace a Calendario.
      Lo que no hace todavía: saber que una franja de hoy ya ha pasado
      (si recalculas a las 20:00, puede poner sesiones hoy a las 16:00);
      avisar de que el plan ha quedado viejo al cambiar franjas (hay que
      recalcular a mano); días bloqueados o vacaciones; y una sesión más
      larga que todas las franjas del día entra igual si el día está
      vacío, sobresaliendo de la franja.
      Código: `lib/study/slots.ts`, `components/onboarding/SlotsEditor.tsx`,
      `lib/onboarding/data.ts` (`loadPlanSettings`), `lib/study/load.ts`
      (lee la hora si la columna existe) y `lib/supabase/missing-column.ts`.
      Arrastra, hecho: el mapa funcional. Arrastra, pendiente: el PDF
      (E4) y la vista semanal (E2) tienen que enseñar la hora; el vídeo
      (la configuración inicial ya no pregunta horas y días); el texto de
      portada y correo "Le dices tu fecha de examen y tus horas" sigue
      valiendo.
- [x] B3 Dani ejecuta el SQL y Claude prueba lo que quedó sin probar
      (1 de diciembre; detalle arriba).
- [ ] B4 Silvia pone sus franjas, recalcula y dice si los repasos se
      parecen a como estudia ella (y si quiere otro ritmo por defecto).

**Fase C. Todas las especialidades** (medio; lo que más cosas arrastra)

- [x] C0 Decidido por Dani el 27 de noviembre: se abre con todas las
      especialidades. C3 entra entero antes de abrir.
- [x] C1 [2] Cargar los 69 temarios del Excel. Hecho el 1 de diciembre:
      Dani ejecutó en Supabase > SQL Editor los tres archivos
      `supabase/proposals/20261201_todos_los_temarios_1de3.sql`,
      `..._2de3.sql` y `..._3de3.sql`. Comprobado después: 69
      especialidades activas, 4.755 temas, ninguno de relleno, de 49 a 75
      por especialidad.
      - Al ejecutarlos, Supabase ofrece "Run and enable RLS" y da error:
        es porque crean tablas temporales que se borran solas al acabar.
        Lo correcto es "Run without RLS"; no queda ninguna tabla nueva.
      - Los genera `scripts/generar-temarios.py` desde el Excel (que sigue
        fuera de git), junto con `lib/specialties/catalog.ts` (grupos y
        lenguas propias). Si cambia un grupo, se cambia ahí y se regenera.
      - Los 5 temas de relleno de Geografía e Historia, Lengua, Inglés,
        Matemáticas y Educación Física no se borran: se quedan con su id
        (por si alguien los tenía elegidos) y con el enunciado real.
      - Biología y Geología no se toca: el Excel trae erratas en ella
        ("Gemorfología", "platelmitos", "los sistema morfoclimáticos") que
        la versión cargada el 23 de noviembre no tiene. Ojo: las otras 68
        vienen de transcripciones de academias (Oporama, Convocia, JCyL...)
        y pueden traer erratas parecidas; nadie las ha revisado.
      - La pareja que parecía repetida no lo es: "Procesos diagnósticos
        clínicos y productos ortoprotésicos" es del anexo I de la Orden de
        1 de febrero de 1996 (antiguo cuerpo de Secundaria) y
        "Procedimientos de diagnóstico clínico y ortoprotésico" del anexo
        II (antiguos profesores técnicos de FP). Temarios distintos: se
        cargan las dos, en "FP · Sanidad".
      - Nombres con mayúsculas como en el BOE y como ya estaba en la app
        ("Física y Química", "Lengua Castellana y Literatura"). El euskera
        sale dos veces (Navarra, 69 temas, y País Vasco, 75), cada una en
        su comunidad.
      - En la descripción de cada especialidad queda la norma de su
        temario ("Temario: Orden de 1 de febrero de 1996, anexo I"); hoy
        no se enseña en ningún sitio.
- [x] C2 [2] Elegir especialidad por grupos en la configuración inicial y
      en Ajustes. Hecho en local el 1 de diciembre
      (`components/onboarding/SpecialtyFields.tsx`): primero la comunidad
      y luego la especialidad, en un desplegable por grupos. Grupos:
      Asignaturas de ESO y Bachillerato (propuesta de Claude, pendiente
      de que Dani y Silvia la den por buena), Idiomas, Lenguas de cada
      comunidad, Artes y Educación Física, Orientación y FP por familias
      (21 familias, más "FP · Común a todas las familias" para FOL). Las
      lenguas propias solo salen con su comunidad, y al guardar se
      comprueba también en el servidor. Probado en Ajustes con la cuenta
      de prueba (con la base de datos de hoy: grupos y "próximamente"
      bien) y con pruebas automáticas (78, todas bien). Con los SQL ya
      ejecutados, probado en Ajustes con la cuenta de prueba: con
      Castilla-La Mancha salen 63 (las 69 menos las 6 lenguas propias),
      ninguna "próximamente", 22 grupos de FP; con Navarra sale el euskera
      de Navarra; al pasar a Galicia se quita el euskera elegido y sale el
      gallego. Guardado con Servicios a la Comunidad: el bombo enseña sus
      49 bolas bien (la 49 sola en la última fila). Vuelta a Biología: la
      cuenta conserva sus 75 temas, 2 estudiados y 5 repasos. Sin probar:
      en el móvil y en la configuración inicial de una cuenta nueva (es el
      mismo formulario que Ajustes).
      - Probado en móvil (375 px) el 1 de diciembre con la cuenta de
        prueba: Ajustes (desplegables a todo el ancho; el nombre más
        largo, "Operaciones y Equipos de Elaboración de Productos
        Alimentarios", se corta con puntos suspensivos dentro del
        desplegable, sin desbordar), Inicio (el nombre largo parte en
        tres líneas y cabe), Temas (bombo de 71 bolas, elegir una bola,
        enunciado largo en "Mis temas") y la portada. Arreglado de paso:
        con un solo tema elegido decía "Tus 1 temas"; ahora "Tu tema".
        La cuenta de prueba queda otra vez en Biología como estaba.
      - Arreglado de paso: la configuración leía todos los temas para
        contarlos y Supabase devuelve como mucho 1.000 por consulta; con
        4.755 habría marcado especialidades como "próximamente" sin
        serlo. Ahora se cuentan en la base de datos.
- [ ] C3 Lo que arrastra abrir con todas (todo hecho salvo el vídeo, que
      va con "Lo que hay que rehacer al final"):
      - [x] Portada: ahora "Las 69 especialidades de Secundaria, desde
        Castilla-La Mancha", con la bola 69, y "Cada tema, una bola" en
        la portada de después de abrir (1 de diciembre, en local).
        Subirla después de ejecutar los SQL, que si no dice algo que aún
        no es verdad.
      - [x] Formulario de la lista de espera: las 69 por grupos y "Otra
        especialidad" (1 de diciembre, en local).
      - [x] Correo de bienvenida: "con los temarios oficiales de sus 69
        especialidades" (1 de diciembre, en local).
      - Vídeo: escena 1 ("Biología y Geología · Secundaria", "75 temas,
        75 bolas") y escena 4 ("Llevas 0 de 75 temas").
      - Si la apertura se retrasa: "Abrimos en enero de 2027" en la
        portada, el correo y el vídeo.
      - Mapa funcional y el principio de este documento.

**Fase D. Bombo que gira y calculadora** (medio)

- [x] D1 Número de bolas por comunidad: Castilla-La Mancha, 4 (dato de
      Silvia; Dani confirma el 4 de diciembre que son 4 en todas las
      especialidades de Castilla-La Mancha, tenga el temario 49 temas o
      75). El resto queda vacío y cuenta 4 hasta saberlo; cada opositor
      puede poner el suyo en Ajustes o en la configuración inicial
      ("Bolas que salen en el sorteo del examen"; vacío, las de su
      comunidad). Hecho el 4 de diciembre, con su SQL ejecutado.
- [x] D2 [11] Bombo que gira y saca bolas, con la probabilidad de que
      salga un tema tuyo. Hecho el 4 de diciembre, en una
      pantalla propia, **Sorteo** (`/sorteo`, en el menú tras Progreso;
      en móvil, icono arriba), como decidió Dani para que se pueda
      enseñar bien en redes y en el vídeo. Enlazado desde el bombo de
      Inicio ("Sorteo") y el de Temas ("Girarlo"). Arrastra: es buen
      material para redes y para el vídeo vertical de Instagram (bloque 1).

**Cómo quedó la fase D** (4 de diciembre, Opus)

- Decisiones de Dani el 4 de diciembre: el número de bolas se guarda por
  comunidad y el opositor lo cambia en Ajustes; el bombo que gira va en
  una pantalla propia; en Castilla-La Mancha son 4 bolas siempre.
- Sorteo: el bombo con todas las bolas y sus colores; "Girar el bombo" da
  dos vueltas (1,8 s), saca las bolas una a una y dice cuáles llevas y
  cuál elegirías. Con − y + se prueban otros números de bolas sin
  guardarlos. Al lado, "Tus posibilidades" (el porcentaje grande) y "¿Y
  si llevaras más?" (una barra de temas y cuántos hacen falta para un 50,
  75 y 90 %). Tras varios sorteos compara lo salido con la cuenta. Con
  "reducir movimiento" en el móvil, el resultado sale sin animación.
- La cuenta, en `lib/exam/draw.ts`: 1 - C(T-E, N) / C(T, N), comprobada
  con pruebas automáticas contra la de combinaciones exacta. Biología (75
  temas, 4 bolas): 30 temas, 88 %; 20 temas, 72 %. Servicios a la
  Comunidad (49 temas, 4 bolas): 20 temas, 89 %; 30 temas, 98 %. Para un
  90 % con 75 temas y 4 bolas hacen falta 33 temas (con 49, 21).
- SQL: `supabase/proposals/20261204_bolas_del_sorteo.sql` añade
  `exam_balls` a `autonomous_communities` y a `user_opposition_profiles`
  (de 1 a 10, o vacío) y pone 4 a Castilla-La Mancha. Solo añade: se puede
  ejecutar dos veces. No usa tablas temporales, así que "Run and enable
  RLS" no debería fallar como en la C. Mientras no esté ejecutado, la app
  cuenta 4 bolas, Ajustes no enseña la casilla y nada se rompe.
- Probado el 4 de diciembre: tipos, estilo y las 84 pruebas automáticas
  (6 nuevas del sorteo) en verde; la pantalla de muestra
  `/dev-preview/sorteo` (75 temas, 30 elegidos) en escritorio y en móvil
  (375 px): el bombo gira, salen 4 bolas en una fila y el texto acierta.
  Dani ejecutó el SQL el 4 de diciembre y, con la cuenta de prueba (en
  local, contra la base de datos real): Ajustes enseña la casilla con
  "En tu comunidad salen 4"; guardar 3 hace que el Sorteo diga "Salen 3
  bolas · Las que pusiste en Ajustes"; un giro con sus temas reales sale
  bien (la cuenta lleva los 75, así que da 100 %). Se dejó otra vez vacía:
  el Sorteo vuelve a "Salen 4 bolas · Las que saca tu comunidad".
- Subida el 4 de diciembre (commit en el historial de git, "Fase D: ...").
- Arrastra (sin hacer): la portada podría contar el Sorteo; el vídeo
  vertical de Instagram (bloque 1) puede grabarse en `/dev-preview/sorteo`
  o en `/sorteo`. `package.json` y `package-lock.json` tienen `recharts`
  y `sonner` añadidos de antes de esta fase, sin subir: no son de la D y
  se quedaron fuera de su commit; Dani dirá si se usan o se quitan.

**Cómo hacer la fase D** (apuntado el 1 de diciembre al cerrar la C)

- (Historia: así se planteó; lo hecho está en "Cómo quedó la fase D".)
- Modelo: **Opus** (tabla de modelos de arriba). La cuenta es sencilla y
  la animación es trabajo de pantalla; no cambia las reglas del plan.
- Cómo empezar: en un chat nuevo, "vamos a por la fase D habiendo leído
  ESTADO", como con la C.
- Antes de programar, que Claude confirme con Dani (y Silvia si hace
  falta) tres cosas: 1) dónde se guarda el número de bolas: lo propuesto
  es un dato por comunidad (Castilla-La Mancha, 4) que el opositor puede
  cambiar en Ajustes, y eso pide un SQL nuevo (columna en
  `autonomous_communities` y otra en `user_opposition_profiles`), con la
  app aguantando mientras no esté ejecutado, como en la fase B; 2) si el
  bombo que gira va en Temas, en Inicio o en las dos (hoy hay bombo en
  `components/topics/topics-client.tsx` y
  `components/dashboard/dashboard-bombo.tsx`); 3) la cuenta: probabilidad
  de que de N bolas sacadas al menos una sea de tus temas, con T temas
  en total y E elegidos: 1 - C(T-E, N) / C(T, N). Con Biología (75), 4
  bolas y 30 temas, sale un 88 %. Con Servicios a la Comunidad (49) la
  misma cuenta cambia: comprobarla con 49 y con 75.
- Lo que arrastra: Ajustes y la configuración inicial (número de bolas),
  mapa funcional, la portada si se quiere contar el bombo que gira, y el
  vídeo vertical de Instagram (bloque 1), para el que el bombo es buen
  material.
- Siguen pendientes de antes y no bloquean la D: que Silvia pruebe sus
  franjas (B4) y que Dani y Silvia den por bueno el grupo "Asignaturas
  de ESO y Bachillerato".

**Fase E. Antes de abrir** (la beta prueba lo que esté hecho; esto puede
ir entrando durante la beta)

- [x] E1 [14] Simulacro con cuenta atrás a pantalla completa (2 horas,
      en morado). Usa el dato 1 del buzón (duración del examen). Hecho el
      4 de diciembre, en local.
- [x] E2 [8, parte grande] Vista semanal del calendario. Hecho el 4 de
      diciembre, en local.
- [x] E3 [15] Vista de varios meses o del año, con notas por mes. Hecho
      el 4 de diciembre, en local (las notas, con su SQL).
- [x] E4 [16] Planning en PDF (semana, mes o trimestre). Hecho el 4 de
      diciembre, en local.
- [x] E5 [9, parte pequeña] Premio por entrar cada día y medallas. Hecho
      el 4 de diciembre, en local (el premio, con su SQL).
      Arrastra: la portada y el correo hablan de "Racha, experiencia y
      niveles"; añadir los premios si se quieren contar (sin hacer, ver
      abajo).

**Cómo quedó la fase E** (4 de diciembre, Opus)

- Decisiones de Dani el 4 de diciembre, a las preguntas que Silvia dejó
  abiertas en el buzón: el simulacro se elige al empezar (teoría 2 h,
  práctico 2 h o día completo: 2 h, media hora de descanso y 2 h), avisa a
  los 15 minutos y al terminar pregunta si marcar la sesión; la vista de
  varios meses enseña un punto por tipo de sesión; el PDF lo hace el
  navegador ("Guardar como PDF") desde una página preparada para imprimir,
  sin librerías nuevas; premios: premio por entrar cada día, medallas y
  día libre que protege la racha.
- E1 Simulacro: pantalla propia `/simulacro` (en el menú tras Sorteo; en
  móvil, icono arriba) y botón "Empezar simulacro" en las sesiones de
  simulacro de Hoy. Pantalla entera en morado (el descanso, más claro),
  cuenta atrás grande, pausar y terminar; pitido, vibración y cartel a los
  15 minutos y al cambiar de parte; pantalla completa donde se puede y la
  pantalla no se apaga (Wake Lock). El reloj se guarda en el navegador: si
  se recarga o se bloquea el móvil, sigue donde iba. Al terminar marca la
  sesión del plan (y suma el simulacro al tema) o apunta una sesión hecha
  hoy ("Simulacro: teoría (2 h)"), que cuenta como simulacro.
- E2 Semana y E3 Varios meses: pestañas Mes · Semana · Varios meses en
  Calendario. La semana, un renglón por día, con su % (como "Esta semana"
  de Hoy). Varios meses (3 o 6) a todo el ancho, con los días que quedan,
  el examen en rojo, puntos por tipo y una nota por mes (se guarda al
  salir de la casilla). Pulsar un día lleva al mes.
- E4 PDF: "Descargar PDF" en Calendario abre `/calendario/imprimir`
  (semana, mes o trimestre, con flechas). A4 apaisado; en trimestre, un mes
  por hoja con su nota. Comprobado sacando los tres PDF con Chrome.
- E5 Premios: el primer día que se abre la app sale "Premio de hoy: +5 XP"
  (10 desde 7 días seguidos) y se suma al nivel en Inicio, Hoy y Progreso.
  Cada 7 días seguidos entrando se guarda un día libre (máximo 2) que se
  gasta solo si un día no se entra. Ojo: el día libre protege la racha de
  entrar, no la de estudio, porque la de estudio ya aguanta 6 días sin
  estudiar (regla de antes); si Dani quiere cambiar eso, es otra decisión.
  Medallas: 12, en Progreso, con cuánto falta para cada una (lista en el
  mapa funcional). Salen de lo ya hecho: no hay que guardar nada.
- SQL: `supabase/proposals/20261204_fase_e_notas_y_premios.sql` crea dos
  tablas, `user_month_notes` (nota por mes) y `user_daily_checkins` (día
  que se abrió la app), cada una con sus permisos: cada persona solo ve lo
  suyo, y los días solo se pueden apuntar (hoy o ayer), no borrar ni
  cambiar, para que nadie se fabrique una racha. Solo crea: se puede
  ejecutar dos veces. Mientras no esté ejecutado, la app no se rompe: no
  salen premios por entrar y el Calendario avisa de que las notas aún no
  se pueden guardar.
- Probado el 4 de diciembre: tipos, estilo y las 99 pruebas automáticas
  (15 nuevas: premio diario, medallas, simulacro y PDF) en verde; en las
  pantallas de muestra (`/dev-preview/calendario`, `/simulacro?rapido=60`,
  con el reloj 60 veces más rápido, `/progreso` y
  `/calendario/imprimir`), en escritorio y en móvil (375 px): las tres
  vistas, la nota del mes, el examen marcado, el simulacro de día completo
  de principio a fin (aviso de 15 minutos, descanso, final, marcar la
  sesión) y retomarlo tras recargar. Las rutas nuevas piden entrar.
  Sin probar: con la cuenta de prueba (antes, el SQL); el pitido y la
  vibración en un móvil de verdad; guardar el PDF desde el iPhone.
- Dani ejecutó el SQL el 4 de diciembre (comprobado: las dos tablas
  existen y quien no ha entrado no puede leerlas). Probado ese día con la
  cuenta de prueba, en local contra la base de datos real: al abrir Hoy
  salió "Premio de hoy: +5 XP" y Progreso lo cuenta (1 día, 5 XP, 6 para el
  día libre); medallas con sus datos (1 de 12); la nota de diciembre se
  guarda, sale en el PDF del mes y se borra; varios meses con los 179 días
  que quedan y los simulacros del plan en rojo; "Empezar simulacro" en Hoy;
  un simulacro de teoría ligado a "Simulacro: Tema 1" (con el reloj
  adelantado) marca la sesión, suma 1 simulacro al tema y da la medalla
  "Primer simulacro". Después se dejó todo como estaba: la sesión otra vez
  pendiente el 12 de diciembre, el tema con 0 simulacros y sin nota. La
  cuenta conserva el premio de hoy (no se puede borrar desde la app, a
  propósito). Arreglado de paso: el primer día decía "1 día seguido
  entrando" (ahora "Empiezas tu racha de días entrando"); la medalla de
  repasos contaba distinto que el bloque de Temas (ahora usa la cifra
  mayor de las dos).
- Subida el 4 de diciembre (commit ab0e286), con Vercel y GitHub en
  verde. En opolab.net, /simulacro y /calendario/imprimir piden entrar
  y las vistas de prueba (/dev-preview) dan 404. Fase E cerrada.
- Arrastra (sin hacer): portada y correo de bienvenida ("Racha,
  experiencia y niveles": añadir premios, medallas, simulacro con reloj y
  planning en PDF si se quieren contar); vídeo (ver "Lo que hay que
  rehacer al final"). `package.json` y `package-lock.json` siguen con
  `recharts` y `sonner` sin usar: tampoco los usa la E (el aviso del premio
  es propio); Dani dirá si se quitan.

**Fase F. También antes de abrir** (decidido por Dani el 27 de
noviembre; antes estaba para después; es lo más grande)

- [x] F1 [9, parte grande] Clasificación con apodos: por especialidad y
      general. Hecho el 8 de diciembre, en local (con su SQL). Arrastra,
      hecho: privacidad y Ajustes (apodo y casilla para dejar de salir).
- [x] F2 [17] Vender temas: pantalla "Próximamente" (Temarios) con
      "Avísame" y botón de WhatsApp. Hecho el 8 de diciembre, en local
      ("Avísame", con su SQL; WhatsApp, cuando Dani ponga el número).
      Venderlos de verdad va con la fase G.
- [x] F3 [1] Parte B: programación didáctica y unidades didácticas, con
      el formato del audio de Silvia (12 unidades, sorteo de 3 bolas,
      media hora). Hecho el 8 de diciembre, en local (con su SQL).
      Arrastra, sin hacer: portada, correo y vídeo, que solo hablan de
      temas.

**Cómo quedó la fase F** (8 de diciembre, Fable)

- Decisiones de Dani el 8 de diciembre (Silvia no las ha visto; son las
  que quedaban abiertas en el buzón, entradas 1, 9 y 17):
  1. La clasificación ordena por los puntos de la semana (de lunes a
     domingo, a cero cada lunes), con tope diario.
  2. Sale todo el mundo desde el primer día con un apodo inventado, que
     se cambia o se desactiva en Ajustes (no hay que apuntarse).
  3. Temarios lleva las dos cosas: "Avísame" dentro de la app y WhatsApp.
  4. La Parte B llega hasta unidades y ensayo; el plan automático no se
     toca.
- F1 Clasificación (`/clasificacion`, en el menú): tablas "Mi
  especialidad" y "General", de esta semana y de la pasada; podio, lista
  hasta el puesto 50 y tu fila siempre. De cada uno se ve apodo,
  especialidad, puntos y días con estudio; nada más. El apodo inventado
  ("Bola 4821") se crea la primera vez que la persona abre la app tras
  ejecutar el SQL (lo hace el premio diario), o al entrar en Clasificación
  o en Ajustes.
  - Puntos: los XP por sesión completada (tema 20, repaso 10, práctico
    15, simulacro 30), sin el extra por racha, con un máximo de 120 al
    día, más 5 por cada día que se abre la app. Por eso no coinciden con
    "XP de la semana" de Hoy; la pantalla lo explica. Decidido por Claude:
    el tope de 120 (un día fuerte real: 3 temas, 4 repasos y un práctico
    son 115) y que no cuente el extra por racha (para que quien empieza
    pueda ganar la semana).
  - Trampas: nadie puede escribirse puntos, porque los calcula la base
    de datos (función `get_weekly_leaderboard`) a partir de las sesiones
    y de los días de entrada, que ya no se podían inventar. Lo que sí se
    puede es marcar sesiones sin hacerlas, hasta el tope diario. Si
    molesta, lo siguiente sería pedir una duración mínima por sesión.
  - Los apodos: de 3 a 20 caracteres, letras, números, espacios, punto y
    guiones; sin repetir (tampoco cambiando mayúsculas); una lista corta
    de palabras no se acepta. No hay forma de avisar de un apodo
    ofensivo ni pantalla para que Dani lo cambie: si pasa, se cambia a
    mano en Supabase (`leaderboard_profiles`).
  - Ojo: los XP están escritos dos veces, en `lib/study/gamification.ts`
    y en la función del SQL. Una prueba automática falla si dejan de
    coincidir.
- F2 Temarios (`/temarios`, en el menú): "Próximamente", con "Avísame
  cuando estén" (apunta a la persona con su especialidad; se puede
  quitar) y "Pregúntanos por WhatsApp" (abre el chat con "Hola, uso
  OpoLab y me interesan los temas desarrollados de…"). El botón de
  WhatsApp solo sale si existe la variable `NEXT_PUBLIC_WHATSAPP_NUMBER`
  (número con prefijo, por ejemplo 34600111222): **falta que Dani diga
  qué número y lo ponga en Vercel** (y en `.env.local` para verlo en
  local). Dani ve el recuento por especialidad en
  `/admin/interes-temarios`. Los textos son de Claude y prometen tres
  cosas ("de tu especialidad", "dentro de tu plan", "empezaremos por las
  especialidades con más gente apuntada"): que Dani y Silvia los revisen.
- F3 Parte B (`/parte-b`, en el menú): cómo es la prueba, tu
  programación (estado, páginas de 60, fecha de entrega, notas), tus 12
  unidades (título, estado, ensayos), sorteo de 3 bolas con la
  probabilidad de que salga una que tienes lista, y ensayo con cuenta
  atrás de media hora (unidad o defensa) en morado, como el simulacro.
  Los números (60 páginas, 12 unidades, 3 bolas, 30 minutos) se pueden
  cambiar, porque solo sabemos los de Castilla-La Mancha.
  - Lo que no hace: los ensayos no dan XP ni salen en el calendario (una
    sesión "Ensayo: …" contaría como tema nuevo y descuadraría Temas y
    las medallas); el plan automático no reparte tiempo para la parte B;
    no se guarda el texto de la programación ni de las unidades.
  - Sigue sin saberse (buzón, entrada 1): si la defensa y la exposición
    son la misma media hora o dos. Por eso el ensayo deja elegir 15, 20,
    30, 45 o 60 minutos.
- Menú: con tres secciones más, en el móvil ya no cabían como iconos
  arriba; ahora hay un botón "Más" que abre la lista con sus nombres. En
  ordenador el menú tiene 12 entradas y hace scroll si la pantalla es
  baja.
- Privacidad (`app/privacidad/page.tsx`, fecha 8 de diciembre): nuevo
  apartado "Qué ven otras personas", el apodo y el aviso de temarios en
  los datos que se guardan, sus bases (interés legítimo con derecho a
  salir; consentimiento) y una nota sobre WhatsApp. **Texto de Claude:
  que Dani lo confirme**, como el resto de los textos legales.
- SQL: `supabase/proposals/20261208_fase_f_clasificacion_temarios_parte_b.sql`.
  Crea cuatro tablas (`leaderboard_profiles`, `topic_store_interest`,
  `user_part_b`, `user_didactic_units`), cada una con sus permisos (cada
  persona solo lee y cambia lo suyo; el interés en temarios lo lee
  también la cuenta admin), un índice en `calendar_tasks` y la función
  `get_weekly_leaderboard`, que es lo único que enseña datos de otros
  (apodo, especialidad, puntos y días). Solo crea: se puede ejecutar dos
  veces. No usa tablas temporales. Mientras no esté ejecutado, las tres
  pantallas dicen que todavía no están disponibles, Ajustes no enseña la
  tarjeta del apodo y nada más cambia.
  - Riesgo conocido: la función se escribió sin ver el esquema de
    `calendar_tasks` (no está en el repositorio). Si al ejecutarlo
    Supabase da un error de tipos en esa función, no se crea nada (va
    todo en una transacción): copiar el error a Claude.
- Probado el 8 de diciembre: tipos, estilo, compilación y las 110
  pruebas automáticas (11 nuevas: apodos, forma de la tabla, que el SQL
  puntúa como la app y no devuelve datos personales, permisos de las
  cuatro tablas, enlace de WhatsApp, unidades y reloj del ensayo). En las
  pantallas de muestra (`/dev-preview/clasificacion`, con `?oculto=1` y
  `?vacio=1`; `/dev-preview/temarios`, con `?apuntado=1` y `?whatsapp=0`;
  `/dev-preview/parte-b?rapido=120`), en escritorio y en móvil (375 px):
  las dos tablas y el podio, el sorteo de unidades (62 % con 3 listas de
  12), un ensayo entero con el reloj acelerado (cuenta atrás, final,
  "Apuntar el ensayo" y el contador de la unidad sube) y el menú "Más".
  Las tres rutas nuevas piden entrar.
- Dani ejecutó el SQL el 8 de diciembre (comprobado: las cuatro tablas
  y la función existen y piden sesión) y dice haber puesto
  `NEXT_PUBLIC_WHATSAPP_NUMBER` en Vercel. Con la cuenta de prueba, en
  local contra la base de datos real, sin errores de consola:
  - Clasificación: al abrir Hoy se creó el apodo ("Repaso 2639"); esta
    semana, 5 puntos (el día de entrada) y puesto 1 de 1; la semana
    pasada, 50 puntos; pestañas de especialidad y general.
  - Ajustes: cambiar el apodo se guarda; al quitar "Salir en la
    clasificación" la tabla queda vacía para los demás y la cuenta sigue
    viendo sus puntos; se devolvió al apodo y a salir.
  - Temarios: "Avísame" apunta, al recargar sigue apuntado, y quitarse
    lo borra. `/admin/interes-temarios` echa a quien no es administrador.
  - Parte B: estado y páginas de la programación, título y estado de una
    unidad se guardan y siguen al recargar (el sorteo pasa a "1 de 12");
    un ensayo de la unidad 1, terminado y apuntado, sube su contador.
    Después se dejó todo vacío; queda 1 ensayo apuntado en la unidad 1 de
    la cuenta de prueba (no hay botón para quitar ensayos).
- Subida el 8 de diciembre (commit a31fa80): Vercel desplegó bien y la
  comprobación automática pasó. En opolab.net, Clasificación, Temarios,
  Parte B y la lista de interesados piden entrar, Privacidad dice "8 de
  diciembre de 2026" y las pantallas de muestra no existen (404).
  Con la cuenta de prueba dentro de opolab.net: en Temarios sale
  "Pregúntanos por WhatsApp" (enlace a wa.me con un número de 11 cifras
  y el mensaje con la especialidad), y Clasificación y Parte B cargan
  con sus datos, sin errores de consola.
  **Sin probar**: que el WhatsApp llega al teléfono correcto (mandar
  uno de prueba), un apodo repetido (hace falta otra
  cuenta), `/admin/interes-temarios` con la cuenta de Dani y el pitido
  en un móvil de verdad.
- Arrastra (sin hacer): portada, correo de bienvenida y vídeo no cuentan
  la clasificación, la Parte B ni los temarios (ver "Lo que hay que
  rehacer al final"). `package.json` y `package-lock.json` siguen con
  `recharts` y `sonner` sin usar: tampoco los usa la F.

**Fase G. Pagos: revisión con Claude antes de abrir** (pedido por Dani el
27 de noviembre)

- [x] G1 (8 de diciembre: Dani decide abrir gratis y sin cobros; precios
      sin decidir.) Cuando se vaya a abrir, Claude revisa con Dani toda la parte de
      pago y propone cómo la plantearía: qué es gratis y qué de pago
      (punto de partida: "Siguientes pasos", punto 8), precios, mensual o
      por convocatoria, prueba gratis, venta de temas, el Coach, y cómo se
      cobra (Stripe), con lo que cuesta cada cosa (IA, Supabase, Stripe).
      Decide Dani.
- [x] G2 Lo que salga de G1. Hecho el 8 de diciembre, en local: pantalla
      "OpoLab Pro, próximamente" con "Avísame" y el modelo contado en la
      portada y el correo (detalle en "Cómo quedó la fase G"). Pagos y
      condiciones de contratación: después de abrir, con el Coach.

**Cómo quedó la fase G** (8 de diciembre, Fable)

- Decidido por Dani el 8 de diciembre: se abre gratis y sin cobros. Los
  precios siguen sin decidir; a Dani 9,99 € al mes le parece poco.
  Opinión de Claude: probablemente lo es. Un preparador o una academia
  cuestan de 80 a 150 € al mes y el Coach hace una parte de eso; tras IVA
  y comisión, de 9,99 € quedan unos 7,80 €. Rango más razonable para
  empezar: de 14,99 a 19,99 € al mes y un pase hasta el examen de 79 a
  99 €. Es más fácil bajar un precio o hacer una oferta que subirlo. No
  hay que decidirlo ahora: la pantalla nueva pregunta el precio.
- Pantalla OpoLab Pro (`/pro`, en el menú con una estrella): cuenta que
  lo de hoy es gratis y lo seguirá siendo y que Pro llegará con el Coach,
  sin precio. "Avísame cuando llegue" apunta a la persona con su
  especialidad y, si quiere, con el precio al mes que le parece razonable
  (menos de 10 €, de 10 a 15, de 15 a 25, más de 25). Se puede quitar.
  Dani ve el recuento en `/admin/interes-pro`.
- Portada y correo: bloque "¿Y cuánto cuesta?" en la portada de antes de
  abrir y en la de después (`components/landing/pricing-note.tsx`), con
  las mismas palabras que el correo de bienvenida: el planificador es
  gratis, OpoLab Pro llegará de pago con el Coach, todavía no tiene
  precio y lo gratis seguirá siéndolo. **Esa última frase es una promesa:
  que Dani la confirme.**
- Privacidad: el aviso de Pro, en los datos que se guardan y en su base
  (consentimiento). La fecha del texto sigue siendo 8 de diciembre.
- Precios, dicho por Dani el 8 de diciembre: le parecen bien los de
  Claude como punto de partida (de 14,99 a 19,99 € al mes; pase hasta el
  examen de 79 a 99 €) y quiere **varios niveles de precio, como
  Netflix**. Idea de Claude, sin decidir: como mucho dos niveles de pago
  más el pase, separados por uso y no por funciones sueltas (por ejemplo,
  Pro con unas pocas exposiciones al mes y Pro+ con muchas más, la
  corrección del tema escrito y la defensa de la programación).
- [x] **Estudio de mercado extenso del precio** (pedido por Dani el 8 de
  diciembre; hecho ese día, Fable): está en `docs/ESTUDIO-PRECIOS.md`,
  con los precios de academias, preparadores, temarios, apps de
  oposiciones y herramientas con IA, el coste de cada exposición y el
  tamaño del mercado. Los precios de la competencia los leyeron búsquedas
  automáticas: comprobar a mano los que se vayan a citar.
  - **Decidido por Dani el 8 de diciembre ("sí, me vale")**, a propuesta
    de Claude: Pro a 14,99 €
    al mes (8 exposiciones), Pro+ a 29,99 € (30 exposiciones, más la
    corrección del tema escrito y la defensa de la programación cuando
    existan) y un pase hasta el examen de 119 € en lugar de plan anual
    (89 € de lanzamiento para quien esté en "Avísame"). Prueba: 2
    exposiciones gratis sin tarjeta. Exposiciones de más: 5 por 4,99 €.
  - **Temas de Biología de Silvia, en la lista de precios** (pedido por
    Dani el 8 de diciembre; es el punto 17 del buzón de Silvia).
    **Decidido por Dani el 8 de diciembre ("sí, me valen")**, a
    propuesta de Claude: tema suelto en PDF a 4,99 €,
    pack de 10 a 39 € y temario completo (75 temas) a 149 €, en pago
    único y aparte de Pro, Pro+ y el pase. Falta hablarlo con Silvia.
    Antes de venderlos (Dani y Silvia): cuántos temas tiene terminados, reparto del dinero
    y derechos por escrito, si el IVA es el 4 % de los libros
    electrónicos (al gestor), cómo se protege el PDF y qué dice
    `/admin/interes-temarios`. Detalle en `docs/ESTUDIO-PRECIOS.md`,
    "Temas desarrollados".
  - Lo gratis sigue gratis: el estudio no da motivos para retirar la
    promesa de la portada.
  - Coste de una exposición de una hora: unos 0,30 a 0,35 €, hasta
    0,65 € en el peor caso. Calculado, no medido.
  - Aviso de calendario: Secundaria en Castilla-La Mancha se examina a
    finales de junio de 2027 (949 plazas, según el blog de una academia;
    sin confirmar en el DOCM). Para vender en esta convocatoria, el Coach
    tendría que estar hacia marzo o abril; la siguiente de Secundaria en
    la región sería 2029.
  - Competencia directa que no estaba apuntada: Opolevel (anuncia
    simulador de tribunal con voz), Opositor AI, Preparalia, EstudiaFacil
    y Tribunal 360º (lista de espera).
  - Sin hacer: el recuento de `/admin/interes-pro` (solo lo ve Dani y
    la única fila es la de la cuenta de prueba: mirarlo con 30 o 40
    respuestas reales), medir el coste real con
    exposiciones de Silvia, y el IVA de Canarias, Ceuta y Melilla (al
    gestor).
  - Arrastra (sin hacer): portada, correo de bienvenida y `/pro` siguen
    diciendo "todavía no tiene precio" y sin cifras, y una prueba
    automática comprueba que no las haya. Decidido por Dani el 8 de diciembre: se
    publican cuando exista el Coach (motivo, de Claude: enseñar 14,99 €
    sin nada que probar solo invita a compararlo con los 12,99 € de
    Opolevel). Al publicarlos cambian los tres, la prueba y el vídeo. La pregunta del precio en
    "Avísame" puede seguir: sirve para contrastar.
- **Opolevel, competidor directo** (dicho por Dani el 8 de diciembre;
  análisis de Claude ese día en `docs/COMPETENCIA-OPOLEVEL.md`, leyendo
  su web pública, sin probarlo por dentro). Tiene ya a la venta nueve
  herramientas de IA, entre ellas un simulador de tribunal, desde
  12,99 € al mes. Está pensado para maestros: en Secundaria es flojo, y
  ahí y en el planificador gana OpoLab. Lo que se trae, sin hacer:
  - Antes de abrir o con la apertura:
    - [x] Algo que se pruebe sin cuenta: la calculadora de bolas con
          el bombo, en `/calculadora-de-bolas` (8 de diciembre).
    - [x] Línea de tiempo en la portada: organizar gratis desde el
          primer día, Pro para ensayar cerca del examen (8 de diciembre).
    - [x] Decir que OpoLab complementa a la academia y al preparador,
          no los sustituye: en la línea de tiempo y en las preguntas
          frecuentes de la portada (8 de diciembre). Queda para H3.
    - [ ] Página de la convocatoria de Castilla-La Mancha 2027 con las
          plazas por especialidad, con fecha de revisión (va con H1).
  - Con el Coach:
    - [ ] Informe con cifras: palabras por minuto, muletillas contadas,
          tiempo por apartado y epígrafes que faltaron.
    - [ ] Dos o tres preguntas del tribunal al terminar, con valoración
          de la respuesta.
    - [ ] En la Parte B, nombrar la norma y el artículo que falta
          (estatales y de Castilla-La Mancha).
    - [ ] Aviso al acercarse al tope del mes y promesa escrita de no
          cobrar de más sin pedirlo.
    - [ ] Vídeo corto del Coach funcionando, página de precios con
          "para quién es cada plan" y preguntas frecuentes, y
          testimonios de la beta en audio con permiso.
  - Más adelante, por decidir (Dani y Silvia): revisión de Silvia como
    extra suelto, auditoría de la programación en PDF, guía gratuita a
    cambio del correo y canal de Telegram o Instagram.
  - No copiar: los puntos, las nueve herramientas a la vez, generar
    temas con IA, analizar el vídeo y las listas de interinos.
  - Ojo con el precio: su simulador entra desde 12,99 € y Pro sale a
    14,99 €. El Coach tiene que ser claramente mejor en Secundaria; si
    al probarlo no lo es, revisar el precio de Pro.
  - Sin hacer: probar su simulador con una cuenta gratuita.
- SQL: `supabase/proposals/20261208_fase_g_interes_pro.sql`, ejecutado
  por Dani el 8 de diciembre. Crea la tabla `pro_interest` con sus
  permisos (cada persona solo lo suyo; la cuenta admin lee todo). Con la
  cuenta de prueba, en local contra la base de datos real y sin errores
  de consola: "Avísame" con "De 15 a 25 €" apunta, al recargar sigue
  apuntado, quitarse lo borra, y `/admin/interes-pro` echa a quien no es
  administrador. La cuenta queda sin apuntar.
- Probado el 8 de diciembre: tipos, estilo, compilación y las 115 pruebas automáticas
  (5 nuevas: opciones de precio iguales en la app y en el SQL, permisos
  de la tabla, la ruta pide entrar, y que portada, correo y pantalla
  dicen lo mismo y sin cifras). Visto en `/dev-preview/pro` (con
  `?apuntado=1` y `?sinsql=1`), en escritorio y en móvil (375 px, sin
  desbordar), y el bloque del precio en `/proximamente`, sin errores de
  consola. **Sin probar:** `/admin/interes-pro` con la cuenta de Dani, la
  portada de después de abrir (en local sale la de antes) y el correo
  enviado de verdad.
- Subida el 8 de diciembre (commit `014983c`), con las comprobaciones de
  GitHub en verde. En opolab.net: la portada enseña "¿Y cuánto cuesta?",
  `/pro` y `/admin/interes-pro` piden entrar, Privacidad nombra el aviso
  de OpoLab Pro y `/dev-preview/pro` da 404. **Fase G cerrada**, a falta
  del estudio de mercado (hecho después, el mismo día, en otro chat:
  `docs/ESTUDIO-PRECIOS.md`). Con la cuenta de
  prueba dentro de opolab.net: "Avísame" con "De 10 a 15 €" apunta y
  sigue apuntado al recargar, sin errores de consola. **La cuenta de
  prueba queda apuntada a propósito**, para que Dani vea una fila en
  `/admin/interes-pro` con su cuenta (sin comprobar); después, quitarla
  desde la pantalla OpoLab Pro.
- Arrastra (sin hacer): el vídeo no habla de precio; nada más.

**Propuesta de Claude para G1** (8 de diciembre, Fable; pendiente de que
Dani decida)

- De dónde se parte: hoy no hay nada que cobrar. El Coach no está
  construido ni probado con exposiciones de Silvia, y los temarios
  desarrollados no están escritos. Todo lo que existe es, por el criterio
  de Dani del 24 de noviembre, la parte gratuita. En el código no hay
  nada de pagos ni de planes.
- Recomendación: **abrir gratis y sin cobros**, con el modelo decidido y
  contado en la portada ("gratis; OpoLab Pro llegará con el Coach"), y
  montar Stripe cuando el Coach funcione. Cobrar el día 1 obligaría a
  esperar al Coach o a poner detrás de un pago cosas que hoy son gratis,
  y eso frena justo lo que sirve para captar.
- Qué es gratis, para siempre: todo lo que organiza (temas, plan, Hoy,
  calendario, PDF, Sorteo, simulacro con reloj, Parte B, clasificación,
  premios).
- Qué es de pago, "OpoLab Pro": lo que corrige y cuesta dinero cada vez
  que se usa. Primero el Coach de exposición (tema, unidad didáctica y
  defensa de la programación, sobre el ensayo de la Parte B); después,
  corrección del tema escrito y preguntas de repaso.
- Precio (propuesta de partida, sin estudio de mercado): mensual a
  9,99 € y un "pase hasta el examen" de un solo pago a 59 €, porque el
  opositor piensa en convocatorias, no en meses. Para la lista de espera,
  precio de lanzamiento del pase a 39 €. IVA incluido.
- Prueba gratis: una o dos exposiciones con el Coach sin tarjeta, mejor
  que "7 días gratis", porque lo que cuesta es cada uso.
- Tope de uso: unas 20 exposiciones al mes por persona. Cada exposición
  de media hora (transcribir el audio y corregirla) costará de 0,20 a
  0,40 €: es una estimación, se mide al probar el Coach con Silvia.
- Temarios: venta suelta por especialidad, pago único, fuera de la
  suscripción. Solo cuando haya uno completo y con los derechos claros
  (¿los escribe Silvia?). Mientras, "Avísame" mide qué especialidades
  lo piden.
- Cómo se cobra: Stripe Checkout (la tarjeta se escribe en la página de
  Stripe, no en OpoLab), su portal para darse de baja y un aviso de
  Stripe a la app que activa el plan. Comisión: en torno al 1,5 % +
  0,25 € con tarjetas europeas corrientes (dato de terceros, confirmar
  en stripe.com/es/pricing). De 9,99 € quedan unos 7,80 € tras IVA y
  comisión, antes del coste de la IA.
- Costes fijos al abrir: Supabase Pro (unos 25 $ al mes) y Vercel Pro
  (unos 20 $; Hobby no permite uso comercial). Con Resend, de 45 a
  65 $ al mes. Lo cubren 7 u 8 suscriptores mensuales.
- Legal al cobrar, con quien lleve las cuentas: condiciones de
  contratación, desistimiento de 14 días (se renuncia al empezar a usar
  el servicio, con casilla), IVA del 21 % y facturas. Verifactu: para
  sociedades la fecha publicada es el 1 de enero de 2027 (Real
  Decreto-ley 15/2025); una fuente habla de otro aplazamiento a 2028.
  Confirmarlo con el gestor.
- Qué trabajo es cada camino:
  - Abrir gratis: contar el modelo en la portada y el correo, y una
    pantalla "OpoLab Pro, próximamente" con "Avísame" (como Temarios).
    Media sesión. Stripe y el Coach, después de abrir.
  - Cobrar el día 1: Coach (pruebas con Silvia, cuenta de IA, de 2 a 4
    sesiones), Stripe (cuenta de Dani con los datos de la sociedad, 2
    sesiones) y textos legales. Varias semanas más.

**Fase H. Darse a conocer y vender** (pedido por Dani el 1 de diciembre de
2026; va de la mano de G, y lo de H1 y H2 conviene empezarlo antes de
abrir, porque Google tarda semanas en posicionar)

- [ ] H1 SEO: que OpoLab salga en Google cuando un opositor busca
      ("planificador oposiciones secundaria", "temario Biología y Geología
      oposiciones", "cuántos temas estudiar oposiciones Castilla-La
      Mancha"...). Revisar títulos, descripciones, datos estructurados,
      sitemap, velocidad y enlazado de opolab.net; páginas públicas por
      especialidad (con su temario oficial, que es público) y por
      comunidad; y artículos útiles (calculadora de bolas, cómo
      repartir los temas, calendario de convocatorias). Alta en Google
      Search Console.
- [ ] H2 GEO: que ChatGPT, Gemini, Perplexity y Claude citen a OpoLab
      cuando alguien les pregunta cómo organizar la oposición. Contenido
      claro y citable (preguntas frecuentes, datos con fuente, cifras),
      archivo `llms.txt`, ficha de la marca coherente en todas partes y
      menciones en sitios que esas IAs leen (foros, Reddit, blogs de
      opositores, academias).
- [ ] H3 Plan de ventas y captación: a quién se vende (opositor
      individual, academias, preparadores como Silvia), por qué canales
      (Instagram y TikTok de opositores, grupos de Telegram y WhatsApp,
      foros, colaboraciones con preparadores, afiliados o código de
      descuento, recomendación de un amigo con premio), cuándo (picos:
      salida de convocatorias, septiembre y enero) y con qué mensajes.
      Embudo: lista de espera → prueba gratis → pago, con los correos de
      cada paso. Cuánto se espera vender y cuánto cuesta cada cliente.
- [ ] H4 Facturar al máximo: con lo que decida G1, mirar subidas de
      ingreso (plan anual con descuento, pago por convocatoria, venta de
      temas de F2/G, packs para academias, el Coach con IA como extra) y
      cómo medirlo (altas, paso a pago, bajas, ingreso por cliente).
      Facturación legal en España (facturas, IVA, Verifactu) con quien
      lleve las cuentas.
      Arrastra (H1 a H4): portada, textos y correo de bienvenida; el
      vídeo vertical para Instagram; y medir visitas y altas (analítica
      que respete la privacidad, con su aviso legal y de cookies).

**Lo que hay que rehacer al final** (antes de abrir, cuando las pantallas
estén quietas; ir añadiendo)

- [ ] Vídeo de presentación: capturas nuevas de `/dev-preview/*` (ya
      estaba pendiente: sale "Hola, Marta" y "Andalucía", y debería salir
      Castilla-La Mancha) y lo que arrastren B1 y C3. De la fase B: la
      escena 5 enseña los repasos con fichas "+3, +7, +14, +30" (fase
      B: ahora es a la semana y después por rondas); la configuración
      inicial ya no pregunta horas y días sino franjas; Hoy y Calendario
      enseñan la hora de cada sesión. De la fase A: la
      escena 4 enseña cómo se eligen las bolas (ahora se tocan, con modo
      "Elegir temas"); el círculo de Progreso ya no es el porcentaje
      general sino el de la semana; Temas tiene filtros nuevos ("Los
      míos", "No los llevo"); Calendario tiene "Borrar varias sesiones";
      Hoy tiene "Mover a…" y la barra de la semana.
- [ ] Vídeo vertical para Instagram (bloque 1), con el bombo de D2 si
      está. El simulacro en morado con la cuenta atrás (E1) también es
      buen material.
- [ ] De la fase E, para el vídeo de presentación: Calendario tiene
      pestañas (Mes, Semana, Varios meses) y "Descargar PDF"; hay pantalla
      Simulacro en el menú; Progreso tiene "Premio por entrar" y
      "Medallas"; Hoy tiene "Empezar simulacro" en los simulacros.
- [ ] De la fase F, para el vídeo de presentación y la portada: hay tres
      pantallas nuevas en el menú (Parte B, Clasificación, Temarios) y en
      el móvil un botón "Más". La portada y el correo dicen que OpoLab es
      para los temas: decidir si cuentan también la segunda prueba (Parte
      B) y la clasificación. El ensayo en morado y el podio son buen
      material para el vídeo vertical.
- [ ] Revisar juntos la portada, el correo de bienvenida y el formulario
      de la lista de espera, para que digan lo mismo que la app.
- [ ] La imagen para compartir (`app/opengraph-image.tsx`) repite el
      lema y una frase de la portada: si cambian, cambiarla también. Y el
      título de la pestaña fuera del "próximamente" ("Organiza tu
      oposición docente") es el de julio: revisarlo con la portada nueva.

## Buzón de Silvia

Ideas, fallos, dudas y datos de oposiciones que Silvia apunta con `/silvia`
(ver `.claude/skills/silvia/SKILL.md`). Claude añade cada entrada al final
de "Sin revisar por Dani" con su valoración (esfuerzo, gratis o pago,
cuándo encaja). Dani las revisa: las pasa al mapa de arriba, las descarta o
las deja en "Revisado" con su decisión. Qué hace hoy la app, pantalla a
pantalla y en llano: `docs/MAPA-FUNCIONAL.md`.

### Sin revisar por Dani

Tanda del 27 de noviembre de 2026: primera prueba de Silvia con su cuenta,
un audio sobre el formato del examen y el Excel
`Temarios de oposiciones de Secundaria · 69 temarios · 4755 temas.xlsx`
(en la raíz del proyecto, sin subir a git). Orden propuesto por Claude
para antes de enero, de lo rápido a lo largo: 12, 6, 7, 5, 10, 13, 8
(la parte pequeña), 2, 3, 4 y 11; el resto, beta o después.

- [ ] **1. Cómo es el examen** (Silvia, 27 de noviembre de 2026). Tipo: dato de oposiciones.
      Contado en audio, con Biología y Geología de ejemplo. Dos partes en
      días distintos. Primera parte, el mismo día, con media hora entre
      uno y otro y sin móvil: examen de teoría (sacan 4 bolas del bombo,
      eliges un tema y lo desarrollas por escrito en 2 horas) y examen
      práctico (2 horas). Segunda parte, solo si apruebas la primera:
      defender una programación didáctica (60 páginas como máximo, con
      anexos, impresa) en media hora, y exponer una unidad didáctica: de
      tus 12 unidades sacan 3 bolas, eliges una y tienes media hora. Lo
      común a todas las especialidades son las cuatro pruebas; lo que
      cambia es el práctico: en Biología, problemas y 2 puntos de
      reconocimiento "de visu" (especies, rocas, minerales); en Historia,
      un texto, una escultura y una pintura o arquitectura; en Educación
      Física, casos como diseñar una actividad para un alumno en silla de
      ruedas; en Física y Química y en Matemáticas, problemas; en Inglés,
      ejercicios de vocabulario, entre otros. En Castilla-La Mancha cree
      que salen 4 bolas en todas las especialidades; no sabe si es igual
      en el resto de España.
      Valoración de Claude: es lo que hace falta para la parte B (punto 6
      de "Siguientes pasos") y para el bombo del punto 11. La duración de
      2 horas sirve para la cuenta atrás del punto 14.
      Falta saber: si la defensa de la programación y la unidad didáctica
      son la misma media hora o dos; cuántas bolas salen en otras
      comunidades (lo puede elegir el opositor, punto 11).
      Parte B hecha el 8 de diciembre de 2026 (F3), en local: programación, 12 unidades, sorteo de 3 bolas y ensayo de media hora (la duración se puede cambiar, por la duda de arriba).

- [ ] **2. Temarios de todas las especialidades, agrupados** (Silvia, 27 de noviembre de 2026). Tipo: idea.
      Pasa el Excel con todos los temarios y pide que no salga una lista
      de 69 especialidades seguidas, sino agrupadas en pestañas o grupos
      (Secundaria, FP...) para encontrar la tuya rápido. Hoy solo
      Biología y Geología tiene temario real (75 temas); las demás tienen
      5 temas de relleno.
      El Excel: 69 temarios y 4.755 temas, con hoja de fuentes (norma del
      BOE de cada temario). 63 son estatales y 6 de lenguas propias de
      una comunidad (catalán en Illes Balears y en Catalunya, gallego,
      valenciano y vasco en Navarra y en País Vasco). Hay dos que parecen
      la misma especialidad con nombres distintos: "Procedimientos de
      diagnóstico clínico y ortoprotésico" (73 temas) y "Procesos
      diagnósticos clínicos y productos ortoprotésicos" (71).
      Valoración de Claude: esfuerzo medio (un par de días) con el Excel
      ya hecho: cargar los temas y montar la elección por grupos. Gratis.
      Puede entrar antes de enero, aunque se abra solo con Biología. Los
      grupos que propone Claude: Ciencias, Letras y Humanidades, Idiomas,
      Lenguas de cada comunidad, Artes y Educación Física, Orientación, y
      Formación Profesional (por familias: sanidad, informática,
      electricidad, hostelería...). Lo decide Dani (punto 4 del mapa:
      qué especialidades se enseñan al abrir).
      Decidido por Dani y Silvia el 27 de noviembre: no separar en
      "Ciencias" y "Letras"; el resto de grupos (Idiomas, Lenguas de cada
      comunidad, Artes y Educación Física, Orientación, FP por familias)
      les vale.
      Hecho en local el 1 de diciembre (fase C, C1 y C2), con
      "Asignaturas de ESO y Bachillerato" para las de ESO y Bachillerato
      hasta que Dani y Silvia digan otra cosa. Para quien no sepa su
      familia de FP, el desplegable deja escribir el nombre para saltar a
      él (en ordenador); en el móvil se ve por grupos.
      Falta saber: cómo se agrupan entonces Biología, Matemáticas, Lengua,
      Historia, Filosofía, Latín, Economía, Tecnología... (Claude propone
      un solo grupo, "Asignaturas de ESO y Bachillerato", en orden
      alfabético); si cada opositor de FP sabe a qué familia pertenece su
      especialidad.

- [ ] **3. Repasos mejor repartidos según el momento** (Silvia, 27 de noviembre de 2026). Tipo: fallo e idea.
      Ve temas con dos repasos en la misma semana. Pide que al principio
      los repasos estén más espaciados y que en los últimos meses se
      junten (ella al final estudia un tema dos veces por semana), y que
      se le pregunte al opositor cada cuánto quiere repasar cada tema en
      cada mes o semana.
      Cómo está hoy: cada tema nuevo lleva 4 repasos a los 3, 7, 14 y 30
      días, sea cual sea la fecha. Por eso los dos primeros caen casi
      seguidos: no es un fallo, pero no se parece a cómo estudia ella.
      Valoración de Claude: esfuerzo medio. Gratis. Antes de enero, si da
      tiempo: es el centro del plan. Propuesta: elegir el ritmo de repaso
      por etapas (por ejemplo, "lejos del examen", "últimos tres meses",
      "último mes"), con valores por defecto.
      Respuesta (27 de noviembre): que lo elija cada opositor; por
      defecto, cada tantos días como temas lleva (20 temas, cada 20 días).
      Va en el paso B1.
      Hecho el 1 de diciembre de 2026 (B1) y publicado.

- [ ] **4. Franjas horarias por día** (Silvia, 27 de noviembre de 2026). Tipo: idea.
      Que se pueda decir qué franja tienes cada día de la semana para
      estudiar; ahora el plan reparte las sesiones "como quiere". Ya
      estaba apuntado en el punto 6 de "Siguientes pasos" (como su Excel
      de estudio).
      Cómo está hoy: las horas de la semana se reparten igual entre los
      días marcados y las sesiones no tienen hora.
      Valoración de Claude: esfuerzo medio. Gratis. Antes de enero o en la
      beta.
      Respuesta (27 de noviembre): franjas con hora ("de 16:00 a
      19:00") y varias el mismo día ("de 13:00 a 14:00 y de 16:00 a
      19:00"). Va en el paso B2.
      Hecho el 1 de diciembre de 2026 (B2), con el SQL ejecutado, y
      publicado.

- [ ] **5. Plan con poco tiempo: sin aviso de "no llegas" y sin dejar fuera los prácticos** (Silvia, 27 de noviembre de 2026). Tipo: fallo.
      Hecho el 27 de noviembre de 2026 (A4), sin commit ni prueba con cuenta real.
      No quiere el aviso de "Harían falta unas X horas a la semana, o
      llevar menos temas": cada uno dedica su tiempo y basta con enseñar
      cuánto queda para el examen. Tampoco le parece bien que con poco
      tiempo el plan quite prácticos y simulacros y deje solo temas: el
      examen tiene las dos partes y hay que repartir.
      Cómo está hoy: las dos cosas pasan así, a propósito. Con poco
      tiempo, los temas van primero y el práctico y el simulacro solo
      entran si después cabe un tema nuevo con sus repasos.
      Valoración de Claude: esfuerzo pequeño (horas). Gratis. Antes de
      enero.
      Falta saber: qué reparto le parece bien con poco tiempo (por
      ejemplo, un práctico por semana siempre, pase lo que pase).

- [ ] **6. Borrar el plan entero, por semanas o por meses** (Silvia, 27 de noviembre de 2026). Tipo: idea.
      Hecho el 27 de noviembre de 2026 (A2), sin commit ni prueba con cuenta real.
      Le salió un plan de 158 sesiones que no le gusta y no hay forma
      rápida de quitarlo: no va a borrar sesiones una a una hasta abril.
      Cómo está hoy: en Calendario solo se borra de una en una (sin pedir
      confirmación). Recalcular sustituye lo automático, pero no lo quita.
      Valoración de Claude: esfuerzo pequeño. Gratis. Antes de enero.
      Propuesta: "Borrar el plan" (lo automático pendiente; lo hecho y lo
      puesto a mano se queda), y "Borrar esta semana" y "Borrar este
      mes", con confirmación.

- [ ] **7. "Mover a" otro día** (Silvia, 27 de noviembre de 2026). Tipo: idea.
      Hecho el 27 de noviembre de 2026 (A3), sin commit ni prueba con cuenta real.
      Cuando algo no lo hace en el día, quiere pasarlo al siguiente o un
      botón "Mover a" para elegir el día.
      Cómo está hoy: en Hoy existe "Dejar para mañana" (y "Hacerla hoy"
      para lo atrasado); a otro día solo desde Calendario, editando la
      sesión.
      Valoración de Claude: esfuerzo pequeño. Gratis. Antes de enero.

- [ ] **8. El porcentaje de Progreso confunde** (Silvia, 27 de noviembre de 2026). Tipo: duda e idea.
      Vista semanal hecha el 4 de diciembre de 2026 (E2), en local, con su porcentaje de la semana.
      Hecho el 27 de noviembre de 2026 (A7, la parte pequeña; la vista semanal sigue pendiente (E2)), sin commit ni prueba con cuenta real.
      Le sale 33 % y no sabe si es del día o del total. Cree que un 100 %
      del total no es realista (se repasa hasta el examen) y que el
      porcentaje debería ser del día o de la semana y estar en Hoy. Pide
      también poder planificar la semana entera (planning o calendario
      semanal), y que ahí sí haya un porcentaje.
      Cómo está hoy: es una media de temas estudiados, temas con resumen,
      prácticos dominados y sesiones cumplidas desde el principio.
      Valoración de Claude: esfuerzo pequeño para quitar el porcentaje
      general y poner "hoy: 2 de 3" y "esta semana: 60 %" en Hoy; medio
      para la vista semanal del calendario. Gratis. Lo pequeño antes de
      enero; la vista semanal en la beta.

- [ ] **9. Premios, premio por entrar cada día y clasificación** (Silvia, 27 de noviembre de 2026). Tipo: idea.
      Premio por entrar cada día, día libre y medallas hechos el 4 de diciembre de 2026 (E5), en local.
      Clasificación hecha el 8 de diciembre de 2026 (F1), en local: por especialidad y general, por puntos de la semana, todos con apodo inventado que se cambia o se desactiva en Ajustes (decidido por Dani; Silvia no lo ha visto).
      Quiere premiar el progreso, un premio por abrir la app cada mañana
      (para que sea lo primero que abran) y una clasificación con apodos:
      solo con los de tu especialidad, con todos, o las dos. No sabe qué
      se puede dar de premio.
      Cómo está hoy: hay experiencia por sesión hecha, racha y 10 niveles;
      no hay logros, premios ni clasificación.
      Valoración de Claude: premio diario y medallas, esfuerzo medio,
      gratis, beta. La clasificación es grande: apodos, privacidad (quién
      ve qué) y evitar trampas (marcar sesiones sin hacerlas); después de
      abrir, cuando haya gente. Ideas de premio sin coste: medallas
      ("primera vuelta al temario", "10 simulacros"), "día libre" que
      protege la racha, colores o fondos del bombo, y más adelante días de
      prueba del plan de pago.
      Falta saber: qué la motivaría a ella; si la clasificación sería por
      experiencia, por horas o por racha.

- [ ] **10. En Temas, que no salgan los que no llevas** (Silvia, 27 de noviembre de 2026). Tipo: idea.
      Hecho el 27 de noviembre de 2026 (A5), sin commit ni prueba con cuenta real.
      Le gusta ver el bombo con las bolas, pero cuando ya has elegido tus
      temas le confunde que sigan saliendo los que no llevas. Podrían ir
      a otra pantalla o esconderse, sin perder la opción de añadirlos.
      Cómo está hoy: se ven siempre los 75; hay un filtro "Elegidos".
      Valoración de Claude: esfuerzo pequeño. Gratis. Antes de enero.
      Propuesta: con temas elegidos, la lista enseña solo los tuyos y
      abajo un "Ver los que no llevo (N)".

- [ ] **11. Bombo que gira y calculadora de probabilidad** (Silvia, 27 de noviembre de 2026). Tipo: idea.
      Hecho el 4 de diciembre de 2026 (fase D, pantalla Sorteo), probado con la cuenta de prueba y subido.
      Un bombo de verdad que gira y saca bolas, para que el opositor vea
      qué posibilidades tiene de que le salga un tema suyo. Se elige
      cuántas bolas salen (en Castilla-La Mancha, 4) y cuántos temas
      llevas, aunque si ya marcó sus bolas se coge de ahí.
      Cómo está hoy: no existe. La calculadora ya estaba apuntada en el
      punto 6 de "Siguientes pasos".
      Valoración de Claude: esfuerzo medio (la cuenta es fácil; la
      animación es lo que lleva tiempo). Gratis, y muy buena para enseñar
      la app en redes. Antes de enero si da tiempo, si no en la beta.
      Ejemplo de la cuenta: con 75 temas, 4 bolas y 20 temas preparados,
      la probabilidad de que salga al menos uno tuyo es del 72 %.

- [ ] **12. Doble comprobación en "Llevar todos"** (Silvia, 27 de noviembre de 2026). Tipo: idea.
      Hecho el 27 de noviembre de 2026 (A1), sin commit ni prueba con cuenta real.
      Que pregunte antes de marcar todos los temas de golpe.
      Cómo está hoy: "No llevar ninguno" ya pregunta; "Llevar todos" no.
      Valoración de Claude: esfuerzo pequeño (minutos). Gratis. Antes de
      enero.

- [ ] **13. Elegir temas tocando las bolas en Inicio** (Silvia, 27 de noviembre de 2026). Tipo: idea.
      Hecho el 27 de noviembre de 2026 (A6, en Inicio y en Temas), sin commit ni prueba con cuenta real.
      Echa de menos elegir tocando las bolas: es lo más rápido y visual.
      Después, quien quiera abre cada tema y dice cómo lo lleva.
      Cómo está hoy: el bombo de Inicio es solo para mirar; las bolas se
      pulsan en Temas, y al pulsar se abre la ficha del tema.
      Valoración de Claude: esfuerzo pequeño o medio. Gratis. Antes de
      enero. Propuesta: tocar una bola la elige o la quita, sin abrir
      nada; la ficha, con una pulsación larga o desde la lista.
      Falta saber: si lo quiere en Inicio, en Temas o en los dos.

- [ ] **14. Simulacro con cuenta atrás a pantalla completa** (Silvia, 27 de noviembre de 2026). Tipo: idea.
      Hecho el 4 de diciembre de 2026 (E1), en local: se elige teoría, práctico o día completo; avisa a los 15 minutos; al terminar se marca la sesión.
      Un botón "Empezar simulacro" que pone la pantalla entera en el
      morado de OpoLab con una cuenta atrás de 2 horas, para que el
      opositor siga dentro de la app mientras lo hace. Se abriría al
      pulsar una sesión de simulacro del día, o desde una pestaña propia
      "Simulacros".
      Cómo está hoy: no existe; el simulacro es una sesión más sin tiempo.
      Valoración de Claude: esfuerzo medio. Gratis. Beta. Ojo: en el móvil
      la pantalla se apaga si no se toca; hay forma de evitarlo en la
      mayoría de los navegadores.
      Falta saber: si quiere también el día completo (2 h de teoría, media
      hora de descanso y 2 h de práctico); si avisa al quedar 15 minutos;
      si al terminar se marca la sesión como hecha.

- [ ] **15. Vista de varios meses o del año, con notas** (Silvia, 27 de noviembre de 2026). Tipo: idea.
      Hecho el 4 de diciembre de 2026 (E3), en local: 3 o 6 meses, días que quedan, puntos por tipo de sesión y notas por mes.
      Mantener el calendario como está (le parece muy intuitivo) y añadir
      dentro otra pestaña con varios meses a la vista, los días que
      quedan para el examen y notas por mes para organizarse a largo
      plazo: un planificador mensual o anual menos detallado.
      Cómo está hoy: solo hay vista de un mes.
      Valoración de Claude: esfuerzo medio. Gratis. Beta.
      Falta saber: qué pondría en las notas de un mes (ejemplo real) y
      qué tiene que verse en cada día de esa vista (solo si hay estudio,
      o el tipo de sesión).

- [ ] **16. Sacar el planning en PDF** (Silvia, 27 de noviembre de 2026). Tipo: idea.
      Hecho el 4 de diciembre de 2026 (E4), en local: semana, mes o trimestre, desde "Descargar PDF" en Calendario. Como imagen, no (se puede hacer captura del PDF).
      Descargar en PDF el planning semanal, mensual o trimestral (también
      con lo que ella ha puesto a mano) para tenerlo en el móvil como
      foto o documento. Si cambia algo, lo vuelve a descargar. Le parece
      muy importante.
      Cómo está hoy: no existe. Estaba apuntado exportar a Google Calendar
      (punto 6 de "Siguientes pasos"), no el PDF.
      Valoración de Claude: esfuerzo medio. Gratis. Beta.
      Falta saber: qué tiene que salir en cada día (título, tipo, tiempo)
      y si lo quiere también como imagen.

- [ ] **17. Vender temas, como Esquematízate** (Silvia, 27 de noviembre de 2026). Tipo: idea.
      Le gusta https://editorial-esquematizate.es/temario-oposiciones-biologia-secundaria-72-temas/
      (cómo está organizada, con el botón de WhatsApp) y le ha dado la
      idea de vender temas desde OpoLab.
      Pantalla "Próximamente" (Temarios) hecha el 8 de diciembre de 2026 (F2), en local, con "Avísame" y WhatsApp (falta el número). Vender de verdad, en la fase G.
      Cómo está hoy: no existe; OpoLab no tiene temas desarrollados, solo
      los títulos oficiales.
      Valoración de Claude: es una decisión de negocio, no de código:
      quién los escribe, derechos, precio. La tienda en sí es medio; los
      temas, grande. Después de abrir. Decide Dani.
      Falta saber: cuántos temas de Biología tiene hechos. (Dani, 8 de
      diciembre: serían sus temas de Biología; precios aprobados por
      Dani ese día, en `docs/ESTUDIO-PRECIOS.md`, "Temas
      desarrollados". Falta hablarlo con ella.)

- [ ] **18. Borrar el calendario sin ir día por día** (Silvia, 1 de diciembre de 2026). Tipo: fallo.
      Dice que si el plan no le gusta no puede quitarlo y tiene que ir
      día por día.
      Cómo está: es la entrada 6, ya hecha en la fase A (A2, "Borrar
      varias sesiones" en Calendario). Silvia no la ha visto porque la
      fase A aún no está subida a opolab.net. No hay nada nuevo que hacer:
      subir la fase A y enseñárselo.

- [ ] **19. Sesiones a mano enlazadas con tus temas y prácticos** (Silvia, 1 de diciembre de 2026). Tipo: fallo.
      Al añadir una sesión en Calendario quiere un desplegable con los
      temas que lleva y otro con sus prácticos, para que cuente en el
      progreso y no solo sume XP.
      Hecho el 1 de diciembre de 2026 (paso A8), sin commit ni prueba con
      cuenta real.

- [ ] **20. Temarios: texto más general y nombres que no se confundan** (Silvia, 8 de diciembre de 2026, contado por Dani). Tipo: idea.
      Dos cosas sobre la pantalla Temarios ("Próximamente").
      a) El texto dice "Hoy OpoLab te organiza el temario de Biología y
      Geología" y pide que sea más general, porque estarán todos los
      temarios. Cómo está hoy: la frase no es fija, pone la especialidad
      de quien la mira (Silvia ve Biología porque es la suya; uno de
      Historia vería Historia). Aun así, mientras solo Biología tenga
      temario real (entrada 2), a los demás les promete organizar un
      temario que son 5 temas de relleno. Propuesta de Claude: quitar la
      especialidad de esa frase ("OpoLab ya te organiza tu temario. Lo
      siguiente es dártelo ya desarrollado...") y dejar "los de tu
      especialidad" solo en el aviso.
      b) Cree que no se entiende el nombre: en el menú hay "Temas" (los
      tuyos, para estudiar) y "Temarios" (donde se venderán), y se
      parecen demasiado. Pide que lo de estudiar se llame "Tus temas",
      para que quede claro que Temarios es donde se compra.
      Valoración de Claude: esfuerzo pequeño (horas). Gratis (son
      textos). Encaja antes de enero, porque es la pantalla con la que se
      mide el interés en comprar. Arrastra: menú de ordenador y "Más" del
      móvil, la página de privacidad ("Avísame en Temarios"), la pantalla
      de administración "Interés en temarios", `docs/MAPA-FUNCIONAL.md` y
      la portada o el vídeo si nombran las pantallas.
      Decide Dani: si cambia solo "Temas" a "Tus temas", o también
      "Temarios" a algo que suene a comprar ("Temas desarrollados",
      "Tienda de temas").
      Falta saber: confirmar con Silvia que lo que quiere llamar "Tus
      temas" es la pantalla Temas de hoy y no la de Temarios; y qué
      nombre le pondría ella a la de vender.
      Hecho el 8 de diciembre de 2026, en local, sin commit (Dani dijo
      "cámbialo"). a) La frase es ahora "OpoLab ya te organiza tu
      temario. Lo siguiente es dártelo ya desarrollado...", sin
      especialidad (la especialidad sigue yendo en el mensaje de
      WhatsApp). b) El menú dice "Tus temas" (en la barra de abajo del
      móvil, "Temas", porque no cabe más); el título de la pantalla y la
      pestaña del bombo, que decían "Mis temas", dicen también "Tus
      temas", y el aviso de Calendario "Elige en Tus temas...". "Temarios"
      se queda con su nombre hasta que Dani decida. No se toca la nota
      "Marcado como estudiado en Temas.": está guardada en sesiones ya
      creadas y la app la compara tal cual. Tipos, lint y 115 pruebas
      bien; visto en la vista previa en ordenador y móvil. Subido el 8 de
      diciembre (commit ae70d2c) y comprobado en opolab.net con la cuenta
      de prueba: frase nueva en Temarios y "Tus temas" en el menú;
      la portada, el vídeo y el correo no nombran "Temas" como pantalla.

### Revisado

(Vacío.)

## Qué funciona

- Registro (sin confirmación por email), login, recuperación de contraseña,
  onboarding y Ajustes. Dani lo ha probado con una cuenta real el 23 de
  noviembre y dice que va bien.
- Temas (bolas), Prácticos, Calendario, Progreso e Inicio, con la marca
  (violeta, verde, azul, ámbar; Bricolage Grotesque + Figtree).
- Plan automático de estudio: `lib/study/planner.ts`, acción en
  `app/plan/actions.ts`, botón en Inicio y Calendario.
- Pantalla Hoy (`/hoy`, 23 de noviembre): sesiones del día con botón de
  completar, lo atrasado con "Hacerla hoy", "Dejar para mañana" y un vistazo
  a mañana. Lógica en `lib/study/today.ts`; el avance del tema o práctico al
  completar está en `lib/study/progress-sync.ts`, compartido con Calendario.
  Vista con datos de ejemplo en `/dev-preview/hoy`, en escritorio y móvil;
  falta probarla con una cuenta real.
- Rachas, XP y niveles: `lib/study/gamification.ts`, calculados a partir de las
  sesiones completadas. No hay tablas de gamificación.
- Biología y Geología cargada en el catálogo con sus 75 temas (23 de
  noviembre). Las otras 5 especialidades siguen con 5 temas de relleno.
- Seguridad de la base de datos (23 de noviembre): RLS aplicada y comprobada.
  Sin sesión, las 11 tablas devuelven 401; con sesión, cada cuenta solo ve
  sus filas, lee los catálogos, no puede escribir en ellos ni ponerse el rol
  `admin`. Dani ha ejecutado también `20261123_admin_y_perfiles.sql` (su
  cuenta es `admin`) y ha borrado la cuenta de prueba.
- `/dev-preview/*`: pantallas con datos de ejemplo, solo fuera de producción.

Comprobaciones: `npm test`, `npm run lint`, `npm run typecheck`,
`npm run build`.

## Subido el 23 de noviembre (commit `ebcff9f`)

Todo lo de esta sección y la siguiente está ya en GitHub, en `opolab-v2`.
Donde diga "sin subir" o "falta el commit", ya no aplica; lo que sigue
faltando es probarlo en la app con una cuenta real.

Arreglo del recálculo del plan en `lib/study/planner.ts`,
`app/plan/actions.ts` y `tests/logic/study.test.mjs`: antes, al recalcular,
un tema estudiado desde el calendario perdía sus repasos a 3, 7, 14 y 30 días
y el plan cargaba el mismo día otro tema y un repaso. Ahora conserva los
repasos que faltan (los atrasados se quedan en uno solo), cuenta lo ya
estudiado esa semana y deja libre el tiempo de las sesiones completadas y
manuales. Cubierto por pruebas; falta el commit y verlo en la app.

También sin subir: la pantalla Hoy, este documento y lo de la sección
siguiente. Todo está en la carpeta de trabajo, sin commit. Con todo ello
pasan las 47 pruebas, tipos y lint; `npm run build` no se ha ejecutado.

## Página "próximamente" y lista de espera (23 de noviembre)

Para desplegar ya algo con la línea visual nueva sin abrir el registro.
Subida a GitHub (`opolab-v2`) el 24 de noviembre.

- Página en `components/landing/teaser.tsx`, visible siempre en
  `/proximamente`. Con `NEXT_PUBLIC_SITE_MODE=teaser` en el despliegue, la
  portada `/` enseña esa página, `/register` redirige a la portada y la
  acción de registro se niega. `/login` sigue funcionando para quien ya
  tiene cuenta (Dani, Silvia, la beta).
- Lista de espera: formulario (`components/landing/waitlist-form.tsx`) y
  acción (`app/waitlist/actions.ts`) que guarda correo, especialidad y
  comunidad en la tabla `waitlist`.
- Vista en escritorio y móvil. Dani ejecutó el SQL de la tabla `waitlist`
  el 24 de noviembre y el alta se probó en local: sale "Estás dentro". Quedó
  una fila de prueba, `prueba-claude@example.com`, que Dani puede borrar.
- Bajo el botón, el aviso de protección de datos: responsable Daniel
  González López, contacto opolabherramienta@gmail.com (24 de noviembre).

Falta para publicarla:

1. Vercel: el proyecto `opolabv2` existe desde el 24 de noviembre (equipo
   `opolabherramienta-7857s-projects`, plan Hobby), con
   las variables de Supabase, `NEXT_PUBLIC_SITE_MODE=teaser`,
   `NEXT_PUBLIC_SITE_URL` y la rama de
   producción en `opolab-v2` (cada subida a esa rama despliega).
   Desplegado y comprobado el 24 de noviembre en
   https://opolabv2.vercel.app: la portada enseña la página próximamente,
   `/register` redirige a la portada, `/login` responde, `/dev-preview` da
   404 y el formulario devuelve "Estás dentro". Sin comprobar allí: entrar
   con una cuenta real y la vista en móvil.
   Ese mismo día Dani pidió pasar opolab.net: el dominio está ya asignado
   a `opolabv2` (antes estaba en el proyecto `opolab`, que sigue existiendo
   sin dominio) y `NEXT_PUBLIC_SITE_URL` vale `https://opolab.net`.
   `www.opolab.net` no está configurado. En Supabase Auth, la Site URL es
   `https://opolab.net` y las Redirect URLs incluyen
   `https://opolab.net/auth/recovery`, `https://opolab.net/auth/callback`
   y `http://localhost:3000/**`. Sin probar en el dominio: entrar con una
   cuenta real y recuperar la contraseña de principio a fin.
   Ojo: desde ahora cada subida a `opolab-v2` sale a opolab.net.
2. La fecha "enero de 2027" y la frase "Empezamos por Biología y Geología,
   desde Castilla-La Mancha" están escritas en la página: revisarlas.
3. Límite de envíos (24 de noviembre): hecho. Dani ejecutó
   `supabase/proposals/20261124_lista_de_espera_limite.sql`, que crea la
   función `join_waitlist` (5 intentos por hora desde la misma conexión,
   300 por hora en total) y cierra la inserción directa en `waitlist`. La
   acción manda un resumen diario de la IP, no la IP; se guarda en
   `waitlist_attempts` y se borra al día. Comprobado contra la base de
   datos: cinco intentos entran, el sexto devuelve `rate_limited`, la
   inserción directa da permiso denegado y el alta desde opolab.net
   funciona. Sin ver: el mensaje del sexto intento en pantalla.

### Correo de bienvenida y gestión de la lista (pendiente, pedido por Dani el 24 de noviembre)

Dani quiere que quien se apunte reciba un correo cuidado (qué es OpoLab, qué
costará, que avisaremos al abrir) y tener la lista controlada. Propuesta,
sin empezar; es una sesión aparte:

- Envío con Resend (u otro similar) desde la acción del formulario, tras un
  alta nueva. Necesita de Dani: cuenta, registros DNS de opolab.net en su
  registrador para enviar como `hola@opolab.net`, y la clave como variable
  secreta en Vercel. opolab.net no tiene buzón: las respuestas irían al Gmail.
- El mismo servicio guarda los contactos como audiencia y permite el envío
  masivo del día del lanzamiento con enlace de baja, que es obligatorio. No
  hace falta un CRM aparte para esto.
- Pantalla de administración `/admin/lista-espera`: total, reparto por
  especialidad y comunidad, altas por día y exportar a CSV. La cuenta admin
  ya puede leer la tabla.
- Antes de escribir el correo hay que decidir qué se dice del precio: hoy
  no hay nada decidido sobre el plan gratis y el de pago.
- El aviso legal del formulario habla solo de avisar del lanzamiento; un
  correo de bienvenida encaja, una serie de correos comerciales no.

La página incluye el vídeo de presentación (`public/video/`), el mismo de
la portada normal.

## Dónde lo dejamos (23 de noviembre, última sesión)

Dani pidió arreglar los fallos del análisis y después hacer la limpieza. Se
cortó a mitad de los arreglos. Orden para retomar: terminar "Falta", luego
el paso 2 (limpieza), que está sin empezar. El 24 de noviembre no se tocó
nada de esto: la sesión fue la página pública, Vercel, el dominio y el
límite del formulario. El 26 de noviembre Dani empezó la semana 1 de la
hoja de ruta por estos arreglos, así que `/admin/lista-espera` queda para
Navidad, como propone la hoja de ruta.

Hecho, sin probar en la app con cuenta real:

- Una sola fecha de "hoy": `madridDateKey()` en `lib/study/sessions.ts`. La
  usan Inicio, Hoy, Calendario, Progreso y `summarizeGame` (racha y XP).
- Lectura de sesiones por páginas (`lib/supabase/fetch-all.ts`,
  `loadCalendarTasks` en `lib/study/load.ts`) en Inicio, Hoy, Calendario,
  Progreso y la acción del plan: ya no depende del tope de 1000 filas.
- Un fallo al leer el perfil ya no manda al onboarding: Hoy y Calendario
  enseñan el error; Temas, Prácticos y Progreso lanzan un error (hoy sale la
  página de error de Next; la propia es parte de la limpieza).
- Progreso cuenta solo los temas elegidos de la especialidad actual y mide
  las sesiones cumplidas sobre las que tocaban hasta hoy.
- Recalcular borra también las sesiones automáticas atrasadas.
- Arreglo 1, repaso atrasado que vuelve (26 de noviembre, sin commit):
  `app/plan/actions.ts` calcula el día del último repaso completado de cada
  tema y lo pasa como `lastReviewOnKey` en `PlanTopic`. El planificador da
  por hechos los repasos que vencían ese día o antes, y cuenta desde ese día
  las dos semanas hasta el siguiente repaso de mantenimiento. Esto último
  cubre también dos casos que no estaban apuntados: el tema con los cuatro
  repasos hechos y el tema marcado como estudiado en Temas, a los que el
  repaso de mantenimiento recién hecho les volvía a salir al recalcular.
  Prueba nueva en `tests/logic/study.test.mjs` (falla sin el arreglo); pasan
  las 50 pruebas, tipos, lint y `npm run build`. Para verlo en la app:
  completar un repaso atrasado en Hoy, recalcular y comprobar que no vuelve.

- Arreglo 2, plan con pocas horas (26 de noviembre, sin commit), en
  `lib/study/planner.ts`:
  - Cada semana tiene como tope las horas semanales (`weekRemaining`). La
    semana de hoy y la del examen, que suelen ser más cortas, reciben su
    parte proporcional. Única excepción: una semana vacía admite una sesión
    más larga que su tope, para que con media hora a la semana el plan no
    se quede sin temas.
  - Con poco tiempo van primero los temas. El práctico semanal solo entra
    si después queda sitio para un tema con sus cuatro repasos (con los
    valores por defecto, desde 4,5 h a la semana); el simulacro, si además
    cabe él (desde 4 h sin prácticos, 5,5 h con ellos). Cuando ya no quedan
    temas nuevos, entran en cuanto caben.
  - Si hay prácticos y ninguno ha cabido, el resumen lo dice
    (`practicalsLeftOut`) y la tarjeta del plan enseña un aviso
    (`components/plan/GeneratePlanCard.tsx`). El texto es de Claude: que
    Dani lo revise.
  - `reachesExam` pasa a falso si quedan temas sin colocar antes del
    examen. Sin fecha de examen, o con el examen a más de 40 semanas, solo
    "quedan para más adelante".
  - Las horas que "harían falta" cuentan siempre el práctico semanal, para
    que la cifra no suba cuando el usuario sube sus horas.
  - Simulado con 20 temas y examen en junio: antes, con 1, 2 o 3 horas el
    plan metía entre 3 y 5 horas cada semana; ahora ninguna semana pasa del
    tope. Con 12 horas y 75 temas el plan sale igual que antes. Cuatro
    pruebas nuevas; pasan las 54, tipos, lint y `npm run build`.
  - Para verlo en la app: poner 2 horas a la semana en Ajustes, recalcular
    y mirar en Calendario que ninguna semana pasa de 2 horas y que sale el
    aviso de los prácticos.
  - Visto al simular, sin tocar: con los valores por defecto (12 h, 75
    temas, examen en junio) el plan dice "no llegas, harían falta 14 horas"
    aunque coloca los 75 temas, el último cuatro días antes del examen. Es
    lo que hay que mirar en la simulación con los números de Silvia.

- Arreglo 3, rotaciones al recalcular (26 de noviembre, sin commit):
  - Prácticos: `app/plan/actions.ts` lee `last_worked_date` y
    `times_worked` y el planificador empieza por el que lleva más tiempo
    sin tocar (primero los nunca trabajados; a igualdad, el de menos
    intentos).
  - Simulacros: cada uno va al tema estudiado con menos simulacros
    (`simulation_count` más los que reparte el propio plan); a igualdad, el
    estudiado antes.
  - Prueba nueva (falla sin el arreglo); pasan las 55, tipos, lint y
    `npm run build`.
  - Límite conocido: `last_worked_date` solo se guarda al completar un
    práctico desde Hoy o Calendario. Sumar un intento a mano en Prácticos
    no la toca, así que ahí solo cuenta el número de intentos.
  - Sin comprobar contra la base de datos real: que las columnas
    `last_worked_date` y `times_worked` de `user_practicals` se leen bien
    (el esquema no está en el repositorio; el código ya las escribía). Si
    faltara alguna, crear el plan daría "No se pudieron leer tus temas y
    prácticos". Para verlo en la app: completar el práctico de esta semana,
    recalcular y comprobar que el siguiente es otro.

- Arreglo 4, sustituir el plan sin dejarlo a medias (26 de noviembre, sin
  commit): `lib/study/replace-plan.ts`, usado desde `app/plan/actions.ts`.
  - Primero se guarda el plan nuevo entero y solo después se borran, por
    id, las sesiones pendientes del anterior. El calendario nunca se queda
    vacío.
  - Si falla el guardado, se borra lo que se hubiera escrito del nuevo y el
    plan anterior queda como estaba ("Tu plan anterior sigue como estaba").
  - Si falla el borrado del anterior (se reintenta una vez), el plan nuevo
    queda entero y sobran sesiones viejas; el mensaje pide volver a crear
    el plan, que las limpia.
  - Tres pruebas nuevas con una base de datos simulada que falla a
    propósito; pasan las 58, tipos, lint y `npm run build`.
  - Sin comprobar contra Supabase: el guardado pide ahora los id de las
    filas nuevas (`insert(...).select("id")`), que necesita permiso de
    lectura sobre las filas propias; la RLS lo da, pero no se ha ejecutado.
    Para verlo en la app: recalcular con plan ya creado y comprobar que no
    quedan sesiones duplicadas ni desaparece nada.
  - No resuelto: dos pulsaciones a la vez desde dos pestañas siguen
    pudiendo duplicar el plan (el botón se desactiva mientras guarda, así
    que hace falta otra pestaña). Volver a crear el plan lo limpia. El
    arreglo de fondo es una función SQL en una transacción, que tendría que
    ejecutar Dani; apuntado para después de la beta si no molesta antes.

- Arreglo 5, el "+XP" al completar (26 de noviembre, sin commit): Hoy
  (`components/today/today-client.tsx`) y Calendario
  (`components/calendar/calendar-client.tsx`) enseñan lo que de verdad sube
  el total, con `getCompletionXp`. Antes usaban la racha de antes de
  completar, así que el día que la racha llegaba a 5 enseñaban 20 y se
  sumaban 25. Prueba nueva; pasan las 59, tipos, lint y `npm run build`.
  Visto en `/dev-preview/hoy`: al completar un tema sale "+25 XP", sin
  errores en consola. Sin ver: Calendario (no tiene vista de ejemplo) y una
  cuenta real.

- Arreglo 6, borrar una sesión completada resta su progreso (26 de
  noviembre, sin commit): `deleteSession` en
  `components/calendar/calendar-client.tsx` llama a `syncSessionProgress`
  con -1 cuando `revertsProgressOnDelete` (`lib/study/progress-sync.ts`)
  dice que toca. Borrar un repaso, un simulacro o un práctico completados
  resta uno a su contador, igual que desmarcarlos. Borrar una sesión de
  estudio completada quita "estudiado" al tema solo si no queda otra sesión
  de estudio completada de ese tema (criterio de Claude, para no perder el
  estudiado al limpiar una sesión repetida). Si el borrado va bien y falla
  el progreso, el aviso dice "La sesión se ha eliminado, pero…". Prueba
  nueva de la decisión; pasan las 60, tipos, lint y `npm run build`. Sin
  ver en pantalla: Calendario no tiene vista de ejemplo. Para verlo en la
  app: completar un repaso, borrarlo en Calendario y mirar en Temas que el
  contador de repasos baja.
  Sigue pendiente de la misma debilidad: desmarcar una sesión de estudio
  quita "estudiado" aunque el tema se marcara a mano en Temas, y Temas
  abierto en otra pestaña puede pisar el contador.

- Arreglo 7, la tarjeta del plan en Inicio (26 de noviembre, sin commit):
  `components/dashboard/dashboard-view.tsx` enseña siempre
  `GeneratePlanCard`, como Calendario. Antes solo salía sin plan, así que
  al crearlo desaparecía con su resumen y sus avisos ("no llegas", "no
  caben prácticos"). Con plan, la tarjeta es "Tu plan de estudio" con el
  botón "Recalcular plan". Visto en `/dev-preview/inicio`. Sin ver: crear
  el plan con una cuenta real y que el resumen se quede en pantalla.

Prueba de Dani en la app para dar por buenos los siete (unos 10 minutos,
con su cuenta, en local o en opolab.net cuando esté subido):

1. Inicio > "Crear mi plan" (o "Recalcular plan"): el resumen se queda en
   pantalla (7) y no hay error al leer los prácticos (3).
2. Calendario: no hay sesiones duplicadas ni ha desaparecido nada (4).
3. Hoy: completar un tema y mirar que el "+XP" coincide con lo que sube el
   total en Inicio (5).
4. Completar un repaso atrasado, recalcular y ver que no vuelve (1).
5. Completar el práctico de la semana, recalcular y ver que el siguiente
   es otro (3).
6. Calendario: borrar un repaso completado y ver en Temas que su contador
   baja (6).
7. Ajustes: poner 2 horas a la semana, recalcular y ver que ninguna semana
   pasa de 2 horas y que sale el aviso de los prácticos (2). Volver a
   dejar las horas como estaban y recalcular.

Punto 8, "Llevar todos / ninguno" en Temas (26 de noviembre, sin commit):
`components/topics/topics-client.tsx`, función `selectAll`. Dos botones en
la tarjeta de arriba: "Llevar todos" (o "Llevar todos los demás" si ya hay
alguno) y "No llevar ninguno", que pide confirmación. Solo cambia
`is_selected`; resumen, estudiado, repasos y notas no se tocan. Guarda en
bloque: actualiza por id las filas que existen e inserta las que faltan
(no usa `upsert` porque no está comprobado que `user_topics` tenga clave
única por usuario y tema). Visto en `/dev-preview/temas`, escritorio y
móvil. Sin probar: el guardado, que necesita una cuenta real. Falta del
mismo apartado: elegir tocando las bolas del bombo (no se ha hecho; hoy la
bola abre el tema).

Punto 8, fecha de examen opcional (26 de noviembre, sin commit):
`app/onboarding/actions.ts` y `components/onboarding/OnboardingForm.tsx`
(el mismo formulario sirve para el onboarding y para Ajustes). El campo
pasa a "Fecha del examen (si la sabes)", ya no es obligatorio y el
calendario del navegador no deja elegir días pasados. El servidor guarda
`null` si viene vacía y rechaza una fecha pasada o mal escrita con un
mensaje propio. Inicio, sin fecha, dice "Sin fecha de examen" y que el plan
funciona igual. Probado con la cuenta de prueba en Ajustes: guardar sin
fecha (la columna `opposition_date` admite nulos), crear el plan sin fecha
(447 sesiones hasta el horizonte de 40 semanas), rechazo de una fecha
pasada, y vuelta al 1 de junio. Sin probar: el onboarding con una cuenta
recién creada. Ojo: quien ya tenga guardada una fecha pasada no podrá
guardar otros ajustes hasta cambiarla o vaciarla; el mensaje lo explica.

Punto 8, primeros pasos en Inicio (26 de noviembre):
`components/dashboard/dashboard-view.tsx`, componente `FirstSteps`.
Mientras no hay plan, Inicio enseña "Tus primeros pasos": 1) elegir temas,
2) apuntar prácticos (opcional), 3) crear el plan. Cada paso hecho sale con
su marca y el que toca, resaltado con su botón. La tarjeta "Crear mi plan"
solo aparece cuando hay temas o prácticos, así que ya no se puede pulsar
para recibir "elige primero los temas". Con plan, la lista desaparece.
Vistas de ejemplo nuevas: `/dev-preview/inicio?paso=1`, `?paso=2` y
`?paso=3` (sin parámetro, la de siempre, que usa el vídeo). Visto en
escritorio y móvil. Sin probar: una cuenta recién creada de principio a
fin. No se ha tocado el onboarding (sigue pidiendo `main_goal` y la etapa,
que no se usan): reducirlo a 3 pasos queda pendiente.

Punto 8, "Estudiado" en Temas (26 de noviembre, sin commit):
`syncTopicStudied` y `studiedSessionChange` en `lib/study/progress-sync.ts`,
llamadas desde `components/topics/topics-client.tsx`. Al marcar un tema
como estudiado en Temas, su sesión de estudio pendiente del plan pasa a
completada y se trae a hoy; si no tiene sesión, se escribe una completada
con la descripción "Marcado como estudiado en Temas.". Con eso suma XP y
racha (que salen de las sesiones completadas) y el plan sabe qué día se
estudió, así que al recalcular entran sus repasos a 3, 7, 14 y 30 días. Al
desmarcar se deshace: la sesión del plan vuelve a pendiente y la escrita
por Temas se borra; una sesión escrita a mano por el usuario no se toca.
Temas enseña un aviso con enlace a Inicio para recalcular (no recalcula
solo). Prueba nueva de la decisión; pasan las 61, tipos, lint y build.
Probado con la cuenta de prueba: marcar el Tema 2 (con sesión en el plan)
y el 75 (sin sesión) sube el XP de 35 a 55 y a 75 y los dos salen en Hoy
como hechos; desmarcarlos lo devuelve a 35. Sin comprobar en pantalla: las
fechas de los repasos tras recalcular con un tema marcado (lo cubren las
pruebas del planificador). Límite: los repasos no entran hasta que el
usuario recalcula.

Erratas y mensajes en inglés (26 de noviembre, sin commit):

- `lib/errors.ts`, función `friendlyError`: convierte los errores de
  Supabase y de red en una frase en castellano (credenciales incorrectas,
  correo ya registrado, contraseña corta, sin conexión, sesión caducada,
  sin permiso, demasiados intentos). Lo que no reconoce sale como
  "Inténtalo de nuevo en un momento.". El texto original, en inglés y con
  nombres de tablas, ya no llega a la pantalla: se escribe en la consola.
- La usan las seis páginas privadas al cargar, las acciones de registro,
  entrada, contraseña, configuración y plan, y Calendario, Temas y
  Prácticos al guardar.
- Erratas: "contrasena", "sesion", "Intentalo", "Supabase no devolvio…" y
  "onboarding" en los mensajes. En el formulario de configuración,
  "Priorizar prácticos" y "Preparación general" se leen con tilde; el
  valor guardado en la base de datos sigue sin ella para no romper los
  perfiles que ya existen.
- Pruebas: una nueva de `friendlyError`, y la de seguridad del registro
  comprueba ahora que el texto de Supabase no sale. Pasan las 62, tipos,
  lint y build. Sin ver en pantalla (provocar un error de entrada exige
  escribir una contraseña).
- Queda del mismo apartado: los `console.error` de depuración con el
  identificador del usuario en Calendario y Temas, y la página
  `app/test-supabase`, que se quita en la limpieza.

Sesión del 26 de noviembre, segunda parte (subida ese día). Dani pidió
adelantar lo que no depende de Silvia. Pasan las 62 pruebas, tipos, lint y
`npm run build`; visto en local en desarrollo y con la versión de producción
(`npm run start`, configuración `opolab-prod` en `.claude/launch.json`).

- Seguridad: `next.config.ts` manda cabeceras en todas las páginas (CSP,
  `X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`,
  `Permissions-Policy`, HSTS) y quita `X-Powered-By`. La CSP solo admite
  recursos del propio dominio y llamadas a `*.supabase.co`; si algún día se
  añade analítica, un vídeo externo o fuentes de fuera, hay que abrirla ahí.
  Con la versión de producción en local, portada, Inicio, Temas y
  Calendario cargan sin avisos de CSP en consola. El registro exige ya 8
  caracteres en el servidor, igual que el cambio de contraseña. Fuera los
  `console.error` con el identificador del usuario y lo que enviaba.
- Limpieza: borrada `app/test-supabase`. Página 404 propia
  (`app/not-found.tsx`), página de error (`app/error.tsx`) y esqueleto de
  carga de las pantallas privadas (`app/(private)/loading.tsx`). La portada
  en modo próximamente titula "OpoLab · Abrimos en enero de 2027". Las
  especialidades con menos de 20 temas salen como "(próximamente)" y no se
  pueden elegir (`lib/onboarding/data.ts`); hoy solo se ofrece Biología y
  Geología.
- Icono: `app/icon.svg`, `app/favicon.ico` y `app/apple-icon.png`, con la
  probeta del logo en blanco sobre el violeta de la marca y el líquido en
  verde. Sustituye al de la plantilla.
- Borrado de cuenta: tarjeta en Ajustes (`DeleteAccountCard`), que pide
  escribir BORRAR, y acción `app/account/actions.ts`, que llama a la función
  `delete_my_account()`. NO FUNCIONA hasta que Dani ejecute
  `supabase/proposals/20261126_borrar_cuenta.sql`; mientras, responde "No
  se pudo borrar la cuenta. No se ha eliminado nada". Sin probar de
  principio a fin: hay que hacerlo con una cuenta de usar y tirar. La
  cuenta admin no se puede borrar desde ahí.
- "Cuéntanos qué falla": `/sugerencias` es ahora un formulario
  (`FeedbackForm`), con un enlace al pie de todas las pantallas privadas
  que recuerda desde cuál se escribe. Los mensajes se leen en
  `/admin/sugerencias`. NO GUARDA hasta que Dani ejecute
  `supabase/proposals/20261126_feedback.sql`; probado que, sin la tabla,
  avisa con un mensaje claro y no borra lo escrito. Límite: 10 mensajes por
  hora y cuenta.
- GitHub: `.github/workflows/comprobaciones.yml` pasa lint, tipos, pruebas
  (con `TZ=UTC`) y build en cada subida a `opolab-v2` o `main` y en cada
  pull request. Estrenado el 26 de noviembre: en verde.
- Textos legales a nombre de ALHAJA PRODUCCIONES SC (datos en
  `lib/legal.ts`): `/aviso-legal`, `/privacidad` y `/cookies`, enlazados en
  el pie de la portada, de las pantallas de entrada y de las privadas. El
  registro lleva casilla obligatoria de aceptación, comprobada en el
  servidor. El aviso bajo el formulario de la lista de espera y el pie del
  correo de bienvenida nombran ya a la sociedad y a
  hola@alhajaproducciones.com (antes, Daniel González López y el Gmail).
  Los ha redactado Claude, que no es abogado. Dani tiene que confirmar:
  1. Que el responsable de la lista de espera pasa a ser la sociedad y que
     las peticiones de datos van a hola@alhajaproducciones.com.
  2. Plazos que Claude ha puesto por su cuenta: lista de espera, doce
     meses como máximo; copias de seguridad, treinta días.
  3. Que Supabase, Vercel y Resend son los únicos proveedores, y en qué
     región está el proyecto de Supabase (el texto dice que algunos
     proveedores están en Estados Unidos).
  4. La edad mínima (14 años) y la frase de que no se usa analítica: si se
     añade, hay que cambiar la política de cookies.
  Dani los dio por buenos el 26 de noviembre ("los textos están bien"),
  incluido el cambio de responsable, y se publicaron ese día. Sigue
  siendo recomendable que los revise alguien que sepa antes de abrir el
  registro.
- Lista de lo que tiene que mirar Silvia, aparte de los fallos:
  `docs/REVISION-SILVIA.md`.

Corrección: `/dev-preview/calendario` existe (más arriba se dice que
Calendario no tiene vista de ejemplo). Los arreglos 5 y 6 no se han mirado
allí.

Prueba en la app, hecha por Claude el 26 de noviembre en local
(`localhost:3000`, base de datos real) con una cuenta de prueba que creó
Dani (Biología, Castilla-La Mancha, examen el 1 de junio de 2027, 12 h,
cinco días). Resultado:

- "Llevar todos los demás": pasa de 3 a 75 temas y se mantiene al recargar.
- Crear y recalcular el plan (arreglos 3, 4 y 7): sin errores; 366
  sesiones; el resumen y el aviso se quedan en Inicio. Recalcular tres
  veces deja siempre el mismo número de pendientes (sin duplicados) y la
  sesión manual atrasada de la cuenta sigue en su sitio.
- "+XP" (5): en Calendario, completar un repaso enseña "+10 XP" y el total
  sube de 20 a 30; un práctico, "+15 XP". En Hoy no había sesiones ese
  día (jueves no es día de estudio en la cuenta): visto solo en ejemplo.
- Borrar (6): al borrar el repaso completado, "Repasos hechos" baja de 5 a
  4 y el XP vuelve a 20. Al recalcular, ese repaso vuelve a planificarse.
- Rotación (3): con dos prácticos, tras completar el primero y recalcular,
  el siguiente (4 de diciembre) es el otro.
- Pocas horas (2): con 2 h a la semana salen 87 sesiones, 18 temas a 1 por
  semana, 0 prácticos y 0 simulacros, el aviso de "no llegas" (56 sin
  planificar) y el de los prácticos. Las horas se devolvieron a 12 y se
  recalculó.
- Sin reproducir: el arreglo 1 (no había repasos atrasados; solo lo cubren
  las pruebas), los simulacros de la rotación y los caminos de fallo del
  arreglo 4.
- Visto de paso: con 12 h, 75 temas y examen el 1 de junio el plan dice "no
  llegas, harían falta 14 horas" y deja 7 temas sin planificar. En "Lo
  siguiente" de Inicio, dos temas del mismo día salieron como Tema 3 y
  luego Tema 2.
- La cuenta de prueba queda con 75 temas elegidos, un práctico añadido
  ("Práctico de prueba 2"), un práctico completado y un repaso borrado.
  Dani puede borrarla en Supabase cuando no haga falta.

Falta, por este orden (del 1 al 7 están hechos, arriba; se sigue por el 8):

8. Producto: "Llevar todos los temas", marcar estudiado en Temas con XP y
   repasos, primeros pasos guiados en Inicio y fecha de examen opcional.

## Siguientes pasos, por orden

### 1. Prueba completa y arreglos

Recorrer la app con una cuenta real, en móvil y en escritorio, y arreglar lo
que salga. Puntos sin verificar con datos reales:

- Crear el plan con los 75 temas de Biología y revisar que el reparto tiene
  sentido para Silvia (ritmo, repasos, práctico semanal, simulacros). Se
  puede adelantar sin cuenta: simular el plan con el generador y revisar los
  números (temas por semana, carga de repasos, semanas que no llegan).
- Completar una sesión del plan y ver que el tema pasa a estudiado, sube el
  contador de repasos y se suma el XP.
- Recalcular el plan y comprobar que conserva los repasos y no toca sesiones
  manuales ni completadas (el arreglo de arriba).
- Pantalla Hoy con datos reales: completar, deshacer, "Dejar para mañana" y
  "Hacerla hoy", y que Inicio y Calendario reflejan el cambio.
- Cambiar de especialidad en Ajustes y volver.
- Recuperar contraseña de principio a fin (necesita el paso 3).
- Casos límite: cuenta sin temas elegidos, sin fecha de examen, con muy
  pocas horas a la semana, con el examen a menos de un mes.

### 2. Limpieza antes de abrir (rápido, no depende de nadie)

- Quitar `app/test-supabase` (página de diagnóstico).
- Sugerencias: es un relleno. Quitarla de las rutas o convertirla en un
  buzón real (ver paso 5).
- Esconder en el onboarding y en Ajustes las especialidades que solo tienen
  5 temas de relleno, o marcarlas como "próximamente".
- Páginas de error propias: `not-found`, `error` y estados de carga
  (`loading`) con la marca. Hoy saldrían las de Next por defecto.
- Metadatos para compartir: imagen Open Graph, icono de la marca (revisar
  que `favicon.ico` no es el de la plantilla), `robots` y `sitemap`.
- Cabeceras de seguridad en `next.config.ts` (CSP básica, `X-Frame-Options`,
  `Referrer-Policy`); hoy está vacío.
- `README.md` y `docs/security-foundation.md`: revisarlos y dejarlos al día
  o borrarlos.
- Copiar los SQL ya aplicados de `supabase/proposals/` a
  `supabase/migrations/` para que el esquema real quede registrado.
- Respetar `prefers-reduced-motion` en las animaciones y repasar contraste
  y foco de teclado.

### 3. Despliegue

- Definir `NEXT_PUBLIC_SITE_URL` con el dominio final (opolab.net está en
  Vercel apuntando al proyecto anterior; decidir si este lo sustituye).
- En Supabase Auth: Site URL y, en Redirect URLs,
  `https://<dominio>/auth/recovery` y `https://<dominio>/auth/callback`.
- Decidir si se activa la confirmación por email antes de abrir al público
  (ahora está desactivada). Si se activa, configurar un remitente propio.
  Si no, poner un freno a registros falsos (captcha de Supabase Auth o
  límite por IP).
- El proyecto Supabase se pausa por inactividad en el plan gratuito. Antes
  de abrir: pasar a plan de pago o programar una llamada periódica que lo
  mantenga despierto. Activar también las copias de seguridad.
- Comprobaciones automáticas en GitHub (Actions): pruebas, lint, tipos y
  build en cada subida.
- Avisos de errores en producción (Sentry o los logs de Vercel) y analítica
  sin cookies (Vercel Analytics o Plausible) para saber cuánta gente entra,
  se registra y crea plan.
- Fusionar `opolab-v2` en `main` cuando la prueba completa pase.

### 4. Lo mínimo legal y de producto para abrir

- Aviso legal, política de privacidad y cookies, enlazados desde la portada y
  el registro, con casilla de aceptación en el registro. Hacen falta los
  datos del titular (nombre o sociedad, NIF, dirección, email de contacto).
- Borrado de cuenta desde Ajustes (y exportar sus datos, si da tiempo).
- Cambiar email y contraseña desde Ajustes, si aún no se puede.
- Panel de administración: hoy son pantallas vacías. Lo imprescindible es
  cargar temarios sin SQL (pegar una lista de títulos y crear los temas) y
  ver cuántos usuarios hay. Hasta entonces, cada temario nuevo es un SQL en
  `supabase/proposals/`.
- Temarios reales del resto de especialidades. Los títulos son públicos
  (BOE, Orden de 9 de septiembre de 1993), así que se pueden preparar como
  SQL uno a uno; mirar antes si `C:\Users\danit\opolab` ya los tiene.

### 5. Beta cerrada y captación

- Probarlo primero con Silvia y 5 a 10 opositores de Biología antes de abrir
  el registro a todo el mundo.
- Botón "Cuéntanos qué falla" dentro de la app (una tabla `feedback` con
  texto y pantalla). Puede ocupar el sitio de Sugerencias.
- Lista de espera en la portada: hecha el 24 de noviembre (ver "Página
  próximamente"). Falta el aviso del día del lanzamiento.
- Email de bienvenida al registrarse y, más adelante, recordatorio semanal
  con el plan de la semana. Necesita un remitente propio (Resend o similar).

### 6. Mejoras del planificador

- Calculadora de bolas: probabilidad de que salga un tema estudiado según
  cuántos lleva y cuántas bolas saca su comunidad. Hecha en la fase D
  (Sorteo, 4 de diciembre).
- Franjas horarias por día, como el Excel de estudio de Silvia.
- Aviso cuando el plan se queda atrás (sesiones pendientes de días pasados) y
  botón para recolocarlas.
- Días bloqueados: vacaciones, trabajo o semanas en las que no puede
  estudiar, para que el plan los salte.
- Exportar el calendario (archivo `.ics` o enlace para Google Calendar).
- Instalable en el móvil (PWA: icono en la pantalla de inicio) y, después,
  recordatorio diario.
- Resumen semanal en Progreso: horas hechas frente a previstas y temas
  cerrados esa semana.
- Parte B del examen: programación didáctica y exposición oral, que hoy la
  app no contempla.

### 7. Vídeo de presentación

Primera versión hecha el 23 de noviembre (commit `e06536d`, subido a GitHub): 61,5 s, 1920×1080,
voz de ElevenLabs ("Cristina", castellano neutro), música y efectos del catálogo de
HyperFrames. Está en la portada, sección "OpoLab en un minuto"
(`public/video/opolab-presentacion.mp4` y su `.jpg` de carátula). El proyecto
editable es `video/film` (HyperFrames: `index.html` y `compositions/s1` a
`s8`); el máster sale en `video/film/renders/`, que no se sube a git.

Usa las capturas de `/dev-preview/*` y los datos de ejemplo: se ve "Hola,
Marta" y "Andalucía". Rehacer capturas y render cuando cambien las pantallas
o se quiera Castilla-La Mancha. Falta la versión vertical para Instagram.

### 8. Premium e IA

- Criterio de Dani (24 de noviembre): todo lo que hay hoy (temario,
  prácticos, calendario, plan, Hoy, progreso) es la parte gratuita y sirve
  para captar. La parte de pago llega después y su pieza principal es el
  Coach: exponer el tema ante una IA que hace de tribunal. Propuesta de
  Claude, sin decidir: de pago lo que corrige y cuesta dinero por uso
  (Coach de exposición, corrección del tema escrito, preguntas de repaso
  generadas del tema, defensa de la programación); gratis lo que organiza.
  Precio sin decidir.
- Stripe: plan gratis y plan de pago, cuando exista la primera pieza de pago.
- OpoLab Coach: grabarse exponiendo, transcripción y corrección con IA contra
  el tema del opositor. Presentarlo como compañero de ensayo, no como nota
  del tribunal. Probarlo antes con tres o cuatro exposiciones reales de Silvia.

## Debilidades detectadas (análisis del 23 de noviembre)

Revisión de todo el código. "Confirmado" es que se ve leyendo el código o
simulando el planificador; "por comprobar" depende de la configuración de
Supabase, cuyo esquema base no está en el repositorio. Nada de esto se ha
reproducido todavía en la app con una cuenta real.

Ya arreglados en código (ver "Dónde lo dejamos"): el tope de 1000 filas, las
tres definiciones de "hoy", Progreso y el fallo de red que mandaba al
onboarding. El resto sigue pendiente.

### Fallos que conviene arreglar antes de abrir

- **Tope de 1000 filas** (por comprobar): Hoy, Calendario, Inicio, Progreso
  y la acción del plan leen todas las sesiones del usuario sin límite. Un
  plan de 75 temas son unas 400 sesiones; con historial y recálculos se
  pasa de 1000 y Supabase corta por defecto ahí: desaparecerían sesiones
  futuras y el plan se calcularía con datos incompletos. Arreglo: leer por
  ventana de fechas y sacar XP y racha con una consulta aparte.
- **Repaso atrasado que vuelve** (arreglado el 26 de noviembre, ver "Dónde
  lo dejamos"; confirmado, simulado): el plan solo sabía
  cuántos repasos se han hecho, no cuáles. Tras completar un repaso
  atrasado, recalcular lo pone otra vez hoy. Arreglo: pasar al planificador
  la fecha del último repaso completado.
- **Tres definiciones de "hoy"** (confirmado): unas pantallas usan la hora
  de Madrid, otras el reloj del servidor y otras el del navegador. Entre
  las 00:00 y las 02:00, Inicio vive en el día anterior y la racha y el XP
  no cuadran con Hoy y Calendario. Arreglo: una sola función de fecha en
  hora de Madrid para todo, incluida `summarizeGame`.
- **El plan se sustituye en dos pasos** (arreglado el 26 de noviembre salvo
  las dos pestañas a la vez, ver "Dónde lo dejamos"; confirmado): borra y luego inserta.
  Si falla a medias deja el calendario vacío; dos pulsaciones a la vez (dos
  pestañas) duplican el plan. Arreglo: una función SQL que haga las dos
  cosas en una transacción.
- **Con pocas horas el plan se pasa** (arreglado el 26 de noviembre, ver
  "Dónde lo dejamos"; confirmado, simulado): con 1 hora a
  la semana planifica 3 la primera semana y dice que se llega al examen.
  Los prácticos se colocan sin mirar si caben en el día.
- **Recalcular reinicia las rotaciones** (arreglado el 26 de noviembre, ver
  "Dónde lo dejamos"; confirmado): quien recalcula cada
  semana recibe siempre el mismo primer práctico y el simulacro del mismo
  tema. Usar `last_worked_date`, `last_review_date` y `simulation_count`,
  que se guardan y nadie lee.
- **Deshacer y borrar desincronizan el progreso** (confirmado): desmarcar
  una sesión de estudio quita "estudiado" aunque el tema se marcara a mano;
  borrar una sesión completada no resta el repaso (esto último, arreglado
  el 26 de noviembre); con Temas abierto en
  otra pestaña, el siguiente toque pisa el contador de repasos.
- **Progreso mezcla especialidades** (confirmado) y mide las sesiones
  cumplidas sobre el total, incluidas las 400 futuras, así que crear un
  plan hunde el porcentaje. Medir sobre las vencidas hasta hoy.
- **Un fallo de red al leer el perfil manda al onboarding** (confirmado) en
  Calendario, Temas, Prácticos y Progreso. Un único
  `requireOnboardedProfile()` para las siete páginas.
- **Crear el plan desde Inicio no enseña el resultado** (arreglado el 26 de
  noviembre; confirmado
  leyendo): la tarjeta desaparece al crearse el plan y con ella el aviso de
  "no llegas con tus horas".
- Menores: el "+XP" que se enseña al completar no incluye el extra de racha
  el día que se alcanza (arreglado el 26 de noviembre); "Próxima sesión" del calendario cuenta completadas
  y canceladas; cada salida de un campo de texto guarda aunque no cambie
  nada y admite título vacío.

### Seguridad

Revisado sin problemas: redirecciones de las rutas de autenticación,
`/admin`, `/dev-preview` en producción y las políticas RLS.

- Todo lo que escribe el usuario va directo del navegador: puede fijar
  `completed_at`, contadores y textos de cualquier longitud. Hoy solo
  afecta a su propia cuenta (XP falsificable, abuso de almacenamiento);
  pesará con rankings o premium. Añadir límites de longitud en la base de
  datos y mover "completar" a una función del servidor.
- (Arreglado el 26 de noviembre con `lib/errors.ts`.) Se enseñaban al
  usuario los mensajes de error de Supabase tal cual (en inglés y con
  nombres de columnas). Traducirlos y registrar el detalle.
- Cambiar la contraseña desde Ajustes no pide la actual ni cierra las otras
  sesiones.
- El registro acepta 6 caracteres (solo comprobado en el navegador) y el
  cambio de contraseña exige 8. Una sola regla, validada en el servidor.
- Si falta `NEXT_PUBLIC_SITE_URL`, el enlace de recuperación se construye
  con la cabecera de la petición. En producción debe fallar.
- Quedan `console.error` de depuración con el identificador del usuario.

### Rendimiento

- Cada cambio de pantalla descarga todas las sesiones y hace tres viajes a
  Supabase en serie antes de pintar (proxy, usuario, perfil).
- Por comprobar: que `user_topics` tenga clave única por usuario y tema.
  Si no, un doble clic crea el tema dos veces y el plan lo repite.
  Comprobar también los índices de `calendar_tasks(user_id, task_date)`.
- `calendar-client.tsx` es un solo componente de más de 1100 líneas que
  recalcula todo en cada tecla.

### Producto y experiencia

- **Elegir temas es de uno en uno**: 75 temas son unos 150 toques el primer
  día. Hace falta "Llevar todos / ninguno" y selección tocando las bolas.
- **Temas y Calendario apuntan el progreso por separado** (arreglado el
  26 de noviembre para "Estudiado"): marcar un tema
  como estudiado en Temas no da XP ni racha ni genera repasos, y su sesión
  sigue pendiente hasta recalcular.
- **No hay primeros pasos guiados**: tras el onboarding, "Crear mi plan"
  falla con "elige primero los temas". El onboarding pide 9 campos de
  golpe, dos de ellos sin uso (`main_goal`, etapa educativa). Dejarlo en 3
  pasos y poner en Inicio una lista: temas, prácticos, plan.
- **La fecha de examen es obligatoria** (arreglado el 26 de noviembre) y admite fechas pasadas. Muchos
  opositores no la saben hasta la convocatoria; el planificador ya funciona
  sin fecha, el formulario no.
- **El plan se queda viejo sin avisar** al cambiar de especialidad, días,
  horas, fecha o temas. Las sesiones de la especialidad anterior siguen en
  Hoy y Calendario. Aviso "Tu plan está desactualizado" con botón.
- **El aviso de "no llegas" solo sale al generar.** Con los valores por
  defecto (12 h/semana, 75 temas, examen en junio) el último tema nuevo cae
  cuatro días antes del examen, sin repasos. Guardar el resumen del plan y
  enseñarlo como semáforo en Inicio y Progreso.
- No se puede borrar un práctico ni restarle un intento.
- En Calendario, repasos y simulacros salen como "Tema", sin duración y
  con el mismo color. Hoy ya los distingue.
- (Arreglado el 26 de noviembre.) Erratas y jerga: "contrasena", "sesion", "Intentalo", "Priorizar
  practicos", "Supabase no devolvio…", "onboarding" en mensajes de error.
- La racha cuenta días estudiados con hasta 6 de pausa, no días seguidos, y
  el texto no lo explica.
- El logo del menú lleva a la portada pública en vez de a Inicio.
- Accesibilidad: el bombo de Inicio son 75 números sin estado para un
  lector de pantalla; los puntos del calendario distinguen solo por color.

### Código

- El tipo de sesión (repaso, simulacro) sale del título, que el usuario
  puede editar: renombrar cambia el XP y lo que se deshace. Añadir una
  columna `session_kind`.
- No hay tipos generados de Supabase: renombrar una columna no rompe
  `typecheck`. Usar `supabase gen types`.
- El esquema base de las 11 tablas no está en el repositorio: no se puede
  recrear la base de datos ni montar una de pruebas. Volcarlo como
  migración inicial.
- Sin pruebas: cómo la acción del plan deduce fechas de estudio y repasos,
  `syncSessionProgress` y las zonas horarias (las pruebas usan la hora de
  la máquina). Ejecutarlas también con `TZ=UTC`.
- Duplicación: utilidades de fecha en seis archivos, el bloque de usuario y
  perfil en siete páginas y la fila de sesión con confeti en Calendario y
  Hoy.
- Sin uso: tablas `study_logs` y `suggestions`.

## Decisiones que tiene que tomar Dani

- Dominio: si esta versión sustituye a la que hay en opolab.net.
- Confirmación por email al registrarse, sí o no.
- Datos del titular para los textos legales.
- Qué especialidades se enseñan el día de la apertura.
- Supabase: plan de pago o mantenerlo despierto con una llamada periódica.
- Precio del plan de pago y qué piezas lleva además del Coach (el criterio
  general ya está: ver "Premium e IA").

## Cosas que conviene saber

- Next 16: leer `node_modules/next/dist/docs/` antes de escribir código.
- La base de datos solo distingue tres tipos de sesión (`study_topic`,
  `practical`, `rest`). Repasos y simulacros se reconocen por el título
  ("Repaso: …", "Simulacro: …"); ver `lib/study/sessions.ts`.
- Recalcular el plan guarda primero el nuevo y después borra, por id, las
  sesiones con `is_auto_generated = true` y pendientes, también las atrasadas (cambiado el 23 de noviembre: antes se
  quedaban para siempre en "Se te ha quedado atrás"). No toca las manuales,
  las completadas ni las canceladas.
- Columnas nuevas sin romper nada: lo que lee o escribe una columna que
  puede no existir todavía (franjas, ritmos de repaso, hora de la sesión)
  pasa por `isMissingColumn` (`lib/supabase/missing-column.ts`) y sigue sin
  ella. Así el código se puede subir antes de que Dani ejecute el SQL.
- No hay clave de administrador de Supabase en el proyecto. Con la seguridad
  aplicada, los cambios de esquema o de catálogo se entregan como SQL en
  `supabase/proposals/` para que los ejecute Dani.
- Si la API de Supabase devuelve 521, el proyecto está pausado y hay que
  reactivarlo desde su panel.
- Hay un servidor de desarrollo que Dani suele tener abierto en el puerto
  3000; no arrancar otro encima.
- Marca y diseños: `E:\OPOLAB`. Proyecto anterior con más lógica reutilizable:
  `C:\Users\danit\opolab`.
