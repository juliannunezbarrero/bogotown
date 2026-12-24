export const medidas = { ancho: 21.1, fondo: 31.8, alto: 16.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x92969a, LADO = 0x9da29f, LAD = 0x8a4f3e, BLANCO = 0xe4e6e6, AZUL = 0x587a9f;
  const ALERO = 0xc9c9c4, LOSETA = 0x8b4a3c, VID = 0x66727a, OSC = 0x3c454b, CORT = 0xaab0b2;
  const W = 21.0, D = 12.5, SOF = 3.7, TOP = 14.4, H = 2.6;

  // ---------- main volumes ----------
  caja(0, W, 0, 0.9, 0, D, 'ladrillo', LOSETA);
  techo(0, W, 0, 4.6, 0.905, 'liso', 0x94584a);
  caja(0, W, SOF, TOP, 0, D, 'concreto', GRIS);
  pano('der', 1.0, D, SOF, TOP, W + 0.01, 'liso', LADO);
  caja(0.02, W - 0.02, SOF - 0.07, SOF, 0.03, 4.6, 'liso', 0xc9c5ba);
  caja(0, 6.3, 0.9, SOF - 0.07, 2.2, D, 'liso', 0xb9b6ae);
  caja(9.5, 20.4, 0.9, SOF - 0.07, 2.2, D, 'liso', 0xcfccc4);
  caja(6.3, 9.5, 0.9, SOF - 0.07, 4.6, D, 'liso', 0x77736c);

  // ---------- front steps ----------
  for (let i = 0; i < 5; i++) {
    caja(4.6, 9.3, 0, 0.15 * (i + 1), -1.5 + 0.3 * i, 0, 'concreto', i % 2 ? 0x8d6a5c : 0x866255);
    caja(4.6, 9.3, 0.15 * (i + 1), 0.15 * (i + 1) + 0.03, -1.5 + 0.3 * i, -1.42 + 0.3 * i, 'liso', 0xa35b48);
  }
  caja(4.3, 4.6, 0, 0.95, -1.5, 0, 'ladrillo', LAD);
  caja(9.3, 9.6, 0, 0.95, -1.5, 0, 'ladrillo', LAD);

  // ---------- brick piers and full-height brick fin ----------
  for (const [a, b] of [[0, 0.55], [4.05, 4.6], [9.3, 9.85], [15.0, 15.58]]) {
    caja(a, b, 0, 3.92, -0.14, 0.45, 'ladrillo', LAD);
    caja(a, b, 3.92, 3.97, -0.16, 0.05, 'concreto', 0x9a8074);
  }
  caja(20.6, 21.1, 0, 14.26, -1.0, 1.0, 'ladrillo', LAD);

  // ---------- ground floor, left: shopfront ----------
  caja(1.9, 6.3, 0.9, 1.5, 2.08, 2.2, 'ladrillo', 0x9c4a34);
  ventana('frente', 0.1, 1.0, 0.95, 3.4, 2.2, {vidrio: OSC, marco: BLANCO});
  ventana('frente', 1.05, 1.85, 0.95, 3.4, 2.2, {vidrio: VID, marco: BLANCO, ny: 2});
  ventana('frente', 1.95, 4.1, 1.5, 3.4, 2.2, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('frente', 4.15, 6.2, 1.5, 3.4, 2.2, {vidrio: VID, marco: BLANCO});
  baranda('frente', 0.56, 4.04, 0.9, 0.2, {alto: 1.0, color: 0xd9dbda, cada: 0.32});

  // ---------- recessed entrance ----------
  for (let i = 0; i < 4; i++) {
    caja(6.3, 9.5, 0.9, 0.9 + 0.15 * (i + 1), 2.7 + 0.3 * i, 4.6, 'concreto', 0x6f625b);
  }
  ventana('frente', 6.6, 7.9, 1.5, 3.4, 4.6, {vidrio: OSC, marco: 0x5b5450, nx: 2});
  ventana('frente', 7.95, 9.25, 1.5, 3.4, 4.6, {vidrio: OSC, marco: 0x5b5450, nx: 2});

  // ---------- ground floor, right: barred shop, doors, mini market ----------
  caja(9.5, 13.0, 0.9, 1.5, 2.08, 2.2, 'ladrillo', 0x9c4a34);
  ventana('frente', 9.7, 12.9, 1.5, 3.4, 2.2, {vidrio: OSC, marco: BLANCO, nx: 3});
  for (let i = 0; i <= 16; i++) {
    const x = 9.75 + i * 0.19;
    caja(x, x + 0.025, 1.45, 3.4, 2.09, 2.12, 'metal', 0x34302e);
  }
  for (const y of [1.5, 1.95, 2.45, 2.95, 3.36]) caja(9.72, 12.85, y, y + 0.03, 2.08, 2.2, 'metal', 0x34302e);
  ventana('frente', 13.15, 14.3, 0.95, 3.4, 2.2, {vidrio: OSC, marco: BLANCO});
  ventana('frente', 14.4, 16.0, 0.95, 3.4, 2.2, {vidrio: VID, marco: BLANCO, nx: 2});
  baranda('frente', 11.6, 14.98, 0.9, 0.2, {alto: 1.0, color: 0x3a3635, cada: 0.35});
  caja(16.2, 19.9, 1.05, 3.55, 2.06, 2.2, 'liso', 0x1d4f9c);
  aviso('frente', 16.2, 16.75, 2.95, 3.52, 2.04, 'PAGA', {fondo: 0xc8322b, tinta: 0xffffff});
  aviso('frente', 16.8, 19.9, 2.95, 3.52, 2.04, 'ChiquiTienda Mini Market', {fondo: 0xb9b2a6, tinta: 0x1b1b1d});
  aviso('frente', 16.2, 18.0, 1.1, 2.88, 2.04, 'Los mejores productos Directo a tu Hogar', {fondo: 0x1c559f, tinta: 0xffffff});
  aviso('frente', 18.06, 19.9, 1.95, 2.88, 2.04, 'SERVICIO A DOMICILIO', {fondo: 0x2360b5, tinta: 0xff5a3c});
  aviso('frente', 18.06, 19.9, 1.1, 1.9, 2.04, '314 295 8180', {fondo: 0x2360b5, tinta: 0xffffff});

  // ---------- central glazed bay ----------
  const B0 = 5.6, B1 = 13.7, C0 = 9.47, C1 = 9.83, BZ = -0.25;
  caja(B0, B1, 4.5, 14.25, BZ, 0, 'liso', BLANCO);
  caja(B0 - 0.1, B1 + 0.1, 4.36, 4.52, BZ - 0.13, 0, 'concreto', 0xd2d4d3);
  const tonos = [
    [0xc3c7c8, 0xc3c7c8, 0xc3c7c8, 0xb4b9ba, OSC, VID],
    [VID, CORT, CORT, VID, CORT, VID],
    [OSC, VID, VID, CORT, CORT, CORT],
    [CORT, CORT, OSC, OSC, VID, OSC]
  ];
  for (let f = 0; f < 4; f++) {
    const y = 4.6 + f * H;
    for (let h = 0; h < 2; h++) {
      const a = h ? C1 : B0 + 0.06, b = h ? B1 - 0.06 : C0;
      const w = (b - a) / 3;
      for (let i = 0; i < 3; i++) {
        const x = a + i * w;
        ventana('frente', x, x + w, y, y + 1.8, BZ, {vidrio: tonos[f][h * 3 + i], marco: BLANCO, grosor: 0.06});
        // sliding-sash stiles: irregular narrow pane beside each wide pane
        const s = (i + h) % 2 ? x + w * 0.27 : x + w * 0.72;
        caja(s, s + 0.06, y + 0.05, y + 1.75, BZ - 0.05, BZ, 'metal', BLANCO);
        if (f < 3) {
          pano('frente', x + 0.03, x + w - 0.03, y + 1.86, y + H - 0.05, BZ - 0.015, 'liso', AZUL);
          caja(x - 0.025, x + 0.025, y + 1.8, y + H, BZ - 0.06, BZ, 'metal', BLANCO);
        }
      }
    }
    pano('frente', C0 + 0.05, C1 - 0.05, y, y + (f < 3 ? H - 0.05 : 1.8), BZ - 0.015, 'liso', AZUL);
  }
  caja(C0 - 0.03, C0 + 0.04, 4.55, 14.25, BZ - 0.09, BZ, 'metal', BLANCO);
  caja(C1 - 0.04, C1 + 0.03, 4.55, 14.25, BZ - 0.09, BZ, 'metal', BLANCO);
  caja(B0 - 0.03, B0 + 0.06, 4.5, 14.25, BZ - 0.09, 0, 'metal', BLANCO);
  caja(B1 - 0.06, B1 + 0.03, 4.5, 14.25, BZ - 0.09, 0, 'metal', BLANCO);

  // ---------- side windows of the main facade ----------
  const vi = [0xb9bebf, 0x98a19f, OSC, VID], vd = [0x98a19f, VID, CORT, CORT];
  for (let f = 0; f < 4; f++) {
    const y = 4.8 + f * H;
    for (const [a, b, v] of [[1.05, 4.5, vi[f]], [15.1, 19.15, vd[f]]]) {
      ventana('frente', a, b, y, y + 1.4, 0, {vidrio: v, marco: BLANCO, nx: 2});
      caja(a + 0.38, a + 0.44, y + 0.05, y + 1.35, -0.05, 0, 'metal', BLANCO);
      caja(b - 0.44, b - 0.38, y + 0.05, y + 1.35, -0.05, 0, 'metal', BLANCO);
      caja(a - 0.05, b + 0.05, y - 0.07, y, -0.1, 0, 'concreto', 0xc4c7c7);
    }
  }

  // ---------- eave and low gabled roof ----------
  caja(0, 21.1, 14.25, 14.45, -1.0, 0.05, 'concreto', ALERO);
  caja(0, 21.1, 14.2, 14.5, -1.08, -0.98, 'concreto', 0xd5d5d0);
  inclinado(0, 21.1, 14.5, -1.08, 16.0, 7.0, 'concreto', 0x8f8d88);
  inclinado(0, 21.1, 16.0, 7.0, 14.9, D + 0.1, 'concreto', 0x8f8d88);
  caja(0, 21.1, 15.93, 16.04, 6.88, 7.12, 'concreto', 0xa5a39d);
  for (const x of [0.01, W + 0.01]) {
    cuad([x, 14.4, -1.0], [x, 16.0, 7.0], [x, 14.9, D], [x, 14.4, D], 'liso', LADO);
    const e0 = x < 1 ? 0 : 20.98, e1 = x < 1 ? 0.12 : 21.1;
    inclinado(e0, e1, 14.53, -1.08, 16.05, 7.0, 'liso', 0x6f7271);
    inclinado(e0, e1, 16.05, 7.0, 14.93, D + 0.1, 'liso', 0x6f7271);
  }
  pano('fondo', 0, W, 14.4, 14.9, D, 'liso', LADO);

  // ---------- right gable wall: one small window per upper floor ----------
  for (let f = 0; f < 4; f++) {
    const y = 5.0 + f * H;
    ventana('der', 7.0, 7.95, y, y + 1.05, W + 0.01, {vidrio: VID, marco: 0xd5d8d6, ny: 2});
    caja(W, W + 0.09, y - 0.07, y, 6.95, 8.0, 'concreto', 0xbfc2bf);
  }

  // ---------- rear wing (inferred) ----------
  const R0 = 3.6, R1 = 17.4, RZ = 19.5, RT = 14.0;
  caja(R0, R1, 0, RT, D, RZ, 'concreto', LADO);
  techo(R0, R1, D, RZ, RT + 0.01, 'concreto', 0x85837e);
  caja(R0, R1, RT, RT + 0.35, RZ - 0.15, RZ, 'concreto', ALERO);
  caja(R0, R0 + 0.15, RT, RT + 0.35, D, RZ - 0.15, 'concreto', ALERO);
  caja(R1 - 0.15, R1, RT, RT + 0.35, D, RZ - 0.15, 'concreto', ALERO);
  for (let f = 0; f < 5; f++) {
    const y = f ? 4.8 + (f - 1) * H : 1.7;
    rejilla(R0 + 0.5, R1 - 0.5, y, y + 1.4, 4, 1, (a, b, c, d, i) => {
      ventana('fondo', a, b, c, d, RZ, {vidrio: (i + f) % 3 ? VID : CORT, marco: BLANCO, nx: 2});
    }, {margenX: 0.45, margenY: 0});
    ventana('der', 13.0, 14.3, y - 0.2, y + 1.6, R1, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('der', 15.8, 18.2, y, y + 1.4, R1, {vidrio: CORT, marco: BLANCO, nx: 2});
    ventana('izq', 15.0, 17.6, y, y + 1.4, R0, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('fondo', 0.8, 2.9, y, y + 1.4, D, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('fondo', 18.0, 20.1, y, y + 1.4, D, {vidrio: VID, marco: BLANCO, nx: 2});
  }
}
