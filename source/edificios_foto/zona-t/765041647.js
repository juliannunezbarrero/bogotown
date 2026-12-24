export const medidas = { ancho: 12.7, fondo: 15.6, alto: 3.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const DX = 11.9;   // plane of the right-hand stall fronts
  const R = 1.0;     // depth of the open stall fronts
  const CX = DX - R;
  const PAL = [0xb3322e, 0xd8b13a, 0x2f5f8f, 0xd9d4c8, 0x3f7a4a, 0xc7662c, 0x7a3f6b, 0x2a2a30, 0xc94f7c, 0x8b6a48, 0x4b9aa8, 0xe3dccb];

  // box in facade coordinates: d = distance inwards from the facade plane
  function bx(c, a0, a1, y0, y1, d0, d1, m, col){
    if (c === 'frente') caja(a0, a1, y0, y1, d0, d1, m, col);
    else caja(DX - d1, DX - d0, y0, y1, a0, a1, m, col);
  }
  function pl(c, d){ return c === 'frente' ? d : DX - d; }
  function mix(A, B, t){
    return [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t];
  }
  // corrugated sheet between edge A0-A1 and edge B0-B1
  function chapa(A0, A1, B0, B1, n, c1, c2, h){
    for (let i = 0; i < n; i++){
      const p = mix(A0, A1, i / n), q = mix(A0, A1, (i + 1) / n);
      const r = mix(B0, B1, (i + 1) / n), s = mix(B0, B1, i / n);
      if (i % 2 === 0){ q[1] += h; r[1] += h; } else { p[1] += h; s[1] += h; }
      cuad(p, q, r, s, 'liso', i % 2 === 0 ? c1 : c2);
    }
  }

  // ---------- massing ----------
  caja(0, 12.3, 0, 0.06, 0, 15.6, 'concreto', 0x9a9389);
  caja(0.1, CX, 0, 2.62, R, 15.5, 'liso', 0x2e2a28);
  caja(0, 0.14, 0, 2.8, 0, 15.6, 'concreto', 0x9c988e);
  caja(0, DX, 0, 2.8, 15.42, 15.6, 'concreto', 0xa39d92);
  caja(0, DX, 2.6, 2.8, 0, 15.6, 'liso', 0x55514c);
  pano('fondo', 5.2, 6.2, 0.06, 2.1, 15.6, 'metal', 0x5d6462);

  // ---------- main corrugated roof ----------
  const RX = 6.8, RY = 3.42, Z0 = 2.4;
  chapa([RX, RY, Z0], [RX, RY, 13.3], [12.7, 2.66, Z0], [12.7, 2.66, 13.3], 72, 0xb9b4a6, 0x989487, 0.045);
  chapa([RX, RY, 13.3], [RX, RY, 15.6], [11.6, 2.8, 13.3], [11.6, 2.8, 15.6], 16, 0xa8a397, 0x8b877c, 0.045);
  chapa([0, 2.8, Z0], [0, 2.8, 15.6], [RX, RY, Z0], [RX, RY, 15.6], 80, 0xaaa598, 0x8c887d, 0.045);
  for (const z of [Z0, 15.58]){
    cuad([0, 2.75, z], [DX, 2.75, z], [RX, RY, z], [RX, RY, z], 'liso', 0x6b665e);
  }
  // right part running to the street corner
  chapa([10.2, 2.98, 0], [10.2, 2.98, Z0], [12.7, 2.66, 0], [12.7, 2.66, Z0], 16, 0xb9b4a6, 0x989487, 0.045);
  // ridge capping
  caja(RX - 0.12, RX + 0.12, RY - 0.03, RY + 0.06, Z0, 15.58, 'liso', 0x9d988b);
  // old maroon and patched sheets
  cuad([7.6, 3.38, 5], [11.8, 2.84, 5], [11.8, 2.84, 6.1], [7.6, 3.38, 6.1], 'liso', 0x8d6a60);
  cuad([7.6, 3.38, 9.4], [12.2, 2.79, 9.4], [12.2, 2.79, 10.2], [7.6, 3.38, 10.2], 'liso', 0xc9c4b6);

  // ---------- small irregular gables above the front awning ----------
  function gablete(x0, xm, x1, yb, yp, zf, zb, c1, c2, borde){
    chapa([x0, yb, zf], [x0, yb, zb], [xm, yp, zf], [xm, yp, zb], 14, c1, c2, 0.035);
    chapa([xm, yp, zf], [xm, yp, zb], [x1, yb, zf], [x1, yb, zb], 14, c1, c2, 0.035);
    cuad([x0, 2.7, 0.12], [x1, 2.7, 0.12], [x1, yb, 0.12], [x0, yb, 0.12], 'liso', 0x4b4540);
    cuad([x0, yb, 0.12], [x1, yb, 0.12], [xm, yp, 0.12], [xm, yp, 0.12], 'liso', 0x4b4540);
    cuad([x0, yb - 0.09, zf], [xm, yp - 0.09, zf], [xm, yp + 0.03, zf], [x0, yb + 0.03, zf], 'liso', borde);
    cuad([xm, yp - 0.09, zf], [x1, yb - 0.09, zf], [x1, yb + 0.03, zf], [xm, yp + 0.03, zf], 'liso', borde);
  }
  gablete(0.5, 2.3, 4.3, 2.86, 3.28, -0.3, 2.9, 0xcfc8b4, 0xaaa28e, 0xb8b09c);
  gablete(4.4, 5.3, 6.7, 2.84, 3.05, -0.2, 2.6, 0x9a6f66, 0x7c564f, 0x6e3a36);
  gablete(6.8, 8.5, 10.3, 2.86, 3.36, -0.45, 2.9, 0xd6d0bd, 0xb1aa97, 0xc4bda9);
  gablete(10.0, 11.5, 12.65, 2.84, 3.14, -0.35, 2.5, 0xb4afa2, 0x928e82, 0x2f4a3b);

  // ---------- grey front awning ----------
  const tramos = [0, 2.6, 4.9, 7.7, 10.1, 12.7];
  for (let i = 0; i < tramos.length - 1; i++){
    const a = tramos[i], b = tramos[i + 1], g = i % 2 ? 0x7d7f81 : 0x737577;
    cuad([a, 2.46, -1.1], [b, 2.46, -1.1], [b, 2.86, 0.25], [a, 2.86, 0.25], 'liso', g);
    caja(a, b, 2.3, 2.47, -1.12, -1.07, 'liso', i % 2 ? 0x6b6d70 : 0x626467);
    caja(a, a + 0.04, 2.42, 2.5, -1.1, 0.1, 'metal', 0x4a4c4e);
  }
  caja(12.66, 12.7, 2.42, 2.5, -1.1, 0.1, 'metal', 0x4a4c4e);
  // loose pale flap hanging from the awning
  cuad([7.65, 2.5, -1.13], [7.95, 2.5, -1.13], [8.3, 2.12, -1.13], [8.05, 2.1, -1.13], 'liso', 0xc9c7bf);

  // ---------- green fascia of the right side ----------
  caja(12.6, 12.7, 2.42, 2.68, 0, 13.3, 'liso', 0x2c5a40);
  for (let i = 0; i <= 9; i++){
    const z = 0.05 + i * 1.46;
    caja(11.8, 12.62, 2.52, 2.62, z, z + 0.06, 'metal', 0x3c4a42);
  }

  // ---------- posts and partitions ----------
  for (const x of [0.14, 2.55, 4.85, 8.6, 9.55]){
    caja(x, x + 0.08, 0, 2.62, 0.02, 0.1, 'metal', 0x6d6f70);
    caja(x, x + 0.06, 0, 2.62, 0.1, R, 'liso', 0x4a403a);
  }
  caja(DX - 0.12, DX, 0, 2.62, 0, 0.12, 'metal', 0x9b9d9c);
  for (const z of [1.7, 5.3, 9.65, 11.4, 13.2]){
    caja(DX - 0.08, DX, 0, 2.62, z, z + 0.08, 'metal', 0x59605c);
    caja(CX, DX - 0.08, 0, 2.62, z, z + 0.06, 'liso', 0x453d38);
  }

  // ---------- merchandise helpers ----------
  function vitrina(c, a0, a1, h, nx, ny, s){
    bx(c, a0, a1, 0.05, h, 0.12, 0.6, 'metal', 0xa9acab);
    ventana(c, a0 + 0.02, a1 - 0.02, 0.18, h - 0.03, pl(c, 0.12),
      {vidrio: 0x8fa3a5, marco: 0xc2c5c3, grosor: 0.04, saliente: 0.05, nx: nx, ny: ny});
    const n = Math.round((a1 - a0) / 0.17), dh = (h - 0.25) / ny;
    for (let j = 0; j < ny; j++) for (let i = 0; i < n; i++){
      if ((i * 3 + j * 5 + s) % 4 === 0) continue;
      const a = a0 + 0.08 + i * (a1 - a0 - 0.16) / n;
      const y = 0.22 + j * dh;
      bx(c, a, a + 0.1, y, y + dh * (0.35 + 0.1 * ((i + j) % 3)), 0.09, 0.13, 'liso', PAL[(i * 5 + j * 7 + s) % 12]);
    }
  }
  function estante(c, a0, a1, y0, y1, nx, ny, s){
    ventana(c, a0, a1, y0, y1, pl(c, R), {vidrio: 0x46555a, marco: 0x76716a, grosor: 0.05, nx: 2, ny: ny});
    rejilla(a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.05, nx, ny, (p, q, r, t, i, j) => {
      if ((i + j * 2 + s) % 5 === 0) return;
      bx(c, p, q, r, r + (t - r) * 0.8, R - 0.09, R + 0.01, 'liso', PAL[(i * 7 + j * 5 + s) % 12]);
    }, {margenX: 0.03, margenY: 0.04});
  }
  function prenda(c, a, w, yt, h, col, d){
    bx(c, a + w * 0.18, a + w * 0.82, yt - h, yt, d, R + 0.01, 'liso', col);
    bx(c, a, a + w * 0.2, yt - Math.min(h, 0.62), yt - 0.06, d + 0.04, R + 0.01, 'liso', col);
    bx(c, a + w * 0.8, a + w, yt - Math.min(h, 0.62), yt - 0.06, d + 0.04, R + 0.01, 'liso', col);
  }
  function bolsas(c, a0, a1, n, s, d){
    const w = (a1 - a0) / n;
    for (let i = 0; i < n; i++){
      const a = a0 + i * w, h = 0.3 + 0.07 * ((i * 3 + s) % 4);
      bx(c, a + w * 0.45, a + w * 0.55, 2.4, 2.62, d + 0.03, d + 0.06, 'liso', 0x3a3028);
      bx(c, a + w * 0.12, a + w * 0.88, 2.5 - h, 2.45, d, d + 0.1, 'liso', PAL[(i * 5 + s) % 12]);
    }
  }

  // ---------- main facade, left to right ----------
  // hanging brown and red textiles
  for (let i = 0; i < 6; i++){
    bx('frente', 0.25 + i * 0.16, 0.38 + i * 0.16, 0.25, 1.5, 0.3, R + 0.01, 'liso', [0x5a2724, 0x3b2a26, 0x7a3a30][i % 3]);
  }
  estante('frente', 0.3, 1.2, 1.6, 2.5, 5, 3, 2);
  estante('frente', 1.35, 2.5, 0.3, 2.5, 6, 6, 4);
  bolsas('frente', 0.3, 2.5, 8, 1, 0.15);
  // glass counter
  vitrina('frente', 2.72, 4.75, 1.2, 3, 4, 1);
  estante('frente', 2.75, 4.75, 1.3, 2.5, 9, 3, 7);
  bolsas('frente', 2.75, 4.8, 7, 5, 0.2);
  // clothes: coats below, bright tops above
  const abajo = [0xa87f5c, 0x9a7250, 0x1f3b33, 0x25252a, 0xb9b3b0, 0x55493c, 0x6a5f4c, 0x34363c];
  for (let i = 0; i < 8; i++){
    prenda('frente', 4.98 + i * 0.44, 0.42, 1.42, 1.05 + 0.08 * (i % 3), abajo[i], 0.55 - 0.05 * (i % 2));
  }
  const arriba = [0x8c6547, 0x5b3b35, 0x7a3d3b, 0xc92f78, 0xe0c437, 0xd8d2bd, 0xc9c3b4, 0x3b3d42];
  for (let i = 0; i < 8; i++){
    prenda('frente', 4.98 + i * 0.44, 0.43, 2.12, 0.68, arriba[i], 0.4 + 0.05 * (i % 2));
  }
  const alto = [0x733a36, 0x9b5048, 0xe8e4da, 0x2b2f55, 0xd6cda8, 0xdcb93c, 0x4a7050];
  for (let i = 0; i < 7; i++){
    prenda('frente', 5.05 + i * 0.5, 0.42, 2.6, 0.45, alto[i], 0.25);
  }
  // passage with red tiled floor
  caja(8.68, 9.55, 0.05, 0.08, 0.02, R, 'liso', 0x8a4a3a);
  pano('frente', 8.7, 9.53, 0.08, 2.55, R - 0.02, 'liso', 0x15130f);
  // postcard rack
  caja(9.66, 10.12, 0.05, 1.85, 0.05, 0.3, 'liso', 0xd9d8d2);
  rejilla(9.68, 10.1, 0.35, 1.82, 4, 9, (a, b, c, d, i, j) => {
    caja(a, b, c, d, 0.02, 0.06, 'liso', PAL[(i * 5 + j * 3 + 2) % 12]);
  }, {margenX: 0.012, margenY: 0.03});
  // large glass counter at the corner
  vitrina('frente', 10.2, 11.75, 1.4, 3, 4, 6);
  estante('frente', 9.65, 10.85, 1.45, 2.5, 6, 3, 3);
  bolsas('frente', 9.7, 11.75, 8, 0, 0.12);

  // ---------- right side, from the street corner to the back ----------
  estante('der', 1.05, 1.65, 0.3, 2.5, 3, 6, 5);
  bolsas('der', 0.2, 1.65, 6, 3, 0.1);
  vitrina('der', 1.9, 3.5, 1.2, 3, 4, 3);
  vitrina('der', 3.65, 5.15, 1.25, 3, 4, 8);
  estante('der', 1.85, 5.2, 1.3, 2.5, 14, 3, 1);
  bolsas('der', 1.85, 5.2, 13, 2, 0.12);
  const lat1 = [0xb5342f, 0xc9c5bd, 0x2e3f63, 0x222226, 0xc8b79b, 0xe6e1d6, 0x8a6a4e, 0x6b5140, 0x2b2b2f];
  for (let i = 0; i < 9; i++){
    prenda('der', 5.45 + i * 0.46, 0.44, 1.4, 1.05 + 0.07 * (i % 3), lat1[i], 0.4 + 0.06 * (i % 2));
  }
  const lat2 = [0xc7564a, 0x2f9a55, 0xd9d6d0, 0x4f78c0, 0xe9e6df, 0xd84c8c, 0xb9b19c, 0xc9c4b4, 0x7f9bd0];
  for (let i = 0; i < 9; i++){
    prenda('der', 5.45 + i * 0.46, 0.44, 2.15, 0.7, lat2[i], 0.28 + 0.05 * (i % 2));
  }
  for (let i = 0; i < 8; i++){
    prenda('der', 5.5 + i * 0.51, 0.42, 2.6, 0.42, [0xe5e0d4, 0xb23b36, 0x3d63a8, 0x2b2b30][i % 4], 0.15);
  }
  // striped jumper
  for (let k = 0; k < 4; k++){
    bx('der', 7.4, 7.7, 1.62 + k * 0.13, 1.68 + k * 0.13, 0.24, 0.34, 'liso', 0x26262b);
  }
  // garments near the entrance
  const lat3 = [0x2f6b68, 0x1d1d20, 0xb59a78];
  for (let i = 0; i < 3; i++){
    prenda('der', 9.8 + i * 0.52, 0.48, 1.25, 1.1, lat3[i], 0.3);
    prenda('der', 9.8 + i * 0.52, 0.48, 2.1, 0.75, [0xe05a8f, 0x2f7d4c, 0xc2524a][i], 0.35);
  }
  bolsas('der', 9.8, 11.35, 5, 7, 0.15);
  // dark entrance
  pano('der', 11.5, 13.18, 0.08, 2.55, CX + 0.02, 'liso', 0x15130f);
  caja(CX, DX, 0.05, 0.08, 11.5, 13.18, 'liso', 0x7d4638);
  prenda('der', 11.55, 0.44, 2.2, 1.1, 0xb8443c, 0.5);

  // ---------- magazine kiosk with cream sheet awning ----------
  caja(CX - 0.1, DX - 0.25, 0, 2.62, 13.35, 15.5, 'liso', 0x4a4f50);
  caja(DX - 0.25, DX, 0, 2.62, 13.3, 13.42, 'metal', 0x6a7274);
  caja(DX - 0.25, DX, 0, 2.62, 15.42, 15.6, 'liso', 0xb9b5ab);
  ventana('der', 13.5, 15.35, 1.1, 2.4, DX - 0.25, {vidrio: 0x5f7075, marco: 0xb8b4a6, nx: 3, ny: 3});
  rejilla(13.55, 15.3, 1.15, 2.35, 9, 3, (a, b, c, d, i, j) => {
    if ((i + j) % 4 === 3) return;
    caja(DX - 0.27, DX - 0.17, c, c + (d - c) * 0.7, a, b, 'liso', PAL[(i * 5 + j * 7 + 1) % 12]);
  }, {margenX: 0.02, margenY: 0.04});
  caja(DX - 0.27, DX, 0.05, 1.05, 13.42, 15.42, 'liso', 0x8c8f8c);
  rejilla(13.5, 15.35, 0.2, 1.0, 9, 3, (a, b, c, d, i, j) => {
    caja(DX - 0.02, DX + 0.03, c, d, a, b, 'liso', PAL[(i * 7 + j * 5 + 3) % 12]);
  }, {margenX: 0.02, margenY: 0.03});
  chapa([11.5, 2.86, 13.3], [11.5, 2.86, 15.6], [12.68, 2.48, 13.3], [12.68, 2.48, 15.6], 16, 0xd9c9a0, 0xb8a67c, 0.05);
  for (const z of [13.32, 15.5]) caja(11.8, 12.6, 2.45, 2.52, z, z + 0.06, 'metal', 0x6b6455);
  caja(11.35, 11.6, 2.75, 2.98, 13.3, 15.6, 'liso', 0x8a5f56);

  // ---------- satellite dish near the corner ----------
  const sx = 10.9, sy = 3.52, sz = 3.4;
  caja(sx - 0.03, sx + 0.03, 2.75, sy, sz - 0.03, sz + 0.03, 'metal', 0x55585a);
  caja(sx - 0.2, sx + 0.2, 2.85, 2.96, sz - 0.2, sz + 0.2, 'metal', 0x55585a);
  const pt = (i) => {
    const t = i * Math.PI / 6, u = Math.cos(t) * 0.42, v = Math.sin(t) * 0.38;
    return [sx + 0.04 + u * 0.7 - v * 0.25, sy + v, sz - 0.04 + u * 0.7 + v * 0.25];
  };
  for (let i = 0; i < 12; i += 2){
    cuad([sx, sy, sz], pt(i), pt(i + 1), pt(i + 2), 'metal', 0x6f7375);
  }
}
