// The photos show no facade between the marks: only a painted boundary wall, trees and sky.
// The building is therefore inferred as a low single-storey volume hidden behind that wall.
// Openings, side walls, back and roof are plausible guesses; the plan follows the cadastre outline.
export const medidas = { ancho: 9.3, fondo: 21.4, alto: 3.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb9ac84, ZOCALO = 0x77705f, REMATE = 0x5a4b3f;
  const CUBIERTA = 0x8b8b86, MARCO = 0x3b4240, VIDRIO = 0x53636b, PUERTA = 0x39483f;
  const H = 2.85, TOP = 3.2, t = 0.16;

  // Volumes: front, middle, link and back
  const vols = [
    [3.3, 8.6, 0.4, 5.7],
    [0.5, 7.3, 5.1, 14.3],
    [2.2, 7.3, 14.3, 15.6],
    [2.2, 9.1, 15.6, 21.4]
  ];
  for (const [x0, x1, z0, z1] of vols) {
    caja(x0, x1, 0, H, z0, z1, 'ladrillo', MURO);
    techo(x0, x1, z0, z1, H + 0.02, 'concreto', CUBIERTA);
  }

  // Parapets with dark coping along exterior edges only
  function murete(x0, x1, z0, z1) {
    caja(x0, x1, H, TOP - 0.1, z0, z1, 'ladrillo', MURO);
    caja(x0, x1, TOP - 0.1, TOP, z0, z1, 'ladrillo', REMATE);
  }
  // front volume
  murete(3.3, 8.6, 0.4, 0.4 + t);
  murete(3.3, 3.3 + t, 0.4 + t, 5.1);
  murete(8.6 - t, 8.6, 0.4 + t, 5.7);
  murete(7.3, 8.6 - t, 5.7 - t, 5.7);
  // middle volume
  murete(0.5, 3.3 + t, 5.1, 5.1 + t);
  murete(0.5, 0.5 + t, 5.1 + t, 14.3);
  murete(0.5 + t, 2.2 + t, 14.3 - t, 14.3);
  murete(7.3 - t, 7.3, 5.7, 15.6);
  // link and back volume
  murete(2.2, 2.2 + t, 14.3, 21.4);
  murete(7.3 - t, 9.1, 15.6, 15.6 + t);
  murete(9.1 - t, 9.1, 15.6 + t, 21.4);
  murete(2.2 + t, 9.1 - t, 21.4 - t, 21.4);

  // Plinths
  pano('frente', 3.3, 8.6, 0, 0.35, 0.385, 'concreto', ZOCALO);
  pano('frente', 0.5, 3.3, 0, 0.35, 5.085, 'concreto', ZOCALO);
  pano('der', 0.4, 5.7, 0, 0.35, 8.615, 'concreto', ZOCALO);
  pano('izq', 0.4, 5.1, 0, 0.35, 3.285, 'concreto', ZOCALO);
  pano('izq', 5.1, 14.3, 0, 0.35, 0.485, 'concreto', ZOCALO);
  pano('der', 5.7, 15.6, 0, 0.35, 7.315, 'concreto', ZOCALO);

  // Windows with projecting sill and lintel on the street-facing walls
  function vanoFrente(a0, a1, y0, y1, p, nx) {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VIDRIO, marco: MARCO, nx: nx, ny: 1});
    caja(a0 - 0.1, a1 + 0.1, y0 - 0.1, y0, p - 0.1, p + 0.02, 'concreto', 0x9b9484);
    caja(a0 - 0.1, a1 + 0.1, y1, y1 + 0.14, p - 0.05, p + 0.02, 'concreto', 0x9b9484);
    // security bars, resting on the sill and tied to the lintel
    const n = Math.round((a1 - a0) / 0.2);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.01, x + 0.01, y0 - 0.02, y1 + 0.02, p - 0.085, p - 0.04, 'metal', MARCO);
    }
  }
  vanoFrente(3.65, 5.25, 0.95, 2.25, 0.4, 2);
  vanoFrente(6.75, 8.25, 0.95, 2.25, 0.4, 2);
  vanoFrente(1.1, 2.7, 0.95, 2.25, 5.1, 2);

  // Entrance: metal door, glazed fanlight, step and canopy
  caja(5.5, 6.5, 0.08, 2.1, 0.34, 0.42, 'metal', PUERTA);
  pano('frente', 5.58, 5.96, 0.2, 2.0, 0.33, 'metal', 0x465a4e);
  pano('frente', 6.04, 6.42, 0.2, 2.0, 0.33, 'metal', 0x465a4e);
  caja(6.0, 6.04, 0.95, 1.15, 0.28, 0.36, 'metal', 0xb8b8b0);
  ventana('frente', 5.5, 6.5, 2.1, 2.4, 0.4, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  caja(5.4, 6.6, 0, 0.08, 0.25, 0.42, 'concreto', 0x8f8b80);
  caja(5.35, 6.65, 2.45, 2.55, 0.2, 0.42, 'concreto', 0x9b9484);

  // Side windows
  ventana('der', 2.2, 3.6, 1.1, 2.2, 8.6, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  rejilla(6.2, 15.0, 1.1, 2.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 7.3, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  }, {margenX: 0.75, margenY: 0});
  rejilla(5.6, 13.8, 1.5, 2.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.5, {vidrio: VIDRIO, marco: MARCO, nx: 2});
  }, {margenX: 0.8, margenY: 0});

  // Back wall: two windows and a service door
  ventana('fondo', 2.8, 4.2, 1.1, 2.2, 21.4, {vidrio: VIDRIO, marco: MARCO, nx: 2, saliente: 0});
  ventana('fondo', 7.0, 8.4, 1.1, 2.2, 21.4, {vidrio: VIDRIO, marco: MARCO, nx: 2, saliente: 0});
  pano('fondo', 5.1, 6.0, 0, 2.1, 21.41, 'metal', PUERTA);

  // Roof sheet joints and small skylights, below the parapet line
  for (let z = 6.2; z < 14; z += 1.1) {
    caja(0.7, 7.1, H, H + 0.05, z, z + 0.05, 'metal', 0x777873);
  }
  for (let z = 16.5; z < 21; z += 1.1) {
    caja(2.4, 8.9, H, H + 0.05, z, z + 0.05, 'metal', 0x777873);
  }
  caja(5.2, 6.4, H, H + 0.16, 2.4, 3.4, 'metal', 0x8f9390);
  techo(5.28, 6.32, 2.48, 3.32, H + 0.175, 'vidrio', VIDRIO);
}
