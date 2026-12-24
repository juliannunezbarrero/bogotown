export const medidas = { ancho: 16.1, fondo: 9.4, alto: 15.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1e21, JUNTA = 0x3b3d42, PIEDRA = 0x938e87, AZUL = 0x426a96;
  const OSC = 0x25292d, MARCO = 0x15171a, ACERO = 0x8b8e90, AMAR = 0xe6e52e;
  const W = 16.05, D = 9.4;
  const S = 3.15, S2 = 4.65, T = 11.6;      // soffits and top of the black volume
  const V0 = 7.95, V1 = 9.85;               // strip windows
  const fx0 = 0.55, fx1 = 14.3, sz0 = 1.5, sz1 = 8.7;

  // ---------- GROUND FLOOR ----------
  caja(4.2, 15.6, 0, S, 0.5, D, 'concreto', PIEDRA);
  caja(0, 4.2, 0, S2, 1.2, D, 'ladrillo', 0x6b4636);
  // main street piers
  const pil = [[4.2, 4.5], [6.6, 7.65], [10.7, 11.6], [14.7, 15.9]];
  for (const [a, b] of pil) caja(a, b, 0, S, 0.15, 0.5, 'concreto', PIEDRA);
  // plinths and lintels
  caja(4.5, 6.6, 0, 0.25, 0.2, 0.5, 'concreto', 0x858079);
  caja(11.6, 14.7, 0, 0.15, 0.2, 0.5, 'concreto', 0x858079);
  caja(7.65, 10.7, 0, 0.06, 0.2, 0.5, 'concreto', 0x858079);
  // shop windows and entrance
  ventana('frente', 4.5, 6.6, 0.25, S, 0.42, {vidrio: 0x4b4a45, marco: 0x55524d, grosor: 0.05});
  ventana('frente', 7.65, 10.7, 0.06, S, 0.45, {vidrio: 0x34302f, marco: 0x6c6d6d, grosor: 0.06, nx: 3});
  ventana('frente', 11.6, 14.7, 0.15, S, 0.42, {vidrio: 0x454a4c, marco: 0x55524d, grosor: 0.05, nx: 2});
  caja(8.52, 8.57, 0.6, 2.3, 0.32, 0.45, 'metal', 0xc4c6c6);
  caja(9.78, 9.83, 0.6, 2.3, 0.32, 0.45, 'metal', 0xc4c6c6);
  // poster in the left window
  caja(5.3, 6.35, 0.45, 2.85, 0.34, 0.42, 'liso', 0xb9c3c9);
  aviso('frente', 5.33, 6.32, 2.5, 2.8, 0.33, 'BIMBA Y LOLA', {fondo: 0xb9c3c9, tinta: 0x17181a});
  pano('frente', 5.5, 6.15, 1.0, 1.65, 0.33, 'liso', 0x1c1d20);
  pano('frente', 5.62, 6.03, 1.65, 2.3, 0.33, 'liso', 0xa87f69);
  pano('frente', 5.4, 6.25, 1.88, 2.1, 0.325, 'liso', 0x1c1d20);
  aviso('frente', 5.35, 6.3, 0.62, 0.9, 0.33, 'BIMBA Y LOLA', {fondo: 0xb9c3c9, tinta: 0xc9362c});
  aviso('frente', 5.95, 6.5, 1.3, 1.5, 0.31, 'REBAJAS', {fondo: AMAR, tinta: 0x17181a});
  aviso('frente', 12.5, 13.7, 0.85, 1.1, 0.35, 'BIMBA Y LOLA', {fondo: 0x3a3d3f, tinta: 0xd33a2f});

  // right side ground floor
  const pd = [[0.15, 1.2], [3.1, 4.7], [6.0, 6.7], [7.7, 8.5]];
  for (const [a, b] of pd) caja(15.6, 15.9, 0, S, a < 0.5 ? 0.5 : a, b, 'concreto', PIEDRA);
  const vd = [[1.2, 3.1], [4.7, 6.0], [6.7, 7.7]];
  for (const [a, b] of vd) {
    caja(15.6, 15.85, 0, 0.15, a, b, 'concreto', 0x858079);
    ventana('der', a, b, 0.15, S, 15.65, {vidrio: 0x414947, marco: 0x55524d, grosor: 0.05});
  }
  aviso('der', 1.5, 2.8, 0.85, 1.1, 15.73, 'BIMBA Y LOLA', {fondo: 0x353b3b, tinta: 0xd33a2f});
  // meter cabinet
  caja(15.9, 15.96, 0.85, 2.55, 7.78, 8.42, 'metal', 0xb8b3a6);
  rejilla(7.82, 8.38, 0.95, 2.45, 2, 3, (a0, a1, y0, y1) => {
    pano('der', a0, a1, y0, y1, 15.97, 'liso', 0x55534e);
  }, {margenX: 0.06, margenY: 0.12});
  // black service door
  caja(15.6, 15.88, 0, S, 8.5, D, 'metal', 0x17181b);
  pano('der', 8.6, 9.3, 0.05, 2.4, 15.89, 'metal', 0x24262a);
  caja(15.88, 15.94, 1.0, 1.2, 8.68, 8.73, 'metal', 0xa0a0a0);

  // restaurant bay, beneath the raised left corner
  ventana('frente', 0.3, 2.9, 0.9, 2.9, 1.2, {vidrio: 0x2b2c29, marco: 0x1b1a19, nx: 3});
  caja(0, 0.2, 0, S2, 0.35, 1.2, 'liso', NEGRO);
  inclinado(0, 4.1, 2.85, -1.42, 4.6, 0.7, 'liso', 0x232427);
  cuad([0, 2.84, -1.42], [4.1, 2.84, -1.42], [4.1, 4.58, 0.7], [0, 4.58, 0.7], 'liso', 0x1b1c1e);
  caja(0, 4.1, 2.8, 2.88, -1.46, -1.38, 'metal', 0xc9c9c5);
  pano('frente', 0, 4.1, 2.5, 2.82, -1.43, 'liso', 0x1b1c1e);
  caja(0, 4.2, 4.5, S2, 0.6, 1.2, 'liso', NEGRO);
  caja(0.08, 0.14, 0, 2.85, -1.42, -1.36, 'metal', 0xc9c9c5);
  caja(3.96, 4.02, 0, 2.85, -1.42, -1.36, 'metal', 0xc9c9c5);

  // ---------- BLACK PANELLED VOLUME ----------
  caja(0, 15.7, S2, T, 0.35, D, 'liso', NEGRO);
  caja(4.2, 15.7, S, S2, 0.35, D, 'liso', NEGRO);
  // front skin, around the strip window
  caja(4.2, W, S, S2, 0, 0.35, 'liso', NEGRO);
  caja(0, W, S2, V0, 0, 0.35, 'liso', NEGRO);
  caja(0, W, V1, T, 0, 0.35, 'liso', NEGRO);
  caja(0, fx0, V0, V1, 0, 0.35, 'liso', NEGRO);
  caja(fx1, W, V0, V1, 0, 0.35, 'liso', NEGRO);
  // right skin, around the strip window
  caja(15.7, W, S, V0, 0.35, D, 'liso', NEGRO);
  caja(15.7, W, V1, T, 0.35, D, 'liso', NEGRO);
  caja(15.7, W, V0, V1, 0.35, sz0, 'liso', NEGRO);
  caja(15.7, W, V0, V1, sz1, D, 'liso', NEGRO);
  // recessed glazing
  ventana('frente', fx0, fx1, V0, V1, 0.35, {vidrio: AZUL, marco: MARCO, grosor: 0.06, nx: 7});
  ventana('der', sz0, sz1, V0, V1, 15.7, {vidrio: AZUL, marco: MARCO, grosor: 0.06, nx: 3});

  // panel joints
  const g = 0.014, pf = -0.008, ps = W + 0.008;
  for (const y of [S2, 6.15, 7.65, 10.1]) {
    pano('frente', 0, W, y - g, y + g, pf, 'liso', JUNTA);
    pano('der', 0, D, y - g, y + g, ps, 'liso', JUNTA);
  }
  for (let i = 1; i < 6; i++) {
    const x = i * W / 6;
    pano('frente', x - g, x + g, x < 4.2 ? S2 : S, 7.65, pf, 'liso', JUNTA);
    pano('frente', x - g, x + g, 10.1, T, pf, 'liso', JUNTA);
  }
  for (let i = 1; i < 4; i++) {
    const z = i * D / 4;
    pano('der', z - g, z + g, S, 7.65, ps, 'liso', JUNTA);
    pano('der', z - g, z + g, 10.1, T, ps, 'liso', JUNTA);
  }

  // yellow signs
  caja(12.3, 15.15, 3.72, 6.45, -0.05, 0, 'liso', AMAR);
  aviso('frente', 12.32, 15.13, 5.4, 6.38, -0.06, 'BIMBA', {fondo: AMAR, tinta: 0x17181a});
  aviso('frente', 12.32, 15.13, 4.42, 5.4, -0.06, 'Y LOLA', {fondo: AMAR, tinta: 0x17181a});
  caja(W, 16.08, 3.72, 6.45, 1.0, 3.7, 'liso', AMAR);
  aviso('der', 1.02, 3.68, 5.4, 6.38, 16.09, 'BIMBA', {fondo: AMAR, tinta: 0x17181a});
  aviso('der', 1.02, 3.68, 4.42, 5.4, 16.09, 'Y LOLA', {fondo: AMAR, tinta: 0x17181a});

  // terrace and metal coping around the top floor
  techo(0, W, 0, D, T + 0.01, 'concreto', 0x55565a);

  // ---------- GLASS TOP FLOOR ----------
  const G1 = 14.2;
  caja(0.6, 14.8, T, G1, 0.55, 9.2, 'liso', OSC);
  caja(14.8, 15.45, T, G1, 1.15, 9.2, 'liso', OSC);
  ventana('frente', 0.6, 14.8, T + 0.02, G1, 0.55, {vidrio: 0x4a7199, marco: 0x4b555e, grosor: 0.05, nx: 7});
  ventana('der', 1.15, 9.2, T + 0.02, G1, 15.45, {vidrio: 0x3c5f85, marco: 0x4b555e, grosor: 0.05, nx: 5});
  ventana('izq', 0.6, 3.2, T + 0.02, G1, 0.6, {vidrio: 0x3c5f85, marco: 0x4b555e, grosor: 0.05, nx: 2});
  // pale steel at the open corner
  caja(14.8, 14.92, T, G1, 0.5, 0.62, 'metal', 0xc3c6c6);
  caja(15.2, 15.36, T, G1, 0.7, 0.86, 'metal', 0xc3c6c6);
  caja(15.4, 15.52, T, G1, 1.05, 1.17, 'metal', 0xc3c6c6);
  caja(0.52, 0.62, T, G1, 0.48, 0.6, 'metal', 0xaeb3b5);
  caja(15.38, 15.52, T, G1, 9.1, 9.24, 'metal', 0xc3c6c6);

  // roof slab and rooftop
  caja(0.5, 15.55, G1, 14.36, 0.45, 9.3, 'metal', 0x6e7274);
  techo(0.6, 15.45, 0.6, 9.2, 14.37, 'concreto', 0x7d7e7d);
  caja(3.0, 5.2, 14.36, 14.85, 6.2, 8.2, 'concreto', 0x77787a);
  caja(9.5, 10.9, 14.36, 14.8, 6.6, 7.8, 'metal', 0x9a9d9d);

  // louvred sunshade, main street: rises outward
  for (let k = 0; k <= 9; k++) {
    const t = k / 9, z = 0.55 - 1.45 * t, y = 14.23 + 0.7 * t;
    caja(0.3, 15.2, y, y + 0.045, z - 0.045, z + 0.045, 'metal', ACERO);
  }
  caja(0.3, 15.2, 14.93, 15.05, -0.98, -0.9, 'metal', 0xa3a6a7);
  for (let i = 0; i <= 10; i++) {
    const x = 0.32 + i * 1.486;
    cuad([x, 14.12, 0.6], [x, 14.84, -0.95], [x, 15.0, -0.95], [x, 14.3, 0.6], 'metal', 0x5b5f62);
  }
  // louvred sunshade, right side
  for (let k = 0; k <= 6; k++) {
    const t = k / 6, x = 15.25 + 0.73 * t, y = 14.23 + 0.42 * t;
    caja(x - 0.04, x + 0.04, y, y + 0.045, 0.75, 9.35, 'metal', ACERO);
  }
  caja(15.99, 16.07, 14.63, 14.75, 0.75, 9.35, 'metal', 0xa3a6a7);
  for (let i = 0; i <= 6; i++) {
    const z = 0.78 + i * 1.425;
    cuad([15.2, 14.12, z], [16.05, 14.58, z], [16.05, 14.72, z], [15.2, 14.3, z], 'metal', 0x5b5f62);
  }

  // ---------- BACK (inferred) ----------
  // slim openings kept inside the lot depth
  for (const [y0, y1] of [[5.2, 6.6], [8.2, 9.6]]) {
    for (let i = 0; i < 4; i++) {
      const x = 1.6 + i * 3.6;
      pano('fondo', x - 0.07, x + 1.97, y0 - 0.07, y1 + 0.07, D + 0.0, 'metal', 0x4b4e52);
      ventana('fondo', x, x + 1.9, y0, y1, D - 0.03, {vidrio: 0x3c5876, marco: 0x4b4e52, saliente: 0.03, nx: 2});
    }
  }
  ventana('fondo', 1.2, 14.8, 12.3, 13.9, 9.2, {vidrio: 0x3c5f85, marco: 0x4b555e, nx: 7});
}
