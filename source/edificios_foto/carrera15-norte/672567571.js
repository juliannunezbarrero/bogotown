export const medidas = { ancho: 15.4, fondo: 30.1, alto: 27.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24262b, MARCO = 0x1b1d21, PANEL = 0x2d3036, BLANCO = 0xd9dad6;
  const AZUL = 0x4468a8, GRIS = 0x8b8d8c;
  const VID = [0x6f7a84, 0x7d878d, 0x65717c, 0x86908f];
  const Y0 = 5.5, H = 3.25, N = 6, TOP = Y0 + H * N, PAR = 26.4;
  const XD = 15.1;   // upper side facade plane
  const XB = 14.3;   // recessed ground floor, side
  const ZB = 0.9;    // recessed ground floor, front
  const ZF = 29.2;   // back

  // ---------- main volumes ----------
  caja(0.9, XB, 0, 4.7, ZB, 25.3, 'liso', 0x3a3d40);
  caja(5.45, XB, 0, 4.7, 25.3, ZF, 'liso', GRIS);
  caja(0.9, XD, 4.7, TOP, 0, 25.3, 'liso', NEGRO);
  caja(5.45, XD, 4.7, TOP, 25.3, ZF, 'liso', NEGRO);
  // dark panelled strip at the left end, pale pier below
  caja(0.03, 0.9, 4.7, PAR, 0, 0.8, 'liso', PANEL);
  caja(0.03, 0.9, 0, 4.7, 0.6, 1.4, 'liso', BLANCO);
  for (let i = 0; i <= N; i++)
    pano('frente', 0.03, 0.9, Y0 + i * H - 0.03, Y0 + i * H + 0.01, -0.01, 'liso', 0x121316);
  // slanted party wall following the lot
  cuad([0.03, 0, 0.8], [0.9, 0, 25.3], [0.9, PAR, 25.3], [0.03, PAR, 0.8], 'concreto', 0x77797a);
  cuad([0.03, TOP, 0.8], [0.9, TOP, 0.8], [0.9, TOP, 25.3], [0.9, TOP, 25.3], 'concreto', 0x85857f);

  // ---------- projecting canopy band above the ground floor ----------
  caja(0.0, 15.4, 4.7, 5.12, -0.4, ZF, 'metal', NEGRO);
  caja(0.0, 15.28, 5.12, 5.5, -0.22, ZF, 'metal', 0x2b2e34);
  cuad([0, 4.69, -0.4], [15.4, 4.69, -0.4], [15.4, 4.69, ZB], [0, 4.69, ZB], 'liso', 0x35373b);
  cuad([XB, 4.69, ZB], [15.4, 4.69, ZB], [15.4, 4.69, ZF], [XB, 4.69, ZF], 'liso', 0x35373b);

  // ---------- slab bands ----------
  for (let i = 1; i <= N; i++) {
    const y = Y0 + i * H;
    caja(0.9, XD + 0.16, y - 0.27, y + 0.05, -0.16, 0, 'metal', NEGRO);
    caja(XD, XD + 0.16, y - 0.27, y + 0.05, 0, ZF, 'metal', NEGRO);
    cuad([0.9, y - 0.27, -0.16], [XD + 0.16, y - 0.27, -0.16], [XD + 0.16, y - 0.27, 0], [0.9, y - 0.27, 0], 'liso', MARCO);
    cuad([XD, y - 0.27, 0], [XD + 0.16, y - 0.27, 0], [XD + 0.16, y - 0.27, ZF], [XD, y - 0.27, ZF], 'liso', MARCO);
  }

  // ---------- upper glazing: positive = glass, negative = dark panel ----------
  const fila = (cara, ini, fin, p, y0, y1, pat, s) => {
    let tot = 0;
    for (const w of pat) tot += Math.abs(w);
    const k = (fin - ini) / tot;
    let a = ini;
    pat.forEach((w, j) => {
      const b = a + Math.abs(w) * k;
      if (w < 0) {
        if (cara === 'frente') caja(a, b, y0, y1, p - 0.1, p, 'metal', PANEL);
        else caja(p, p + 0.1, y0, y1, a, b, 'metal', PANEL);
      } else {
        ventana(cara, a, b, y0, y1, p, { vidrio: VID[(j * 3 + s) % 4], marco: MARCO, grosor: 0.06, saliente: 0.07 });
      }
      a = b;
    });
  };
  const frente = [
    [1.9, 2.2, -0.45, 0.7, 2.4, 2.4, 2.3, -0.45, 0.8, 1.1],
    [0.65, -0.4, 0.7, 2.1, 0.65, -0.45, 2.3, 2.2, -0.45, 0.75, 2.3, -0.4, 0.75],
    [1.3, -0.4, 2.0, 2.1, 0.6, -0.45, 2.1, 2.2, 0.7, -0.45, 1.1],
    [1.6, 1.9, -0.4, 0.6, 2.0, 2.1, 2.1, -0.45, 0.7, 1.0],
    [0.6, -0.35, 1.1, 1.4, 0.6, -0.45, 1.9, 2.0, -0.45, 0.6, 2.0, -0.4, 0.9],
    [1.3, -0.4, 2.1, 2.1, 0.6, -0.45, 2.1, 2.1, 0.7, -0.45, 1.1]
  ];
  const A = [2.1, -0.42, 0.7, 2.2, 1.8];
  const B = [1.3, -0.42, 2.2, 2.2, 0.7];
  const C = [2.2, 2.0, -0.42, 0.7, 1.9];
  const lado = [B, A, C, A, B, A];
  for (let i = 0; i < N; i++) {
    const y0 = Y0 + i * H + 0.05, y1 = Y0 + (i + 1) * H - 0.27;
    fila('frente', 0.9, XD, 0, y0, y1, frente[i], i);
    const m = lado[i];
    fila('der', 0.02, ZF - 0.15, XD, y0, y1, [...m, ...m, ...m, ...m], i + 1);
  }
  // metal corner post
  caja(XD - 0.04, XD + 0.1, Y0, TOP, -0.1, 0.06, 'metal', MARCO);

  // ---------- decorative crossed zigzag strip on the glass ----------
  const zig = (cara, a0, a1, y, h, p, n, col) => {
    const w = (a1 - a0) / n, t = 0.075;
    const P = (a, yy) => cara === 'frente' ? [a, yy, p] : [p, yy, a];
    for (let i = 0; i < n; i++) {
      const a = a0 + i * w, b = a + w;
      cuad(P(a, y), P(b, y + h), P(b, y + h + t), P(a, y + t), 'liso', col);
      cuad(P(a, y + h), P(b, y), P(b, y + t), P(a, y + h + t), 'liso', col);
    }
  };
  zig('frente', 1.0, 12.3, Y0 + 0.4, 0.4, -0.05, 24, 0x929b9f);

  // ---------- ground floor, main facade: 9 tall bays ----------
  const xg0 = 0.9, wb = (XB - xg0) / 9;
  for (let i = 0; i < 9; i++) {
    const a = xg0 + i * wb, b = a + wb;
    ventana('frente', a, b, 0.12, 2.35, ZB, { vidrio: 0xa9b6b8, marco: MARCO, grosor: 0.05, saliente: 0.07 });
    ventana('frente', a, b, 2.35, 4.68, ZB, { vidrio: i % 3 === 1 ? 0x77827f : 0x9aa5a3, marco: MARCO, grosor: 0.05, saliente: 0.07 });
    caja(a - 0.04, a + 0.04, 0, 4.7, ZB - 0.14, ZB, 'metal', MARCO);
    // roller blind behind the upper pane
    if (i % 3 !== 1) pano('frente', a + 0.07, b - 0.07, 3.75, 4.6, ZB - 0.045, 'liso', 0xc4c8c4);
  }
  caja(0.9, XB + 0.08, 0, 0.12, ZB - 0.1, ZB, 'metal', MARCO);
  caja(XB - 0.04, XB + 0.1, 0, 4.7, ZB - 0.1, ZB + 0.06, 'metal', MARCO);
  zig('frente', xg0 + 0.08, xg0 + 7 * wb - 0.06, 0.75, 0.42, ZB - 0.055, 24, 0xe0e4e2);
  // vinyl posters
  const xs = xg0 + 7 * wb;
  aviso('frente', xs + 0.06, xs + wb - 0.06, 1.45, 2.28, ZB - 0.08, 'Salud', { fondo: 0xc9dde0, tinta: 0x1691a8 });
  aviso('frente', xs + 0.06, xs + wb - 0.06, 0.65, 1.45, ZB - 0.08, 'que deseas', { fondo: 0x2a9fc6, tinta: 0xffffff });
  aviso('frente', xs + 0.06, xs + wb - 0.06, 0.17, 0.65, ZB - 0.08, 'Centro Médico', { fondo: 0x2389bd, tinta: 0xffffff });
  aviso('frente', xs + wb + 0.06, XB - 0.06, 0.17, 0.6, ZB - 0.08, 'Coomeva', { fondo: 0x2389bd, tinta: 0xffffff });
  cuad([xs + wb + 0.06, 0.6, ZB - 0.08], [XB - 0.06, 0.6, ZB - 0.08], [XB - 0.5, 1.3, ZB - 0.08], [xs + wb + 0.06, 2.2, ZB - 0.08], 'liso', 0x2a9fc6);

  // ---------- ground floor, side street ----------
  const vanoLado = (a, b, n, claro) => {
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const c = a + i * w;
      ventana('der', c, c + w, 0.12, 2.35, XB, { vidrio: claro ? 0xa3b0b2 : 0x78858b, marco: MARCO, grosor: 0.05, saliente: 0.07 });
      ventana('der', c, c + w, 2.35, 4.68, XB, { vidrio: i % 2 ? 0x737f82 : 0x9ca6a4, marco: MARCO, grosor: 0.05, saliente: 0.07 });
      caja(XB, XB + 0.13, 0, 4.7, c - 0.04, c + 0.04, 'metal', MARCO);
      if (i % 2 === 0) pano('der', c + 0.07, c + w - 0.07, 3.6, 4.6, XB + 0.045, 'liso', 0xc6cac6);
    }
    caja(XB, XB + 0.1, 0, 0.12, a, b, 'metal', MARCO);
  };
  const pilar = (a, b) => caja(XB, XB + 0.16, 0, 4.7, a, b, 'liso', BLANCO);
  vanoLado(0.96, 10.4, 6, true);
  pilar(10.4, 11.0);
  vanoLado(11.0, 16.2, 3, true);
  pilar(16.2, 17.2);
  vanoLado(17.2, 21.4, 3, false);
  pilar(21.4, 22.2);
  // vehicle and service entrance
  pano('der', 22.2, 26.2, 0, 3.3, XB + 0.03, 'metal', 0x34373b);
  for (let i = 1; i < 11; i++) pano('der', 22.2, 26.2, i * 0.3 - 0.02, i * 0.3 + 0.02, XB + 0.045, 'metal', 0x54585c);
  caja(XB, XB + 0.16, 3.3, 4.7, 22.2, 26.2, 'liso', BLANCO);
  pilar(26.2, 26.8);
  vanoLado(26.8, 28.7, 1, false);
  pilar(28.7, ZF);
  zig('der', 2.65, 10.3, 0.75, 0.42, XB + 0.055, 16, 0xe0e4e2);
  zig('der', 11.1, 16.1, 0.75, 0.42, XB + 0.055, 10, 0xe0e4e2);
  aviso('der', 1.05, 2.48, 0.75, 2.28, XB + 0.08, 'Coomeva', { fondo: 0x63b5d3, tinta: 0xffffff });
  aviso('der', 1.05, 2.48, 0.17, 0.75, XB + 0.08, 'Centro Médico', { fondo: 0x2389bd, tinta: 0xffffff });
  // glazed door leaves
  ventana('der', 12.75, 14.45, 0.05, 2.35, XB + 0.05, { vidrio: 0x87969b, marco: 0x2a2c30, grosor: 0.07, saliente: 0.06, nx: 2 });

  // ---------- blue glass parapet carrying the sign ----------
  caja(0.9, XD + 0.1, TOP, PAR, -0.1, 0.06, 'liso', AZUL);
  caja(XD - 0.06, XD + 0.1, TOP, PAR, 0.06, ZF, 'liso', AZUL);
  caja(5.45, XD - 0.06, TOP, PAR, ZF - 0.15, ZF, 'liso', PANEL);
  caja(0.9, 5.45, TOP, PAR, 25.15, 25.3, 'liso', PANEL);
  caja(5.45, 5.6, TOP, PAR, 25.3, ZF - 0.15, 'liso', PANEL);
  caja(0.9, XD + 0.13, PAR, PAR + 0.06, -0.13, 0.08, 'metal', 0x39496a);
  caja(XD - 0.08, XD + 0.13, PAR, PAR + 0.06, 0.08, ZF, 'metal', 0x39496a);
  for (let i = 1; i < 14; i++)
    pano('der', i * 2.08 - 0.015, i * 2.08 + 0.015, TOP + 0.05, PAR, XD + 0.108, 'metal', 0x35568f);
  const xs2 = XD + 0.125;
  aviso('der', 2.0, 6.3, TOP + 0.15, PAR - 0.08, xs2, 'Coomeva', { fondo: AZUL, tinta: 0xffffff });
  aviso('der', 6.3, 12.0, TOP + 0.2, PAR - 0.25, xs2, 'Medicina Prepagada', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 2.3, 5.6, TOP + 0.15, PAR - 0.08, -0.125, 'Coomeva', { fondo: AZUL, tinta: 0xffffff });
  aviso('frente', 5.6, 10.0, TOP + 0.2, PAR - 0.25, -0.125, 'Medicina Prepagada', { fondo: AZUL, tinta: 0xffffff });
  // chevron logo
  const logo = (cara, a, p) => {
    const y = TOP + 0.25;
    const P = (d, h) => cara === 'frente' ? [a + d, y + h, p] : [p, y + h, a + d];
    cuad(P(0, 0.1), P(0.6, 0.8), P(0.6, 1.02), P(-0.12, 0.2), 'liso', 0xffffff);
    cuad(P(1.2, 0.1), P(0.6, 0.8), P(0.6, 1.02), P(1.32, 0.2), 'liso', 0xffffff);
    cuad(P(0.25, 0), P(0.6, 0.42), P(0.6, 0.6), P(0.15, 0.08), 'liso', 0x9fc3ea);
    cuad(P(0.95, 0), P(0.6, 0.42), P(0.6, 0.6), P(1.05, 0.08), 'liso', 0x9fc3ea);
  };
  logo('der', 0.6, xs2);
  logo('frente', 1.1, -0.125);

  // ---------- back ----------
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * H;
    for (let j = 0; j < 4; j++) {
      const a = 6.1 + j * 2.2;
      ventana('fondo', a, a + 1.8, y + 0.8, y + 2.7, ZF, { vidrio: VID[(i + j) % 4], marco: MARCO, nx: 2 });
    }
    ventana('fondo', 2.0, 4.2, y + 0.9, y + 2.6, 25.3, { vidrio: VID[i % 4], marco: MARCO, nx: 2 });
    pano('fondo', 5.45, XD, y - 0.1, y + 0.05, ZF + 0.015, 'liso', 0x3a3d43);
  }
  pano('fondo', 7.0, 8.1, 0, 2.3, ZF + 0.02, 'metal', 0x4a4d50);
  ventana('fondo', 9.5, 13.5, 1.4, 3.4, ZF, { vidrio: 0x6f7a80, marco: MARCO, nx: 4 });

  // ---------- roof ----------
  techo(0.9, XD - 0.06, 0.06, 25.15, TOP + 0.02, 'concreto', 0x8f8f89);
  techo(5.6, XD - 0.06, 25.15, ZF - 0.15, TOP + 0.02, 'concreto', 0x8f8f89);
  caja(2.6, 7.2, TOP, 27.3, 13, 19, 'concreto', 0x7d7f80);
  caja(2.5, 7.3, 27.3, 27.4, 12.9, 19.1, 'concreto', 0x696b6c);
  pano('der', 15.2, 16.2, TOP + 0.02, TOP + 2.05, 7.22, 'metal', 0x3d4044);
  for (let i = 0; i < 4; i++) {
    const z = 11 + i * 2.6;
    caja(9.6, 10.9, TOP, TOP + 1.1, z, z + 1.5, 'metal', 0xb3b6b5);
    pano('der', z + 0.2, z + 1.3, TOP + 0.2, TOP + 0.95, 10.92, 'metal', 0x4c5053);
  }
}
