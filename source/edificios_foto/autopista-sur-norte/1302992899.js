export const medidas = { ancho: 16, fondo: 28.2, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d4d2, GRIS = 0xb4b7b8, JUNTA = 0x9da1a3, ALU = 0xb9bec2;
  const OSCURO = 0x24282c, VID = 0x4c5e78, VID2 = 0x3a4452, VERDE = 0x12573a, AMARILLO = 0xd9a532;
  const F = 0.45; // recessed facade plane

  // ---------- massing ----------
  caja(0, 16, 0, 7.9, F, 28.1, 'liso', BLANCO);
  caja(0, 1.75, 0, 8.1, 0, F, 'liso', BLANCO);
  caja(14.9, 16, 0, 8.1, 0, F, 'liso', BLANCO);
  caja(0, 16, 7.9, 8.3, -0.12, 1.2, 'concreto', 0xa3a5a3);

  // side and back parapets, sheet roof behind them
  caja(0, 0.2, 7.9, 8.7, 1.2, 28.1, 'liso', BLANCO);
  caja(15.8, 16, 7.9, 8.7, 1.2, 28.1, 'liso', BLANCO);
  caja(0.2, 15.8, 7.9, 8.4, 27.9, 28.1, 'liso', BLANCO);
  inclinado(0.2, 15.8, 8.5, 1.2, 8.0, 27.9, 'metal', 0x8d9294);
  for (let i = 1; i < 16; i++) {
    const x = 0.2 + i * 0.975;
    inclinado(x - 0.04, x + 0.04, 8.53, 1.2, 8.03, 27.9, 'metal', 0x73787b);
  }

  // ---------- slatted metal crown ----------
  caja(0.05, 15.95, 8.3, 9.74, -0.24, 1.15, 'metal', 0x5d6367);
  caja(0, 16, 9.7, 9.8, -0.3, 1.2, 'metal', 0xaeb3b5);
  caja(0, 16, 8.3, 8.38, -0.3, 1.2, 'metal', 0x9a9fa1);
  const nl = 62, paso = 16 / nl;
  for (let i = 0; i < nl; i++) {
    const x = i * paso;
    caja(x + 0.035, x + paso - 0.035, 8.38, 9.7, -0.29, -0.23, 'metal', 0xa7acae);
  }
  for (let i = 0; i < 5; i++) {
    const z = -0.2 + i * 0.27;
    caja(0, 0.06, 8.38, 9.7, z, z + 0.2, 'metal', 0xa7acae);
    caja(15.94, 16, 8.38, 9.7, z, z + 0.2, 'metal', 0xa7acae);
  }
  // projecting concrete beam end on the right
  caja(15.35, 16, 7.72, 8.28, -0.95, 0.1, 'concreto', 0xa09f9a);

  // ---------- pier joints ----------
  for (const y of [5.0, 6.55]) {
    pano('frente', 0, 1.75, y, y + 0.025, -0.006, 'liso', JUNTA);
    pano('frente', 14.9, 16, y, y + 0.025, -0.006, 'liso', JUNTA);
  }
  pano('frente', 0, 1.65, 2.9, 2.925, -0.006, 'liso', JUNTA);

  // ---------- upper floor curtain wall ----------
  const ejes = [1.75, 3.95, 6.38, 8.9, 11.45, 14.9];
  const Y0 = 4.25, YM = 6.5, Y1 = 7.9;
  for (let i = 0; i < 5; i++) {
    const a = ejes[i], b = ejes[i + 1];
    pano('frente', a, b, YM, Y1, F - 0.02, 'vidrio', i < 2 ? VID : 0x46536a);
    if (i < 2) pano('frente', a, b, Y0, YM, F - 0.02, 'vidrio', 0x526787);
    else caja(a, b, Y0, YM, F - 0.04, F + 0.02, 'liso', i === 4 ? 0x77776d : 0x4a4d50);
  }
  for (let i = 0; i < 6; i++) {
    const x = Math.min(Math.max(ejes[i], 1.79), 14.86);
    caja(x - 0.04, x + 0.04, Y0, Y1, 0.36, F + 0.01, 'metal', ALU);
  }
  caja(13.22, 13.27, YM, Y1, 0.385, F + 0.01, 'metal', ALU);
  caja(1.75, 14.9, YM - 0.03, YM + 0.03, 0.385, F + 0.01, 'metal', 0x8f969c);
  caja(1.75, 14.9, Y1 - 0.08, Y1, 0.385, F + 0.01, 'metal', 0x8f969c);
  caja(1.75, 14.9, Y0, Y0 + 0.07, 0.385, F + 0.01, 'metal', 0x8f969c);

  // ---------- graffiti ----------
  const NEGRO = 0x18191b, PLATA = 0xb9bcbe;
  const ocho = (cx, cy, rx, ry, z, col) => {
    const k = 0.42;
    cuad([cx - rx * k, cy - ry, z], [cx + rx * k, cy - ry, z], [cx + rx, cy - ry * k, z], [cx - rx, cy - ry * k, z], 'liso', col);
    cuad([cx - rx, cy - ry * k, z], [cx + rx, cy - ry * k, z], [cx + rx, cy + ry * k, z], [cx - rx, cy + ry * k, z], 'liso', col);
    cuad([cx - rx, cy + ry * k, z], [cx + rx, cy + ry * k, z], [cx + rx * k, cy + ry, z], [cx - rx * k, cy + ry, z], 'liso', col);
  };
  const trazo = (x0, y0, x1, y1, w, z, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };
  const burbujas = [
    [7.05, 5.45, 0.36, 0.42], [7.75, 5.4, 0.52, 0.55], [8.55, 5.6, 0.48, 0.62],
    [9.1, 5.2, 0.4, 0.52], [9.65, 5.3, 0.4, 0.5], [10.2, 5.05, 0.42, 0.5], [10.7, 5.3, 0.4, 0.65]
  ];
  for (const b of burbujas) ocho(b[0], b[1], b[2] + 0.06, b[3] + 0.06, 0.35, NEGRO);
  for (const b of burbujas) ocho(b[0], b[1], b[2], b[3], 0.338, PLATA);
  const huecos = [[7.05, 5.5, 0.12, 0.1], [7.78, 5.5, 0.12, 0.2], [8.55, 5.55, 0.14, 0.18], [9.65, 5.45, 0.14, 0.07], [10.65, 5.6, 0.08, 0.2]];
  for (const h of huecos) ocho(h[0], h[1], h[2], h[3], 0.326, NEGRO);
  for (const b of burbujas) trazo(b[0] + b[2] * 0.85, b[1] - b[3] * 0.4, b[0] + b[2] * 0.6, b[1] + b[3] * 0.6, 0.05, 0.326, NEGRO);
  trazo(8.2, 5.95, 8.9, 5.95, 0.035, 0.326, NEGRO);
  trazo(8.55, 5.75, 8.55, 6.2, 0.035, 0.326, NEGRO);
  trazo(9.5, 5.75, 9.6, 6.25, 0.07, 0.338, NEGRO);
  trazo(9.6, 6.2, 10.0, 6.2, 0.06, 0.338, NEGRO);
  const letras = [
    [11.75, 5.95, 12.05, 4.8], [12.05, 4.8, 12.4, 5.65], [12.4, 5.65, 12.65, 4.8], [12.65, 4.8, 12.95, 6.15],
    [13.65, 6.05, 13.1, 5.75], [13.1, 5.75, 13.65, 5.2], [13.65, 5.2, 13.05, 4.8],
    [13.95, 6.2, 13.95, 4.75], [14.0, 5.4, 14.55, 6.15], [14.0, 5.5, 14.6, 4.7]
  ];
  for (const l of letras) trazo(l[0], l[1], l[2], l[3], 0.46, 0.35, NEGRO);
  for (const l of letras) trazo(l[0], l[1], l[2], l[3], 0.33, 0.338, 0xc3c5c5);
  trazo(11.6, 6.28, 12.35, 6.36, 0.04, 0.35, NEGRO);
  trazo(11.7, 6.18, 11.95, 6.42, 0.04, 0.35, NEGRO);
  trazo(13.7, 4.45, 14.2, 4.5, 0.05, 0.35, NEGRO);

  // ---------- sign band ----------
  const S = -0.25, SY0 = 2.92, SY1 = 4.25;
  caja(1.65, 6.76, SY0, SY1, S, F + 0.02, 'liso', 0xcdd2d6);
  caja(6.76, 16, SY0, SY1, S, F + 0.02, 'liso', VERDE);
  aviso('frente', 1.85, 3.4, 3.58, 3.87, S - 0.012, 'Atención', {fondo: 0xcdd2d6, tinta: 0x5f82ad});
  aviso('frente', 1.85, 3.4, 3.26, 3.56, S - 0.012, 'al Afiliado', {fondo: 0xcdd2d6, tinta: 0x5f82ad});
  aviso('frente', 4.12, 6.62, 3.16, 3.84, S - 0.012, 'EPS Sanitas', {fondo: 0xcdd2d6, tinta: 0x587aa6});
  // butterfly logo
  const zb = S - 0.014;
  cuad([3.78, 3.55, zb], [3.5, 3.72, zb], [3.52, 3.98, zb], [3.76, 3.86, zb], 'liso', 0x3f86c8);
  cuad([3.78, 3.55, zb], [3.8, 3.84, zb], [4.02, 3.97, zb], [4.06, 3.7, zb], 'liso', 0x2f6fb5);
  cuad([3.78, 3.55, zb], [3.55, 3.5, zb], [3.6, 3.24, zb], [3.8, 3.3, zb], 'liso', 0x5a9ed6);
  cuad([3.78, 3.55, zb], [3.8, 3.3, zb], [4.02, 3.22, zb], [4.06, 3.46, zb], 'liso', 0x3f86c8);

  pano('frente', 6.76, 14.2, SY0, SY0 + 0.24, S - 0.01, 'liso', AMARILLO);
  aviso('frente', 7.05, 9.5, 3.3, 3.8, S - 0.012, 'DROGUERÍA', {fondo: VERDE, tinta: 0xf2f4f0});
  aviso('frente', 10.65, 14.05, 3.22, 4.12, S - 0.012, 'CruzVerde', {fondo: VERDE, tinta: 0xffffff});
  cuad([14.0, SY0, S - 0.016], [14.62, SY0, S - 0.016], [15.5, SY1, S - 0.016], [14.88, SY1, S - 0.016], 'liso', 0xdfe5e0);
  // green cross, outlined over the diagonal
  const CR = 0x1d7a4c, cx = 15.3, cy = 3.58;
  pano('frente', cx - 0.21, cx + 0.21, cy - 0.59, cy + 0.59, S - 0.022, 'liso', 0x0d4a30);
  pano('frente', cx - 0.62, cx + 0.62, cy - 0.21, cy + 0.21, S - 0.022, 'liso', 0x0d4a30);
  pano('frente', cx - 0.17, cx + 0.17, cy - 0.55, cy + 0.55, S - 0.03, 'liso', CR);
  pano('frente', cx - 0.58, cx + 0.58, cy - 0.17, cy + 0.17, S - 0.03, 'liso', CR);

  // ---------- ground floor: Sanitas ----------
  caja(1.75, 3.95, 0, 0.12, -0.35, F + 0.02, 'concreto', 0xc19a45);
  pano('frente', 1.75, 3.95, 0.12, SY0, F - 0.015, 'vidrio', OSCURO);
  for (const x of [1.79, 2.85, 3.95]) caja(x - 0.035, x + 0.035, 0.1, SY0, F - 0.07, F + 0.01, 'metal', 0x565c61);
  caja(1.75, 3.95, 2.38, 2.44, F - 0.07, F + 0.01, 'metal', 0x565c61);
  // glazed bay with horizontal bars
  pano('frente', 3.98, 5.0, 0.12, SY0, F - 0.015, 'vidrio', VID2);
  caja(3.98, 7.5, 0, 0.14, F - 0.08, F + 0.01, 'concreto', 0x9b9c9a);
  for (let i = 0; i < 11; i++) {
    const y = 0.35 + i * 0.23;
    caja(3.98, 5.0, y, y + 0.03, F - 0.06, F, 'metal', 0xa2a8ac);
  }
  // shop windows on a low sill
  caja(5.0, 7.5, 0, 0.58, F - 0.08, F + 0.01, 'liso', 0xb9bcbc);
  ventana('frente', 5.0, 6.5, 0.58, SY0, F, {vidrio: VID2, marco: 0x6a7176, grosor: 0.06});
  ventana('frente', 6.5, 7.5, 0.58, SY0, F, {vidrio: VID2, marco: 0x6a7176, grosor: 0.06});
  pano('frente', 5.12, 6.05, 1.65, 1.92, F - 0.03, 'liso', 0x2f7fc4);
  pano('frente', 6.12, 6.38, 1.45, 2.05, F - 0.03, 'liso', 0xd8d9d2);
  pano('frente', 6.62, 6.85, 1.45, 2.05, F - 0.03, 'liso', 0xd8d9d2);

  // ---------- ground floor: Cruz Verde ----------
  caja(7.5, 11.7, 0, SY0, 0.3, F + 0.02, 'liso', GRIS);
  pano('frente', 7.5, 11.7, 0, 0.22, 0.292, 'liso', 0x8d9090);
  const cartel = (a, b, col, texto, tinta, banda) => {
    caja(a - 0.04, b + 0.04, 0.96, 2.44, 0.26, 0.31, 'metal', 0xc5c9ca);
    pano('frente', a, b, 1.0, 2.4, 0.252, 'liso', col);
    aviso('frente', a + 0.08, b - 0.08, 1.38, 1.92, 0.244, texto, {fondo: col, tinta: tinta});
    pano('frente', a + 0.1, b - 0.1, 2.08, 2.26, 0.244, 'liso', banda);
    pano('frente', a + 0.14, b - 0.14, 1.12, 1.24, 0.244, 'liso', 0xe6e8e2);
  };
  cartel(8.08, 9.0, 0x39435c, '25%', 0xffffff, 0xa9886f);
  cartel(9.62, 10.54, 0x62983d, '35%', 0xffffff, 0xe0d44a);
  cartel(10.7, 11.58, 0xe07a4c, '35%', 0xffffff, 0xf3d9c8);

  // main entrance
  caja(11.7, 14.9, 0, 0.1, -0.1, F + 0.02, 'concreto', 0x8f8d88);
  pano('frente', 11.7, 14.1, 0.1, SY0, F - 0.015, 'vidrio', 0x25292c);
  caja(11.7, 14.1, 2.55, 2.63, F - 0.08, F + 0.01, 'metal', 0x5a6063);
  for (const x of [11.76, 12.9, 14.08]) caja(x - 0.04, x + 0.04, 0.1, SY0, F - 0.08, F + 0.01, 'metal', 0x5a6063);
  caja(12.05, 12.32, 0.1, 1.5, F - 0.14, F, 'liso', 0x315f9b);
  caja(13.55, 13.82, 0.1, 1.5, F - 0.14, F, 'liso', 0x315f9b);
  // glazed leaf with white security grille
  pano('frente', 14.1, 14.9, 0.1, SY0, F - 0.015, 'vidrio', 0x34433e);
  ventana('frente', 14.94, 15.7, 0.1, 2.85, 0, {vidrio: 0x34433e, marco: 0x8c9294, grosor: 0.05, saliente: 0.04});
  for (let i = 0; i < 9; i++) {
    const y = 0.3 + i * 0.28;
    caja(14.12, 14.9, y, y + 0.035, F - 0.07, F, 'metal', 0xb9bfc0);
    caja(14.98, 15.66, y, y + 0.035, -0.05, 0.01, 'metal', 0xb9bfc0);
  }
  pano('frente', 14.25, 14.75, 1.55, 2.3, F - 0.08, 'liso', 0x4e8d49);

  // ---------- attached equipment ----------
  // floodlight on the left pier
  caja(1.25, 1.35, 4.5, 4.6, -0.2, 0.02, 'metal', 0x303235);
  caja(1.05, 1.55, 4.36, 4.76, -0.34, -0.18, 'metal', 0x1f2124);
  pano('frente', 1.1, 1.5, 4.41, 4.71, -0.348, 'vidrio', 0x8b959a);
  // air conditioning units on the right pier
  caja(15.02, 15.9, 5.02, 5.09, -0.42, 0.02, 'metal', 0x6d7072);
  caja(15.05, 15.87, 5.08, 5.68, -0.38, -0.04, 'metal', 0xc8c8c0);
  caja(15.2, 15.7, 5.2, 5.56, -0.06, 0.02, 'metal', 0x8a8c8a);
  ocho(15.36, 5.38, 0.25, 0.25, -0.388, 0x4b4f50);
  ocho(15.36, 5.38, 0.08, 0.08, -0.396, 0xb5b6b0);
  caja(15.0, 15.75, 4.36, 4.72, -0.36, 0.02, 'metal', 0x8f918d);
  caja(15.82, 15.87, 4.25, 7.7, -0.04, 0.02, 'metal', 0x4c4f51);

  // ---------- party walls (blank, with subtle joints) ----------
  for (const z of [7.2, 14.2, 21.2]) {
    pano('izq', z, z + 0.04, 0, 7.9, 0, 'liso', JUNTA);
    pano('der', z, z + 0.04, 0, 7.9, 16, 'liso', JUNTA);
  }

  // ---------- back ----------
  rejilla(1, 15, 4.6, 7.2, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.4, y1 - 0.3, 28.1, {vidrio: VID2, marco: 0x8f969c, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0});
  ventana('fondo', 2, 4.6, 1.2, 2.6, 28.1, {vidrio: VID2, marco: 0x8f969c, nx: 2});
  ventana('fondo', 11, 13.6, 1.2, 2.6, 28.1, {vidrio: VID2, marco: 0x8f969c, nx: 2});
  caja(7.2, 8.8, 0, 2.4, 28.05, 28.16, 'metal', 0x62686b);
  pano('fondo', 0, 16, 3.7, 3.76, 28.108, 'liso', JUNTA);
}
