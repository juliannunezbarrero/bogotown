export const medidas = { ancho: 20.0, fondo: 28.1, alto: 21.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xc4ae8a, PIZ = 0x474d53, NEGRO = 0x17181b, ORO = 0xb5935a;
  const ACERO = 0xb4b9bd, OSC = 0x22252a, VID = 0x71828e, CONC = 0xa9a59b;
  const TP = [0xb99a6e, 0xd0bea0, 0xc9b08a, 0xb8a78c, 0xcdb58c];
  const TZ = [0x3b4147, 0x535a61, 0x434a50, 0x5c6368];
  const H = 17;

  // Irregular cladding: only some tiles are drawn over the base colour
  function piel(cara, a0, a1, y0, y1, p, w, h, tonos, salto) {
    const nx = Math.max(1, Math.round((a1 - a0) / w));
    const ny = Math.max(1, Math.round((y1 - y0) / h));
    const dx = (a1 - a0) / nx, dy = (y1 - y0) / ny;
    const s = (cara === 'frente' || cara === 'izq') ? -0.012 : 0.012;
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
      const k = (i * 7 + j * 13 + i * j * 5 + (j * j) % 11) % 17;
      if (k % salto !== 0) continue;
      pano(cara, a0 + i * dx + 0.01, a0 + (i + 1) * dx - 0.01,
        y0 + j * dy + 0.01, y0 + (j + 1) * dy - 0.01, p + s, 'concreto', tonos[k % tonos.length]);
    }
  }
  function juntas(a0, a1, y0, y1, paso) {
    for (let y = y0 + paso; y < y1 - 0.1; y += paso)
      pano('frente', a0, a1, y, y + 0.025, -0.018, 'liso', 0x8d7b60);
  }
  function lamas(a0, a1, y0, y1, p) {
    pano('frente', a0, a1, y0, y1, p - 0.02, 'liso', 0x1d2023);
    const n = Math.max(3, Math.round((y1 - y0) / 0.13));
    for (let i = 0; i < n; i++) {
      const y = y0 + (i + 0.3) * (y1 - y0) / n;
      caja(a0, a1, y, y + 0.035, p - 0.07, p, 'metal', 0x5b6064);
    }
  }

  // ---------- MAIN BODY ----------
  caja(0, 20, 0, H, 1.5, 28, 'concreto', CONC);

  // ---------- STONE FRONT LAYER ----------
  caja(0, 8, 3.5, 4.3, 0, 1.5, 'concreto', PIEDRA);
  caja(0, 0.3, 4.3, H, 0, 1.5, 'concreto', PIEDRA);
  caja(0.3, 8, 16.7, H, 0, 1.5, 'concreto', PIEDRA);
  caja(8, 8.9, 3.5, H, 0, 1.5, 'concreto', PIEDRA);
  caja(8.9, 9.5, 0, H, 0, 1.5, 'concreto', PIEDRA);
  caja(10.5, 11, 0, H, 0, 1.5, 'concreto', PIEDRA);
  caja(15.4, 20, 0, H, 0, 1.5, 'concreto', PIEDRA);
  piel('frente', 0, 8, 3.52, 4.3, 0, 0.8, 0.39, TP, 2);
  piel('frente', 8.9, 9.5, 0, H, 0, 0.6, 0.5, TP, 2);
  piel('frente', 10.5, 11, 3.5, H, 0, 0.5, 0.5, TP, 2);
  piel('frente', 15.4, 20, 3.5, 5.25, 0, 0.9, 0.44, TP, 2);
  piel('frente', 15.4, 20, 9.2, 9.75, 0, 0.9, 0.55, TP, 2);
  piel('frente', 15.4, 20, 13.2, 13.75, 0, 0.9, 0.55, TP, 2);
  piel('frente', 15.4, 20, 16.4, H, 0, 0.9, 0.6, TP, 2);
  piel('frente', 19.6, 20, 0, H, 0, 0.4, 0.6, TP, 2);
  juntas(8.9, 9.5, 0, H, 1.0);
  juntas(10.5, 11, 3.5, H, 1.0);
  juntas(15.4, 20, 3.5, 5.3, 0.88);

  // ---------- COLUMN OF SQUARE NICHES ----------
  caja(9.5, 10.5, 0, H, 0.8, 1.5, 'concreto', 0x8f7f66);
  const nichos = [[6.0, 6.95], [7.95, 8.9], [10.05, 11.0], [11.95, 12.9], [13.5, 14.4], [15.1, 16.0]];
  let yAnt = 0;
  for (const [a, b] of nichos) {
    caja(9.5, 10.5, yAnt, a, 0, 0.8, 'concreto', PIEDRA);
    piel('frente', 9.5, 10.5, Math.max(yAnt, 3.5), a, 0, 0.5, 0.45, TP, 2);
    ventana('frente', 9.55, 10.45, a + 0.04, b - 0.04, 0.8, { vidrio: 0x2d3336, marco: 0x4a4d4f, grosor: 0.05, nx: 1, ny: 2 });
    yAnt = b;
  }
  caja(9.5, 10.5, yAnt, H, 0, 0.8, 'concreto', PIEDRA);

  // ---------- NARROW VERTICAL WINDOWS ----------
  ventana('frente', 8.08, 8.86, 5.2, 8.0, 0, { vidrio: VID, marco: ACERO, grosor: 0.05, nx: 1, ny: 3 });
  lamas(8.08, 8.86, 8.02, 8.9, 0);
  ventana('frente', 8.08, 8.86, 9.5, 12.8, 0, { vidrio: 0x8797a0, marco: ACERO, grosor: 0.05, nx: 1, ny: 3 });
  ventana('frente', 8.08, 8.86, 13.5, 16.2, 0, { vidrio: 0x8797a0, marco: ACERO, grosor: 0.05, nx: 1, ny: 2 });

  // ---------- PROJECTING SLATE BOX ----------
  const F = -1.1;
  caja(0.3, 0.7, 4.3, 16.7, F, 1.5, 'concreto', PIZ);
  caja(7.6, 8.0, 4.3, 16.7, F, 1.5, 'concreto', PIZ);
  caja(0.7, 7.6, 4.3, 9.4, F, 1.5, 'concreto', PIZ);
  caja(0.7, 7.6, 12.5, 13.1, F, 1.5, 'concreto', PIZ);
  caja(0.7, 7.6, 16.0, 16.7, F, 1.5, 'concreto', PIZ);
  piel('frente', 0.3, 0.7, 4.3, 16.7, F, 0.4, 0.3, TZ, 2);
  piel('frente', 7.6, 8.0, 4.3, 16.7, F, 0.4, 0.3, TZ, 2);
  piel('frente', 0.7, 7.6, 4.3, 5.0, F, 0.6, 0.35, TZ, 2);
  piel('frente', 0.7, 7.6, 9.0, 9.4, F, 0.6, 0.4, TZ, 2);
  piel('frente', 0.7, 7.6, 12.5, 13.1, F, 0.6, 0.3, TZ, 2);
  piel('frente', 0.7, 7.6, 16.0, 16.7, F, 0.6, 0.35, TZ, 2);
  piel('der', F, 0, 4.3, 16.7, 8.0, 0.55, 0.4, TZ, 2);
  piel('izq', F, 0, 4.3, 16.7, 0.3, 0.55, 0.4, TZ, 2);

  // First upper floor: glazing with the large advertisement
  ventana('frente', 0.8, 7.5, 5.05, 8.95, F, { vidrio: 0x7d90a5, marco: ACERO, grosor: 0.08 });
  pano('frente', 0.9, 7.4, 5.98, 8.86, F - 0.03, 'liso', 0x7f95b5);
  pano('frente', 0.9, 7.4, 5.98, 6.55, F - 0.035, 'liso', 0x5f789f);
  caja(0.8, 7.5, 5.88, 5.98, F - 0.07, F, 'metal', ACERO);
  pano('frente', 3.1, 7.4, 5.13, 5.88, F - 0.035, 'liso', 0x2a2d31);
  // cyclists, simplified
  pano('frente', 1.25, 2.1, 6.5, 7.75, F - 0.042, 'liso', 0xb9aebb);
  pano('frente', 1.42, 1.95, 7.75, 8.15, F - 0.042, 'liso', 0xb98f7c);
  pano('frente', 1.35, 2.0, 8.15, 8.55, F - 0.042, 'liso', 0xd9dce2);
  pano('frente', 5.9, 6.75, 6.7, 7.6, F - 0.042, 'liso', 0xd6d9de);
  pano('frente', 6.05, 6.5, 7.6, 8.0, F - 0.042, 'liso', 0xb98f7c);
  pano('frente', 6.6, 7.2, 7.8, 8.5, F - 0.042, 'liso', 0xc6d3d6);
  aviso('frente', 2.5, 5.7, 8.05, 8.6, F - 0.05, 'DIRECTV | DGO', { fondo: 0x7f95b5, tinta: 0xffffff });
  aviso('frente', 3.4, 4.9, 7.6, 7.98, F - 0.05, 'DESDE', { fondo: 0x7f95b5, tinta: 0xffffff });
  aviso('frente', 2.8, 5.4, 6.98, 7.58, F - 0.05, '$62.950', { fondo: 0x7f95b5, tinta: 0xe2603f });
  aviso('frente', 2.5, 5.7, 6.38, 6.85, F - 0.05, 'LLAMA AL #332', { fondo: 0x5f789f, tinta: 0xffffff });

  // Two open balconies
  for (const [y0, y1] of [[9.4, 12.5], [13.1, 16.0]]) {
    pano('frente', 0.7, 7.6, y0, y1, 1.47, 'ladrillo', 0x4a3a31);
    ventana('frente', 1.0, 7.3, y0 + 0.1, y0 + 2.3, 1.45, { vidrio: 0x2f3336, marco: 0x33373a, grosor: 0.06, nx: 5, ny: 1 });
    for (let i = 1; i < 5; i++) {
      const x = 0.7 + i * 1.38;
      caja(x - 0.09, x + 0.09, y1 - 0.28, y1, -0.9, 1.45, 'concreto', 0x55524d);
    }
    caja(0.7, 7.6, y1 - 0.75, y1 - 0.67, -0.6, -0.52, 'metal', 0x74797c);
    caja(0.7, 7.6, y1 - 0.12, y1, -1.0, -0.88, 'metal', 0x2b2e31);
    baranda('frente', 0.72, 7.58, y0, -1.0, { alto: 0.95, color: ACERO, vidrio: 0xa9b8bf });
  }
  aviso('frente', 6.6, 7.25, 11.35, 11.65, -0.62, 'DIRECTV', { fondo: 0xd8c7b5, tinta: 0xd06030 });

  // ---------- INEDITO SHOP ----------
  caja(0, 0.65, 0, 3.5, 0, 1.5, 'liso', NEGRO);
  caja(8.2, 8.9, 0, 3.5, 0, 1.5, 'liso', NEGRO);
  caja(0.65, 8.2, 0, 3.5, 0.4, 1.5, 'liso', 0x9b8359);
  caja(0, 8.9, 2.92, 3.5, -0.18, 0.4, 'liso', 0x101114);
  caja(0.65, 0.77, 0, 2.92, -0.03, 0.4, 'metal', ORO);
  caja(8.08, 8.2, 0, 2.92, -0.03, 0.4, 'metal', ORO);
  caja(0.77, 8.08, 2.84, 2.92, -0.03, 0.4, 'metal', ORO);
  caja(0.77, 8.08, 0, 0.08, 0.1, 0.4, 'metal', ORO);
  // marble veins
  for (const [x, y] of [[0.1, 0.4], [0.2, 1.5], [8.3, 0.7], [8.4, 1.9]])
    cuad([x, y, -0.012], [x + 0.03, y, -0.012], [x + 0.36, y + 0.75, -0.012], [x + 0.33, y + 0.75, -0.012], 'liso', 0x676a6d);
  ventana('frente', 0.77, 3.5, 0.08, 2.84, 0.4, { vidrio: 0xb9a47a, marco: ORO, grosor: 0.05, nx: 2 });
  ventana('frente', 3.5, 5.0, 0.08, 2.84, 0.4, { vidrio: 0x8f7c57, marco: ORO, grosor: 0.05, nx: 2 });
  ventana('frente', 5.0, 8.08, 0.08, 2.84, 0.4, { vidrio: 0xb9a47a, marco: ORO, grosor: 0.05, nx: 2 });
  function arco(cx, r, y0, yc, z, col, g, dir) {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
      const q = (t, s) => [cx + Math.cos(t) * s, yc + dir * Math.sin(t) * s, z];
      cuad(q(a, r), q(b, r), q(b, r - g), q(a, r - g), 'metal', col);
    }
    const lo = Math.min(y0, yc), hi = Math.max(y0, yc);
    pano('frente', cx - r, cx - r + g, lo, hi, z, 'metal', col);
    pano('frente', cx + r - g, cx + r, lo, hi, z, 'metal', col);
  }
  for (const cx of [1.45, 2.82, 4.25, 5.77, 7.3]) arco(cx, 0.58, 0.9, 2.1, 0.375, 0xe6d3a4, 0.06, 1);
  // white display panels
  for (const x of [1.3, 1.75, 2.2, 5.9, 6.4, 6.9])
    pano('frente', x, x + 0.36, 1.0, 1.38, 0.37, 'liso', 0xf1efe9);
  pano('frente', 1.2, 2.7, 0.88, 0.98, 0.37, 'liso', 0xe4e0d2);
  pano('frente', 5.7, 7.4, 0.88, 0.98, 0.37, 'liso', 0xe4e0d2);
  aviso('frente', 6.2, 6.9, 0.2, 0.88, 0.365, 'INÉDITO', { fondo: 0xf1efe9, tinta: 0x77705f });
  aviso('frente', 2.9, 5.6, 3.08, 3.46, -0.2, 'INÉDITO', { fondo: 0x101114, tinta: 0xf4efe2 });
  aviso('frente', 3.3, 5.2, 2.94, 3.08, -0.2, 'Perfume de Autor - Nicho', { fondo: 0x101114, tinta: 0xd3b77d });
  aviso('frente', 0.75, 2.0, 3.05, 3.32, -0.2, 'by LA RIVIERA', { fondo: 0x101114, tinta: 0xffffff });
  aviso('frente', 6.6, 7.9, 3.05, 3.32, -0.2, 'by LA RIVIERA', { fondo: 0x101114, tinta: 0xffffff });
  // crest
  caja(4.05, 4.45, 3.68, 4.08, -0.06, 0, 'metal', 0x4c3a28);
  caja(4.13, 4.37, 4.08, 4.22, -0.06, 0, 'metal', 0x4c3a28);
  caja(3.95, 4.55, 3.62, 3.7, -0.05, 0, 'metal', 0x5b4630);

  // ---------- BLACK PANEL WITH GOLD U ----------
  caja(9.52, 10.98, 0, 3.4, -0.07, 0, 'liso', NEGRO);
  caja(9.52, 10.98, 2.95, 3.4, -0.15, 0, 'liso', 0x101114);
  ventana('frente', 9.85, 10.65, 1.05, 2.8, -0.07, { vidrio: 0x23262b, marco: 0x2b2c30, grosor: 0.05 });
  arco(10.25, 0.66, 2.95, 0.8, -0.09, ORO, 0.05, -1);
  arco(10.25, 0.56, 2.95, 0.8, -0.09, ORO, 0.025, -1);
  caja(9.52, 9.56, 0, 2.95, -0.1, 0, 'metal', ORO);
  caja(10.94, 10.98, 0, 2.95, -0.1, 0, 'metal', ORO);

  // ---------- SLATE PORTAL ----------
  const P = -0.6, PT = 17.6;
  caja(11, 11.7, 0, PT, P, 1.5, 'concreto', PIZ);
  caja(14.6, 15.4, 0, PT, P, 1.5, 'concreto', PIZ);
  caja(11.7, 14.6, 16.4, PT, P, 1.5, 'concreto', PIZ);
  piel('frente', 11, 11.7, 0, PT, P, 0.35, 0.3, TZ, 2);
  piel('frente', 14.6, 15.4, 0, PT, P, 0.4, 0.3, TZ, 2);
  piel('frente', 11.7, 14.6, 16.4, PT, P, 0.5, 0.3, TZ, 2);
  piel('der', P, 1.2, 4.8, 16.4, 11.7, 0.6, 0.45, TZ, 2);
  piel('izq', P, 1.2, 4.8, 16.4, 14.6, 0.6, 0.45, TZ, 2);
  piel('izq', P, 0, 0, PT, 11, 0.6, 0.4, TZ, 2);
  piel('der', P, 0, 0, PT, 15.4, 0.6, 0.4, TZ, 2);
  caja(11.7, 14.6, 0, 16.4, 1.2, 1.5, 'concreto', 0x3f454a);
  ventana('frente', 11.75, 14.55, 5.1, 9.1, 1.2, { vidrio: 0x7b8d90, marco: ACERO, grosor: 0.06, nx: 2, ny: 4 });
  ventana('frente', 11.75, 14.55, 9.8, 12.9, 1.2, { vidrio: 0x55585a, marco: ACERO, grosor: 0.06, nx: 1, ny: 4 });
  pano('frente', 11.85, 14.45, 9.9, 11.25, 1.17, 'vidrio', 0x41342d);
  caja(11.75, 14.55, 10.54, 10.6, 1.12, 1.2, 'metal', ACERO);
  lamas(11.82, 14.48, 12.2, 12.85, 1.15);
  ventana('frente', 11.75, 14.55, 13.6, 16.3, 1.2, { vidrio: 0x6f8386, marco: ACERO, grosor: 0.06, nx: 2, ny: 3 });

  // Entrance
  ventana('frente', 11.75, 14.55, 0.03, 2.75, 1.2, { vidrio: 0x4b4a45, marco: 0x8b8e90, grosor: 0.08, nx: 3, ny: 1 });
  caja(11.7, 14.6, 2.75, 3.5, 0.1, 1.2, 'metal', 0x9c9d9b);
  aviso('frente', 11.9, 14.4, 3.1, 3.42, 0.08, 'BIENVENIDOS A', { fondo: 0xd9d8cf, tinta: 0x222222 });
  aviso('frente', 11.9, 14.4, 2.8, 3.09, 0.08, 'ANDRES DC', { fondo: 0xd9d8cf, tinta: 0x222222 });

  // Striped steel marquee with stepped rounded ends
  caja(11.7, 14.6, 3.5, 4.8, P, 1.2, 'liso', 0x2a2b2e);
  for (let j = 0; j < 13; j++) {
    const y = 3.5 + j * 0.1, luz = j % 2 === 0, d = luz ? 0 : 0.05;
    const mat = luz ? 'metal' : 'liso', c = luz ? 0xc3c6c8 : 0x202124;
    caja(11.03 + d, 15.37 - d, y, y + 0.1, -1.12 + d, P, mat, c);
    caja(11.16 + d, 15.24 - d, y, y + 0.1, -1.29 + d, -1.07, mat, c);
    caja(11.4 + d, 15.0 - d, y, y + 0.1, -1.4 + d, -1.24, mat, c);
  }
  aviso('frente', 11.75, 14.75, 3.72, 4.62, -1.43, 'Andrés D.C.', { fondo: 0x252326, tinta: 0xd8202c });
  for (let i = 0; i < 5; i++)
    caja(11.6 + i * 0.75, 11.75 + i * 0.75, 3.46, 3.5, -1.0, -0.85, 'liso', 0xfff3d0);
  // small hanging sign on the left pillar
  caja(11.1, 11.6, 2.6, 2.95, -0.7, P, 'liso', 0x111214);
  caja(11.15, 11.55, 2.2, 2.48, -0.7, P, 'liso', 0x111214);

  // ---------- RIGHT BAY: FAVRE ----------
  caja(15.62, 19.62, 0, 0.14, -0.08, 0, 'liso', OSC);
  ventana('frente', 15.65, 19.6, 0.14, 3.4, 0, { vidrio: 0x7f8a8c, marco: 0x25282b, grosor: 0.08, saliente: 0.08 });
  pano('frente', 16.4, 19.3, 0.25, 0.85, -0.025, 'liso', 0xd5d9df);
  pano('frente', 16.6, 18.4, 0.85, 1.1, -0.025, 'liso', 0xb9b2ad);
  aviso('frente', 17.6, 19.0, 0.32, 0.48, -0.035, 'www.favre.co', { fondo: 0xd5d9df, tinta: 0xd0505a });
  aviso('frente', 16.1, 18.7, 3.95, 4.75, -0.05, 'FAVRĒ', { fondo: 0xc9b799, tinta: 0xffffff });
  for (const x of [16.4, 19.1]) {
    caja(x, x + 0.06, 3.6, 3.66, -0.5, 0, 'metal', 0x1c1d1f);
    caja(x - 0.12, x + 0.18, 3.54, 3.7, -0.62, -0.46, 'metal', 0x1c1d1f);
  }
  // window 1
  ventana('frente', 15.8, 19.55, 5.3, 9.1, 0, { vidrio: 0x82929d, marco: ACERO, grosor: 0.08 });
  caja(15.8, 19.55, 6.2, 6.28, -0.06, 0, 'metal', ACERO);
  caja(15.8, 19.55, 7.95, 8.0, -0.05, 0, 'metal', ACERO);
  pano('frente', 15.88, 19.47, 5.38, 6.2, -0.03, 'vidrio', 0x59646c);
  // window 2, louvres above and below
  ventana('frente', 15.8, 19.55, 10.55, 12.35, 0, { vidrio: 0x8b9ba4, marco: ACERO, grosor: 0.07 });
  lamas(15.8, 19.55, 9.8, 10.53, 0);
  lamas(15.8, 19.55, 12.37, 13.15, 0);
  // window 3
  ventana('frente', 15.8, 19.55, 13.8, 16.35, 0, { vidrio: 0x9dadb5, marco: ACERO, grosor: 0.07 });
  caja(15.8, 19.55, 14.4, 14.47, -0.06, 0, 'metal', ACERO);

  // Security cameras / floodlights
  for (const y of [5.0, 9.2, 12.8]) {
    caja(7.72, 7.88, y, y + 0.14, F - 0.25, F, 'metal', 0x1f2123);
    caja(0.42, 0.58, y, y + 0.14, F - 0.25, F, 'metal', 0x1f2123);
    caja(14.95, 15.1, y + 0.2, y + 0.34, P - 0.28, P, 'metal', 0x1f2123);
  }

  // ---------- SIDE PARTY WALLS ----------
  for (const y of [4.6, 9.2, 13.1]) {
    pano('izq', 1.5, 28, y, y + 0.25, -0.0 + 0.0, 'concreto', 0x8f8b82);
    pano('der', 1.5, 28, y, y + 0.25, 20, 'concreto', 0x8f8b82);
  }

  // ---------- BACK ----------
  for (const [y0, y1] of [[5.5, 8.4], [9.9, 12.5], [13.8, 16.2]])
    rejilla(0.8, 19.2, y0, y1, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 28, { vidrio: 0x73828b, marco: 0x8d9296, nx: 3, ny: 2, saliente: 0.05 });
    }, { margenX: 0.5, margenY: 0.1 });
  pano('fondo', 2, 5.5, 0, 3.2, 28.03, 'metal', 0x50555a);
  ventana('fondo', 8, 12, 1, 3.2, 28, { vidrio: 0x5f6c73, marco: 0x8d9296, nx: 4, saliente: 0.05 });
  pano('fondo', 15, 16.2, 0, 2.3, 28.03, 'metal', 0x3d4145);

  // ---------- ROOF ----------
  techo(0.2, 19.8, 1.5, 27.8, H + 0.02, 'concreto', 0x85837d);
  caja(0, 0.2, H, H + 0.6, 1.5, 28, 'concreto', CONC);
  caja(19.8, 20, H, H + 0.6, 1.5, 28, 'concreto', CONC);
  caja(0.2, 19.8, H, H + 0.6, 27.8, 28, 'concreto', CONC);
  baranda('frente', 0.1, 10.9, H, 0.15, { alto: 1.1, color: ACERO, vidrio: 0xa9bcc0 });
  baranda('frente', 15.5, 19.9, H, 0.15, { alto: 1.1, color: ACERO, vidrio: 0xa9bcc0 });

  // Steel frame above the slate box
  for (const x of [0.4, 4.1, 7.8]) {
    caja(x - 0.05, x + 0.05, 16.7, 18.5, -0.95, -0.85, 'metal', 0x34383b);
    caja(x - 0.05, x + 0.05, H, 18.5, 1.2, 1.3, 'metal', 0x34383b);
    caja(x - 0.05, x + 0.05, 18.4, 18.5, -0.95, 1.3, 'metal', 0x34383b);
  }
  caja(0.35, 7.85, 18.4, 18.5, -0.95, -0.85, 'metal', 0x34383b);
  caja(0.35, 7.85, 17.5, 17.56, -0.93, -0.87, 'metal', 0x34383b);
  caja(0.35, 7.85, 18.4, 18.5, 1.2, 1.3, 'metal', 0x34383b);

  // Glazed terrace pavilion
  caja(8.5, 19.6, H, 19.5, 2, 13, 'vidrio', 0x93a8ad);
  caja(8.4, 19.7, 19.5, 19.65, 1.9, 13.1, 'metal', 0x8d9598);
  for (let i = 0; i <= 8; i++) {
    const x = 8.5 + i * 11.1 / 8;
    caja(x - 0.04, x + 0.04, H, 19.5, 1.93, 2.02, 'metal', 0xc0c5c7);
    caja(x - 0.04, x + 0.04, H, 19.5, 12.98, 13.07, 'metal', 0xc0c5c7);
  }
  for (let i = 0; i <= 7; i++) {
    const z = 2.1 + i * 10.8 / 7;
    caja(8.43, 8.52, H, 19.5, z - 0.04, z + 0.04, 'metal', 0xc0c5c7);
    caja(19.58, 19.67, H, 19.5, z - 0.04, z + 0.04, 'metal', 0xc0c5c7);
  }
  caja(8.45, 19.65, 18.2, 18.26, 1.94, 13.06, 'metal', 0xc0c5c7);

  // Stair core and equipment
  caja(3, 7.5, H, 19.8, 17, 22, 'concreto', 0x9b978e);
  pano('frente', 4.5, 5.5, H, 19.1, 16.97, 'metal', 0x4c5155);
  caja(10, 12.2, H, 18.3, 17, 18.6, 'metal', 0x9da2a4);
  caja(13.2, 15.4, H, 18.3, 17, 18.6, 'metal', 0x9da2a4);
  caja(12.2, 13.2, H, 17.5, 17.5, 18, 'metal', 0x858a8d);

  // ---------- HEART WITH GEARS ----------
  const hx = 13.2, hy = 18.75, k = 0.09, zf = -1.05, zb = -0.5, N = 24, ang = 0.14;
  const pts = [];
  for (let i = 0; i <= N; i++) {
    const t = 2 * Math.PI * i / N;
    const s = Math.sin(t);
    const X = 16 * s * s * s * k;
    const Y = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * k;
    pts.push([hx + X * Math.cos(ang) - Y * Math.sin(ang), hy + X * Math.sin(ang) + Y * Math.cos(ang)]);
  }
  const en = (q, z) => [q[0], q[1], z];
  for (let i = 0; i < N; i += 2) {
    cuad([hx, hy, zf], en(pts[i], zf), en(pts[i + 1], zf), en(pts[i + 2], zf), 'liso', 0x33363a);
    cuad([hx, hy, zb], en(pts[i], zb), en(pts[i + 1], zb), en(pts[i + 2], zb), 'metal', 0x6c7072);
  }
  for (let i = 0; i < N; i++)
    cuad(en(pts[i], zf - 0.04), en(pts[i + 1], zf - 0.04), en(pts[i + 1], zb), en(pts[i], zb), 'metal', 0xb9bdbf);
  function engrane(cx, cy, r) {
    const z = zf - 0.03, n = 12;
    const q = (a, s, zz) => [cx + Math.cos(a) * s, cy + Math.sin(a) * s, zz];
    for (let i = 0; i < n; i += 2) {
      const a = 2 * Math.PI * i / n, d = 2 * Math.PI / n;
      cuad([cx, cy, z], q(a, r * 0.8, z), q(a + d, r * 0.8, z), q(a + 2 * d, r * 0.8, z), 'liso', 0xe6e6e0);
    }
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n;
      cuad(q(a - 0.15, r * 0.74, z), q(a + 0.15, r * 0.74, z), q(a + 0.1, r, z), q(a - 0.1, r, z), 'liso', 0xe6e6e0);
    }
    for (let i = 0; i < 5; i++) {
      const a = 2 * Math.PI * i / 5, c = q(a, r * 0.46, z - 0.012), w = r * 0.13;
      pano('frente', c[0] - w, c[0] + w, c[1] - w, c[1] + w, z - 0.012, 'liso', 0x33363a);
    }
    pano('frente', cx - r * 0.12, cx + r * 0.12, cy - r * 0.12, cy + r * 0.12, z - 0.012, 'liso', 0x33363a);
  }
  engrane(12.48, 18.95, 0.52);
  engrane(13.62, 19.12, 0.52);
  engrane(13.08, 18.28, 0.42);
  engrane(13.86, 18.35, 0.3);
  engrane(13.34, 17.68, 0.25);
  // heart supports
  caja(12.6, 12.7, PT, 19.0, -0.52, -0.42, 'metal', 0x3a3e41);
  caja(13.7, 13.8, PT, 19.0, -0.52, -0.42, 'metal', 0x3a3e41);
  cuad([12.6, 18.9, -0.45], [12.7, 18.9, -0.45], [12.7, PT, 1.2], [12.6, PT, 1.2], 'metal', 0x3a3e41);
  cuad([13.7, 18.9, -0.45], [13.8, 18.9, -0.45], [13.8, PT, 1.2], [13.7, PT, 1.2], 'metal', 0x3a3e41);

  // Mast with disc, and rooftop frame
  caja(11.62, 11.78, PT, 21.15, 0.42, 0.58, 'metal', 0x4a4e51);
  caja(11.3, 12.1, 21.15, 21.38, 0.3, 0.7, 'metal', 0x54585b);
  caja(11.5, 11.9, 21.15, 21.38, 0.1, 0.9, 'metal', 0x54585b);
  caja(11.38, 12.02, 21.14, 21.39, 0.18, 0.82, 'metal', 0x54585b);
  caja(15.1, 15.2, PT, 20.2, 0.45, 0.55, 'metal', 0x3a3e41);
  caja(11.7, 15.2, 20.1, 20.2, 0.45, 0.55, 'metal', 0x3a3e41);
  cuad([11.7, 20.15, 0.5], [11.7, 20.05, 0.5], [15.15, 17.6, 0.5], [15.15, 17.7, 0.5], 'metal', 0x3a3e41);
}
