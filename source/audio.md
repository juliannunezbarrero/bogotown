# Sonido de calle

El juego descarga un banco general mono de 24 kHz, de forma asíncrona. Web Audio
ubica las fuentes en estéreo. Si el archivo falla, sigue funcionando la mezcla
sintética. El pulso en el segundo 0,05 solo sirve para medir el relleno del MP3.
El reproductor nunca incluye ese tramo.

Para regenerarlo desde la raíz del repositorio, instalar FFmpeg, NumPy, SciPy,
soundfile y py7zr y ejecutar `python3 source/mezcla_calle.py /tmp/sonidos`.
La carpeta es una caché de los originales. Los segundos de inicio y la duración
de cada corte también se usan en `dist/sonidos.js`. Al cambiar un corte, ajustar
ambos archivos y cambiar el nombre del MP3 para invalidar la caché de clientes.

## Fuentes

Grabaciones y efectos publicados en OpenGameArt bajo [CC0](https://creativecommons.org/publicdomain/zero/1.0/).
Se convirtieron a mono, se filtraron, recortaron y mezclaron para esta versión.

- [HaelDB, Footsteps Leather Cloth Armor](https://opengameart.org/content/footsteps-leather-cloth-armor)
- [gboxmikefozzy, Footsteps](https://opengameart.org/content/footsteps-0)
- [Fantozzi y qubodup, Footsteps](https://opengameart.org/content/fantozzis-footsteps-grasssand-stone)
- [ignasD, High Traffic Road Sounds](https://opengameart.org/content/high-traffic-road-sounds)
- [pauliuw, Engine Sounds2](https://opengameart.org/content/engine-sounds2)
- [looneybits, CarDoorSFX](https://opengameart.org/content/cardoorsfx) y [Car Engine Start Up](https://opengameart.org/content/car-engine-start-up-02)
- [qubodup, Crash Collision](https://opengameart.org/content/crash-collision)
- [isaiah658, Ambient Bird Sounds](https://opengameart.org/content/ambient-bird-sounds)
- [syncopika, Bird Chirping Sounds](https://opengameart.org/content/bird-chirping-sounds)
- [Kurt, Gunshots](https://opengameart.org/content/gunshots)

## Motor del conductor

El corte de 15,4 a 17,3 s incluye una aceleración. Para el vehículo del
jugador se toman fragmentos de 100 ms de esa grabación, solapados cada 50 ms.
Se añade un tren de pulsos de combustión. El tono sigue la velocidad y la
marcha, y la intensidad baja cuando el vehículo deja de ganar velocidad.
Los ocho segundos de audio mono a 12 kHz se preparan una vez al abrir el banco
y ocupan 375 KiB. No se descarga otro archivo. Si el banco llega después de
arrancar, la voz sintética se funde con la nueva pista.

## Deportivo

La muestra independiente [Generic V8 Engine Sound](https://opengameart.org/content/generic-v8-engine-sound) de DerMeehdrescher / Meehdrescher Studios y su adaptación `dist/calle/v8.bin` tienen licencia [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Se convirtió a mono, se remuestreó a 24 kHz y se normalizó. Para regenerarla, descargar [genericv8sound.zip](https://opengameart.org/sites/default/files/genericv8sound.zip) y ejecutar `python3 source/mezcla_v8.py /ruta/genericv8sound.zip`. Son dos bucles PCM de 16 bits, en orden de aceleración y retención. Se cargan en paralelo con el banco general. Al salir del deportivo se detienen las dos voces tras un fundido breve.

## TransMilenio

`dist/sonidosTM.js` agrega puertas, tarjeta, torniquete, salón y avisos a bordo.
Los efectos son sintéticos: el pito de cierre y el del lector son aproximados,
no medidos. Cada aviso es una pista de `dist/calle/tm`, MP3 mono de 16 kHz y
24 kbps, que se baja cuando hace falta. El nombre de cada estación se graba una
vez y se corta para usarlo en «Próxima parada» y en «Siguiente parada».

La voz es Dipemo, de la biblioteca de ElevenLabs. No es ni imita la del
sistema real. Para regenerar, con la llave en `ELEVENLABS_API_KEY`:
`python3 source/transmilenio/grabar_avisos.py /ruta/crudas`. Lo ya grabado en
esa carpeta no vuelve a gastar créditos. Si cambia `recorridosTM.js` hay que
correrlo otra vez; `source/prueba_sonidosTM.mjs` avisa si falta una grabación.
`source/transmilenio/ver_viaje.mjs … --sonido` hace el viaje y graba la mezcla.

## Interior de El Dorado

`dist/sonidoTerminal.js` mezcla el ambiente y `dist/elDoradoSonoro.js` le dice qué
hay cerca: escaleras, cintas, puertas, torniquetes, counters, cafés, mesas y la
gente que se dibuja. El edificio lo expone como `p.recinto.sonoro`.

- Cinco archivos `calle/sala_*.mp3` (mono, 16 kHz, 24 kbps, 547 KB en total) que se
  descargan al entrar. Se sueltan 30 s después de salir, pausar o silenciar.
- Cuatro bucles de 37,3, 31,1, 27,7 y 33,7 s. Cada uno suena en dos puntos del
  estéreo, desfasado media vuelta y con velocidades distintas. Son periódicos por
  construcción y llevan 0,2 s repetidos a cada lado, así que el relleno del
  decodificador no abre una costura.
- El murmullo son conversaciones generadas con las voces de los avisos, cortadas en
  sílabas, barajadas entre 44 y 74 personas y pasadas por el eco del hall. Las
  ruedas, la escalera, la cinta, la loza, el teclado y el espresso son síntesis.
- La tabla `SUCESOS` la escribe el mismo guion que produce el banco.

Para rehacerlo: `python3 source/eldorado/grabar_ambiente.py grabar carpeta` (gasta
créditos sólo en lo que falte) y luego `… mezclar carpeta carpeta_de_avisos_crudos`.
`node source/eldorado/medir_ambiente.mjs carpeta` renderiza varias escenas con el
código del juego y da su sonoridad. El ambiente debe quedar de 10 a 14 LU por
debajo del aviso.

## Verificación

Servir la raíz del proyecto por HTTP y abrir `source/prueba_sonidos.html`.
La prueba renderiza la salida estéreo en el navegador a 48 kHz con el banco y
sin él. Comprueba el paneo, la reserva de volumen, los frenos, el motor, los
apoyos de cada pie y el presupuesto de fuentes en escritorio y en móvil.

La prueba de régimen mantiene un Picanto y una camioneta a su velocidad
máxima. Mide el tono dominante de la señal durante cuatro segundos y comprueba
que se mantiene estable hasta que se suelta el acelerador. También prueba la
carga del banco durante la marcha, la recuperación del tono y la salida del
vehículo.

## Paisaje sonoro de Bogotá

El [proyecto de efectos de ElevenLabs](https://elevenlabs.io/app/flows/5G7InHJMPQiFpc2BAqsf) contiene las tomas generadas con Sound Effects v3. Son recreaciones. El banco mono de 24 kHz `dist/calle/paisaje01.mp3` se sirve desde el juego, sin llamadas a ElevenLabs durante la partida. Pesa 241 KiB y ocupa unos 3,75 MiB una vez decodificado. Si no llega, el motor conserva la mezcla de calle, los frenos sintetizados y los avisos independientes.

- Se usa la distancia al tramo de corriente más próximo en el Virrey, el Eje Ambiental y la red de canales. La proyección respecto al oyente cambia de lado al girar. Los estanques no generan ruido de corriente.
- Los árboles de las celdas vecinas y el material del suelo regulan la brisa. La cantidad de peatones cercanos sin alarma, su orientación respecto al jugador y la distancia regulan el murmullo de la calle. Las estaciones, la cabina y la terminal tienen su propio nivel.
- El freno corresponde a la transición a reposo del bus y las puertas siguen la apertura del articulado. El interior utiliza la referencia del viaje de TransMilenio y, al conducir, la del vehículo. Las llantas siguen al carro que se acerca. Las maletas dejan espacio para los avisos.
- Se actualiza el entorno cada 185 ms como mínimo en escritorio y 270 ms en móvil. Se conservan hasta dos fondos locales, más las colas breves de salida, y hasta cinco efectos puntuales del banco nuevo en escritorio o tres en móvil. Los sonidos de acción siguen en canales separados.

### Regeneración

Guardar las tomas siguientes como MP3 con el nombre de la columna izquierda en una carpeta local. Ejecutar `python3 source/mezcla_paisaje.py /ruta/a/tomas` con NumPy y FFmpeg. Si cambian los tiempos actualizar `pistas` en `dist/paisajeSonoro.js`. Para publicar un banco nuevo cambiar también el nombre del MP3. Ejecutar `python3 source/versionar_modulos.py` y abrir por HTTP `source/prueba_sonidos.html` para verificar el resultado.

| Archivo | Generación |
| --- | --- |
| puerta0.mp3 | J4nZCgbjivIbp3uy2pQD |
| puerta2.mp3 | Nh6OmSlinanozUS7SC91 |
| cabina0.mp3 | Z3EHOmP7QoGsZvFUYOkE |
| llanta1.mp3 | 4bSiV46zmDsB9bkcdWGo |
| voces0.mp3 | oAsrXAJXuJ2lxlC7KLtD |
| voces1.mp3 | Pmy8ni11sT8dFvaCR4PY |
| voces2.mp3 | lQET9KipR6kRxXkzM6ik |
| voces3.mp3 | 8d22NpXtwnvzNfZbXq86 |
| hojas1.mp3 | DNRHhjUdbI8Z4qwmhqcV |
| agua0.mp3 | ni5RB7W0ZYBgpRHcmdLX |
| maleta2.mp3 | dN6LZ019ypPBIjupaS1a |
| mirla0.mp3 | mAIO56UlJysIB4EGYuN0 |
| mirla2.mp3 | cPKUcnSklZ2PIXLlzgHQ |
| freno0.mp3 | ip4M82VmgP5Xm8sukcPL |

## Metro

`dist/sonidosMetro.js` suena a bordo de la Línea 1: un timbre sintético de dos
tonos y «Próxima parada: …». Reutiliza `dist/calle/tm/e<id>.mp3` para las 8
estaciones cuyo nombre ya existe en TransMilenio: Portal Américas (e5000),
Avenida Boyacá (e4102, que sólo dice «Boyacá»), Avenida 68 (e4104), Puente
Aranda (e12000), SENA (e7009), Santa Isabel (e7113), Avenida Jiménez (e14003)
y Calle 72 (e9122). Las otras 8 (Gibraltar, Ciudad Kennedy, Timiza, Hospital
Kennedy, Hospital, Central, Calle 45 y Calle 63) se graban con
`python3 source/metro/grabar_avisos_metro.py /ruta/crudas` en
`dist/calle/metro/m<i>.mp3` (i = 0..15, índice de la estación), con la misma
voz y el mismo tratamiento que TransMilenio, y el script escribe
`dist/avisosMetro.js` con los índices grabados. Mientras no existan sólo suena
el timbre y el nombre aparece en la barra del HUD. Lo ya grabado en la carpeta
cruda no vuelve a gastar créditos.
