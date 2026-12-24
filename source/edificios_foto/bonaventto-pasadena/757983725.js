export const medidas = { ancho: 13.1, fondo: 18.4, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa3abb8, GRIS2 = 0x98a0ad, CLARO = 0xb4bac3, LADO = 0x9ba2ad;
  const MARRON = 0x33261f, MARCO = 0x3a302b, VID = 0x39434c, TEJA = 0xa9583f;
  const ZF = 5.2, ZC = 5.65, ZB = 14.4, XL = 1.5, XR = 9.98, H = 7.1, HP = 7.35;

  // ---------- main two-storey house ----------
  caja(XL, XR, 0, H, ZC, ZB, 'liso', GRIS);
  caja(XL, 4.55, 0, HP, ZF, ZC, 'liso', GRIS);
  caja(7.0, XR, 0, HP, ZF - 0.1, ZC, 'liso', GRIS);
  caja(4.55, 7.0, H, HP, ZC, ZC + 0.2, 'liso', GRIS2);
  pano('frente', 4.55, 7.0, 6.05, HP, ZC - 0.012, 'liso', GRIS2);
  // parapets
  caja(XL, XL + 0.18, H, HP, ZC, ZB, 'liso', GRIS);
  caja(XR - 0.18, XR, H, HP, ZC, ZB, 'liso', GRIS);
  caja(XL, XR, H, HP, ZB - 0.18, ZB, 'liso', GRIS);
  // thin coping
  caja(XL, 4.55, HP, HP + 0.05, ZF - 0.03, ZC + 0.05, 'liso', CLARO);
  caja(4.55, 7.0, HP, HP + 0.05, ZC - 0.03, ZC + 0.22, 'liso', CLARO);
  caja(7.0, XR, HP, HP + 0.05, ZF - 0.13, ZC + 0.05, 'liso', CLARO);
  techo(XL + 0.18, XR - 0.18, ZC + 0.2, ZB - 0.18, H + 0.015, 'concreto', 0x8b8e8f);

  // low curved roof behind the parapet
  {
    const a = 2.5, b = 7.5, z0 = 6.2, z1 = 13.6, n = 10;
    const yy = t => H + 0.2 + 0.72 * Math.sin(Math.PI * t);
    for (let i = 0; i < n; i++) {
      const xa = a + (b - a) * i / n, xb = a + (b - a) * (i + 1) / n;
      const ya = yy(i / n), yb = yy((i + 1) / n);
      cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'metal', 0x9aa6a3);
      cuad([xa, H, z0], [xb, H, z0], [xb, yb, z0], [xa, ya, z0], 'liso', 0xaab3b2);
      cuad([xa, H, z1], [xb, H, z1], [xb, yb, z1], [xa, ya, z1], 'liso', 0xaab3b2);
    }
    pano('izq', z0, z1, H, H + 0.2, a, 'liso', 0xaab3b2);
    pano('der', z0, z1, H, H + 0.2, b, 'liso', 0xaab3b2);
  }

  // upper front windows
  ventana('frente', 2.4, 3.7, 4.85, 6.05, ZF, {vidrio: 0x5b5a5a, marco: MARCO, nx: 2, ny: 1});
  caja(2.35, 3.75, 4.77, 4.85, ZF - 0.07, ZF, 'liso', CLARO);
  ventana('frente', 7.95, 9.2, 4.85, 6.05, ZF - 0.1, {vidrio: 0x59636c, marco: MARCO, nx: 2, ny: 1});
  caja(7.9, 9.25, 4.77, 4.85, ZF - 0.17, ZF - 0.1, 'liso', CLARO);

  // central recessed glazing
  ventana('frente', 4.57, 6.98, 2.85, 6.05, ZC, {vidrio: 0x2c353b, marco: 0x26211f, nx: 4, ny: 5});
  caja(4.55, 7.0, 2.6, 2.85, ZF + 0.05, ZC, 'liso', CLARO);
  baranda('frente', 4.58, 6.97, 2.85, ZF + 0.2, {alto: 0.9, color: 0x2a2523, cada: 0.3});
  pano('frente', 5.6, 6.3, 5.4, 5.76, ZC - 0.075, 'liso', 0xf0bd21);
  pano('frente', 5.66, 6.24, 5.56, 5.68, ZC - 0.085, 'liso', 0xb8351f);

  // ground floor: garage door, wooden entrance, window
  caja(1.7, 4.42, 0, 2.5, ZF - 0.05, ZF, 'liso', 0x3f2b22);
  for (let i = 0; i < 12; i++) {
    caja(1.76, 4.36, 0.1 + i * 0.198, 0.24 + i * 0.198, ZF - 0.08, ZF - 0.05, 'liso', 0x533a2d);
  }
  caja(4.7, 5.9, 0, 2.4, ZC - 0.07, ZC, 'liso', 0x6b3d20);
  rejilla(4.76, 5.84, 0.1, 2.32, 2, 4, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, ZC - 0.1, ZC - 0.07, 'liso', 0x8a5229);
  }, {margenX: 0.06, margenY: 0.06});
  ventana('frente', 6.05, 6.9, 0.3, 2.4, ZC, {vidrio: VID, marco: MARCO, nx: 1, ny: 3});
  ventana('frente', 7.7, 9.4, 0.9, 2.3, ZF - 0.1, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // ---------- side wings ----------
  caja(0.22, XL, 0, 4.5, 5.9, ZB, 'liso', LADO);
  caja(0.22, XL, 4.5, 4.6, 5.86, ZB, 'liso', CLARO);
  caja(XR, 13.05, 0, 4.4, 5.8, 14.3, 'liso', LADO);
  caja(XR, 13.05, 4.4, 4.52, 5.75, 14.3, 'liso', CLARO);
  techo(XR + 0.1, 12.95, 5.9, 14.2, 4.535, 'concreto', 0x8b8e8f);
  ventana('frente', 10.6, 12.5, 0.9, 2.4, 5.8, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});

  // rounded stair tower on the left
  {
    const cx = 1.5, cz = 8.2, r = 1.1, n = 10, y0 = 4.6, y1 = 6.75, P = [];
    for (let i = 0; i <= n; i++) {
      const t = Math.PI / 2 + Math.PI * i / n;
      P.push([Math.cos(t), Math.sin(t)]);
    }
    const q = (i, y, rr) => [cx + rr * P[i][0], y, cz + rr * P[i][1]];
    for (let i = 0; i < n; i++) {
      cuad(q(i, y0, r), q(i + 1, y0, r), q(i + 1, y1, r), q(i, y1, r), 'liso', 0x8c908f);
      cuad(q(i, y1 - 0.12, r + 0.04), q(i + 1, y1 - 0.12, r + 0.04), q(i + 1, y1, r + 0.04), q(i, y1, r + 0.04), 'liso', 0xa2a6a4);
      cuad([cx, y1, cz], q(i, y1, r + 0.04), q(i + 1, y1, r + 0.04), [cx, y1, cz], 'concreto', 0x8b8e8f);
      if (i >= 6) {
        cuad(q(i, 4.72, r + 0.015), q(i + 1, 4.72, r + 0.015), q(i + 1, 5.8, r + 0.015), q(i, 5.8, r + 0.015), 'liso', MARCO);
        const m = (s, y) => {
          const A = q(i, y, r + 0.03), B = q(i + 1, y, r + 0.03);
          return [A[0] + (B[0] - A[0]) * s, y, A[2] + (B[2] - A[2]) * s];
        };
        cuad(m(0.1, 4.79), m(0.9, 4.79), m(0.9, 5.73), m(0.1, 5.73), 'vidrio', 0x4a4a48);
      }
    }
  }

  // ---------- rear single-storey body ----------
  caja(0.22, XR, 0, 3.1, ZB, 17.45, 'liso', LADO);
  caja(3.2, XR, 0, 3.1, 17.45, 18.3, 'liso', LADO);
  techo(0.3, 9.9, ZB + 0.02, 17.4, 3.115, 'concreto', 0x8b8e8f);
  caja(3.2, XR, 3.1, 3.3, 18.12, 18.3, 'liso', CLARO);
  ventana('fondo', 3.8, 5.8, 0.9, 2.4, 18.3, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 7.2, 9.2, 0.1, 2.4, 18.3, {vidrio: VID, marco: MARCO, nx: 3});
  for (const x of [2.3, 5.1, 7.9]) {
    ventana('fondo', x, x + 1.4, 4.6, 5.9, ZB, {vidrio: VID, marco: MARCO, nx: 2});
  }
  // side windows above the wings
  for (const z of [7.2, 10.2, 12.6]) {
    ventana('der', z, z + 1.1, 5.0, 6.05, XR, {vidrio: VID, marco: MARCO, nx: 2});
  }
  ventana('izq', 11, 12.1, 5.0, 6.05, XL, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- front court ----------
  caja(0.22, XR, 0, 0.05, 0.95, 5.9, 'liso', TEJA);
  caja(XR, 13.05, 0, 0.05, 2.65, 5.8, 'liso', TEJA);
  for (const x of [1.0, 2.2, 3.4]) {
    techo(x, x + 0.4, 1.0, 5.1, 0.06, 'concreto', 0xb9a794);
  }
  techo(4.3, 5.7, 1.0, 5.6, 0.06, 'concreto', 0x9a9a94);
  caja(0.22, 0.38, 0, 2.75, 0.95, 5.9, 'liso', LADO);
  caja(12.89, 13.05, 0, 2.75, 2.65, 5.8, 'liso', LADO);

  // ---------- street wall with gate and arches ----------
  const YT = 2.72, YS = 1.4, T = 0.23;
  const barras = (a0, a1, y0, y1, z, paso) => {
    const n = Math.round((a1 - a0) / paso);
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1 - a0 - 0.035) * i / n;
      caja(x, x + 0.035, y0, y1, z, z + 0.035, 'metal', MARRON);
    }
  };
  const arco = (a0, a1, z) => {
    const r = 0.62, n = 7;
    for (const lado of [0, 1]) {
      const X = d => lado ? a1 - d : a0 + d;
      for (let i = 0; i < n; i++) {
        const t0 = Math.PI / 2 * i / n, t1 = Math.PI / 2 * (i + 1) / n;
        const d0 = r - r * Math.cos(t0), d1 = r - r * Math.cos(t1);
        const h0 = YT - r + r * Math.sin(t0), h1 = YT - r + r * Math.sin(t1);
        for (const zz of [z, z + T]) {
          cuad([X(d0), h0, zz], [X(d1), h1, zz], [X(d1), YT, zz], [X(d0), YT, zz], 'liso', GRIS);
        }
        cuad([X(d0), h0, z], [X(d1), h1, z], [X(d1), h1, z + T], [X(d0), h0, z + T], 'liso', CLARO);
      }
    }
    const zb = z + 0.09;
    barras(a0 + 0.05, a1 - 0.05, YS, YT - 0.12, zb, 0.16);
    for (const y of [YS + 0.08, YT - 0.4]) {
      caja(a0, a1, y, y + 0.05, zb - 0.01, zb + 0.045, 'metal', MARRON);
    }
    caja(a0, a1, YS, YS + 0.04, z - 0.03, z + T, 'liso', CLARO);
  };
  const piedra = (a0, a1, z) => {
    caja(a0, a1, 0, 0.66, z - 0.03, z, 'concreto', 0x77736b);
    const cols = [0x9a8b72, 0x7d7466, 0xb09c7c, 0x6c6962, 0x8d7a62, 0xa59a88];
    const nx = Math.max(3, Math.round((a1 - a0) / 0.36)), ny = 3;
    const px = (i, j) => (i === 0 || i === nx) ? a0 + (a1 - a0) * i / nx
      : a0 + (a1 - a0) * (i + 0.3 * Math.sin(i * 5.3 + j * 2.9)) / nx;
    const py = (i, j) => (j === 0 || j === ny) ? 0.66 * j / ny
      : 0.66 * (j + 0.3 * Math.sin(i * 3.7 + j * 4.1)) / ny;
    for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) {
      const c = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]].map(k => [px(k[0], k[1]), py(k[0], k[1])]);
      const mx = (c[0][0] + c[1][0] + c[2][0] + c[3][0]) / 4;
      const my = (c[0][1] + c[1][1] + c[2][1] + c[3][1]) / 4;
      const s = c.map(k => [mx + (k[0] - mx) * 0.88, my + (k[1] - my) * 0.88, z - 0.038]);
      cuad(s[0], s[1], s[2], s[3], 'concreto', cols[(i * 5 + j * 7 + i * j) % 6]);
    }
  };

  const Z1 = 0.73, Z2 = 2.46;
  // left section: beam, wall and first arch
  caja(0.22, XR, YT, 3.0, Z1, Z1 + T, 'liso', GRIS);
  caja(0.22, XR, 3.0, 3.09, Z1 - 0.02, Z1 + 0.5, 'liso', CLARO);
  caja(5.4, 6.7, 0, YT, Z1, Z1 + T, 'liso', GRIS);
  caja(6.7, 9.6, 0, YS, Z1, Z1 + T, 'liso', GRIS);
  caja(9.6, XR, 0, YT, Z1, Z1 + T, 'liso', GRIS);
  arco(6.7, 9.6, Z1);
  piedra(5.4, XR, Z1);
  // return and right section with second arch
  caja(XR - T, XR, 0, 3.0, Z1 + T, Z2 + T, 'liso', GRIS);
  caja(XR - T, XR, 3.0, 3.09, Z1 + 0.5, Z2 + T, 'liso', CLARO);
  caja(XR, 13.05, YT, 3.0, Z2, Z2 + T, 'liso', GRIS);
  caja(XR, 13.05, 3.0, 3.09, Z2 - 0.02, Z2 + 0.5, 'liso', CLARO);
  caja(XR, 10.4, 0, YT, Z2, Z2 + T, 'liso', GRIS);
  caja(10.4, 12.7, 0, YS, Z2, Z2 + T, 'liso', GRIS);
  caja(12.7, 13.05, 0, YT, Z2, Z2 + T, 'liso', GRIS);
  arco(10.4, 12.7, Z2);
  piedra(10.12, 13.05, Z2);

  // vehicle gate
  const zg = Z1 + 0.07;
  barras(0.3, 3.85, 0.05, YT, zg, 0.165);
  for (const [y, h] of [[0.02, 0.12], [1.42, 0.09], [YT - 0.1, 0.1]]) {
    caja(0.22, 3.95, y, y + h, zg - 0.02, zg + 0.06, 'metal', MARRON);
  }
  caja(0.22, 0.32, 0, YT, zg - 0.02, zg + 0.07, 'metal', MARRON);
  // pedestrian gate
  caja(3.85, 4.08, 0, YT, zg - 0.03, zg + 0.08, 'metal', MARRON);
  caja(5.2, 5.4, 0, YT, zg - 0.03, zg + 0.08, 'metal', MARRON);
  for (const [y, h] of [[0.02, 0.3], [1.4, 0.12], [YT - 0.16, 0.16]]) {
    caja(4.08, 5.2, y, y + h, zg - 0.02, zg + 0.06, 'metal', MARRON);
  }
  barras(4.2, 5.1, 0.3, YT - 0.1, zg, 0.16);
  caja(4.09, 4.17, 1.2, 1.42, zg - 0.05, zg, 'metal', 0x8a8478);

  // signs
  aviso('frente', 1.42, 1.86, 2.76, 2.97, Z1 - 0.012, '106A-24', {fondo: 0x1d5a40, tinta: 0xffffff});
  aviso('frente', 2.08, 2.52, 2.76, 2.97, Z1 - 0.012, '106A-24', {fondo: 0x1d5a40, tinta: 0xffffff});
  aviso('frente', 1.55, 1.97, 1.85, 2.25, zg - 0.01, 'NO PARQUEAR', {fondo: 0xf0f0f0, tinta: 0xb3262a});
  pano('frente', 5.45, 5.72, 2.5, 2.7, Z1 - 0.012, 'liso', 0xe6c62f);
  pano('frente', 5.5, 5.67, 2.55, 2.63, Z1 - 0.018, 'liso', 0x2b2620);
  pano('frente', 5.52, 5.64, 2.02, 2.1, Z1 - 0.012, 'liso', 0x3f86c4);
}
