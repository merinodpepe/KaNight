# KaNight · Investigación y outline (fase 1)

Juego de cartas web para conocer a alguien en una cita o quedada. Web estática en GitHub Pages, en castellano de España, de la marca Pepe Flock.

> Estado: **fase 1 cerrada**. No se construye nada hasta que digas «adelante».

---

## 0. Nombre: tres propuestas

El repositorio ya se llama `KaNight`. Para la marca propongo:

| Nombre | Por qué | Símbolo para la casilla libre del logo |
|---|---|---|
| **Pepe Flock: Aprieto** | Es exactamente lo que hace cada carta: ponerte en un aprieto y obligarte a salir hablando. Corto y muy de aquí. | Una pinza (o un sargento de carpintero) cerrándose |
| **Pepe Flock: ¿En serio?** | Es la frase que queremos que diga la otra persona después de tu respuesta. Funciona como grito de guerra del juego. | Unas cejas levantadas o un signo de interrogación abierto «¿» |
| **Pepe Flock: Tesitura** | Más elegante, encaja con la parte de dilemas. Suena a carta seria pero admite el tono gamberro. | Una balanza con los dos platos desnivelados |

Mi favorito es **Aprieto**: se entiende a la primera, se puede usar como verbo en la interfaz («Otro aprieto», «Pasa del aprieto») y no compite con ninguna marca conocida que haya visto en la investigación. `KaNight` puede quedarse como nombre del repo y de la URL.

El logo se genera con `Marca/pepe_flock_proyectos/logo_pmd.py` (`--wool`, `--head`, `--icon-svg`), así que solo hay que dibujar el símbolo de 36×36 y elegir los dos colores de la paleta.

---

## 1. Skills de diseño y frontend instaladas

Revisado en `~/.claude/skills`, `~/.agents/skills` y los plugins sincronizados.

### Las que voy a usar

| Skill | Dónde la uso |
|---|---|
| **impeccable** | Dirección de diseño, auditoría y pulido final; su referencia `colorize` para la paleta (ver nota de color-curator). |
| **taste-skill** (design-taste-frontend) | Criterio estético general para que no parezca plantilla: jerarquía, espaciado, tipografía. |
| **antialgorithm** | Para no caer en la opción media en nombre, tipografía, paleta y composición de las cartas. |
| **emil-design-eng** | Detalles de interacción: estados de pulsación, el arrastre del swipe, la física del giro. |
| **animate** | Microanimaciones (giro de carta, barajado, contador). Lo aplico en CSS/JS puro, no en React. |
| **ui-ux-pro-max** (plugin: `ui-ux-pro-max`, `design-system`, `ui-styling`, `brand`) | Tokens de diseño (colores, tipografía, espaciado), pares tipográficos y coherencia con la marca Pepe Flock. |
| **web-design-guidelines** | Revisión de la interfaz contra buenas prácticas antes de publicar. |
| **accessibility-a11y** | Contraste en modo claro y oscuro, foco, lectores de pantalla y `prefers-reduced-motion`. |
| **webapp-testing** | Capturas en móvil y escritorio con Playwright antes de publicar. |
| **remove-ai-marks / humanizer / clean-user-facing-text** | Repaso de los textos de las cartas y de la web para que suenen a persona y no a IA. |

### Instaladas pero no encajan (web en HTML, CSS y JS puros)

`frontend-ui`, `shadcn`, `vercel-react-best-practices`, `vercel-react-view-transitions` y `react-hook-form-zod` son de React/Next/Tailwind. `motionsites-web-builder` está pensada para landings cinematográficas con vídeo. Si las metiera, la web pesaría más y sería más difícil de mantener. Puedo usarlas solo como lectura de criterio si quieres cumplir el «todas» al pie de la letra.

### color-curator de buildwithclaude: **no está instalada**

No aparece en el disco ni en el catálogo de plugins de claude.ai. No me la invento. Opciones en las preguntas del final.

### Obscura

Está instalado (`~/.local/bin/obscura`). Resultado: **funcionó en webs normales** (conversationstarters.com, Wikipedia, Moral Machine, licencias CC) y **falló con Reddit** (redirige al login o devuelve HTML en vez de JSON). El modo `--stealth` quedó bloqueado por los permisos, así que para Reddit se usó la búsqueda web normal (solo fragmentos, no hilos completos).

---

## 2. Fuentes y licencias

La investigación la hicieron cuatro subagentes Haiku en paralelo, uno por bloque de fuentes. Yo he sintetizado lo que trajeron y he escrito todas las cartas desde cero. **Ninguna carta está copiada ni traducida.**

| Fuente | Qué se ha sacado | Licencia o derechos | Cómo se usa |
|---|---|---|---|
| Reddit: r/AskReddit (hilos de «hardest would you rather», «deep conversation», «first date questions»), r/hypotheticalsituation | Patrones de qué genera debate y qué muere | Contenido de usuarios, derechos de cada autor | Solo patrones |
| conversationstarters.com | Estructura de categorías | © 2009-2026, sin licencia de reutilización | Solo patrones |
| Webs en español (Psicología y Mente, marriage.com/es, Trendencias) | Tono y temas que funcionan en España | Copyright completo (asumido) | Solo patrones |
| Aron et al. (1997), *Personality and Social Psychology Bulletin* 23(4), 363-377 | Escalada en 3 bloques y autorrevelación recíproca | Artículo con copyright; ensayo del NYT (Catron, 2015) también | Solo la idea de escalada, en el nivel «Sobre ti» |
| Trolley problem (Foot, Thomson), máquina de experiencias (Nozick), velo de ignorancia (Rawls), barco de Teseo | Estructuras de dilema | Ideas filosóficas de dominio público; Wikipedia CC BY-SA si se cita texto | Plantillas de dilema, sin muerte |
| MIT Moral Machine | Formato de dos opciones con consecuencias visibles | Proyecto de investigación del MIT Media Lab; términos no verificados | Solo la estructura, nada de escenarios |
| Cards Against Humanity | Formato de rondas | Cartas base CC BY-NC-SA 2.0 (atribución, no comercial, misma licencia) | **No se usa ningún texto.** Si se usara, contagiaría la licencia |
| We're Not Really Strangers | Niveles crecientes y comodines | Derechos reservados y marca | Solo mecánica (las mecánicas no tienen copyright). Nombres de niveles propios |
| The And | Ritual para pasar una pregunta | Derechos reservados | Inspira la regla de «pasar con coste» |
| GitHub: `hygge-question-dataset` | Esquema JSONL | Contenido CC BY 4.0 | No se usa. Inglés y sin revisar a fondo |
| GitHub: `ParabolInc/icebreakers` (MIT), `ajanata/PretendYoureXyzzy` (BSD-2), `tom-james-watson/wikitrivia` (MIT) | Esquemas y mecánicas | Permisivas | Referencia de código, no de contenido |
| GitHub: `amal-a94/questions-deck`, `joelparkerhenderson/icebreaker-questions`, `amruthpillai/WouldYouRather` y repos en español | PWA offline con swipe y barajado | **Sin licencia** (todos los derechos reservados) | Solo mirar, nada de copiar |
| `allenai/scruples`, `hendrycks/ethics` | Dilemas morales sacados de Reddit | Licencia de datos sin verificar | Descartados |

**Conclusión legal:** todo el contenido de KaNight será original y lo publicaré bajo **CC BY-NC-SA 4.0** (cartas) y **MIT** (código), salvo que prefieras otra cosa. No hay ningún dataset en español con licencia que merezca la pena.

---

## 3. Qué hace que una carta funcione

### Tensión (Dilema, Confiesa, Sobre ti)
1. **Las dos opciones cuestan algo personal.** Si una es claramente mejor, la conversación muere en una frase.
2. **Cercano contra lejano.** Tu amigo contra un desconocido, hoy contra dentro de un año.
3. **Hacer o dejar pasar.** Decir algo en la reunión o callarte. Actuar tiene un coste social que la omisión no tiene.
4. **Una cifra concreta.** «10.000 € por no hablarle un año» obliga a calcular; «mucho dinero» no.
5. **Nadie se va a enterar.** Quitar el castigo externo deja a la vista lo que de verdad valoras.
6. **La otra persona está implicada.** «¿Qué pensaste de mí al llegar?» sube la tensión al instante. Usarlo poco y en nivel fuerte.

### Risa (¿Qué prefieres?, Situación loca, Mini reto)
1. **Restricción absurda con consecuencia real.** Un narrador de documental en tu vida, pero tienes que ir a trabajar.
2. **Referencias de aquí.** Mercadona, el IKEA, la tortilla con o sin cebolla, La 2, la comunidad de vecinos.
3. **Elegir entre dos ridículos parecidos.** Cuanto más iguales, más drama.
4. **Asco no.** En grupo funciona; en una cita, no.

### Silencio bueno (Sobre ti, Dilema fuerte)
1. **Escena concreta en vez de abstracción.** «¿Cuándo te reíste hasta llorar?» y no «¿qué te hace feliz?».
2. **Pedir una historia**, no una lista.
3. **Reciprocidad.** Contestan los dos. Nadie queda expuesto solo (es la clave del estudio de Aron).
4. **Escalar despacio.** No se sube de nivel si el anterior no ha salido con ganas.

### Qué evita el juego (reglas de escritura)
- Preguntas de sí o no, de «favorito» o de respuesta de una palabra.
- Interrogatorio: preguntas en ráfaga sin que el otro cuente nada.
- Nada sexual, de alcohol, muerte, enfermedad, abusos, política o religión. Tampoco ex, sueldo ni «¿quieres hijos?».
- Humor que humilla a terceros.
- Toda carta termina obligando a **elegir y explicar por qué**.

---

## 4. Categorías y reparto (objetivo: 305 cartas)

| Categoría | Qué hace | Cartas | Suave / Medio / Fuerte |
|---|---|---|---|
| **Dilema** | Ninguna opción es buena; hay que defenderse | 60 | 20 / 22 / 18 |
| **¿Qué prefieres?** | Dos opciones absurdas y elegir es un drama | 60 | 24 / 22 / 14 |
| **Situación loca** | Escenario disparatado con una decisión concreta | 50 | 22 / 18 / 10 |
| **Confiesa** | Admitir algo pequeño pero real | 45 | 15 / 15 / 15 |
| **Sobre ti** | Autorrevelación escalonada inspirada en Aron | 50 | 15 / 18 / 17 |
| **Mini reto** | Acción breve; rompe la intensidad | 40 | 16 / 14 / 10 |
| **Total** | | **305** | **112 / 109 / 84** |

Esquema JSON propuesto para cada carta:

```json
{
  "id": "dil-001",
  "categoria": "dilema",
  "nivel": 1,
  "texto": "Tu mejor amigo estrena un corte de pelo horrible y mañana es su boda...",
  "opciones": ["Verdad", "Mentira piadosa"],
  "remate": "¿Por qué?"
}
```

`nivel`: 1 suave, 2 medio, 3 fuerte. `opciones` solo en Dilema y ¿Qué prefieres? (sirve para poner dos botones en la carta). `remate` cambia según la categoría.

---

## 5. Cartas de ejemplo (15 por categoría, para validar)

Todas son originales. Nivel entre corchetes: **S** suave, **M** medio, **F** fuerte. Cada carta termina obligando a elegir y a justificarlo; el reverso de la web añadirá siempre la coletilla «¿Por qué?».

### Dilema
Ninguna opción es buena. Quien escucha tiene derecho a decir «¿en serio?» y rebatir.

1. **[S]** Tu mejor amigo estrena un corte de pelo horrible y mañana es su boda. Te pregunta qué tal. ¿Verdad o mentira piadosa?
2. **[S]** Encuentras una cartera con 300 € y el DNI de alguien que vive a dos horas. No hay teléfono. ¿Haces el viaje, la dejas en comisaría o te quedas con algo «por las molestias»?
3. **[S]** Un compañero presenta tu idea como suya delante del jefe. ¿Lo dices en la reunión, lo hablas después a solas o lo dejas pasar?
4. **[S]** Te ofrecen el trabajo de tus sueños, pero tu jefa directa sería la persona que peor te cae del mundo. ¿Lo coges?
5. **[M]** Durante 10 segundos puedes oír lo que la persona de enfrente piensa de ti. A cambio, ella oye lo que piensas tú. ¿Aceptas?
6. **[M]** Tu amigo va a pedir matrimonio el sábado y tú sabes, por casualidad, que le van a decir que no. ¿Le avisas?
7. **[M]** Descubres que alguien copió en el examen que le dio la beca que tú no conseguiste. ¿Lo cuentas?
8. **[M]** Te ofrecen 10.000 € por dejar de hablar un año con tu mejor amigo sin explicarle el motivo. ¿Firmas?
9. **[M]** Puedes borrar tu recuerdo más vergonzoso, pero con él se va el mejor recuerdo de ese mismo año. ¿Lo borras?
10. **[M]** Ganas un viaje para dos. Solo puedes llevar a tu mejor amigo o a tu pareja, y el otro se va a enterar. ¿A quién llevas?
11. **[F]** Encuentras abierto el diario de alguien a quien quieres, por una página que lleva tu nombre. Nadie lo sabrá nunca. ¿Lees?
12. **[F]** Puedes volver a tener 15 años sabiendo todo lo que sabes hoy, pero no volverás a cruzarte con nadie que hayas conocido después. ¿Vuelves?
13. **[F]** Puedes saber con certeza si cumplirás tu mayor sueño, pero no cuándo ni cómo. ¿Quieres saberlo?
14. **[F]** Tu hermana te cuenta un secreto que no es grave pero haría daño a tus padres. Ellos te preguntan directamente. ¿Mientes a tus padres o traicionas a tu hermana?
15. **[F]** Puedes mandar un mensaje de cinco palabras a tu yo de hace cinco años. Puede cambiarlo todo, incluido que hoy estés aquí. ¿Lo mandas y qué pone?

### ¿Qué prefieres?
Absurdos, pero que elegir sea un drama.

1. **[S]** ¿Que suene tu canción épica cada vez que entras en un sitio, o un aplauso enlatado cada vez que sales?
2. **[S]** ¿Hablar solo en rima durante un mes o solo con preguntas?
3. **[S]** ¿Que todas tus fotos salgan con los ojos cerrados o que todos tus audios suenen con eco de catedral?
4. **[S]** ¿Comer el mismo plato el resto de tu vida (lo eliges tú) o no repetir nunca un plato?
5. **[S]** ¿Ser diez centímetros más alto o tener voz de locutor de radio de madrugada?
6. **[S]** ¿Un piso enorme en una ciudad que odias o un zulo en la ciudad que te encanta?
7. **[M]** ¿Que tu madre lea un año entero de tus whatsapps o que tu jefe vea un mes de tu historial de búsqueda?
8. **[M]** ¿Un botón de pausa para tu vida o un botón de rebobinar diez segundos?
9. **[M]** ¿Un amigo que siempre te dice la verdad o diez que siempre te dan la razón?
10. **[M]** ¿Saber siempre cuándo te mienten o que nunca te pillen mintiendo a ti?
11. **[M]** ¿Quedarte sin móvil un mes o sin series ni pelis un año?
12. **[M]** ¿Ganar todas las discusiones aunque no tengas razón o tener siempre razón pero no convencer nunca a nadie?
13. **[F]** ¿Ser recordado para siempre por tu momento más ridículo o que nadie te recuerde?
14. **[F]** ¿Volver a vivir tu peor día una vez más o borrar de tu memoria tu mejor día?
15. **[F]** ¿Saber exactamente qué opina de ti cada persona que conoces o que nadie sepa nunca lo que piensas tú?

### Situación loca
Escenario absurdo + decisión concreta.

1. **[S]** Te nombran presidente de tu comunidad de vecinos con presupuesto ilimitado durante 24 horas. ¿Primera medida?
2. **[S]** Una paloma te ha elegido como su humano y te sigue a todas partes, incluida esta cita. ¿Cómo lo explicas?
3. **[S]** Tienes que sobrevivir 48 horas encerrado en un IKEA. Plan, aliados y sección donde duermes.
4. **[S]** Un narrador con voz de documental de La 2 describe en alto todo lo que haces durante una semana. ¿Qué momento de tu día sería el más incómodo?
5. **[S]** Despiertas en 1995 con tu móvil actual al 12 % de batería. ¿En qué gastas ese 12 %?
6. **[S]** Tu nevera empieza a hablar, pero solo opina sobre tus decisiones vitales. ¿Qué te dice hoy?
7. **[S]** Eres el personaje secundario de un videojuego y repites la misma frase a todo el que pasa. ¿Cuál?
8. **[M]** Te clonan, pero el clon tiene todas tus manías multiplicadas por dos. ¿Cuál os haría discutir primero?
9. **[M]** Te toca elegir la música de todos los ascensores de España durante un año. ¿Qué pones y a quién quieres fastidiar?
10. **[M]** Un famoso de tu elección se muda a tu piso compartido. ¿Quién y cuál es la primera bronca?
11. **[M]** Puedes hablar con un solo tipo de animal, pero solo te cuenta cotilleos. ¿Cuál eliges?
12. **[M]** Eres jurado del concurso de tortillas del barrio y la peor es, sin duda, la de tu abuela. ¿Qué haces?
13. **[M]** Cada mentira que dices te hace crecer un pelo en la nariz durante 24 horas. ¿Cuántos llevarías hoy?
14. **[F]** Tienes que llevar un año una camiseta con una frase escrita por la persona de enfrente. Primero adivina qué pondría; luego que lo diga.
15. **[F]** Montáis juntos un negocio absurdo. Tenéis 60 segundos para presentarlo a inversores. ¿Quién hace de CEO y por qué?

### Confiesa
Admitir algo pequeño pero real. Nunca secretos graves.

1. **[S]** Confiesa la excusa más elaborada que te has inventado para no ir a un plan.
2. **[S]** Confiesa una manía que no sabe casi nadie.
3. **[S]** Confiesa algo que hiciste de pequeño y que tus padres nunca descubrieron.
4. **[S]** Confiesa el peor regalo que has hecho sabiendo que era malo.
5. **[S]** ¿Qué has buscado en internet esta semana que te daría vergüenza explicar?
6. **[M]** ¿Qué finges que te gusta para encajar?
7. **[M]** ¿Qué opinión defiendes en público que en el fondo no tienes tan clara?
8. **[M]** Confiesa la última vez que lloraste viendo algo que no debería haberte hecho llorar.
9. **[M]** ¿En qué has exagerado un poco en una primera cita? Hoy también cuenta.
10. **[M]** ¿Qué es lo más pequeño que te ha hecho perder el interés por alguien?
11. **[F]** ¿Cuál fue tu primera impresión de la persona que tienes delante? Sin filtro.
12. **[F]** ¿A quién le debes una disculpa que todavía no has pedido?
13. **[F]** ¿Qué te da envidia de alguien cercano aunque nunca lo digas?
14. **[F]** ¿Qué te arrepientes de no haberle dicho a alguien?
15. **[F]** ¿Cuándo fue la última vez que te diste la razón sabiendo que no la tenías?

### Sobre ti
Inspiradas en la escalada de Aron (de lo ligero a lo íntimo), pero siempre con elección.

1. **[S]** Describe tu día perfecto con una regla: no puede costar dinero.
2. **[S]** ¿Qué te hace perder la noción del tiempo?
3. **[S]** ¿Qué te enfada mucho más de lo razonable?
4. **[S]** Si tu vida fuera un libro, ¿cómo se llama el capítulo actual y cómo quieres que se llame el siguiente?
5. **[S]** ¿Qué cumplido te dijeron una vez y todavía recuerdas?
6. **[M]** Elige: ser admirado o ser querido. ¿Por qué?
7. **[M]** Si mañana despertaras con una cualidad nueva, ¿cuál sería y qué dice eso de lo que echas en falta?
8. **[M]** ¿Qué creías firmemente hace cinco años y ya no?
9. **[M]** ¿Qué haces cuando nadie te ve que dice mucho de ti?
10. **[M]** ¿En qué eres más duro contigo que con los demás?
11. **[M]** Di tres cosas que crees que tenéis en común. La otra persona dice cuántas aciertas.
12. **[F]** ¿Qué te gustaría que tu familia entendiera por fin de ti?
13. **[F]** ¿Qué te dijeron que no podías hacer y todavía te mueres por demostrar?
14. **[F]** ¿Qué es lo que más te gusta de tu vida ahora mismo y a qué renunciarías para mejorarla?
15. **[F]** ¿Qué te da miedo que la gente descubra de ti, aunque no sea nada grave?

### Mini reto
Acción breve, sin alcohol ni contacto físico obligatorio. Si alguien se niega, roba una carta de **Confiesa**.

1. **[S]** Describe tu trabajo o tus estudios como el tráiler de una película.
2. **[S]** Habla 30 segundos de tu fin de semana sin decir «eh», «o sea» ni «bueno».
3. **[S]** Adivina el plato favorito de la otra persona en tres intentos. Si fallas, elige ella el siguiente reto.
4. **[S]** Tararea una canción. La otra persona tiene tres intentos.
5. **[S]** Vende el objeto más cercano como si fueras teletienda. 30 segundos.
6. **[S]** Haz la reseña de Google Maps de esta cita hasta ahora, con estrellas incluidas.
7. **[M]** Imita a la otra persona pidiendo en un bar. Ella puntúa del 1 al 10.
8. **[M]** Inventa un apodo para la otra persona y defiéndelo como si fuera un juicio.
9. **[M]** Cuenta una anécdota de un minuto con una parte inventada. La otra persona la tiene que pillar.
10. **[M]** Dibuja a la otra persona en 20 segundos con la mano mala.
11. **[M]** Escribid a la vez lo que creéis que el otro responderá a «¿playa o montaña?». Comparad.
12. **[F]** Miraos fijamente 30 segundos sin reír. Quien se ría primero responde una carta de **Confiesa**.
13. **[F]** Enseña la tercera foto de tu galería y cuenta su historia, o explica por qué no puedes.
14. **[F]** Di cinco cosas que te gustan de ti en 15 segundos, sin dudar.
15. **[F]** Cambiad los papeles: durante un minuto cada uno habla como si fuera el otro.

---

## 6. Funciones de la web

Lo que pediste:
- **Carta aleatoria** con giro 3D al revelarla y swipe para pasar (arrastre con inercia; con teclado, flechas).
- **Filtros** por categoría y por nivel de tensión (chips que se combinan).
- **Modo cita:** baraja mezclada, turnos alternos con el nombre de cada uno, contador de cartas y de tiempo.
- **Saltar carta.**
- **Modo imprimir:** página A4 con 8 cartas por hoja, líneas de corte y reverso con el logo. Se exporta a PDF desde el diálogo de impresión.
- **Sin conexión (PWA):** manifest y service worker que guardan las cartas y la web.
- **Modo oscuro** automático y con interruptor.

Lo que propongo añadir (sacado de la investigación):
- **Pasar con coste:** pasar es gratis una vez por partida; las siguientes, la otra persona elige tu próxima categoría. Así saltar no rompe el juego.
- **Escalera de nivel en el modo cita:** empieza en suave y propone subir cada 8 cartas. Los dos tienen que aceptar.
- **Botones de elección** en Dilema y ¿Qué prefieres?: cada uno marca su opción en secreto y se revelan a la vez. Ahí sale el «¿en serio?».
- **Carta de cierre:** al terminar, una última pregunta que contestan los dos sobre lo que han descubierto del otro.
- **Sin repetir:** recuerda en el móvil las cartas ya vistas.
- **Compartir una carta** con un enlace directo.
- **Cero rastreo:** sin analítica ni cookies.

---

## 7. Direcciones visuales

La paleta final sale de la fase 2. Estas son las tres ideas de partida.

### A. Naipe de barra
Baraja española reinventada. Cartas en papel crema con grano, tinta casi negra y un «palo» propio para cada categoría (una balanza para Dilema, un rayo para Situación loca, una llave para Confiesa...). Esquinas con número y palo como un naipe. Tipografía con serifa de mucho carácter para el texto de la carta y una grotesca condensada para la interfaz. En oscuro, el tapete verde de un bar de toda la vida. **Lo que la hace única:** se reconoce como baraja al instante y no se parece a ningún juego en inglés.

### B. Rótulo de madrugada
Oscuro por defecto. Fondo azul noche, cartas como letreros de neón de un bar de barrio, con un brillo suave y un color de luz por nivel (ámbar suave, rosa medio, rojo fuerte). Tipografía tipo rótulo pintado a mano en los títulos. **Lo que la hace única:** encaja con el nombre KaNight y con una cita por la noche; el nivel se ve de un vistazo.

### C. Recortable risográfico
Colores planos de risografía (rosa flúor, azul medio, amarillo) con trama de puntos y pequeños desajustes de registro, como un fanzine. Cada categoría tiene un color y las cartas imprimen igual que se ven en pantalla. **Lo que la hace única:** el modo imprimir no es un extra, es parte de la estética.

Mi recomendación: **A**, con el modo oscuro de **B** (tapete de noche). Tiene más personalidad y se aleja más del aspecto «hecho con IA».

---

## 8. Preguntas para ti

1. **Nombre:** ¿Aprieto, ¿En serio?, Tesitura u otro? ¿`KaNight` se queda como nombre del repo y de la URL?
2. **color-curator:** no está instalada. ¿Te la instalo desde el marketplace de buildwithclaude (tendrías que aprobarlo), o hago la paleta con `impeccable` (colorize) y la base de paletas de `ui-ux-pro-max`?
3. **Skills de React:** ¿las dejo fuera como propongo o quieres que las use como criterio igualmente?
4. **Dirección visual:** ¿A, B, C o la mezcla A+B?
5. **Cartas de ejemplo:** ¿cuáles sobran, cuáles se quedan cortas de tensión y cuáles se pasan? Me interesan sobre todo las de nivel fuerte (el diario, el secreto de la hermana, la primera impresión).
6. **Nombres de los niveles:** ¿«suave, medio y fuerte» tal cual o con nombres propios (por ejemplo «templado, aprieto, sin red»)?
7. **Modo cita:** ¿el contador cuenta cartas, tiempo o puntos? ¿Pongo nombres de jugadores o solo «tú / la otra persona»?
8. **Licencia:** ¿CC BY-NC-SA 4.0 para las cartas y MIT para el código te vale?

---

## Decisiones de la fase 2

- **Nombre:** Pepe Flock: Aprieto. El repo y la URL siguen siendo `KaNight`. Símbolo de la casilla libre: un sargento de carpintero.
- **Dirección visual:** naipe de barra con mesa de noche (A+B). Dorso rojo con celosía y la oveja en el centro, un palo dibujado para cada categoría, niveles en números romanos como en las esquinas de un naipe.
- **Formato:** pantalla cuadrada (escenario 800 × 800 escalado), con maqueta fluida de reserva para el móvil.
- **Paleta:** con la skill color-curator (plugin `frontend-design-pro` de buildwithclaude, modo sin navegador, base «Dark & Premium» ajustada a la mesa de noche y con contraste revisado).
- **Tipografía:** Gloock para las cartas y Familjen Grotesk para la interfaz, alojadas en el repo.
- **Revisión de derechos:** tres cartas que se parecían a preguntas concretas de Aron se reescribieron con otro planteamiento.
