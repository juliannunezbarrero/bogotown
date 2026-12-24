export const medidas = { ancho: 12.0, fondo: 27.1, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb4745c, LAD2 = 0x9a5a46, CAP = 0x7d4636, CREMA = 0xbab78f;
  const ALU = 0xc9cccc, ACERO = 0x8f9496, CAFE = 0x553b2e, OSC = 0x1e1613;
  const P = 0.8, R = 1.2, G = 1.6, B = 3.35, FH = 2.6, H = B + 4 * FH, T = 14.6;
  const f = i => B + FH * i;

  // ---------- main volumes ----------
  caja(0, 12, 0, B, G, 5.9, 'ladrillo', LAD);
  caja(0, 12, B, H, R, 5.9, 'ladrillo', LAD);
  caja(1.7, 12, 0, H, 5.9, 7.2, 'ladrillo', LAD);
  caja(0.1, 12, 0, H, 7.2, 13.9, 'ladrillo', LAD);
  caja(3.5, 12, 0, H, 13.9, 20, 'ladrillo', LAD);
  caja(0.1, 12, 0, H, 20, 26.9, 'ladrillo', LAD);

  // front brick skin, leaving the two balcony bays recessed
  caja(0, 3.35, B, H, P, R, 'ladrillo', LAD);
  caja(5.3, 6.6, B, H, P, R, 'ladrillo', LAD);
  caja(8.6, 12, B, H, P, R, 'ladrillo', LAD);
  // soffit of the overhang
  cuad([0, B, P], [12, B, P], [12, B, G], [0, B, G], 'liso', 0xa08a78);
  // soldier course at the base of the upper floors
  caja(0, 2.95, B, B + 0.22, P - 0.02, P, 'ladrillo', LAD2);
  caja(5.4, 6.3, B, B + 0.22, P - 0.02, P, 'ladrillo', LAD2);
  caja(8.7, 12, B, B + 0.22, P - 0.02, P, 'ladrillo', LAD2);

  // ---------- roof ----------
  techo(0.15, 11.85, R, 5.75, H + 0.02, 'concreto', 0x9a9389);
  techo(1.85, 11.85, 5.75, 7.35, H + 0.02, 'concreto', 0x9a9389);
  techo(0.25, 11.85, 7.35, 13.75, H + 0.02, 'concreto', 0x9a9389);
  techo(3.65, 11.85, 13.75, 20.15, H + 0.02, 'concreto', 0x9a9389);
  techo(0.25, 11.85, 20.15, 26.75, H + 0.02, 'concreto', 0x9a9389);
  const pret = (x0, x1, z0, z1, top) => {
    caja(x0, x1, H, top - 0.1, z0, z1, 'ladrillo', LAD);
    caja(x0, x1, top - 0.1, top, z0, z1, 'ladrillo', CAP);
  };
  pret(0, 2.95, P, R, T);
  pret(8.7, 12, P, R, T);
  pret(0, 0.18, R, 5.9, T);
  pret(11.82, 12, R, 26.9, T);
  pret(0.18, 1.7, 5.72, 5.9, T);
  pret(1.7, 1.88, 5.72, 7.38, T);
  pret(0.1, 1.7, 7.2, 7.38, T);
  pret(0.1, 0.28, 7.38, 13.9, T);
  pret(0.28, 3.5, 13.72, 13.9, T);
  pret(3.5, 3.68, 13.72, 20.18, T);
  pret(0.1, 3.5, 20, 20.18, T);
  pret(0.1, 0.28, 20.18, 26.9, T);
  pret(0.28, 11.82, 26.72, 26.9, T);

  // chimney
  caja(5.3, 6.6, H, 15.85, P, 2.1, 'ladrillo', LAD);
  caja(5.22, 6.68, 15.85, 16.0, P - 0.08, 2.18, 'ladrillo', LAD2);
  caja(5.16, 6.74, 16.0, 16.1, P - 0.14, 2.24, 'ladrillo', CAP);
  // stair head, set well back
  caja(5, 8.6, H, 15.9, 9.5, 13.5, 'ladrillo', LAD);
  caja(4.9, 8.7, 15.9, 16.05, 9.4, 13.6, 'concreto', 0x9a9389);

  // ---------- steel railings with horizontal bars ----------
  const reja = (x0, x1, y, zf, zb, alto, baja) => {
    const n = Math.max(2, Math.round((x1 - x0) / 0.5));
    for (let k = 0; k <= n; k++) {
      const x = x0 + (x1 - x0 - 0.04) * k / n;
      caja(x, x + 0.04, y - baja, y + alto, zf - 0.04, zf, 'metal', ACERO);
    }
    for (let k = 0; k < 5; k++) {
      const yy = y + 0.12 + (alto - 0.12) * k / 4;
      const g = k === 4 ? 0.05 : 0.025;
      caja(x0, x1, yy - g, yy, zf - 0.07, zf - 0.03, 'metal', ACERO);
      if (zb > zf) {
        caja(x0, x0 + 0.03, yy - g, yy, zf - 0.04, zb, 'metal', ACERO);
        caja(x1 - 0.03, x1, yy - g, yy, zf - 0.04, zb, 'metal', ACERO);
      }
    }
  };
  const balcon = (x0, x1, i) => {
    const y = f(i), z = 0.3;
    caja(x0, x1, y, y + 0.45, z, P, 'liso', CREMA);
    cuad([x0, y, z], [x1, y, z], [x1, y, R], [x0, y, R], 'liso', 0x9d9a7a);
    reja(x0, x1, y + 0.45, z, P, 0.75, 0.3);
  };

  // ---------- upper floors ----------
  const win = (a0, a1, y0, y1, col) => {
    ventana('frente', a0, a1, y0, y1, P, { vidrio: col, marco: ALU, grosor: 0.06, nx: 2, ny: 1 });
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.12, y0, P - 0.07, P, 'ladrillo', LAD2);
    caja(a0 - 0.05, a1 + 0.05, y1, y1 + 0.18, P - 0.015, P, 'ladrillo', LAD2);
  };
  const bays = [[3.35, 5.3], [6.6, 8.6]];
  for (let i = 0; i < 4; i++) {
    const y = f(i);
    win(9.25, 11.3, y + 1.2, y + 2.38, 0xbcc5ca);
    if (i < 3) win(0.65, 2.65, y + 1.2, y + 2.38, i === 0 ? 0xa9b0b3 : 0xbcc5ca);
    for (const b of bays) {
      // floor of the recess, then the sliding door at the back of it
      caja(b[0], b[1], y, y + 0.45, P, R, 'liso', CREMA);
      ventana('frente', b[0] + 0.08, b[1] - 0.05, y + 0.45, y + 2.3, R,
        { vidrio: 0x8d9ca3, marco: ALU, grosor: 0.07, nx: b[0] < 5 ? 2 : 3, ny: 1 });
    }
    balcon(i === 3 ? 0 : 2.95, 5.4, i);
    balcon(6.3, 8.7, i);
  }
  // top-left flat: sliding door onto the long balcony
  ventana('frente', 0.85, 2.75, f(3) + 0.45, f(3) + 2.3, P, { vidrio: 0xa9b4ba, marco: ALU, nx: 2, ny: 1 });

  // flower pots on the balconies
  const flores = [0xd9a520, 0xb8323a, 0xd9a520, 0xc4552a, 0xb8323a];
  for (let k = 0; k < 5; k++) {
    const x = 3.2 + k * 0.38, y = f(1) + 0.9;
    caja(x, x + 0.17, y, y + 0.15, 0.13, 0.25, 'liso', 0x4b4440);
    caja(x - 0.02, x + 0.19, y + 0.15, y + 0.31, 0.11, 0.27, 'liso', flores[k]);
  }
  for (let k = 0; k < 3; k++) {
    const x = 6.8 + k * 0.6, y = f(0) + 0.95;
    caja(x, x + 0.22, y, y + 0.2, 0.09, 0.25, 'liso', 0x9fb0ae);
    caja(x + 0.02, x + 0.2, y + 0.2, y + 0.38, 0.11, 0.24, 'liso', 0x56683f);
  }

  // cream canopies above the top balconies, terrace railings over them
  for (const c of [[2.95, 5.3], [6.6, 8.7]]) {
    caja(c[0], c[1], 13.5, 13.95, 0.35, R + 0.1, 'liso', CREMA);
    cuad([c[0], 13.5, 0.35], [c[1], 13.5, 0.35], [c[1], 13.5, R], [c[0], 13.5, R], 'liso', 0x9d9a7a);
    reja(c[0], c[1], 13.95, 1.0, 1.0, 0.8, 0.05);
  }

  // ---------- ground floor ----------
  for (const q of [[0, 0.45], [4.0, 4.25], [6.0, 6.55], [8.25, 8.65], [11.85, 12]])
    caja(q[0], q[1], 0, B, R, G, 'ladrillo', LAD);

  const porton = (x0, x1) => {
    pano('frente', x0, x1, 0, B, G - 0.01, 'liso', OSC);
    const n = 19, h = B / n, m = (x0 + x1) / 2;
    for (let k = 0; k < n; k++)
      caja(x0, x1, k * h + 0.03, k * h + 0.135, G - 0.08, G, 'metal', CAFE);
    for (const x of [x0, m - 0.09, m + 0.01, x1 - 0.08])
      caja(x, x + 0.08, 0, B, G - 0.12, G, 'metal', 0x49322a);
    caja(m - 0.09, m + 0.09, 2.78, 2.9, G - 0.3, G - 0.1, 'liso', 0xdddddd);
  };
  porton(0.45, 4.0);
  porton(8.65, 11.85);
  aviso('frente', 2.35, 2.95, 1.35, 1.68, G - 0.14, 'GARAJE', { fondo: 0xf0eeea, tinta: 0xb03030 });
  aviso('frente', 10.4, 11.0, 1.55, 1.88, G - 0.14, 'GARAJE', { fondo: 0xf0eeea, tinta: 0xb03030 });

  // office window with its blue-grey panel
  ventana('frente', 4.25, 6.0, 1.75, 3.25, G, { vidrio: 0x74858a, marco: ALU, nx: 2, ny: 1 });
  caja(4.25, 6.0, 1.2, 1.75, G - 0.05, G, 'liso', 0x7f939f);
  // glazed entrance
  ventana('frente', 6.55, 8.25, 1.12, 3.22, G, { vidrio: 0x5b6e6e, marco: ALU, nx: 2, ny: 1 });
  pano('frente', 6.6, 8.2, 2.68, 2.72, G - 0.08, 'metal', ALU);
  caja(7.33, 7.36, 1.8, 2.4, G - 0.13, G, 'metal', 0xd5d8d8);
  caja(7.44, 7.47, 1.8, 2.4, G - 0.13, G, 'metal', 0xd5d8d8);
  // number plate and intercom
  caja(6.15, 6.42, 2.8, 2.95, R - 0.03, R, 'metal', 0x35302d);
  caja(6.2, 6.34, 2.35, 2.55, R - 0.05, R, 'metal', 0x2a2a2a);

  // stone stairs
  for (let i = 0; i < 7; i++) {
    const z = -1.1 + 0.3 * i, y = 0.16 * (i + 1);
    caja(6.4, 8.25, 0, y, z, G, 'concreto', 0x77746b);
    caja(6.4, 8.25, y - 0.035, y, z - 0.03, z, 'concreto', 0x97938a);
  }
  // sloping brick walls beside the stairs, with steel handrails
  const muro = (x0, x1) => {
    const zs = [-1.45, -0.9, R], hs = [0.65, 0.65, 1.45];
    for (let k = 0; k < 2; k++) {
      for (const x of [x0, x1])
        cuad([x, 0, zs[k]], [x, 0, zs[k + 1]], [x, hs[k + 1], zs[k + 1]], [x, hs[k], zs[k]], 'ladrillo', LAD);
      cuad([x0, hs[k], zs[k]], [x1, hs[k], zs[k]], [x1, hs[k + 1], zs[k + 1]], [x0, hs[k + 1], zs[k + 1]], 'ladrillo', LAD2);
    }
    pano('frente', x0, x1, 0, 0.65, -1.45, 'ladrillo', LAD);
    const xm = (x0 + x1) / 2, ht = z => 0.65 + (z + 0.9) * 0.8 / 2.1;
    for (let k = 0; k < 5; k++) {
      const z = -0.88 + k * 0.49;
      caja(xm - 0.02, xm + 0.02, ht(z) - 0.08, ht(z) + 0.88, z, z + 0.04, 'metal', 0xb4babd);
    }
    const za = -0.95, zb = 1.15;
    for (let k = 0; k < 5; k++) {
      const d = 0.2 + k * 0.165, g = k === 4 ? 0.055 : 0.03;
      cuad([xm, ht(za) + d, za], [xm, ht(zb) + d, zb], [xm, ht(zb) + d + g, zb], [xm, ht(za) + d + g, za], 'metal', 0xb4babd);
    }
    cuad([xm - 0.03, ht(za) + 0.915, za], [xm + 0.03, ht(za) + 0.915, za],
      [xm + 0.03, ht(zb) + 0.915, zb], [xm - 0.03, ht(zb) + 0.915, zb], 'metal', 0xb4babd);
  };
  muro(6.15, 6.4);
  muro(8.25, 8.5);

  // brick planter and name monolith
  caja(3.1, 6.15, 0, 0.6, -1.45, -1.23, 'ladrillo', LAD);
  caja(3.1, 6.15, 0.6, 0.67, -1.47, -1.21, 'ladrillo', LAD2);
  caja(3.1, 3.32, 0, 0.6, -1.23, 1.0, 'ladrillo', LAD);
  caja(3.1, 3.32, 0.6, 0.67, -1.21, 1.0, 'ladrillo', LAD2);
  caja(3.1, 3.5, 0, 0.92, 0.6, 1.0, 'ladrillo', LAD);
  caja(3.32, 6.15, 0, 0.45, -1.23, 1.0, 'liso', 0x4a3b2c);
  caja(4.35, 5.65, 0.45, 1.3, -0.15, 0.1, 'ladrillo', LAD);
  caja(4.3, 5.7, 1.3, 1.37, -0.2, 0.15, 'ladrillo', LAD2);
  aviso('frente', 4.5, 5.5, 0.92, 1.22, -0.17, 'el jardín', { fondo: 0x4a3a33, tinta: 0xe8e4da });
  const setos = [[3.4, 4.1, 0.86, -1.1, -0.4], [4.1, 4.9, 0.8, -1.15, -0.5], [4.95, 5.8, 0.88, -1.1, -0.45], [3.6, 4.25, 0.95, -0.35, 0.3]];
  for (const s of setos) {
    caja(s[0], s[1], 0.45, s[2], s[3], s[4], 'liso', 0x3f5a2a);
    caja(s[0] + 0.1, s[1] - 0.1, s[2], s[2] + 0.1, s[3] + 0.1, s[4] - 0.1, 'liso', 0x4e6c33);
  }

  // ---------- light wells on the left side ----------
  for (let i = 0; i < 5; i++) {
    const y = i === 0 ? 1.2 : f(i - 1) + 1.1;
    ventana('izq', 6.2, 6.95, y, y + 1.1, 1.7, { vidrio: 0x87959b, marco: ALU });
    ventana('izq', 14.7, 16.3, y, y + 1.2, 3.5, { vidrio: 0x93a1a7, marco: ALU, nx: 2 });
    ventana('izq', 17.6, 19.2, y, y + 1.2, 3.5, { vidrio: 0x93a1a7, marco: ALU, nx: 2 });
    ventana('fondo', 1.0, 2.6, y, y + 1.2, 13.9, { vidrio: 0x93a1a7, marco: ALU, nx: 2 });
    ventana('frente', 1.0, 2.6, y, y + 1.2, 20, { vidrio: 0x93a1a7, marco: ALU, nx: 2 });
  }

  // ---------- rear facade ----------
  for (let i = 0; i < 5; i++) {
    const y = i === 0 ? 1.1 : f(i - 1) + 1.1;
    for (const a of [[0.9, 2.9], [3.9, 5.6], [6.5, 8.2], [9.2, 11.2]]) {
      ventana('fondo', a[0], a[1], y, y + 1.25, 26.9, { vidrio: 0xa3afb4, marco: ALU, nx: 2 });
      caja(a[0] - 0.06, a[1] + 0.06, y - 0.12, y, 26.9, 26.97, 'ladrillo', LAD2);
    }
    if (i > 0) caja(0.1, 12, f(i - 1), f(i - 1) + 0.2, 26.9, 26.93, 'ladrillo', LAD2);
  }
}
