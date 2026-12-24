export const medidas = { ancho: 10.1, fondo: 15.3, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd6b983, CREMA2 = 0xc7a970, CLARO = 0xdfc793, SUCIO = 0xa8946c;
  const NEGRO = 0x222326, NEGRO2 = 0x303236, GRIS = 0xb9b7b0, OSCURO = 0x15171a;
  const CONC = 0x9c978c, VID = 0x2b343b, TEJA = 0x8b8983;

  // ---------- Main volumes ----------
  caja(0, 6, 0, 6.2, 1.0, 15.3, 'liso', CREMA2);
  caja(6, 10, 0, 6.0, 1.6, 15.3, 'liso', CREMA2);

  // Front of the cream part (two bays)
  caja(0, 6, 3.75, 7.05, 0.5, 1.0, 'liso', CREMA);
  caja(0, 6, 6.2, 7.05, 1.0, 1.2, 'liso', CREMA2);
  caja(0, 2.7, 0, 3.75, 0.5, 1.0, 'liso', CREMA);
  caja(0.45, 2.7, 7.05, 7.12, 0.44, 1.22, 'concreto', SUCIO);
  caja(3.1, 5.6, 7.05, 7.12, 0.44, 1.22, 'concreto', SUCIO);

  // Projecting pillars that rise above the parapet
  caja(0, 0.45, 0, 7.4, 0.1, 1.0, 'liso', CLARO);
  caja(2.7, 3.1, 0, 7.45, 0, 1.2, 'liso', CLARO);
  caja(5.6, 6.0, 0, 7.4, 0, 1.6, 'liso', CLARO);
  caja(0, 0.45, 7.4, 7.44, 0.1, 1.0, 'concreto', SUCIO);
  caja(2.7, 3.1, 7.45, 7.49, 0, 1.2, 'concreto', SUCIO);
  caja(5.6, 6.0, 7.4, 7.44, 0, 1.6, 'concreto', SUCIO);

  // ---------- Roofs and rear parapets ----------
  inclinado(0.15, 5.9, 6.65, 1.2, 6.25, 15.15, 'metal', TEJA);
  inclinado(6.1, 9.85, 6.45, 1.75, 6.05, 15.15, 'metal', TEJA);
  caja(0, 0.15, 6.2, 6.85, 1.2, 15.3, 'liso', CREMA2);
  caja(5.85, 6.1, 6.0, 6.85, 1.6, 15.3, 'liso', CREMA2);
  caja(9.85, 10, 6.0, 6.65, 1.6, 15.3, 'liso', CREMA2);
  caja(0.15, 5.85, 6.2, 6.6, 15.15, 15.3, 'liso', CREMA2);
  caja(6.1, 9.85, 6.0, 6.6, 15.15, 15.3, 'liso', CREMA2);
  for (let i = 0; i < 3; i++) {
    const z0 = 3.5 + i * 3.8, z1 = z0 + 1.6;
    const ya = z => 6.67 - (z - 1.2) * 0.4 / 13.95;
    inclinado(2.3, 3.3, ya(z0), z0, ya(z1), z1, 'vidrio', 0xa9b7b8);
    inclinado(7.5, 8.4, ya(z0) - 0.18, z0, ya(z1) - 0.18, z1, 'vidrio', 0xa9b7b8);
  }

  // ---------- Upper floor: windows behind the louvres ----------
  ventana('frente', 0.65, 2.5, 4.95, 6.35, 0.5, {vidrio: VID, marco: 0x55524a, nx: 3});
  ventana('frente', 3.35, 5.4, 4.95, 6.35, 0.5, {vidrio: VID, marco: 0x55524a, nx: 3});

  // Left louvre: box projecting past the pillars, with side returns
  for (let i = 0; i < 12; i++) {
    const y = 4.55 + i * 0.185;
    caja(0.02, 2.66, y, y + 0.085, -0.42, -0.33, 'metal', GRIS);
    caja(0.02, 0.09, y, y + 0.085, -0.33, 0.1, 'metal', GRIS);
    caja(2.59, 2.66, y, y + 0.085, -0.33, 0.5, 'metal', GRIS);
  }
  for (const x of [0.1, 0.95, 1.8, 2.52]) {
    caja(x, x + 0.05, 4.5, 6.7, -0.33, -0.28, 'metal', 0x77746c);
    caja(x, x + 0.05, 4.5, 4.56, -0.33, 0.5, 'metal', 0x77746c);
    caja(x, x + 0.05, 6.62, 6.68, -0.33, 0.5, 'metal', 0x77746c);
  }
  // Yellow notice tied to the louvre
  pano('frente', 0.85, 1.75, 4.6, 5.42, -0.43, 'liso', 0xe6d92e);
  for (let i = 0; i < 6; i++) {
    pano('frente', 0.95, 1.65 - (i % 3) * 0.06, 4.75 + i * 0.1, 4.775 + i * 0.1, -0.436, 'liso', 0x9b9430);
  }

  // Middle louvre: held between the pillars
  for (let i = 0; i < 12; i++) {
    const y = 4.65 + i * 0.175;
    caja(3.1, 5.6, y, y + 0.085, 0.08, 0.17, 'metal', 0xc9c7c1);
  }
  for (const x of [3.2, 4.3, 5.45]) {
    caja(x, x + 0.05, 4.6, 6.68, 0.17, 0.22, 'metal', 0x77746c);
    caja(x, x + 0.05, 4.6, 4.66, 0.22, 0.5, 'metal', 0x77746c);
    caja(x, x + 0.05, 6.6, 6.66, 0.22, 0.5, 'metal', 0x77746c);
  }
  // Small dark vents under the louvres
  pano('frente', 1.9, 2.3, 4.2, 4.42, 0.49, 'liso', OSCURO);
  pano('frente', 3.6, 4.05, 4.2, 4.42, 0.49, 'liso', OSCURO);

  // ---------- Left bay, ground floor ----------
  caja(0, 2.75, 3.7, 4.02, -0.35, 0.5, 'concreto', 0xb7a078);
  caja(0, 2.75, 4.02, 4.06, -0.38, 0.5, 'concreto', 0x8f8061);
  // Glass block panel
  pano('frente', 0.5, 1.55, 0.35, 3.6, 0.49, 'liso', 0xb9b7a6);
  rejilla(0.53, 1.52, 0.38, 3.57, 6, 17, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.475, 'vidrio', 0x9aa8a3);
  }, {margenX: 0.015, margenY: 0.015});
  caja(0.46, 1.6, 0.27, 0.35, 0.42, 0.5, 'concreto', CREMA2);
  // Vent
  caja(1.93, 2.45, 2.9, 3.18, 0.46, 0.5, 'liso', 0x6b5436);
  pano('frente', 1.97, 2.41, 2.94, 3.14, 0.45, 'liso', OSCURO);
  // Base stain and round plate on the pillar
  pano('frente', 1.6, 2.7, 0, 0.25, 0.49, 'concreto', SUCIO);
  aviso('frente', 0.1, 0.36, 3.2, 3.46, 0.09, '65', {fondo: 0x7a2524, tinta: 0xf0eee8});

  // ---------- Middle bay: glazed shop ----------
  caja(3.1, 5.6, 0, 0.35, 0.05, 1.0, 'concreto', CONC);
  caja(3.1, 5.6, 3.3, 3.75, 0.45, 1.0, 'metal', NEGRO);
  caja(3.1, 3.18, 0.35, 3.3, 0.4, 1.0, 'metal', NEGRO);
  caja(5.52, 5.6, 0.35, 3.3, 0.4, 1.0, 'metal', NEGRO);
  pano('frente', 3.18, 5.52, 0.35, 3.3, 0.98, 'liso', 0x3a3e41);
  ventana('frente', 3.18, 4.02, 0.37, 2.95, 0.95, {vidrio: 0x87949a, marco: 0xd8dad8, grosor: 0.05});
  ventana('frente', 4.02, 4.82, 0.37, 2.95, 0.95, {vidrio: 0x87949a, marco: 0xe2e3e0, grosor: 0.05});
  ventana('frente', 4.82, 5.52, 0.37, 2.1, 0.95, {vidrio: 0x87949a, marco: 0xe2e3e0, grosor: 0.05});
  ventana('frente', 4.82, 5.52, 2.1, 2.95, 0.95, {vidrio: 0x59656b, marco: 0xf0f0ec, grosor: 0.07, nx: 2});
  caja(3.18, 5.52, 2.95, 3.3, 0.85, 0.98, 'metal', OSCURO);
  aviso('frente', 3.95, 5.5, 3.0, 3.23, 0.84, 'PORTAFOLIO', {fondo: 0x180a0c, tinta: 0xff2b3a});
  // Frosted bands and orange graphics
  for (let i = 0; i < 6; i++) {
    const y = 1.2 + i * 0.27;
    pano('frente', 3.24, 3.97, y, y + 0.12, 0.88, 'liso', 0xc3c9ca);
    if (i < 3) pano('frente', 4.08, 4.77, y, y + 0.12, 0.88, 'liso', 0xc3c9ca);
  }
  pano('frente', 3.24, 3.97, 0.43, 1.05, 0.88, 'liso', 0xd5d8d7);
  pano('frente', 4.08, 4.77, 0.43, 1.05, 0.88, 'liso', 0xd5d8d7);
  pano('frente', 4.88, 5.46, 0.43, 1.3, 0.88, 'liso', 0xd5d8d7);
  cuad([3.24, 0.43, 0.87], [3.62, 0.43, 0.87], [3.45, 0.75, 0.87], [3.24, 0.98, 0.87], 'liso', 0xe28a4e);
  cuad([4.4, 1.05, 0.87], [4.77, 0.82, 0.87], [4.77, 1.1, 0.87], [4.6, 1.2, 0.87], 'liso', 0xe28a4e);
  cuad([5.1, 0.43, 0.87], [5.46, 0.43, 0.87], [5.46, 0.85, 0.87], [5.3, 0.65, 0.87], 'liso', 0xe28a4e);
  caja(4.07, 4.1, 1.3, 1.9, 0.82, 0.9, 'metal', 0xdddddd);

  // Thin metal canopy
  inclinado(3.0, 5.62, 3.84, -0.55, 4.08, 0.5, 'metal', 0x85837e);
  cuad([3.0, 3.8, -0.55], [5.62, 3.8, -0.55], [5.62, 4.04, 0.5], [3.0, 4.04, 0.5], 'metal', 0x5d5b57);
  caja(3.0, 5.62, 3.78, 3.85, -0.58, -0.54, 'metal', 0x6b6963);
  for (const x of [3.12, 4.35, 5.55]) {
    cuad([x, 3.8, -0.53], [x + 0.04, 3.8, -0.53], [x + 0.04, 3.76, 0.5], [x, 3.76, 0.5], 'metal', 0x55534e);
  }

  // Access ramp and steps
  inclinado(2.6, 4.15, 0.02, -1.45, 0.35, 0.05, 'concreto', 0xa59c86);
  cuad([2.6, 0, -1.45], [2.6, 0, 0.05], [2.6, 0.35, 0.05], [2.6, 0.02, -1.45], 'concreto', 0x8d8676);
  cuad([4.15, 0, -1.45], [4.15, 0, 0.05], [4.15, 0.35, 0.05], [4.15, 0.02, -1.45], 'concreto', 0x8d8676);
  caja(4.15, 5.6, 0, 0.18, -0.35, 0.05, 'concreto', 0x918c80);

  // ---------- Right bay: black shop, set back ----------
  caja(6, 10, 5.9, 6.75, 0.8, 1.6, 'liso', CREMA);
  caja(6, 10, 6.75, 6.8, 0.8, 1.75, 'concreto', SUCIO);
  caja(6, 10, 6.0, 6.75, 1.6, 1.75, 'liso', CREMA2);
  pano('frente', 6.0, 10, 5.9, 5.98, 0.79, 'liso', 0xa98c58);
  caja(6, 6.35, 4.2, 5.9, 1.2, 1.6, 'liso', CREMA);
  caja(9.75, 10, 0, 5.9, 0.85, 1.6, 'liso', CLARO);
  // Downpipe beside the pillar
  caja(6.03, 6.11, 4.2, 5.9, 1.1, 1.2, 'liso', CREMA2);

  // Upper window with grille and logo
  ventana('frente', 6.35, 9.75, 4.25, 5.85, 1.6, {vidrio: 0x1d2327, marco: 0x1a1a1b, grosor: 0.08});
  caja(6.4, 9.7, 5.55, 5.62, 1.5, 1.6, 'metal', NEGRO);
  for (let i = 0; i < 3; i++) {
    caja(6.4, 9.7, 5.65 + i * 0.06, 5.68 + i * 0.06, 1.51, 1.6, 'metal', NEGRO2);
  }
  for (const x of [6.5, 6.62, 9.45, 9.57]) {
    caja(x, x + 0.03, 4.3, 5.55, 1.51, 1.6, 'metal', 0x3a3833);
  }
  const logo = [[-0.5, 0.35], [0.28, 0.35], [0.5, 0.15], [0.5, -0.35], [-0.28, -0.35], [-0.5, -0.15]];
  const interior = [[-0.27, 0.17], [0.2, 0.17], [0.27, 0.1], [0.27, -0.17], [-0.2, -0.17], [-0.27, -0.1]];
  const lx = 8.1, ly = 4.93, lz = 1.52;
  for (let i = 0; i < 6; i++) {
    const j = (i + 1) % 6;
    cuad([lx + logo[i][0], ly + logo[i][1], lz], [lx + logo[j][0], ly + logo[j][1], lz],
      [lx + interior[j][0], ly + interior[j][1], lz], [lx + interior[i][0], ly + interior[i][1], lz],
      'liso', i % 3 === 2 ? 0x8b9094 : 0xa9adb0);
  }

  // Black ground floor cladding
  caja(6, 6.42, 0, 4.2, 1.0, 1.6, 'liso', NEGRO);
  caja(9.4, 9.75, 0, 4.2, 1.0, 1.6, 'liso', NEGRO);
  caja(6.42, 9.4, 3.1, 4.2, 1.0, 1.6, 'liso', NEGRO);
  caja(6, 9.75, 4.2, 4.25, 0.96, 1.6, 'metal', NEGRO2);
  // Black awning
  inclinado(6.3, 9.7, 3.35, 0.81, 3.85, 1.0, 'liso', 0x3b3d42);
  pano('frente', 6.3, 9.7, 3.15, 3.35, 0.81, 'liso', NEGRO2);
  cuad([6.3, 3.15, 0.81], [6.3, 3.15, 1.0], [6.3, 3.85, 1.0], [6.3, 3.35, 0.81], 'liso', NEGRO);
  cuad([9.7, 3.15, 0.81], [9.7, 3.15, 1.0], [9.7, 3.85, 1.0], [9.7, 3.35, 0.81], 'liso', NEGRO);
  // Roller shutter
  caja(6.42, 9.4, 0, 0.12, 0.85, 1.6, 'concreto', CONC);
  caja(6.42, 9.4, 0.12, 3.1, 1.3, 1.6, 'metal', 0x1b1c1e);
  for (let i = 0; i < 27; i++) {
    const y = 0.14 + i * 0.109;
    caja(6.42, 9.4, y, y + 0.075, 1.26, 1.3, 'metal', 0x3a3b3e);
  }
  // House number plate and meter grille
  pano('frente', 6.25, 6.4, 2.88, 3.02, 0.99, 'liso', 0xc9ad7c);
  for (let i = 0; i < 5; i++) {
    caja(9.45 + i * 0.05, 9.47 + i * 0.05, 1.5, 2.1, 0.97, 1.0, 'metal', 0x8b8c8c);
  }

  // ---------- Razor wire and electric fence ----------
  const seg = 8, r = 0.2;
  for (let k = 0; k < 24; k++) {
    const cx = 6.3 + k * 0.146, cy = 6.8 + r - 0.015;
    for (let s = 0; s < seg; s++) {
      const a = s * 2 * Math.PI / seg, b = (s + 1) * 2 * Math.PI / seg;
      const q = r - 0.014;
      const z = t => 1.0 + 0.05 * Math.sin(t);
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), z(a)], [cx + r * Math.cos(b), cy + r * Math.sin(b), z(b)],
        [cx + q * Math.cos(b), cy + q * Math.sin(b), z(b)], [cx + q * Math.cos(a), cy + q * Math.sin(a), z(a)],
        'metal', 0xa5a49d);
    }
  }
  caja(5.85, 5.89, 7.4, 8.2, 1.3, 1.34, 'metal', 0x4a4a48);
  for (let i = 0; i < 5; i++) {
    caja(5.79, 5.95, 7.55 + i * 0.14, 7.59 + i * 0.14, 1.29, 1.35, 'liso', OSCURO);
  }
  cuad([5.89, 8.0, 1.32], [5.89, 7.94, 1.32], [5.98, 7.42, 1.5], [5.98, 7.48, 1.5], 'metal', 0x4a4a48);
  // Security camera on the pillar
  caja(5.98, 6.18, 6.3, 6.38, 0.82, 0.9, 'liso', 0xe4e4e0);

  // ---------- Back facade (inferred) ----------
  for (const [a, b] of [[0.8, 2.4], [3.5, 5.1], [7.1, 8.9]]) {
    ventana('fondo', a, b, 4.1, 5.4, 15.3, {vidrio: VID, marco: 0x6d6a62, nx: 2});
  }
  ventana('fondo', 3.5, 5.1, 1.1, 2.4, 15.3, {vidrio: VID, marco: 0x6d6a62, nx: 2});
  ventana('fondo', 7.1, 8.9, 1.1, 2.4, 15.3, {vidrio: VID, marco: 0x6d6a62, nx: 2});
  pano('fondo', 1.1, 2.0, 0, 2.2, 15.31, 'metal', 0x4b4a47);
}
