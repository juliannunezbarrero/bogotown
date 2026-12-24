export const medidas = { ancho: 13.2, fondo: 27.7, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe4e3dd, GRIS = 0x8f8c83, LOSA = 0xa39e92, OSC = 0x2b3033;
  const LAD = 0x9a5a44, PIEDRA = 0x827868, VID = 0x36454c, TEJA = 0x8b8a84;

  // paved forecourt joining all the volumes
  caja(0, 13.2, 0, 0.06, 0, 27.7, 'concreto', 0xa9a59b);
  for (let i = 1; i < 5; i++) caja(1.9, 7.4, 0.06, 0.07, i * 2.6, i * 2.6 + 0.05, 'concreto', 0x7f7b73);

  // ---- street edge: stone planter on the right ----
  caja(7.4, 13.2, 0, 0.85, 0.1, 0.45, 'ladrillo', PIEDRA);
  caja(7.4, 7.75, 0, 0.85, 0.45, 5, 'ladrillo', PIEDRA);
  caja(7.75, 13.2, 0, 0.85, 4.7, 5, 'ladrillo', PIEDRA);
  caja(12.9, 13.2, 0, 0.85, 0.45, 4.7, 'ladrillo', PIEDRA);
  caja(7.75, 12.9, 0, 0.72, 0.45, 4.7, 'liso', 0x4c5b35);
  caja(7.36, 13.2, 0.85, 0.92, 0.06, 0.49, 'concreto', 0x9b9487);
  for (let i = 0; i < 4; i++)
    caja(7.4, 13.2, 0.19 + i * 0.18, 0.21 + i * 0.18, 0.08, 0.1, 'concreto', 0x635b4f);
  baranda('frente', 7.45, 13.15, 0.92, 0.27, {alto: 0.95, color: 0x8b9693, vidrio: 0x9fb8b0});
  baranda('izq', 0.3, 4.9, 0.85, 7.57, {alto: 0.95, color: 0x8b9693, vidrio: 0x9fb8b0});

  // left stub of the low wall with its glass fence and dark banner
  caja(0, 1.9, 0, 0.45, 0.1, 0.4, 'ladrillo', PIEDRA);
  baranda('frente', 0.05, 1.85, 0.45, 0.25, {alto: 1.25, color: 0x8b9693, vidrio: 0x9fb8b0});
  caja(0.05, 1.75, 0.45, 1.5, 0.3, 0.36, 'liso', 0x343a3d);
  pano('frente', 0.15, 1.65, 0.95, 1.25, 0.29, 'liso', 0xb8332f);

  // ---- rear shed: white front, clerestory, corrugated gable roof ----
  caja(0, 8.3, 0, 4.8, 13, 27.7, 'liso', BLANCO);
  caja(0, 7.5, 0.06, 0.3, 12.94, 13, 'concreto', 0x77756f);
  // vertical metal cladding / gate
  pano('frente', 0, 7.5, 0.3, 2.75, 12.98, 'metal', 0xc6c9c7);
  for (let i = 0; i < 38; i++) {
    const x = 0.03 + i * 0.197;
    caja(x, x + 0.08, 0.3, 2.75, 12.92, 13, 'metal', 0xdadcd9);
  }
  caja(0, 7.5, 2.75, 2.9, 12.85, 13, 'metal', 0xb9bab5);
  caja(2.9, 2.98, 0.06, 2.75, 12.88, 13, 'metal', 0x74787a);
  caja(6.1, 6.18, 0.06, 2.75, 12.88, 13, 'metal', 0x74787a);
  // clerestory: two panes, sign, six panes
  pano('frente', 0.1, 7.45, 3.15, 4.2, 12.98, 'liso', 0x6d6f6c);
  rejilla(0.15, 1.65, 3.2, 4.15, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 12.97, {vidrio: VID, marco: BLANCO, grosor: 0.07});
  }, {margenX: 0.03, margenY: 0});
  aviso('frente', 1.75, 2.75, 3.05, 4.15, 12.9, 'SE VENDE', {fondo: 0xf0eeea, tinta: 0xc02a2a});
  caja(1.75, 2.75, 3.05, 4.15, 12.92, 13, 'liso', 0xf0eeea);
  rejilla(2.85, 7.4, 3.2, 4.15, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 12.97, {vidrio: VID, marco: BLANCO, grosor: 0.07});
  }, {margenX: 0.03, margenY: 0});
  // white eaves fascia
  caja(0, 8.3, 4.3, 4.82, 12.6, 13, 'liso', 0xecebe5);
  caja(0, 8.3, 4.76, 4.86, 12.52, 12.62, 'metal', 0xa7a8a3);

  // fibre-cement roof in alternating sheets
  const n = 16, w = 8.3 / n;
  for (let i = 0; i < n; i++) {
    const c = i % 2 ? TEJA : 0x7d7c77;
    inclinado(i * w, (i + 1) * w, 4.86, 12.52, 5.9, 20.1, 'concreto', c);
    inclinado(i * w, (i + 1) * w, 5.9, 20.1, 4.82, 27.7, 'concreto', c);
  }
  caja(0, 8.3, 5.82, 5.96, 19.95, 20.25, 'concreto', 0x96948d);
  for (const x of [0, 8.3]) {
    cuad([x, 4.7, 12.6], [x, 4.7, 20.1], [x, 5.9, 20.1], [x, 4.86, 12.6], 'liso', BLANCO);
    cuad([x, 4.7, 20.1], [x, 4.7, 27.7], [x, 4.82, 27.7], [x, 5.9, 20.1], 'liso', BLANCO);
  }

  // brick pier / chimney at the junction
  caja(7.5, 8.3, 0, 5.9, 12.5, 13.5, 'ladrillo', LAD);
  caja(7.44, 8.36, 5.9, 6.02, 12.44, 13.56, 'concreto', 0x9b958a);

  // ---- right concrete volume with deep flat slab ----
  caja(8.3, 10.3, 0, 4.2, 8, 27.7, 'concreto', GRIS);
  caja(10.3, 13.2, 0, 4.2, 9.4, 27.7, 'concreto', 0x7c7a73);
  caja(12.95, 13.2, 0, 4.2, 8, 9.4, 'concreto', GRIS);
  caja(8, 13.2, 4.2, 5, 7.5, 12.4, 'concreto', LOSA);
  caja(8.3, 13.2, 4.2, 5, 12.4, 27.7, 'concreto', LOSA);
  caja(7.95, 13.2, 5, 5.08, 7.45, 12.4, 'metal', 0x77766f);
  techo(8.35, 13.15, 12.4, 27.65, 5.02, 'concreto', 0x85837c);
  // glazing under the recess
  ventana('frente', 10.45, 11.45, 0.1, 2.6, 9.38, {vidrio: OSC, marco: 0x55595a, nx: 1, ny: 2});
  ventana('frente', 11.55, 12.85, 0.95, 2.6, 9.38, {vidrio: VID, marco: 0xc9c9c4, nx: 2});
  ventana('frente', 10.45, 12.85, 2.75, 3.95, 9.38, {vidrio: VID, marco: 0xc9c9c4, nx: 4});
  // blank wall: joints and high window
  caja(8.3, 10.3, 2.7, 2.74, 7.98, 8, 'concreto', 0x6f6c65);
  ventana('frente', 8.75, 9.85, 2.95, 3.85, 7.98, {vidrio: VID, marco: 0xc9c9c4, nx: 2});
  // side facing the forecourt
  rejilla(8.4, 12.2, 2.7, 3.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 8.28, {vidrio: VID, marco: 0xd8d8d2, nx: 2});
  }, {margenX: 0.12, margenY: 0.05});

  // ---- rear facade ----
  rejilla(0.5, 7.9, 2.9, 4.1, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 27.62, {vidrio: VID, marco: BLANCO, saliente: 0.05});
  }, {margenX: 0.15, margenY: 0});

  // ---- black water tanks on the roofs ----
  const tanque = (cx, cz, base, y0, y1, r) => {
    caja(cx - r, cx + r, base, y0, cz - r, cz + r, 'concreto', 0x8d8980);
    const m = 10;
    for (let i = 0; i < m; i++) {
      const a = i * 2 * Math.PI / m, b = (i + 1) * 2 * Math.PI / m;
      const ax = Math.cos(a), az = Math.sin(a), bx = Math.cos(b), bz = Math.sin(b);
      const s = r * 0.8;
      cuad([cx + ax * s, y0, cz + az * s], [cx + bx * s, y0, cz + bz * s],
           [cx + bx * r, y1, cz + bz * r], [cx + ax * r, y1, cz + az * r], 'liso', 0x202224);
      cuad([cx + ax * r, y1, cz + az * r], [cx + bx * r, y1, cz + bz * r],
           [cx + bx * 0.15, y1 + 0.15, cz + bz * 0.15], [cx + ax * 0.15, y1 + 0.15, cz + az * 0.15], 'liso', 0x2a2c2e);
    }
    caja(cx - 0.17, cx + 0.17, y1 + 0.05, y1 + 0.2, cz - 0.17, cz + 0.17, 'liso', 0x202224);
  };
  tanque(6.4, 16.2, 5.1, 5.85, 6.8, 0.6);
  tanque(10.9, 13.5, 5, 5.9, 6.9, 0.65);
}
