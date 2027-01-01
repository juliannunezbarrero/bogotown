# Tejo en Bogotown

Estado: construido, en revisión · 31 de diciembre de 2026 · Juan Diego Sánchez · va encima de [Mapa con íconos de lugares](mapa.md); el ranking semanal va aparte

## 1. Qué hacemos

Un lugar nuevo en el mapa: **tejo**. Vas a una cancha real de Bogotá, entras y juegas contra alguien del barrio: greda, bocín, mechas que explotan y puntaje de verdad.

**Por qué esto:** es el deporte nacional, se entiende en diez segundos y cada lanzamiento puede acabar en una explosión. No había nada parecido en el código, los PRs ni los issues.

**Salió bien si:**
- En el primer minuto adentro ya lanzaste.
- Alguien que nunca ha jugado revienta una mecha en sus primeros 8 tiros.
- Al perder dan ganas de pedir la revancha.

## 2. La experiencia

1. **Mapa (G).** Ícono de tejo: un bocín con cuatro mechas. Le das clic y marcas la ruta o viajas, como hoy con cualquier lugar.
2. **Puerta.** Un aviso de tejo en el andén. Al acercarse, con E: "Entrar al tejo". Al salir se aparece ahí mismo.
3. **Adentro.** Pantalla a negro corta y apareces en la cancha: dos cajas de greda, tableros, luz de bombillo, mesas con canastas de pola, gente mirando.
4. **Escoges.** Rival, apuesta y partido corto (a 9) u oficial (a 27).
5. **Juegas.** Un tiro tú, un tiro el rival. Al final de la mano se cuenta. Siempre se lanza desde el mismo lado, para que se vea el lugar y la gente.
6. **Practicar.** Si estás solo, series de 10 tiros sin apuesta.
7. **Final.** Quién ganó, tu mejor jugada, la plata, y "Revancha" como botón principal.

## 3. Cómo se lanza

| Paso | Teclado y ratón | Celular | Control |
|---|---|---|---|
| Apuntar | Mover el ratón | Arrastrar | Palanca derecha |
| Tomar impulso | Mantener clic o Espacio | Mantener el dedo | Mantener RT |
| Soltar | Soltar en el punto | Levantar el dedo | Soltar RT |

- Al mantener, el brazo va atrás y luego adelante. **Soltar en el punto justo es la habilidad.** Temprano queda corto; tarde se pasa.
- Una barra muestra cuándo soltar: una raya la cruza y lo verde es el punto justo. Al soltar, la raya se queda donde soltaste. Antes era un aro que se cerraba sobre el blanco; al probarlo no se entendió.
- El pulso tiembla un poco. Si esperas demasiado con el impulso, tiembla más.
- La cámara va atrás y a la derecha: se ve el cuerpo de medio lado, el brazo que se balancea con el tejo en la mano y la caja al fondo. Después sigue al tejo. Si va directo a una mecha, el último instante va en cámara lenta (se apaga si el sistema pide menos movimiento).

**Por qué no física pura en los controles:** a 17,5 m, un 1 % más de velocidad corre el tejo unos 33 cm, y el bocín mide 11 cm. Sería imposible con un ratón. Tu gesto define dónde debería caer y con cuánto error; de ahí se calcula el lanzamiento. El vuelo, el golpe y el rebote sí son física.

## 4. Realismo

### Medidas

| Pieza | Medida | Fuente |
|---|---|---|
| Cancha | 19,5 m de largo | Reglamento Intercolegiados |
| Ancho | 2,5 m | enColombia |
| Línea al blanco | 17,5 m | enColombia |
| Caja de greda | 1 × 1 m; 35 cm de alto atrás y 5 adelante | enColombia |
| Tablero | 1 m de ancho × 1,5 de alto | enColombia |
| Bocín | 11 cm por dentro, 2 cm de grosor | enColombia |
| Tejo | 9 cm de base, 5,5 arriba, 4 de alto, 680 g | enColombia |
| Mecha | Triángulo de papel de 6 cm | enColombia |

Solo el largo está confirmado en un reglamento. Las demás salen de un artículo. El peso no coincide: el reglamento pone un máximo de "1.625 gramos". Usamos 680 g.

Muchas canchas reales de la ciudad son más cortas (La Embajada anuncia de 8 y 10 m). Todas las nuestras miden lo oficial, para que tu puntería sirva en cualquiera.

### Puntos

| Jugada | Puntos | Cuándo |
|---|---|---|
| Mano | 1 | El tejo más cercano al borde interno del bocín |
| Mecha | 3 | Explota con un golpe directo o tras pegar en el bocín |
| Embocinada | 6 | Queda clavado dentro del bocín |
| Moñona | 9 | Embocinada y mecha en el mismo tiro |

- Si el tejo pega primero en el tablero o el marco, no vale. Empate de distancia: no hay mano.
- Decisiones nuestras: cuatro mechas alrededor del bocín, se reponen en cada mano, y la mano solo se cuenta si nadie hizo otra jugada. El reglamento que leímos no las define.

### Qué se ve y se oye

- **Vuelo:** unos 13 m/s y 1,6 s en el aire, girando.
- **Greda:** golpe sordo, el tejo se clava inclinado, deja huella y salpica. Las huellas quedan hasta el final del partido.
- **Mecha:** fogonazo, ¡PUM! seco con eco de galpón, papel quemado y humo que se queda flotando. La cámara y el control vibran.
- **Bocín:** campanazo de metal.
- **Gente:** celebra cuando revienta una mecha, y más con la moñona. Sin voces todavía.

Todo el sonido se sintetiza, como el resto del juego. Cero archivos nuevos, cero licencias.

### El lugar y su gente

- **Gente en las mesas y en la barra:** conversa, toma cerveza, voltea cuando se lanza y celebra la mecha. Diez personas en computador y cuatro en celular. Todas adultas: se usan los modelos del juego, sin descargas nuevas.
- **La Embajada:** muro negro con ladrillo blanco encima, helechos, malla entre canchas, piso a rayas, tableros redondos vinotinto, mesas negras con sol amarillo y sillas rojas. Las fotos (sitio oficial y visitbogota.co) fueron solo referencia: no se copian logos ni murales, ni van en el juego.
- **Aproximado:** las medidas del local, el sitio de la barra y de la puerta, y el tercer piso, que no está.

### Dificultad (metas, se ajustan jugando)

| | Mecha | Embocinada | Moñona |
|---|---|---|---|
| Primer día | 1 de cada 6 | 1 de cada 30 | 1 de cada 80 |
| Con práctica | 1 de cada 3 | 1 de cada 10 | 1 de cada 25 |

## 5. Rivales y plata

| Rival | Nivel | Apuesta |
|---|---|---|
| Doña Marlén | Fácil | Gratis; ganas $5.000 la primera vez |
| Wilson | Medio | $5.000 |
| Don Álvaro | Difícil | $20.000 |

- El jugador arranca con $0, por eso el primer partido no cuesta.
- Es la plata del juego. Nunca se queda en negativo; si no alcanza, el botón dice cuánto falta.
- La apuesta se paga al empezar. Salirse a mitad de partido la pierde, y se avisa antes.
- **Partido:** corto a 9 u oficial a 27. En cada mano lanza uno y luego el otro, con las mismas cuatro mechas. La siguiente la abre quien ganó la mano; si quedó pareja, quien iba de segundo.
- **Final:** se decide con la mano completa, para que los dos lancen lo mismo. Si empatan por encima de la meta, se sigue.
- **Qué tan duros son** (partido a 9, medido con 1.500 partidos cada uno): quien empieza le gana a Doña Marlén 67 de cada 100, a Wilson 29 y a Don Álvaro 13. Con práctica: 94, 76 y 55.
- El rival camina hasta la línea y lanza de verdad; se puede acelerar su turno con un toque.
- Iba a llamarse El Mono. Se cambió: fuera de Colombia es un insulto.
- **En una sala en línea:** cada quien juega su propio partido contra los rivales del juego; los demás lo ven en la línea, sin tejo, rival ni marcador. Mientras juegas nadie de la sala te puede golpear (perderías la apuesta) y no se dibuja a quien quedaría encima de ti. Jugar uno contra uno con otra persona queda por fuera de esta versión.
- Se guarda en el equipo: victorias, mejor racha y moñonas.
- Los rivales son inventados y fallan con el mismo modelo de error que tú, sin trampas.

## 6. Las canchas

Esta versión trae **La Embajada**. Las demás quedan escogidas para después.

| Cancha | Barrio o zona | Dirección | Punto (x, z) | Confianza |
|---|---|---|---|---|
| Tejo La Embajada | San Felipe | Cra 24 #76-20 | -630, 1642 | Alta: su sitio web y OpenStreetMap |
| Tejo Ancestral | La Candelaria | Cra 4 #12B-18 | 2131, 8700 | Alta: OpenStreetMap, revisado en febrero de 2026 |
| Tejo Turmequé | Chapinero | Cl 57 #13-10 | ≈ 800, 3812 | Media: tres listas de 2023; punto por afinar |
| Campo de Tejo El Señorial | Cra 52 con Cl 25 Sur | Cra 52 | -3554, 10640 | Media: solo OpenStreetMap |
| Fredy Club | Cra 83 con Cl 73 | Cra 83 | -5903, 764 | Media: solo OpenStreetMap |
| La Oficina | Fontibón | Cl 16I #103A-30 | -9253, 5169 | Media: solo OpenStreetMap |
| Campo de Tejo Olarte | Sur | Cl 55 Sur #72C-49 | ≈ -7343, 13003 | Baja: una sola lista |

- Los siete puntos caen dentro del mapa actual.
- **Quedan por fuera:** dos en Soacha, dos al occidente y dos al norte, porque el mapa no llega hasta allá.
- **De reserva:** Club de Tejo La 76 (al lado de La Embajada), Cachypay 2, El Tío Efra y Los Mejores Amigos.
- **Nombres reales, sin logos ni copiar fachadas.** El mapa ya trae nombres de negocios reales. Si un dueño o Julián prefieren otro nombre, se cambia una línea.
- Antes de sumar otra se confirma que siga abierta.

## 7. Cómo se construye

**La idea clave:** el juego ya tiene interiores (el apartamento de Niza) que se cargan al entrar, por partes para no trabar, y quedan ocultos al salir. La cancha usa ese sistema. Así caben 19,5 m aunque el local real sea angosto, y la calle no pesa más.

| Archivo | Qué lleva |
|---|---|
| `dist/tejo.js` (nuevo) | Encargados, panel, entrar y salir, plata y guardado |
| `dist/tejoPartido.js` (nuevo) | Vuelo, choques, puntaje y rival; sin gráficos, para probarlo solo |
| `dist/tejoCancha.js` (nuevo) | El interior, la greda, las mechas y la cámara |
| `dist/tejoPose.js` (nuevo) | Posturas de lanzar, caminar y esperar, para el jugador y el rival |
| `dist/tejoPuerta.js` (nuevo) | El aviso del andén, que se trae con la ciudad ya abierta |
| `dist/tejoGente.js` (nuevo) | La gente: posturas, sorbos, miradas y celebración |
| `dist/casaInterior.js` | Registrar el interior y permitir una ubicación por cancha |
| `dist/sonidos.js` | Mecha, greda y bocín |
| `dist/cartografia.js`, `dist/mapa.js` | El ícono del tejo y su fila en la leyenda |
| `dist/mando.js`, `dist/multijugador.js` | El menú con control, y lo que pasa en las salas |
| `dist/juego.js` | Conectar todo |
| `dist/ingles.js` | Traducciones |

- **Cada cancha se parece a la de verdad.** La Embajada se arma según sus fotos públicas. Las próximas reusarán las piezas (canchas, mesas, malla, barra) con su distribución y colores; de las que no tengan fotos claras se dice aquí que son aproximadas.
- **Física:** paso fijo de 1/240 s solo durante el vuelo, para que dé igual en un celular lento.
- **Explosión:** un solo dibujo, hecho para esta escala. La del avión es de metros y no sirve.
- **Presupuesto:** nada de la cancha se carga hasta entrar; adentro, máximo 30 llamadas de dibujo y 40.000 triángulos; ningún objeto nuevo por cuadro.
- **Reglas del repo:** sin niños en la cancha, armas guardadas adentro y sin bajar vida.
- **Casos borde:** viajar, morir o recargar durante un partido lo cierra y saca al jugador a la calle. En línea, los demás te ven en la puerta.

## 8. Pruebas

- `source/prueba_tejo.mjs`: puntaje de cada jugada, tiro inválido por tablero, empate sin mano, misma física a 30 y 120 cuadros, plata nunca negativa, y miles de tiros simulados contra las metas de dificultad.
- `source/prueba_iconosMapa.mjs`: el tejo se busca por su nombre y deja en la entrada.
- `source/prueba_multijugador.mjs`: mientras juegas nadie de la sala te golpea ni queda encima.
- A mano: partidos completos en Chromium, en computador y celular simulado, en español e inglés, y una sala local con dos navegadores. Falta un celular y un control de verdad.

## 9. Por fuera de esta versión

El ranking semanal, las otras seis canchas, que Don Álvaro explique la primera vez, las voces de la gente, jugar contra amigos en vivo, equipos, torneos, minitejo, rana, tomar pola, barberías y tatuajes. El mapa queda listo para sumarlos.

## Fuentes

- [Reglamento de tejo, Intercolegiados](https://www.idrd.gov.co/sites/default/files/documentos/deportes/Escolar/Intercolegiados/1.-reglamento-tejo.pdf) y [Juegos Comunales](https://idrd.gov.co/sites/default/files/documentos/deportes/torneos/REGLAMENTO-TEJO-MASCULINO-JUEGOS-COMUNALES.pdf), IDRD
- [Tejo, enColombia](https://encolombia.com/vida-estilo/deportes/tejo/)
- Canchas: [La Embajada](https://tejolaembajada.com/en/), [Pulzo](https://www.pulzo.com/vivir-bien/cinco-lugares-jugar-tejo-bogota-precios-horarios-hacer-plan-PP3084414A), [Noticias RCN](https://www.noticiasrcn.com/deportes/bogota-vivira-el-primer-mundial-de-tejo-fechas-y-canchas-de-juego-452293), [Mechaa](https://www.mechaa.com/post/donde-jugar-tejo-y-mini-tejo-en-bogota), [lista de campos de tejo](https://assets.website-files.com/5ea48d93dddc5f0d4f88f101/629a40b9b68e03f81198b271_Listas%20de%20Canchas%20de%20Tejo%20Junio.pdf), OpenStreetMap
