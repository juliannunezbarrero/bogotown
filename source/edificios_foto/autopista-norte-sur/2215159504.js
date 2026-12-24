export const medidas = { ancho: 7.2, fondo: 22.2, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa94b4c, BAJO = 0x853637, FRENTE = 0x8c3b3a, OSC = 0x642a2a;
  const TEJA = 0x7a4a3c, TEJA2 = 0x99604b, ALERO = 0x3d302c, MARCO = 0x4a2f2b, REJA = 0x4d2526;
  const VID = 0x8f9a9d, OX = 0x6b3a32, GRIS = 0x8d8a85;
  const X = 7.0;

  // ---------- single-storey shop at the front (z 0 .. 3.4) ----------
  caja(0.03, 3.9, 0, 3.5, 0.12, 3.4, 'liso', FRENTE);
  caja(3.9, 4.7, 0, 3.7, 0, 3.4, 'liso', FRENTE);
  caja(4.7, 6.1, 0, 2.25, 0.9, 3.4, 'liso', 0xc9c6c0);
  caja(4.7, X, 2.25, 3.7, 0, 3.4, 'liso', FRENTE);
  caja(6.55, X, 0, 2.25, 0, 0.75, 'liso', FRENTE);
  caja(6.1, X, 0, 2.25, 3.05, 3.4, 'liso', FRENTE);
  caja(4.7, 6.97, 0, 0.1, 0.05, 3.1, 'concreto', 0x99948c);
  pano('izq', 0.12, 3.4, 0, 3.3, 0.02, 'ladrillo', 0x9a5a42);
  techo(0.1, 3.9, 0.3, 3.4, 3.52, 'concreto', 0x7d7069);
  techo(3.9, 6.8, 0.3, 3.4, 3.72, 'concreto', 0x7d7069);
  // darker plinth
  caja(0.03, 3.9, 0, 0.55, 0.08, 0.13, 'liso', 0x763030);
  // lintel band
  caja(0.03, 3.9, 2.3, 2.42, 0.06, 0.13, 'liso', 0x7a3131);
  caja(3.9, X + 0.04, 2.3, 2.42, -0.04, 0.05, 'liso', 0x7a3131);

  // two shuttered windows on the left
  const persiana = (a0, a1, y0, y1, p, n) => {
    caja(a0, a1, y0, y1, p - 0.03, p + 0.02, 'metal', OX);
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) caja(a0, a1, y0 + i * h, y0 + i * h + 0.025, p - 0.05, p - 0.02, 'metal', 0x4b2925);
  };
  persiana(0.45, 1.4, 0.8, 2.05, 0.12, 9);
  persiana(2.1, 3.15, 0.8, 2.05, 0.12, 9);

  // front opening: folded shutter + glazed recess
  caja(4.7, 5.55, 0, 2.25, 0, 0.1, 'metal', OX);
  for (let i = 0; i < 11; i++) caja(4.7, 5.55, 0.1 + i * 0.2, 0.13 + i * 0.2, -0.025, 0.01, 'metal', 0x4b2925);
  ventana('frente', 5.6, 6.08, 0.15, 2.15, 0.9, {vidrio: 0x7f8a8e, marco: 0xd8d6d0, nx: 1, ny: 2});
  caja(5.55, 5.61, 0, 2.25, 0, 0.12, 'metal', 0xb9b5ae);
  // side opening: counter, red stripe, dark glass
  pano('der', 0.9, 3.05, 0.1, 1.0, 6.11, 'liso', 0x8f9194);
  pano('der', 0.9, 3.05, 1.0, 1.2, 6.115, 'liso', 0xb02a34);
  ventana('der', 0.95, 3.0, 1.22, 2.2, 6.1, {vidrio: 0x353b3e, marco: 0x55504c, nx: 2, ny: 1});
  caja(6.93, 7.03, 0.1, 2.25, 0.75, 0.82, 'metal', 0xb9b5ae);
  caja(6.93, 7.03, 0.1, 2.25, 2.98, 3.05, 'metal', 0xd0ccc4);
  caja(6.93, 7.03, 2.18, 2.25, 0.75, 3.05, 'metal', 0xb9b5ae);

  // illuminated signs wrapping the corner
  caja(4.1, 6.8, 2.8, 3.52, -0.14, 0.02, 'metal', 0xd9d9d9);
  aviso('frente', 4.14, 6.72, 2.84, 3.48, -0.15, 'envia', {fondo: 0xc3222f, tinta: 0xffffff});
  caja(6.72, 7.13, 2.8, 3.52, -0.14, 0.2, 'metal', 0xe6e6e4);
  caja(6.95, 7.13, 2.8, 3.52, 0.2, 3.15, 'metal', 0xd9d9d9);
  aviso('der', 0.24, 3.11, 2.84, 3.48, 7.14, 'envia', {fondo: 0xc3222f, tinta: 0xffffff});
  caja(6.98, 7.05, 2.45, 2.7, 0.35, 1.45, 'metal', 0x24443a);
  aviso('der', 0.37, 1.43, 2.47, 2.68, 7.06, 'CAMINO DEL PRADO', {fondo: 0x24443a, tinta: 0xffffff});

  // tile coping around the shop
  caja(0.03, 3.9, 3.46, 3.53, -0.06, 0.4, 'liso', ALERO);
  inclinado(0.03, 3.9, 3.54, -0.08, 3.68, 0.4, 'liso', TEJA);
  pano('fondo', 0.03, 3.9, 3.5, 3.68, 0.4, 'liso', TEJA);
  caja(3.9, 7.15, 3.66, 3.73, -0.16, 0.4, 'liso', ALERO);
  inclinado(3.9, 7.15, 3.74, -0.18, 3.88, 0.4, 'liso', TEJA);
  pano('fondo', 3.9, 7.15, 3.7, 3.88, 0.4, 'liso', TEJA);
  caja(6.65, 7.15, 3.66, 3.73, 0.4, 3.4, 'liso', ALERO);
  cuad([7.18, 3.74, -0.16], [7.18, 3.74, 3.4], [6.65, 3.88, 3.4], [6.65, 3.88, -0.16], 'liso', TEJA);
  for (let i = 0; i < 16; i++) {
    const x = 0.08 + i * 0.24;
    caja(x, x + 0.12, 3.5, 3.6, -0.11, 0.05, 'liso', TEJA2);
  }
  for (let i = 0; i < 13; i++) {
    const x = 3.95 + i * 0.245;
    caja(x, x + 0.12, 3.7, 3.8, -0.2, -0.02, 'liso', TEJA2);
  }
  for (let i = 0; i < 14; i++) {
    const z = -0.1 + i * 0.245;
    caja(7.0, 7.2, 3.7, 3.8, z, z + 0.12, 'liso', TEJA2);
  }

  // simplified graffiti
  const pinta = (x0, x1, y0, y1, c) => pano('frente', x0, x1, y0, y1, x0 < 3.9 ? 0.07 : -0.012, 'liso', c);
  pinta(3.3, 3.42, 0.1, 1.0, 0x2f6b55);
  pinta(3.46, 3.6, 0.1, 1.2, 0xe4ded2);
  pinta(3.64, 3.8, 0.1, 0.9, 0x201d1d);
  caja(3.28, 3.82, 0.1, 1.2, 0.075, 0.13, 'liso', 0x7c3434);
  pinta(3.95, 4.08, 0.1, 1.15, 0xe4ded2);
  pinta(4.12, 4.28, 0.1, 0.95, 0x2f6b55);
  pinta(4.32, 4.42, 0.1, 0.75, 0x201d1d);
  for (let i = 0; i < 7; i++) {
    const a = 0.3 + i * 0.4;
    cuad([a, 0.3, 0.07], [a + 0.05, 0.3, 0.07], [a + 0.32, 0.5, 0.07], [a + 0.27, 0.5, 0.07], 'liso', 0xc99a94);
  }
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
    const P = (r, t) => [7.012, 0.85 + r * 1.3 * Math.sin(t), 0.38 + r * Math.cos(t)];
    cuad(P(0.27, a), P(0.27, b), P(0.22, b), P(0.22, a), 'liso', 0xd9a7a0);
  }

  // ---------- two-storey house (z 3.4 .. 15.5) with light well on the left ----------
  const cuerpo = (x0, z0, z1) => {
    caja(x0, X, 0, 3.0, z0, z1, 'liso', BAJO);
    caja(x0, X, 3.0, 5.2, z0, z1, 'liso', ROJO);
  };
  cuerpo(0.03, 3.4, 7.9);
  cuerpo(3.3, 7.9, 9.8);
  cuerpo(0.1, 9.8, 15.5);
  caja(6.95, 7.03, 0, 0.45, 3.4, 13.0, 'liso', 0x743031);
  caja(6.95, 7.04, 2.95, 3.03, 3.4, 15.5, 'liso', 0x7a3334);

  const ZR = 9.0, YR = 6.3;
  const h = z => z <= ZR ? 5.2 + 1.1 * (z - 3.4) / 5.6 : YR - 1.1 * (z - ZR) / 6.5;
  // gable ends
  cuad([X, 5.2, 3.4], [X, 5.2, 15.5], [X, YR, ZR], [X, h(6), 6], 'liso', ROJO);
  cuad([0.03, 5.2, 3.4], [0.03, 5.2, 7.9], [0.03, h(7.9), 7.9], [0.03, h(5.6), 5.6], 'liso', ROJO);
  cuad([0.1, 5.2, 9.8], [0.1, 5.2, 15.5], [0.1, h(12.6), 12.6], [0.1, h(9.8), 9.8], 'liso', ROJO);
  cuad([3.3, 5.2, 7.9], [3.3, 5.2, 9.8], [3.3, h(9.8), 9.8], [3.3, h(7.9), 7.9], 'liso', ROJO);
  cuad([3.3, h(9.8), 9.8], [3.3, h(7.9), 7.9], [3.3, YR, ZR], [3.3, h(9.4), 9.4], 'liso', ROJO);
  pano('fondo', 0.03, 3.3, 5.2, h(7.9), 7.9, 'liso', ROJO);
  pano('frente', 0.1, 3.3, 5.2, h(9.8), 9.8, 'liso', ROJO);

  // sloped tile planes with raised tile rows
  const falda = (x0, x1, z0, y0, z1, y1) => {
    const e = 0.07;
    cuad([x0, y0 + e, z0], [x1, y0 + e, z0], [x1, y1 + e, z1], [x0, y1 + e, z1], 'liso', TEJA);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', ALERO);
    cuad([x1, y0 - 0.06, z0], [x1, y0 + e, z0], [x1, y1 + e, z1], [x1, y1 - 0.06, z1], 'liso', ALERO);
    cuad([x0, y0, z0], [x0, y0 + e, z0], [x0, y1 + e, z1], [x0, y1, z1], 'liso', ALERO);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0 + e, z0], [x0, y0 + e, z0], 'liso', ALERO);
    cuad([x0, y1, z1], [x1, y1, z1], [x1, y1 + e, z1], [x0, y1 + e, z1], 'liso', ALERO);
    const n = Math.max(1, Math.floor((x1 - x0) / 0.28)), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + w * 0.2, b = a + w * 0.6, m = (a + b) / 2;
      const p = y0 + e, q = y1 + e, t = 0.06;
      cuad([a, p, z0], [m, p + t, z0], [m, q + t, z1], [a, q, z1], 'liso', TEJA2);
      cuad([m, p + t, z0], [b, p, z0], [b, q, z1], [m, q + t, z1], 'liso', TEJA2);
    }
  };
  falda(0.03, 3.3, 3.0, h(3.0), 7.9, h(7.9));
  falda(3.3, 7.2, 3.0, h(3.0), ZR, YR);
  falda(3.3, 7.2, 15.5, h(15.5), ZR, YR);
  falda(0.1, 3.3, 15.5, h(15.5), 9.8, h(9.8));
  caja(3.3, 7.2, YR + 0.02, YR + 0.16, ZR - 0.1, ZR + 0.1, 'liso', TEJA2);
  // exposed rafter tails under the gable verge
  for (let i = 0; i < 12; i++) {
    const z = 9.5 + i * 0.4;
    caja(6.98, 7.18, h(z) - 0.12, h(z) - 0.01, z, z + 0.1, 'liso', 0xc9b9a8);
  }

  // upper front windows, set back above the shop
  ventana('frente', 0.7, 2.9, 4.05, 4.95, 3.4, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  ventana('frente', 3.8, 6.3, 4.05, 4.95, 3.4, {vidrio: VID, marco: MARCO, nx: 4, ny: 1});
  caja(6.7, 7.03, 3.7, 5.2, 3.34, 3.6, 'liso', 0x9b4344);

  // side windows, both floors
  const enrejada = (a0, a1, y0, y1, n, tapa) => {
    ventana('der', a0, a1, y0, y1, X, {vidrio: 0xa3a9a8, marco: MARCO, nx: 3, ny: 1});
    for (let i = 1; i < n; i++) {
      const z = a0 + (a1 - a0) * i / n;
      caja(6.99, 7.09, y0, y1, z - 0.012, z + 0.012, 'metal', REJA);
    }
    if (tapa) {
      caja(6.99, 7.1, y1 - 0.38, y1 - 0.34, a0, a1, 'metal', REJA);
      caja(6.99, 7.1, y0 + 0.3, y0 + 0.33, a0, a1, 'metal', REJA);
    }
    caja(6.98, 7.12, y0 - 0.08, y0, a0 - 0.06, a1 + 0.06, 'liso', OSC);
  };
  enrejada(4.5, 6.8, 3.65, 4.85, 12, false);
  enrejada(9.1, 11.5, 3.65, 4.8, 12, false);
  enrejada(4.8, 7.1, 1.1, 2.3, 14, true);
  enrejada(9.5, 12.0, 1.1, 2.3, 14, true);

  // wide brown entrance gate
  caja(6.96, 7.06, 0, 2.45, 13.05, 15.2, 'metal', 0x4c2b25);
  for (let i = 0; i < 12; i++) {
    const z = 13.1 + i * 0.175;
    caja(7.03, 7.085, 0.08, 2.38, z, z + 0.11, 'metal', 0x65392f);
  }
  caja(6.98, 7.16, 0, 0.12, 12.95, 15.25, 'concreto', GRIS);

  // dividing pier and chimney
  caja(6.9, 7.1, 0, 5.6, 15.3, 15.55, 'liso', 0x94403f);
  caja(6.0, 7.08, 4.9, 6.65, 14.2, 15.5, 'liso', 0x9c4242);
  caja(5.92, 7.16, 6.62, 6.74, 14.12, 15.58, 'liso', 0x7a3334);
  caja(6.2, 6.9, 6.74, 6.87, 14.45, 15.25, 'liso', ALERO);

  // light-well windows
  ventana('izq', 8.3, 9.4, 1.0, 2.1, 3.3, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 8.3, 9.4, 3.7, 4.8, 3.3, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- rear volume: upper floor over a recessed porch ----------
  caja(0.1, 6.1, 0, 2.7, 15.5, 19.9, 'liso', BAJO);
  caja(0.1, X, 0, 2.7, 19.9, 22.0, 'liso', BAJO);
  caja(0.1, X, 2.7, 4.9, 15.5, 22.0, 'liso', ROJO);
  caja(6.9, 7.04, 2.66, 2.78, 15.5, 22.0, 'liso', 0x7a3334);
  for (const x of [0.1, X])
    cuad([x, 4.9, 15.5], [x, 5.6, 15.5], [x, 6.05, 17.3], [x, 4.9, 22.0], 'liso', ROJO);
  pano('frente', 0.1, X, 4.9, 5.6, 15.5, 'liso', ROJO);
  falda(0.1, 7.2, 15.5, 5.6, 17.3, 6.05);
  falda(0.1, 7.2, 22.18, 4.87, 17.3, 6.05);
  caja(0.1, 7.2, 6.07, 6.2, 17.2, 17.4, 'liso', TEJA2);
  for (let i = 0; i < 11; i++) {
    const z = 17.6 + i * 0.4, y = 6.05 - 1.18 * (z - 17.3) / 4.88;
    caja(6.98, 7.18, y - 0.13, y - 0.01, z, z + 0.1, 'liso', 0xc9b9a8);
  }

  // porch: barred window, door, low wall with railing
  ventana('der', 17.3, 19.4, 0.9, 2.3, 6.1, {vidrio: 0x687276, marco: MARCO, nx: 4, ny: 2});
  caja(6.05, 6.16, 0, 2.2, 15.9, 16.85, 'metal', 0x4c2b25);
  caja(6.1, 7.0, 0, 0.1, 15.5, 19.9, 'concreto', GRIS);
  caja(6.86, 7.0, 0, 0.5, 16.8, 19.9, 'liso', BAJO);
  baranda('der', 16.8, 19.9, 0.5, 6.93, {alto: 0.95, color: 0x7b3234, cada: 0.16});
  baranda('der', 15.6, 16.8, 0.1, 6.93, {alto: 1.35, color: 0x7b3234, cada: 0.14});
  caja(6.84, 7.02, 0, 1.55, 16.72, 16.86, 'liso', BAJO);

  // last ground-floor bay: brown metal door
  caja(6.97, 7.05, 0, 2.35, 20.2, 21.7, 'metal', 0x54342b);
  for (let i = 0; i < 8; i++)
    caja(7.03, 7.08, 0.08, 2.28, 20.26 + i * 0.18, 20.36 + i * 0.18, 'metal', 0x65392f);

  // back facade (inferred)
  rejilla(0.5, 6.6, 3.45, 4.7, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 22.0, {vidrio: VID, marco: MARCO, nx: 3});
  }, {margenX: 0.6, margenY: 0.05});
  ventana('fondo', 1.1, 3.0, 1.0, 2.2, 22.0, {vidrio: VID, marco: MARCO, nx: 3});
  caja(4.6, 5.5, 0, 2.15, 21.96, 22.06, 'metal', 0x4c2b25);
}
