export const medidas = { ancho: 9.9, fondo: 18.7, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.9, ZB = 18.5;
  const LAD = 0x93614a, PIEDRA = 0xa98a72, AMA = 0xd9a236, MARCO = 0x4a3830;
  const BEIGE = 0xb3a78f, MAD = 0x7a5238, GARAJE = 0xb08a58, OXIDO = 0x6b5346;
  const CORT = 0xb4b8b3, OSC = 0x566067, LOSA = 0x8f8a82;

  // ---------- main volumes ----------
  caja(0, W, 0, 11.5, 1.0, ZB, 'concreto', BEIGE);
  caja(0, W, 2.7, 11.0, 0.5, 1.0, 'ladrillo', LAD);
  caja(0.5, 9.4, 0, 2.7, 0.9, 1.0, 'ladrillo', PIEDRA);
  caja(0, 0.5, 0, 2.7, 0.5, 1.0, 'ladrillo', LAD);
  caja(9.4, W, 0, 2.7, 0.5, 1.0, 'ladrillo', LAD);
  // downpipe on the left pier
  caja(0.12, 0.26, 0, 10.95, 0.38, 0.5, 'metal', 0x8a4e38);

  // ---------- three upper storeys ----------
  const bx0 = 0.85, bx1 = 9.4;
  const anchos = [0.5, 1.03, 1.03, 1.03, 0.5];
  const tonos = [
    [CORT, CORT, CORT, CORT, CORT, OSC, 0x77777f, 0x6a6674, 0x6a6674, OSC],
    [OSC, OSC, OSC, OSC, CORT, CORT, CORT, CORT, OSC, OSC],
    [CORT, CORT, CORT, CORT, CORT, OSC, CORT, OSC, OSC, OSC]
  ];
  for (let f = 0; f < 3; f++) {
    const y = 2.7 + f * 2.75;
    caja(bx0, bx1, y, y + 0.42, 0.04, 0.5, 'liso', AMA);
    caja(bx0, bx1, y + 0.42, y + 1.0, 0.14, 0.5, 'ladrillo', PIEDRA);
    caja(bx0, bx1, y + 1.0, y + 1.09, 0.08, 0.5, 'metal', MARCO);
    caja(bx0, bx1, y + 1.09, y + 2.67, 0.32, 0.5, 'liso', MARCO);
    caja(bx0, bx1, y + 2.67, y + 2.75, 0.1, 0.5, 'metal', MARCO);
    // frame ends and the thick central post
    caja(bx0, 0.95, y + 1.09, y + 2.67, 0.18, 0.32, 'metal', MARCO);
    caja(5.04, 5.21, y + 1.09, y + 2.67, 0.14, 0.32, 'metal', MARCO);
    caja(9.3, bx1, y + 1.09, y + 2.67, 0.18, 0.32, 'metal', MARCO);
    for (let g = 0; g < 2; g++) {
      let x = g === 0 ? 0.95 : 5.21;
      for (let i = 0; i < 5; i++) {
        const x1 = x + anchos[i];
        const v = tonos[f][g * 5 + i];
        ventana('frente', x, x1, y + 1.09, y + 2.25, 0.32, {vidrio: v, marco: MARCO, grosor: 0.045, saliente: 0.07});
        ventana('frente', x, x1, y + 2.25, y + 2.67, 0.32, {vidrio: v, marco: MARCO, grosor: 0.045, saliente: 0.07});
        x = x1;
      }
    }
  }

  // for-sale signs
  caja(2.5, 3.5, 9.42, 10.5, 0.23, 0.32, 'liso', 0xf0eeea);
  aviso('frente', 2.5, 3.5, 9.42, 10.5, 0.22, 'SE VENDE', {fondo: 0xf0eeea, tinta: 0xc8322b});
  caja(6.78, 7.7, 6.68, 7.5, 0.23, 0.32, 'liso', 0xe8c63c);
  aviso('frente', 6.78, 7.7, 6.68, 7.5, 0.22, 'SE VENDE', {fondo: 0xe8c63c, tinta: 0xb8322b});

  // ---------- crown: yellow band and brick parapet ----------
  caja(0, W, 10.95, 11.38, 0.04, 1.0, 'liso', AMA);
  caja(0, W, 11.38, 12.3, 0.14, 0.4, 'ladrillo', LAD);
  caja(0, W, 11.38, 11.5, 0.4, 1.0, 'concreto', LOSA);
  caja(0, W, 12.3, 12.4, 0.08, 0.46, 'concreto', 0x75655a);
  caja(0, 0.2, 11.5, 12.4, 0.46, 7, 'ladrillo', LAD);
  caja(W - 0.2, W, 11.5, 12.4, 0.46, 7, 'ladrillo', LAD);
  techo(0.2, W - 0.2, 1.0, 7, 11.52, 'concreto', LOSA);

  // ---------- ground floor ----------
  // wide window with security grille
  ventana('frente', 0.55, 3.95, 0.8, 2.6, 0.9, {vidrio: 0x59605f, marco: MARCO, grosor: 0.08, saliente: 0.08, nx: 4, ny: 1});
  for (let i = 1; i < 24; i++) {
    const x = 0.55 + i * 3.4 / 24;
    caja(x - 0.012, x + 0.012, 0.82, 2.58, 0.8, 0.84, 'metal', 0x8d8b80);
  }
  for (const y of [0.84, 1.3, 2.12, 2.52]) {
    caja(0.55, 3.95, y, y + 0.035, 0.79, 0.9, 'metal', 0x8d8b80);
  }
  caja(0.5, 4.0, 0.7, 0.8, 0.76, 0.9, 'concreto', 0x6d5143);

  // wooden entrance door
  caja(4.05, 5.0, 0, 0.12, 0.6, 0.9, 'concreto', 0x9a8f84);
  caja(4.05, 5.0, 0.12, 2.6, 0.82, 0.9, 'liso', MAD);
  ventana('frente', 4.17, 4.88, 0.95, 2.5, 0.82, {vidrio: 0x5a5b55, marco: 0x5f3e2b, grosor: 0.06, saliente: 0.04, nx: 4, ny: 3});
  caja(4.2, 4.49, 0.25, 0.8, 0.79, 0.82, 'liso', 0x8b6043);
  caja(4.56, 4.85, 0.25, 0.8, 0.79, 0.82, 'liso', 0x8b6043);

  // intercom and house number
  caja(5.92, 6.08, 1.3, 1.65, 0.85, 0.9, 'metal', 0xd2d2cc);
  caja(5.5, 5.95, 2.3, 2.5, 0.87, 0.9, 'liso', 0x3d3029);
  aviso('frente', 5.5, 5.95, 2.3, 2.5, 0.86, '43-43', {fondo: 0x3d3029, tinta: 0xe6ded0});

  // narrow barred door beside the garage
  caja(6.2, 6.98, 0, 2.6, 0.83, 0.9, 'liso', GARAJE);
  for (let i = 0; i < 3; i++) {
    const x = 6.27 + i * 0.23;
    ventana('frente', x, x + 0.18, 0.75, 2.5, 0.83, {vidrio: 0x3f4442, marco: 0x6b4c32, grosor: 0.025, saliente: 0.03, ny: 4});
  }

  // garage door
  caja(6.98, 9.4, 0, 2.7, 0.82, 0.9, 'liso', 0x8c6b43);
  caja(7.08, 9.3, 0.04, 2.15, 0.78, 0.82, 'liso', GARAJE);
  caja(7.08, 9.3, 2.22, 2.62, 0.78, 0.82, 'liso', GARAJE);
  for (let i = 1; i < 5; i++) {
    const y = 0.04 + i * 0.422;
    caja(7.08, 9.3, y - 0.012, y + 0.012, 0.765, 0.78, 'liso', 0x8c6b43);
  }

  // ---------- terrace: rear rooms ----------
  caja(0, W, 11.5, 13.9, 7, ZB, 'concreto', BEIGE);
  caja(0, W, 13.9, 14.02, 6.9, ZB, 'concreto', LOSA);
  ventana('frente', 0.8, 4.2, 12.2, 13.6, 7, {vidrio: OSC, marco: MARCO, nx: 4});
  ventana('frente', 6.2, 9.2, 12.2, 13.6, 7, {vidrio: OSC, marco: MARCO, nx: 3});
  caja(4.7, 5.6, 11.5, 13.6, 6.94, 7, 'liso', MAD);

  // rusty steel frame above the parapet
  const postes = [0.12, 2.5, 5.0, 7.45, 9.78];
  for (const x of postes) {
    caja(x - 0.05, x + 0.05, 12.4, 13.9, 0.2, 0.3, 'metal', OXIDO);
    caja(x - 0.04, x + 0.04, 13.9, 14.0, 0.3, 6.9, 'metal', OXIDO);
  }
  caja(0.05, 9.85, 13.9, 14.02, 0.18, 0.3, 'metal', OXIDO);
  caja(0.05, 9.85, 13.15, 13.2, 0.22, 0.28, 'metal', OXIDO);
  for (const x of [0.12, 9.78]) {
    caja(x - 0.05, x + 0.05, 12.4, 13.9, 3.4, 3.5, 'metal', OXIDO);
    caja(x - 0.03, x + 0.03, 13.15, 13.2, 0.28, 7, 'metal', OXIDO);
  }
  // diagonal brace
  cuad([1.55, 12.4, 0.25], [1.65, 12.4, 0.25], [2.5, 13.9, 0.25], [2.4, 13.9, 0.25], 'metal', OXIDO);

  // corrugated translucent sheets, alternating strips
  const n = 22, x0 = 1.0, paso = (W - 0.1 - x0) / n;
  for (let i = 0; i < n; i++) {
    const a = x0 + i * paso, b = a + paso;
    const ya = i % 2 ? 0.05 : 0, yb = i % 2 ? 0 : 0.05;
    cuad([a, 14.0 + ya, 1.7], [b, 14.0 + yb, 1.7], [b, 14.2 + yb, 7.2], [a, 14.2 + ya, 7.2],
      'metal', i % 2 ? 0xc3ccd0 : 0xaab6bc);
  }
  caja(x0, W - 0.1, 14.0, 14.2, 7.1, 7.2, 'metal', OXIDO);

  // TV antenna and water tank
  caja(5.48, 5.52, 14.02, 15.65, 8.0, 8.04, 'metal', 0x55565a);
  caja(5.0, 6.0, 15.4, 15.43, 8.0, 8.04, 'metal', 0x55565a);
  for (let i = 0; i < 5; i++) {
    const x = 5.05 + i * 0.22;
    caja(x, x + 0.02, 15.39, 15.44, 7.75, 8.29, 'metal', 0x55565a);
  }
  caja(7.2, 8.5, 14.02, 15.1, 13.5, 14.8, 'liso', 0x4b4f52);

  // ---------- rear facade ----------
  for (let f = 0; f < 4; f++) {
    const y = f === 0 ? 0 : 2.7 + (f - 1) * 2.75;
    if (f > 0) caja(0, W, y, y + 0.2, ZB, ZB + 0.06, 'concreto', 0x9b8f7a);
    rejilla(0.7, 9.2, y + 1.0, y + 2.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: OSC, marco: MARCO, nx: 3});
    }, {margenX: 0.35, margenY: 0.05});
  }
  ventana('fondo', 1.5, 4.0, 12.3, 13.5, ZB, {vidrio: OSC, marco: MARCO, nx: 3});
  ventana('fondo', 5.9, 8.4, 12.3, 13.5, ZB, {vidrio: OSC, marco: MARCO, nx: 3});
}
