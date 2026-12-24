export const medidas = { ancho: 24.1, fondo: 21.9, alto: 15.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedbd3, BLANCO2 = 0xd2cfc7, GRIS = 0x9b9c9a, JUNTA = 0x8f8d88;
  const VID = 0x2b3238, MARCO = 0x55595c, ALU = 0xe6e8e8, METAL = 0x9a9d9e;
  const MAD1 = 0xad7842, MAD2 = 0x8b5440, AZUL = 0x1c3a85, AZUL2 = 0x2050c0;
  const NAVY = 0x17305f, CELESTE = 0x2f88d2;

  // Helpers valid for both street faces: a = along the face, d = depth from the street
  const B = (c, a0, a1, y0, y1, d0, d1, m, col) =>
    c === 'frente' ? caja(a0, a1, y0, y1, d0, d1, m, col) : caja(d0, d1, y0, y1, a0, a1, m, col);
  const P = (c, a, y, d) => c === 'frente' ? [a, y, d] : [d, y, a];

  // ---------- MAIN VOLUMES ----------
  caja(1.1, 24.0, 0, 3.9, 1.1, 11.8, 'liso', BLANCO2);
  caja(3.5, 24.0, 0, 3.9, 11.8, 21.8, 'liso', BLANCO2);
  caja(1.1, 24.0, 3.9, 6.6, 1.1, 21.8, 'liso', BLANCO);
  caja(5.6, 24.0, 6.6, 12.6, 1.1, 21.8, 'liso', BLANCO);
  caja(1.1, 5.6, 6.6, 12.6, 5.6, 21.8, 'liso', BLANCO);
  techo(5.7, 23.9, 1.2, 21.7, 12.62, 'concreto', 0x8f8e89);
  techo(1.2, 5.7, 5.7, 21.7, 12.62, 'concreto', 0x8f8e89);

  // ---------- RIBBON-WINDOW WINGS ----------
  function alaBandas(c, a0, a1, s) {
    // s = 1: chamfered end at a1; s = -1: chamfered end at a0
    const ch = 0.7, e = s > 0 ? a1 : a0;
    const f0 = s > 0 ? a0 : a0 + ch, f1 = s > 0 ? a1 - ch : a1;
    const cuna = (y0, y1, d, m, col) => {
      const k = e - s * ch;
      cuad(P(c, k, y0, d), P(c, e, y0, 1.1), P(c, e, y1, 1.1), P(c, k, y1, d), m, col);
      for (const y of [y0, y1])
        cuad(P(c, k, y, d), P(c, e, y, 1.1), P(c, k, y, 1.1), P(c, k, y, (d + 1.1) / 2), m, col);
    };
    for (const [y0, y1] of [[3.9, 5.0], [6.5, 7.9], [9.4, 10.8], [12.2, 12.6]]) {
      B(c, f0, f1, y0, y1, 0.3, 1.1, 'liso', BLANCO);
      cuna(y0, y1, 0.3, 'liso', BLANCO);
    }
    // roof parapet
    B(c, f0, f1, 12.6, 13.4, 0.3, 0.5, 'liso', BLANCO);
    cuad(P(c, e - s * ch, 12.6, 0.3), P(c, e, 12.6, 1.1), P(c, e, 13.4, 1.1), P(c, e - s * ch, 13.4, 0.3), 'liso', BLANCO);
    const n = Math.round((f1 - f0) / 1.35);
    for (const [y0, y1] of [[5.0, 6.5], [7.9, 9.4], [10.8, 12.2]]) {
      B(c, f0, f1, y0, y1, 0.5, 1.1, 'liso', 0x30363a);
      cuna(y0, y1, 0.5, 'vidrio', VID);
      ventana(c, f0, f1, y0, y1, 0.5, { vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.04, nx: n, ny: 1 });
      // white double rail at the sill
      B(c, f0, f1, y0 + 0.02, y0 + 0.09, 0.38, 0.5, 'metal', ALU);
      B(c, f0, f1, y0 + 0.31, y0 + 0.38, 0.38, 0.5, 'metal', ALU);
      const m = Math.round((f1 - f0) / 1.9);
      for (let i = 0; i <= m; i++) {
        const a = f0 + 0.03 + (f1 - f0 - 0.06) * i / m;
        B(c, a - 0.03, a + 0.03, y0, y0 + 0.36, 0.39, 0.5, 'metal', ALU);
      }
      const k = e - s * ch;
      for (const h of [0.02, 0.31])
        cuad(P(c, k, y0 + h, 0.42), P(c, e, y0 + h, 1.04), P(c, e, y0 + h + 0.07, 1.04), P(c, k, y0 + h + 0.07, 0.42), 'metal', ALU);
    }
    // glazed terrace on the roof
    const y2 = 14.65, y3 = 15.1;
    B(c, a0 + 0.1, a1 - 0.1, 12.6, y3, 4.5, 8.6, 'liso', BLANCO2);
    const q = Math.round((f1 - f0) / 1.3);
    for (let i = 0; i <= q; i++) {
      const a = f0 + 0.04 + (f1 - f0 - 0.08) * i / q;
      B(c, a - 0.035, a + 0.035, 13.4, y2, 0.36, 0.44, 'metal', ALU);
      cuad(P(c, a - 0.04, y2 + 0.05, 0.4), P(c, a + 0.04, y2 + 0.05, 0.4), P(c, a + 0.04, y3 + 0.05, 4.5), P(c, a - 0.04, y3 + 0.05, 4.5), 'metal', ALU);
    }
    B(c, f0, f1, y2 - 0.08, y2 + 0.03, 0.34, 0.46, 'metal', ALU);
    B(c, f0, f1, 14.0, 14.06, 0.37, 0.43, 'metal', ALU);
    cuad(P(c, f0, 13.4, 0.41), P(c, f1, 13.4, 0.41), P(c, f1, y2, 0.41), P(c, f0, y2, 0.41), 'vidrio', 0xb4c3c8);
    cuad(P(c, f0, y2, 0.4), P(c, f1, y2, 0.4), P(c, f1, y3, 4.5), P(c, f0, y3, 4.5), 'vidrio', 0xd6d2b0);
    for (const a of [f0, f1])
      cuad(P(c, a, 12.6, 0.45), P(c, a, 12.6, 4.5), P(c, a, y3, 4.5), P(c, a, y2, 0.45), 'vidrio', 0xb4c3c8);
  }
  alaBandas('frente', 5.7, 17.4, 1);
  alaBandas('izq', 8.6, 21.7, -1);

  // ---------- LEFT TOWER PIER ----------
  caja(1.1, 6.0, 12.6, 14.5, 5.6, 8.6, 'liso', BLANCO);
  caja(1.04, 6.05, 14.5, 14.62, 5.55, 8.65, 'metal', GRIS);
  inclinado(1.3, 5.9, 14.63, 5.7, 14.95, 8.5, 'liso', 0xd8c677);
  for (const y of [4.6, 6.1, 7.6, 9.1, 10.6, 12.1, 13.4])
    pano('izq', 5.65, 8.6, y, y + 0.025, 1.09, 'liso', JUNTA);

  // ---------- RIGHT TOWER, TALL STAIR WINDOW ----------
  caja(17.4, 24.0, 12.6, 14.4, 1.1, 6.0, 'liso', BLANCO);
  caja(17.35, 24.05, 14.4, 14.52, 1.04, 6.05, 'metal', GRIS);
  for (const y of [12.95, 13.4, 13.9]) pano('frente', 17.45, 24.0, y, y + 0.025, 1.09, 'liso', JUNTA);
  ventana('frente', 17.75, 21.7, 4.15, 12.5, 1.1, { vidrio: VID, marco: ALU, grosor: 0.08, saliente: 0.07, nx: 3, ny: 1 });
  for (const y of [5.0, 7.9, 10.8]) {
    caja(17.75, 21.7, y, y + 0.07, 0.98, 1.1, 'metal', ALU);
    caja(17.75, 21.7, y + 0.28, y + 0.35, 0.98, 1.1, 'metal', ALU);
    for (let i = 0; i <= 3; i++) {
      const x = 17.79 + 3.87 * i / 3;
      caja(x - 0.035, x + 0.035, y, y + 0.35, 0.99, 1.1, 'metal', ALU);
    }
  }
  for (const y of [6.6, 7.25, 9.5, 10.15]) caja(17.75, 21.7, y, y + 0.06, 1.01, 1.1, 'metal', ALU);
  for (const y of [1.0, 2.4, 3.9, 5.3, 6.7, 8.1, 9.5, 10.9, 12.3])
    pano('frente', 21.95, 24.0, y, y + 0.025, 1.09, 'liso', JUNTA);
  pano('frente', 23.55, 23.58, 0, 14.4, 1.085, 'liso', JUNTA);

  // ---------- CORNER BAY ----------
  caja(0.9, 5.6, 0, 3.5, 0.9, 5.6, 'liso', BLANCO2);
  caja(0.06, 5.65, 3.4, 4.4, 0.06, 5.6, 'liso', AZUL);
  caja(0.2, 5.65, 4.4, 6.6, 0.2, 5.6, 'liso', 0x7d5530);
  ventana('frente', 0.25, 5.2, 4.55, 6.2, 0.2, { vidrio: VID, marco: ALU, grosor: 0.06, nx: 4, ny: 1 });
  ventana('izq', 0.25, 5.2, 4.55, 6.2, 0.2, { vidrio: VID, marco: ALU, grosor: 0.06, nx: 4, ny: 1 });
  caja(0.25, 5.2, 4.82, 4.88, 0.1, 0.2, 'metal', ALU);
  caja(0.1, 0.2, 4.82, 4.88, 0.25, 5.2, 'metal', ALU);
  // slatted wood beside the window
  for (let y = 4.44; y < 6.15; y += 0.14) {
    caja(5.24, 5.65, y, y + 0.1, 0.15, 0.2, 'liso', MAD1);
    caja(0.15, 0.2, y, y + 0.1, 5.24, 5.6, 'liso', MAD1);
  }
  // balconies: floor, parapets, slats and railing
  const balcon = (y0, y1, piso, col, fondo) => {
    if (piso > 6.7) caja(0.2, 5.65, y0, piso, 0.2, 5.6, 'liso', BLANCO2);
    caja(0.2, 5.65, y0, y1, 0.2, 0.4, 'liso', fondo);
    caja(0.2, 0.4, y0, y1, 0.4, 5.6, 'liso', fondo);
    for (let y = y0 + 0.01; y < y1 - 0.08; y += 0.13) {
      caja(0.14, 5.65, y, y + 0.1, 0.14, 0.2, 'liso', col);
      caja(0.14, 0.2, y, y + 0.1, 0.2, 5.6, 'liso', col);
    }
    baranda('frente', 0.25, 5.6, y1, 0.3, { alto: 0.4, color: ALU, cada: 1.3 });
    baranda('izq', 0.25, 5.55, y1, 0.3, { alto: 0.4, color: ALU, cada: 1.3 });
  };
  balcon(6.25, 7.5, 6.6, MAD1, 0x7d5530);
  balcon(9.25, 10.5, 9.5, MAD2, 0x603729);
  // recessed rooms behind the balconies
  caja(1.9, 5.6, 6.6, 12.6, 1.9, 5.6, 'liso', 0xb9bab7);
  for (const [y0, y1] of [[6.7, 8.95], [9.6, 12.05]]) {
    for (const c of ['frente', 'izq']) {
      ventana(c, 2.0, 4.35, y0, y1, 1.9, { vidrio: VID, marco: ALU, nx: 2, ny: 1 });
      ventana(c, 4.4, 5.5, y0, y1, 1.9, { vidrio: VID, marco: ALU });
    }
  }
  // round corner columns
  const columna = (cx, cz, r, y0, y1) => {
    for (let i = 0; i < 10; i++) {
      const t0 = Math.PI * 2 * i / 10, t1 = Math.PI * 2 * (i + 1) / 10;
      const xa = cx + r * Math.cos(t0), za = cz + r * Math.sin(t0);
      const xb = cx + r * Math.cos(t1), zb = cz + r * Math.sin(t1);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', 0xa3a7a8);
    }
  };
  columna(0.95, 0.95, 0.29, 6.6, 9.25);
  columna(0.95, 0.95, 0.29, 9.5, 12.4);
  // projecting roof slab
  caja(0.35, 5.65, 12.4, 12.65, 0.35, 5.6, 'liso', 0xb5b6b3);
  caja(0.08, 5.7, 12.65, 13.05, 0.08, 5.65, 'concreto', 0xc9c8c3);
  techo(0.2, 5.6, 0.2, 5.55, 13.06, 'concreto', 0x96958f);
  for (let i = 0; i < 4; i++) {
    const a = 1.35 + i * 1.05;
    cuad([a, 12.39, 0.65], [a + 0.8, 12.39, 0.65], [a + 0.8, 12.39, 1.5], [a, 12.39, 1.5], 'liso', 0xe3e8e8);
    cuad([0.65, 12.39, a], [0.65, 12.39, a + 0.8], [1.5, 12.39, a + 0.8], [1.5, 12.39, a], 'liso', 0xe3e8e8);
  }

  // ---------- SIGNS ----------
  aviso('frente', 1.05, 4.25, 3.46, 4.34, 0.04, 'FARMATODO', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 4.3, 5.62, 3.46, 4.34, 0.04, '24 horas', { fondo: AZUL2, tinta: 0xe0344a });
  aviso('izq', 1.4, 4.6, 3.46, 4.34, 0.04, 'FARMATODO', { fondo: AZUL, tinta: 0xffffff });
  aviso('izq', 0.1, 1.35, 3.46, 4.34, 0.04, '24 horas', { fondo: AZUL2, tinta: 0xe0344a });
  const logo = (c, a) => {
    pano(c, a - 0.36, a + 0.36, 3.54, 4.26, 0.045, 'liso', 0xf4f6fa);
    const petalo = (u, v, w, h) => cuad(P(c, a + u - w, v, 0.03), P(c, a + u, v - h, 0.03), P(c, a + u + w, v, 0.03), P(c, a + u, v + h, 0.03), 'liso', AZUL);
    petalo(-0.16, 4.02, 0.14, 0.16);
    petalo(0.16, 4.02, 0.14, 0.16);
    petalo(0, 3.74, 0.12, 0.15);
  };
  logo('frente', 0.6);
  logo('izq', 5.05);
  // rental banners
  const lona = (c, a0, a1) => {
    const T = { fondo: 0xe6d655, tinta: 0x2a2a26 };
    aviso(c, a0, a1, 6.92, 7.45, 0.1, 'ARRIENDO', T);
    aviso(c, a0, a1, 6.62, 6.92, 0.1, 'EDIFICIO OFICINAS', T);
    aviso(c, a0, a1, 6.32, 6.62, 0.1, '310 346 8092', T);
    aviso(c, a0, a1, 6.02, 6.32, 0.1, '316 241 6444', T);
  };
  lona('frente', 0.3, 3.15);
  lona('izq', 0.3, 3.15);
  aviso('frente', 13.6, 16.5, 10.2, 10.7, 0.27, 'ARRIENDA', { fondo: 0xe0d276, tinta: 0x2a2a26 });
  aviso('frente', 13.6, 16.5, 9.65, 10.2, 0.27, '310 346 80 92', { fondo: 0xe0d276, tinta: 0x2a2a26 });

  // ---------- SHOPFRONTS ----------
  // Film with navy and blue blobs
  function vinilo(c, a0, a1, y0, y1, p) {
    pano(c, a0, a1, y0, y1, p - 0.015, 'vidrio', 0xc2e4ea);
    const q = p - 0.03;
    const n = Math.max(2, Math.floor((a1 - a0) / 0.8)), w = (a1 - a0) / n, dy = (y1 - y0) / 5;
    const trap = (a, ya, wa, yb, wb, col) =>
      cuad(P(c, a - wa, ya, q), P(c, a + wa, ya, q), P(c, a + wb, yb, q), P(c, a - wb, yb, q), 'liso', col);
    for (let j = 0; j < 5; j++) for (let i = 0; i < n; i++) {
      const a = a0 + w * (i + 0.5), y = y0 + dy * (j + 0.42), lado = (i + j) % 2 ? 1 : -1;
      const an = a + lado * 0.18, ac = a - lado * 0.17;
      trap(an, y - 0.15, 0.07, y - 0.06, 0.16, NAVY);
      trap(an, y - 0.06, 0.16, y + 0.06, 0.16, NAVY);
      trap(an, y + 0.06, 0.16, y + 0.15, 0.07, NAVY);
      trap(ac, y - 0.14, 0.09, y, 0.16, CELESTE);
      trap(ac, y, 0.16, y + 0.12, 0.13, CELESTE);
      if (j < 4) {
        const ys = y + dy * 0.5;
        trap(a - 0.08, ys - 0.06, 0.05, ys + 0.06, 0.08, i % 2 ? NAVY : CELESTE);
        trap(a + 0.1, ys - 0.05, 0.08, ys + 0.05, 0.05, i % 2 ? CELESTE : NAVY);
      }
    }
  }
  function vitrina(c, a0, a1, p, film) {
    B(c, a0, a1, 0, 0.14, p - 0.08, p, 'metal', METAL);
    pano(c, a0, a1, 2.95, 3.35, p - 0.015, 'vidrio', 0x39444a);
    if (film) vinilo(c, a0, a1, 0.14, 2.95, p);
    else {
      pano(c, a0, a1, 0.14, 2.65, p - 0.015, 'vidrio', 0x46565c);
      pano(c, a0, a1, 2.65, 2.95, p - 0.02, 'liso', 0xdfe6e4);
    }
    B(c, a0, a1, 2.93, 2.98, p - 0.06, p, 'metal', METAL);
    for (const a of [a0, a1 - 0.07]) B(c, a, a + 0.07, 0.14, 3.35, p - 0.08, p, 'metal', METAL);
    for (let i = 1; i < 3; i++) {
      const a = a0 + (a1 - a0) * i / 3;
      B(c, a - 0.012, a + 0.012, 0.14, 2.93, p - 0.045, p, 'metal', 0x9fb4b8);
    }
  }
  vitrina('frente', 6.0, 9.85, 1.1, false);
  vitrina('frente', 9.95, 13.7, 1.1, true);
  vitrina('frente', 14.1, 17.7, 1.1, true);
  vitrina('frente', 18.1, 21.85, 1.1, true);
  caja(9.82, 9.98, 0, 3.35, 0.98, 1.1, 'metal', 0xb4b6b5);
  for (const x of [5.6, 13.7, 17.7]) caja(x, x + 0.4, 0, 3.35, 0.85, 1.1, 'liso', 0xcfccc4);
  // lettering and promotional unit in the clear window
  aviso('frente', 7.6, 9.7, 0.75, 1.05, 1.05, '¡COMPRA EN LINEA!', { fondo: 0x46565c, tinta: 0x2b55b5 });
  aviso('frente', 6.7, 7.3, 0.2, 1.1, 1.05, 'Sident', { fondo: 0x2467c4, tinta: 0xffffff });
  pano('frente', 8.0, 8.35, 1.75, 2.0, 1.05, 'liso', 0xe2b13c);
  pano('frente', 8.45, 8.75, 1.45, 1.7, 1.05, 'liso', 0xe2b13c);
  // continuous metal louvre
  caja(5.65, 21.95, 3.35, 3.9, 0.72, 1.1, 'metal', 0x7f8282);
  for (let i = 0; i < 5; i++) caja(5.65, 21.98, 3.37 + i * 0.108, 3.44 + i * 0.108, 0.66, 0.72, 'metal', 0xa9abaa);

  // Corner entrance
  caja(0.86, 1.3, 0, 3.4, 0.84, 1.3, 'liso', BLANCO);
  caja(5.25, 5.6, 0, 3.4, 0.84, 0.9, 'liso', BLANCO);
  caja(1.3, 5.25, 2.65, 3.15, 0.82, 0.9, 'metal', 0x8b8d8c);
  for (let i = 0; i < 5; i++) caja(1.3, 5.25, 2.67 + i * 0.095, 2.73 + i * 0.095, 0.79, 0.82, 'metal', 0xb0b1af);
  ventana('frente', 1.32, 2.45, 0.08, 2.62, 0.9, { vidrio: 0x5a6c70, marco: METAL, grosor: 0.05 });
  ventana('frente', 4.1, 5.22, 0.08, 2.62, 0.9, { vidrio: 0x5a6c70, marco: METAL, grosor: 0.05 });
  pano('frente', 2.45, 4.1, 0, 2.62, 0.88, 'vidrio', 0x20272b);
  caja(2.45, 4.1, 2.4, 2.62, 0.83, 0.9, 'metal', 0xc3c6c5);
  for (const x of [2.45, 2.72, 3.8, 4.05]) caja(x, x + 0.05, 0, 2.4, 0.83, 0.9, 'metal', 0xb5b8b8);
  aviso('frente', 2.52, 2.71, 0.15, 1.7, 0.84, 'F', { fondo: 0x9b2c62, tinta: 0xffffff });
  aviso('frente', 3.86, 4.04, 0.15, 1.7, 0.84, 'F', { fondo: 0x3d3f86, tinta: 0xffffff });
  for (const [a0, a1] of [[1.38, 2.39], [4.16, 5.16]]) {
    aviso('frente', a0, a1, 0.25, 1.35, 0.82, 'ANTI-IMPERFECCIONES', { fondo: 0x3fb0b5, tinta: 0xffffff });
    aviso('frente', a0, a0 + 0.42, 1.2, 1.35, 0.81, 'NUEVA', { fondo: 0xc93a3a, tinta: 0xffffff });
    aviso('frente', a0, a1, 0.13, 0.25, 0.82, 'FARMATODO', { fondo: AZUL, tinta: 0xffffff });
    pano('frente', a0 + 0.45, a0 + 0.6, 0.3, 0.62, 0.81, 'liso', 0xf0f3f3);
    pano('frente', a0 + 0.66, a0 + 0.78, 0.3, 0.55, 0.81, 'liso', 0xe5ecec);
  }

  // Left side street: shop windows
  vitrina('izq', 1.75, 5.2, 0.9, true);
  vitrina('izq', 8.8, 11.5, 1.1, true);
  caja(0.86, 0.9, 0, 3.4, 5.25, 5.6, 'liso', BLANCO);
  caja(0.95, 1.1, 3.35, 3.9, 8.65, 11.75, 'metal', 0x8b8d8c);

  // Recessed arcade at the rear of the side street
  for (const z of [14.8, 18.0]) caja(1.15, 1.6, 0, 3.9, z, z + 0.45, 'liso', BLANCO);
  caja(0.5, 3.5, 0, 3.9, 21.3, 21.7, 'liso', BLANCO);
  ventana('izq', 12.2, 14.9, 0.1, 3.1, 3.5, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  ventana('izq', 15.4, 17.4, 0.05, 2.7, 3.5, { vidrio: 0x3a4246, marco: 0x7b5a3c, nx: 2, ny: 1 });
  ventana('izq', 18.2, 20.9, 0.9, 3.1, 3.5, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });

  // ---------- RIGHT SIDE: BLANK WALL ----------
  pano('der', 2.4, 21.7, 0, 12.5, 24.02, 'concreto', 0x9d9b95);
  for (const y of [1.6, 3.9, 6.7, 9.5]) pano('der', 1.15, 21.7, y, y + 0.03, 24.035, 'liso', 0x7d7b76);
  for (const z of [2.4, 7.2, 12.0, 16.8]) pano('der', z, z + 0.03, 0, 12.5, 24.035, 'liso', 0x7d7b76);

  // ---------- BACK ----------
  for (const y of [5.0, 7.9, 10.8])
    rejilla(2.2, 23.0, y, y + 1.4, 5, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, 21.8, { vidrio: VID, marco: ALU, nx: 3, ny: 1 }), { margenX: 0.35, margenY: 0 });
  ventana('fondo', 5.0, 7.0, 0.05, 2.5, 21.8, { vidrio: 0x3a4246, marco: METAL, nx: 2, ny: 1 });
  pano('fondo', 14.0, 17.2, 0, 2.9, 21.83, 'metal', 0x858987);
  for (const y of [3.9, 6.7, 9.6]) pano('fondo', 1.2, 23.9, y, y + 0.03, 21.82, 'liso', JUNTA);

  // ---------- ROOF ----------
  caja(9.0, 23.9, 12.6, 13.2, 21.55, 21.8, 'liso', BLANCO);
  caja(23.75, 24.0, 12.6, 13.2, 6.0, 21.55, 'liso', BLANCO);
  caja(1.1, 9.0, 12.6, 13.2, 21.6, 21.8, 'liso', BLANCO);
  caja(18.6, 20.4, 12.6, 13.6, 12.0, 13.6, 'metal', 0xa4a7a6);
  caja(14.0, 15.6, 12.6, 13.5, 15.0, 16.4, 'metal', 0xa4a7a6);
}
