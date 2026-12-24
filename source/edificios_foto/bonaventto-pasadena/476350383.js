export const medidas = { ancho: 4.8, fondo: 9.2, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e2dd, ESTUCO = 0xd6d2cc, NEGRO = 0x1d1f23, NEGRO2 = 0x2b2d32;
  const TEJA = 0xb5654a, TEJA2 = 0xa35640, VIDRIO = 0x4a5659, ZOCALO = 0x4a4643;
  const MADERA = 0xb89560, GRIS = 0xa8a49d;

  // corrugated clay tile slope, from (ya, za) to (yb, zb)
  const tejas = (x0, x1, ya, za, yb, zb) => {
    const n = Math.max(1, Math.round((x1 - x0) / 0.2));
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, m = a + w / 2, b = a + w;
      cuad([a, ya, za], [m, ya + 0.06, za], [m, yb + 0.06, zb], [a, yb, zb], 'liso', TEJA);
      cuad([m, ya + 0.06, za], [b, ya, za], [b, yb, zb], [m, yb + 0.06, zb], 'liso', TEJA2);
    }
  };

  // vertical side closing the space between a wall top and a sloped roof
  const hastial = (x, base, za, ya, zb, yb, col) =>
    cuad([x, base, za], [x, base, zb], [x, yb, zb], [x, ya, za], 'concreto', col);

  // ---------- main volumes ----------
  caja(0, 1.75, 0, 2.5, 1.2, 3.4, 'concreto', BLANCO);        // garage
  caja(1.75, 4.8, 0, 2.75, 1.2, 2.3, 'concreto', BLANCO);     // ground floor front, right
  caja(0, 1.5, 0, 4.7, 3.4, 9.1, 'concreto', BLANCO);         // set back left body
  caja(1.5, 4.8, 0, 5.0, 2.3, 9.1, 'concreto', BLANCO);       // main two storey body

  // ---------- garage ----------
  pano('frente', 0.1, 1.68, 0, 2.3, 1.17, 'metal', NEGRO);
  caja(0, 0.1, 0, 2.5, 1.05, 1.2, 'concreto', BLANCO);
  caja(0, 1.75, 2.3, 2.5, 1.02, 1.2, 'liso', BLANCO);
  for (let i = 0; i <= 13; i++) {
    const x = 0.12 + i * 0.117;
    caja(x, x + 0.025, 0.03, 2.3, 1.13, 1.2, 'metal', NEGRO2);
  }
  caja(0.87, 0.9, 0.03, 2.3, 1.11, 1.2, 'metal', 0x0f1012);
  caja(0.95, 1.05, 1.02, 1.12, 1.09, 1.2, 'metal', 0x77797c);
  // garage tiled roof
  tejas(0, 1.75, 2.5, 0.85, 3.0, 3.4);
  caja(0, 1.75, 2.44, 2.51, 0.85, 1.2, 'liso', 0x8a5140);
  hastial(0, 2.5, 1.2, 2.57, 3.4, 3.0, BLANCO);
  hastial(1.75, 2.5, 1.2, 2.57, 3.4, 3.0, BLANCO);

  // ---------- rough stucco street wall with rounded corner ----------
  caja(1.75, 2.85, 0, 2.9, 0, 1.2, 'concreto', ESTUCO);
  caja(2.85, 3.3, 0, 2.9, 0.45, 1.2, 'concreto', ESTUCO);
  const N = 6;
  for (let i = 0; i < N; i++) {
    const t0 = i / N * Math.PI / 2, t1 = (i + 1) / N * Math.PI / 2;
    const xa = 2.85 + 0.45 * Math.sin(t0), za = 0.45 - 0.45 * Math.cos(t0);
    const xb = 2.85 + 0.45 * Math.sin(t1), zb = 0.45 - 0.45 * Math.cos(t1);
    cuad([xa, 0.25, za], [xb, 0.25, zb], [xb, 2.9, zb], [xa, 2.9, za], 'concreto', ESTUCO);
    cuad([xa, 0, za], [xb, 0, zb], [xb, 0.25, zb], [xa, 0.25, za], 'concreto', ZOCALO);
    cuad([xa, 2.9, za], [xb, 2.9, zb], [xb, 2.9, 0.45], [xa, 2.9, 0.45], 'concreto', ESTUCO);
  }
  caja(1.75, 2.85, 0, 0.25, -0.02, 0.05, 'concreto', ZOCALO);

  // ---------- entrance gate ----------
  caja(4.7, 4.8, 0, 2.75, 0.3, 1.2, 'concreto', BLANCO);
  caja(3.3, 4.8, 2.6, 2.75, 0.3, 1.2, 'concreto', BLANCO);
  // light wooden door inside the recess
  caja(3.95, 4.62, 0, 2.4, 1.1, 1.2, 'liso', MADERA);
  for (let i = 0; i < 4; i++) {
    const x = 4.0 + i * 0.18;
    caja(x, x + 0.03, 0.05, 2.38, 1.07, 1.12, 'liso', 0x8c6d43);
  }
  for (let j = 1; j < 5; j++)
    caja(3.95, 4.62, j * 0.48, j * 0.48 + 0.03, 1.07, 1.12, 'liso', 0x8c6d43);
  // large black leaf and narrow right leaf
  const hoja = (a, b) => {
    caja(a, b, 0.05, 2.62, 0.34, 0.38, 'metal', NEGRO);
    caja(a, b, 0, 0.12, 0.3, 0.4, 'metal', NEGRO2);
    caja(a, b, 2.52, 2.64, 0.3, 0.4, 'metal', NEGRO2);
    const n = Math.round((b - a) / 0.09);
    for (let i = 0; i <= n; i++) {
      const x = a + i * (b - a - 0.025) / n;
      caja(x, x + 0.025, 0.05, 2.6, 0.3, 0.36, 'metal', NEGRO2);
    }
  };
  hoja(3.3, 4.12);
  hoja(4.42, 4.72);
  caja(4.02, 4.09, 1.0, 1.2, 0.27, 0.34, 'metal', 0x85878a);

  // ---------- spiked railings over the wall and entrance ----------
  baranda('frente', 1.75, 2.85, 2.9, 0.06, { alto: 0.38, color: NEGRO2, cada: 0.12 });
  baranda('frente', 3.3, 4.8, 2.75, 0.36, { alto: 0.45, color: NEGRO2, cada: 0.12 });
  for (let i = 0; i < 9; i++) {
    const x = 1.8 + i * 0.12;
    caja(x, x + 0.015, 2.9, 3.4, 0.05, 0.065, 'metal', NEGRO2);
  }
  for (let i = 0; i < 12; i++) {
    const x = 3.34 + i * 0.12;
    caja(x, x + 0.015, 2.75, 3.32, 0.35, 0.365, 'metal', NEGRO2);
  }

  // ---------- upper storey: continuous barred window band ----------
  ventana('frente', 1.6, 3.12, 3.68, 4.82, 2.3, { vidrio: VIDRIO, marco: NEGRO2, nx: 3, ny: 1 });
  ventana('frente', 3.2, 4.72, 3.68, 4.82, 2.3, { vidrio: VIDRIO, marco: NEGRO2, nx: 3, ny: 1 });
  caja(1.5, 4.8, 3.56, 3.66, 2.2, 2.3, 'concreto', GRIS);
  for (let i = 0; i <= 24; i++) {
    const x = 1.6 + i * 0.129;
    caja(x, x + 0.014, 3.64, 4.86, 2.2, 2.215, 'metal', NEGRO);
  }
  for (const y of [3.66, 4.05, 4.45, 4.84])
    caja(1.58, 4.74, y, y + 0.018, 2.2, 2.3, 'metal', NEGRO);

  // set back left window
  ventana('frente', 0.2, 1.38, 3.35, 4.45, 3.4, { vidrio: VIDRIO, marco: NEGRO2, nx: 3, ny: 2 });
  caja(0.15, 1.43, 3.25, 3.34, 3.32, 3.4, 'concreto', GRIS);

  // ---------- main tiled gable roof ----------
  tejas(1.5, 4.8, 5.0, 1.9, 5.85, 5.9);
  tejas(1.5, 4.8, 5.05, 9.2, 5.85, 5.9);
  caja(1.5, 4.8, 5.82, 6.0, 5.8, 6.0, 'liso', TEJA2);
  caja(1.5, 4.8, 4.93, 5.01, 1.9, 2.32, 'liso', 0x5a4038);
  for (const x of [1.5, 4.8]) {
    hastial(x, 4.95, 2.3, 5.085, 5.9, 5.85, BLANCO);
    hastial(x, 4.95, 5.9, 5.85, 9.1, 5.07, BLANCO);
  }
  // lower left roof
  tejas(0, 1.5, 4.7, 3.05, 5.35, 6.1);
  tejas(0, 1.5, 4.75, 9.2, 5.35, 6.1);
  caja(0, 1.5, 5.32, 5.46, 6.0, 6.2, 'liso', TEJA2);
  caja(0, 1.5, 4.63, 4.71, 3.05, 3.42, 'liso', 0x5a4038);
  hastial(0, 4.65, 3.4, 4.775, 6.1, 5.35, BLANCO);
  hastial(0, 4.65, 6.1, 5.35, 9.1, 4.77, BLANCO);

  // ---------- right side: short glazed return, then blank wall ----------
  pano('der', 2.45, 3.35, 3.7, 4.8, 4.8, 'vidrio', VIDRIO);

  // ---------- back ----------
  ventana('fondo', 0.3, 1.3, 3.3, 4.3, 9.1, { vidrio: VIDRIO, marco: NEGRO2, nx: 2, saliente: 0.05 });
  ventana('fondo', 2.0, 3.1, 3.4, 4.6, 9.1, { vidrio: VIDRIO, marco: NEGRO2, nx: 2, saliente: 0.05 });
  ventana('fondo', 3.4, 4.5, 3.4, 4.6, 9.1, { vidrio: VIDRIO, marco: NEGRO2, nx: 2, saliente: 0.05 });
  ventana('fondo', 2.0, 3.4, 0.9, 2.2, 9.1, { vidrio: VIDRIO, marco: NEGRO2, nx: 2, saliente: 0.05 });
  caja(0.4, 1.3, 0, 2.1, 9.08, 9.15, 'metal', NEGRO2);
}
