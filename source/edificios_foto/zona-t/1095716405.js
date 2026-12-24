export const medidas = { ancho: 9.0, fondo: 13.3, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa8322f, ROJO2 = 0x8c2826;
  const MAD = [0x6b4431, 0x5f3b2a, 0x744b35, 0x65402e, 0x6e4632];
  const OSC = 0x35231b, NEGRO = 0x1f1f22, VID = 0x2b2d34, GRIS = 0x77777a;

  // ---------- Main volumes ----------
  caja(0, 9, 0, 5.6, 1.3, 13.3, 'concreto', GRIS);
  caja(0.45, 8.55, 0, 3.4, 0.35, 1.3, 'liso', 0x2c2422);
  caja(1.6, 7.35, 3.4, 5.95, 0.35, 1.3, 'liso', OSC);

  // ---------- Roof ----------
  techo(0.2, 8.8, 1.5, 13.1, 5.62, 'concreto', 0x6a6866);
  caja(0, 0.2, 5.6, 5.95, 1.3, 13.3, 'concreto', GRIS);
  caja(8.8, 9, 5.6, 5.95, 1.3, 13.3, 'concreto', GRIS);
  caja(0.2, 8.8, 5.6, 5.95, 13.1, 13.3, 'concreto', GRIS);
  caja(0.2, 8.8, 5.6, 5.95, 1.3, 1.5, 'liso', OSC);
  caja(5.6, 7.4, 5.6, 6.15, 7.5, 9.5, 'metal', 0x8b8d8f);
  caja(1.4, 2.4, 5.6, 6.3, 9.5, 10.5, 'metal', 0x9a9c9d);

  // ---------- Red portal frame ----------
  caja(0, 0.45, 0, 6.45, 0, 1.3, 'liso', ROJO);
  caja(8.55, 9, 0, 6.45, 0, 1.3, 'liso', ROJO);
  caja(0, 9, 6.45, 6.88, 0, 0.55, 'liso', ROJO);
  caja(0, 0.45, 6.45, 6.88, 0.55, 3.2, 'liso', ROJO);
  caja(8.55, 9, 6.45, 6.88, 0.55, 3.2, 'liso', ROJO);
  caja(0, 0.45, 5.6, 6.45, 2.8, 3.2, 'liso', ROJO2);
  caja(8.55, 9, 5.6, 6.45, 2.8, 3.2, 'liso', ROJO2);
  // lower beams over the side recesses
  caja(0.45, 1.6, 5.55, 5.9, 0.3, 0.7, 'liso', ROJO);
  caja(7.35, 8.55, 5.55, 5.9, 0.3, 0.7, 'liso', ROJO);

  // ---------- Rusty timber cladding, staggered bands ----------
  const y0 = 3.42, h = 0.51;
  for (let i = 0; i < 5; i++) {
    const a = y0 + i * h, b = a + h - 0.035;
    const z = i % 2 ? 0.17 : 0.11;
    const s = i % 2 ? 0.06 : 0;
    const c = MAD[i], c2 = MAD[(i + 2) % 5];
    if (b < 4.75) {
      caja(1.54 + s, 3.1, a, b, z, 0.36, 'liso', c);
      caja(6.55, 7.42 - s, a, b, z, 0.36, 'liso', c2);
    } else {
      caja(1.54 + s, 3.5, a, b, z, 0.36, 'liso', c);
      caja(3.5, 5.9, a, b, z, 0.36, 'liso', c2);
      caja(5.9, 7.42 - s, a, b, z, 0.36, 'liso', c);
    }
    // cladding returns into the side recesses
    caja(1.54 + s, 1.61, a, b, 0.36, 1.3, 'liso', c2);
    caja(7.34, 7.42 - s, a, b, 0.36, 1.3, 'liso', c);
  }
  caja(1.5, 7.46, 5.95, 6.02, 0.08, 1.3, 'liso', 0x4c3022);

  // ---------- Upper windows ----------
  const tramos = [[3.12, 3.95], [3.95, 5.65], [5.65, 6.53]];
  for (const [a, b] of tramos)
    ventana('frente', a, b, 3.5, 4.9, 0.35, {vidrio: VID, marco: 0x4b4541, grosor: 0.06, saliente: 0.06});
  // recessed glazing at both sides
  ventana('frente', 0.5, 1.52, 3.5, 5.5, 1.3, {vidrio: 0x3a3f42, marco: 0x3a2a24, nx: 2, ny: 2});
  ventana('frente', 7.45, 8.5, 3.5, 5.5, 1.3, {vidrio: 0x3a3f42, marco: 0x3a2a24, nx: 2, ny: 2});
  caja(7.42, 8.55, 4.55, 4.7, 0.75, 1.3, 'liso', MAD[1]);

  // ---------- Posts, timber drum and duct under the top beam ----------
  for (const x of [3.05, 5.75])
    caja(x, x + 0.24, 6.02, 6.45, 0.2, 0.46, 'liso', 0x77503a);
  const cx = 4.35, cz = 2.2, r = 0.75, n = 10;
  for (let i = 0; i < n; i++) {
    const t = i * 2 * Math.PI / n, u = (i + 1) * 2 * Math.PI / n;
    const xa = cx + r * Math.cos(t), za = cz + r * Math.sin(t);
    const xb = cx + r * Math.cos(u), zb = cz + r * Math.sin(u);
    cuad([xa, 5.6, za], [xb, 5.6, zb], [xb, 6.75, zb], [xa, 6.75, za], 'liso', i % 2 ? 0x55382b : 0x634232);
  }
  for (let i = 0; i < n; i += 2) {
    const p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), 6.75, cz + r * Math.sin(k * 2 * Math.PI / n)];
    cuad([cx, 6.75, cz], p(i), p(i + 1), p(i + 2), 'liso', 0x463027);
  }
  caja(1.75, 2.05, 5.95, 6.4, 0.7, 1.0, 'metal', ROJO);
  caja(1.75, 2.4, 6.02, 6.22, 0.65, 1.05, 'metal', ROJO2);

  // ---------- Small spotlights on the cornice ----------
  for (const x of [2.5, 3.3, 6.1, 6.9])
    caja(x, x + 0.12, 6.0, 6.1, -0.02, 0.14, 'metal', 0x222222);

  // ---------- Jhonny Cay sign ----------
  const TAB = 0x80552f, sz = -0.12;
  caja(3.4, 5.95, 4.7, 6.08, sz, 0.2, 'liso', TAB);
  caja(3.36, 5.99, 6.05, 6.11, sz - 0.03, 0.2, 'liso', 0x573720);
  caja(3.36, 5.99, 4.67, 4.73, sz - 0.03, 0.2, 'liso', 0x573720);
  const letras = (txt, x, y, w, alto, cols) => {
    for (let i = 0; i < txt.length; i++)
      aviso('frente', x + i * w, x + (i + 1) * w, y, y + alto, sz - 0.012, txt[i], {fondo: TAB, tinta: cols[i]});
  };
  letras('JHONNY', 4.12, 5.43, 0.285, 0.42, [0xc83c32, 0xd98a35, 0xf0c52e, 0x3f86c4, 0xe07a2e, 0xe8d23c]);
  letras('CAY', 4.78, 4.98, 0.31, 0.42, [0xd8502f, 0xf0c52e, 0x58a848]);
  // palm tree and island
  const q = sz - 0.02;
  const Q = (a, b, c, d, col) => cuad([a[0], a[1], q], [b[0], b[1], q], [c[0], c[1], q], [d[0], d[1], q], 'liso', col);
  Q([3.74, 4.95], [3.83, 4.95], [3.8, 5.35], [3.73, 5.35], 0xb9b08c);
  Q([3.73, 5.35], [3.8, 5.35], [3.86, 5.72], [3.8, 5.72], 0xb9b08c);
  const px = 3.83, py = 5.72;
  const hojas = [[-0.34, -0.2], [-0.36, 0.03], [-0.2, 0.22], [0.08, 0.26], [0.27, 0.12], [0.3, -0.12], [0.17, -0.28], [-0.17, -0.3]];
  for (const [dx, dy] of hojas) {
    const l = Math.sqrt(dx * dx + dy * dy), nx = -dy / l * 0.045, ny = dx / l * 0.045;
    Q([px, py], [px + dx * 0.5 + nx, py + dy * 0.5 + ny], [px + dx, py + dy], [px + dx * 0.5 - nx, py + dy * 0.5 - ny], 0x9cc7b0);
  }
  Q([3.55, 4.83], [4.6, 4.83], [4.3, 4.95], [3.72, 5.0], 0xd9893f);

  // ---------- Ground floor shopfront ----------
  const g = 0.35;
  caja(0.45, 8.55, 0, 0.2, 0.27, g, 'liso', 0x2a2523);
  caja(0.45, 8.55, 2.5, 2.64, 0.25, g, 'liso', ROJO);
  const vit = [[0.5, 1.6], [1.6, 2.75], [4.75, 6.0], [6.0, 7.25], [7.25, 8.5]];
  for (const [a, b] of vit)
    ventana('frente', a, b, 0.2, 2.48, g, {vidrio: VID, marco: 0x2a2220, grosor: 0.06});
  // entrance bay with number
  caja(2.75, 2.9, 0, 2.5, 0.22, g, 'liso', MAD[1]);
  caja(4.6, 4.75, 0, 2.5, 0.22, g, 'liso', MAD[1]);
  caja(2.9, 4.6, 2.12, 2.5, 0.22, g, 'liso', MAD[3]);
  aviso('frente', 3.4, 4.1, 2.17, 2.45, 0.205, '82-17', {fondo: MAD[3], tinta: 0xd8c9a6});
  ventana('frente', 2.9, 3.75, 0.04, 2.12, g, {vidrio: 0x24252a, marco: 0x3a2821, grosor: 0.09});
  ventana('frente', 3.75, 4.6, 0.04, 2.12, g, {vidrio: 0x24252a, marco: 0x3a2821, grosor: 0.09});
  caja(3.64, 3.68, 0.85, 1.35, 0.22, 0.3, 'metal', 0xb0aaa0);
  caja(3.82, 3.86, 0.85, 1.35, 0.22, 0.3, 'metal', 0xb0aaa0);
  // notices stuck on the glass
  const notas = [[1.9, 2.2, 0.22, 0.16, 0xd9cf9a], [4.95, 1.75, 0.3, 0.36, 0xd8d5c6], [4.95, 2.15, 0.26, 0.16, 0xd6c36a],
                 [6.3, 2.1, 0.24, 0.18, 0xe0ddd2], [7.5, 2.1, 0.2, 0.2, 0xd9d4c4], [7.9, 1.75, 0.22, 0.28, 0xe4e1d8]];
  for (const [x, y, w, a, c] of notas) pano('frente', x, x + w, y, y + a, g - 0.02, 'liso', c);

  // ---------- Black canvas awning ----------
  const ax0 = 0.3, ax1 = 8.7, zf = -1.25;
  cuad([ax0, 2.8, zf], [ax1, 2.8, zf], [ax1, 3.5, 0.34], [ax0, 3.5, 0.34], 'liso', NEGRO);
  caja(ax0, ax1, 2.5, 2.8, zf, zf + 0.03, 'liso', 0x29292c);
  caja(ax0, ax1, 2.47, 2.51, zf - 0.02, zf + 0.04, 'metal', 0x3a3a3d);
  for (const x of [ax0, ax1])
    cuad([x, 2.5, zf], [x, 2.8, zf], [x, 3.5, 0.34], [x, 2.62, 0.34], 'liso', 0x262629);
  for (let i = 0; i <= 7; i++) {
    const x = ax0 + i * (ax1 - ax0 - 0.05) / 7;
    cuad([x, 2.815, zf], [x + 0.05, 2.815, zf], [x + 0.05, 3.515, 0.34], [x, 3.515, 0.34], 'metal', 0x38383c);
    cuad([x, 2.52, zf + 0.03], [x + 0.05, 2.52, zf + 0.03], [x + 0.05, 2.66, 0.34], [x, 2.66, 0.34], 'metal', 0x303033);
  }

  // ---------- Party walls and back ----------
  for (const z of [4.3, 7.3, 10.3]) {
    pano('izq', z, z + 0.06, 0, 5.6, -0.0, 'concreto', 0x666669);
    pano('der', z, z + 0.06, 0, 5.6, 9.0, 'concreto', 0x666669);
  }
  rejilla(0.6, 8.4, 3.5, 5.1, 3, 1, (a0, a1, b0, b1) => {
    ventana('fondo', a0, a1, b0, b1, 13.24, {vidrio: 0x46525a, marco: 0x444444, saliente: 0.05, nx: 2});
  }, {margenX: 0.4, margenY: 0.1});
  pano('fondo', 1.2, 2.2, 0, 2.2, 13.3, 'metal', 0x4a4a4c);
  pano('fondo', 4.2, 7.4, 1.1, 2.3, 13.3, 'vidrio', 0x46525a);
}
