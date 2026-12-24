export const medidas = { ancho: 7.9, fondo: 14.7, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 7.82, B = 14.6;
  const LAD = 0x9a5f48, BEIGE = 0xaaa294, CREMA = 0xcbb995, GRIS = 0x9b9c9b;
  const OSC = 0x2b2c2e, BLANCO = 0xdcdcd6, AZUL = 0x3f62a8, CONC = 0x99948a;

  // ---------- Massing ----------
  caja(0, W, 0, 3.6, 1.2, B, 'ladrillo', LAD);        // ground floor body
  caja(0, W, 3.3, 6.6, 0, B, 'ladrillo', LAD);        // second floor
  caja(0.08, W, 6.6, 9.1, 0.15, 7.4, 'ladrillo', LAD); // glazed third floor
  caja(0, W, 6.6, 10.7, 7.4, B, 'ladrillo', LAD);     // taller rear volume

  // ---------- Ground floor front ----------
  caja(0, 0.4, 0, 3.3, 0, 1.2, 'liso', GRIS);
  caja(3.2, W, 0, 3.3, 0, 1.2, 'liso', GRIS);
  caja(0.4, 3.2, 2.95, 3.3, 0.05, 1.2, 'liso', OSC);
  // recessed shop opening
  pano('frente', 0.4, 3.2, 0, 2.95, 1.18, 'liso', OSC);
  ventana('frente', 0.5, 2.2, 0.1, 2.8, 1.15, {vidrio: 0x38424a, marco: 0x8b8d8e, nx: 2, ny: 2});
  ventana('frente', 2.25, 3.12, 0.02, 2.8, 1.15, {vidrio: 0x2c353b, marco: 0x8b8d8e});
  // warm lights under the shop ceiling
  for (let i = 0; i < 4; i++) {
    caja(0.65 + i * 0.65, 1.05 + i * 0.65, 2.88, 2.96, 0.5, 0.6, 'liso', 0xfff2cf);
  }
  // roller shutter housing
  caja(0.4, 3.2, 2.8, 3.05, -0.06, 0.12, 'metal', 0x77797b);

  // light panelled shopfront beside the opening
  pano('frente', 3.3, 4.85, 0.1, 2.95, -0.02, 'metal', 0xb9bec2);
  for (let i = 0; i < 12; i++) {
    caja(3.3, 4.85, 0.2 + i * 0.22, 0.225 + i * 0.22, -0.045, 0, 'metal', 0x969ca1);
  }
  caja(3.22, 3.3, 0, 3.0, -0.07, 0, 'metal', 0x74787b);
  caja(4.85, 4.93, 0, 3.0, -0.07, 0, 'metal', 0x74787b);

  // cream right-hand bay with metal door and service window
  pano('frente', 5.05, W, 0, 3.6, -0.015, 'liso', CREMA);
  pano('frente', 5.05, W, 0, 0.55, -0.025, 'liso', 0x8b8174);
  caja(5.35, 6.3, 0, 2.4, -0.06, 0, 'metal', 0x51433a);
  for (let i = 0; i < 4; i++) {
    caja(5.45 + i * 0.21, 5.57 + i * 0.21, 0.2, 1.8, -0.085, -0.03, 'metal', 0x6a594c);
  }
  ventana('frente', 5.42, 6.23, 1.9, 2.32, -0.07, {vidrio: 0x3b444a, marco: 0x51433a, nx: 3, grosor: 0.04});
  ventana('frente', 6.6, 7.55, 1.0, 2.4, -0.02, {vidrio: 0x3b444a, marco: 0x5a4a3e, nx: 2});
  for (let i = 0; i < 6; i++) {
    caja(6.68 + i * 0.15, 6.7 + i * 0.15, 1.0, 2.4, -0.11, -0.07, 'metal', 0x50443b);
  }
  caja(6.55, 7.6, 0.92, 1.0, -0.12, 0, 'concreto', CONC);

  // ---------- Signs ----------
  caja(0, 4.2, 3.55, 4.4, -0.35, 0, 'liso', 0xb59a9d);
  aviso('frente', 0.05, 4.15, 3.6, 4.35, -0.365, 'EXPO FRUVER', {fondo: 0xb99da1, tinta: 0xe9dedc});
  caja(0, 4.2, 3.47, 3.55, -0.4, 0, 'metal', 0x77716f);
  caja(4.25, 5.5, 3.3, 4.05, -0.22, 0, 'liso', 0xa92b2b);
  aviso('frente', 4.28, 5.47, 3.34, 4.01, -0.235, 'ROGO', {fondo: 0xb52d2e, tinta: 0xf3e7df});
  // small blue blade sign
  caja(6.38, 6.46, 3.05, 4.0, -0.6, 0, 'liso', 0x2c5595);

  // ---------- Second floor front ----------
  pano('frente', 0, 5.05, 3.6, 6.45, -0.012, 'liso', BEIGE);
  pano('frente', 5.05, W, 3.6, 6.45, -0.012, 'liso', CREMA);
  ventana('frente', 0.5, 2.6, 4.65, 6.1, -0.02, {vidrio: 0x55646e, marco: BLANCO, nx: 3, ny: 2});
  ventana('frente', 2.85, 3.65, 4.65, 6.1, -0.02, {vidrio: 0x343d44, marco: BLANCO, ny: 2});
  ventana('frente', 4.65, 7.25, 4.65, 6.1, -0.02, {vidrio: 0x55646e, marco: BLANCO, nx: 4, ny: 2});
  caja(0.42, 3.73, 4.56, 4.65, -0.13, 0, 'concreto', CONC);
  caja(4.57, 7.33, 4.56, 4.65, -0.13, 0, 'concreto', CONC);

  // slab edge between second and third floors
  caja(0, W, 6.45, 6.68, -0.18, 0.2, 'concreto', CONC);

  // ---------- Third floor: continuous blue glazing ----------
  rejilla(0.15, 7.75, 7.2, 8.95, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.14, {vidrio: AZUL, marco: 0xc6ced6, nx: 2, ny: 2, grosor: 0.05});
  }, {margenX: 0.03, margenY: 0.03});
  rejilla(0.35, 4.4, 7.2, 8.95, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, W + 0.005, {vidrio: AZUL, marco: 0xc6ced6, nx: 2, ny: 2, grosor: 0.05});
  }, {margenX: 0.03, margenY: 0.03});

  // light metal roof over the glazed floor, sloping up to the rear volume
  caja(0, W, 9.05, 9.18, -0.12, 7.4, 'metal', 0x9ca0a1);
  inclinado(0, W, 9.18, -0.12, 9.6, 7.42, 'metal', 0x8e9394);
  for (let i = 0; i <= 10; i++) {
    const x = 0.05 + i * 0.77;
    inclinado(x, x + 0.05, 9.2, -0.12, 9.62, 7.42, 'metal', 0x737879);
  }

  // ---------- Rear volume ----------
  ventana('frente', 4.9, 6.9, 9.75, 10.4, 7.38, {vidrio: 0x55646e, marco: BLANCO, nx: 3});
  techo(0.1, W - 0.1, 7.5, B - 0.1, 10.71, 'concreto', 0x85827b);
  caja(0, W, 10.7, 10.9, 7.4, 7.58, 'concreto', CONC);
  caja(0, W, 10.7, 10.9, B - 0.18, B, 'concreto', CONC);
  caja(0, 0.18, 10.7, 10.9, 7.58, B - 0.18, 'concreto', CONC);
  caja(W - 0.18, W, 10.7, 10.9, 7.58, B - 0.18, 'concreto', CONC);

  // ---------- Party walls: exposed concrete frame with brick infill ----------
  for (const y of [3.4, 6.45]) {
    pano('der', 0, B, y, y + 0.22, W + 0.012, 'concreto', CONC);
    pano('izq', 0, B, y, y + 0.22, -0.0, 'concreto', CONC);
  }
  pano('der', 7.4, B, 9.2, 9.42, W + 0.012, 'concreto', CONC);
  for (const z of [0, 4.6, 7.4, 11, 14.3]) {
    const top = z >= 7.4 ? 10.7 : 6.6;
    pano('der', z, z + 0.3, 0, top, W + 0.016, 'concreto', CONC);
  }
  // small upper windows on the exposed right side
  ventana('der', 8.6, 9.7, 7.7, 8.8, W + 0.005, {vidrio: 0x55646e, marco: BLANCO, nx: 2});
  ventana('der', 12.0, 13.1, 7.7, 8.8, W + 0.005, {vidrio: 0x55646e, marco: BLANCO, nx: 2});

  // ---------- Back facade ----------
  for (const y of [3.4, 6.45, 9.3]) {
    pano('fondo', 0, W, y, y + 0.22, B + 0.012, 'concreto', CONC);
  }
  for (const y of [4.6, 7.6]) {
    ventana('fondo', 0.9, 2.7, y, y + 1.4, B + 0.005, {vidrio: 0x55646e, marco: BLANCO, nx: 2});
    ventana('fondo', 3.6, 4.3, y + 0.7, y + 1.4, B + 0.005, {vidrio: 0x55646e, marco: BLANCO});
    ventana('fondo', 5.1, 6.9, y, y + 1.4, B + 0.005, {vidrio: 0x55646e, marco: BLANCO, nx: 2});
  }
  pano('fondo', 3.4, 4.4, 0, 2.2, B + 0.015, 'metal', 0x5b5148);
  ventana('fondo', 5.1, 6.9, 1.1, 2.4, B + 0.005, {vidrio: 0x55646e, marco: BLANCO, nx: 2});
}
