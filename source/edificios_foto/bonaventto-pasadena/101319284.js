export const medidas = { ancho: 12.0, fondo: 27.3, alto: 16.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8684c, LAD2 = 0x91543d, LADS = 0x9e6249;
  const CON = 0xc9c1b2, CON2 = 0xb3aca0, PUERTA = 0x46332d, LAMA = 0x5b443c;
  const VID = 0x54626a, MARCO = 0xc4c4be, HIERRO = 0x39332f;
  const W = 12, B = 3.1, H = 2.7, N = 4, T = B + H * N, ZB = 23;

  // ---------- main volumes ----------
  caja(0, 5.9, 0, B, 0.6, 27.3, 'ladrillo', LAD);
  caja(5.9, 7.6, 0, B, 1.9, 27.3, 'ladrillo', LAD);
  caja(7.6, W, 0, B, 0.6, 27.3, 'ladrillo', LAD);
  caja(0, W, B, T, 0.5, ZB, 'ladrillo', LADS);

  // ---------- upper front skin, with recessed balcony doors ----------
  const puertas = [[4.15, 5.75], [6.55, 8.15]];
  caja(0, 4.15, B, T, 0, 0.5, 'ladrillo', LAD);
  caja(5.75, 6.55, B, T, 0, 0.5, 'ladrillo', LAD);
  caja(8.15, W, B, T, 0, 0.5, 'ladrillo', LAD);
  for (const [a, b] of puertas) {
    for (let i = 0; i < N; i++) {
      const y = B + i * H;
      caja(a, b, y + 2.3, y + H, 0, 0.5, 'ladrillo', LAD);
    }
  }
  // soldier course at the bottom edge of the overhang
  caja(0, W, B - 0.12, B + 0.2, -0.04, 0.6, 'ladrillo', LAD2);

  // ---------- upper floors ----------
  const balcones = [[3.85, 6.02], [6.28, 8.45]];
  for (let i = 0; i < N; i++) {
    const y = B + i * H;
    for (const [a, b] of [[1.15, 3.2], [9.1, 11.05]]) {
      caja(a - 0.1, b + 0.1, y + 0.72, y + 0.9, -0.06, 0.02, 'ladrillo', LAD2);
      caja(a - 0.1, b + 0.1, y + 2.25, y + 2.45, -0.03, 0.02, 'ladrillo', LAD2);
      ventana('frente', a, b, y + 0.9, y + 2.25, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
    for (let k = 0; k < 2; k++) {
      const [pa, pb] = puertas[k];
      const [a, b] = balcones[k];
      ventana('frente', pa, pb, y + 0.08, y + 2.3, 0.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      // concrete balcony tray with sloped lower lip
      const y0 = y - 0.32, y1 = y + 0.12, yl = y - 0.1, zf = -0.9;
      caja(a, b, yl, y1, zf, 0.02, 'concreto', CON);
      cuad([a, yl, zf], [b, yl, zf], [b, y0, -0.62], [a, y0, -0.62], 'concreto', CON);
      cuad([a, y0, -0.62], [b, y0, -0.62], [b, y0, 0], [a, y0, 0], 'concreto', CON2);
      for (const x of [a, b]) {
        cuad([x, yl, zf], [x, y0, -0.62], [x, y0, 0], [x, yl, 0], 'concreto', CON2);
      }
      baranda('frente', a + 0.05, b - 0.05, y1, zf + 0.06, {alto: 0.9, color: HIERRO, cada: 0.14});
      baranda('izq', zf + 0.06, 0, y1, a + 0.05, {alto: 0.9, color: HIERRO, cada: 0.16});
      baranda('der', zf + 0.06, 0, y1, b - 0.05, {alto: 0.9, color: HIERRO, cada: 0.16});
      // flower pots on the ledge
      if ((i + k) % 2 === 0) {
        for (let m = 0; m < 3; m++) {
          const px = a + 0.3 + m * 0.6;
          caja(px, px + 0.3, y1, y1 + 0.22, zf + 0.14, zf + 0.38, 'liso', 0x8a4f38);
          caja(px - 0.04, px + 0.34, y1 + 0.22, y1 + 0.5, zf + 0.12, zf + 0.42, 'liso', 0x4b6237);
        }
      }
    }
  }

  // ---------- ground floor ----------
  const garaje = (a, b) => {
    const alto = 2.92, n = 17, mid = (a + b) / 2;
    pano('frente', a, b, 0, alto, 0.58, 'metal', PUERTA);
    for (let i = 0; i < n; i++) {
      const y = 0.1 + i * (alto - 0.12) / n;
      caja(a + 0.06, mid - 0.04, y, y + 0.105, 0.5, 0.59, 'metal', LAMA);
      caja(mid + 0.04, b - 0.06, y, y + 0.105, 0.5, 0.59, 'metal', LAMA);
    }
    for (const x of [a, mid - 0.05, b - 0.1]) {
      caja(x, x + 0.1, 0, alto, 0.47, 0.6, 'metal', PUERTA);
    }
    caja(mid + 0.12, mid + 0.3, 1.2, 1.45, 0.45, 0.52, 'metal', 0xb9b2a4);
  };
  garaje(0.4, 3.85);
  garaje(7.95, 11.6);
  // brick piers
  for (const [a, b] of [[0, 0.4], [3.85, 4.1], [5.65, 5.9], [7.6, 7.95], [11.6, W]]) {
    caja(a, b, 0, B, 0.3, 0.62, 'ladrillo', LAD);
  }
  // window beside the entrance
  caja(4.1, 5.65, 0, 0.72, 0.3, 0.62, 'ladrillo', LAD);
  caja(4.1, 5.65, 0.72, 0.82, 0.24, 0.62, 'concreto', CON);
  caja(4.1, 5.65, 2.75, B, 0.3, 0.62, 'ladrillo', LAD);
  ventana('frente', 4.12, 5.63, 0.82, 2.75, 0.42, {vidrio: 0x6b777b, marco: 0xe0ded6, nx: 2, ny: 2});
  caja(4.1, 5.65, 0.82, 2.75, 0.43, 0.62, 'liso', 0x8c8a84);

  // recessed entrance
  caja(5.9, 7.6, 0, 0.16, 0.3, 1.92, 'concreto', CON2);
  caja(5.9, 7.6, 0.16, 0.32, 0.75, 1.92, 'concreto', CON2);
  ventana('frente', 6.15, 7.35, 0.32, 2.6, 1.9, {vidrio: 0x3d474b, marco: 0x4a3830, nx: 2, ny: 1});
  baranda('izq', 0.4, 1.8, 0.32, 6.0, {alto: 0.85, color: HIERRO, cada: 0.2});

  // brick planter against the facade
  caja(4.0, 5.85, 0, 0.5, -0.95, 0.32, 'ladrillo', LAD2);
  caja(3.96, 5.89, 0.5, 0.57, -0.99, 0.3, 'ladrillo', LAD);
  caja(4.12, 5.73, 0.55, 0.82, -0.82, 0.12, 'liso', 0x4f6e32);
  caja(4.3, 4.75, 0.8, 1.05, -0.5, 0, 'liso', 0x3d5a2c);
  caja(5.1, 5.5, 0.8, 1.0, -0.6, -0.1, 'liso', 0x587739);

  // lamp arm and camera above the left garage
  caja(0.5, 0.62, 3.22, 3.36, -0.1, 0.02, 'metal', HIERRO);
  caja(0.54, 0.6, 3.27, 3.33, -0.9, -0.05, 'metal', HIERRO);
  caja(0.44, 0.7, 3.24, 3.4, -1.1, -0.85, 'metal', HIERRO);
  caja(1.5, 1.68, 2.82, 2.99, -0.02, 0.2, 'liso', 0xe4e4e0);

  // downpipe at the left joint
  caja(0.03, 0.12, B + 0.2, T, -0.08, 0.02, 'metal', 0x8b7468);

  // ---------- roof ----------
  techo(0.2, W - 0.2, 0.2, ZB - 0.2, T + 0.02, 'concreto', 0x8f8b83);
  const P = T + 0.65;
  caja(0, W, T, P, 0, 0.2, 'ladrillo', LAD);
  caja(0, W, T, P, ZB - 0.2, ZB, 'ladrillo', LADS);
  caja(0, 0.2, T, P, 0.2, ZB - 0.2, 'ladrillo', LADS);
  caja(W - 0.2, W, T, P, 0.2, ZB - 0.2, 'ladrillo', LADS);
  caja(0, W, P, P + 0.1, -0.05, 0.25, 'concreto', CON);
  caja(0, W, P, P + 0.1, ZB - 0.25, ZB, 'concreto', CON);
  caja(0, 0.25, P, P + 0.1, 0.25, ZB - 0.25, 'concreto', CON);
  caja(W - 0.25, W, P, P + 0.1, 0.25, ZB - 0.25, 'concreto', CON);
  // stair and lift head, set back from the street
  caja(4.5, 7.6, T, 16.35, 9, 14, 'ladrillo', LADS);
  caja(4.4, 7.7, 16.35, 16.5, 8.9, 14.1, 'concreto', CON2);
  pano('frente', 5.6, 6.5, T + 0.05, T + 2.1, 8.98, 'metal', 0x5c5a57);
  ventana('fondo', 5.3, 6.8, T + 1.2, T + 2.0, 14, {vidrio: VID, marco: MARCO, nx: 2});
  // skylights
  for (const z of [5, 17.5]) {
    caja(2, 3.6, T, T + 0.35, z, z + 1.8, 'concreto', CON2);
    techo(2.1, 3.5, z + 0.1, z + 1.7, T + 0.37, 'vidrio', VID);
  }

  // ---------- rear ----------
  for (let i = 0; i < N; i++) {
    const y = B + i * H;
    rejilla(0.6, 11.4, y + 0.9, y + 2.25, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
      caja(a0 - 0.08, a1 + 0.08, y0 - 0.15, y0, ZB - 0.02, ZB + 0.06, 'ladrillo', LAD2);
    }, {margenX: 0.4, margenY: 0});
  }
  // rear terrace over the ground floor
  techo(0.15, W - 0.15, ZB, 27.15, B + 0.02, 'concreto', 0x99948a);
  caja(0, W, B, B + 0.9, 27.1, 27.3, 'ladrillo', LADS);
  caja(0, 0.2, B, B + 0.9, ZB, 27.1, 'ladrillo', LADS);
  caja(W - 0.2, W, B, B + 0.9, ZB, 27.1, 'ladrillo', LADS);
  ventana('fondo', 1.5, 4.5, 0.9, 2.3, 27.24, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.05});
  ventana('fondo', 7.5, 10.5, 0.9, 2.3, 27.24, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.05});
}
