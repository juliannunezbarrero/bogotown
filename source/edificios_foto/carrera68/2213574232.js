export const medidas = { ancho: 9, fondo: 14.7, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9, D = 14.7;
  const NEGRO = 0x1b1c20, NEGRO2 = 0x26272b, BLANCO = 0xd6d5cf, GRIS = 0x8d8f90;
  const AZUL = 0x2459a6, AZULOSC = 0x173a78, VERDE = 0x6fbf3a;

  // ---------- Volumes ----------
  caja(0, W, 0, 3.0, 0.35, D, 'concreto', 0x2a2b2e);
  caja(0, W, 3.0, 8.5, 0, D, 'liso', NEGRO);
  cuad([0, 3.0, 0], [W, 3.0, 0], [W, 3.0, 0.35], [0, 3.0, 0.35], 'liso', NEGRO);
  // white brick piers at both ends of the ground floor
  caja(0, 0.34, 0, 3.0, 0, 0.35, 'ladrillo', BLANCO);
  caja(8.72, W, 0, 3.0, 0, 0.35, 'ladrillo', BLANCO);
  // white margin beside the billboards
  pano('frente', 0, 0.3, 3.0, 6.2, -0.01, 'ladrillo', BLANCO);

  // ---------- Party walls and back ----------
  pano('izq', 0.02, D, 0, 6.2, -0.0 + 0, 'concreto', 0x9a9892);
  pano('der', 0.02, D, 0, 6.2, W, 'concreto', 0x9a9892);
  pano('fondo', 0, W, 0, 8.5, D, 'concreto', 0xa19e97);
  for (const y of [3.9, 6.6]) {
    for (const x of [1.0, 3.7, 6.4]) {
      ventana('fondo', x, x + 1.6, y, y + 1.2, D - 0.06, {vidrio: 0x39444c, marco: 0x55585a, nx: 2, saliente: 0.05});
      ventana('fondo', x, x + 1.6, y, y + 1.2, D - 0.05, {vidrio: 0x39444c, marco: 0x55585a, nx: 2, saliente: 0.05});
    }
  }
  pano('fondo', 3.9, 5.0, 0, 2.2, D, 'metal', 0x4b4d50);

  // ---------- Parapets and corrugated roof ----------
  caja(0, W, 8.5, 9.32, 0, 0.2, 'liso', NEGRO);
  caja(0, 0.15, 8.5, 9.02, 0.2, D, 'concreto', 0x3a3b3d);
  caja(W - 0.15, W, 8.5, 9.02, 0.2, D, 'concreto', 0x3a3b3d);
  caja(0.15, W - 0.15, 8.5, 8.65, D - 0.15, D, 'concreto', 0x77756f);
  inclinado(0.15, W - 0.15, 8.95, 0.2, 8.56, D - 0.15, 'metal', GRIS);
  for (let i = 0; i < 22; i++) {
    const x = 0.3 + i * 0.39;
    cuad([x, 8.975, 0.2], [x + 0.13, 8.975, 0.2], [x + 0.13, 8.585, D - 0.15], [x, 8.585, D - 0.15], 'metal', 0xa9abab);
  }
  // corrugated metal edge above the phone signs
  caja(0, W, 9.3, 9.36, -0.2, 0.25, 'metal', 0x4a4c4f);
  for (let i = 0; i < 45; i++) {
    const x = 0.03 + i * 0.2;
    caja(x, x + 0.1, 9.35, 9.4, -0.2, 0.25, 'metal', 0x66696b);
  }

  // ---------- Phone number strip ----------
  caja(0.05, 8.95, 8.72, 9.3, -0.14, 0, 'metal', 0x3a3c40);
  aviso('frente', 0.1, 4.4, 8.77, 9.26, -0.15, '316 694 0709 - 601 225 4785', {fondo: 0x25262a, tinta: 0xd8d8d8});
  aviso('frente', 4.44, 8.9, 8.77, 9.26, -0.15, '320 491 7831 - 601 329 0540', {fondo: 0x2b4f8e, tinta: 0xdfe6f0});

  // ---------- Upper black wall ----------
  ventana('frente', 2.95, 4.65, 6.25, 8.15, 0, {vidrio: 0x17191d, marco: 0x222327, grosor: 0.06, saliente: 0.05});
  for (const y of [6.95, 7.65, 8.4]) pano('frente', 0, W, y, y + 0.02, -0.006, 'liso', 0x141518);
  // floodlights over the billboards
  for (const x of [2.55, 6.45]) {
    caja(x - 0.12, x + 0.12, 6.3, 6.5, -0.12, 0, 'metal', 0x4a4b4d);
    caja(x - 0.03, x + 0.03, 6.42, 6.48, -0.75, -0.1, 'metal', 0x77797b);
    caja(x - 0.03, x + 0.03, 6.45, 6.65, -0.75, -0.69, 'metal', 0x77797b);
    caja(x - 0.24, x + 0.24, 6.62, 6.74, -0.9, -0.55, 'metal', 0xb4b6b6);
    cuad([x - 0.24, 6.62, -0.9], [x + 0.24, 6.62, -0.9], [x + 0.24, 6.62, -0.55], [x - 0.24, 6.62, -0.55], 'liso', 0xe4e4dc);
  }

  // ---------- Billboards ----------
  const S = -0.25;
  caja(0.3, 4.55, 3.78, 6.2, S, 0, 'metal', 0xb0b2b3);
  caja(4.6, 8.97, 3.78, 6.2, S, 0, 'metal', 0xb0b2b3);
  // CARPAS FULL
  pano('frente', 0.35, 4.5, 3.83, 6.15, S - 0.01, 'liso', 0x222326);
  aviso('frente', 0.5, 4.35, 5.5, 6.05, S - 0.02, 'CARPAS FULL', {fondo: 0x222326, tinta: 0xe8e8e6});
  aviso('frente', 2.85, 4.3, 5.24, 5.48, S - 0.02, 'De Colombia', {fondo: 0x222326, tinta: 0xd5d5d3});
  aviso('frente', 0.5, 1.95, 4.4, 5.22, S - 0.02, 'CFC', {fondo: 0x222326, tinta: 0x9fd46a});
  aviso('frente', 2.95, 4.4, 4.32, 4.56, S - 0.02, 'ARQUITECTURA TEXTIL', {fondo: 0x222326, tinta: 0xd5d5d3});
  aviso('frente', 0.4, 4.45, 3.87, 4.18, S - 0.02, 'www.carpasfulldecolombia.com', {fondo: 0xb9bab8, tinta: 0x1c1c1e});
  const lz = S - 0.03;
  cuad([1.98, 5.18, lz], [2.1, 5.18, lz], [2.85, 4.42, lz], [2.68, 4.42, lz], 'liso', 0xe8e8e6);
  cuad([1.95, 4.42, lz], [2.1, 4.42, lz], [2.45, 4.86, lz], [2.36, 4.92, lz], 'liso', 0xe8e8e6);
  cuad([2.3, 4.88, lz - 0.01], [2.72, 5.28, lz - 0.01], [2.66, 4.9, lz - 0.01], [2.84, 4.55, lz - 0.01], 'liso', VERDE);

  // INTEC SAFETY
  pano('frente', 4.65, 8.92, 3.83, 6.15, S - 0.01, 'liso', AZUL);
  pano('frente', 4.65, 8.92, 5.45, 5.85, S - 0.014, 'liso', 0x1d4a92);
  pano('frente', 4.65, 8.92, 4.14, 4.6, S - 0.014, 'liso', 0x3f7cc4);
  aviso('frente', 4.72, 5.85, 5.84, 6.1, S - 0.02, 'APROTEC', {fondo: 0xaebfd2, tinta: 0x3a5f94});
  aviso('frente', 6.75, 8.88, 5.86, 6.1, S - 0.02, 'www.intecsafety.com', {fondo: 0x1b3f7c, tinta: 0xf0f2f5});
  const ring = (cx, cy, rx, ry, rx2, ry2, z, color) => {
    const n = 28;
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      cuad([cx + rx * Math.cos(a), cy + ry * Math.sin(a), z],
           [cx + rx * Math.cos(b), cy + ry * Math.sin(b), z],
           [cx + rx2 * Math.cos(b), cy + ry2 * Math.sin(b), z],
           [cx + rx2 * Math.cos(a), cy + ry2 * Math.sin(a), z], 'liso', color);
    }
  };
  ring(6.75, 4.98, 1.5, 0.56, 1.22, 0.4, S - 0.024, 0x15181f);
  ring(6.75, 5.0, 1.42, 0.52, 1.27, 0.42, S - 0.03, 0xc9ced4);
  aviso('frente', 5.75, 7.95, 4.72, 5.52, S - 0.04, 'InTec', {fondo: AZUL, tinta: 0xc4dcf5});
  aviso('frente', 6.85, 8.2, 4.3, 4.64, S - 0.04, 'SAFETY', {fondo: AZULOSC, tinta: 0xffffff});
  aviso('frente', 4.7, 8.87, 3.87, 4.12, S - 0.02, 'Películas de Seguridad - Control Solar - Polarizados', {fondo: 0xc3cad3, tinta: 0x1e2c4a});

  // ---------- Awning ----------
  const yT = 3.76, zT = -0.02, yF = 2.75, zF = -1.3, yB = 2.5;
  const franja = (a, b, c) => {
    cuad([a, yT, zT], [b, yT, zT], [b, yF, zF], [a, yF, zF], 'liso', c);
    cuad([a, yF, zF], [b, yF, zF], [b, yB, zF], [a, yB, zF], 'liso', c);
  };
  const rayas = (a, b, n, c1, c2) => {
    const w = (b - a) / n;
    for (let i = 0; i < n; i++) franja(a + i * w, a + (i + 1) * w, i % 2 ? c2 : c1);
  };
  rayas(0.02, 3.35, 27, 0x3a3937, 0xd9d6cc);
  franja(3.35, 5.45, 0x17181b);
  rayas(5.45, 8.98, 27, 0x2a5db0, 0xe3e7ec);
  for (const [x, c] of [[0.02, 0xbab7ae], [8.98, 0x5c82bd]]) {
    cuad([x, yT, zT], [x, yF, zF], [x, yB, zF], [x, yB, zT], 'liso', c);
  }
  aviso('frente', 3.45, 5.35, 2.53, 2.73, zF - 0.01, 'Av Cra 68 # 67F-12', {fondo: 0x17181b, tinta: 0xf0f0f0});
  // logos printed on the sloping canvas
  const enToldo = (u, t) => [u, yT + (yF - yT) * t + 0.015, zT + (zF - zT) * t - 0.015];
  const parche = (a, b, t0, t1, c) => cuad(enToldo(a, t0), enToldo(b, t0), enToldo(b, t1), enToldo(a, t1), 'liso', c);
  parche(1.15, 1.45, 0.25, 0.65, 0x7f9f95);
  parche(1.52, 1.78, 0.25, 0.65, 0x7f9f95);
  parche(1.85, 2.2, 0.25, 0.65, 0x7f9f95);
  parche(1.15, 2.2, 0.72, 0.84, 0x8d928d);
  parche(6.6, 8.0, 0.25, 0.65, 0x7ea6d8);
  parche(6.75, 7.85, 0.36, 0.54, 0x2f62b0);
  parche(7.2, 8.1, 0.72, 0.84, 0x8fa9cc);

  // ---------- Ground floor ----------
  const G = 0.35;
  pano('frente', 0.34, 8.72, 0, 3.0, G - 0.005, 'liso', NEGRO);
  caja(0.34, 3.05, 0, 0.45, 0.22, G, 'liso', NEGRO2);
  ventana('frente', 0.4, 3.05, 0.45, 2.5, G - 0.01, {vidrio: 0x1d2529, marco: 0x111214, nx: 3, grosor: 0.06});
  aviso('frente', 1.3, 2.2, 1.55, 2.1, G - 0.09, 'CFC', {fondo: 0x1b2023, tinta: 0xe2e6e2});
  cuad([2.25, 1.8, G - 0.09], [2.75, 2.15, G - 0.09], [2.62, 1.82, G - 0.09], [2.78, 1.55, G - 0.09], 'liso', VERDE);
  aviso('frente', 1.2, 2.9, 1.3, 1.5, G - 0.09, 'CARPAS FULL DE COLOMBIA', {fondo: 0x1b2023, tinta: 0xd8dcd8});
  aviso('frente', 1.3, 2.8, 0.95, 1.2, G - 0.09, 'ARQUITECTURA TEXTIL', {fondo: 0x2f6b35, tinta: 0xd8e8d0});
  for (const y of [1.55, 2.05]) pano('frente', 0.5, 1.1, y, y + 0.05, G - 0.09, 'liso', 0xa5a8a8);

  // entrance door
  caja(3.12, 3.85, 0.05, 2.45, 0.28, G, 'metal', 0x25262a);
  for (const y of [1.55, 2.05]) pano('frente', 3.17, 3.8, y, y + 0.05, 0.27, 'metal', 0xa5a8a8);
  caja(3.72, 3.77, 1.0, 1.3, 0.22, 0.28, 'metal', 0xb8babb);

  // white notice wall
  caja(3.92, 5.05, 0.8, 2.7, 0.25, G, 'ladrillo', 0xdcdad4);
  aviso('frente', 3.96, 4.4, 0.86, 1.08, 0.24, '2121', {fondo: 0xdcdad4, tinta: 0x222222});
  for (let i = 0; i < 5; i++) pano('frente', 3.98, 4.32, 1.3 + i * 0.22, 1.42 + i * 0.22, 0.24, 'liso', 0x77797a);

  // dark folding garage door
  caja(5.2, 8.62, 0.04, 2.6, 0.29, G, 'metal', 0x1f2023);
  rejilla(5.24, 8.58, 0.1, 2.55, 4, 2, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.26, 0.29, 'metal', 0x292a2e);
  }, {margenX: 0.03, margenY: 0.03});
  aviso('frente', 5.62, 5.98, 1.18, 1.36, 0.25, 'GARAJE', {fondo: 0xd8d8d4, tinta: 0x333333});
  caja(8.36, 8.44, 1.0, 1.3, 0.2, 0.26, 'metal', 0x8b8d8e);
}
