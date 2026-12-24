export const medidas = { ancho: 27.9, fondo: 33.0, alto: 21.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5623f, BR2 = 0x9c5236, GR = 0x8b8d94, OSC = 0x34383f, CON = 0x9a9a96;
  const X0 = 2.65, X1 = 27.5, ZF = 0.35, ZB = 11.5;
  const RX0 = 1.05, RX1 = 27.75, RZ0 = 16.25, RZ1 = 32.9;
  const H1 = 4.6, P = 2.7, TOP = 17.7, N = 5;
  const PISO = 1.5, ZG = 1.3;
  const CX0 = 7.95, CX1 = 22.2, CM = (CX0 + CX1) / 2;
  const EX0 = 15.1, EX1 = 18.9;

  // ---------- Main volumes (H-shaped plan) ----------
  caja(X0, X1, 4.1, TOP, ZF, ZB, 'ladrillo', BR);
  caja(X0, EX0, 0, 4.1, ZG, ZB, 'ladrillo', BR);
  caja(EX1, X1, 0, 4.1, ZG, ZB, 'ladrillo', BR);
  caja(EX0, EX1, 0, 4.1, 2.2, ZB, 'liso', 0x6d7076);
  caja(12.5, 17.4, 0, TOP, ZB, RZ0, 'ladrillo', BR2);
  caja(RX0, RX1, 0, TOP, RZ0, RZ1, 'ladrillo', BR);
  // oblique left boundary of the rear block
  cuad([0.12, 0, RZ0], [RX0, 0, RZ1], [RX0, 18.3, RZ1], [0.12, 18.3, RZ0], 'ladrillo', BR);
  cuad([0.12, 0, RZ0], [RX0, 0, RZ0], [RX0, 18.3, RZ0], [0.12, 18.3, RZ0], 'ladrillo', BR);
  cuad([0.12, 18.3, RZ0], [RX0, 18.3, RZ0], [RX0, 18.3, RZ1], [0.6, 18.3, 24.66], 'concreto', CON);

  // ---------- Grey slab bands ----------
  caja(2.59, 27.56, 4.1, H1, 0.15, 11.56, 'liso', GR);
  caja(RX0, 27.79, 4.2, H1, RZ0 - 0.05, 32.95, 'liso', GR);
  pano('frente', 0.14, RX0, 4.2, H1, RZ0 - 0.03, 'liso', GR);
  for (let k = 0; k < N - 1; k++) {
    const y = H1 + k * P + 2.3;
    caja(2.59, 27.56, y, y + 0.4, 0.2, 11.56, 'liso', GR);
    caja(RX0, 27.79, y, y + 0.4, RZ0 - 0.05, 32.95, 'liso', GR);
    pano('frente', 0.14, RX0, y, y + 0.4, RZ0 - 0.03, 'liso', GR);
  }

  // ---------- Roofs ----------
  caja(2.59, 27.56, TOP, 18.4, -0.08, 11.56, 'concreto', 0x85868a);
  techo(2.9, 27.2, 0.3, 11.2, 18.43, 'concreto', 0x77756f);
  caja(RX0, 27.79, TOP, 18.4, RZ0 - 0.05, 32.95, 'concreto', 0x85868a);
  techo(1.4, 27.4, 16.6, 32.5, 18.43, 'concreto', 0x77756f);
  caja(12.5, 17.4, TOP, 20.4, ZB - 0.5, RZ0 + 0.5, 'ladrillo', BR2);
  caja(12.4, 17.5, 20.4, 20.6, ZB - 0.6, RZ0 + 0.6, 'concreto', CON);
  // chimney
  caja(14.4, 16.0, 18.4, 20.7, 3.0, 4.4, 'ladrillo', BR);
  caja(14.25, 16.15, 20.7, 21.0, 2.85, 4.55, 'liso', 0x6b4a3e);

  // ---------- Upper main facade ----------
  const zc = 0.29;
  // glass tones by floor: [left flat, left group, right group, right flat]
  const tono = [
    [0xb9bcc6, 0xa9adb9, 0xd6d8d3, 0xd3d6d3],
    [0xc3c8c6, 0xc6cac6, 0xbcc3c2, 0x8b9298],
    [0xa9bab8, 0x7e8b9b, 0x9da3a5, 0xcdd2d2],
    [0xbdbcb5, 0xb9b7ae, 0xc0c6ca, 0xc9ced2],
    [0x9eabb2, 0xbccad3, 0xb4c0c8, 0xc3cacc]
  ];
  const barras = [
    [0, 0, 0, 0],
    [1, 1, 0, 0],
    [0, 1, 1, 1],
    [0, 0, 1, 1],
    [0, 0, 1, 1]
  ];
  const oscuro = 0x4d565f;
  const modulo = (a, b, y0, vid, bajo) => {
    const ang = (b - a) * 0.19;
    ventana('frente', a, b - ang, y0 + 0.87, y0 + 2.27, zc, {vidrio: vid, marco: OSC, grosor: 0.06, saliente: 0.05});
    ventana('frente', b - ang, b, y0 + 0.87, y0 + 2.27, zc, {vidrio: vid, marco: OSC, grosor: 0.05, saliente: 0.05});
    ventana('frente', a, b, y0 + 0.04, y0 + 0.87, zc, {vidrio: bajo, marco: OSC, grosor: 0.06, saliente: 0.05});
  };
  for (let k = 0; k < N; k++) {
    const y0 = H1 + k * P;
    const t = tono[k], r = barras[k];
    caja(3.05, 5.45, y0, y0 + 2.3, zc, 0.4, 'metal', OSC);
    caja(24.7, 27.1, y0, y0 + 2.3, zc, 0.4, 'metal', OSC);
    caja(CX0, CX1, y0, y0 + 2.3, zc, 0.4, 'metal', OSC);
    modulo(3.05, 5.45, y0, t[0], r[0] ? oscuro : t[0]);
    modulo(24.7, 27.1, y0, t[3], (r[3] || k === 1) ? oscuro : t[3]);
    const w = (CX1 - CX0 - 0.16) / 6;
    for (let i = 0; i < 6; i++) {
      const der = i >= 3;
      const a = CX0 + i * w + (der ? 0.16 : 0);
      let v = der ? t[2] : t[1];
      if ((k === 2 && i === 4) || (k === 4 && i === 4) || (k === 0 && i === 1)) v = 0x59626a;
      let bajo = (der ? r[2] : r[1]) ? oscuro : (der ? t[2] : t[1]);
      if (k === 0 && der) bajo = i === 3 ? 0xb9bcb8 : 0x5a5f60;
      if (k === 1 && i === 3) bajo = 0x8a4538;
      modulo(a, a + w, y0, v, bajo);
    }
    // central post dividing the two flats
    caja(CM - 0.08, CM + 0.08, y0, y0 + 2.3, 0.21, 0.35, 'metal', 0x4a4e56);
    // white railings in the lower panes
    const op = {alto: 0.74, color: 0xd5d8d8, cada: 0.22};
    if (r[0]) baranda('frente', 3.12, 5.38, y0 + 0.05, zc, op);
    if (r[1]) baranda('frente', CX0 + 0.08, CM - 0.1, y0 + 0.05, zc, op);
    if (r[2]) baranda('frente', CM + 0.1, CX1 - 0.08, y0 + 0.05, zc, op);
    if (r[3]) baranda('frente', 24.77, 27.03, y0 + 0.05, zc, op);
  }

  // ---------- Recessed ground floor ----------
  const gv = {vidrio: 0xb4b8b3, marco: OSC, ny: 2};
  ventana('frente', 3.0, 5.6, PISO + 0.05, 4.05, ZG, {...gv, nx: 2});
  ventana('frente', 8.2, 14.75, PISO + 0.05, 4.05, ZG, {...gv, nx: 6});
  ventana('frente', 19.75, 22.1, PISO + 0.05, 4.05, ZG, {...gv, nx: 3});
  ventana('frente', 24.5, 27.0, PISO + 0.05, 4.05, ZG, {...gv, nx: 3});
  caja(7.8, 8.15, PISO, 4.1, 0.9, ZG, 'liso', GR);
  caja(14.8, 15.1, PISO, 4.1, 0.9, ZG, 'liso', GR);
  caja(22.15, 22.5, PISO, 4.1, 0.9, ZG, 'liso', GR);
  // entrance: glazed lobby front at the back of the recess
  caja(EX0, EX1, 0, PISO, 1.2, 2.2, 'concreto', 0xa3a19b);
  ventana('frente', EX0 + 0.05, EX1 - 0.05, PISO, 4.05, 2.2, {vidrio: 0x3f4a4f, marco: 0x24272b, nx: 3, grosor: 0.06});
  caja(16.1, 17.9, PISO, PISO + 0.03, 1.3, 2.05, 'liso', 0x3a3a3a);
  // lettering
  aviso('frente', 16.05, 18.1, 4.22, 4.46, 0.13, 'EDIFICIO  TERUEL', {fondo: GR, tinta: 0x24262b});
  aviso('frente', 18.95, 19.7, 3.6, 3.9, ZG - 0.03, '10-50', {fondo: BR, tinta: 0x17181a});

  // ---------- Entrance steps ----------
  const NS = 9, zs = -1.4, paso = (1.2 - zs) / NS;
  for (let i = 0; i < NS; i++) {
    caja(EX0, EX1, 0, PISO * (i + 1) / NS, zs + i * paso, zs + (i + 1) * paso, 'concreto', i % 2 ? 0xaaa8a2 : 0xb6b4ae);
  }
  for (const x of [EX0 + 0.12, EX1 - 0.12]) {
    caja(x - 0.025, x + 0.025, 1.3, 2.45, 1.05, 1.1, 'metal', 0x1d1f22);
    caja(x - 0.025, x + 0.025, 0.05, 1.1, -1.25, -1.2, 'metal', 0x1d1f22);
    cuad([x, 1.02, -1.25], [x, 2.37, 1.1], [x, 2.45, 1.1], [x, 1.1, -1.25], 'metal', 0x1d1f22);
    cuad([x - 0.03, 1.1, -1.25], [x + 0.03, 1.1, -1.25], [x + 0.03, 2.45, 1.1], [x - 0.03, 2.45, 1.1], 'metal', 0x1d1f22);
  }

  // ---------- Raised brick terrace ----------
  const TX = 4.0;
  for (const [a, b] of [[TX, EX0], [EX1, X1]]) {
    caja(a, b, 0, PISO, -1.36, ZG, 'ladrillo', BR);
    caja(a, b, 0, 1.58, -1.4, -0.9, 'ladrillo', BR);
    caja(a, b, 1.58, 1.7, -1.42, -0.88, 'ladrillo', BR2);
    techo(a, b, -0.88, ZG, PISO + 0.01, 'concreto', 0x8f8b84);
  }
  // splayed left return with the basement grille
  cuad([X0, 0, ZG], [TX, 0, -1.4], [TX, 1.7, -1.4], [X0, 1.7, ZG], 'ladrillo', BR);
  cuad([X0, 1.7, ZG], [3.325, 1.7, -0.05], [TX, 1.7, -1.4], [TX, 1.7, ZG], 'concreto', 0x8f8b84);
  const pt = (t, y) => [X0 + 1.35 * t - 0.027, y, ZG - 2.7 * t - 0.014];
  cuad(pt(0.2, 0.75), pt(0.85, 0.75), pt(0.85, 1.25), pt(0.2, 1.25), 'metal', 0x1f2124);
  // concrete scuppers on the terrace wall
  for (const x of [6.3, 9.8, 13.2, 20.9, 24.2, 26.8]) {
    caja(x - 0.09, x + 0.09, 0.98, 1.2, -1.46, -1.38, 'concreto', 0xb9b5ab);
    pano('frente', x - 0.05, x + 0.05, 1.05, 1.16, -1.47, 'liso', 0x25231f);
  }
  // planters with sword-leaf plants
  const jardin = (a, b, n) => {
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const xa = a + i * w + 0.03, xb = a + (i + 1) * w - 0.03;
      caja(xa, xb, 1.68, 2.0, -1.32, -0.92, 'concreto', i % 2 ? 0x8d8d87 : 0xa5a49d);
      for (let j = 0; j < 9; j++) {
        const x = xa + 0.1 + (xb - xa - 0.2) * j / 8;
        const h = 0.65 + 0.12 * ((j * 5 + i * 3) % 4);
        const d = 0.07 * (((j * 7 + i) % 5) - 2);
        const z = -1.2 + 0.09 * (j % 3);
        const xt = Math.max(xa, Math.min(xb, x + d));
        cuad([x - 0.06, 1.95, z], [x + 0.06, 1.95, z], [xt + 0.02, 2.0 + h, z + d * 0.4], [xt - 0.02, 2.0 + h, z + d * 0.4],
          'liso', j % 3 === 0 ? 0x71874e : (j % 3 === 1 ? 0x4c6838 : 0x5c7741));
      }
    }
  };
  jardin(4.1, 14.9, 7);
  jardin(19.1, 27.4, 6);

  // ---------- Side walls of the front block ----------
  caja(2.59, 2.7, 0, TOP, 2.2, 2.6, 'liso', GR);
  caja(27.45, 27.56, 0, TOP, 2.2, 2.6, 'liso', GR);
  for (let k = 0; k < N; k++) {
    const y0 = H1 + k * P;
    for (const [cara, p] of [['izq', X0], ['der', X1]]) {
      ventana(cara, 8.8, 11.2, y0 + 0.05, y0 + 2.25, p, {vidrio: 0x9fadb5, marco: OSC, nx: 2, ny: 2, saliente: 0.05});
      ventana(cara, 6.0, 6.6, y0 + 1.25, y0 + 1.8, p, {vidrio: 0x3f474d, marco: OSC, grosor: 0.05, saliente: 0.05});
    }
  }
  ventana('izq', 6.0, 7.2, 0.9, 1.3, X0, {vidrio: 0x2f3438, marco: OSC, saliente: 0.05, nx: 3});

  // ---------- Courtyards and rear facade ----------
  for (let k = -1; k < N; k++) {
    const y0 = k < 0 ? 1.6 : H1 + k * P;
    const op = {vidrio: 0x9aa6ac, marco: OSC, nx: 2};
    for (const [a, b] of [[4.2, 6.8], [8.4, 11.0], [19.0, 21.6], [23.2, 25.8]]) {
      ventana('fondo', a, b, y0 + 0.8, y0 + 2.2, ZB, op);
      ventana('frente', a, b, y0 + 0.8, y0 + 2.2, RZ0, op);
    }
    for (const [a, b] of [[2.0, 4.6], [7.0, 13.6], [15.2, 21.8], [24.2, 26.8]]) {
      ventana('fondo', a, b, y0 + 0.1, y0 + 2.25, RZ1, {vidrio: 0xa5b0b5, marco: OSC, nx: b - a > 4 ? 3 : 1, ny: 2, saliente: 0.05});
    }
  }
}
