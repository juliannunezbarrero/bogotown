export const medidas = { ancho: 6.0, fondo: 12.9, alto: 11.25 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const REV = 0xaaa491, REV2 = 0x98927f, LAD = 0xa36e53, LAD2 = 0x8f5d46;
  const CON = 0x9a9184, GRIS = 0x8b867b, VID = 0x2c3336, MARCO = 0x4a4a47, BLANCO = 0xd6d6d0;
  const X0 = 0.04, X1 = 5.9, ZF = 12.8;
  const losas = [2.75, 5.4, 8.05];

  // ---- Volumes: recessed ground floor, three upper floors in brick, plastered front
  caja(X0, X1, 0, 2.6, 0.5, ZF, 'concreto', GRIS);
  caja(X0, X1, 2.6, 10.75, 0.2, ZF, 'ladrillo', LAD);
  caja(X0, X1, 2.6, 11.2, 0, 0.2, 'concreto', REV);

  // ---- Parapets and roof
  caja(X1 - 0.15, X1, 10.75, 11.1, 0.2, ZF, 'ladrillo', LAD);
  caja(X0, X0 + 0.15, 10.75, 11.1, 0.2, ZF, 'ladrillo', LAD);
  caja(X0 + 0.15, X1 - 0.15, 10.75, 11.1, ZF - 0.15, ZF, 'ladrillo', LAD);
  techo(X0 + 0.15, X1 - 0.15, 0.2, ZF - 0.15, 10.78, 'concreto', 0x85827b);
  caja(X1 - 0.19, X1 + 0.05, 11.1, 11.17, 0.2, ZF + 0.04, 'concreto', 0x77736c);
  caja(X0 - 0.03, X0 + 0.19, 11.1, 11.17, 0.2, ZF + 0.04, 'concreto', 0x77736c);
  caja(X0 + 0.19, X1 - 0.19, 11.1, 11.17, ZF - 0.19, ZF + 0.04, 'concreto', 0x77736c);
  caja(X0 - 0.02, X1 + 0.05, 11.17, 11.25, -0.05, 0.24, 'concreto', REV2);

  // ---- Main facade: two columns of tall windows on three floors
  const cols = [[1.0, 2.3], [3.6, 4.9]];
  const pisos = [2.95, 5.6, 8.25];
  for (const y of pisos) {
    for (const c of cols) {
      ventana('frente', c[0], c[1], y, y + 2.0, 0, {vidrio: VID, marco: MARCO, grosor: 0.07, saliente: 0.05, nx: 2, ny: 1});
      pano('frente', c[0] + 0.08, c[0] + 0.32, y + 0.08, y + 1.92, -0.03, 'liso', 0x77766f);
      caja(c[0] - 0.08, c[1] + 0.08, y - 0.1, y, -0.09, 0, 'concreto', REV2);
    }
  }
  // faint floor joints and the lower edge of the overhang
  for (const y of [5.36, 8.01]) caja(X0, X1, y, y + 0.05, -0.015, 0, 'concreto', REV2);
  caja(X0, X1, 2.6, 2.72, -0.03, 0, 'concreto', REV2);

  // ---- Ground floor front: white door, barred window, second door
  const G = 0.5;
  caja(0.75, 1.75, 0, 2.2, G - 0.05, G, 'metal', BLANCO);
  ventana('frente', 0.87, 1.63, 1.05, 2.08, G - 0.05, {vidrio: 0x59636a, marco: BLANCO, grosor: 0.05, saliente: 0.03, nx: 2, ny: 2});
  pano('frente', 0.87, 1.63, 0.15, 0.92, G - 0.06, 'metal', 0xbcbcb6);
  ventana('frente', 2.15, 3.65, 0.9, 2.15, G, {vidrio: 0x3b4447, marco: BLANCO, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1});
  for (let i = 1; i < 10; i++) {
    const x = 2.15 + i * 0.15;
    caja(x - 0.012, x + 0.012, 0.9, 2.15, G - 0.08, G, 'metal', BLANCO);
  }
  caja(2.1, 3.7, 0.82, 0.9, G - 0.09, G, 'concreto', REV2);
  caja(4.15, 5.2, 0, 2.2, G - 0.05, G, 'metal', 0x77736a);
  ventana('frente', 4.25, 5.1, 0.85, 2.1, G - 0.05, {vidrio: 0x394245, marco: 0xaaa9a2, grosor: 0.05, saliente: 0.03, nx: 3, ny: 2});
  caja(0.65, 1.85, 0, 0.1, G - 0.35, G, 'concreto', GRIS);
  caja(4.05, 5.3, 0, 0.1, G - 0.35, G, 'concreto', GRIS);

  // ---- Right side: exposed concrete frame with brick infill
  for (const z of [3.2, 6.0, 9.5, 12.5]) {
    caja(X1, X1 + 0.03, 2.6, 10.75, z, z + 0.28, 'concreto', CON);
  }
  for (const y of losas) caja(X1, X1 + 0.045, y - 0.13, y + 0.12, 0.2, ZF, 'concreto', CON);
  caja(X1, X1 + 0.045, 10.62, 10.8, 0.2, ZF, 'concreto', CON);

  // Irregular side windows: [z0, z1, y0, y1, panes, pale frame]
  const lado = [
    [1.0, 2.8, 8.95, 10.25, 3, 0],
    [4.2, 5.75, 9.2, 9.95, 3, 1],
    [6.8, 7.9, 9.3, 10.1, 2, 0],
    [8.6, 9.25, 9.0, 10.05, 1, 0],
    [10.1, 11.25, 8.75, 10.1, 2, 0],
    [0.9, 2.65, 6.25, 7.55, 3, 0],
    [4.85, 5.85, 6.45, 7.25, 2, 1],
    [6.45, 7.05, 6.45, 7.4, 1, 1],
    [7.45, 8.05, 6.45, 7.4, 1, 0],
    [10.1, 11.15, 6.0, 7.45, 2, 0],
    [0.8, 2.3, 3.65, 4.9, 2, 0],
    [4.6, 5.7, 3.75, 4.7, 2, 0],
    [8.1, 8.9, 3.65, 4.75, 1, 0],
    [10.15, 11.25, 3.4, 4.8, 2, 0]
  ];
  for (const w of lado) {
    ventana('der', w[0], w[1], w[2], w[3], X1, {vidrio: w[5] ? 0x59676a : 0x25292a, marco: w[5] ? 0xbfc0b8 : 0x5a4a40, grosor: 0.06, saliente: 0.05, nx: w[4], ny: 1});
    caja(X1, X1 + 0.07, w[2] - 0.09, w[2], w[0] - 0.08, w[1] + 0.08, 'concreto', CON);
    caja(X1, X1 + 0.02, w[3], w[3] + 0.13, w[0] - 0.12, w[1] + 0.12, 'concreto', CON);
  }
  // Patches of differently toned brick
  pano('der', 3.55, 5.9, 5.6, 6.3, X1 + 0.008, 'ladrillo', LAD2);
  pano('der', 6.4, 9.4, 8.25, 8.9, X1 + 0.008, 'ladrillo', LAD2);
  pano('der', 0.3, 3.1, 2.95, 3.5, X1 + 0.008, 'ladrillo', LAD2);

  // ---- Back: same frame, two windows per floor
  for (const x of [X0, 2.83, X1 - 0.28]) caja(x, x + 0.28, 0, 10.75, ZF, ZF + 0.03, 'concreto', CON);
  for (const y of losas) caja(X0, X1, y - 0.13, y + 0.12, ZF, ZF + 0.045, 'concreto', CON);
  for (const y of pisos) {
    for (const x of [0.95, 3.7]) {
      ventana('fondo', x, x + 1.35, y + 0.75, y + 1.95, ZF, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});
      caja(x - 0.08, x + 1.43, y + 0.66, y + 0.75, ZF, ZF + 0.07, 'concreto', CON);
    }
  }
  caja(1.1, 2.0, 0, 2.1, ZF, ZF + 0.04, 'metal', 0x66635d);
  ventana('fondo', 3.7, 5.05, 1.0, 2.1, ZF, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1});

  // ---- Left side: blank party wall with visible slab edges
  for (const y of losas) caja(X0 - 0.03, X0, y - 0.13, y + 0.12, 0.2, ZF, 'concreto', CON);
}
