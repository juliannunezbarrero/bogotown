export const medidas = { ancho: 36.9, fondo: 29.1, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x5f7990, AZUL2 = 0x4673a8, AZULCL = 0x7f97ad, PIEDRA = 0x918b7e;
  const CREMA = 0xe3c88f, OCRE = 0xdcb068, GRIS = 0x8b8d8c, CUB = 0xaaa79c;
  const VID = 0x44525a, MARCO = 0x4a4338, NEGRO = 0x23252e, BLANCO = 0xcfd0cb;

  // oblique wall planes: t along the wall, y height, d outwards
  const plano = (ox, oz, ux, uz) => (t, y, d) => [ox + ux * t + uz * d, y, oz + uz * t - ux * d];
  const F = plano(-0.038, 0.145, 0.9668, 0.2556);
  const R = plano(36.75, 14.6, -0.1549, 0.9879);

  const placa = (P, t0, t1, y0, y1, d, mat, col) =>
    cuad(P(t0, y0, d), P(t1, y0, d), P(t1, y1, d), P(t0, y1, d), mat, col);
  // box attached to an oblique wall
  const bloque = (P, t0, t1, y0, y1, d0, d1, mat, col) => {
    placa(P, t0, t1, y0, y1, d1, mat, col);
    cuad(P(t0, y1, d0), P(t1, y1, d0), P(t1, y1, d1), P(t0, y1, d1), mat, col);
    cuad(P(t0, y0, d0), P(t1, y0, d0), P(t1, y0, d1), P(t0, y0, d1), mat, col);
    cuad(P(t0, y0, d0), P(t0, y0, d1), P(t0, y1, d1), P(t0, y1, d0), mat, col);
    cuad(P(t1, y0, d0), P(t1, y0, d1), P(t1, y1, d1), P(t1, y1, d0), mat, col);
  };
  const ventOb = (P, t0, t1, y0, y1, nx, rejas) => {
    const g = 0.07;
    placa(P, t0, t1, y0, y1, 0.02, 'vidrio', VID);
    bloque(P, t0, t1, y0, y0 + g, 0, 0.07, 'metal', MARCO);
    bloque(P, t0, t1, y1 - g, y1, 0, 0.07, 'metal', MARCO);
    bloque(P, t0, t0 + g, y0, y1, 0, 0.07, 'metal', MARCO);
    bloque(P, t1 - g, t1, y0, y1, 0, 0.07, 'metal', MARCO);
    for (let i = 1; i < nx; i++) {
      const c = t0 + (t1 - t0) * i / nx;
      placa(P, c - 0.03, c + 0.03, y0, y1, 0.045, 'metal', MARCO);
    }
    if (rejas) {
      const n = Math.max(2, Math.round((t1 - t0) / 0.14));
      for (let i = 1; i < n; i++) {
        const c = t0 + (t1 - t0) * i / n;
        placa(P, c - 0.011, c + 0.011, y0, y1, 0.06, 'metal', 0xb9b4a2);
      }
      for (let j = 1; j < 4; j++) {
        const y = y0 + (y1 - y0) * j / 4;
        placa(P, t0, t1, y - 0.011, y + 0.011, 0.062, 'metal', 0xb9b4a2);
      }
    }
  };
  // four-sided prism with per-corner heights
  const prisma = (p, y0, h, baja, mat, col, matT, colT) => {
    const H = Array.isArray(h) ? h : [h, h, h, h];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad([p[i][0], y0, p[i][1]], [p[j][0], y0, p[j][1]],
           [p[j][0], H[j], p[j][1]], [p[i][0], H[i], p[i][1]], mat, col);
    }
    cuad([p[0][0], H[0] - baja, p[0][1]], [p[1][0], H[1] - baja, p[1][1]],
         [p[2][0], H[2] - baja, p[2][1]], [p[3][0], H[3] - baja, p[3][1]], matT, colT);
  };
  const xz = (t, d) => { const q = F(t, 0, d); return [q[0], q[2]]; };
  const tramo = (t0, t1, zb) => {
    const a = xz(t0, 0), b = xz(t1, 0);
    return [a, b, [b[0], zb], [a[0], zb]];
  };

  // ---------- 1. Blue warehouse along the oblique front ----------
  const T0 = 0.143, ZB = 15;
  prisma(tramo(T0, 8.2, ZB), 0, 4.5, 0.3, 'concreto', AZUL, 'concreto', CUB);
  prisma(tramo(8.2, 10.6, ZB), 0, 4.65, 0.25, 'concreto', AZUL, 'concreto', CUB);
  prisma(tramo(10.6, 12.4, ZB), 0, [4.65, 4.95, 4.95, 4.65], 0, 'concreto', AZUL, 'metal', CUB);
  prisma(tramo(12.4, 18.2, ZB), 0, [4.95, 3.8, 3.8, 4.95], 0, 'concreto', AZUL, 'metal', CUB);
  // pale roof edge along the gable
  const alero = (t0, h0, t1, h1, g) => {
    cuad(F(t0, h0 - g, 0.1), F(t1, h1 - g, 0.1), F(t1, h1 + 0.04, 0.1), F(t0, h0 + 0.04, 0.1), 'concreto', 0xb9b6ab);
    cuad(F(t0, h0 + 0.04, 0.1), F(t1, h1 + 0.04, 0.1), F(t1, h1 + 0.04, -0.4), F(t0, h0 + 0.04, -0.4), 'concreto', 0xb9b6ab);
    cuad(F(t0, h0 - g, 0.1), F(t1, h1 - g, 0.1), F(t1, h1 - g, 0), F(t0, h0 - g, 0), 'concreto', 0x8f8d85);
  };
  alero(10.6, 4.65, 12.4, 4.95, 0.06);
  alero(12.4, 4.95, 18.2, 3.8, 0.2);
  // exposed upper courses and beam of the left part
  placa(F, T0, 8.2, 3.72, 3.8, 0.03, 'concreto', 0x4b6074);
  placa(F, 3.4, 8.1, 3.85, 4.45, 0.012, 'ladrillo', 0x71899b);
  placa(F, 5.3, 5.9, 3.9, 4.2, 0.02, 'liso', 0xb9ab84);
  placa(F, 6.5, 6.75, 4.0, 4.3, 0.02, 'liso', 0xa8664c);
  bloque(F, 8.1, 8.25, 1, 4.65, 0, 0.05, 'concreto', 0x587086);
  // floodlight on the parapet
  bloque(F, 8.05, 8.3, 4.6, 4.85, -0.05, 0.1, 'metal', 0x55585a);

  // higher block and low wall with pilaster
  prisma(tramo(18.2, 21.2, 9.6), 0, 4.5, 0.2, 'concreto', 0x566c80, 'concreto', CUB);
  const muro = (t0, t1, h, col) =>
    prisma([xz(t0, 0), xz(t1, 0), xz(t1, -0.25), xz(t0, -0.25)], 0, h, 0, 'concreto', col, 'concreto', GRIS);
  muro(21.2, 26.6, 3.55, 0x6f8494);
  muro(26.55, 26.95, 3.8, AZULCL);
  bloque(F, 26.55, 26.95, 0, 3.8, 0, 0.08, 'concreto', AZULCL);
  placa(F, 25.0, 25.3, 3.1, 3.3, 0.015, 'liso', 0x5b4a38);
  // stone base along the raised garden
  placa(F, T0, 26.55, 0, 1.0, 0.035, 'concreto', PIEDRA);
  cuad(F(T0, 1, 0), F(26.55, 1, 0), F(26.55, 1, 0.035), F(T0, 1, 0.035), 'concreto', 0xa39d8f);
  // spiked fence
  for (let i = 0; i <= 26; i++) {
    const t = 21.3 + i * 0.2;
    cuad(F(t, 3.5, -0.1), F(t + 0.03, 3.5, -0.1), F(t + 0.03, 4.35, -0.1), F(t, 4.35, -0.1), 'metal', 0x6d6250);
    cuad(F(t, 4.35, -0.1), F(t + 0.03, 4.35, -0.1), F(t + 0.03, 4.65, 0.08), F(t, 4.65, 0.08), 'metal', 0x6d6250);
  }
  placa(F, 21.2, 26.55, 3.72, 3.76, -0.1, 'metal', 0x6d6250);
  placa(F, 21.2, 26.55, 4.28, 4.32, -0.1, 'metal', 0x6d6250);

  // front windows
  ventOb(F, 3.5, 3.9, 2.85, 3.25, 1, false);
  ventOb(F, 4.25, 4.62, 2.85, 3.25, 1, false);
  ventOb(F, 5.75, 7.6, 2.2, 3.4, 3, true);
  ventOb(F, 9.5, 11.0, 2.25, 3.25, 3, true);
  ventOb(F, 12.5, 14.55, 2.25, 3.25, 3, true);
  ventOb(F, 16.2, 18.0, 2.25, 3.22, 3, true);

  // ---------- 2. Graffiti ----------
  const L = {
    A: [[0,0,0.3,1],[0.3,1,0.7,1],[0.7,1,1,0],[0.15,0.4,0.85,0.4]],
    S: [[1,1,0,1],[0,1,0,0.5],[0,0.5,1,0.5],[1,0.5,1,0],[1,0,0,0]],
    T: [[0,1,1,1],[0.5,1,0.5,0]],
    C: [[1,1,0,1],[0,1,0,0],[0,0,1,0]],
    D: [[0,0,0,1],[0,1,0.75,1],[0.75,1,1,0.5],[1,0.5,0.75,0],[0.75,0,0,0]],
    E: [[1,1,0,1],[0,1,0,0],[0,0,1,0],[0,0.5,0.8,0.5]],
    K: [[0,0,0,1],[0,0.5,1,1],[0,0.5,1,0]],
    F: [[1,1,0,1],[0,1,0,0],[0,0.5,0.8,0.5]],
    M: [[0,0,0,1],[0,1,0.5,0.4],[0.5,0.4,1,1],[1,1,1,0]],
    O: [[0,0,0,1],[0,1,1,1],[1,1,1,0],[1,0,0,0]],
    P: [[0,0,0,1],[0,1,1,1],[1,1,1,0.5],[1,0.5,0,0.5]],
    R: [[0,0,0,1],[0,1,1,1],[1,1,1,0.5],[1,0.5,0,0.5],[0.4,0.5,1,0]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    U: [[0,1,0,0],[0,0,1,0],[1,0,1,1]],
    B: [[0,0,0,1],[0,1,0.9,1],[0.9,1,0.9,0],[0.9,0,0,0],[0,0.5,0.9,0.5]],
    W: [[0,1,0.2,0],[0.2,0,0.5,0.6],[0.5,0.6,0.8,0],[0.8,0,1,1]],
    Z: [[0,1,1,1],[1,1,0,0],[0,0,1,0]],
    I: [[0.5,0,0.5,1]],
    2: [[0,1,1,1],[1,1,1,0.5],[1,0.5,0,0.5],[0,0.5,0,0],[0,0,1,0]],
    0: [[0,0,0,1],[0,1,1,1],[1,1,1,0],[1,0,0,0]]
  };
  const trazo = (a, b, c, e, w, d, col) => {
    const dx = c - a, dy = e - b, l = Math.sqrt(dx * dx + dy * dy);
    const ex = dx / l * w / 2, ey = dy / l * w / 2;
    a -= ex; b -= ey; c += ex; e += ey;
    cuad(F(a - ey, b + ex, d), F(c - ey, e + ex, d), F(c + ey, e - ex, d), F(a + ey, b - ex, d), 'liso', col);
  };
  const pinta = (txt, t0, t1, y0, y1, w, col, borde, d0) => {
    const paso = (t1 - t0) / txt.length, an = paso - w * 1.7;
    for (let pasada = borde === null ? 1 : 0; pasada < 2; pasada++) {
      for (let i = 0; i < txt.length; i++) {
        const s = L[txt[i]], x = t0 + i * paso + w * 0.85;
        const yb = y0 + w / 2 + (i % 2) * 0.04, al = y1 - y0 - w - 0.04;
        for (let k = 0; k < s.length; k++) {
          const q = s[k];
          trazo(x + q[0] * an, yb + q[1] * al, x + q[2] * an, yb + q[3] * al,
                pasada ? w : w + 0.09, d0 + (pasada ? 0.014 : 0), pasada ? col : borde);
        }
      }
    }
  };
  pinta('ASTC', 9.7, 12.7, 3.4, 4.35, 0.17, 0xa04a45, null, 0.012);
  pinta('20', 12.75, 13.4, 3.4, 3.75, 0.08, 0xa04a45, null, 0.012);
  pinta('DEEK', 14.0, 16.4, 3.45, 3.95, 0.12, BLANCO, null, 0.012);
  pinta('TEMPO', 5.2, 8.0, 1.08, 2.05, 0.2, 0x4d5d8c, NEGRO, 0.012);
  pinta('SCM', 10.0, 12.6, 1.08, 2.15, 0.24, 0x6d4a63, NEGRO, 0.012);
  pinta('SUR', 12.8, 14.7, 1.15, 2.1, 0.2, 0x8f9fd0, 0x4b5f9e, 0.012);
  pinta('O', 14.85, 15.45, 2.2, 3.1, 0.15, 0x8f9dab, NEGRO, 0.012);
  pinta('ZOOM', 15.3, 17.9, 1.15, 1.95, 0.2, 0x54415f, NEGRO, 0.012);
  pinta('DEEK', 18.6, 20.6, 3.65, 4.1, 0.12, BLANCO, null, 0.012);
  pinta('ZOOM', 19.1, 19.9, 3.05, 3.22, 0.04, NEGRO, null, 0.012);
  placa(F, 18.35, 21.0, 1.1, 2.85, 0.008, 'liso', 0x353b45);
  pinta('TFC', 18.5, 20.9, 1.2, 2.7, 0.26, BLANCO, NEGRO, 0.02);
  pinta('UA', 21.3, 22.4, 1.2, 2.9, 0.2, 0xbab6b0, 0x4a4a55, 0.012);
  pinta('DROPS', 22.4, 24.3, 1.25, 2.7, 0.18, 0xc0b69d, 0x6d665c, 0.012);
  pinta('WR', 24.5, 26.4, 1.15, 2.9, 0.27, 0xb9bbb9, NEGRO, 0.012);
  // murals on the stone base
  pinta('SAN', 2.6, 5.0, 0.08, 0.9, 0.16, 0x7892a0, 0x3e4c55, 0.045);
  pinta('CBW', 7.3, 10.0, 0.06, 0.94, 0.2, 0x9a83b4, NEGRO, 0.045);
  placa(F, 10.1, 10.7, 0.03, 0.96, 0.045, 'liso', 0xa56a5f);
  pinta('CERBMI', 10.8, 16.4, 0.06, 0.94, 0.19, 0xa9b6bf, NEGRO, 0.045);
  pinta('NOUN', 19.5, 21.3, 0.1, 0.9, 0.17, 0x4f9d92, 0x2c4a4b, 0.045);
  pinta('RENOM', 23.0, 26.2, 0.1, 0.9, 0.08, 0x3a3c42, null, 0.045);

  // ---------- 3. Left side ----------
  const XI = 0.1;
  pano('izq', 0.2, ZB, 1.0, 4.5, XI - 0.01, 'liso', AZUL2);
  pano('izq', 0.2, ZB, 0, 1.0, XI - 0.02, 'concreto', PIEDRA);
  const izq = [[0.7, 2.4, 2.1, 3.8], [3.6, 4.7, 2.3, 3.7], [6.0, 7.4, 2.3, 3.6], [9.0, 10.1, 2.4, 3.5], [12.0, 13.1, 2.4, 3.5]];
  for (const v of izq) ventana('izq', v[0], v[1], v[2], v[3], XI - 0.01, { vidrio: VID, marco: 0x3b3d42, saliente: 0.05, nx: 2 });

  // rear-left volume with a clay tile gable roof
  const z0 = 15, z1 = 26.5, zm = 20.75, al = 5.6, cu = 7.0;
  caja(XI, 9, 0, al, z0, z1, 'concreto', 0x5d82a8);
  for (const x of [XI, 9]) {
    cuad([x, al, z0], [x, al, zm], [x, cu, zm], [x, al + 0.02, z0], 'concreto', 0x5d82a8);
    cuad([x, al, zm], [x, al, z1], [x, al + 0.02, z1], [x, cu, zm], 'concreto', 0x5d82a8);
  }
  inclinado(0.03, 9.1, al + 0.04, z0 - 0.15, cu + 0.05, zm, 'ladrillo', 0x9a6a55);
  inclinado(0.03, 9.1, cu + 0.05, zm, al + 0.04, z1 + 0.05, 'ladrillo', 0x9a6a55);
  for (let i = 0; i < 18; i++) {
    const x = 0.25 + i * 0.5;
    inclinado(x, x + 0.1, al + 0.08, z0 - 0.15, cu + 0.09, zm, 'ladrillo', 0x7e5342);
  }
  caja(0.03, 9.1, cu, cu + 0.12, zm - 0.12, zm + 0.12, 'ladrillo', 0x84543f);
  caja(6.9, 8.9, 4.4, 6.7, 15.3, 16.7, 'concreto', 0x9c9a92);
  for (const a of [16.2, 19.0, 21.8]) {
    ventana('izq', a, a + 1.9, 4.0, 5.2, XI, { vidrio: VID, marco: 0x3b3d42, saliente: 0.05, nx: 2 });
    ventana('izq', a, a + 1.9, 1.3, 2.6, XI, { vidrio: VID, marco: 0x3b3d42, saliente: 0.05, nx: 2 });
  }
  ventana('fondo', 3, 5, 3.8, 5.0, z1, { vidrio: VID, marco: 0x3b3d42, nx: 2 });
  ventana('fondo', 6, 8, 3.8, 5.0, z1, { vidrio: VID, marco: 0x3b3d42, nx: 2 });

  // rear shed
  caja(9, 21.2, 0, 4.6, 15, 29, 'concreto', 0x8a9094);
  inclinado(8.98, 21.2, 5.0, 15, 4.65, 29.03, 'metal', CUB);
  cuad([9, 4.6, 15], [16.6, 4.6, 15], [16.6, 5, 15], [9, 5, 15], 'concreto', 0x8a9094);
  cuad([9, 4.6, 15], [9, 4.6, 29], [9, 4.65, 29], [9, 5, 15], 'concreto', 0x8a9094);
  cuad([21.2, 4.6, 15], [21.2, 4.6, 29], [21.2, 4.65, 29], [21.2, 5, 15], 'concreto', 0x8a9094);
  rejilla(9.8, 20.4, 2.6, 3.8, 4, 1, (a, b, c, d) =>
    ventana('fondo', a + 0.3, b - 0.3, c, d, 29, { vidrio: VID, marco: MARCO, nx: 3 }));
  ventana('der', 24.5, 27.0, 2.4, 3.6, 21.2, { vidrio: VID, marco: MARCO, nx: 3 });

  // ---------- 4. Cream building ----------
  const H = 7.1;
  const Y = [[20.5, 14.6], [36.75, 14.6], [35.48, 22.7], [20.5, 22.7]];
  prisma(Y, 0, H, 0.35, 'liso', CREMA, 'concreto', 0x9d978a);
  // stained parapet edge
  pano('frente', 20.8, 36.75, H - 0.14, H, 14.58, 'concreto', 0xb7a888);
  placa(R, 0, 8.19, H - 0.14, H, 0.02, 'concreto', 0xb7a888);
  // front windows
  ventana('frente', 33.1, 35.6, 4.0, 5.5, 14.6, { vidrio: VID, marco: 0x5a4c3c, nx: 2 });
  ventana('frente', 29.4, 30.4, 4.55, 5.2, 14.6, { vidrio: VID, marco: 0x5a4c3c });
  ventana('frente', 26.0, 26.8, 4.3, 5.1, 14.6, { vidrio: VID, marco: 0x5a4c3c });
  ventana('frente', 22.2, 24.4, 4.0, 5.3, 14.6, { vidrio: VID, marco: 0x5a4c3c, nx: 2 });
  ventana('frente', 33.1, 35.6, 1.1, 2.5, 14.6, { vidrio: VID, marco: 0x5a4c3c, nx: 2 });
  pano('frente', 30.6, 31.6, 0, 2.2, 14.57, 'metal', 0x4d4a45);
  // red brick shaft
  caja(27.7, 28.15, 0, 7.25, 14.46, 14.7, 'ladrillo', 0x8f4a35);
  // right face: the pair of windows
  ventOb(R, 2.0, 4.15, 4.0, 5.45, 2, false);
  ventOb(R, 4.55, 6.75, 4.0, 5.45, 2, false);
  bloque(R, 1.9, 4.25, 3.92, 4.0, 0, 0.09, 'concreto', 0xcbb589);
  bloque(R, 4.45, 6.85, 3.92, 4.0, 0, 0.09, 'concreto', 0xcbb589);
  placa(R, 2.4, 5.6, 0, 2.7, 0.03, 'metal', 0x6d7276);
  // rear face
  rejilla(22.2, 35, 4.0, 5.3, 4, 1, (a, b, c, d) =>
    ventana('fondo', a + 0.5, b - 0.5, c, d, 22.7, { vidrio: VID, marco: 0x5a4c3c, nx: 2 }));

  // projecting volume with overhanging upper box
  caja(16.6, 20.8, 0, 5.4, 10.5, 22.6, 'liso', OCRE);
  caja(16.6, 20.8, 5.4, 6.95, 9.5, 22.6, 'liso', OCRE);
  pano('der', 9.5, 14.6, 5.4, 6.95, 20.815, 'liso', 0xe8dcc0);
  pano('der', 10.5, 14.6, 1.0, 5.4, 20.815, 'liso', 0xe3cfa2);
  pano('frente', 16.6, 20.8, 6.83, 6.95, 9.48, 'concreto', 0xb39a6c);
  techo(16.6, 20.8, 9.5, 22.6, 6.97, 'concreto', 0x9d978a);
  ventana('frente', 17.3, 20.3, 4.3, 5.3, 10.5, { vidrio: 0x39444c, marco: 0x3f3830, nx: 3 });
  ventana('der', 11.6, 13.2, 3.9, 5.1, 20.815, { vidrio: VID, marco: 0x3f3830, nx: 2 });
  pano('der', 13.5, 14.4, 1.0, 3.1, 20.84, 'metal', 0x5a4c3c);

  // ---------- 5. Patio and block side wall ----------
  const pa = xz(18.2, -0.1), pb = xz(26.9, -0.1);
  cuad([pa[0], 1, pa[1]], [pb[0], 1, pb[1]], [26.85, 1, 14.6], [pa[0], 1, 14.6], 'concreto', 0x8d8a82);
  prisma([[25.8, 7.03], [26.02, 7.03], [26.9, 14.6], [26.68, 14.6]], 0, 3.75, 0, 'ladrillo', 0x85888a, 'concreto', 0x9a9c9b);

  // ---------- 6. Roof details ----------
  caja(33.0, 33.06, 6.7, 8.4, 17.0, 17.06, 'metal', 0x4c4f52);
  for (const s of [-1, 1]) {
    cuad([33.03, 7.8, 17.03], [33.03, 7.9, 17.03], [33.03 + s * 0.65, 8.35, 17.03], [33.03 + s * 0.65, 8.28, 17.03], 'metal', 0x4c4f52);
    cuad([33.03, 7.8, 17.03], [33.03, 7.9, 17.03], [33.03, 8.35, 17.03 + s * 0.65], [33.03, 8.28, 17.03 + s * 0.65], 'metal', 0x4c4f52);
  }
  caja(24, 26, 6.7, 7.6, 18.5, 20.5, 'concreto', 0xb5ab95);
  caja(12.6, 13.5, 4.3, 5.25, 8, 8.9, 'metal', 0x8e8f8c);
}
