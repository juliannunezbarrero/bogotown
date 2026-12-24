export const medidas = { ancho: 26.5, fondo: 22.4, alto: 25.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 26.4, D = 22.4;
  const GRIS = 0xb9bac1, JUNTA = 0x85868d, SOFITO = 0x74777a, BLANCO = 0xd3d5d8;
  const MAD = 0x7d5748, MADOSC = 0x38251f, MADMED = 0x5f4137;
  const VID = 0x9cc3d3, OSC = 0x20262b, MARCO = 0xc3c7ca;
  const ESM = 0xaebdbe, CLARO = 0x4d5a5e;
  const S = 7.7, ZB = 1.7, ZG = 2.5, ZR = 6, PISO = 2.78, CAP = 21.8;
  const PB = 4.3, CX = 12.9, R = 1.7, ZP = 0.15;

  // ---------- helpers ----------
  const soff = (x0, x1, z0, z1, y, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // vertical timber battens on a front plane, interrupted by holes [x0,x1,y0,y1]
  function listones(a0, a1, y0, y1, p, holes) {
    const n = Math.round((a1 - a0) / 0.19), st = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const x = a0 + i * st + st * 0.2, x2 = x + st * 0.6;
      const hs = holes.filter(h => x2 > h[0] && x < h[1]).sort((a, b) => a[2] - b[2]);
      let y = y0;
      for (const h of hs) {
        if (h[2] - y > 0.05) caja(x, x2, y, h[2], p - 0.06, p, 'liso', MAD);
        y = h[3];
      }
      if (y1 - y > 0.05) caja(x, x2, y, y1, p - 0.06, p, 'liso', MAD);
    }
  }
  // flat battens on side planes
  function listonesLado(cara, a0, a1, y0, y1, p) {
    const n = Math.max(1, Math.round((a1 - a0) / 0.19)), st = (a1 - a0) / n;
    for (let i = 0; i < n; i++)
      pano(cara, a0 + (i + 0.2) * st, a0 + (i + 0.8) * st, y0, y1, p, 'liso', MAD);
  }

  // ---------- base volumes ----------
  caja(0, 6.8, 0, S, ZB, D, 'liso', MADOSC);
  caja(19.9, W, 0, S, ZB, D, 'liso', MADOSC);
  caja(6.8, 10, 0, S, 2.6, D, 'liso', MADMED);
  caja(16.15, 19.9, 0, S, 2.6, D, 'liso', MADMED);
  caja(10, 16.15, 0, S, ZR, D, 'liso', MADMED);
  // entrance piers
  caja(9.5, 10, 0, S, ZB, 2.6, 'liso', MADOSC);
  caja(16.15, 16.8, 0, S, ZB, 2.6, 'liso', MADOSC);
  // plinths below the glazed bays
  caja(6.8, 9.5, 0, 1.2, ZB, 2.6, 'liso', MADOSC);
  caja(16.8, 19.9, 0, 1.2, ZB, 2.6, 'liso', MADOSC);
  caja(6.8, 9.5, 1.14, 1.24, ZB - 0.12, 2.6, 'liso', 0x2c2d2f);
  caja(16.8, 19.9, 1.14, 1.24, ZB - 0.12, 2.6, 'liso', 0x2c2d2f);

  // ---------- timber cladding ----------
  const izqH = [[1.5, 3.4, 5.45, 7.1], [1.4, 4.9, 1.3, 4.65]];
  const derH = [[23, 24.9, 5.45, 7.1], [21.5, 25, 1.3, 4.65]];
  listones(0, 6.8, 0, S, ZB, izqH);
  listones(19.9, W, 0, S, ZB, derH);
  listones(6.8, 9.5, 0, 1.14, ZB, []);
  listones(16.8, 19.9, 0, 1.14, ZB, []);
  listones(9.5, 10, 0, PB, ZB, []);
  listones(16.15, 16.8, 0, PB, ZB, []);
  listonesLado('der', ZB, 7, 0, S, W + 0.02);
  listonesLado('izq', ZB, 5, 0, S, 0 - 0.0 + 0);
  listonesLado('der', ZB, ZR, 0, PB, 10.02);
  listonesLado('izq', ZB, ZR, 0, PB, 16.13);
  for (const h of izqH.concat(derH)) {
    const grande = h[1] - h[0] > 2.5;
    ventana('frente', h[0], h[1], h[2], h[3], ZB - 0.02,
      { vidrio: grande ? 0x567078 : 0x93b4c0, marco: MARCO, grosor: 0.07, saliente: 0.08, nx: grande ? 2 : 1, ny: 1 });
  }
  // small wall lights
  caja(5.6, 5.75, 2.25, 2.5, ZB - 0.14, ZB, 'metal', 0x222222);
  caja(20.75, 20.9, 2.25, 2.5, ZB - 0.14, ZB, 'metal', 0x222222);

  // ---------- folded glazed bays ----------
  function vidriera(xa, za, xb, zb) {
    const q = (y0, y1, c) =>
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'vidrio', c);
    q(1.24, 5, ESM);
    q(5, S, CLARO);
  }
  vidriera(6.8, ZB + 0.03, 8.2, ZG);
  vidriera(8.2, ZG, 9.5, ZG);
  vidriera(16.8, ZG, 18.6, ZG);
  vidriera(18.6, ZG, 19.9, ZB + 0.03);
  function herrajes(a0, a1, puerta) {
    caja(a0, a1, 1.24, 1.32, ZG - 0.05, 2.6, 'metal', MARCO);
    caja(a0, a1, 3.55, 3.61, ZG - 0.04, 2.6, 'metal', MARCO);
    caja(a0, a1, 4.98, 5.02, ZG - 0.03, 2.6, 'metal', 0x8c989a);
    for (const x of [a0, puerta, a1 - 0.04])
      caja(x, x + 0.04, 1.24, S, ZG - 0.04, 2.6, 'metal', 0x8b9698);
    caja(puerta - 0.14, puerta - 0.1, 1.5, 3.4, ZG - 0.09, 2.6, 'metal', 0xd7dadb);
    caja(puerta + 0.14, puerta + 0.18, 1.5, 3.4, ZG - 0.09, 2.6, 'metal', 0xd7dadb);
  }
  herrajes(8.2, 9.5, 8.95);
  herrajes(16.8, 18.6, 17.7);

  // ---------- entrance portal with barrel vault ----------
  const xi = CX - R, xd = CX + R, PX0 = 9.2, PX1 = 16.7;
  caja(PX0, xi, PB, S, ZP, ZR, 'liso', MADOSC);
  caja(xd, PX1, PB, S, ZP, ZR, 'liso', MADOSC);
  soff(PX0, xi, ZP, ZR, PB, MADMED);
  soff(xd, PX1, ZP, ZR, PB, MADMED);
  for (let x = PX0 + 0.1; x < PX1 - 0.1; x += 0.25) {
    if (x > xi - 0.12 && x < xd) continue;
    soff(x, x + 0.12, ZP, ZR, PB - 0.015, MAD);
  }
  const N = 32;
  for (let i = 0; i < N; i++) {
    const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
    const ax = CX + R * Math.cos(t0), ay = PB + R * Math.sin(t0);
    const bx = CX + R * Math.cos(t1), by = PB + R * Math.sin(t1);
    cuad([ax, ay, ZP], [bx, by, ZP], [bx, S, ZP], [ax, S, ZP], 'liso', MADOSC);
    cuad([ax, ay, ZP - 0.06], [bx, by, ZP - 0.06], [bx, by, ZR], [ax, ay, ZR], 'liso', i % 2 ? MADOSC : MAD);
  }
  // battens on the portal front, cut by the arch
  const np = 42, sp = (PX1 - PX0) / np;
  for (let i = 0; i < np; i++) {
    const x = PX0 + (i + 0.2) * sp, x2 = x + sp * 0.6;
    const d = Math.min(Math.abs(x - CX), Math.abs(x2 - CX));
    const yb = d < R ? PB + Math.sqrt(R * R - d * d) : PB;
    caja(x, x2, yb, S, ZP - 0.06, ZP, 'liso', MAD);
  }
  listonesLado('izq', ZP, ZG, PB, S, PX0 - 0.02);
  listonesLado('der', ZP, ZG, PB, S, PX1 + 0.02);
  // battens on the wall closing the vault
  for (let i = 0; i < 17; i++) {
    const x = xi + 0.05 + i * 0.2, d = Math.abs(x + 0.05 - CX);
    if (d < R) pano('frente', x, x + 0.11, PB, PB + Math.sqrt(R * R - d * d), ZR - 0.02, 'liso', MAD);
  }

  // ---------- entrance recess: stairs, lobby glass, garage ----------
  for (let i = 0; i < 6; i++)
    caja(10, 11.7, 0, 0.19 * (i + 1), 1.8 + i * 0.3, i === 5 ? ZR : 2.1 + i * 0.3, 'concreto', i % 2 ? 0xb9aca6 : 0xc5b8b2);
  caja(11.7, 11.85, 0, 1.25, 3.3, ZR, 'liso', MAD);
  cuad([11.85, 0, 1.8], [11.85, 0, 3.3], [11.85, 1.25, 3.3], [11.85, 0.45, 1.8], 'liso', 0xc5b8b2);
  cuad([11.7, 0, 1.8], [11.7, 0, 3.3], [11.7, 1.25, 3.3], [11.7, 0.45, 1.8], 'liso', 0xc5b8b2);
  cuad([11.7, 0.45, 1.8], [11.85, 0.45, 1.8], [11.85, 1.25, 3.3], [11.7, 1.25, 3.3], 'liso', 0xd0c5bf);
  cuad([11.7, 0, 1.8], [11.85, 0, 1.8], [11.85, 0.45, 1.8], [11.7, 0.45, 1.8], 'liso', 0xc5b8b2);
  baranda('der', 3.3, ZR, 1.25, 11.78, { alto: 0.8, color: 0xd0d3d4, cada: 0.25 });
  // lobby glazing
  ventana('frente', 10.1, 11.75, 1.16, 4.2, ZR - 0.02, { vidrio: 0x4b5a5d, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 11.9, 16.1, 1.95, 4.2, ZR - 0.02, { vidrio: 0x536468, marco: MARCO, nx: 2, ny: 1 });
  ventana('der', 3.7, 5.1, 1.16, 3.9, 10.03, { vidrio: 0x91a5a6, marco: MARCO, nx: 2, ny: 1 });
  // garage opening
  pano('frente', 11.85, 16.15, 0, 1.4, ZR - 0.03, 'liso', 0x111315);
  for (let i = 0; i < 12; i++)
    caja(12 + i * 0.35, 12.04 + i * 0.35, 0, 1.4, ZR - 0.07, ZR, 'metal', 0x30353a);
  caja(11.85, 16.15, 0.68, 0.73, ZR - 0.08, ZR, 'metal', 0x30353a);
  caja(11.85, 16.15, 1.4, 1.92, ZR - 0.25, ZR, 'liso', MADMED);
  // small dark lettering beside the entrance (illegible in the photos)
  [[3.15, 0.25], [2.97, 0.42], [2.81, 0.4]].forEach(l => {
    for (let k = 0; k < Math.round(l[1] / 0.08); k++)
      caja(10, 10.05, l[0], l[0] + 0.1, 2.35 + k * 0.08, 2.4 + k * 0.08, 'liso', 0x17120f);
  });

  // ---------- upper volumes ----------
  caja(0, W, S, CAP, 1.2, D, 'liso', GRIS);
  caja(5.1, 21.5, S, CAP, 0, 1.2, 'liso', GRIS);
  soff(0, 5.1, 1.2, ZB, S, SOFITO);
  soff(21.5, W, 1.2, ZB, S, SOFITO);
  soff(5.1, 21.5, 0, 2.6, S, SOFITO);
  for (let x = 6.7; x < 21; x += 1.6)
    if (x < PX0 - 0.1 || x > PX1) soff(x, x + 0.03, 0, ZG, S - 0.012, 0x53565a);
  soff(5.1, PX0, 1.2, 1.23, S - 0.012, 0x53565a);
  soff(PX1, 21.5, 1.2, 1.23, S - 0.012, 0x53565a);

  // curtain wall: 10 bays, five tall panes separated by narrow bands
  const gx0 = 5.32, gx1 = 21.28, gy0 = 8.45, gy1 = 21.72, bay = (gx1 - gx0) / 10;
  const tonos = [0x91bfd1, 0x9bc6d6, 0xa5ccd9];
  for (let f = 0; f < 5; f++) {
    const y0 = gy0 + f * PISO, y1 = f === 4 ? gy1 : y0 + 2.1;
    for (let i = 0; i < 10; i++) {
      const a = gx0 + i * bay;
      pano('frente', a, a + bay, y0, y1, -0.02, 'vidrio', tonos[(i * 2 + f) % 3]);
      if (f < 4) pano('frente', a, a + bay, y1, y0 + PISO, -0.02, 'vidrio', 0x88b3c4);
    }
    for (const y of f < 4 ? [y0, y1] : [y0]) {
      caja(gx0, gx1, y - 0.03, y + 0.05, -0.15, 0, 'metal', BLANCO);
      caja(gx0, gx1, y - 0.12, y - 0.03, -0.09, 0, 'metal', OSC);
    }
  }
  for (let i = 0; i <= 10; i++) {
    const x = gx0 + i * bay;
    caja(x - 0.022, x + 0.022, gy0, gy1, -0.06, 0, 'metal', 0x2d383e);
  }
  caja(5.1, 5.22, S, CAP, -0.12, 0, 'metal', BLANCO);
  caja(21.38, 21.5, S, CAP, -0.12, 0, 'metal', BLANCO);
  caja(gx0, gx1, gy1, CAP, -0.1, 0, 'metal', OSC);
  caja(5.1, 21.5, 8.12, 8.2, -0.1, 0, 'metal', OSC);
  caja(5.1, 21.5, S, 8.08, -0.06, 0, 'liso', BLANCO);
  for (let i = 1; i < 10; i++)
    pano('frente', gx0 + i * bay - 0.012, gx0 + i * bay + 0.012, S, 8.08, -0.07, 'liso', JUNTA);

  // side wings: one window per floor and panel joints
  for (const w of [[0, 5.1, 1.7, 3.6], [21.5, W, 22.8, 24.7]]) {
    for (let f = 0; f < 5; f++) {
      const y0 = 8.75 + f * PISO, y1 = y0 + 1.85;
      ventana('frente', w[2], w[3], y0, y1, 1.19, { vidrio: VID, marco: 0xa2a6ab, grosor: 0.05, saliente: 0.04 });
      caja(w[2], w[3], y1 - 0.13, y1, 1.1, 1.2, 'metal', OSC);
      for (const y of [y0 - 0.06, y1 + 0.06])
        if (y < CAP) pano('frente', w[0], w[1], y - 0.013, y + 0.013, 1.185, 'liso', JUNTA);
      const top = f === 4 ? CAP : y0 + PISO - 0.06;
      for (const x of [w[2] - 0.05, w[3] + 0.05])
        pano('frente', x - 0.012, x + 0.012, y0 - 0.06, top, 1.185, 'liso', JUNTA);
    }
    for (const x of [w[2] - 0.05, w[3] + 0.05])
      pano('frente', x - 0.012, x + 0.012, S, 8.69, 1.185, 'liso', JUNTA);
  }

  // ---------- crown, flush with the curtain wall and overhanging the wings ----------
  caja(0, W, CAP, 22.3, -0.1, D, 'liso', GRIS);
  soff(0, 5.1, -0.1, 1.2, CAP, SOFITO);
  soff(21.5, W, -0.1, 1.2, CAP, SOFITO);
  caja(0, W, 22.3, 22.85, -0.1, 0.2, 'liso', GRIS);
  caja(0, W, 22.3, 22.85, D - 0.3, D, 'liso', GRIS);
  caja(0, 0.3, 22.3, 22.85, 0.2, D - 0.3, 'liso', GRIS);
  caja(W - 0.3, W, 22.3, 22.85, 0.2, D - 0.3, 'liso', GRIS);
  caja(0, W, 22.85, 22.9, -0.13, 0.22, 'metal', 0x8d9095);
  for (let i = 1; i < 17; i++)
    pano('frente', i * W / 17 - 0.012, i * W / 17 + 0.012, CAP, 22.85, -0.115, 'liso', JUNTA);
  techo(0.3, W - 0.3, 0.2, D - 0.3, 22.32, 'concreto', 0x85857f);

  // rooftop storey, set back
  caja(13.5, 26, 22.3, 24.95, 7.5, 20, 'liso', 0xaeafb2);
  caja(13.2, W, 24.95, 25.15, 7.1, 20.3, 'metal', 0x34373b);
  soff(13.2, W, 7.1, 20.3, 24.95, 0x4a4d50);
  for (let i = 0; i < 4; i++)
    ventana('frente', 14.2 + i * 2.9, 16.4 + i * 2.9, 23, 24.5, 7.49, { vidrio: 0x7899a5, marco: 0x55595d, nx: 2 });
  ventana('der', 8.5, 10.5, 23.1, 24.5, 26.01, { vidrio: 0x7899a5, marco: 0x55595d, nx: 2 });
  // roof machinery
  caja(3, 5.6, 22.3, 23.5, 12, 14.2, 'metal', 0x999d9f);
  caja(7, 9, 22.3, 23.3, 12, 14.2, 'metal', 0x8e9294);

  // ---------- side facades ----------
  for (let f = 0; f <= 5; f++) {
    const y = Math.min(S + 0.03 + f * PISO, CAP);
    pano('der', 1.2, D, y - 0.015, y + 0.015, W + 0.012, 'liso', JUNTA);
    pano('izq', 1.2, D, y - 0.015, y + 0.015, 0, 'liso', JUNTA);
  }
  for (let i = 1; i < 8; i++) {
    const z = 1.2 + i * 2.65;
    pano('der', z - 0.012, z + 0.012, S, CAP, W + 0.012, 'liso', JUNTA);
  }
  for (let f = 0; f < 5; f++)
    for (const z of [4.2, 12.2, 17.5])
      ventana('der', z, z + 1.8, 8.75 + f * PISO, 10.6 + f * PISO, W + 0.01, { vidrio: 0x85a9b7, marco: 0xa2a6ab, grosor: 0.05, saliente: 0.04 });

  // ---------- back facade ----------
  rejilla(1, 25.4, 8.45, 8.45 + 5 * PISO - 0.6, 7, 5, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.2, y0 + 2.05, D - 0.07, { vidrio: 0x85a9b7, marco: 0xa2a6ab, saliente: 0.06, nx: 2 });
  }, { margenX: 0.55, margenY: 0 });
  // recessed-looking back base: windows and service door
  for (let i = 0; i < 5; i++)
    ventana('fondo', 2 + i * 4, 4.4 + i * 4, 4.6, 6.4, D - 0.07, { vidrio: 0x6f8d98, marco: MARCO, saliente: 0.06, nx: 2 });
}
