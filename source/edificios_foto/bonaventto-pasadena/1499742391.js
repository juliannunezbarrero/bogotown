export const medidas = { ancho: 12.1, fondo: 28.5, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e1da, BLANCO2 = 0xf0eee8, SOMBRA = 0xc3bfb6;
  const TEJA = 0xa65f42, TEJA2 = 0x874a34;
  const LAMINA = 0xa3a398, LAMINA2 = 0x7f8076, LOSA = 0xb9b6aa;
  const CAFE = 0x5a3a2b, CAFE2 = 0x402a20, VID = 0x55626a;

  // ---------- LEFT HOUSE: white, clay tile gable roof, set back ----------
  const L0 = 0.12, L1 = 5.55, LF = 7.0, LB = 17.5, RZ = 12.25, RY = 7.1;
  caja(L0, L1, 0, 5.55, LF, LB, 'concreto', BLANCO);
  // gable ends
  for (const x of [L0, L1]) {
    cuad([x, 5.55, LF], [x, RY - 0.03, RZ], [x, 5.55, LB], [x, 5.55, RZ], 'concreto', BLANCO);
  }
  // eaves
  caja(L0, L1, 5.36, 5.5, 6.76, LF, 'liso', BLANCO2);
  caja(L0, L1, 5.36, 5.5, LB, 17.74, 'liso', BLANCO2);
  // roof slopes
  inclinado(L0, L1, 5.5, 6.74, RY, RZ, 'liso', TEJA2);
  inclinado(L0, L1, RY, RZ, 5.5, 17.75, 'liso', TEJA2);
  const nT = 24, dT = (L1 - L0) / nT;
  for (let i = 0; i < nT; i++) {
    const a = L0 + i * dT + dT * 0.2, b = a + dT * 0.6;
    const c = i % 3 === 1 ? 0xb56f50 : TEJA;
    inclinado(a, b, 5.55, 6.74, RY + 0.05, RZ, 'liso', c);
    inclinado(a, b, RY + 0.05, RZ, 5.55, 17.75, 'liso', c);
    caja(a, b, 5.47, 5.56, 6.73, 6.86, 'liso', c);
  }
  caja(L0, L1, RY - 0.06, RY + 0.12, RZ - 0.12, RZ + 0.12, 'liso', TEJA);

  // upper windows: central pane plus narrow side lights with small panes
  const octo = (cx, cy, rx, ry, z, col) => {
    const k = 0.45;
    cuad([cx - rx, cy - ry * k, z], [cx + rx, cy - ry * k, z], [cx + rx, cy + ry * k, z], [cx - rx, cy + ry * k, z], 'liso', col);
    cuad([cx - rx, cy + ry * k, z], [cx + rx, cy + ry * k, z], [cx + rx * k, cy + ry, z], [cx - rx * k, cy + ry, z], 'liso', col);
    cuad([cx - rx * k, cy - ry, z], [cx + rx * k, cy - ry, z], [cx + rx, cy - ry * k, z], [cx - rx, cy - ry * k, z], 'liso', col);
  };
  for (const w0 of [0.85, 2.8]) {
    const w1 = w0 + 1.8;
    ventana('frente', w0, w0 + 0.33, 3.75, 5.05, LF, { vidrio: VID, marco: BLANCO2, grosor: 0.07, ny: 4 });
    ventana('frente', w0 + 0.33, w1 - 0.33, 3.75, 5.05, LF, { vidrio: VID, marco: BLANCO2, grosor: 0.08 });
    ventana('frente', w1 - 0.33, w1, 3.75, 5.05, LF, { vidrio: VID, marco: BLANCO2, grosor: 0.07, ny: 4 });
    caja(w0 - 0.05, w1 + 0.05, 5.05, 5.13, 6.88, LF, 'liso', BLANCO2);
    // moulded apron with ovals
    caja(w0 - 0.06, w1 + 0.06, 3.0, 3.66, 6.87, LF, 'liso', BLANCO);
    caja(w0 - 0.1, w1 + 0.1, 3.66, 3.75, 6.8, LF, 'liso', BLANCO2);
    caja(w0 - 0.1, w1 + 0.1, 2.93, 3.0, 6.82, LF, 'liso', BLANCO2);
    for (let i = 0; i < 5; i++) {
      const cx = w0 + 0.18 + i * 0.36;
      octo(cx, 3.33, 0.155, 0.26, 6.862, SOMBRA);
      octo(cx, 3.33, 0.115, 0.21, 6.854, BLANCO2);
    }
  }
  // ground floor
  caja(L0, 5.5, 2.62, 2.76, 6.84, LF, 'liso', BLANCO2);
  ventana('frente', 0.5, 2.55, 0.45, 2.45, LF, { vidrio: VID, marco: BLANCO2, nx: 3 });
  caja(0.42, 2.63, 0.35, 0.45, 6.86, LF, 'liso', BLANCO2);
  caja(2.72, 2.92, 0, 2.62, 6.84, LF, 'liso', BLANCO2);
  pano('frente', 3.02, 3.92, 0.05, 2.3, 6.985, 'liso', CAFE);
  ventana('frente', 3.17, 3.77, 1.2, 2.1, 6.98, { vidrio: VID, marco: CAFE2, grosor: 0.05 });
  caja(2.95, 4.0, 0, 0.08, 6.76, LF, 'concreto', LOSA);
  ventana('frente', 4.1, 5.25, 0.45, 2.45, LF, { vidrio: VID, marco: BLANCO2, nx: 2 });
  // back facade
  for (const a of [0.7, 3.2]) {
    ventana('fondo', a, a + 1.6, 3.7, 4.9, LB, { vidrio: VID, marco: BLANCO2, nx: 2 });
    ventana('fondo', a, a + 1.6, 0.6, 2.3, LB, { vidrio: VID, marco: BLANCO2, nx: 2 });
  }

  // ---------- RIGHT HOUSE: flat roof, ribbed grey fascia ----------
  const R0 = 5.55, R1 = 12.05, RF = 5.3, RB = 17.7;
  caja(R0, R1, 0, 2.75, 5.8, RB, 'concreto', BLANCO);
  caja(R0, R1, 2.75, 5.25, RF, RB, 'concreto', BLANCO);
  // side piers framing the upper floor and the garage
  caja(R0, R0 + 0.3, 0, 5.25, 4.9, 5.8, 'concreto', BLANCO);
  caja(R1 - 0.25, R1, 0, 5.25, 4.9, 5.8, 'concreto', BLANCO);
  // projecting blank white panel between the windows
  caja(7.0, 10.3, 2.75, 5.02, 4.88, RF, 'liso', BLANCO2);
  // upper windows, brown frames
  ventana('frente', 5.9, 6.95, 3.75, 5.12, RF, { vidrio: VID, marco: CAFE2, nx: 2 });
  ventana('frente', 10.35, 11.75, 3.75, 5.12, RF, { vidrio: VID, marco: CAFE2, nx: 2 });
  caja(5.85, 7.0, 3.65, 3.75, 5.12, RF, 'liso', BLANCO2);
  caja(10.3, 11.8, 3.65, 3.75, 5.12, RF, 'liso', BLANCO2);
  // roof slab, dark soffit and fascia
  caja(R0, R1, 5.25, 5.85, 4.5, RB, 'liso', LAMINA);
  caja(R0 + 0.03, R1 - 0.03, 5.18, 5.26, 4.56, RF + 0.05, 'liso', CAFE2);
  caja(R0, R1, 5.85, 5.95, 4.44, 4.75, 'concreto', LOSA);
  caja(R0, R0 + 0.2, 5.85, 5.95, 4.75, RB, 'concreto', LOSA);
  caja(R1 - 0.2, R1, 5.85, 5.95, 4.75, RB, 'concreto', LOSA);
  caja(R0, R1, 5.85, 5.95, RB - 0.2, RB, 'concreto', LOSA);
  techo(R0 + 0.2, R1 - 0.2, 4.75, RB - 0.2, 5.87, 'concreto', 0x8f8d86);
  for (let x = R0 + 0.05; x < R1 - 0.05; x += 0.2) {
    caja(x, x + 0.05, 5.27, 5.84, 4.45, 4.5, 'liso', LAMINA2);
  }
  // rooftop skylight and tank
  caja(8.0, 9.6, 5.85, 6.15, 10.5, 12.1, 'metal', 0x9a9d9c);
  techo(8.1, 9.5, 10.6, 12.0, 6.17, 'vidrio', 0x8fa3aa);
  caja(10.2, 11.5, 5.85, 6.75, 14.5, 15.8, 'concreto', LOSA);

  // recessed ground floor: brown slatted garage doors and entrance
  pano('frente', 6.95, 11.7, 0.08, 2.5, 5.78, 'liso', CAFE2);
  for (let x = 7.0; x < 11.65; x += 0.19) {
    caja(x, x + 0.11, 0.1, 2.45, 5.73, 5.8, 'liso', CAFE);
  }
  for (const x of [6.9, 9.3, 11.65]) caja(x, x + 0.1, 0.05, 2.55, 5.69, 5.8, 'liso', CAFE2);
  caja(6.9, 11.75, 2.45, 2.57, 5.69, 5.8, 'liso', CAFE2);
  ventana('frente', 5.95, 6.8, 0.1, 2.45, 5.8, { vidrio: VID, marco: CAFE, ny: 2 });

  // back of the main block
  ventana('fondo', 6.1, 8.2, 3.7, 4.9, RB, { vidrio: VID, marco: CAFE2, nx: 2 });
  ventana('fondo', 9.5, 11.4, 3.7, 4.9, RB, { vidrio: VID, marco: CAFE2, nx: 2 });
  ventana('fondo', 6.1, 8.2, 0.1, 2.3, RB, { vidrio: VID, marco: CAFE2, nx: 3 });

  // rear single-storey wing
  caja(8.86, R1, 0, 2.9, RB, 28.3, 'concreto', BLANCO);
  caja(8.82, R1, 2.9, 3.05, RB, 28.35, 'concreto', LOSA);
  for (const z of [19.2, 22.2, 25.2]) {
    ventana('izq', z, z + 1.7, 0.9, 2.3, 8.86, { vidrio: VID, marco: BLANCO2, nx: 2 });
  }
  ventana('fondo', 9.7, 11.2, 0.9, 2.3, 28.3, { vidrio: VID, marco: BLANCO2, nx: 2 });

  // ---------- FRONT COURT AND GATE PORTICO ----------
  const P0 = 5.88;
  caja(P0, R1, 0, 0.06, 0.18, 5.85, 'ladrillo', 0xa9605a);
  // white pillars
  caja(P0 + 0.02, P0 + 0.42, 0, 2.62, 0.3, 0.75, 'concreto', BLANCO2);
  caja(R1 - 0.3, R1, 0, 2.62, 0.3, 0.75, 'concreto', BLANCO2);
  // canopy with ribbed fascia
  caja(P0, R1, 2.62, 3.0, 0.2, 1.15, 'liso', LAMINA);
  caja(P0, R1, 3.0, 3.09, 0.14, 1.2, 'concreto', LOSA);
  for (let x = P0 + 0.04; x < R1 - 0.05; x += 0.2) {
    caja(x, x + 0.05, 2.64, 2.99, 0.15, 0.2, 'liso', LAMINA2);
  }
  for (let z = 0.28; z < 1.1; z += 0.2) {
    caja(P0 - 0.03, P0, 2.64, 2.99, z, z + 0.05, 'liso', LAMINA2);
  }
  // brown gate: frame, two leaves, rails and bars
  const G0 = P0 + 0.42, G1 = R1 - 0.3, GM = (G0 + G1) / 2;
  caja(G0, G1, 2.5, 2.63, 0.42, 0.56, 'metal', CAFE2);
  for (const x of [G0, GM - 0.08, G1 - 0.1]) {
    caja(x, x + (x === GM - 0.08 ? 0.16 : 0.1), 0.05, 2.5, 0.42, 0.56, 'metal', CAFE);
  }
  caja(G0, G1, 0.1, 0.2, 0.45, 0.53, 'metal', CAFE2);
  caja(G0, G1, 0.66, 0.76, 0.45, 0.53, 'metal', CAFE2);
  caja(G0, G1, 1.98, 2.09, 0.45, 0.53, 'metal', CAFE);
  for (let x = G0 + 0.2; x < G1 - 0.12; x += 0.15) {
    if (Math.abs(x + 0.02 - GM) < 0.12) continue;
    caja(x, x + 0.04, 0.12, 2.5, 0.47, 0.51, 'metal', CAFE);
  }
  // white side fence on a low wall, and party wall on the right
  caja(P0, P0 + 0.14, 0, 0.45, 0.75, 5.0, 'concreto', BLANCO);
  baranda('izq', 0.75, 4.95, 0.45, P0 + 0.07, { alto: 1.65, color: BLANCO2, cada: 0.15 });
  caja(R1 - 0.14, R1, 0, 2.3, 0.75, 4.95, 'concreto', BLANCO);
}
