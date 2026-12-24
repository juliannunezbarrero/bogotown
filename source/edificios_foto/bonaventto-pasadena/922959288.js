export const medidas = { ancho: 9.0, fondo: 23.5, alto: 6.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xeeece6, CREMA = 0xdcdcc4, VERDE = 0xc3ccb2, PIEDRA = 0xcdb184, PIEDRA2 = 0xb99a6c;
  const GRIS = 0x9b9992, METAL = 0x85868b, METAL2 = 0x6d6e74, ALU = 0xa3a5a6;
  const VID = 0x2c353b, OSC = 0x24282b, PARDO = 0x5a5044, LATERAL = 0xcfcbc0;

  // ---------- Main volume ----------
  caja(0, 9, 0, 2.8, 1.1, 13.6, 'concreto', LATERAL);
  caja(0, 9, 2.8, 5.55, 1.4, 13.6, 'concreto', LATERAL);
  // ground floor front layer, set back under the upper storey
  caja(0, 3.3, 0, 2.8, 0.5, 1.1, 'concreto', PIEDRA);
  caja(4.65, 9, 0, 2.8, 0.5, 1.1, 'concreto', PIEDRA);
  // upper storey: white body, balcony slab, right pier
  caja(0, 5.6, 2.8, 5.55, 0, 1.4, 'concreto', BLANCO);
  caja(5.6, 8.65, 2.8, 3.2, 0.03, 1.4, 'concreto', BLANCO);
  caja(8.65, 9, 2.8, 5.55, 0.03, 1.4, 'concreto', BLANCO);

  // ---------- Band of grey panels between storeys ----------
  caja(0, 9, 2.8, 3.2, -0.1, 0.03, 'liso', BLANCO);
  for (let i = 0; i < 8; i++) {
    const w = 9 / 8;
    pano('frente', i * w + 0.03, (i + 1) * w - 0.03, 2.83, 3.14, -0.11, 'concreto', GRIS);
  }

  // ---------- Roof slab and checkered fascia ----------
  caja(0, 9, 5.55, 6.1, -0.45, 13.6, 'liso', BLANCO);
  const n = 19, paso = 9 / n;
  for (let i = 0; i < n; i++) {
    caja(i * paso + 0.12, i * paso + 0.36, 5.76, 6.06, -0.47, -0.45, 'concreto', GRIS);
  }
  caja(0, 9, 6.1, 6.2, -0.53, -0.2, 'concreto', PARDO);

  // low pitched fibre-cement roof
  const TEJA = 0x8b867c;
  cuad([0, 6.17, -0.25], [9, 6.17, -0.25], [9, 6.6, 6.6], [0, 6.6, 6.6], 'concreto', TEJA);
  cuad([0, 6.6, 6.6], [9, 6.6, 6.6], [9, 6.6, 6.8], [0, 6.6, 6.8], 'concreto', TEJA);
  cuad([0, 6.6, 6.8], [9, 6.6, 6.8], [9, 6.1, 13.6], [0, 6.1, 13.6], 'concreto', TEJA);
  for (const x of [0, 9]) {
    cuad([x, 6.1, -0.25], [x, 6.1, 13.6], [x, 6.6, 6.8], [x, 6.6, 6.6], 'concreto', LATERAL);
    cuad([x, 6.1, -0.25], [x, 6.17, -0.25], [x, 6.6, 6.6], [x, 6.1, 6.6], 'concreto', LATERAL);
  }
  caja(0, 9, 6.56, 6.65, 6.55, 6.85, 'concreto', PARDO);

  // floodlights on the fascia
  for (const x of [1.85, 4.5, 7.25]) {
    caja(x - 0.03, x + 0.03, 5.8, 5.9, -0.58, -0.45, 'metal', OSC);
    caja(x - 0.1, x + 0.1, 5.82, 5.95, -0.7, -0.56, 'metal', 0x6b6257);
  }

  // ---------- White wall: grooves, windows, camera ----------
  const JUNTA = 0xaaa89f;
  pano('frente', 0, 5.6, 3.67, 3.69, -0.006, 'liso', JUNTA);
  for (const y of [4.3, 5.0]) {
    pano('frente', 0, 1.2, y, y + 0.02, -0.006, 'liso', JUNTA);
    pano('frente', 4.6, 5.6, y, y + 0.02, -0.006, 'liso', JUNTA);
  }
  // left window: narrow sash on the left
  ventana('frente', 1.22, 1.54, 4.1, 5.42, 0, {vidrio: VID, marco: ALU, grosor: 0.05});
  ventana('frente', 1.52, 2.78, 4.1, 5.42, 0, {vidrio: VID, marco: ALU, grosor: 0.05});
  // right window: blind behind the large pane, narrow sash on the right
  ventana('frente', 2.95, 4.28, 4.1, 5.42, 0, {vidrio: 0x9ba6a8, marco: ALU, grosor: 0.05});
  ventana('frente', 4.26, 4.58, 4.1, 5.42, 0, {vidrio: 0x59666c, marco: ALU, grosor: 0.05});
  caja(1.16, 2.84, 4.03, 4.1, -0.08, 0, 'liso', 0xc9c6bd);
  caja(2.89, 4.64, 4.03, 4.1, -0.08, 0, 'liso', 0xc9c6bd);
  caja(5.2, 5.3, 4.92, 5.02, -0.14, 0, 'metal', 0xdddddd);
  pano('frente', 5.22, 5.28, 4.94, 5.0, -0.146, 'liso', OSC);

  // ---------- Recessed balcony ----------
  pano('frente', 5.6, 8.65, 3.2, 5.55, 1.39, 'liso', CREMA);
  pano('der', 0.02, 1.39, 3.2, 5.55, 5.61, 'liso', VERDE);
  pano('izq', 0.05, 1.39, 3.2, 5.55, 8.64, 'liso', CREMA);
  techo(5.62, 8.63, 0.05, 1.38, 3.21, 'concreto', 0xa99c88);
  ventana('der', 0.45, 1.2, 3.22, 5.3, 5.61, {vidrio: VID, marco: ALU, grosor: 0.06});
  ventana('frente', 5.95, 6.42, 4.85, 5.32, 1.39, {vidrio: VID, marco: ALU, grosor: 0.05});
  ventana('frente', 5.95, 6.42, 3.95, 4.87, 1.39, {vidrio: VID, marco: ALU, grosor: 0.05, nx: 3, ny: 3});
  ventana('frente', 6.4, 7.9, 3.95, 5.32, 1.39, {vidrio: VID, marco: ALU, grosor: 0.05});
  ventana('frente', 7.88, 8.35, 3.95, 5.32, 1.39, {vidrio: 0x4b585c, marco: ALU, grosor: 0.05});
  caja(6.75, 6.97, 5.47, 5.55, 0.5, 0.72, 'liso', 0xb9ad96);
  // glass balustrade with curved ironwork
  baranda('frente', 5.6, 8.65, 3.2, 0.1, {alto: 0.95, color: 0xb9bdb8, vidrio: 0xa9bda6});
  caja(5.6, 8.65, 4.11, 4.16, 0.0, 0.06, 'metal', 0xc3c6c2);
  caja(5.6, 8.65, 3.24, 3.27, 0.01, 0.05, 'metal', 0xc3c6c2);
  const HIERRO = 0xd0d4cc, ondas = 8, seg = 10, dx = 3.05 / ondas;
  for (let k = 0; k < ondas; k++) {
    const cx = 5.6 + dx * (k + 0.5);
    for (const s of [-1, 1]) {
      for (let j = 0; j < seg; j++) {
        const t0 = j / seg, t1 = (j + 1) / seg;
        const xa = cx + s * 0.16 * Math.sin(t0 * Math.PI * 2);
        const xb = cx + s * 0.16 * Math.sin(t1 * Math.PI * 2);
        const ya = 3.26 + 0.86 * t0, yb = 3.26 + 0.86 * t1;
        cuad([xa - 0.01, ya, 0.03], [xa + 0.01, ya, 0.03], [xb + 0.01, yb, 0.03], [xb - 0.01, yb, 0.03], 'metal', HIERRO);
      }
    }
  }

  // ---------- Ground floor: garage door ----------
  caja(0.1, 2.75, 0, 2.72, 0.42, 0.5, 'metal', METAL2);
  // solid pedestrian leaf
  caja(0.16, 1.18, 0.05, 2.4, 0.38, 0.42, 'metal', METAL);
  for (let i = 0; i < 6; i++) {
    const x = 0.24 + i * 0.16;
    caja(x, x + 0.04, 0.1, 2.35, 0.355, 0.38, 'metal', 0x94959a);
  }
  // ribbed leaves with dark glazed strips
  caja(1.24, 2.69, 0.05, 2.4, 0.38, 0.42, 'metal', METAL);
  rejilla(1.32, 2.3, 0.65, 2.3, 2, 4, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.38, {vidrio: OSC, marco: METAL, grosor: 0.04, saliente: 0.02});
  }, {margenX: 0.06, margenY: 0.03});
  for (let i = 0; i < 10; i++) {
    const x = 1.27 + i * 0.152;
    caja(x, x + 0.035, 0.08, 2.38, 0.33, 0.38, 'metal', 0x94959a);
  }
  // upper vent strip
  pano('frente', 0.2, 2.65, 2.47, 2.66, 0.41, 'liso', OSC);
  for (let i = 0; i < 20; i++) {
    const x = 0.22 + i * 0.123;
    caja(x, x + 0.05, 2.46, 2.67, 0.385, 0.42, 'metal', METAL);
  }

  // ---------- Entrance ----------
  caja(2.8, 4.85, 0, 0.18, -0.2, 0.5, 'concreto', 0xe0ddd4);
  caja(3.3, 4.65, 0, 0.18, 0.5, 1.1, 'concreto', 0xe0ddd4);
  techo(2.92, 4.73, -0.08, 0.48, 0.19, 'liso', 0x35373a);
  pano('frente', 3.3, 4.65, 0.18, 2.8, 1.09, 'concreto', PIEDRA);
  caja(3.45, 4.6, 0.18, 2.3, 1.02, 1.1, 'metal', METAL2);
  for (let i = 0; i < 7; i++) {
    const x = 3.52 + i * 0.147;
    caja(x, x + 0.11, 0.22, 2.25, 0.99, 1.02, 'metal', 0x98979a);
  }
  caja(4.42, 4.46, 1.05, 1.35, 0.94, 0.99, 'metal', 0xc8c8c4);
  ventana('frente', 3.45, 4.6, 2.3, 2.68, 1.09, {vidrio: OSC, marco: METAL2, grosor: 0.05});
  aviso('frente', 4.8, 5.04, 2.56, 2.7, 0.48, '47A 14', {fondo: 0x2a2620, tinta: 0xe8dfc0});

  // ---------- Large ground-floor window ----------
  const VG = 0x26332f;
  ventana('frente', 5.25, 6.05, 0.82, 2.68, 0.5, {vidrio: VG, marco: ALU, grosor: 0.06});
  ventana('frente', 6.03, 7.27, 0.82, 2.68, 0.5, {vidrio: VG, marco: ALU, grosor: 0.06});
  ventana('frente', 7.25, 8.05, 0.82, 2.68, 0.5, {vidrio: VG, marco: ALU, grosor: 0.06});
  caja(5.18, 8.12, 0.74, 0.82, 0.4, 0.5, 'concreto', 0xb9ab92);
  // stone cladding joints and plinth
  for (const y of [0.4, 1.2, 1.6, 2.0, 2.4]) {
    pano('frente', 8.13, 9, y, y + 0.012, 0.494, 'liso', PIEDRA2);
    pano('frente', 4.66, 5.17, y, y + 0.012, 0.494, 'liso', PIEDRA2);
    pano('frente', 2.77, 3.29, y, y + 0.012, 0.494, 'liso', PIEDRA2);
  }
  caja(4.86, 9, 0, 0.14, 0.46, 0.5, 'concreto', PIEDRA2);
  // meter grille and wall lamp
  caja(8.5, 8.72, 0.3, 0.85, 0.45, 0.5, 'metal', 0xc2bfb4);
  for (let i = 0; i < 5; i++) {
    pano('frente', 8.53, 8.69, 0.35 + i * 0.1, 0.4 + i * 0.1, 0.444, 'liso', OSC);
  }
  caja(8.42, 8.6, 2.5, 2.64, 0.34, 0.5, 'metal', 0x4a342a);

  // ---------- Rear wing (left part of the lot) ----------
  caja(0, 4.8, 0, 5.4, 13.6, 23.3, 'concreto', LATERAL);
  caja(0, 4.8, 5.4, 5.55, 13.6, 23.3, 'concreto', GRIS);
  techo(0.15, 4.65, 13.75, 23.15, 5.56, 'concreto', TEJA);
  caja(0, 4.8, 5.55, 5.75, 23.15, 23.3, 'concreto', LATERAL);
  caja(0, 0.15, 5.55, 5.75, 13.6, 23.15, 'concreto', LATERAL);
  caja(4.65, 4.8, 5.55, 5.75, 13.6, 23.15, 'concreto', LATERAL);

  // courtyard-side windows
  for (let i = 0; i < 3; i++) {
    const z = 14.6 + i * 2.9;
    ventana('der', z, z + 1.6, 3.95, 5.1, 4.8, {vidrio: VID, marco: ALU, nx: 2});
    ventana('der', z, z + 1.6, i === 1 ? 0.1 : 0.95, 2.3, 4.8, {vidrio: VID, marco: ALU, nx: 2});
  }
  // back facade of the wing
  for (const x of [0.6, 2.7]) {
    ventana('fondo', x, x + 1.5, 3.95, 5.1, 23.3, {vidrio: VID, marco: ALU, nx: 2});
    ventana('fondo', x, x + 1.5, 0.95, 2.3, 23.3, {vidrio: VID, marco: ALU, nx: 2});
  }
  // back facade of the main volume, facing the courtyard
  ventana('fondo', 5.4, 8.4, 0.1, 2.4, 13.6, {vidrio: VID, marco: ALU, nx: 4});
  ventana('fondo', 5.3, 6.7, 3.95, 5.2, 13.6, {vidrio: VID, marco: ALU, nx: 2});
  ventana('fondo', 7.2, 8.6, 3.95, 5.2, 13.6, {vidrio: VID, marco: ALU, nx: 2});
}
