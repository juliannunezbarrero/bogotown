export const medidas = { ancho: 13.4, fondo: 31.2, alto: 15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.4, TERRA = 0xb06c58, TERRA2 = 0xa7634f, LADO = 0xbd8270;
  const NEGRO = 0x17181b, MARCO = 0x2b2d30, ROOF = 0x77726c;
  const zG = 0.3;            // recessed glass plane
  const zL = 0.85, zB = 1.6; // ground-floor wall plane / back of the shop recesses
  const gx0 = 0.85, gx1 = 12.3, gy0 = 3.75, gy1 = 14.2;
  const zM = 8, zR = 25, yR = 12.4;

  // ---------- Massing ----------
  caja(0, W, 0, 3, zB, zM, 'liso', TERRA2);
  caja(0, W, 3, 14.5, zG, zM, 'concreto', LADO);
  caja(0, W, 0, yR - 0.4, zM, zR, 'concreto', LADO);
  caja(0, W, 0, 3.8, zR, 31.2, 'concreto', LADO);

  // Terracotta frame around the curtain wall
  caja(0, gx0, 3, 15, 0, zG, 'liso', TERRA);
  caja(gx1, W, 3, 15, 0, zG, 'liso', TERRA);
  caja(gx0, gx1, gy1, 15, 0, zG, 'liso', TERRA);
  caja(gx0, gx1, 3, gy0, 0, zG, 'liso', TERRA);
  cuad([gx0, gy1, 0], [gx1, gy1, 0], [gx1, gy1, zG], [gx0, gy1, zG], 'liso', 0x70443a);
  // Soffit of the overhang
  cuad([0, 2.99, 0], [W, 2.99, 0], [W, 2.99, zB], [0, 2.99, zB], 'liso', 0x8a5547);

  // ---------- Roofs and parapets ----------
  techo(0.2, W - 0.2, zG, zM - 0.2, 14.52, 'concreto', ROOF);
  caja(0, 0.2, 14.5, 15, zG, zM, 'concreto', LADO);
  caja(W - 0.2, W, 14.5, 15, zG, zM, 'concreto', LADO);
  caja(0.2, W - 0.2, 14.5, 15, zM - 0.2, zM, 'concreto', LADO);
  techo(0.2, W - 0.2, zM, zR - 0.2, yR - 0.38, 'concreto', ROOF);
  caja(0, 0.2, yR - 0.4, yR, zM, zR, 'concreto', LADO);
  caja(W - 0.2, W, yR - 0.4, yR, zM, zR, 'concreto', LADO);
  caja(0.2, W - 0.2, yR - 0.4, yR, zR - 0.2, zR, 'concreto', LADO);
  techo(0.05, W - 0.05, zR, 31.15, 3.82, 'concreto', ROOF);
  // Skylights on the rear roof
  caja(5.2, 8.2, yR - 0.4, yR - 0.1, 12, 15, 'metal', 0x8b8d8c);
  techo(5.3, 8.1, 12.1, 14.9, yR - 0.08, 'vidrio', 0x7d8f98);

  // ---------- Curtain wall: 10 bays, 4 window rows, 3 dark spandrels ----------
  const n = 10, cw = (gx1 - gx0) / n, hw = 1.9, hs = 0.95;
  const D = 0x34383c, G = 0x5d6263, B = 0x958c7b, L = 0xaeb6b8, V = 0x25383a;
  const tonos = [
    [D, 0x484a4a, D, D, D, D, 0x4b4b46, L, L, L],
    [D, D, 0x43413f, D, D, D, B, D, D, D],
    [G, B, B, B, V, G, B, G, D, G],
    [G, G, G, G, G, G, G, G, G, D]
  ];
  pano('frente', gx0, gx1, gy0, gy1, zG - 0.01, 'liso', NEGRO);
  for (let r = 0; r < 4; r++) {
    const y0 = gy0 + r * (hw + hs), y1 = y0 + hw;
    for (let i = 0; i < n; i++) {
      const a = gx0 + i * cw, b = a + cw, c = tonos[r][i];
      const doble = i === 0 || i === 4 || i === 7;
      if (doble) {
        ventana('frente', a, b, y0, y1 - 0.3, zG - 0.02, {vidrio: c, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2});
        ventana('frente', a, b, y1 - 0.3, y1, zG - 0.02, {vidrio: c, marco: MARCO, grosor: 0.05, saliente: 0.05});
      } else {
        ventana('frente', a, b, y0, y1, zG - 0.02, {vidrio: c, marco: MARCO, grosor: 0.05, saliente: 0.05});
      }
      if (r < 3) pano('frente', a + 0.03, b - 0.03, y1 + 0.03, y1 + hs - 0.03, zG - 0.03, 'vidrio', r === 1 && i === 4 ? 0x142322 : 0x1a1a1f);
    }
  }
  // Continuous mullions and transoms
  for (let i = 0; i <= n; i++) {
    const x = Math.min(gx1 - 0.035, Math.max(gx0 + 0.035, gx0 + i * cw));
    caja(x - 0.035, x + 0.035, gy0, gy1, zG - 0.13, zG, 'metal', 0x3b3d40);
  }
  for (let r = 0; r < 3; r++) {
    const y = gy0 + r * (hw + hs) + hw;
    caja(gx0, gx1, y - 0.03, y + 0.03, zG - 0.11, zG, 'metal', 0x3b3d40);
    caja(gx0, gx1, y + hs - 0.03, y + hs + 0.03, zG - 0.11, zG, 'metal', 0x3b3d40);
  }
  // Notices and posters behind the glass
  const zP = zG - 0.085;
  aviso('frente', gx0 + 5 * cw + 0.06, gx0 + 6 * cw - 0.06, 4.42, 4.88, zP, 'SE ARRIENDA', {fondo: 0xe9c22c, tinta: 0xb5261e});
  aviso('frente', gx0 + 5 * cw + 0.06, gx0 + 6 * cw - 0.06, 3.96, 4.42, zP, '313 207 63 76', {fondo: 0xe9c22c, tinta: 0x222222});
  const y3 = gy0 + hw + hs;
  pano('frente', gx0 + cw + 0.12, gx0 + 2 * cw - 0.12, y3 + 0.35, y3 + 1.65, zP, 'liso', 0x8a6550);
  pano('frente', gx0 + 2 * cw + 0.12, gx0 + 3 * cw - 0.35, y3 + 0.4, y3 + 1.65, zP, 'liso', 0x9c4a45);
  pano('frente', gx0 + 3 * cw + 0.2, gx0 + 4 * cw - 0.15, y3 + 0.3, y3 + 1.6, zP, 'liso', 0x45374a);
  // Pale blind on the top floor
  pano('frente', gx0 + 3 * cw + 0.1, gx0 + 4 * cw - 0.35, 13.2, 14.08, zP, 'liso', 0xb39b78);

  // ---------- Ground floor, set back under the overhang ----------
  const piers = [[0, 0.5], [1.5, 1.95], [5.35, 5.75], [8.7, 9.05], [12.95, 13.4]];
  for (const q of piers) caja(q[0], q[1], 0, 3, zL, zB, 'liso', TERRA2);

  // Arched entrance at the far left
  const cx = 1.0, R = 0.5, ys = 2.05, K = 10;
  pano('frente', 0.5, 1.5, 0, 3, zB - 0.02, 'liso', 0x4a302a);
  ventana('frente', 0.6, 1.4, 0.03, 2.1, zB - 0.03, {vidrio: 0x2a2a2b, marco: 0x3a2925, nx: 2, ny: 3});
  for (let k = 0; k < K; k++) {
    const t0 = Math.PI * (1 - k / K), t1 = Math.PI * (1 - (k + 1) / K);
    const xa = cx + R * Math.cos(t0), ya = ys + R * Math.sin(t0);
    const xb = cx + R * Math.cos(t1), yb = ys + R * Math.sin(t1);
    cuad([xa, ya, zL], [xb, yb, zL], [xb, 3, zL], [xa, 3, zL], 'liso', TERRA2);
    cuad([xa, ya, zL], [xb, yb, zL], [xb, yb, zB], [xa, ya, zB], 'liso', 0x8f5545);
  }

  // Hardware and electrical shop: open front with stacked goods
  pano('frente', 1.95, 5.35, 0, 3, zB - 0.02, 'liso', 0x211f20);
  caja(1.95, 5.35, 2.65, 3, zL + 0.1, zB, 'metal', 0x55504d);
  ventana('frente', 3.45, 5.3, 0.05, 2.6, zB - 0.03, {vidrio: 0x2a2c2e, marco: 0x3a3a3a, nx: 2});
  const sacos = [0xb9a98c, 0x9c4038, 0xc4b69c, 0x6f7f86, 0xb58a45, 0xa9a196];
  for (let c = 0; c < 2; c++) for (let j = 0; j < 6; j++)
    caja(2.05 + c * 0.68, 2.67 + c * 0.68, j * 0.26, j * 0.26 + 0.24 + (j < 5 ? 0.02 : 0), 1.2, zB, 'liso', sacos[(j + c * 2) % 6]);
  // Striped banners on the piers
  caja(5.42, 5.68, 0.5, 2.4, zL - 0.05, zL, 'liso', 0x2c4f94);
  pano('frente', 5.47, 5.63, 1.5, 2.3, zL - 0.06, 'liso', 0xe3b52e);
  caja(1.65, 1.82, 1.2, 2.5, zL - 0.05, zL, 'liso', 0xd7a92c);

  // Froggy's: dark entrance, menu board and green valance
  pano('frente', 5.75, 8.7, 0, 3, zB - 0.02, 'liso', 0x1c1a19);
  ventana('frente', 5.8, 7.55, 0.03, 2.5, zB - 0.03, {vidrio: 0x26231f, marco: 0x35302b, nx: 2});
  ventana('frente', 7.6, 8.65, 0.03, 2.5, zB - 0.2, {vidrio: 0x2f3d38, marco: 0x2a2c2b});
  caja(7.55, 8.7, 0, 2.52, zB - 0.19, zB, 'liso', 0x252928);
  caja(5.75, 8.7, 2.52, 3, zL + 0.05, zB, 'liso', 0x35532f);
  for (let k = 0; k < 6; k++) {
    const x = 5.82 + k * 0.48;
    pano('frente', x, x + 0.34, 2.58 + (k % 2) * 0.08, 2.86 + (k % 2) * 0.06, zL + 0.035, 'liso', k % 2 ? 0x6d9448 : 0x4c7a3a);
  }
  aviso('frente', 5.8, 6.3, 1.7, 2.35, zB - 0.12, 'MENU', {fondo: 0x7c2f2a, tinta: 0xf0e2c4});

  // Deprisa: aluminium and glass shopfront
  caja(9.05, 12.95, 0, 0.25, 1.05, zB, 'liso', 0x77736f);
  caja(9.05, 12.95, 2.65, 3, 1.05, zB, 'metal', 0x918e8a);
  caja(9.05, 12.95, 0.25, 2.65, 1.2, zB, 'liso', 0x3c4245);
  ventana('frente', 9.08, 11.0, 0.25, 2.65, 1.18, {vidrio: 0x5a676b, marco: 0x9a9c9c, nx: 2});
  ventana('frente', 11.0, 11.95, 0.05, 2.65, 1.04, {vidrio: 0x4d5a5f, marco: 0xa5a7a7});
  caja(11.0, 11.95, 0.05, 2.65, 1.06, 1.2, 'liso', 0x3c4245);
  ventana('frente', 11.95, 12.92, 0.25, 2.65, 1.18, {vidrio: 0x5a676b, marco: 0x9a9c9c});
  pano('frente', 9.15, 10.95, 1.25, 1.5, 1.1, 'liso', 0xb9c3c6);
  pano('frente', 12.03, 12.85, 1.25, 1.5, 1.1, 'liso', 0xb9c3c6);
  aviso('frente', 13.05, 13.3, 1.9, 2.5, zL - 0.02, '95', {fondo: 0x9d3a32, tinta: 0xf2e8dc});

  // ---------- Signs on the band ----------
  caja(2.2, 4.6, 3.05, 3.5, -0.06, 0, 'liso', 0xe8e6e2);
  aviso('frente', 2.2, 4.6, 3.27, 3.5, -0.075, 'FERRELECTRICOS 95', {fondo: 0x4a3d86, tinta: 0xf3d13c});
  aviso('frente', 2.2, 4.6, 3.05, 3.27, -0.075, 'CERRAJERIA  ELECTRICIDAD', {fondo: 0xeeeeea, tinta: 0xc22d2a});

  const disco = (x, y, r, z, color) => {
    const m = 16;
    for (let k = 0; k < m; k += 2) {
      const p = j => [x + r * Math.cos(2 * Math.PI * j / m), y + r * Math.sin(2 * Math.PI * j / m), z];
      cuad([x, y, z], p(k), p(k + 1), p(k + 2), 'liso', color);
    }
  };
  disco(5.47, 3.38, 0.36, -0.03, 0x3a3f3a);
  disco(5.47, 3.38, 0.32, -0.045, 0xd9d8cf);
  disco(5.47, 3.38, 0.2, -0.06, 0x68766a);

  caja(5.92, 8.05, 2.92, 3.7, -0.12, 0, 'liso', 0x9a8240);
  aviso('frente', 5.98, 7.99, 2.98, 3.64, -0.14, "Froggy's", {fondo: 0x23301f, tinta: 0xf0dc7a});

  caja(9.6, 12.1, 3.0, 3.72, -0.12, 0, 'metal', 0xc9cbcc);
  aviso('frente', 9.64, 12.06, 3.04, 3.68, -0.14, 'DEPRISA', {fondo: 0xeceeef, tinta: 0x25305f});
  pano('frente', 11.72, 11.98, 3.12, 3.24, -0.155, 'liso', 0xcc2c36);

  // ---------- Back facade (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const y = 4.5 + f * 2.75;
    rejilla(0.8, W - 0.8, y, y + 1.5, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, zR, {vidrio: 0x4a5358, marco: MARCO, nx: 2});
    }, {margenX: 0.3, margenY: 0});
  }
  ventana('fondo', 2, 5, 1.1, 2.6, 31.12, {vidrio: 0x4a5358, marco: MARCO, nx: 3, saliente: 0.05});
  ventana('fondo', 8.5, 9.5, 0.05, 2.3, 31.12, {vidrio: 0x3d4549, marco: MARCO, saliente: 0.05});
  pano('fondo', 1.95, 5.05, 1.05, 2.65, 31.2, 'vidrio', 0x4a5358);
  pano('fondo', 8.45, 9.55, 0.02, 2.35, 31.2, 'metal', 0x4d4a47);
  // Small high windows where the front block rises above the rear roof
  ventana('fondo', 3, 4.4, 13.1, 14.0, zM, {vidrio: 0x4a5358, marco: MARCO, nx: 2});
  ventana('fondo', 9, 10.4, 13.1, 14.0, zM, {vidrio: 0x4a5358, marco: MARCO, nx: 2});
}
