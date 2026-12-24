export const medidas = { ancho: 12, fondo: 13.4, alto: 14.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0x8c8071, CON2 = 0x7d7265, OSC = 0x26231f, MAR = 0x2b2622, BLA = 0xd6d4cc;
  const yB = 2.8, yT = 12.95, yR = 13.35, yP = 13.72;
  const gx0 = 1.0, gx1 = 11.0;

  // ---------- Upper massing (L-shaped, following the lot) ----------
  caja(0.03, 8.5, yB, yR, 0.25, 13.2, 'concreto', CON);
  caja(8.5, 11.97, yB, yR, 0.25, 11.8, 'concreto', CON);
  // slab lines on the party walls and the back
  for (const y of [yB, 5.4, 8.0, 10.6]) {
    caja(0, 8.52, y, y + 0.25, 0.5, 13.24, 'concreto', CON2);
    caja(8.5, 12, y, y + 0.25, 0.5, 11.84, 'concreto', CON2);
  }

  // ---------- Concrete frame of the main facade ----------
  caja(0, gx0, yB, yP, 0, 0.5, 'concreto', CON);
  caja(gx1, 12, yB, yP, 0, 0.5, 'concreto', CON);
  caja(gx0, gx1, yT, yP, 0, 0.5, 'concreto', CON);
  caja(0, 12, yP, yP + 0.09, -0.08, 0.5, 'concreto', 0x5f574d);

  // rounded upper corners of the glazed opening
  const R = 0.85, N = 8;
  for (let i = 0; i < N; i++) {
    const t0 = (i / N) * Math.PI / 2, t1 = ((i + 1) / N) * Math.PI / 2;
    const d0 = R * (1 - Math.cos(t0)), d1 = R * (1 - Math.cos(t1));
    const y0 = yT - R + R * Math.sin(t0), y1 = yT - R + R * Math.sin(t1);
    for (const s of [0, 1]) {
      const xa = s ? gx1 - d0 : gx0 + d0, xb = s ? gx1 - d1 : gx0 + d1;
      cuad([xa, y0, -0.01], [xb, y1, -0.01], [xb, yT + 0.04, -0.01], [xa, yT + 0.04, -0.01], 'concreto', CON);
      cuad([xa, y0, -0.01], [xb, y1, -0.01], [xb, y1, 0.24], [xa, y0, 0.24], 'concreto', CON2);
    }
  }

  // ---------- Curtain wall ----------
  const W = 1.24;
  const anchos = [0.4, W, W, W, 0.5, 0.5, W, W, 0.76, W, 0.4];
  const xs = [gx0];
  for (const a of anchos) xs.push(xs[xs.length - 1] + a);
  xs[xs.length - 1] = gx1;
  const filas = [[3.4, 5.2], [5.9, 7.8], [8.5, 10.4], [11.0, yT]];
  const telas = [0x9a8b76, 0x8b7d6a, 0xa79a86, 0x93866f];
  const fondos = [0x3b3733, 0x454b52, 0x35332f];

  let yPrev = 2.95;
  filas.forEach(([y0, y1], f) => {
    for (let c = 0; c < anchos.length; c++) {
      const a = xs[c], b = xs[c + 1], k = (c * 5 + f * 3) % 7;
      // dark spandrel glass
      pano('frente', a, b, yPrev, y0, 0.22, 'vidrio', k % 3 === 0 ? 0x34363a : 0x292725);
      // vision glass
      pano('frente', a, b, y0, y1, 0.22, 'vidrio', c === 0 && f > 1 ? 0x3c5878 : fondos[k % 3]);
      // curtains seen in the glass
      if (b - a > 0.7) {
        const w = b - a;
        const col = telas[(c + f * 2) % 4];
        let u0 = a, u1 = b;
        if (k === 1) u0 = a + w * 0.35;
        if (k === 4) u1 = b - w * 0.4;
        if (k === 6) u0 = a + w * 0.2;
        const n = 6, p = (u1 - u0) / n;
        for (let q = 0; q < n; q++)
          pano('frente', u0 + q * p, u0 + (q + 1) * p, y0, y1 - 0.06, 0.2, 'vidrio',
            q % 2 ? col : col - 0x0c0c0c);
      } else if (c === 4 && f === 2) {
        pano('frente', a, b, y0, y1, 0.2, 'vidrio', 0xb9c4cc);
      } else if (k % 2 === 0) {
        pano('frente', a, b, y0, y1 - 0.06, 0.2, 'vidrio', 0x7d7262);
      }
    }
    // transoms
    caja(gx0, gx1, y0 - 0.035, y0 + 0.035, 0.1, 0.25, 'metal', MAR);
    if (f < 3) caja(gx0, gx1, y1 - 0.035, y1 + 0.035, 0.1, 0.25, 'metal', MAR);
    yPrev = y1;
  });
  // small opening sashes in the narrow bays
  for (const [y0, y1] of filas) {
    ventana('frente', xs[5] + 0.04, xs[6] - 0.04, y0 + 0.05, y1 - 0.08, 0.19,
      { vidrio: 0x4a4a4a, marco: MAR, grosor: 0.05, saliente: 0.05 });
  }
  // continuous mullions
  for (let i = 0; i < xs.length; i++) {
    const g = i === 4 || i === 6 ? 0.045 : 0.03;
    const x = Math.min(Math.max(xs[i], gx0 + g), gx1 - g);
    const tope = i === 0 || i === xs.length - 1 ? yT - R + 0.05
      : i === 1 || i === xs.length - 2 ? yT - 0.1 : yT;
    caja(x - g, x + g, 2.95, tope, 0.06, 0.25, 'metal', MAR);
  }
  // sill at the foot of the curtain wall and soffit of the overhang
  caja(gx0, gx1, yB, 2.96, 0, 0.3, 'concreto', 0xa39c90);
  cuad([0, yB - 0.01, 0], [12, yB - 0.01, 0], [12, yB - 0.01, 5.05], [0, yB - 0.01, 5.05], 'liso', 0xbdb8ad);
  // downpipe beside the glazing
  caja(0.86, 0.94, yB, 12.0, -0.07, 0.02, 'metal', 0x2e2b29);
  caja(0.62, 0.8, 5.0, 5.2, -0.08, 0.02, 'liso', 0xb9b6ae);

  // graffiti on the left pier
  ['M', 'O', 'P'].forEach((l, i) =>
    aviso('frente', 0.2, 0.72, 10.1 - i * 0.48, 10.56 - i * 0.48, -0.015, l, { fondo: 0x9c958a, tinta: 0x1c1c1e }));

  // ---------- Ground floor ----------
  caja(0.03, 7.3, 0, yB, 1.1, 13.2, 'concreto', CON2);
  caja(7.3, 9.3, 0, yB, 1.8, 11.8, 'liso', 0x9a958b);
  caja(7.3, 8.5, 0, yB, 11.7, 13.2, 'concreto', CON2);
  caja(9.3, 11.6, 0, yB, 5.0, 11.8, 'liso', 0x5b5853);
  caja(0, 0.3, 0, yB, 0.05, 1.2, 'concreto', CON);
  caja(4.12, 4.38, 0, yB, 0.35, 1.2, 'liso', 0x4a4540);
  caja(7.2, 7.5, 0, yB, 0.15, 1.9, 'liso', BLA);
  caja(11.6, 11.97, 0, yB, 0.1, 11.8, 'liso', BLA);
  // garage divider with yellow and black safety stripes
  caja(9.2, 9.45, 0, yB, 0.9, 5.1, 'liso', BLA);
  for (let i = 0; i < 6; i++)
    caja(9.18, 9.47, 0.7 + i * 0.22, 0.92 + i * 0.22, 0.87, 1.15, 'liso', i % 2 ? 0x1d1d1d : 0xe0a51e);
  pano('der', 0.95, 5.0, 1.0, 1.2, 9.48, 'liso', 0xe0a51e);
  // garage rear wall and folded gate leaf
  pano('frente', 9.5, 11.6, 0, 2.5, 4.97, 'liso', 0x3a3835);
  caja(11.48, 11.6, 0, 2.2, 0.3, 1.9, 'metal', 0xa9aaa6);
  for (let i = 0; i < 4; i++)
    caja(11.45, 11.5, 0.3 + i * 0.5, 0.36 + i * 0.5, 0.3, 1.9, 'metal', 0x6f706d);

  // dark entrance door to the upper floors
  caja(7.65, 9.05, 0, 2.45, 1.72, 1.85, 'metal', 0x2d2927);
  caja(8.33, 8.37, 0.05, 2.4, 1.69, 1.75, 'metal', 0x151413);
  caja(8.42, 8.47, 0.95, 1.25, 1.65, 1.74, 'metal', 0xa8a8a4);
  pano('frente', 7.65, 9.05, 2.5, 2.74, 1.77, 'vidrio', 0x3b4146);

  // shop 1: billiards
  pano('frente', 0.3, 4.12, 0, yB, 1.08, 'liso', OSC);
  ventana('frente', 0.4, 1.35, 0.1, 2.5, 1.07, { vidrio: 0x34383a, marco: 0x1c1c1c, nx: 4, ny: 2 });
  ventana('frente', 1.45, 2.75, 0.05, 2.5, 1.07, { vidrio: 0x4a4741, marco: 0x1c1c1c, nx: 2, ny: 1 });
  ventana('frente', 2.85, 4.05, 0.55, 2.5, 1.07, { vidrio: 0x3f4a48, marco: 0x1c1c1c, nx: 2, ny: 2 });
  caja(2.85, 4.05, 0, 0.55, 1.0, 1.12, 'liso', 0x5b2f28);
  // shop 2: cafeteria
  pano('frente', 4.38, 7.2, 0, yB, 1.08, 'liso', OSC);
  ventana('frente', 4.45, 5.35, 0.05, 2.5, 1.07, { vidrio: 0x55504a, marco: 0x2a2522, nx: 1, ny: 1 });
  ventana('frente', 5.45, 7.12, 0.7, 2.5, 1.07, { vidrio: 0x5a5349, marco: 0x2a2522, nx: 3, ny: 1 });
  caja(5.45, 7.12, 0, 0.7, 0.98, 1.12, 'liso', 0x6e4a31);

  // black security fences below the overhang
  baranda('frente', 0.3, 1.4, 0, 0.12, { alto: 2.0, color: 0x1b1b1b, cada: 0.14 });
  baranda('frente', 5.6, 7.2, 0, 0.2, { alto: 1.9, color: 0x1b1b1b, cada: 0.14 });
  baranda('frente', 3.1, 4.14, 0, 0.4, { alto: 1.1, color: 0x1b1b1b, cada: 0.14 });

  // ---------- Signs ----------
  caja(1.25, 4.15, 2.52, 3.12, -0.14, 0.25, 'liso', 0x1a1d1a);
  aviso('frente', 1.3, 4.1, 2.7, 3.08, -0.15, 'Billar y Bolirana', { fondo: 0x1d6a36, tinta: 0xf4f4ee });
  aviso('frente', 1.3, 4.1, 2.55, 2.7, -0.15, 'Tienda Movil', { fondo: 0x14301d, tinta: 0xf4f4ee });
  caja(4.4, 7.15, 2.52, 3.08, -0.14, 0.25, 'liso', 0x4c5a5c);
  aviso('frente', 4.44, 5.85, 2.56, 3.04, -0.15, 'CAFETERIA -', { fondo: 0xc3d8d6, tinta: 0x1c4c60 });
  aviso('frente', 5.85, 7.11, 2.56, 3.04, -0.15, 'CIGARRERIA', { fondo: 0xe3bd3a, tinta: 0x23302f });
  caja(9.55, 10.2, 2.82, 3.02, -0.04, 0.1, 'liso', 0x1f56b0);
  aviso('frente', 9.56, 10.19, 2.83, 3.01, -0.05, 'PARQUEADERO', { fondo: 0x1f56b0, tinta: 0xffffff });

  // "for rent" banner across the right-hand bays
  caja(7.75, 10.95, 5.2, 5.86, 0.0, 0.25, 'liso', 0xe6e3de);
  aviso('frente', 7.77, 10.93, 5.5, 5.85, -0.01, 'SE ARRIENDA', { fondo: 0xe9e6e1, tinta: 0xb8262b });
  aviso('frente', 7.77, 10.93, 5.35, 5.5, -0.01, 'APARTAESTUDIOS, HABITACIONES Y OFICINAS', { fondo: 0xe9e6e1, tinta: 0xb8262b });
  aviso('frente', 7.77, 10.93, 5.21, 5.35, -0.01, 'INFORMES AQUI', { fondo: 0xe9e6e1, tinta: 0xb8262b });

  // ---------- Rear facade ----------
  for (const y of [3.75, 6.35, 8.95, 11.4]) {
    rejilla(0.4, 8.1, y, y + 1.4, 4, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, 13.2, { vidrio: 0x4d555a, marco: MAR, nx: 2, ny: 1 }),
      { margenX: 0.25, margenY: 0 });
    ventana('fondo', 9.3, 11.2, y, y + 1.4, 11.8, { vidrio: 0x4d555a, marco: MAR, nx: 3, ny: 1 });
  }
  ventana('fondo', 1.0, 2.0, 0.05, 2.2, 13.2, { vidrio: 0x33363a, marco: MAR });
  ventana('fondo', 3.5, 6.5, 1.0, 2.2, 13.2, { vidrio: 0x4d555a, marco: MAR, nx: 3 });

  // ---------- Roof ----------
  techo(0.2, 8.5, 0.5, 13.0, yR + 0.02, 'concreto', 0x77736c);
  techo(8.5, 11.8, 0.5, 11.6, yR + 0.02, 'concreto', 0x77736c);
  caja(0.03, 0.2, yR, yP, 0.5, 13.2, 'concreto', CON);
  caja(11.8, 11.97, yR, yP, 0.5, 11.8, 'concreto', CON);
  caja(0.2, 8.5, yR, yP, 13.03, 13.2, 'concreto', CON);
  caja(8.33, 8.5, yR, yP, 11.63, 13.03, 'concreto', CON);
  caja(8.5, 11.8, yR, yP, 11.63, 11.8, 'concreto', CON);
  // stair head, set back
  caja(4.8, 7.6, yR, 14.8, 8.4, 11.4, 'concreto', CON2);
  caja(4.7, 7.7, 14.8, 14.9, 8.3, 11.5, 'concreto', 0x68625a);
  caja(5.2, 6.05, yR, 14.5, 8.35, 8.45, 'metal', 0x4a4a48);
  // small roof vents
  caja(2.3, 2.5, yR, 14.0, 1.6, 1.8, 'metal', 0x5a5855);
  caja(2.22, 2.58, 14.0, 14.1, 1.52, 1.88, 'metal', 0x45433f);
  caja(9.6, 10.6, yR, 14.0, 7.5, 8.5, 'liso', 0x5e6063);
}
