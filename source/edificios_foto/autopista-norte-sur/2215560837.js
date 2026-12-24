export const medidas = { ancho: 14.6, fondo: 22.2, alto: 14.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x865848, LAD2 = 0x74493b, OSC = 0x2b2827, MARCO = 0x35302d;
  const CREMA = 0xb9a684, FRANJA = 0x76503a, CONC = 0x9a948a, BLANCO = 0xd9d8d2;
  const L = 5.3, R = 14.6, W0 = 6.05, W1 = 14.05;

  // ---------- main volume ----------
  caja(L, R, 0, 1.1, 0, 1.0, 'ladrillo', LAD2);            // raised ground floor
  caja(L, R, 0, 4.3, 1.0, 21.3, 'ladrillo', LAD);
  caja(L, R, 4.3, 13.2, 0.3, 21.3, 'ladrillo', LAD);

  // brick bands of the facade, windows are recessed between them
  const bandas = [[4.3, 6.25], [7.75, 9.1], [10.6, 11.9], [13.25, 13.6]];
  for (const [a, b] of bandas) caja(L, R, a, b, 0, 0.3, 'ladrillo', LAD);
  const pisos = [[6.25, 7.75], [9.1, 10.6], [11.9, 13.25]];
  for (const [a, b] of pisos) {
    caja(L, W0, a, b, 0, 0.3, 'ladrillo', LAD);
    caja(W1, R, a, b, 0, 0.3, 'ladrillo', LAD);
    caja(W0 - 0.05, W1 + 0.05, a - 0.09, a, -0.05, 0.28, 'ladrillo', LAD2);
  }

  // first upper floor: clear, irregular panes
  const p1 = [[6.05, 6.4, 0x8d9290], [6.4, 7.55, 0x4a4b45], [7.55, 8.75, 0x4a4b45], [8.75, 10.2, 0x57554c],
              [10.2, 11.6, 0x57554c], [11.6, 12.05, 0x3a3834], [12.05, 13.05, 0x77766c], [13.05, 14.05, 0x77766c]];
  for (const [a, b, c] of p1) ventana('frente', a, b, 6.25, 7.75, 0.27, {vidrio: c, marco: MARCO, grosor: 0.05});
  // second upper floor: dark with curtains
  const p2 = [6.05, 6.35, 7.2, 8.05, 8.9, 9.75, 10.6, 11.4, 11.7, 12.5, 13.3, 14.05];
  for (let i = 0; i < p2.length - 1; i++)
    ventana('frente', p2[i], p2[i + 1], 9.1, 10.6, 0.27, {vidrio: i % 3 === 1 ? 0x4b423c : 0x3e3834, marco: MARCO, grosor: 0.045});
  // top floor: ten greyish panes nearly flush, small lower sashes
  caja(W0, W1, 11.9, 13.25, 0.12, 0.3, 'liso', OSC);
  rejilla(W0, W1, 11.9, 13.25, 10, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, 12.17, y1, 0.12, {vidrio: i === 6 ? 0x35332f : 0x77756b, marco: MARCO, grosor: 0.045});
    ventana('frente', a0, a1, y0, 12.17, 0.12, {vidrio: 0x4a4843, marco: MARCO, grosor: 0.04, saliente: (i === 0 || i === 2 || i === 7 || i === 9) ? 0.14 : 0.06});
  });

  // parapets, coping and roof
  caja(L, L + 0.2, 13.2, 13.6, 0.3, 21.3, 'ladrillo', LAD);
  caja(R - 0.2, R, 13.2, 13.6, 0.3, 21.3, 'ladrillo', LAD);
  caja(L + 0.2, R - 0.2, 13.2, 13.6, 21.1, 21.3, 'ladrillo', LAD);
  techo(L + 0.2, R - 0.2, 0.3, 21.1, 13.22, 'concreto', 0x77736c);
  caja(L, R, 13.6, 13.66, -0.04, 0.32, 'metal', 0x4b3a34);
  caja(L, L + 0.24, 13.6, 13.66, 0.32, 21.3, 'metal', 0x4b3a34);
  caja(R - 0.24, R, 13.6, 13.66, 0.32, 21.3, 'metal', 0x4b3a34);
  caja(L + 0.24, R - 0.24, 13.6, 13.66, 21.06, 21.3, 'metal', 0x4b3a34);
  caja(L + 0.5, 13.5, 13.2, 13.8, 0.45, 0.65, 'ladrillo', LAD2);
  caja(7.5, 9.5, 13.2, 13.95, 11, 13.5, 'concreto', CONC);

  // ---------- stair tower on the left ----------
  caja(3.7, L, 0, 13.95, 4.5, 8.4, 'ladrillo', LAD);
  caja(L, L + 1.6, 13.2, 13.95, 4.5, 8.4, 'ladrillo', LAD);
  caja(3.68, L + 1.62, 13.95, 14.03, 4.46, 8.42, 'metal', 0x4b3a34);
  const torre = [[5.4, 7.1], [8.3, 10.0], [11.0, 12.6]];
  for (const [a, b] of torre) {
    ventana('frente', 4.1, 4.95, a, b, 4.5, {vidrio: 0x2f3338, marco: OSC});
    pano('frente', 4.13, 4.92, a + 0.38, a + 0.42, 4.42, 'metal', 0x77736e);
    caja(4.05, 5.0, a - 0.08, a, 4.4, 4.5, 'ladrillo', LAD2);
  }
  pano('frente', 4.1, 4.95, 12.6, 13.05, 4.48, 'liso', 0xa3603a);
  // narrow side windows beside the tower
  for (const [a, b] of [[6.1, 7.7], [9.0, 10.5], [11.5, 12.9]])
    ventana('izq', 3.0, 3.95, a, b, L, {vidrio: 0x2f3338, marco: OSC});
  // side windows behind the tower
  for (const [a, b] of [[6.7, 7.9], [9.2, 10.5], [11.8, 13.0]]) {
    ventana('izq', 9.6, 11.4, a, b, L, {vidrio: 0x3b3d3e, marco: OSC, nx: 2});
    ventana('izq', 15, 17.4, a, b, L, {vidrio: 0x3b3d3e, marco: OSC, nx: 3});
  }
  // security camera on the corner
  caja(5.0, 5.3, 12.2, 12.32, 2.2, 2.35, 'metal', 0xc9c9c6);

  // ---------- ground floor ----------
  const pilares = [[5.3, 6.25], [8.8, 9.3], [11.7, 12.3], [14.3, 14.6]];
  for (const [a, b] of pilares) caja(a, b, 1.1, 4.3, 0, 1.0, 'ladrillo', LAD);
  // left shop window and door
  caja(6.25, 8.8, 1.1, 4.3, 0.35, 1.0, 'liso', OSC);
  ventana('frente', 6.25, 7.55, 1.1, 3.5, 0.35, {vidrio: 0x30383a, marco: OSC});
  ventana('frente', 7.55, 8.8, 1.1, 3.5, 0.35, {vidrio: 0x30383a, marco: OSC});
  ventana('frente', 6.25, 8.8, 3.5, 4.3, 0.35, {vidrio: 0x3c4547, marco: OSC, nx: 2});
  // central recessed entrance with shutter housing and brick portal
  caja(9.3, 11.7, 3.65, 4.3, 0.2, 1.0, 'metal', 0x4d3b33);
  for (let i = 0; i < 4; i++) pano('frente', 9.32, 11.68, 3.75 + i * 0.14, 3.79 + i * 0.14, 0.18, 'metal', 0x2f2723);
  ventana('frente', 9.3, 10.5, 1.1, 3.65, 1.0, {vidrio: 0x3a4244, marco: OSC});
  ventana('frente', 10.5, 11.7, 1.1, 3.65, 1.0, {vidrio: 0x3a4244, marco: OSC});
  caja(9.05, 9.3, 1.1, 4.3, -0.12, 0, 'ladrillo', LAD2);
  caja(11.7, 11.95, 1.1, 4.3, -0.12, 0, 'ladrillo', LAD2);
  caja(9.05, 11.95, 4.3, 4.6, -0.12, 0, 'ladrillo', LAD2);
  // right shop window over a white base
  caja(12.3, 14.3, 1.1, 4.3, 0.2, 1.0, 'liso', OSC);
  caja(12.3, 14.3, 1.1, 1.45, 0.05, 0.2, 'liso', BLANCO);
  pano('frente', 12.3, 14.6, 0, 1.1, -0.02, 'liso', BLANCO);
  ventana('frente', 12.3, 14.3, 1.45, 4.3, 0.2, {vidrio: 0x3d4a4a, marco: OSC, nx: 2});

  // front steps
  for (let i = 0; i < 6; i++)
    caja(6.3, 11.95, i * 1.1 / 6, (i + 1) * 1.1 / 6, -1.45 + i * 0.24, 0, 'concreto', i % 2 ? 0x82756a : 0x8c7f73);
  // sloping brick cheek at the left of the steps
  const xa = 5.95, xb = 6.3;
  caja(xa, xb, 0, 0.55, -1.48, 0, 'ladrillo', LAD);
  cuad([xa, 0.55, -1.48], [xa, 0.55, 0], [xa, 1.5, 0], [xa, 0.6, -1.48], 'ladrillo', LAD);
  cuad([xb, 0.55, -1.48], [xb, 0.55, 0], [xb, 1.5, 0], [xb, 0.6, -1.48], 'ladrillo', LAD);
  cuad([xa, 0.55, -1.48], [xb, 0.55, -1.48], [xb, 0.6, -1.48], [xa, 0.6, -1.48], 'ladrillo', LAD);
  inclinado(xa, xb, 0.6, -1.48, 1.5, 0, 'ladrillo', 0x9a6553);
  // planter at the right of the steps
  caja(11.95, 14.6, 0, 0.7, -1.48, -1.28, 'ladrillo', LAD);
  caja(11.95, 12.15, 0, 0.95, -1.28, -0.03, 'ladrillo', LAD);
  caja(14.4, 14.6, 0, 0.7, -1.28, -0.03, 'ladrillo', LAD);
  caja(12.15, 14.4, 0, 0.62, -1.28, -0.03, 'liso', 0x55713a);

  // ---------- HACERCASA sign ----------
  caja(7.0, 12.3, 4.72, 6.15, -0.2, 0, 'liso', 0xd5d6d6);
  aviso('frente', 7.6, 11.7, 5.5, 6.12, -0.22, 'HACERCASA', {fondo: 0xd5d6d6, tinta: 0xc0251f});
  aviso('frente', 7.6, 11.7, 5.28, 5.5, -0.22, 'PISOS, ENCHAPES Y GRIFERÍAS', {fondo: 0xd5d6d6, tinta: 0x1c1c1e});
  aviso('frente', 7.6, 11.7, 5.05, 5.28, -0.22, 'NACIONALES - IMPORTADOS', {fondo: 0xd5d6d6, tinta: 0x1c1c1e});
  pano('frente', 7.0, 12.3, 4.72, 5.03, -0.215, 'liso', 0xc7332a);
  aviso('frente', 7.1, 10.2, 4.75, 5.0, -0.23, '318 557 7184   258 2097', {fondo: 0xc7332a, tinta: 0xffffff});

  // ---------- driveway gate ----------
  caja(0, 0.5, 0, 4.0, 0.2, 0.6, 'ladrillo', LAD2);
  caja(5.1, L, 0, 4.0, 0.2, 0.6, 'ladrillo', LAD2);
  caja(0, L, 4.0, 4.35, 0.15, 0.6, 'ladrillo', LAD);
  caja(0, L, 4.35, 4.42, 0.1, 0.62, 'ladrillo', 0x9a5a45);
  caja(0.5, 5.1, 0, 4.0, 0.35, 0.45, 'metal', CREMA);
  const zg = 0.335, g0 = 0.12, g1 = 3.92, t = 0.075;
  for (let x = 0.62; x < 2.05; x += 0.2) pano('frente', x, x + t, g0, g1, zg, 'metal', FRANJA);
  for (let k = 0; k < 8; k++) {                       // nested angular stripes
    const x = 2.2 + k * 0.19, lo = g0 + 0.12 + k * 0.225, hi = g1 - 0.12 - k * 0.225;
    pano('frente', x, x + t, lo, hi, zg, 'metal', FRANJA);
    pano('frente', x + t, 3.72, hi - t, hi, zg, 'metal', FRANJA);
    pano('frente', x + t, 3.72, lo, lo + t, zg, 'metal', FRANJA);
  }
  for (let x = 3.88; x < 5.0; x += 0.2) pano('frente', x, x + t, g0, g1, zg, 'metal', FRANJA);
  for (const x of [0.5, 2.08, 3.72, 5.04]) caja(x, x + 0.06, 0.03, 4.0, 0.3, 0.35, 'metal', 0x8f7b5e);
  caja(0.52, 2.12, 2.55, 3.5, 0.29, 0.35, 'liso', 0xe6e2dc);
  aviso('frente', 0.52, 2.12, 3.18, 3.5, 0.28, 'ARRIENDA', {fondo: 0xe6e2dc, tinta: 0xb3222b});
  aviso('frente', 0.52, 2.12, 3.0, 3.18, 0.28, 'OFICINA', {fondo: 0xe6e2dc, tinta: 0x1d1d1d});
  aviso('frente', 0.52, 2.12, 2.78, 3.0, 0.28, '615 4680', {fondo: 0xe6e2dc, tinta: 0xb3222b});
  aviso('frente', 0.52, 2.12, 2.55, 2.78, 0.28, '258 6981', {fondo: 0xe6e2dc, tinta: 0xb3222b});

  // ---------- low shed behind the gate ----------
  caja(0, 0.2, 0, 4.35, 0.6, 4.5, 'ladrillo', LAD2);
  techo(0.2, L, 0.6, 4.5, 0.03, 'concreto', 0x77726b);
  caja(0, 3.7, 0, 4.7, 4.5, 8.4, 'concreto', 0x8a8178);
  caja(0, L, 0, 4.7, 8.4, 13, 'concreto', 0x8a8178);
  caja(0, 3.7, 4.55, 4.95, 4.25, 4.5, 'metal', 0x262525);
  inclinado(0, 3.7, 4.95, 4.25, 5.44, 8.4, 'metal', 0xa9a9a4);
  inclinado(0, L, 5.44, 8.4, 5.98, 13, 'metal', 0xa9a9a4);
  cuad([0, 4.7, 4.5], [0, 4.7, 13], [0, 5.98, 13], [0, 4.98, 4.5], 'concreto', 0x8a8178);
  for (let x = 0.1; x < 3.6; x += 0.25)               // corrugated ridges
    inclinado(x, x + 0.09, 4.98, 4.22, 6.01, 13, 'metal', 0xcac9c3);
  for (const x of [0.9, 2.5]) {                       // roof vents
    caja(x, x + 0.14, 4.9, 5.75, 6, 6.14, 'metal', 0x6e6b67);
    caja(x - 0.1, x + 0.24, 5.75, 5.83, 5.9, 6.24, 'metal', 0x5b5855);
  }

  // ---------- rear annex ----------
  caja(0, L, 0, 6.2, 13, 21.8, 'ladrillo', LAD2);
  techo(0.05, L, 13.05, 21.75, 6.22, 'concreto', 0x7d7871);
  caja(0, L, 6.2, 6.45, 13, 13.15, 'ladrillo', LAD2);
  caja(0, L, 6.2, 6.45, 21.65, 21.8, 'ladrillo', LAD2);
  caja(0, 0.15, 6.2, 6.45, 13.15, 21.65, 'ladrillo', LAD2);
  ventana('fondo', 1, 4.3, 4.2, 5.5, 21.8, {vidrio: 0x3b4144, marco: MARCO, nx: 4});
  ventana('fondo', 1, 4.3, 1.2, 2.6, 21.8, {vidrio: 0x3b4144, marco: MARCO, nx: 4});

  // ---------- back facade ----------
  for (const [a, b] of [[6.25, 7.75], [9.1, 10.6], [11.75, 13.0]]) {
    ventana('fondo', 6.2, 9.6, a, b, 21.3, {vidrio: 0x44484a, marco: MARCO, nx: 4});
    ventana('fondo', 10.3, 13.7, a, b, 21.3, {vidrio: 0x44484a, marco: MARCO, nx: 4});
  }
  ventana('fondo', 6.2, 9.6, 2.2, 3.6, 21.3, {vidrio: 0x44484a, marco: MARCO, nx: 4});
  pano('fondo', 11.3, 12.4, 0, 2.3, 21.32, 'metal', 0x5a5552);
}
