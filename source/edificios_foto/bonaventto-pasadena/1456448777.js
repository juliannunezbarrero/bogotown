export const medidas = { ancho: 12.2, fondo: 19.5, alto: 13.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSC = 0x3b3e47, CREMA = 0xd8ceb0, BLANCO = 0xe2e3e2, LAD = 0x8a5540;
  const GRIS = 0x8d9092, NEGRO = 0x222327, MARCO = 0xdfe2e3, LOSA = 0x77787a;
  const L = 0.2, R = 12.2;

  // ---------- main volumes ----------
  caja(L, R, 0, 2.7, 3, 7.5, 'ladrillo', LAD);
  caja(L, R, 2.65, 12.2, 1.8, 7.5, 'ladrillo', LAD);
  caja(L, 10, 0, 12.2, 7.5, 8.7, 'ladrillo', LAD);
  // narrow link between the two courtyards
  caja(4, 10, 0, 11.6, 8.7, 10.5, 'concreto', GRIS);
  caja(4, 9, 0, 11.6, 10.5, 12.6, 'concreto', GRIS);
  cuad([10, 0, 10.5], [9, 0, 12.6], [9, 11.6, 12.6], [10, 11.6, 10.5], 'concreto', GRIS);
  cuad([9, 11.6, 10.5], [10, 11.6, 10.5], [9.5, 11.6, 11.55], [9, 11.6, 12.6], 'concreto', LOSA);
  // rear volume
  caja(0.05, 12.1, 0, 11.7, 12.6, 17, 'ladrillo', LAD);
  caja(0.05, 12.1, 0, 11.7, 17, 19.4, 'concreto', GRIS);

  // ---------- front frame ----------
  caja(L, R, 2.65, 3.3, 0, 3, 'liso', OSC);
  cuad([L, 2.645, 0], [R, 2.645, 0], [R, 2.645, 3], [L, 2.645, 3], 'liso', 0x55565a);
  for (const [b0, b1] of [[5.5, 6.1], [8.3, 8.9]]) {
    caja(L, 7.6, b0, b1, 0, 1.8, 'liso', OSC);
    caja(7.6, 11.7, b0, b1, 0.12, 1.8, 'liso', CREMA);
    cuad([L, b0 - 0.005, 0], [7.6, b0 - 0.005, 0], [7.6, b0 - 0.005, 0.5], [L, b0 - 0.005, 0.5], 'liso', OSC);
    cuad([7.6, b0 - 0.005, 0.12], [11.7, b0 - 0.005, 0.12], [11.7, b0 - 0.005, 1.8], [7.6, b0 - 0.005, 1.8], 'liso', CREMA);
  }
  caja(L, R, 11, 12.5, 0, 1.8, 'liso', OSC);
  cuad([L, 10.995, 0], [7.6, 10.995, 0], [7.6, 10.995, 0.5], [L, 10.995, 0.5], 'liso', OSC);
  cuad([7.6, 10.995, 0], [11.7, 10.995, 0], [11.7, 10.995, 1.8], [7.6, 10.995, 1.8], 'liso', CREMA);
  // left edge: dark on floors 2 and 4, recessed cream on floor 3
  caja(L, 0.8, 3.3, 5.5, 0, 1.8, 'liso', OSC);
  caja(L, 0.8, 6.1, 8.3, 0.25, 1.8, 'liso', CREMA);
  caja(L, 0.8, 8.9, 11, 0, 1.8, 'liso', OSC);
  // right edge
  caja(11.7, R, 3.3, 11, 0, 1.8, 'liso', OSC);

  // ---------- upper storeys ----------
  const pisos = [
    [3.3, 5.5, 0xa9b3b3, 0x94a2a0],
    [6.1, 8.3, 0x647b94, 0x52667a],
    [8.9, 11, 0xaab6c0, 0x9aa7b0]
  ];
  for (const [y0, y1, v1, v2] of pisos) {
    caja(0.8, 7.6, y0, y1, 0.5, 1.8, 'liso', BLANCO);
    ventana('frente', 0.82, 3.45, y0 + 0.04, y1 - 0.03, 0.5, {vidrio: v1, marco: MARCO, grosor: 0.06, nx: 3, ny: 1});
    ventana('frente', 3.75, 7.3, y0 + 0.04, y1 - 0.03, 0.5, {vidrio: v1, marco: MARCO, grosor: 0.06, nx: 4, ny: 1});
    ventana('frente', 7.62, 11.68, y0 + 0.04, y1 - 0.03, 1.8, {vidrio: v2, marco: MARCO, grosor: 0.06, nx: 4, ny: 1});
    // railing with horizontal bars
    for (let i = 0; i < 6; i++) {
      const y = y0 + 0.14 + i * 0.155;
      const h = i === 5 ? 0.05 : 0.025;
      caja(0.8, 11.7, y, y + h, 0.15, 0.18, 'metal', NEGRO);
    }
    for (let i = 0; i <= 11; i++) {
      const x = 0.8 + i * (10.86 / 11);
      caja(x, x + 0.04, y0, y0 + 0.96, 0.14, 0.19, 'metal', NEGRO);
    }
  }
  // yellow boards hung on the first railing
  caja(4.5, 5.0, 3.42, 3.72, 0.11, 0.15, 'liso', 0xe5b022);
  caja(11.2, 11.7, 3.42, 3.72, 0.11, 0.15, 'liso', 0xe5b022);

  // stars on the lower band
  for (const cx of [3.0, 3.7, 4.4, 8.0, 8.7, 9.45]) {
    const cy = 2.98, z = -0.012, r = 0.11, q = 0.045;
    for (let k = 0; k < 5; k++) {
      const a = Math.PI / 2 + k * Math.PI * 2 / 5, d = Math.PI / 5;
      cuad([cx, cy, z],
        [cx + q * Math.cos(a - d), cy + q * Math.sin(a - d), z],
        [cx + r * Math.cos(a), cy + r * Math.sin(a), z],
        [cx + q * Math.cos(a + d), cy + q * Math.sin(a + d), z], 'liso', 0xc9ccd0);
    }
  }
  aviso('frente', 1.0, 2.0, 2.67, 2.82, -0.015, 'ALTURA MAX', {fondo: 0xd9d9d6, tinta: 0x222222});

  // ---------- recessed ground floor ----------
  caja(L, 0.4, 0, 2.65, 0, 3, 'liso', 0xcfcfca);
  caja(12, R, 0, 2.65, 0, 3, 'liso', 0xcfcfca);
  pano('frente', 0.4, 12, 0, 2.65, 2.98, 'liso', 0x47484c);
  caja(0.6, 3.4, 0, 2.35, 2.9, 3, 'metal', 0x707376);
  for (let i = 1; i < 8; i++) caja(0.6, 3.4, i * 0.29, i * 0.29 + 0.025, 2.88, 2.9, 'metal', 0x4b4d50);
  ventana('frente', 4.3, 6.2, 0.05, 2.35, 2.98, {vidrio: 0x3f4a50, marco: 0x26272a, nx: 2, ny: 1});
  ventana('frente', 6.8, 8.0, 0.9, 2.35, 2.98, {vidrio: 0x3f4a50, marco: 0x26272a, nx: 2, ny: 1});
  caja(8.5, 10.3, 0, 2.35, 2.9, 3, 'metal', 0x707376);
  caja(3.7, 4.0, 0, 2.65, 1.5, 1.8, 'concreto', 0x7d7e80);
  caja(6.4, 6.7, 0, 2.65, 1.5, 1.8, 'concreto', 0x7d7e80);

  // ---------- street grille ----------
  caja(L, R, 2.5, 2.65, 0, 0.12, 'metal', NEGRO);
  caja(L, R, 0.03, 0.12, 0.02, 0.1, 'metal', NEGRO);
  for (const x of [0.2, 1.9, 8.05, 8.3, 10.35, 12.05]) caja(x, x + 0.15, 0, 2.6, 0, 0.13, 'metal', NEGRO);
  for (const x of [3.45, 5.0, 6.55, 11.25]) caja(x, x + 0.05, 0, 2.6, 0.03, 0.11, 'metal', NEGRO);
  for (let i = 0; i < 17; i++) {
    const y = 0.2 + i * 0.137;
    caja(L, R, y, y + 0.06, 0.04, 0.08, 'metal', NEGRO);
  }
  // pedestrian gate, backed by a grey sheet
  caja(8.45, 10.35, 0.1, 2.5, 0.09, 0.12, 'metal', 0x65686b);
  caja(8.72, 8.76, 0.85, 1.75, -0.03, 0.05, 'metal', 0xc5c8ca);
  // intercom
  caja(8.08, 8.17, 1.3, 1.6, -0.03, 0.02, 'metal', 0x9a9da0);

  // ---------- roof ----------
  techo(L + 0.2, R - 0.2, 1.8, 7.5, 12.21, 'concreto', LOSA);
  caja(L, L + 0.2, 12.2, 12.5, 1.8, 8.7, 'liso', OSC);
  caja(R - 0.2, R, 12.2, 12.5, 1.8, 7.5, 'liso', OSC);
  caja(L + 0.2, 10, 12.2, 12.5, 8.5, 8.7, 'liso', OSC);
  caja(10, R - 0.2, 12.2, 12.5, 7.3, 7.5, 'liso', OSC);
  techo(L + 0.2, 10, 7.5, 8.5, 12.21, 'concreto', LOSA);
  techo(4, 9, 8.7, 12.6, 11.61, 'concreto', LOSA);
  techo(0.05, 12.1, 12.6, 19.4, 11.71, 'concreto', LOSA);
  caja(0.05, 0.25, 11.7, 12, 12.6, 19.4, 'concreto', GRIS);
  caja(11.9, 12.1, 11.7, 12, 12.6, 19.4, 'concreto', GRIS);
  caja(0.25, 11.9, 11.7, 12, 19.2, 19.4, 'concreto', GRIS);
  caja(0.25, 11.9, 11.7, 12, 12.6, 12.8, 'concreto', GRIS);
  // glazed skylight over the stairs, front right
  caja(10.2, 11.6, 12.2, 13.25, 1.1, 3.2, 'vidrio', 0x9fb0b8);
  inclinado(10.2, 11.6, 13.25, 1.1, 13.48, 3.2, 'vidrio', 0xb4c2c8);
  caja(10.2, 11.6, 13.2, 13.27, 1.06, 1.12, 'metal', 0xc3c7c9);
  for (const x of [10.2, 10.88, 11.55]) caja(x, x + 0.05, 12.4, 13.25, 1.06, 1.12, 'metal', 0xc3c7c9);
  caja(10.2, 11.6, 13.2, 13.47, 3.14, 3.2, 'metal', 0xc3c7c9);

  // ---------- rear and courtyard windows ----------
  const op = {vidrio: 0x71828c, marco: MARCO, nx: 2, ny: 1};
  for (let k = 0; k < 4; k++) {
    const y0 = k === 0 ? 0.9 : 3.9 + (k - 1) * 2.8;
    const y1 = y0 + 1.45;
    rejilla(0.5, 11.7, y0, y1, 4, 1, (a0, a1) => {
      ventana('fondo', a0, a1, y0, y1, 19.4, op);
    }, {margenX: 0.45, margenY: 0});
    ventana('fondo', 10.5, 11.8, y0, y1, 7.5, op);
    ventana('fondo', 0.9, 3.3, y0, y1, 8.7, op);
    ventana('frente', 0.9, 3.3, y0, y1, 12.6, op);
    ventana('frente', 10.1, 11.7, y0, y1, 12.6, op);
    ventana('izq', 9.5, 11.7, y0, y1, 4, op);
    ventana('der', 8.9, 10.2, y0, y1, 10, op);
    if (k > 0) ventana('der', 17.5, 18.9, y0, y1, 12.1, op);
  }
}
