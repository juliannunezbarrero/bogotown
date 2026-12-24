export const medidas = { ancho: 29.2, fondo: 40.0, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x7a4238, WHITE = 0xdcded8, GREEN = 0x5f9a68, LIME = 0x74c05c,
        RIDGE = 0x4c8557, GLASS = 0x5d6c70, BASE = 0x8b8780;
  const YE = 3.05; // eaves height

  // single-storey brick volume with a concrete plinth
  const cuerpo = (x0, x1, z0, z1) => {
    caja(x0, x1, 0, 2.8, z0, z1, 'ladrillo', BRICK);
    caja(x0 - 0.05, x1 + 0.05, 0, 0.25, z0 - 0.05, z1 + 0.05, 'concreto', BASE);
  };

  // white fascia plus hipped green roof
  const cubierta = (x0, x1, z0, z1, yTop, color) => {
    caja(x0, x1, 2.7, YE, z0, z1, 'liso', WHITE);
    const d = Math.min(x1 - x0, z1 - z0) / 2 - 0.15;
    const a = x0 + d, b = x1 - d, c = z0 + d, e = z1 - d;
    cuad([x0, YE, z0], [x1, YE, z0], [b, yTop, c], [a, yTop, c], 'metal', color);
    cuad([x1, YE, z1], [x0, YE, z1], [a, yTop, e], [b, yTop, e], 'metal', color);
    cuad([x0, YE, z1], [x0, YE, z0], [a, yTop, c], [a, yTop, e], 'metal', color);
    cuad([x1, YE, z0], [x1, YE, z1], [b, yTop, e], [b, yTop, c], 'metal', color);
    caja(a - 0.05, b + 0.05, yTop - 0.12, yTop + 0.06, c - 0.05, e + 0.05, 'metal', RIDGE);
  };

  const vent = (cara, a0, a1, p) =>
    ventana(cara, a0, a1, 0.85, 2.5, p, { vidrio: GLASS, marco: WHITE, grosor: 0.09, nx: 3, ny: 2 });

  const puerta = (cara, a0, a1, p) =>
    ventana(cara, a0, a1, 0.1, 2.5, p, { vidrio: GLASS, marco: WHITE, grosor: 0.15, saliente: 0.09, nx: 2, ny: 3 });

  // regular rhythm of windows; the listed cells are doors or blank brick
  const muro = (cara, a0, a1, p, puertas, ciegos) => {
    const n = Math.max(1, Math.round((a1 - a0) / 2.6));
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const s = a0 + i * w;
      if (ciegos.includes(i)) continue;
      if (puertas.includes(i)) puerta(cara, s + w / 2 - 0.8, s + w / 2 + 0.8, p);
      else vent(cara, s + 0.25, s + w - 0.25, p);
    }
  };

  // ---- Volumes ----
  cuerpo(7.9, 17.6, 0.6, 11.4);     // front pavilion
  cuerpo(0.7, 12.8, 7.7, 21.5);     // left wing
  cuerpo(12.8, 24.9, 11.4, 24.0);   // right wing
  cuerpo(0.7, 12.8, 21.5, 35.6);    // back left
  cuerpo(12.8, 24.9, 24.0, 35.7);   // back right
  cuerpo(24.9, 28.5, 22.1, 28.4);   // right annex
  cuerpo(13.3, 16.6, 35.7, 38.3);   // back annex

  // ---- Hipped roofs ----
  cubierta(7.4, 18.1, 0.1, 11.0, 5.0, GREEN);
  cubierta(0.2, 12.8, 7.2, 21.5, 5.0, GREEN);
  cubierta(12.8, 25.4, 10.95, 24.0, 5.0, GREEN);
  cubierta(0.2, 12.8, 21.5, 36.1, 4.9, GREEN);
  cubierta(12.8, 25.4, 24.0, 36.15, 4.9, GREEN);
  cubierta(25.4, 28.95, 21.7, 28.85, 4.0, GREEN);
  caja(12.95, 16.9, 2.7, YE, 36.1, 38.6, 'liso', WHITE);
  techo(12.95, 16.9, 36.15, 38.6, YE + 0.02, 'metal', GREEN);

  // ---- Raised central hall: bright green gable with glazed ends ----
  const gx0 = 6.7, gx1 = 18.9, gm = 12.8, gz0 = 9.9, gz1 = 25.4, ge = 3.55, gt = 6.75;
  caja(gx0 + 0.3, gx1 - 0.3, 2.6, ge, 10.7, 24.8, 'liso', WHITE);
  cuad([gx0, ge, gz0], [gx0, ge, gz1], [gm, gt, gz1], [gm, gt, gz0], 'metal', LIME);
  cuad([gx1, ge, gz0], [gx1, ge, gz1], [gm, gt, gz1], [gm, gt, gz0], 'metal', LIME);
  caja(gm - 0.15, gm + 0.15, gt - 0.15, gt + 0.08, gz0, gz1, 'metal', RIDGE);
  for (const z of [10.7, 24.8]) {
    cuad([gx0 + 0.3, ge, z], [gx1 - 0.3, ge, z], [gm + 0.1, gt - 0.1, z], [gm - 0.1, gt - 0.1, z], 'vidrio', GLASS);
    const f = z < 15 ? z - 0.08 : z + 0.02;
    for (let i = -3; i <= 3; i++) {
      const x = gm + i * 1.5;
      const h = gt - 0.1 - Math.abs(i) * 1.5 * (gt - ge) / (gm - gx0);
      caja(x - 0.05, x + 0.05, ge - 0.05, h, f, f + 0.06, 'metal', WHITE);
    }
    caja(gx0 + 0.4, gx1 - 0.4, ge - 0.08, ge + 0.08, f, f + 0.06, 'metal', WHITE);
  }
  // fascia boards along the gable edges
  for (const z of [gz0, gz1]) {
    cuad([gx0, ge - 0.25, z], [gm, gt - 0.25, z], [gm, gt, z], [gx0, ge, z], 'liso', 0x9bd184);
    cuad([gx1, ge - 0.25, z], [gm, gt - 0.25, z], [gm, gt, z], [gx1, ge, z], 'liso', 0x9bd184);
  }

  // ---- Front pavilion: windows, banner on brick, doors ----
  vent('frente', 8.1, 9.5, 0.6);
  // The banner lettering is not legible in the photos: generic text
  aviso('frente', 9.85, 12.75, 1.05, 2.35, 0.54, 'JARDIN INFANTIL', { fondo: 0xe4e2ea, tinta: 0x4b3f8c });
  pano('frente', 9.85, 12.75, 1.05, 2.35, 0.57, 'liso', 0xe4e2ea);
  puerta('frente', 13.0, 14.1, 0.6);
  vent('frente', 14.3, 16.2, 0.6);
  puerta('frente', 16.35, 17.45, 0.6);
  for (const x of [7.9, 12.8, 14.12, 17.48]) {
    caja(x, x + 0.12, 0, 2.75, 0.48, 0.62, 'liso', WHITE);
  }
  muro('izq', 0.8, 7.6, 7.9, [], [2]);
  muro('der', 0.8, 10.8, 17.6, [2], []);

  // ---- Wings, street side ----
  muro('frente', 0.9, 7.7, 7.7, [], [1]);
  muro('frente', 17.9, 24.7, 11.4, [0], []);
  muro('frente', 25.2, 28.3, 22.1, [], []);

  // ---- Left side ----
  muro('izq', 7.9, 21.3, 0.7, [2], [4]);
  muro('izq', 21.7, 35.4, 0.7, [], [1, 4]);

  // ---- Right side ----
  muro('der', 11.6, 21.8, 24.9, [], [2]);
  muro('der', 22.3, 28.2, 28.5, [1], []);
  muro('der', 28.9, 35.5, 24.9, [], [1]);

  // ---- Back ----
  muro('fondo', 0.9, 12.6, 35.6, [2], [0]);
  muro('fondo', 17.1, 24.7, 35.7, [], [1]);
  muro('fondo', 13.5, 16.4, 38.3, [0], []);
  muro('fondo', 25.2, 28.3, 28.4, [], []);

  // ---- White corner posts under the eaves ----
  for (const c of [[0.7, 7.7], [24.9, 11.4], [0.7, 35.6], [24.9, 35.7], [28.5, 22.1], [28.5, 28.4]]) {
    caja(c[0] - 0.1, c[0] + 0.1, 0, 2.75, c[1] - 0.1, c[1] + 0.1, 'liso', WHITE);
  }
}
