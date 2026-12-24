export const medidas = { ancho: 14.0, fondo: 24.8, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14, D = 24.8;
  const NEGRO = 0x2b2d33, NEGRO2 = 0x23252a, MARCO = 0x1d1f23;
  const GRIS = 0x8a9099, GRIS2 = 0x737a85, ZINC = 0xa9aaa6, ZINC2 = 0x95968f;
  const VID = 0x6f8078, VID2 = 0x4d5a5c, ALU = 0x8f9498;
  const EAVE = 6.4, RIDGE = 7.5, TOP = 8.2;

  // ---------- main shed ----------
  caja(0.05, W - 0.05, 0, EAVE, 0.6, D - 0.05, 'concreto', GRIS);

  // party walls: darker repainted lower area, skirting and pilaster joints
  pano('izq', 0.7, D - 0.05, 0, 4.3, 0.03, 'liso', GRIS2);
  pano('der', 0.7, D - 0.05, 0, 4.3, W - 0.03, 'liso', GRIS2);
  caja(0, 0.06, 0, 0.3, 0.7, D - 0.05, 'concreto', 0x5e636b);
  caja(W - 0.06, W, 0, 0.3, 0.7, D - 0.05, 'concreto', 0x5e636b);
  caja(0, 0.3, EAVE - 0.05, EAVE + 0.12, 0.7, D, 'concreto', 0x9a9c9c);
  caja(W - 0.3, W, EAVE - 0.05, EAVE + 0.12, 0.7, D, 'concreto', 0x9a9c9c);

  // ---------- gabled corrugated roof ----------
  const n = 24, zr0 = 0.7, zr1 = D;
  for (let i = 0; i < n; i++) {
    const a = zr0 + (zr1 - zr0) * i / n;
    const b = zr0 + (zr1 - zr0) * (i + 1) / n;
    const sky = i % 6 === 3;
    const c = sky ? 0xc9cfc8 : (i % 2 ? ZINC : ZINC2);
    cuad([0.1, EAVE + 0.08, a], [0.1, EAVE + 0.08, b], [W / 2, RIDGE, b], [W / 2, RIDGE, a], 'metal', c);
    cuad([W - 0.1, EAVE + 0.08, a], [W - 0.1, EAVE + 0.08, b], [W / 2, RIDGE, b], [W / 2, RIDGE, a], 'metal', c);
  }
  caja(W / 2 - 0.2, W / 2 + 0.2, RIDGE - 0.08, RIDGE + 0.06, zr0, zr1, 'metal', 0x858680);
  // rear gable
  cuad([W / 2, EAVE, D - 0.05], [W - 0.1, EAVE, D - 0.05], [W / 2, RIDGE, D - 0.05], [0.1, EAVE, D - 0.05], 'concreto', GRIS);

  // ---------- rear face ----------
  rejilla(1, W - 1, 4.2, 5.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.05, { vidrio: VID2, marco: 0x55595e, nx: 3, saliente: 0.04 });
  }, { margenX: 0.5, margenY: 0 });
  pano('fondo', 5.4, 8.6, 0, 3.2, D - 0.03, 'metal', 0x5a5f66);
  for (let i = 1; i < 8; i++) {
    pano('fondo', 5.4, 8.6, i * 0.4 - 0.02, i * 0.4 + 0.02, D - 0.015, 'metal', 0x3f4349);
  }

  // ---------- dark street front ----------
  caja(0, W, 0, 5.4, 0.35, 0.8, 'liso', NEGRO);
  const piers = [[0, 0.6], [4.1, 4.4], [9.5, 9.8], [13.3, 14]];
  for (const [a, b] of piers) caja(a, b, 0, 5.4, 0, 0.4, 'liso', NEGRO);
  // transom and plinths
  caja(0.6, 13.3, 2.95, 3.25, 0.08, 0.4, 'liso', NEGRO2);
  caja(0.6, 4.1, 0, 0.3, 0.05, 0.4, 'liso', NEGRO2);
  caja(9.8, 13.3, 0, 0.3, 0.05, 0.4, 'liso', NEGRO2);

  // upper glazing
  const up = { vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.07 };
  ventana('frente', 0.6, 4.1, 3.25, 5.3, 0.35, { ...up, nx: 4 });
  ventana('frente', 4.4, 9.5, 3.25, 5.3, 0.35, { ...up, nx: 5 });
  ventana('frente', 9.8, 13.3, 3.25, 5.3, 0.35, { ...up, nx: 4 });

  // ground floor display windows
  const lo = { vidrio: VID2, marco: MARCO, grosor: 0.07, saliente: 0.07 };
  ventana('frente', 0.6, 4.1, 0.3, 2.95, 0.35, { ...lo, nx: 3 });
  ventana('frente', 9.8, 13.3, 0.3, 2.95, 0.35, { ...lo, nx: 3 });

  // entrance: fanlight, sidelights and double doors
  ventana('frente', 4.4, 9.5, 2.45, 2.95, 0.35, { ...lo, nx: 4 });
  ventana('frente', 4.4, 5.7, 0.05, 2.45, 0.35, { ...lo, marco: ALU });
  ventana('frente', 8.2, 9.5, 0.05, 2.45, 0.35, { ...lo, marco: ALU });
  ventana('frente', 5.7, 6.95, 0.05, 2.45, 0.35, { vidrio: 0x3a4447, marco: ALU, grosor: 0.09, saliente: 0.1 });
  ventana('frente', 6.95, 8.2, 0.05, 2.45, 0.35, { vidrio: 0x3a4447, marco: ALU, grosor: 0.09, saliente: 0.1 });
  caja(6.78, 6.83, 0.9, 1.5, 0.18, 0.36, 'metal', 0xc4c7c9);
  caja(7.07, 7.12, 0.9, 1.5, 0.18, 0.36, 'metal', 0xc4c7c9);
  caja(4.4, 9.5, 0, 0.06, 0, 0.4, 'concreto', 0x77787a);

  // ---------- raking side fins, wider at the pavement ----------
  const fin = (x0, x1) => {
    const zb = -1.0, zt = -0.25, yt = 5.4;
    inclinado(x0, x1, 0, zb, yt, zt, 'liso', NEGRO);
    for (const x of [x0, x1]) {
      cuad([x, 0, zb], [x, 0, 0.05], [x, yt, 0.05], [x, yt, zt], 'liso', NEGRO2);
    }
  };
  fin(0, 0.28);
  fin(W - 0.28, W);

  // ---------- fascia leaning over the street ----------
  const fy = 5.3, zb = -0.25, zt = -0.55;
  caja(0, W, fy, TOP, -0.2, 1.0, 'liso', NEGRO);
  cuad([0, fy, zb], [W, fy, zb], [W, TOP, zt], [0, TOP, zt], 'liso', NEGRO);
  cuad([0, fy, zb], [0, fy, -0.2], [0, TOP, -0.2], [0, TOP, zt], 'liso', NEGRO2);
  cuad([W, fy, zb], [W, fy, -0.2], [W, TOP, -0.2], [W, TOP, zt], 'liso', NEGRO2);
  techo(0, W, zt, -0.2, TOP, 'liso', 0x3a3c42);
  cuad([0, fy, zb], [W, fy, zb], [W, fy, -0.2], [0, fy, -0.2], 'liso', NEGRO2);

  // lettering, on shallow backing panels of the fascia colour
  const letrero = (a0, a1, y0, y1, txt, tinta) => {
    caja(a0, a1, y0, y1, -0.52, -0.2, 'liso', NEGRO);
    aviso('frente', a0, a1, y0, y1, -0.54, txt, { fondo: NEGRO, tinta });
  };
  letrero(0.6, 4.4, 6.65, 7.5, 'TEXTURAS', 0xd9dadb);
  letrero(4.4, 5.75, 5.85, 7.45, '&', 0xb4503c);
  letrero(5.75, 8.8, 5.9, 6.65, 'MATICES', 0xd9dadb);
  letrero(9.1, 13.4, 6.05, 7.55, 'PISOS', 0xe2e3e4);

  // small floodlights on the parapet
  for (const x of [1.8, 5.4, 8.8, 12.2]) {
    caja(x - 0.03, x + 0.03, TOP - 0.02, 8.36, -0.4, -0.34, 'metal', 0x54575c);
    caja(x - 0.03, x + 0.03, 8.3, 8.36, -0.95, -0.34, 'metal', 0x54575c);
    caja(x - 0.16, x + 0.16, 8.26, 8.44, -1.1, -0.92, 'metal', 0x9a9da0);
  }
}
