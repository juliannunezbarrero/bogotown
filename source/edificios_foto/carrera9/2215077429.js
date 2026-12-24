export const medidas = { ancho: 13.5, fondo: 21.4, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x18191b, LAMINA = 0x92979a, LADR = 0xb39a78, CONC = 0x8f8b82;
  const XR = 13.4, ZF = 0.6, ZB = 21.3, HE = 6.2, HR = 7.1, ZM = 11;

  // ---------- Main warehouse volume ----------
  caja(0.05, XR, 0, HE, ZF, ZB, 'ladrillo', LADR);
  // Low gable: side triangles and metal roof
  for (const x of [0.05, XR]) {
    cuad([x, HE, ZF], [x, HE, ZB], [x, HR, ZM], [x, HR, ZM], 'metal', 0x7f8487);
  }
  inclinado(0, 13.45, HE, ZF, HR, ZM, 'metal', 0x9a9fa1);
  inclinado(0, 13.45, HE, ZB, HR, ZM, 'metal', 0x929799);
  caja(0, 13.45, HR - 0.06, HR + 0.07, ZM - 0.2, ZM + 0.2, 'metal', 0x858a8c);
  // Roof seams and translucent sheets
  for (let i = 0; i <= 18; i++) {
    const x = 0.1 + i * 0.735;
    inclinado(x, x + 0.06, HE + 0.035, ZF, HR + 0.035, ZM, 'metal', 0x73797c);
    inclinado(x, x + 0.06, HE + 0.035, ZB, HR + 0.035, ZM, 'metal', 0x73797c);
  }
  for (const x of [3.1, 8.25]) {
    inclinado(x, x + 0.6, HE + 0.12, ZF + 1, HR + 0.02, ZM - 0.2, 'liso', 0xc3c9c6);
    inclinado(x, x + 0.6, HE + 0.12, ZB - 1, HR + 0.02, ZM + 0.2, 'liso', 0xc3c9c6);
  }

  // ---------- Main facade: black recessed front ----------
  caja(0.05, 12.9, 0, 6.4, 0.48, 0.62, 'liso', NEGRO);

  // Dark glazed strip below the cladding
  const vanos = [[4.3, 6.35], [6.5, 8.55], [8.7, 10.75], [10.9, 12.75]];
  for (const [a, b] of vanos) {
    ventana('frente', a, b, 3.4, 4.45, 0.48,
      {vidrio: 0x1b2024, marco: 0x242628, grosor: 0.05, saliente: 0.04, nx: 2, ny: 1});
  }
  // Broken strips of light just under the cladding
  for (let i = 0; i < 9; i++) {
    const x = 6.7 + i * 0.6;
    caja(x, x + 0.25 + (i % 3) * 0.09, 4.52, 4.58, 0.45, 0.49, 'liso', 0xb9b49c);
  }

  // Upper corrugated cladding, sheets of slightly different greys
  const hojas = [
    [0.0, 2.2, 4.66, 6.40, 0x9ba09f],
    [2.2, 4.6, 4.68, 6.44, 0x878c8d],
    [4.6, 7.0, 4.64, 6.42, 0x8d9293],
    [7.0, 8.7, 4.67, 6.45, 0x858b8d],
    [8.7, 9.8, 4.63, 6.47, 0xa9afb2],
    [9.8, 11.0, 4.65, 6.46, 0x8f9596]
  ];
  for (const [a, b, y0, y1, c] of hojas) {
    caja(a, b, y0, y1, 0.32, 0.5, 'metal', c);
    const n = Math.round((b - a) / 0.2);
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) {
      const x = a + (i + 0.3) * w;
      caja(x, x + w * 0.4, y0, y1, 0.27, 0.33, 'metal', c);
    }
  }
  // Lower, paler sheet at the left
  caja(0, 4.1, 3.2, 4.66, 0.4, 0.5, 'metal', 0xa3a49f);
  for (let i = 0; i < 20; i++) {
    const x = 0.05 + i * 0.2;
    caja(x, x + 0.08, 3.2, 4.66, 0.36, 0.41, 'metal', 0xa3a49f);
  }

  // Black bay at the right: frame lines and security camera
  caja(11.0, 12.9, 6.32, 6.42, 0.42, 0.5, 'metal', 0x2b2d2f);
  caja(11.0, 12.9, 4.6, 4.68, 0.42, 0.5, 'metal', 0x2b2d2f);
  caja(11.92, 11.97, 4.68, 6.32, 0.44, 0.5, 'metal', 0x2b2d2f);
  caja(12.45, 12.52, 5.2, 5.75, 0.42, 0.5, 'metal', 0x55585a);
  caja(12.46, 12.51, 5.38, 5.43, 0.2, 0.45, 'metal', 0xc8cac8);
  caja(12.3, 12.55, 5.42, 5.54, 0.12, 0.28, 'liso', 0xe4e5e2);

  // Concrete corner column
  caja(12.9, 13.45, 0, 6.45, 0.05, 0.72, 'concreto', CONC);

  // ---------- Improvised sheet-metal fence ----------
  function chapa(a, b, y0, y1, c, z) {
    caja(a, b, y0, y1, z, z + 0.07, 'metal', c);
    const n = Math.max(2, Math.round((y1 - y0) / 0.17));
    const h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      const y = y0 + (i + 0.3) * h;
      const d = (i % 3) * 0.012;
      caja(a, b, y, y + h * 0.42, z - 0.04 - d, z + 0.01, 'metal', c);
    }
  }
  // Lower row
  chapa(0.0, 3.3, 0, 2.2, 0x8f908a, 0.14);
  chapa(3.25, 6.5, 0, 2.3, 0x7d8285, 0.11);
  chapa(6.45, 9.7, 0, 2.26, 0x777c80, 0.14);
  chapa(9.65, 12.35, 0, 2.34, 0x888d90, 0.11);
  // Upper row
  chapa(0.0, 3.2, 2.16, 3.02, 0x858b8e, 0.16);
  chapa(3.4, 6.5, 2.26, 3.28, 0x6f7375, 0.15);
  chapa(6.5, 9.5, 2.22, 3.2, 0x74787a, 0.16);
  chapa(9.7, 12.2, 2.3, 3.16, 0x9da3a6, 0.15);
  // Crumpled loose piece lapping over the column
  chapa(12.15, 13.2, 2.42, 3.26, 0x8d9396, 0.05);
  // Rusty edge on the top sheets
  caja(3.4, 6.5, 3.26, 3.31, 0.1, 0.24, 'metal', 0x6b5a48);
  caja(6.5, 9.5, 3.18, 3.23, 0.1, 0.24, 'metal', 0x6e6252);

  // Timber posts, tied back to the building
  for (const x of [0.1, 3.22, 6.4, 9.52, 12.2]) {
    caja(x, x + 0.17, 0, 3.3, 0.16, 0.34, 'liso', 0x68625a);
    caja(x + 0.03, x + 0.14, 2.9, 3.02, 0.3, 0.5, 'liso', 0x68625a);
  }
  caja(3.2, 3.42, 2.2, 3.2, 0.05, 0.2, 'liso', 0x6d6861);
  caja(9.48, 9.72, 2.24, 3.3, 0.05, 0.2, 'liso', 0x6d6861);

  // Pale rail and braces above the fence
  caja(5.2, 12.9, 3.42, 3.52, 0.3, 0.42, 'metal', 0xa2a6a6);
  for (const x of [5.3, 7.9, 10.3, 12.4]) {
    caja(x, x + 0.09, 3.0, 3.44, 0.32, 0.5, 'metal', 0x8d9191);
  }
  cuad([9.75, 3.1, 0.34], [9.87, 3.1, 0.34], [10.38, 3.46, 0.34], [10.26, 3.46, 0.34], 'metal', 0x969a9a);
  cuad([11.7, 3.1, 0.34], [11.85, 3.1, 0.34], [12.48, 3.46, 0.34], [12.33, 3.46, 0.34], 'liso', 0x7a4a3a);
  // Rusty upright and green cloth in the dark opening
  caja(6.39, 6.46, 3.2, 4.66, 0.38, 0.5, 'metal', 0x6a4638);
  caja(4.35, 4.75, 3.65, 4.6, 0.4, 0.45, 'liso', 0x2f7560);

  // Narrow metal door beside the column
  caja(12.35, 12.92, 0, 2.42, 0.18, 0.5, 'metal', 0x55595c);
  caja(12.41, 12.86, 0.1, 2.32, 0.15, 0.19, 'metal', 0x63686b);
  caja(12.47, 12.52, 1.05, 1.2, 0.11, 0.16, 'metal', 0x2c2e30);

  // ---------- Right side: exposed block wall on the alley ----------
  for (const z of [5.6, 10.8, 16.0, 20.85]) {
    caja(13.3, 13.46, 0, HE, z, z + 0.4, 'concreto', CONC);
  }
  caja(13.3, 13.45, 2.75, 3.05, 0.7, ZB, 'concreto', 0x9a9180);
  caja(13.3, 13.45, 5.95, HE, 0.7, ZB, 'concreto', CONC);
  caja(13.3, 13.44, 0, 0.25, 0.7, ZB, 'concreto', 0x77746c);
  aviso('der', 1.3, 3.5, 2.77, 3.03, 13.465, '184C 32', {fondo: 0x9a9180, tinta: 0x3a3833});
  // Small putlog openings left in the masonry
  for (let i = 0; i < 9; i++) {
    const z = 1.7 + i * 2.15;
    pano('der', z, z + 0.3, 0.95, 1.2, 13.415, 'liso', 0x2a221c);
    pano('der', z + 0.75, z + 1.03, 2.05, 2.3, 13.415, 'liso', 0x2a221c);
  }
  // Dark graffiti smudges
  for (let i = 0; i < 6; i++) {
    const z = 2.3 + i * 0.5;
    pano('der', z, z + 0.22, 1.45 + (i % 2) * 0.14, 1.53 + (i % 2) * 0.14, 13.418, 'liso', 0x5b4c40);
  }

  // ---------- Left side: blank party wall ----------
  for (const z of [0.62, 5.6, 10.8, 16.0, 20.85]) {
    caja(0, 0.12, 0, HE, z, z + 0.4, 'concreto', CONC);
  }
  caja(0.01, 0.12, 2.75, 3.0, ZF, ZB, 'concreto', 0x918b7f);
  caja(0.01, 0.12, 5.95, HE, ZF, ZB, 'concreto', CONC);

  // ---------- Back: inferred plain masonry with high windows ----------
  for (const x of [0.05, 4.4, 8.75, 13.0]) {
    caja(x, x + 0.4, 0, HE, ZB - 0.05, ZB + 0.06, 'concreto', CONC);
  }
  caja(0.05, XR, 2.95, 3.2, ZB - 0.05, ZB + 0.05, 'concreto', 0x918b7f);
  caja(0.05, XR, 5.95, HE, ZB - 0.05, ZB + 0.05, 'concreto', CONC);
  rejilla(0.45, 13.0, 4.2, 5.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB,
      {vidrio: 0x39444a, marco: 0x5a5e60, nx: 4, ny: 1});
  }, {margenX: 0.7, margenY: 0.1});
  caja(5.6, 7.9, 0, 2.6, ZB - 0.05, ZB + 0.05, 'metal', 0x5d6265);
}
