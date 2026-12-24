export const medidas = { ancho: 8.1, fondo: 12.8, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2f33, NEGRO2 = 0x202326, GRIS = 0x6f777b, LADR = 0x9a6650, LADR2 = 0xa3654a;
  const OLIVA = 0x77733c, CONC = 0x9b968a, MARCO = 0xc9cdcf, VID = 0x4c6884, OSC = 0x1f262b;
  const L = 0.12, G = 0.65, R = 8.1, F = 7.4, H1 = 3.12, H = 6.9, T = 6.4;

  // ---------- Ground floor volumes ----------
  caja(1.05, R, 0, H1, 0.8, 3.9, 'liso', 0x35383a);
  caja(G, R, 0, H1, 3.9, F, 'liso', NEGRO);
  // columns
  caja(G, 1.15, 0, H1, 0.1, 0.8, 'concreto', CONC);
  caja(3.6, 4.15, 0, H1, 0.1, 0.8, 'concreto', CONC);
  caja(7.45, R, 0, H1, 0.1, 0.8, 'concreto', CONC);
  caja(G, 1.05, 0, H1, 3.65, 3.9, 'liso', OLIVA);

  // ---------- Upper floor volumes ----------
  caja(L, R, H1, T, 0.15, 4.3, 'ladrillo', LADR);
  caja(L, R, H1, T, 4.3, F, 'liso', GRIS);
  caja(L, R, H1, H, 0, 0.18, 'liso', NEGRO);
  cuad([L, H1 - 0.01, 0], [R, H1 - 0.01, 0], [R, H1 - 0.01, F], [L, H1 - 0.01, F], 'liso', 0x77766f);
  // parapets
  caja(L, L + 0.15, T, H, 0.18, 4.3, 'ladrillo', LADR);
  caja(L, L + 0.15, T, H, 4.3, F, 'liso', GRIS);
  caja(R - 0.15, R, T, H, 0.18, F, 'ladrillo', LADR2);
  caja(L + 0.15, R - 0.15, T, H, F - 0.15, F, 'ladrillo', LADR2);
  techo(L + 0.15, R - 0.15, 0.18, F - 0.15, T + 0.01, 'concreto', 0x85827b);
  // brick party walls on right and back
  pano('fondo', L, R, 2.9, H, F + 0.01, 'ladrillo', LADR2);

  // ---------- Main facade, upper floor ----------
  for (let i = 1; i < 6; i++) {
    const y = H1 + i * 0.63;
    pano('frente', L, R, y, y + 0.02, -0.006, 'liso', 0x1b1e21);
  }
  caja(L, R, H - 0.07, H + 0.02, -0.04, 0.2, 'metal', NEGRO2);
  caja(L, L + 0.12, H1, H, -0.04, 0, 'liso', NEGRO2);
  caja(7.5, R, H1, H, -0.06, 0, 'liso', 0x30353a);
  const ventanaFrente = (a, b) => {
    ventana('frente', a, b, 4.4, 5.52, 0, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    ventana('frente', a, b, 3.9, 4.4, 0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    caja(a - 0.05, b + 0.05, 3.83, 3.9, -0.09, 0, 'concreto', 0x8b8d8c);
  };
  ventanaFrente(0.95, 3.25);
  ventanaFrente(4.55, 7.0);

  // Mobil / Max Oil light box
  caja(2.4, 5.5, 5.64, 6.78, -0.3, 0, 'liso', 0xd9dbd8);
  aviso('frente', 2.46, 3.72, 5.8, 6.68, -0.31, 'Mobil', {fondo: 0xe6e8e8, tinta: 0x24479b});
  aviso('frente', 3.74, 5.44, 5.8, 6.68, -0.31, 'Max Oil', {fondo: 0x2450a4, tinta: 0xffffff});

  // ---------- Metal canopy with braces ----------
  caja(L, R, 3.14, 3.18, -1.3, 0, 'metal', 0x4b4e4f);
  caja(L, R, 3.08, 3.24, -1.36, -1.28, 'metal', NEGRO2);
  for (let i = 0; i <= 10; i++) {
    const x = L + i * (R - L - 0.05) / 10;
    caja(x, x + 0.05, 3.08, 3.22, -1.3, 0, 'metal', NEGRO2);
  }
  caja(L, R, 3.18, 3.23, -0.68, -0.62, 'metal', NEGRO2);
  for (const x of [0.9, 3.88, 7.75]) {
    cuad([x - 0.03, 1.85, 0.1], [x + 0.03, 1.85, 0.1], [x + 0.03, 3.1, -1.28], [x - 0.03, 3.1, -1.28], 'metal', 0x151719);
    cuad([x, 1.81, 0.1], [x, 1.89, 0.1], [x, 3.14, -1.28], [x, 3.06, -1.28], 'metal', 0x151719);
  }
  caja(2.2, 3.3, 3.03, 3.09, -0.75, -0.6, 'liso', 0xe8e8df);
  caja(5.2, 6.3, 3.03, 3.09, -0.75, -0.6, 'liso', 0xe8e8df);

  // ---------- Main facade, ground floor ----------
  const bahia = (a, b, n) => {
    caja(a, b, 2.72, H1, 0.2, 0.8, 'liso', OLIVA);
    caja(a, b, 2.42, 2.72, 0.3, 0.8, 'metal', 0x8d8f89);
    for (let k = 1; k < 4; k++) pano('frente', a, b, 2.42 + k * 0.075, 2.435 + k * 0.075, 0.29, 'metal', 0x5f615d);
    ventana('frente', a, b, 0.05, 2.42, 0.8, {vidrio: OSC, marco: 0x44483f, nx: n, ny: 1});
    // guides of the rolling shutter
    caja(a, a + 0.07, 0, 2.42, 0.35, 0.45, 'metal', OLIVA);
    caja(b - 0.07, b, 0, 2.42, 0.35, 0.45, 'metal', OLIVA);
  };
  bahia(1.15, 3.6, 3);
  bahia(4.15, 7.45, 4);
  aviso('frente', 2.1, 2.75, 1.98, 2.32, 0.72, 'BEG', {fondo: 0x7d2422, tinta: 0xf0e6dc});
  aviso('frente', 4.95, 6.6, 2.1, 2.85, 0.19, 'Mobil 1', {fondo: 0x3a4552, tinta: 0xe2e5ea});
  // shelving and merchandise panels seen in the bays
  const prod = [0x8d2f2b, 0x2f568d, 0xb59a3a, 0x5b6468, 0x3e7b55];
  rejilla(1.25, 2.0, 0.5, 1.9, 3, 5, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.72, 'liso', prod[(i * 2 + j) % 5]);
  }, {margenX: 0.03, margenY: 0.05});
  rejilla(6.3, 7.3, 0.5, 1.7, 4, 4, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.72, 'liso', prod[(i + j * 3) % 5]);
  }, {margenX: 0.03, margenY: 0.05});
  // small signs on the columns
  aviso('frente', 0.98, 1.13, 0.9, 1.7, 0.08, 'MOTOS', {fondo: 0x1f7f78, tinta: 0xffffff});
  pano('frente', 3.7, 4.05, 1.35, 1.95, 0.085, 'liso', 0xe4e6e0);
  pano('frente', 3.7, 4.05, 1.35, 1.52, 0.08, 'liso', 0x3b8a4c);
  aviso('frente', 7.55, 7.95, 0.6, 2.1, 0.08, 'Mobil', {fondo: 0x4b80a8, tinta: 0xffffff});

  // ---------- Left side, upper floor ----------
  ventana('izq', 1.75, 3.35, 4.2, 5.65, L, {vidrio: VID, marco: 0xb9bfc2, nx: 2, ny: 1});
  caja(L - 0.08, L, 4.12, 4.2, 1.7, 3.4, 'concreto', 0x8f8a80);
  ventana('izq', 4.5, 6.95, 3.88, 5.55, L, {vidrio: VID, marco: 0xb9bfc2, nx: 3, ny: 1});
  caja(L - 0.08, L, 3.8, 3.88, 4.45, 7.0, 'concreto', 0x8f8a80);
  caja(L - 0.03, L + 0.17, H, H + 0.05, 0.18, F, 'concreto', 0x77736b);

  // ---------- Left side, ground floor ----------
  caja(G + 0.05, 1.05, 2.72, H1, 0.8, 3.65, 'liso', OLIVA);
  caja(G + 0.12, 1.05, 2.45, 2.72, 0.8, 3.65, 'metal', 0x8d8f89);
  ventana('izq', 0.8, 3.65, 0.05, 2.45, 1.05, {vidrio: OSC, marco: 0x55583f, nx: 3, ny: 1});
  // display cabinets
  caja(0.8, 1.05, 0, 0.3, 1.0, 3.55, 'metal', 0xa8aca9);
  ventana('izq', 1.0, 2.2, 0.3, 1.45, 0.95, {vidrio: 0x51636b, marco: 0xc0c4c2, nx: 2, ny: 3});
  ventana('izq', 2.35, 3.55, 0.3, 1.45, 0.95, {vidrio: 0x51636b, marco: 0xc0c4c2, nx: 2, ny: 3});
  aviso('izq', 1.5, 2.7, 1.75, 2.3, 0.97, 'LUBRICANTES', {fondo: 0x2d3033, tinta: 0xe5d37a});
  // Shell and notices on the corner column
  aviso('izq', 0.18, 0.72, 1.95, 2.42, G - 0.02, 'Shell', {fondo: 0xe6bd2c, tinta: 0xb8322a});
  pano('izq', 0.24, 0.66, 1.35, 1.85, G - 0.02, 'liso', 0xdadcd8);
  pano('izq', 0.24, 0.66, 1.6, 1.72, G - 0.03, 'liso', 0xb0352f);
  // Mobil poster
  caja(G - 0.05, G, 1.95, 3.0, 4.05, 5.0, 'liso', 0x1b1d22);
  aviso('izq', 4.1, 4.95, 2.62, 2.95, G - 0.06, 'Mobil', {fondo: 0x7e2029, tinta: 0xffffff});
  rejilla(4.12, 4.93, 2.05, 2.55, 4, 2, (a0, a1, y0, y1, i, j) => {
    pano('izq', a0, a1, y0, y1, G - 0.06, 'liso', [0x9b3434, 0x486f98, 0xa8a9a7][(i + j) % 3]);
  }, {margenX: 0.03, margenY: 0.04});

  // white doors, barred windows and curved awnings along the side street
  const puerta = (a, b) => {
    caja(G - 0.05, G, 0, 2.05, a, b, 'metal', 0xd5d7d4);
    ventana('izq', a + 0.12, b - 0.12, 1.05, 1.9, G - 0.05, {vidrio: 0x6d7a80, marco: 0xe0e2df, grosor: 0.04, saliente: 0.03, nx: 2, ny: 3});
    pano('izq', a + 0.12, b - 0.12, 0.15, 0.9, G - 0.06, 'metal', 0xbfc2bf);
  };
  const reja = (a, b, y0, y1) =>
    ventana('izq', a, b, y0, y1, G, {vidrio: 0x59666c, marco: 0xdcdedb, grosor: 0.05, nx: 4, ny: 4});
  const toldo = (a, b, y) => {
    const xs = [G, G - 0.25, G - 0.45, G - 0.55], ys = [y + 0.24, y + 0.2, y + 0.1, y - 0.04];
    for (let i = 0; i < 3; i++)
      cuad([xs[i], ys[i], a], [xs[i], ys[i], b], [xs[i + 1], ys[i + 1], b], [xs[i + 1], ys[i + 1], a], 'metal', 0x92999b);
    for (const z of [a, b]) {
      cuad([xs[0], ys[0], z], [xs[1], ys[1], z], [xs[2], ys[2], z], [xs[3], ys[3], z], 'metal', 0x50585b);
      cuad([G, y - 0.04, z], [G, y, z], [xs[3], y, z], [xs[3], y - 0.04, z], 'metal', 0x3c4143);
    }
  };
  puerta(4.35, 5.2);
  reja(5.85, 6.85, 0.75, 2.0);
  toldo(4.2, 5.45, 2.1 - 0.02);
  toldo(5.65, 7.05, 2.08);
  pano('izq', 3.9, F, 0, 0.22, G - 0.012, 'liso', 0x5e4038);

  // ---------- Low rear volume ----------
  caja(G, R, 0, 2.75, F, 12.7, 'liso', NEGRO);
  pano('izq', F, 12.7, 0, 0.25, G - 0.012, 'liso', 0x6b4337);
  techo(G, R, F, 12.7, 2.76, 'concreto', 0x807a70);
  // clay tile coping
  caja(G - 0.12, G + 0.3, 2.75, 2.83, F, 12.7, 'ladrillo', 0x8b4e39);
  for (let i = 0; i < 24; i++) {
    const z = F + 0.02 + i * 0.22;
    caja(G - 0.17, G + 0.3, 2.8, 2.89, z, z + 0.12, 'ladrillo', 0xa05c43);
  }
  puerta(8.5, 9.35);
  reja(10.3, 11.5, 0.95, 2.0);
  toldo(8.3, 9.75, 2.12);
  toldo(10.05, 11.75, 2.12);
  // rear face: inferred
  pano('fondo', G, R, 0, 2.75, 12.71, 'ladrillo', LADR2);
  ventana('fondo', 1.7, 2.9, 3.95, 5.3, F + 0.01, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('fondo', 5.2, 6.4, 3.95, 5.3, F + 0.01, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- Roof elements ----------
  // exposed beams over the left parapet
  for (let i = 0; i < 4; i++) {
    const z = 3.7 + i * 0.75;
    caja(0.14, 2.3, 7.08, 7.16, z, z + 0.09, 'metal', 0x4d5a4e);
  }
  for (const x of [0.16, 2.1]) {
    caja(x, x + 0.08, 7.0, 7.08, 3.6, 6.2, 'metal', 0x4d5a4e);
    caja(x, x + 0.08, T, 7.08, 3.7, 3.78, 'metal', 0x4d5a4e);
    caja(x, x + 0.08, T, 7.08, 5.95, 6.03, 'metal', 0x4d5a4e);
  }
  // green water tank
  caja(4.5, 5.5, T, 7.05, 1.9, 2.9, 'liso', 0x486552);
  caja(4.65, 5.35, 7.05, 7.17, 2.05, 2.75, 'liso', 0x3c5746);
  // Colombian flag at the corner
  caja(0.4, 0.44, T, 8.58, 0.4, 0.44, 'metal', 0xb0b0a8);
  cuad([0.42, 8.5, 0.42], [0.42, 6.95, 0.42], [0.2, 6.98, 0.78], [0.3, 7.6, 0.62], 'liso', 0xd3b52c);
  cuad([0.42, 7.9, 0.42], [0.42, 6.95, 0.42], [0.62, 6.95, 0.3], [0.56, 7.4, 0.34], 'liso', 0x2c4684);
  cuad([0.42, 7.4, 0.42], [0.42, 6.93, 0.42], [0.74, 6.93, 0.25], [0.66, 7.2, 0.28], 'liso', 0xa33434);
}
