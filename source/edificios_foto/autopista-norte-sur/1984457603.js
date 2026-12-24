export const medidas = { ancho: 5.1, fondo: 25, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x454a51, JUNTA = 0x5c626a, OSC = 0x24272b, MALLA = 0x34383e, MARCO = 0x4d5259;
  const REJA = 0x7d848b, PIEDRA = 0x77736b, AZUL = 0x2b3a4d, VID = 0x5f7078;

  // ground slab tying everything together
  caja(0, 5.1, 0, 0.06, -0.1, 25, 'concreto', 0x8b8880);

  // ===== MAIN TWO-STOREY DARK BOX =====
  const X1 = 4.4, Z0 = 3, Z1 = 13, H = 7.4;
  caja(0, X1, 0, H, Z0, Z1, 'liso', GRIS);
  // parapet and roof
  caja(0, X1, H, H + 0.22, Z0, Z0 + 0.15, 'liso', 0x3b4046);
  caja(0, X1, H, H + 0.22, Z1 - 0.15, Z1, 'liso', 0x3b4046);
  caja(0, 0.15, H, H + 0.22, Z0 + 0.15, Z1 - 0.15, 'liso', 0x3b4046);
  caja(X1 - 0.15, X1, H, H + 0.22, Z0 + 0.15, Z1 - 0.15, 'liso', 0x3b4046);
  techo(0.15, X1 - 0.15, Z0 + 0.15, Z1 - 0.15, H + 0.02, 'concreto', 0x6d6f70);
  caja(1.2, 2.2, H, H + 0.5, 9, 10.2, 'metal', 0x8a8f93);

  // cladding joints
  for (const x of [1.1, 2.2, 3.3]) pano('frente', x - 0.015, x + 0.015, 0.1, H, Z0 - 0.012, 'liso', JUNTA);
  for (const y of [1.9, 3.45, 5.0, 6.5]) {
    pano('frente', 0, X1, y - 0.012, y + 0.012, Z0 - 0.014, 'liso', JUNTA);
    pano('der', Z0, Z1, y - 0.012, y + 0.012, X1 + 0.014, 'liso', JUNTA);
    pano('fondo', 0, X1, y - 0.012, y + 0.012, Z1 + 0.014, 'liso', JUNTA);
  }
  for (let z = Z0 + 1.25; z < Z1 - 0.2; z += 1.25)
    pano('der', z - 0.015, z + 0.015, 0.1, H, X1 + 0.012, 'liso', JUNTA);

  // projecting framed window, upper right of the facade
  const wx0 = 2.3, wx1 = 4.4, wy0 = 3.65, wy1 = 6.4, wz = 2.35;
  caja(wx0, wx1, wy0, wy0 + 0.25, wz, Z0, 'liso', OSC);
  caja(wx0, wx1, wy1 - 0.25, wy1, wz, Z0, 'liso', OSC);
  caja(wx0, wx0 + 0.25, wy0 + 0.25, wy1 - 0.25, wz, Z0, 'liso', OSC);
  caja(wx1 - 0.2, wx1, wy0 + 0.25, wy1 - 0.25, wz, Z0, 'liso', OSC);
  ventana('frente', wx0 + 0.25, wx1 - 0.2, wy0 + 0.25, wy1 - 0.25, wz + 0.25,
    {vidrio: 0x93a5ab, marco: 0x33373c, grosor: 0.05, nx: 2, ny: 1});

  // ground floor glazing behind the fence
  ventana('frente', 0.5, 2.0, 0.1, 2.7, Z0, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 2.4, 4.1, 0.1, 2.7, Z0, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  // horizontal steel beam across the facade
  caja(0, X1, 3.25, 3.4, Z0 - 0.12, Z0, 'metal', 0x2d3136);

  // side elevation: framed upper window, bays, small orange sign
  caja(X1, X1 + 0.28, 3.65, 3.85, 6.4, 9.2, 'liso', OSC);
  caja(X1, X1 + 0.28, 6.2, 6.4, 6.4, 9.2, 'liso', OSC);
  caja(X1, X1 + 0.28, 3.85, 6.2, 6.4, 6.6, 'liso', OSC);
  caja(X1, X1 + 0.28, 3.85, 6.2, 9.0, 9.2, 'liso', OSC);
  ventana('der', 6.6, 9.0, 3.85, 6.2, X1, {vidrio: 0x7f9299, marco: 0x33373c, nx: 3, ny: 1});
  for (let i = 0; i < 3; i++) {
    const a = 3.5 + i * 3.15;
    pano('der', a, a + 2.75, 0.08, 2.85, X1 + 0.02, 'liso', 0x1c1f22);
    ventana('der', a + 0.1, a + 2.65, 0.1, 2.75, X1 + 0.02, {vidrio: 0x465158, marco: OSC, nx: 3, ny: 1});
  }
  aviso('der', 9.8, 11.4, 3.0, 3.4, X1 + 0.04, 'AUTOLAVADO', {fondo: 0xe07a1f, tinta: 0xffffff});

  // ===== LOW WASH BAYS AT THE REAR =====
  const HC = 4.9;
  caja(0, 0.15, 0, HC, Z1, 21.5, 'concreto', 0x555a60);
  caja(0, X1, HC - 0.18, HC, Z1, 21.5, 'metal', AZUL);
  caja(X1 - 0.12, X1, 3.3, HC - 0.18, Z1, 21.5, 'liso', AZUL);
  for (let z = Z1 + 0.5; z < 21.4; z += 0.5)
    pano('der', z - 0.02, z + 0.02, 3.3, HC, X1 + 0.012, 'metal', 0x3a4c62);
  for (const z of [15.6, 18.4, 21.2])
    caja(X1 - 0.18, X1, 0, 3.3, z, z + 0.18, 'metal', 0x2d3136);
  for (let z = 13.6; z < 21.4; z += 0.8)
    caja(0, X1, HC, HC + 0.05, z, z + 0.05, 'metal', 0x3d4f64);

  // rear dark block
  caja(0, X1, 0, 5.6, 21.5, 25, 'liso', 0x3e4349);
  caja(0, X1, 5.6, 5.75, 21.5, 21.62, 'liso', OSC);
  caja(0, X1, 5.6, 5.75, 24.88, 25, 'liso', OSC);
  caja(X1 - 0.12, X1, 5.6, 5.75, 21.62, 24.88, 'liso', OSC);
  caja(0, 0.12, 5.6, 5.75, 21.62, 24.88, 'liso', OSC);
  ventana('der', 22.2, 24.3, 3.4, 4.7, X1, {vidrio: VID, marco: OSC, nx: 3});
  pano('der', 22.1, 24.4, 0.08, 2.7, X1 + 0.015, 'metal', 0x2b2f34);

  // ===== PERIMETER: STONE BASE AND STEEL FENCE =====
  const B = 0.85, F = 3.2;
  caja(0, 5.02, 0, B, 0, 0.22, 'concreto', PIEDRA);
  caja(4.82, 5.02, 0, B, 0.22, 25, 'concreto', PIEDRA);
  // stone courses
  for (const y of [0.28, 0.56]) {
    pano('frente', 0, 5.02, y, y + 0.025, -0.01, 'concreto', 0x56534d);
    pano('der', 0, 25, y, y + 0.025, 5.03, 'concreto', 0x56534d);
  }
  for (const y of [1.05, 2.85]) {
    caja(0, 4.96, y, y + 0.06, 0.09, 0.13, 'metal', REJA);
    caja(4.9, 4.94, y, y + 0.06, 0.13, 24.95, 'metal', REJA);
  }
  for (let i = 0; i < 30; i++) {
    const x = 0.1 + i * 0.165;
    caja(x, x + 0.04, B, F, 0.09, 0.13, 'metal', REJA);
  }
  for (let i = 0; i < 124; i++) {
    const z = 0.25 + i * 0.2;
    caja(4.9, 4.94, B, F, z, z + 0.04, 'metal', REJA);
  }
  for (const x of [2.85, 4.86]) caja(x, x + 0.09, B, 3.75, 0.07, 0.16, 'metal', 0x656c73);
  for (let z = 4; z < 25; z += 3) caja(4.87, 4.96, B, 3.75, z, z + 0.09, 'metal', 0x656c73);
  // security wires
  for (const y of [3.4, 3.6]) {
    caja(0, 4.95, y, y + 0.015, 0.11, 0.125, 'metal', 0x4a4e52);
    caja(4.91, 4.925, y, y + 0.015, 0.12, 22.09, 'metal', 0x4a4e52);
  }

  // ===== TAPERED DARK MESH SCREENS (wider at the top) =====
  // t0,t1: top extents; b0,b1: bottom extents
  function pantalla(cara, b0, b1, t0, t1, h, p, s) {
    const P = (a, y, q) => cara === 'frente' ? [a, y, q] : [q, y, a];
    const L = y => b0 + (t0 - b0) * y / h;
    const R = y => b1 + (t1 - b1) * y / h;
    cuad(P(b0, 0, p), P(b1, 0, p), P(t1, h, p), P(t0, h, p), 'metal', MALLA);
    const q = p + s * 0.012, w = 0.08;
    cuad(P(b0, 0, q), P(b0 + w, 0, q), P(t0 + w, h, q), P(t0, h, q), 'metal', MARCO);
    cuad(P(b1 - w, 0, q), P(b1, 0, q), P(t1, h, q), P(t1 - w, h, q), 'metal', MARCO);
    cuad(P(L(h - w), h - w, q), P(R(h - w), h - w, q), P(t1, h, q), P(t0, h, q), 'metal', MARCO);
    const n = Math.round(h / 0.4);
    for (let i = 1; i < n; i++) {
      const y = i * h / n;
      cuad(P(L(y), y, q), P(R(y), y, q), P(R(y + 0.02), y + 0.02, q), P(L(y + 0.02), y + 0.02, q), 'metal', 0x42474e);
    }
    for (let i = 1; i < 5; i++) {
      const k = i / 5, b = b0 + (b1 - b0) * k, t = t0 + (t1 - t0) * k;
      cuad(P(b, 0, q), P(b + 0.02, 0, q), P(t + 0.02, h, q), P(t, h, q), 'metal', 0x42474e);
    }
  }
  pantalla('frente', 0.02, 1.35, 0.02, 2.55, 6.2, -0.04, -1);
  pantalla('frente', 4.7, 5.05, 4.5, 5.05, 6.2, -0.04, -1);
  pantalla('der', -0.04, 1.9, -0.04, 2.9, 6.2, 5.05, 1);
  pantalla('der', 15.4, 18.6, 14.4, 19.5, 5.6, 5.05, 1);
  // bracing back to the building
  caja(0.05, 0.13, 5.9, 5.98, -0.04, Z0, 'metal', 0x2d3136);
  caja(2.2, 2.28, 5.9, 5.98, -0.04, Z0, 'metal', 0x2d3136);
  caja(X1, 5.05, 5.3, 5.38, 2.55, 3.1, 'metal', 0x2d3136);
  caja(X1 - 0.1, 5.05, 4.75, 4.83, 15.2, 15.28, 'metal', 0x2d3136);
  caja(X1 - 0.1, 5.05, 4.75, 4.83, 18.5, 18.58, 'metal', 0x2d3136);

  // water-drop logo, facing right
  function gota(z, y, s, x) {
    const V = (a, b) => [x, y + b * s, z + a * s];
    cuad(V(0.05, 1), V(-0.3, 0.55), V(-0.42, 0.2), V(-0.08, 0.3), 'liso', 0x2467b5);
    cuad(V(-0.42, 0.2), V(-0.3, -0.12), V(-0.1, 0.05), V(-0.08, 0.3), 'liso', 0x2467b5);
    cuad(V(-0.3, -0.12), V(0, -0.25), V(0.08, 0), V(-0.1, 0.05), 'liso', 0x2a9fc4);
    cuad(V(0, -0.25), V(0.32, -0.08), V(0.18, 0.12), V(0.08, 0), 'liso', 0x6fbf45);
    cuad(V(0.32, -0.08), V(0.42, 0.25), V(0.2, 0.32), V(0.18, 0.12), 'liso', 0x8ccb3f);
    cuad(V(0.42, 0.25), V(0.3, 0.6), V(0.05, 1), V(0.2, 0.32), 'liso', 0x6fbf45);
  }

  // sign on the side-street screen
  gota(17, 3.95, 1.25, 5.075);
  aviso('der', 15.05, 18.95, 2.75, 3.5, 5.075, 'IMPECABLE', {fondo: MALLA, tinta: 0xffffff});
  aviso('der', 15.5, 18.5, 2.1, 2.4, 5.075, 'CUIDAMOS LOS DETALLES', {fondo: MALLA, tinta: 0xe6e9eb});

  // ===== TALL BARRED SIGN SCREEN ON THE LEFT BOUNDARY =====
  const S = 8.6;
  for (let i = 0; i < 16; i++) {
    const z = 0.02 + i * 0.193;
    caja(0.04, 0.1, 0, S, z, z + 0.05, 'metal', 0xb4babe);
  }
  for (const y of [0.9, 3.2, 4.7, 6.3, 8.2])
    caja(0.03, 0.12, y, y + 0.07, 0.02, Z0, 'metal', 0x90979c);
  caja(0.02, 0.14, 0, S, 0, 0.1, 'metal', 0x596067);
  gota(1.75, 7.0, 1.1, 0.135);
  aviso('der', 0.2, 2.9, 5.95, 6.6, 0.13, 'IMPECABLE', {fondo: 0x6b757d, tinta: 0xffffff});
  aviso('der', 0.3, 2.8, 5.45, 5.8, 0.13, 'AUTOLAVADO', {fondo: 0x6b757d, tinta: 0xffffff});
  aviso('der', 0.4, 2.7, 5.1, 5.35, 0.13, 'CUIDAMOS LOS DETALLES', {fondo: 0x6b757d, tinta: 0xffffff});
}
