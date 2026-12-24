export const medidas = { ancho: 7.5, fondo: 13.1, alto: 8.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.5, D = 13.1;
  const NEGRO = 0x211f21, NEGRO2 = 0x2b292b, MARCO = 0x17171a;
  const MURO = 0x8b8780, CORTINA = 0x1d1b20, VID = 0x2a2e36;
  const REJA = 0xb4b5b8, REJA2 = 0x8c8e93;
  const G = 0.32; // depth of the recessed facade

  // ---------- main massing ----------
  caja(0, W, 0, 7.4, G, D, 'concreto', MURO);
  // roof parapets
  caja(0, 0.18, 7.4, 7.85, G, D, 'concreto', MURO);
  caja(W - 0.18, W, 7.4, 7.85, G, D, 'concreto', MURO);
  caja(0.18, W - 0.18, 7.4, 7.85, D - 0.18, D, 'concreto', MURO);
  techo(0.18, W - 0.18, G, D - 0.18, 7.42, 'concreto', 0x6d6b68);
  // low pitched metal roof behind the parapet
  inclinado(0.18, W - 0.18, 7.45, 1.2, 7.8, 6.8, 'metal', 0x75777a);
  inclinado(0.18, W - 0.18, 7.8, 6.8, 7.45, D - 0.3, 'metal', 0x6b6d70);
  for (let i = 1; i < 8; i++) {
    const x = 0.18 + i * 0.89;
    cuad([x, 7.47, 1.2], [x + 0.05, 7.47, 1.2], [x + 0.05, 7.82, 6.8], [x, 7.82, 6.8], 'metal', 0x5b5d60);
    cuad([x, 7.82, 6.8], [x + 0.05, 7.82, 6.8], [x + 0.05, 7.47, D - 0.3], [x, 7.47, D - 0.3], 'metal', 0x5b5d60);
  }

  // ---------- black facade frame ----------
  caja(0, 0.6, 2.75, 7.2, 0, G, 'concreto', NEGRO);
  caja(6.7, W, 2.75, 7.2, 0, G, 'concreto', NEGRO);
  caja(0, W, 7.2, 7.95, 0, G + 0.1, 'concreto', NEGRO);
  caja(0, W, 7.95, 8.02, -0.04, G + 0.12, 'liso', 0x353335);
  // worn grey patches on the painted parapet and pier
  pano('frente', 6.45, 6.95, 7.5, 7.75, -0.006, 'concreto', 0x484648);
  pano('frente', 6.95, 7.2, 5.9, 6.7, -0.006, 'concreto', 0x363436);
  pano('frente', 0.1, 0.35, 5.0, 5.9, -0.006, 'concreto', 0x363436);

  // ---------- ground floor ----------
  caja(0, 0.35, 0, 2.75, 0, G, 'concreto', NEGRO);
  caja(2.5, 2.83, 0, 2.75, 0, G, 'liso', NEGRO);
  caja(5.28, 5.58, 0, 2.75, 0, G, 'liso', NEGRO);
  caja(6.65, W, 0, 2.75, 0, G, 'concreto', NEGRO2);
  const cortinas = [[0.35, 2.5], [2.83, 5.28], [5.58, 6.65]];
  for (const [a, b] of cortinas) {
    caja(a, b, 0, 2.75, 0.17, G, 'metal', REJA);
    for (let k = 1; k < 23; k++) {
      const y = k * 0.115;
      pano('frente', a + 0.05, b - 0.05, y, y + 0.028, 0.162, 'metal', REJA2);
    }
    caja(a, a + 0.05, 0, 2.75, 0.11, 0.17, 'metal', 0x4a4b4e);
    caja(b - 0.05, b, 0, 2.75, 0.11, 0.17, 'metal', 0x4a4b4e);
    caja(a + 0.05, b - 0.05, 0, 0.1, 0.13, 0.17, 'metal', 0x77797d);
    const m = (a + b) / 2;
    caja(m - 0.09, m + 0.09, 0.32, 0.38, 0.13, 0.17, 'metal', 0x55575a);
  }
  // service boxes on the right pier
  caja(6.82, 7.2, 1.35, 1.95, -0.09, 0, 'metal', 0x353639);
  pano('frente', 6.87, 7.15, 1.55, 1.88, -0.096, 'liso', 0x18191b);
  caja(6.85, 7.12, 0.55, 1.0, -0.06, 0, 'metal', 0x4a4b4d);
  // graffiti strokes on the left pier
  cuad([0.05, 1.2, -0.008], [0.1, 1.2, -0.008], [0.29, 1.65, -0.008], [0.24, 1.65, -0.008], 'liso', 0x9da5a8);
  cuad([0.24, 0.75, -0.008], [0.29, 0.75, -0.008], [0.11, 1.15, -0.008], [0.06, 1.15, -0.008], 'liso', 0x7e989e);

  // ---------- canopy over the shutters ----------
  caja(0.2, 6.85, 2.75, 2.84, -0.6, G, 'metal', 0x29292c);
  caja(0.2, 6.85, 2.84, 3.0, -0.6, -0.53, 'metal', 0x46474a);
  inclinado(0.2, 6.85, 2.98, -0.55, 3.14, 0.02, 'metal', 0x55565a);
  caja(0.6, 6.7, 2.84, 3.14, 0, G, 'liso', NEGRO);

  // ---------- first upper level: glass balustrade and curtained openings ----------
  rejilla(0.6, 6.7, 3.14, 4.1, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.2, {vidrio: 0x3b414a, marco: MARCO, grosor: 0.05, saliente: 0.05});
  });
  caja(0.6, 6.7, 3.14, 4.1, 0.2, G, 'liso', CORTINA);
  caja(0.6, 6.7, 4.1, 4.18, 0.1, G, 'metal', MARCO);
  rejilla(0.6, 6.7, 4.18, 4.9, 3, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, G, {vidrio: i === 2 ? 0x111216 : 0x24222a, marco: MARCO, grosor: 0.06, saliente: 0.08});
  });

  // ---------- louvred band between upper levels ----------
  caja(0.6, 6.7, 4.9, 5.45, 0.12, G, 'metal', 0x19191b);
  for (let k = 0; k < 6; k++) {
    const y = 4.93 + k * 0.088;
    caja(0.6, 6.7, y, y + 0.04, 0.05, 0.12, 'metal', 0x343437);
  }
  for (let i = 0; i <= 3; i++) {
    const x = 0.6 + i * (6.1 - 0.06) / 3;
    caja(x, x + 0.06, 4.9, 5.45, 0.03, 0.12, 'metal', MARCO);
  }
  caja(5.85, 6.7, 4.96, 5.42, 0.0, 0.12, 'metal', 0x77777a);
  for (let k = 1; k < 5; k++)
    pano('frente', 5.88, 6.67, 4.96 + k * 0.09, 4.98 + k * 0.09, -0.006, 'metal', 0x505154);

  // ---------- second upper level: tall curtained glazing ----------
  rejilla(0.6, 6.7, 5.45, 7.2, 3, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, G, {vidrio: i === 2 ? VID : 0x25232b, marco: MARCO, grosor: 0.06, saliente: 0.09, nx: 2, ny: 1});
  });
  // thin light metal edges of the opening
  caja(0.6, 0.64, 5.45, 7.2, 0.08, G, 'metal', 0x77756f);
  caja(6.66, 6.7, 5.45, 7.2, 0.08, G, 'metal', 0x8a867c);

  // ---------- projecting wooden sign ----------
  caja(1.0, 6.2, 7.22, 8.6, -0.28, 0, 'liso', 0x4b3020);
  aviso('frente', 1.05, 6.15, 7.27, 8.55, -0.29, 'VAQUERITO', {fondo: 0x8a5d3b, tinta: 0x261d1a});
  caja(1.0, 6.2, 8.58, 8.65, -0.31, 0, 'liso', 0x65442d);
  caja(1.0, 6.2, 7.2, 7.26, -0.31, 0, 'liso', 0x573821);
  caja(1.0, 1.06, 7.26, 8.58, -0.31, -0.28, 'liso', 0x573821);
  caja(6.14, 6.2, 7.26, 8.58, -0.31, -0.28, 'liso', 0x573821);
  // steel braces from the sign to the roof
  for (const x of [1.6, 3.6, 5.6]) {
    caja(x - 0.03, x + 0.03, 7.95, 8.4, 0, 0.06, 'metal', 0x3a3a3c);
    cuad([x - 0.03, 8.38, 0.03], [x + 0.03, 8.38, 0.03], [x + 0.03, 7.4, 1.0], [x - 0.03, 7.4, 1.0], 'metal', 0x3a3a3c);
  }

  // ---------- downpipe at the right edge ----------
  caja(7.34, 7.44, 0, 7.5, -0.1, 0, 'metal', 0x99958b);
  caja(7.28, 7.5, 7.5, 7.72, -0.14, 0, 'metal', 0x858178);
  for (const y of [1.2, 3.2, 5.2, 7.0])
    caja(7.31, 7.47, y, y + 0.05, -0.12, 0, 'metal', 0x595854);

  // ---------- inferred back facade ----------
  rejilla(0.5, 7.0, 3.1, 7.1, 3, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.15, y1, D, {vidrio: 0x46525b, marco: 0x3b3c3e, grosor: 0.06, saliente: 0, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0.3});
  pano('fondo', 0.8, 1.8, 0, 2.15, D + 0, 'metal', 0x4b4d50);
  ventana('fondo', 3.0, 5.8, 1.0, 2.2, D, {vidrio: 0x46525b, marco: 0x3b3c3e, saliente: 0, nx: 3, ny: 1});
}
