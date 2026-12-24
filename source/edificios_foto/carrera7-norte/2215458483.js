export const medidas = { ancho: 10, fondo: 12.3, alto: 8.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x5f8038, VERDE2 = 0x477a3c, DURAZNO = 0xc99f7c, BLANCO = 0xd6d8d8;
  const LADR = 0xa8674a, NEGRO = 0x25262a, VID = 0x59646b, AZUL = 0x20263c;
  const TEJA = 0x6a6460, MARRON = 0x4a3029;
  const F2 = 0.5, F3 = 0.2; // wall planes: lower floors / projecting top floor
  const yTecho = z => 8.05 - (z + 0.15) * 0.0476;

  // ---------- main volumes (L-shaped plan, brick party walls) ----------
  caja(0, 6, 0, 7.4, 0.6, 12.1, 'ladrillo', LADR);
  caja(6, 10, 0, 7.4, 0.6, 9.2, 'ladrillo', LADR);
  caja(0, 10, 0, 5.35, F2, 0.62, 'concreto', VERDE2);
  caja(0, 10, 5.3, 7.95, F3, 0.62, 'concreto', VERDE);
  // top of the walls up to the sloped roof
  const remate = (x, z0, z1) => cuad([x, 7.38, z0], [x, 7.38, z1], [x, yTecho(z1), z1], [x, yTecho(z0), z0], 'ladrillo', LADR);
  remate(0.01, 0.6, 12.1);
  remate(9.99, 0.6, 9.2);
  remate(5.99, 9.2, 12.1);
  cuad([0, 7.38, 12.1], [6, 7.38, 12.1], [6, yTecho(12.1), 12.1], [0, yTecho(12.1), 12.1], 'ladrillo', LADR);
  cuad([6, 7.38, 9.2], [10, 7.38, 9.2], [10, yTecho(9.2), 9.2], [6, yTecho(9.2), 9.2], 'ladrillo', LADR);

  // ---------- corrugated main roof ----------
  const n = 60, w = 10 / n;
  for (let i = 0; i < n; i++) {
    const x0 = i * w, x1 = x0 + w;
    const h0 = i % 2 ? 0.05 : 0, h1 = i % 2 ? 0 : 0.05;
    const zf = x1 <= 6.001 ? 12.15 : 9.25;
    cuad([x0, yTecho(-0.15) + h0, -0.15], [x1, yTecho(-0.15) + h1, -0.15],
         [x1, yTecho(zf) + h1, zf], [x0, yTecho(zf) + h0, zf], 'metal', i % 7 === 3 ? 0x7b5a49 : TEJA);
  }
  caja(0, 10, 7.86, 8.03, -0.14, 0.22, 'liso', MARRON);
  // loose sheets and timber on the roof
  caja(4.5, 6.2, 8.0, 8.14, 0.1, 1.2, 'metal', 0x37332f);
  caja(4.8, 5.7, 8.12, 8.22, 0.2, 1.0, 'metal', 0x4a4038);
  caja(5.8, 6.4, 8.0, 8.2, 0.3, 0.8, 'liso', 0x5b3429);
  caja(0.3, 1.3, 7.98, 8.12, 0.2, 1.3, 'metal', 0x7a7068);
  caja(8.8, 9.7, 7.98, 8.13, 0.1, 0.9, 'metal', 0x3a3a3c);

  // ---------- peach pilasters ----------
  const pilares = [[0, 0.28], [2.76, 3.0], [5.95, 6.25], [9.68, 10]];
  for (const [a, b] of pilares) {
    caja(a, b, 5.27, 7.9, F3 - 0.05, F3 + 0.05, 'concreto', DURAZNO);
    caja(a, b, 0, 5.3, F2 - 0.05, F2 + 0.05, 'concreto', DURAZNO);
  }

  // ---------- windows ----------
  const win = (a0, a1, y0, y1, p, nx, borde) => {
    if (borde) caja(a0 - 0.13, a1 + 0.13, y0 - 0.13, y1 + 0.1, p - 0.05, p + 0.02, 'liso', BLANCO);
    ventana('frente', a0, a1, y0, y1, borde ? p - 0.05 : p, { vidrio: VID, marco: NEGRO, grosor: 0.06, nx: nx, ny: 1 });
  };
  // third floor
  win(0.85, 2.7, 6.55, 7.75, F3, 3, false);
  caja(3.02, 5.93, 6.4, 6.5, F3 - 0.06, F3 + 0.02, 'liso', BLANCO);
  win(3.08, 5.88, 6.5, 7.78, F3, 4, false);
  win(6.65, 7.95, 6.4, 7.7, F3, 2, true);
  win(8.55, 9.5, 6.6, 7.7, F3, 2, true);
  // open casement leaf
  cuad([6.68, 6.45, 0.12], [6.5, 6.45, -0.3], [6.5, 7.6, -0.3], [6.68, 7.6, 0.12], 'vidrio', 0x3c454a);
  // second floor
  win(0.95, 2.35, 3.65, 4.95, F2, 3, true);
  win(3.6, 5.45, 3.65, 4.95, F2, 3, true);
  win(6.6, 7.95, 3.6, 4.95, F2, 3, true);
  win(9.05, 9.5, 3.75, 4.95, F2, 1, true);
  for (let i = 1; i < 9; i++) {
    const y = 3.75 + i * 1.2 / 9;
    pano('frente', 9.1, 9.45, y, y + 0.025, F2 - 0.12, 'metal', NEGRO);
  }
  // small vent on the top floor
  caja(7.65, 7.87, 5.72, 5.88, F3 - 0.03, F3 + 0.02, 'liso', 0x3b2b20);

  // ---------- downpipe ----------
  caja(9.76, 9.88, 5.3, 7.88, 0.04, 0.16, 'liso', 0xcfa3a0);
  caja(9.76, 9.88, 5.2, 5.32, 0.04, 0.46, 'liso', 0xcfa3a0);
  caja(9.76, 9.88, 3.1, 5.3, 0.34, 0.46, 'liso', 0xcfa3a0);

  // ---------- satellite dish ----------
  caja(5.68, 5.73, 3.5, 4.9, 0.4, 0.45, 'metal', NEGRO);
  caja(5.68, 5.73, 4.72, 4.77, 0.05, 0.52, 'metal', NEGRO);
  {
    const cx = 5.7, cy = 4.78, r = 0.32, k = 0.133;
    const P = (dx, dy) => [cx + dx, cy + dy, 0.06 + dy * 0.3];
    cuad(P(-k, -r), P(k, -r), P(r, -k), P(-r, -k), 'liso', 0xc9c6bd);
    cuad(P(-r, -k), P(r, -k), P(r, k), P(-r, k), 'liso', 0xc9c6bd);
    cuad(P(-r, k), P(r, k), P(k, r), P(-k, r), 'liso', 0xc9c6bd);
  }

  // ---------- ground floor behind the porch ----------
  win(0.6, 2.5, 0.95, 2.35, F2, 4, false);
  for (let i = 0; i <= 12; i++) {
    const x = 0.6 + i * 1.9 / 12;
    pano('frente', x - 0.012, x + 0.012, 0.95, 2.35, F2 - 0.09, 'metal', NEGRO);
  }
  caja(3.15, 4.05, 0, 2.3, F2 - 0.05, F2 + 0.02, 'metal', 0x2b2f30);
  // roller shutter
  caja(4.3, 5.9, 0, 2.5, F2 - 0.04, F2 + 0.02, 'metal', 0x77797c);
  for (let i = 0; i < 20; i++) {
    pano('frente', 4.3, 5.9, 0.08 + i * 0.12, 0.115 + i * 0.12, F2 - 0.05, 'metal', 0x54565a);
  }
  win(6.6, 8.0, 1.05, 2.2, F2, 3, false);
  caja(8.5, 9.4, 0, 2.2, F2 - 0.05, F2 + 0.02, 'metal', 0x34393a);

  // ---------- enclosed porch ----------
  const Z0 = -1.4;
  caja(0, 8.2, 0, 0.75, Z0, Z0 + 0.14, 'concreto', BLANCO);
  caja(0, 0.14, 0, 0.75, Z0, F2, 'concreto', BLANCO);
  caja(4.5, 4.95, 0, 2.68, Z0 - 0.04, Z0 + 0.36, 'concreto', 0xdadcde);
  caja(8.2, 8.42, 0, 2.7, Z0, Z0 + 0.3, 'concreto', 0xa9aaa6);
  caja(9.5, 9.95, 0, 2.7, Z0, Z0 + 0.3, 'concreto', 0xd2d4d4);
  caja(9.8, 9.95, 0, 2.7, Z0 + 0.3, F2, 'concreto', 0xbfc1bf);
  // mesh and dark blue steel frame
  baranda('frente', 0.05, 4.5, 0.75, Z0 + 0.07, { alto: 1.85, color: NEGRO, cada: 0.13 });
  baranda('frente', 4.95, 8.2, 0.75, Z0 + 0.07, { alto: 1.85, color: AZUL, cada: 0.13 });
  baranda('izq', Z0 + 0.1, F2, 0.75, 0.07, { alto: 1.85, color: NEGRO, cada: 0.15 });
  for (const x of [0.02, 1.7, 6.45, 7.3]) {
    caja(x, x + 0.06, 0.7, 2.68, Z0 + 0.03, Z0 + 0.1, 'metal', AZUL);
  }
  caja(0, 4.5, 1.55, 1.61, Z0 + 0.02, Z0 + 0.1, 'metal', 0x7c3a38);
  caja(4.95, 8.2, 1.55, 1.62, Z0 + 0.02, Z0 + 0.1, 'metal', AZUL);
  for (let i = 1; i < 7; i++) {
    const y = 0.75 + i * 0.27;
    pano('frente', 0.05, 4.5, y, y + 0.015, Z0 + 0.05, 'metal', NEGRO);
    pano('frente', 4.95, 8.2, y, y + 0.015, Z0 + 0.05, 'metal', AZUL);
  }
  // sheet-metal lower panels on the left bay
  caja(0.05, 1.7, 0.74, 1.56, Z0 + 0.04, Z0 + 0.1, 'metal', 0x77787a);
  caja(1.76, 4.5, 0.74, 1.3, Z0 + 0.08, Z0 + 0.12, 'metal', 0x65676a);
  // beams and corrugated canopy
  caja(0, 10, 2.62, 2.73, Z0, Z0 + 0.1, 'metal', 0x2a2625);
  for (const x of [0.03, 2.4, 4.65, 7.0, 8.25, 9.8]) {
    cuad([x, 2.66, Z0], [x, 3.14, F2], [x, 3.22, F2], [x, 2.75, Z0], 'metal', 0x2a2625);
  }
  const m = 70, v = 10 / m;
  for (let i = 0; i < m; i++) {
    const x0 = i * v, x1 = x0 + v;
    const h0 = i % 2 ? 0.05 : 0, h1 = i % 2 ? 0 : 0.05;
    const c = x0 > 8.3 ? 0x989895 : (i % 9 < 2 ? 0x5b5350 : 0x48423f);
    cuad([x0, 2.74 + h0, -1.48], [x1, 2.74 + h1, -1.48],
         [x1, 3.22 + h1, F2], [x0, 3.22 + h0, F2], 'metal', c);
  }
  // green and orange pennants
  for (let i = 0; i < 36; i++) {
    const x = 0.1 + i * 0.225;
    cuad([x, 2.64, Z0 - 0.05], [x + 0.2, 2.64, Z0 - 0.05],
         [x + 0.11, 2.4, Z0 - 0.05], [x + 0.09, 2.4, Z0 - 0.05], 'liso', i % 2 ? 0xc65332 : 0x83a83a);
  }
  caja(0, 8.2, 2.62, 2.66, Z0 - 0.06, Z0 + 0.02, 'metal', 0x2a2625);

  // ---------- back facades (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const y = 1.0 + f * 2.5;
    const o = { vidrio: VID, marco: NEGRO, nx: 2 };
    ventana('fondo', 0.9, 2.3, y, y + 1.2, 12.1, o);
    ventana('fondo', 3.6, 5.0, y, y + 1.2, 12.1, o);
    ventana('fondo', 7.2, 8.7, y, y + 1.2, 9.2, o);
  }
  // exposed concrete slab edges at the back
  for (const y of [2.8, 5.3]) {
    caja(0, 6, y, y + 0.2, 12.08, 12.13, 'concreto', 0x9a958c);
    caja(6, 10, y, y + 0.2, 9.18, 9.23, 'concreto', 0x9a958c);
  }
}
