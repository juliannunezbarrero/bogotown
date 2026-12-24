export const medidas = { ancho: 8.6, fondo: 15.2, alto: 7.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.6, D = 15.1;
  const GRIS = 0x8b95a1, GRIS2 = 0x7b8590, NEGRO = 0x17181b, NEGRO2 = 0x222429;
  const LADO = 0x8a8782, BLANCO = 0xd3d5d4, VID = 0x4a5054, OSC = 0x101215;
  const H1 = 2.68, HR = 5.72, HT = 6.0;

  // ---------- Massing ----------
  // upper storey
  caja(0, W, H1, HR, 0, D, 'liso', GRIS);
  // ground floor: rear body, shop, central pier, door, garage
  caja(0, W, 0, H1, 3.8, D, 'liso', LADO);
  caja(0, 3.2, 0, H1, 0.5, 3.8, 'liso', NEGRO2);
  caja(0, 0.28, 0, H1, 0, 0.5, 'liso', GRIS);
  caja(3.2, 4.3, 0, H1, 0, 3.8, 'liso', GRIS);
  caja(4.3, 5.25, 0, H1, 0.3, 3.8, 'liso', GRIS2);
  caja(5.25, 5.55, 0, H1, 0, 3.8, 'liso', GRIS);
  caja(8.28, W, 0, H1, 0, 3.8, 'liso', GRIS);

  // party walls and back finish
  pano('izq', 0.02, D, 0, HR, 0, 'concreto', LADO);
  pano('der', 0.02, D, 0, HR, W, 'concreto', LADO);
  pano('fondo', 0, W, 0, HR, D + 0.01, 'concreto', 0x9a958c);

  // ---------- Parapets and roof ----------
  caja(0, W, HR, HT, 0, 0.2, 'liso', GRIS);
  caja(0, W, HT - 0.17, HT + 0.05, -0.1, 0.24, 'liso', NEGRO);
  caja(0, 0.15, HR, HT, 0.2, D, 'concreto', LADO);
  caja(W - 0.15, W, HR, HT, 0.2, D, 'concreto', LADO);
  caja(0.15, W - 0.15, HR, HR + 0.12, D - 0.15, D, 'concreto', LADO);
  techo(0.15, W - 0.15, 0.2, D - 0.15, HR + 0.01, 'concreto', 0x77756f);
  inclinado(0.15, W - 0.15, HR + 0.2, 0.2, HR + 0.05, D - 0.15, 'metal', 0x8d8f8e);
  for (let i = 1; i < 12; i++) {
    const x = 0.15 + i * (W - 0.3) / 12;
    inclinado(x - 0.03, x + 0.03, HR + 0.225, 0.2, HR + 0.075, D - 0.15, 'metal', 0x747675);
  }
  // column stubs with exposed starter bars
  for (const cx of [4.3, 5.4, 7.6]) {
    caja(cx - 0.14, cx + 0.14, HR, 6.1, 5.0, 5.28, 'concreto', 0x8b867d);
    for (const dx of [-0.1, 0.08]) for (const dz of [0.03, 0.22]) {
      caja(cx + dx, cx + dx + 0.025, 6.05, 7.0, 5.0 + dz, 5.025 + dz, 'metal', 0x3b302b);
    }
  }

  // ---------- Upper windows ----------
  const vent = [[0.62, 2.88], [3.36, 5.42], [5.95, 8.12]];
  for (const [a, b] of vent) {
    const y0 = 4.08, y1 = 5.42, w = b - a;
    ventana('frente', a, b, y0, y1, 0, {vidrio: VID, marco: NEGRO, grosor: 0.13, saliente: 0.1});
    for (const f of [0.25, 0.75]) {
      const m = a + w * f;
      caja(m - 0.025, m + 0.025, y0 + 0.1, y1 - 0.1, -0.06, 0, 'metal', NEGRO);
    }
    caja(a - 0.06, b + 0.06, y0 - 0.07, y0 + 0.02, -0.16, 0, 'liso', NEGRO);
  }

  // ---------- Shop sign ----------
  caja(0, 3.18, 2.92, 3.93, -0.16, 0, 'liso', NEGRO);
  aviso('frente', 0.12, 3.08, 2.96, 3.16, -0.175, 'LAVADO DETALLADO Y ACCESORIOS', {fondo: NEGRO, tinta: 0xe6e8ea});
  aviso('frente', 1.0, 2.6, 3.2, 3.42, -0.175, 'PERFORMANCE', {fondo: NEGRO, tinta: 0xdfe4ee});
  // double-P logo: white and blue strokes, with tricolour bars
  const zl0 = -0.21, zl1 = -0.15;
  const letraP = (x, c) => {
    caja(x, x + 0.11, 3.44, 3.98, zl0, zl1, 'liso', c);
    caja(x + 0.11, x + 0.46, 3.88, 3.98, zl0, zl1, 'liso', c);
    caja(x + 0.11, x + 0.46, 3.63, 3.72, zl0, zl1, 'liso', c);
    caja(x + 0.37, x + 0.46, 3.72, 3.88, zl0, zl1, 'liso', c);
  };
  letraP(0.78, 0x3458c4);
  letraP(1.32, 0xf0f2f5);
  caja(1.86, 2.13, 3.5, 3.56, zl0, zl1, 'liso', 0x58a6dc);
  caja(2.13, 2.4, 3.5, 3.56, zl0, zl1, 'liso', 0x2a3f9c);
  caja(2.4, 2.67, 3.5, 3.56, zl0, zl1, 'liso', 0xc5342f);

  // ---------- Shopfront ----------
  caja(0.28, 3.2, 2.52, H1, -0.03, 0.5, 'liso', NEGRO);
  caja(0.28, 0.36, 0, 2.52, -0.03, 0.5, 'liso', NEGRO);
  caja(3.12, 3.2, 0, 2.52, -0.03, 0.5, 'liso', NEGRO);
  ventana('frente', 0.36, 1.75, 0.95, 2.5, 0.5, {vidrio: 0x23282d, marco: NEGRO, nx: 2});
  ventana('frente', 1.75, 3.12, 0.04, 2.5, 0.5, {vidrio: 0x1b1f23, marco: NEGRO, nx: 2});
  caja(0.36, 1.75, 0, 0.95, 0.4, 0.5, 'liso', 0x3a3d3b);
  for (let i = 0; i < 9; i++) {
    const x = 0.4 + i * 0.15;
    caja(x, x + 0.09, 0.03, 0.92, 0.37, 0.4, 'liso', 0x4b4f4c);
  }
  // blue poster on the glass
  aviso('frente', 0.5, 0.98, 1.35, 1.95, 0.42, 'PP', {fondo: 0x2f62b5, tinta: 0xffffff});
  aviso('frente', 1.5, 1.95, 2.7, 2.88, -0.015, '26-20', {fondo: GRIS2, tinta: 0x1b1c1e});

  // ---------- Notice board and door ----------
  caja(3.43, 4.08, 1.55, 2.28, -0.06, 0, 'liso', NEGRO);
  pano('frente', 3.49, 4.02, 1.61, 2.22, -0.065, 'vidrio', 0x30353a);
  caja(4.24, 4.32, 0, 2.5, -0.04, 0.3, 'liso', NEGRO);
  caja(5.23, 5.31, 0, 2.5, -0.04, 0.3, 'liso', NEGRO);
  caja(4.24, 5.31, 2.42, 2.52, -0.04, 0.3, 'liso', NEGRO);
  caja(4.3, 5.25, 0, 2.42, 0.24, 0.3, 'metal', NEGRO2);
  for (let i = 0; i < 6; i++) {
    const x = 4.42 + i * 0.13;
    caja(x, x + 0.035, 0.15, 2.3, 0.2, 0.24, 'metal', 0x34373b);
  }
  caja(5.08, 5.13, 0.95, 1.2, 0.17, 0.24, 'metal', 0xa5a7a9);

  // ---------- Garage: real recess ----------
  caja(5.5, 8.33, 2.47, 2.72, -0.05, 0.2, 'liso', NEGRO);
  caja(5.5, 5.6, 0, 2.47, -0.04, 0.16, 'liso', NEGRO);
  caja(8.23, 8.33, 0, 2.47, -0.04, 0.16, 'liso', NEGRO);
  pano('der', 0.18, 3.78, 0, H1, 5.56, 'liso', BLANCO);
  pano('izq', 0.18, 3.78, 0, H1, 8.27, 'liso', 0xa9acad);
  pano('frente', 5.55, 8.28, 0, H1, 3.78, 'liso', OSC);
  techo(5.55, 8.28, 0, 3.8, 0.02, 'concreto', 0x68676a);
  // rolled shutter housing
  caja(5.6, 8.23, 2.22, 2.47, 0.16, 0.45, 'metal', 0x2b2d30);
  aviso('frente', 6.65, 7.15, 2.75, 2.91, -0.015, '26-24', {fondo: GRIS2, tinta: 0x1b1c1e});

  // facade plinth
  caja(3.2, 4.24, 0, 0.18, -0.03, 0, 'concreto', 0x666a6e);

  // ---------- Back facade (inferred) ----------
  for (const [a, b] of [[0.9, 2.5], [3.5, 5.1], [6.1, 7.7]]) {
    ventana('fondo', a, b, 3.95, 5.15, D + 0.01, {vidrio: VID, marco: NEGRO2, nx: 2});
  }
  ventana('fondo', 0.9, 2.5, 1.0, 2.2, D + 0.01, {vidrio: VID, marco: NEGRO2, nx: 2});
  ventana('fondo', 6.1, 7.7, 1.0, 2.2, D + 0.01, {vidrio: VID, marco: NEGRO2, nx: 2});
  caja(3.85, 4.8, 0, 2.15, D - 0.02, D + 0.05, 'metal', 0x4a4d50);
}
