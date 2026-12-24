export const medidas = { ancho: 21.4, fondo: 59.3, alto: 47 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 21.4, D = 59.2;
  const LAD = 0xa96c50, LAD2 = 0xa1654a, LADOSC = 0x84503b;
  const VID = 0x2c343c, MARCO = 0x2b2623, GRIS = 0xa9a9a4;
  const PB = 4.0;            // ground-floor soffit
  const S0 = 6.1, P = 3.1, HV = 1.4, N = 12; // window sills, storey pitch, glass height
  const YT = S0 + P * (N - 1) + HV; // head of the last window row
  const YR = 45.3, YP = 46;

  // ---------- main volume ----------
  caja(0.5, W - 0.5, PB, YT, 0.5, D - 0.5, 'ladrillo', LADOSC);
  // projecting brick spandrel bands
  caja(0.2, W - 0.2, PB, S0, 0.2, D - 0.2, 'ladrillo', LAD);
  for (let i = 0; i < N - 1; i++) {
    caja(0.2, W - 0.2, S0 + i * P + HV, S0 + (i + 1) * P, 0.2, D - 0.2, 'ladrillo', LAD);
  }

  // ---------- bays ----------
  const bx = [[0.9, 6.8], [7.75, 13.65], [14.6, 20.5]];
  const bz = [];
  const lz = (D - 2.2 - 7 * 1.2) / 8;
  for (let k = 0; k < 8; k++) {
    const a = 1.1 + k * (lz + 1.2);
    bz.push([a, a + lz]);
  }

  // ---------- piers ----------
  for (const x of [0, W - 0.9]) {
    caja(x, x + 0.9, 0, YT, 0, 1.1, 'ladrillo', LAD2);
    caja(x, x + 0.9, 0, YT, D - 1.1, D, 'ladrillo', LAD2);
  }
  for (const x of [6.8, 13.65]) {
    caja(x, x + 0.95, 0, YT, 0, 0.7, 'ladrillo', LAD2);
    caja(x, x + 0.95, 0, YT, D - 0.7, D, 'ladrillo', LAD2);
  }
  for (let k = 0; k < 7; k++) {
    const a = bz[k][1], b = a + 1.2;
    caja(0, 0.9, 0, YT, a, b, 'ladrillo', LAD2);
    caja(W - 0.9, W, 0, YT, a, b, 'ladrillo', LAD2);
  }

  // ---------- windows ----------
  const ritmo = [
    [0.17, 0.25, 0.42, 0.58, 0.67, 0.84],
    [0.16, 0.32, 0.41, 0.59, 0.75, 0.84],
    [0.18, 0.34, 0.43, 0.66, 0.75, 0.88]
  ];
  const tonos = [0x2c343c, 0x353d44, 0x272e36, 0x3a4147];
  for (let i = 0; i < N; i++) {
    const y0 = S0 + i * P, y1 = y0 + HV;
    for (let j = 0; j < 3; j++) {
      const a = bx[j][0], b = bx[j][1], L = b - a;
      const v = tonos[(i * 3 + j * 2) % 4];
      ventana('frente', a, b, y0, y1, 0.5, {vidrio: v, marco: MARCO, grosor: 0.07, saliente: 0.06});
      const r = ritmo[(i + j) % 3];
      for (const f of r) {
        caja(a + f * L - 0.03, a + f * L + 0.03, y0, y1, 0.44, 0.5, 'metal', MARCO);
      }
      pano('fondo', a, b, y0, y1, D - 0.48, 'vidrio', v);
      for (const f of [0.25, 0.5, 0.75]) {
        pano('fondo', a + f * L - 0.035, a + f * L + 0.035, y0, y1, D - 0.46, 'metal', MARCO);
      }
    }
    for (let k = 0; k < 8; k++) {
      const a = bz[k][0], b = bz[k][1], L = b - a;
      const v = tonos[(i + k * 3) % 4];
      ventana('izq', a, b, y0, y1, 0.5, {vidrio: v, marco: MARCO, grosor: 0.07, saliente: 0.06});
      pano('der', a, b, y0, y1, W - 0.48, 'vidrio', v);
      for (const f of [0.2, 0.4, 0.6, 0.8]) {
        pano('izq', a + f * L - 0.035, a + f * L + 0.035, y0, y1, 0.46, 'metal', MARCO);
        pano('der', a + f * L - 0.035, a + f * L + 0.035, y0, y1, W - 0.46, 'metal', MARCO);
      }
    }
  }

  // ---------- blind crown with recessed central panel ----------
  const RX0 = 7.1, RX1 = 14.3, RY0 = 43.8, RY1 = 44.95;
  caja(0, W, YT, YR, 0.5, D, 'ladrillo', LAD);
  caja(0, W, YT, RY0, 0, 0.5, 'ladrillo', LAD);
  caja(0, RX0, RY0, RY1, 0, 0.5, 'ladrillo', LAD);
  caja(RX1, W, RY0, RY1, 0, 0.5, 'ladrillo', LAD);
  caja(0, W, RY1, YP, 0, 0.5, 'ladrillo', LAD);
  pano('frente', RX0, RX1, RY0, RY1, 0.48, 'metal', 0x4a3a33);
  for (let i = 1; i < 5; i++) {
    const y = RY0 + i * (RY1 - RY0) / 5;
    caja(RX0, RX1, y - 0.03, y + 0.03, 0.38, 0.5, 'metal', 0x66503f);
  }
  // parapets
  caja(0, 0.35, YR, YP, 0.5, D, 'ladrillo', LAD);
  caja(W - 0.35, W, YR, YP, 0.5, D, 'ladrillo', LAD);
  caja(0.35, W - 0.35, YR, YP, D - 0.35, D, 'ladrillo', LAD);
  // small openings of the top level on the long sides
  for (let k = 0; k < 8; k++) {
    const a = bz[k][0], L = bz[k][1] - a;
    for (const f of [0.25, 0.75]) {
      const c = a + f * L;
      ventana('izq', c - 0.65, c + 0.65, 43.6, 44.8, 0, {vidrio: VID, marco: MARCO, saliente: 0});
      pano('der', c - 0.65, c + 0.65, 43.6, 44.8, W - 0.001, 'vidrio', VID);
    }
  }

  // ---------- roof ----------
  techo(0.35, W - 0.35, 0.5, D - 0.35, YR + 0.02, 'concreto', 0x8b8983);
  baranda('frente', 0.2, W - 0.2, YP, 0.2, {alto: 0.7, color: 0x4a4d50, cada: 1.8});
  baranda('izq', 0.2, D - 0.2, YP, 0.2, {alto: 0.7, color: 0x4a4d50, cada: 3});
  baranda('der', 0.2, D - 0.2, YP, W - 0.2, {alto: 0.7, color: 0x4a4d50, cada: 3});
  caja(7.5, 14, YR, 46.9, 24, 34, 'ladrillo', LAD2);
  caja(8.5, 10.5, YR, 46.5, 40, 43, 'metal', 0x9a9c9c);
  caja(11.5, 13.5, YR, 46.5, 40, 43, 'metal', 0x9a9c9c);

  // ---------- ground floor ----------
  caja(2.9, W - 0.5, 0, PB, 4.5, D - 0.5, 'ladrillo', LAD2);
  // solid wall behind the logo, and corner shopfront mass
  caja(6.8, 14.6, 0, PB, 0.2, 4.5, 'ladrillo', LAD);
  caja(14.6, W - 0.5, 0, PB, 0.6, 4.5, 'ladrillo', LADOSC);
  caja(14.6, 20.5, 0, 0.8, 0.2, 0.6, 'ladrillo', LAD);
  ventana('frente', 14.6, 20.5, 0.8, PB, 0.6, {vidrio: 0x262b2d, marco: MARCO, grosor: 0.09, nx: 5, ny: 2});
  // portico: brick column, pale ceiling and floor
  caja(2.9, 4.0, 0, PB, 0.9, 2.6, 'ladrillo', LADOSC);
  caja(0.5, 6.8, PB - 0.06, PB, 0.7, 4.5, 'liso', 0xd9d6cd);
  caja(0.5, 2.9, PB - 0.06, PB, 4.5, D - 1.1, 'liso', 0xd9d6cd);
  caja(0.1, 6.8, 0, 0.06, 0.1, 4.5, 'concreto', 0xbdbab2);
  caja(0.1, 2.9, 0, 0.06, 4.5, D - 0.5, 'concreto', 0xbdbab2);
  // entrance: dark glazing with a grey stone portal
  pano('frente', 2.95, 6.8, 0.06, PB - 0.06, 4.47, 'vidrio', 0x211f1e);
  caja(4.2, 4.65, 0, 2.8, 4.0, 4.5, 'concreto', GRIS);
  caja(6.25, 6.7, 0, 2.8, 4.0, 4.5, 'concreto', GRIS);
  caja(4.2, 6.7, 2.35, 2.8, 4.0, 4.5, 'concreto', GRIS);
  ventana('frente', 4.65, 6.25, 0.06, 2.35, 4.44, {vidrio: 0x2a2f31, marco: 0x55585a, nx: 2});
  // gate in the side passage
  baranda('frente', 0.9, 2.9, 0.06, 7.8, {alto: 2.0, color: 0x2a2422, cada: 0.2});
  // arcade: inner glazing; right side and back openings
  for (let k = 0; k < 8; k++) {
    const a = bz[k][0], b = bz[k][1];
    if (k > 0) ventana('izq', a + 0.5, b - 0.5, 0.7, 3.4, 2.9, {vidrio: 0x25292b, marco: MARCO, nx: 4});
    pano('der', a + 0.6, b - 0.6, 2.2, 3.4, W - 0.48, 'vidrio', VID);
  }
  ventana('fondo', 1.2 + 1.9, 6.5, 0.8, 3.4, D - 0.5, {vidrio: VID, marco: MARCO, nx: 3});
  caja(9.4, 12, 0, 2.6, D - 0.5, D - 0.4, 'metal', 0x55504b);
  ventana('fondo', 14.9, 20.2, 0.8, 3.4, D - 0.5, {vidrio: VID, marco: MARCO, nx: 4});

  // ---------- HDI SEGUROS, raised letters ----------
  const V = 0x14603c, R = 0xd2323a, G = 0x4b4a4b;
  const z0 = 0.06, z1 = 0.2;
  const ly0 = 2.5, ly1 = 3.95;
  // H, with the red block on its left stem
  caja(9.0, 9.45, ly0, 2.95, z0, z1, 'liso', V);
  caja(9.0, 9.45, 3.45, ly1, z0, z1, 'liso', V);
  caja(9.0, 9.6, 2.95, 3.45, z0 - 0.02, z1, 'liso', R);
  caja(9.6, 9.95, 3.02, 3.4, z0, z1, 'liso', V);
  caja(9.95, 10.4, ly0, ly1, z0, z1, 'liso', V);
  // D
  caja(10.6, 11.05, ly0, ly1, z0, z1, 'liso', V);
  caja(11.05, 11.55, ly0, ly0 + 0.36, z0, z1, 'liso', V);
  caja(11.05, 11.55, ly1 - 0.36, ly1, z0, z1, 'liso', V);
  caja(11.52, 11.95, ly0 + 0.36, ly1 - 0.36, z0, z1, 'liso', V);
  cuad([11.55, ly0, z0], [11.95, ly0 + 0.36, z0], [11.55, ly0 + 0.36, z0], [11.5, ly0 + 0.2, z0], 'liso', V);
  cuad([11.55, ly1, z0], [11.95, ly1 - 0.36, z0], [11.55, ly1 - 0.36, z0], [11.5, ly1 - 0.2, z0], 'liso', V);
  // I
  caja(12.15, 12.6, ly0, ly1, z0, z1, 'liso', V);

  // strokes: t top, m middle, b bottom, p/q left up/down, r/s right up/down
  const letras = ['tmbps', 'tmbpq', 'tbpqsg', 'bpqrs', 'tmpqrs', 'tbpqrs', 'tmbps'];
  const paso = 0.52, lw = 0.38, e = 0.09, b0 = 1.65, b1 = 2.2, bm = (b0 + b1) / 2;
  for (let i = 0; i < letras.length; i++) {
    const x = 9.0 + i * paso, x2 = x + lw;
    for (const c of letras[i]) {
      let q;
      if (c === 't') q = [x, x2, b1 - e, b1];
      else if (c === 'm') q = [x, x2, bm - e / 2, bm + e / 2];
      else if (c === 'b') q = [x, x2, b0, b0 + e];
      else if (c === 'p') q = [x, x + e, bm, b1];
      else if (c === 'q') q = [x, x + e, b0, bm];
      else if (c === 'r') q = [x2 - e, x2, bm, b1];
      else if (c === 's') q = [x2 - e, x2, b0, bm];
      else q = [x + lw / 2, x2, bm - e / 2, bm + e / 2];
      caja(q[0], q[1], q[2], q[3], 0.12, z1, 'liso', G);
    }
  }
  // street number on the left pier
  aviso('frente', 0.12, 0.8, 2.2, 2.45, -0.01, '10-07', {fondo: LAD2, tinta: 0xd8d2c8});
}
