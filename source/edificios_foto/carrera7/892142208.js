export const medidas = { ancho: 33.6, fondo: 14, alto: 17.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const G = 0x4b5563, G2 = 0x434c59, GT = 0x525c69, CR = 0xd9d6c8, BL = 0xdedcd3;
  const V = 0x3d4a52, PIE = 0x7d7265, LAD = 0x6e4638, TEJ = 0x8a5a46, ROOF = 0x6f7072;
  const M = 'concreto';
  const win = (c, a0, a1, y0, y1, p, nx, ny) =>
    ventana(c, a0, a1, y0, y1, p, { vidrio: V, marco: CR, nx: nx || 1, ny: ny || 1 });
  // white folded shutters
  const persiana = (a0, a1, y0, y1, p) => {
    pano('frente', a0, a1, y0, y1, p - 0.03, 'liso', BL);
    const n = Math.max(2, Math.round((a1 - a0) / 0.3));
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.02, x + 0.02, y0, y1, p - 0.045, 'liso', 0xaaa9a3);
    }
  };

  // ---------- main volumes ----------
  caja(1, 9.3, 0, 12.6, 1, 14, M, G);
  caja(9.3, 12.5, 0, 12.7, 0.6, 14, M, G);
  caja(12.5, 22.3, 0, 13, 3, 9, M, G2);
  caja(22.3, 32.6, 0, 12.6, 1, 14, M, G);
  caja(29.2, 31.6, 0, 12.7, 0.6, 1, M, G);
  techo(1.1, 12.4, 1.2, 13.9, 12.72, 'liso', ROOF);
  techo(22.4, 32.5, 1.2, 13.9, 12.62, 'liso', ROOF);

  // ---------- left wing: projecting bands ----------
  caja(0, 11.1, 3.4, 4.7, 0, 1, M, G);
  caja(0, 1, 3.4, 4.7, 1, 6, M, G);
  caja(0, 6.1, 6.15, 7.4, 0, 1, M, G);
  caja(0, 1, 6.15, 7.4, 1, 6, M, G);
  caja(0, 6.1, 8.75, 10, 0, 1, M, G);
  caja(0, 1, 8.75, 10, 1, 6, M, G);
  caja(3.3, 6.1, 7.4, 8.75, 0, 1, M, G);
  caja(0.8, 9.3, 11.3, 12.8, 0.4, 1, M, G);
  caja(0.8, 1, 11.3, 12.8, 1, 6, M, G);

  // left wing windows
  win('frente', 1.05, 3.2, 1.8, 3.3, 1, 3);
  persiana(3.2, 5.4, 1.8, 3.3, 1);
  win('frente', 5.5, 8.9, 1.8, 3.3, 1, 5);
  win('frente', 9.35, 11, 1.8, 3.3, 0.6, 2);
  win('frente', 1.05, 2.9, 4.7, 6.1, 1, 2);
  persiana(2.9, 5.6, 4.7, 6.1, 1);
  win('frente', 5.6, 8.9, 4.7, 6.1, 1, 4);
  win('frente', 1.05, 3.25, 7.4, 8.7, 1, 2);
  win('frente', 6.15, 9.2, 7.4, 8.75, 1, 4);
  win('frente', 1.05, 5.3, 10, 11.28, 1, 3);
  persiana(5.3, 6.3, 10, 11.28, 1);
  win('frente', 6.3, 9.25, 10, 11.28, 1, 4);
  // corner returns, left side
  for (const [y0, y1] of [[1.8, 3.3], [4.7, 6.1], [7.4, 8.7], [10, 11.28]]) {
    win('izq', 1.05, 3.4, y0, y1, 1, 2);
    win('izq', 3.8, 5.8, y0, y1, 1, 2);
    win('izq', 8.6, 10.4, y0, y1, 1, 2);
  }

  // corner windows beside the entrance recess
  for (const y of [4.7, 7.4, 9.95]) {
    caja(11.15, 12.62, y - 0.12, y, 0.45, 1.8, M, GT);
    caja(11.15, 12.62, y + 1.35, y + 1.47, 0.45, 1.8, 'liso', CR);
    win('frente', 11.25, 12.5, y, y + 1.35, 0.6, 2);
    win('der', 0.62, 1.7, y, y + 1.35, 12.5);
  }

  // ---------- rounded tower ----------
  const TX0 = 15, TX1 = 19.2, R = 1, H = 17.4;
  caja(TX0, TX1, 0, H, R, 7, M, GT);
  caja(TX0 + R, TX1 - R, 0, H, 0, R, M, GT);
  const N = 7;
  for (let i = 0; i < N; i++) {
    const a = Math.PI / 2 * i / N, b = Math.PI / 2 * (i + 1) / N;
    const ca = R * Math.cos(a), sa = R * Math.sin(a), cb = R * Math.cos(b), sb = R * Math.sin(b);
    for (const [cx, s] of [[TX0 + R, -1], [TX1 - R, 1]]) {
      const xa = cx + s * ca, xb = cx + s * cb, za = R - sa, zb = R - sb;
      cuad([xa, 0, za], [xb, 0, zb], [xb, H, zb], [xa, H, za], M, GT);
      cuad([xa, H, za], [xb, H, zb], [xb, H, R + 0.05], [xa, H, R + 0.05], M, GT);
    }
  }

  // ---------- recesses either side of the tower ----------
  for (const [y0, y1] of [[4.05, 5.85], [6.45, 8.3], [8.95, 10.75]]) {
    win('frente', 13.35, 14.95, y0, y1, 3, 2, 2);
    win('izq', 1.6, 2.95, y0, y1, 15, 2, 2);
  }
  baranda('frente', 13.35, 14.95, 4.05, 2.88, { alto: 0.9, color: CR, cada: 0.16 });
  win('frente', 13.3, 14.6, 11.75, 12.45, 3, 2);
  win('izq', 1.8, 2.9, 11.75, 12.45, 15);
  for (const [y0, y1] of [[0.9, 3.2], [3.9, 5.85], [6.45, 8.4], [9, 10.75]])
    win('frente', 19.35, 20.95, y0, y1, 3, 2, 2);
  win('frente', 19.5, 22.1, 11.8, 12.6, 3, 4);

  // ---------- entrance ----------
  caja(12.5, 15, 0, 0.3, 0.5, 3, 'ladrillo', LAD);
  caja(12.5, 15, 0.3, 0.6, 1, 3, 'ladrillo', LAD);
  caja(12.5, 15, 0.6, 0.9, 1.5, 3, 'ladrillo', LAD);
  ventana('frente', 12.6, 14.95, 0.9, 3.2, 3, { vidrio: 0x2b3033, marco: 0xcfc6a4, grosor: 0.1, nx: 4, ny: 3 });
  caja(11.5, 17.1, 3.3, 3.95, -1, 3, M, G2);
  caja(11.75, 11.9, 0, 3.3, -0.85, -0.7, 'metal', 0xb9bab6);
  caja(16.8, 16.95, 0, 3.3, -0.85, -0.7, 'metal', 0xb9bab6);
  aviso('frente', 11.75, 15.1, 3.38, 3.88, -1.03, "APTOS 'EL NOGAL'", { fondo: G2, tinta: 0x15181c });
  aviso('frente', 16.55, 16.9, 3.42, 3.84, -1.03, '8', { fondo: G2, tinta: 0x15181c });
  aviso('frente', 11.3, 12.3, 1.9, 2.8, 0.56, 'EL NOGAL', { fondo: 0x7a4a35, tinta: 0xe5dcc5 });

  // ---------- right wing ----------
  for (const [y0, y1] of [[3.4, 4.85], [6.15, 7.4], [8.75, 10.05], [11.3, 12.8]]) {
    const top = y0 > 11;
    caja(22.3, 29.2, y0, y1, top ? 0.3 : 0, 1, M, G);
    const xe = top ? 32.9 : 33.6;
    caja(31.6, xe, y0, y1, top ? 0.4 : 0.2, 1, M, G);
    caja(32.6, xe, y0, y1, 1, 6, M, G);
  }
  for (const [y0, y1] of [[1.6, 3.35], [4.85, 6.12], [7.4, 8.72], [10.05, 11.27]]) {
    win('frente', 22.4, 25.6, y0, y1, 1, 3);
    if (y0 > 2) {
      persiana(25.6, 26.8, y0, y1, 1);
      win('frente', 26.8, 28.2, y0, y1, 1, 2);
      persiana(28.2, 29.15, y0, y1, 1);
    } else {
      win('frente', 27, 28.8, y0, y1, 1, 2);
    }
    win('izq', 1.05, 2.7, y0, y1, 22.3, 2);
    win('frente', 31.65, 32.58, y0, y1, 1);
    win('der', 1.05, 3.2, y0, y1, 32.6, 2);
    win('der', 3.6, 5.8, y0, y1, 32.6, 2);
    win('der', 8.6, 10.4, y0, y1, 32.6, 2);
  }
  // planting along the top right parapet
  caja(23, 29, 12.8, 13.05, 0.45, 0.85, 'liso', 0x55683a);

  // ---------- ground level plinths ----------
  caja(0.4, 11.4, 0, 0.75, 0.1, 1, M, PIE);
  caja(0.5, 11.3, 0.75, 0.95, 0.2, 1, 'liso', 0x40562f);
  caja(19.3, 22.3, 0, 0.6, 0.6, 3, M, PIE);
  caja(19.4, 22.3, 0.6, 0.85, 0.7, 2.9, 'liso', 0x40562f);
  caja(22.3, 31.6, 0, 0.6, 0, 1, M, PIE);
  caja(22.3, 31.6, 0.6, 1.4, 0, 0.2, M, G);

  // ---------- set-back attic and roofs ----------
  caja(3.6, 10, 12.6, 13.4, 2.6, 10, M, G2);
  win('frente', 5.8, 9.8, 12.8, 13.3, 2.6, 5);
  win('izq', 3.2, 8, 12.8, 13.3, 3.6, 5);
  caja(3.2, 10.3, 13.4, 13.52, 2, 10.4, 'liso', CR);
  inclinado(3.2, 10.3, 13.53, 2, 14.1, 6.2, 'ladrillo', TEJ);
  inclinado(3.2, 10.3, 13.53, 10.4, 14.1, 6.2, 'ladrillo', TEJ);
  for (const x of [3.25, 10.25])
    cuad([x, 13.5, 2], [x, 13.5, 10.4], [x, 14.1, 6.2], [x, 14.1, 6.2], 'liso', CR);
  caja(10, 12.5, 12.7, 13.05, 1.6, 9, M, G2);
  caja(10, 12.6, 13.05, 13.17, 1.2, 9.3, 'liso', CR);
  caja(12.4, 15, 13, 13.14, 2.4, 9.2, 'liso', CR);
  caja(19.2, 22.3, 13, 13.14, 2.4, 9.2, 'liso', CR);
  caja(15, 19.2, 13, 13.14, 7, 9.2, 'liso', CR);
  caja(22.3, 26.2, 12.6, 13.45, 3, 10, M, G2);
  win('frente', 22.5, 25.8, 12.75, 13.35, 3, 4);
  caja(22.1, 26.5, 13.45, 13.58, 2.5, 10.3, 'liso', CR);
  // round roof drum
  const cx = 27.2, cz = 4.6, r = 1.4, K = 12;
  for (let i = 0; i < K; i++) {
    const a = 2 * Math.PI * i / K, b = 2 * Math.PI * (i + 1) / K;
    const p = [cx + r * Math.cos(a), cz + r * Math.sin(a)];
    const q = [cx + r * Math.cos(b), cz + r * Math.sin(b)];
    cuad([p[0], 12.6, p[1]], [q[0], 12.6, q[1]], [q[0], 14.4, q[1]], [p[0], 14.4, p[1]], M, GT);
    cuad([p[0], 14.4, p[1]], [q[0], 14.4, q[1]], [cx, 14.4, cz], [cx, 14.4, cz], M, GT);
  }

  // ---------- back and courtyard ----------
  for (const y of [1.7, 4.7, 7.4, 10]) {
    for (const x of [1.8, 5.2, 8.8]) win('fondo', x, x + 2.4, y, y + 1.3, 14, 3);
    for (const x of [23.2, 26.4, 29.6]) win('fondo', x, x + 2.2, y, y + 1.3, 14, 3);
    for (const x of [13.4, 16.4, 19.4]) win('fondo', x, x + 1.8, y, y + 1.3, 9, 2);
    win('der', 10.5, 12.5, y, y + 1.3, 12.5, 2);
    win('izq', 10.5, 12.5, y, y + 1.3, 22.3, 2);
  }
}
