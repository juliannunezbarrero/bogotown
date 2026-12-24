export const medidas = { ancho: 14.3, fondo: 21.7, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xb5aa94, BLANCO = 0xdddcd7, ORO = 0xa28c5c, OROCL = 0xb39c69;
  const TEJA = 0xa06a4a, TEJA2 = 0xb98560, LADR = 0x9a6a4c, GRIS = 0x9b9c9a;
  const PAPEL = 0xb4bcc0, OSC = 0x2b2b2a, MARRON = 0x6b5b48;

  // ---------- ground floor: front commercial extension ----------
  caja(0, 13.85, 0, 2.95, 0.18, 4.95, 'liso', BEIGE);
  // white painted brick party wall on the left
  pano('izq', 0.18, 4.95, 0, 2.95, -0.0, 'ladrillo', BLANCO);
  // white right side with plinth
  pano('der', 0.3, 4.95, 0.3, 2.95, 13.86, 'liso', 0xd2d1cb);
  caja(13.85, 13.95, 0, 0.3, 0.1, 4.9, 'concreto', 0xc2bdb0);
  // lintel and piers in front of the recessed bays
  caja(0, 13.85, 2.42, 2.95, 0, 0.18, 'liso', BEIGE);
  const piers = [[0, 0.5], [3.1, 3.55], [6.45, 6.85], [9.42, 9.8], [13.6, 13.85]];
  for (const q of piers) caja(q[0], q[1], 0, 2.42, 0, 0.18, 'liso', 0xbdb29c);
  caja(0, 13.85, 0, 0.1, 0.0, 0.18, 'concreto', 0x9a9385);

  // extension roof, eave and side infill
  cuad([0, 3.0, -0.35], [14.0, 3.0, -0.35], [14.0, 3.4, 4.95], [0, 3.4, 4.95], 'metal', GRIS);
  cuad([0, 3.4, 4.95], [5.3, 3.4, 4.95], [5.3, 3.5, 6.2], [0, 3.5, 6.2], 'metal', GRIS);
  for (let i = 0; i <= 46; i++) {
    const x = 0.04 + i * 0.3;
    cuad([x, 3.0, -0.35], [x + 0.06, 3.045, -0.35], [x + 0.06, 3.445, 4.95], [x, 3.4, 4.95], 'metal', 0xb3b4b1);
    cuad([x + 0.06, 3.045, -0.35], [x + 0.12, 3.0, -0.35], [x + 0.12, 3.4, 4.95], [x + 0.06, 3.445, 4.95], 'metal', 0x858683);
  }
  caja(0, 14.0, 2.87, 2.96, -0.33, 0.02, 'liso', 0x9c9078);
  caja(0, 14.0, 2.87, 3.0, -0.38, -0.32, 'liso', MARRON);
  cuad([0, 2.95, 0], [0, 3.03, 0], [0, 3.4, 4.95], [0, 2.95, 4.95], 'liso', BLANCO);
  cuad([13.85, 2.95, 0], [13.85, 3.03, 0], [13.85, 3.4, 4.95], [13.85, 2.95, 4.95], 'liso', BLANCO);
  cuad([0, 2.95, 4.94], [13.85, 2.95, 4.94], [13.85, 3.4, 4.94], [0, 3.4, 4.94], 'liso', BLANCO);
  // downpipe at the right corner
  caja(13.68, 13.78, 0, 2.87, -0.1, 0.01, 'metal', 0x93805a);
  caja(13.65, 13.81, 2.68, 2.87, -0.13, 0.01, 'metal', 0x93805a);

  // ---------- diamond security grilles ----------
  const marco = (a, b, y0, y1) => {
    caja(a, a + 0.06, y0, y1, 0.02, 0.18, 'metal', ORO);
    caja(b - 0.06, b, y0, y1, 0.02, 0.18, 'metal', ORO);
    caja(a, b, y0, y0 + 0.07, 0.02, 0.18, 'metal', ORO);
    caja(a, b, y1 - 0.07, y1, 0.02, 0.18, 'metal', ORO);
  };
  const rombos = (a, b, y0, y1) => {
    const m = 1.35, paso = 0.21, t = 0.02, w = b - a, h = y1 - y0;
    const n = Math.floor((w + h / m) / paso);
    for (let k = 1; k <= n; k++) {
      const c = -h / m + k * paso;
      const u0 = Math.max(0, c), u1 = Math.min(w, c + h / m);
      if (u1 - u0 < 0.04) continue;
      const v0 = y0 + m * (u0 - c), v1 = y0 + m * (u1 - c);
      cuad([a + u0, v0 - t, 0.07], [a + u1, v1 - t, 0.07], [a + u1, v1 + t, 0.07], [a + u0, v0 + t, 0.07], 'metal', OROCL);
      cuad([b - u0, v0 - t, 0.06], [b - u1, v1 - t, 0.06], [b - u1, v1 + t, 0.06], [b - u0, v0 + t, 0.06], 'metal', ORO);
    }
  };
  const hoja = (a, b, vidrio) => {
    ventana('frente', a + 0.02, b - 0.02, 0.12, 2.4, 0.18, {vidrio: vidrio, marco: ORO, grosor: 0.05, saliente: 0.04});
    marco(a, b, 0.1, 2.42);
    rombos(a + 0.05, b - 0.05, 0.16, 2.36);
  };
  const rejita = (a, b, y0, y1) => {
    caja(a, b, y0, y1, 0.12, 0.18, 'metal', OSC);
    caja(a, b, y0 + (y1 - y0) * 0.45, y0 + (y1 - y0) * 0.55, 0.1, 0.13, 'metal', 0x6d5438);
  };
  // bay A
  hoja(0.5, 1.8, PAPEL); hoja(1.8, 3.1, PAPEL);
  // bay B: small shop under the orange awning
  hoja(3.55, 5.0, 0xa9b4b0);
  ventana('frente', 5.02, 6.43, 0.12, 2.4, 0.18, {vidrio: 0x35332f, marco: ORO, grosor: 0.07, saliente: 0.08, nx: 2, ny: 1});
  marco(5.0, 6.45, 0.1, 2.42);
  // bay C
  hoja(6.85, 8.13, PAPEL); hoja(8.13, 9.42, PAPEL);
  rejita(7.1, 7.45, 2.1, 2.26); rejita(8.85, 9.2, 2.1, 2.26);
  // bay D
  hoja(9.8, 11.07, PAPEL); hoja(11.07, 12.35, PAPEL);
  rejita(10.05, 10.32, 2.1, 2.26); rejita(11.65, 11.92, 2.1, 2.26);
  // entrance door with orthogonal bars
  ventana('frente', 12.42, 13.58, 0.12, 2.4, 0.18, {vidrio: 0xa9b3bb, marco: ORO, grosor: 0.06, saliente: 0.05});
  marco(12.35, 13.6, 0.1, 2.42);
  rejita(12.5, 12.88, 0.34, 0.6);
  for (let i = 1; i <= 6; i++) {
    const x = 12.38 + i * 0.17;
    caja(x - 0.012, x + 0.012, 0.12, 2.4, 0.05, 0.08, 'metal', OROCL);
  }
  const barrasY = [0.32, 0.62, 1.0, 1.38, 1.76, 2.12];
  for (let j = 0; j < barrasY.length; j++) {
    caja(12.38, 13.57, barrasY[j] - 0.013, barrasY[j] + 0.013, 0.045, 0.075, 'metal', OROCL);
    if (j < 5) for (let i = j % 2; i < 6; i += 2) {
      const x = 12.38 + i * 0.17;
      caja(x, x + 0.17, barrasY[j] + 0.17, barrasY[j] + 0.194, 0.05, 0.075, 'metal', OROCL);
    }
  }
  caja(12.44, 12.52, 1.05, 1.25, 0.0, 0.06, 'metal', 0x6e6046);

  // orange awning
  cuad([3.45, 2.72, 0], [6.55, 2.72, 0], [6.55, 2.42, -1.15], [3.45, 2.42, -1.15], 'liso', 0xd9602f);
  cuad([3.45, 2.42, -1.15], [6.55, 2.42, -1.15], [6.55, 2.2, -1.17], [3.45, 2.2, -1.17], 'liso', 0xc9502a);
  cuad([3.45, 2.72, 0], [3.45, 2.42, -1.15], [3.45, 2.2, -1.17], [3.45, 2.45, 0], 'liso', 0xc04b27);
  cuad([6.55, 2.72, 0], [6.55, 2.42, -1.15], [6.55, 2.2, -1.17], [6.55, 2.45, 0], 'liso', 0xc04b27);
  // round dark projecting sign (perpendicular to the facade)
  caja(6.62, 6.66, 2.66, 2.7, -0.75, 0.01, 'metal', OSC);
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * i / 6, b = Math.PI * (i + 1) / 6;
    const p = (t, r, s) => [6.64, 2.52 + s * r * 0.75 * Math.sin(t), -0.42 + r * Math.cos(t)];
    cuad(p(a, 0.3, 1), p(b, 0.3, 1), p(b, 0.3, -1), p(a, 0.3, -1), 'liso', 0x26282c);
  }

  // ---------- two-storey house behind ----------
  caja(0, 11.7, 0, 3.3, 4.95, 10.95, 'liso', BLANCO);
  caja(0, 9.0, 0, 5.5, 6.2, 16.1, 'liso', BLANCO);
  caja(5.3, 11.7, 3.2, 5.5, 5.0, 10.95, 'liso', BLANCO);
  pano('izq', 4.95, 6.2, 0, 3.3, 0, 'ladrillo', BLANCO);
  cuad([0, 3.3, 4.95], [0, 3.4, 4.95], [0, 3.5, 6.2], [0, 3.3, 6.2], 'liso', BLANCO);

  // tiled slopes with raised ribs; a-b is the eave, d-c the ridge
  const mez = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t, p[2] + (q[2] - p[2]) * t];
  const faldon = (a, b, c, d) => {
    cuad(a, b, c, d, 'liso', TEJA);
    const L = Math.hypot(b[0] - a[0], b[2] - a[2]);
    const n = Math.round(L / 0.27);
    for (let i = 0; i < n; i++) {
      const t0 = (i + 0.15) / n, t1 = (i + 0.5) / n, t2 = (i + 0.85) / n;
      const e = mez(a, b, t1), r = mez(d, c, t1);
      e[1] += 0.07; r[1] += 0.07;
      cuad(mez(a, b, t0), e, r, mez(d, c, t0), 'liso', i % 3 === 0 ? TEJA2 : 0xad7552);
      cuad(e, mez(a, b, t2), mez(d, c, t2), r, 'liso', i % 4 === 1 ? 0x8a583d : 0x9b6446);
    }
  };
  const YR = 7.0, YE = 5.45, XR = 8.6, ZR = 10.95;
  // main roof, ridge parallel to the street
  faldon([0, YE, 5.85], [XR, YE, 5.85], [XR, YR, ZR], [0, YR, ZR]);
  faldon([0, YE, 16.4], [9.1, YE, 16.4], [9.1, YR, ZR], [0, YR, ZR]);
  // front-facing gable roof
  faldon([5.1, YE, 4.75], [5.1, YE, ZR], [XR, YR, ZR], [XR, YR, 4.75]);
  faldon([11.95, YE, 4.75], [11.95, YE, ZR], [XR, YR, ZR], [XR, YR, 4.75]);
  // ridge caps
  caja(XR - 0.1, XR + 0.1, YR - 0.05, YR + 0.1, 4.75, ZR, 'liso', TEJA2);
  caja(0, 9.1, YR - 0.05, YR + 0.1, ZR - 0.1, ZR + 0.1, 'liso', TEJA2);
  // gable walls
  cuad([5.3, 5.5, 5.0], [11.7, 5.5, 5.0], [XR, 6.96, 5.0], [XR, 6.96, 5.0], 'liso', BLANCO);
  cuad([XR, 5.4, 10.94], [11.75, 5.5, 10.94], [9.1, 6.95, 10.94], [XR, 6.98, 10.94], 'liso', BLANCO);
  cuad([0.01, 5.45, 6.0], [0.01, 5.45, 16.3], [0.01, 6.97, ZR], [0.01, 6.97, ZR], 'liso', BLANCO);
  cuad([9.0, 5.45, ZR], [9.0, 5.45, 16.3], [9.0, 6.97, ZR], [9.0, 6.97, ZR], 'liso', BLANCO);
  // gable verge boards
  cuad([5.1, 5.33, 4.75], [XR, 6.88, 4.75], [XR, 7.03, 4.75], [5.1, 5.48, 4.75], 'liso', 0xc9c4b8);
  cuad([11.95, 5.33, 4.75], [XR, 6.88, 4.75], [XR, 7.03, 4.75], [11.95, 5.48, 4.75], 'liso', 0xc9c4b8);
  // eaves and gutters
  caja(0, 5.3, 5.35, 5.46, 5.83, 6.22, 'liso', 0x6a5140);
  caja(0, 9.1, 5.35, 5.46, 16.08, 16.42, 'liso', 0x6a5140);
  caja(11.68, 11.96, 5.35, 5.46, 4.76, 10.95, 'liso', 0x6a5140);

  // upper front windows: wide barred window on the left, two small ones in the gable
  ventana('frente', 1.4, 4.5, 3.75, 5.2, 6.2, {vidrio: 0x59636a, marco: 0x55504a, grosor: 0.08, nx: 4, ny: 1});
  for (let i = 1; i < 16; i++) {
    const x = 1.4 + i * 3.1 / 16;
    caja(x - 0.01, x + 0.01, 3.75, 5.2, 6.1, 6.2, 'metal', 0x77746e);
  }
  caja(1.3, 4.6, 3.65, 3.75, 6.05, 6.2, 'liso', 0xc8c5bd);
  for (const x of [6.35, 7.75]) {
    ventana('frente', x, x + 0.7, 3.95, 4.95, 5.0, {vidrio: 0x4e5960, marco: 0x6b665e, grosor: 0.06, nx: 2, ny: 2});
    caja(x - 0.08, x + 0.78, 3.86, 3.95, 4.88, 5.0, 'liso', 0xc8c5bd);
  }

  // chimney: green lower shaft, brick top, small tiled cap
  caja(9.7, 10.55, 3.2, 5.6, 4.5, 5.05, 'ladrillo', 0x4f6b4c);
  caja(9.7, 10.55, 5.6, 7.35, 4.5, 5.05, 'ladrillo', LADR);
  caja(9.62, 10.63, 7.3, 7.42, 4.42, 5.13, 'ladrillo', 0x86583f);
  caja(9.75, 10.5, 7.42, 7.62, 4.55, 5.0, 'liso', 0x3a2c25);
  cuad([9.58, 7.58, 4.4], [9.58, 7.58, 5.15], [10.12, 7.92, 5.15], [10.12, 7.92, 4.4], 'liso', TEJA2);
  cuad([10.67, 7.58, 4.4], [10.67, 7.58, 5.15], [10.12, 7.92, 5.15], [10.12, 7.92, 4.4], 'liso', TEJA);
  cuad([9.62, 7.58, 4.5], [10.63, 7.58, 4.5], [10.12, 7.9, 4.5], [10.12, 7.9, 4.5], 'ladrillo', LADR);
  cuad([9.62, 7.58, 5.05], [10.63, 7.58, 5.05], [10.12, 7.9, 5.05], [10.12, 7.9, 5.05], 'ladrillo', LADR);

  // inferred right side windows
  for (const z of [6.2, 8.6]) {
    ventana('der', z, z + 1.3, 3.9, 5.0, 11.7, {vidrio: 0x59666d, marco: 0x6b665e, nx: 2});
    ventana('der', z, z + 1.3, 1.0, 2.2, 11.7, {vidrio: 0x59666d, marco: 0x6b665e, nx: 2});
  }
  ventana('der', 12.6, 14.0, 3.9, 5.0, 9.0, {vidrio: 0x59666d, marco: 0x6b665e, nx: 2});

  // ---------- low rear wing (inferred) ----------
  caja(0, 7.7, 0, 2.9, 16.1, 21.4, 'liso', 0xd3d1ca);
  cuad([0, 2.92, 21.45], [7.75, 2.92, 21.45], [7.75, 3.4, 16.1], [0, 3.4, 16.1], 'liso', 0x9a674a);
  cuad([0, 2.9, 21.4], [0, 2.9, 16.1], [0, 3.4, 16.1], [0, 2.92, 21.4], 'liso', 0xd3d1ca);
  cuad([7.7, 2.9, 21.4], [7.7, 2.9, 16.1], [7.7, 3.4, 16.1], [7.7, 2.92, 21.4], 'liso', 0xd3d1ca);
  ventana('fondo', 0.9, 2.7, 0.9, 2.2, 21.4, {vidrio: 0x5d6a70, marco: 0x77736b, nx: 3});
  ventana('fondo', 4.6, 6.6, 0.1, 2.3, 21.4, {vidrio: 0x5d6a70, marco: 0x77736b, nx: 2});
  for (const x of [1.0, 3.8, 6.5]) {
    ventana('fondo', x, x + 1.5, 3.95, 5.05, 16.1, {vidrio: 0x59666d, marco: 0x6b665e, nx: 2});
  }
}
