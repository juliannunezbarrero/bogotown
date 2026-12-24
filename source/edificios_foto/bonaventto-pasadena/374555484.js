export const medidas = { ancho: 24.1, fondo: 33.0, alto: 27.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5714f, BR2 = 0xa5623f, GR = 0x565a63, PAN = 0xa4a9ad, NEG = 0x1c1d20;
  const VID = 0x8fa3b0, BLIND = 0xaebbc0, ALU = 0xb9bec2, HOR = 0x8b8c8c;
  const X = 0.7, Z = 3.15, XD = 14.3, ZF = 28, P = 7.1, H = 2.65, N = 7;
  const R = P + N * H, T = 26.4;
  const fl = k => P + k * H;

  // ---------- TOWER MASSING ----------
  caja(2.3, XD, 0, R, 4.65, ZF, 'ladrillo', BR);
  // front strip, with the balcony column recessed
  caja(X, 6.7, 0, R, Z, 4.65, 'ladrillo', BR);
  caja(8.8, XD, 0, R, Z, 4.65, 'ladrillo', BR);
  caja(6.7, 8.8, 0, P, Z, 4.65, 'ladrillo', BR);
  caja(6.7, 8.8, R - 0.3, R, Z, 4.65, 'ladrillo', BR);
  // side street strip
  caja(X, 2.3, 0, P, 4.65, 9, 'ladrillo', BR);
  caja(X, 2.3, 3.1, P, 9, 27, 'ladrillo', BR);
  caja(X, 2.3, 0, P, 27, ZF, 'ladrillo', BR);
  caja(X, 2.3, P, R, 4.65, 6.8, 'ladrillo', BR);
  caja(X, 2.3, P, R, 17, 22.4, 'ladrillo', BR);
  caja(X, 2.3, P, R, 25, ZF, 'ladrillo', BR);
  caja(X, 2.3, R - 0.3, R, 6.8, 17, 'ladrillo', BR);
  caja(X, 2.3, R - 0.3, R, 22.4, 25, 'ladrillo', BR);
  // roof and parapets
  techo(X + 0.25, XD - 0.25, Z + 0.25, ZF - 0.25, R + 0.02, 'concreto', 0x8d8a84);
  caja(X, XD, R, T, Z, Z + 0.25, 'ladrillo', BR);
  caja(X, XD, R, T, ZF - 0.25, ZF, 'ladrillo', BR);
  caja(X, X + 0.25, R, T, Z + 0.25, ZF - 0.25, 'ladrillo', BR);
  caja(XD - 0.25, XD, R, T, Z + 0.25, ZF - 0.25, 'ladrillo', BR);
  caja(7.5, 11.5, R, 27.8, 13, 18.5, 'ladrillo', BR2);
  techo(7.5, 11.5, 13, 18.5, 27.8, 'concreto', 0x8d8a84);

  // ---------- LOW VOLUMES ----------
  caja(3.6, 9.2, 0, P, 0, Z, 'ladrillo', BR);
  caja(9.2, 19.5, 2.8, P, 0, Z, 'ladrillo', BR);
  caja(9.2, 19.5, 0, 2.8, 0.6, Z, 'liso', 0x17181b);
  caja(19.5, 24, 0, P, 0, Z, 'ladrillo', BR);
  caja(XD, 24, 0, P, Z, 8.9, 'ladrillo', BR);
  caja(XD, 20, 0, P, 8.9, ZF, 'ladrillo', BR);
  caja(0.25, 20, 0, 6.6, ZF, 32.9, 'ladrillo', BR);
  techo(3.75, 23.85, 0.15, Z, P + 0.02, 'concreto', 0xa3907f);
  techo(XD, 23.85, Z, 8.75, P + 0.02, 'concreto', 0xa3907f);
  techo(XD, 19.85, 8.75, ZF, P + 0.02, 'concreto', 0xa3907f);
  techo(0.4, 19.85, ZF, 32.75, 6.62, 'concreto', 0xa3907f);

  // horizontal-bar railing
  function reja(cara, a0, a1, y, p, n, alto) {
    const b = (u0, u1, v0, v1, d) => {
      if (cara === 'frente' || cara === 'fondo') caja(u0, u1, v0, v1, p - d, p + d, 'metal', NEG);
      else caja(p - d, p + d, v0, v1, u0, u1, 'metal', NEG);
    };
    const m = Math.max(1, Math.round((a1 - a0) / 2));
    for (let i = 0; i <= m; i++) {
      const c = a0 + 0.03 + (a1 - a0 - 0.06) * i / m;
      b(c - 0.03, c + 0.03, y, y + alto, 0.025);
    }
    for (let j = 1; j <= n; j++) {
      const v = y + alto * j / n;
      b(a0, a1, v - 0.045, v, 0.03);
    }
  }

  // terrace railing: glass plus black rails
  baranda('frente', 3.65, 23.95, P, 0.12, {alto: 1.15, vidrio: 0xb9c8d0, color: 0x8f9a9f});
  reja('frente', 3.65, 23.95, P, 0.04, 2, 0.85);
  reja('izq', 0.1, Z, P, 3.68, 2, 0.85);
  reja('der', 0.1, 8.85, P, 23.93, 2, 0.85);
  reja('fondo', 20, 23.9, P, 8.83, 2, 0.85);
  reja('der', 8.9, ZF, P, 19.93, 2, 0.85);
  reja('izq', ZF, 32.85, 6.6, 0.33, 3, 0.9);
  reja('fondo', 0.3, 19.95, 6.6, 32.83, 3, 0.9);

  // ---------- MAIN FACADE, GROUND FLOOR ----------
  pano('frente', 4.3, 8.3, 3.25, 3.47, -0.012, 'ladrillo', BR2);
  pano('frente', 4.3, 8.3, 0.83, 1.05, -0.012, 'ladrillo', BR2);
  const mx = [4.4, 4.77, 6.2, 7.85, 8.2];
  for (let i = 0; i < 4; i++) {
    ventana('frente', mx[i], mx[i + 1], 1.05, 2.5, 0, {vidrio: BLIND, marco: ALU, grosor: 0.05});
    ventana('frente', mx[i], mx[i + 1], 2.5, 3.25, 0, {vidrio: BLIND, marco: ALU, grosor: 0.05});
  }
  // garage: steel portal and louvred gates
  pano('frente', 9.1, 19.6, 3.32, 3.54, -0.012, 'ladrillo', BR2);
  caja(9.2, 19.5, 2.78, 3.32, -0.05, 0.1, 'metal', GR);
  caja(14.2, 14.85, 0, 2.78, -0.05, 0.6, 'metal', GR);
  caja(19.35, 19.5, 0, 2.78, -0.05, 0.6, 'metal', GR);
  const gates = [[9.2, 14.2], [14.85, 19.35]];
  for (const g of gates) {
    const c = (g[0] + g[1]) / 2;
    for (let i = 0; i < 20; i++) {
      const y = 0.12 + i * 0.132;
      caja(g[0], g[1], y, y + 0.07, 0.2, 0.25, 'metal', 0x2a2b2f);
    }
    for (const q of [g[0] + 0.04, g[0] + 1.25, c - 0.06, c + 0.06, g[1] - 1.25, g[1] - 0.04])
      caja(q - 0.035, q + 0.035, 0, 2.78, 0.25, 0.31, 'metal', NEG);
  }
  aviso('frente', 11.12, 11.62, 1.4, 1.66, 0.18, 'ATENCION PUERTA AUTOMATICA', {fondo: 0xe9e6e0, tinta: 0xa03020});
  caja(11.1, 11.64, 1.38, 1.68, 0.185, 0.21, 'metal', 0xd8d8d4);
  caja(11.43, 11.57, 3.05, 3.19, -0.16, -0.05, 'liso', 0xc9602c);
  caja(13.05, 13.6, 2.95, 3.38, -0.2, -0.05, 'liso', 0xe4e4e0);
  caja(4.25, 4.42, 3.83, 3.94, -0.22, 0, 'liso', 0xe6e6e6);
  // set-back wall beside the podium
  ventana('frente', 2.2, 3.5, 0, 2.1, Z, {vidrio: 0x7d8890, marco: GR, nx: 2});
  ventana('frente', 2.2, 3.5, 2.1, 2.75, Z, {vidrio: BLIND, marco: ALU});
  ventana('frente', 3.1, 3.4, 5.1, 6.35, Z, {vidrio: BLIND, marco: HOR, grosor: 0.05});

  // ---------- MAIN FACADE, TOWER ----------
  function marcoGris(a0, a1, y0, y1) {
    const z0 = Z - 0.16, w = 0.16;
    caja(a0, a1, y0, y0 + w, z0, Z, 'metal', GR);
    caja(a0, a1, y1 - w, y1, z0, Z, 'metal', GR);
    caja(a0, a0 + w, y0 + w, y1 - w, z0, Z, 'metal', GR);
    caja(a1 - w, a1, y0 + w, y1 - w, z0, Z, 'metal', GR);
    pano('frente', a0 + w, a1 - w, y0 + w, y1 - w, Z - 0.02, 'liso', PAN);
    for (let y = y0 + 0.6; y < y1 - 0.3; y += 0.6)
      pano('frente', a0 + w, a1 - w, y, y + 0.03, Z - 0.03, 'liso', 0x7f858a);
  }
  // left bay: bands on floors 0, 3, 6; two-storey grey frames between them
  for (const k of [0, 3, 6]) {
    const y = fl(k);
    pano('frente', 2.3, 6.2, y + 0.95, y + 2.2, Z - 0.015, 'liso', PAN);
    ventana('frente', 2.3, 2.95, y + 0.95, y + 2.2, Z - 0.02, {vidrio: VID, marco: ALU});
    ventana('frente', 3.0, 5.0, y + 0.95, y + 2.2, Z - 0.02, {vidrio: BLIND, marco: ALU, nx: 2});
    ventana('frente', 5.4, 6.2, y + 0.95, y + 2.2, Z - 0.02, {vidrio: VID, marco: ALU});
  }
  for (const k of [1, 4]) {
    marcoGris(2.8, 6.3, fl(k) + 0.25, fl(k + 2) - 0.1);
    for (const q of [k, k + 1]) {
      const y = fl(q);
      ventana('frente', 3.0, 4.75, y + 0.9, y + 2.15, Z - 0.03, {vidrio: BLIND, marco: ALU, nx: 2});
      ventana('frente', 5.2, 6.1, y + 0.9, y + 2.15, Z - 0.03, {vidrio: VID, marco: ALU});
    }
  }
  // right bay
  for (const k of [0, 5]) {
    marcoGris(9.5, 13, fl(k) + 0.2, fl(k + 2) - 0.2);
    for (const q of [k, k + 1])
      ventana('frente', 9.72, 12.78, fl(q) + 0.85, fl(q) + 2.1, Z - 0.03, {vidrio: VID, marco: ALU, nx: 3});
  }
  for (const k of [2, 3, 4])
    ventana('frente', 9.6, 12.9, fl(k) + 0.9, fl(k) + 2.15, Z, {vidrio: VID, marco: ALU, nx: 3});
  // recessed balcony column
  for (let k = 0; k < N; k++) {
    const y = fl(k);
    if (k > 0) caja(6.7, 8.8, y - 0.3, y + 0.05, Z - 0.05, 4.65, 'concreto', 0x6e7175);
    ventana('frente', 6.85, 8.65, y + 0.08, y + 2.2, 4.65, {vidrio: 0x5f6d76, marco: GR, nx: 2});
    if (k > 0) reja('frente', 6.7, 8.8, y + 0.05, Z + 0.03, 5, 0.95);
  }

  // ---------- SIDE STREET FACADE, GROUND FLOOR ----------
  caja(1.5, 2.3, 0, 3.1, 9, 27, 'liso', 0x3d4047);
  aviso('izq', 4.5, 6.0, 2.68, 3.2, X - 0.02, 'Vival de', {fondo: BR, tinta: 0x1a1512});
  aviso('izq', 3.8, 6.7, 2.08, 2.64, X - 0.02, 'Santa Margarita', {fondo: BR, tinta: 0x1a1512});
  // tall light strip with dark jambs
  caja(X - 0.1, X, 0, 6.5, 7.1, 7.25, 'metal', GR);
  caja(X - 0.1, X, 0, 6.5, 8.2, 8.35, 'metal', GR);
  for (let i = 0; i < 4; i++)
    ventana('izq', 7.25, 8.2, 0.3 + i * 1.55, 1.85 + i * 1.55, X, {vidrio: 0xb4babb, marco: 0x8e9496, grosor: 0.04, saliente: 0.04});
  // steel beam and columns
  caja(X, 1.5, 2.75, 3.1, 9, 27, 'metal', GR);
  for (const c of [11.2, 14.7, 19.0, 21.5, 24.0])
    caja(X - 0.05, 1.3, 0, 2.75, c, c + 0.75, 'metal', GR);
  ventana('izq', 9.2, 11.4, 0.1, 2.7, 1.5, {vidrio: 0x3b4850, marco: GR, nx: 2, ny: 2});
  // timber entrance door
  ventana('izq', 12.0, 13.2, 0, 2.35, 1.5, {vidrio: 0x4a5257, marco: 0x9a6a42, grosor: 0.12, ny: 4});
  aviso('izq', 12.0, 13.2, 2.4, 2.7, 1.48, 'VIVAL', {fondo: 0x3d4047, tinta: 0xc9c9c4});
  ventana('izq', 13.3, 14.9, 0.1, 2.7, 1.5, {vidrio: 0x55656c, marco: GR, ny: 2});
  ventana('izq', 15.3, 19.2, 0.3, 2.65, 1.5, {vidrio: 0xb08a45, marco: GR, nx: 3});
  ventana('izq', 19.7, 21.6, 0.3, 2.65, 1.5, {vidrio: 0x55656c, marco: GR, nx: 2});
  ventana('izq', 22.2, 24.1, 0.3, 2.65, 1.5, {vidrio: 0x55656c, marco: GR, nx: 2});
  for (let i = 0; i < 14; i++)
    caja(1.42, 1.5, 0.1 + i * 0.19, 0.2 + i * 0.19, 24.8, 26.9, 'metal', NEG);

  // slatted projecting box
  caja(0.32, X, 3.62, 6.45, 9, 27.4, 'liso', 0x2b2326);
  caja(0.08, X, 3.48, 3.62, 9, 27.4, 'metal', 0x37343a);
  caja(0.2, X, 3.38, 3.48, 9.1, 27.3, 'liso', 0xc9c8c3);
  caja(0.08, X, 6.45, 6.55, 9, 27.4, 'metal', 0x37343a);
  for (let i = 0; i < 62; i++) {
    const z = 9 + i * 0.3;
    caja(0.1, 0.32, 3.62, 6.45, z, z + 0.1, 'liso', 0x79544b);
  }

  // ---------- SIDE STREET FACADE, TOWER ----------
  for (let k = 0; k < N; k++) {
    const y = fl(k);
    ventana('izq', 3.95, 5.75, y + 0.95, y + 2.15, X, {vidrio: BLIND, marco: ALU, nx: 2});
    ventana('izq', 25.8, 27.2, y + 0.95, y + 2.15, X, {vidrio: VID, marco: ALU, nx: 2});
    ventana('izq', 17.7, 21.7, y + 0.95, y + 2.15, X, {vidrio: VID, marco: ALU, nx: 4});
    // long balcony, alternating full and half length
    const half = k % 2 === 1;
    const ze = half ? 12 : 17;
    if (half) {
      caja(X, 2.3, y - 0.3, y + H - 0.3, 12, 17, 'ladrillo', BR);
      ventana('izq', 12.5, 16.5, y + 0.9, y + 2.1, X, {vidrio: BLIND, marco: ALU, nx: 4});
    }
    if (k > 0) {
      caja(half ? 0.45 : X - 0.05, 2.3, y - 0.3, y + 0.05, 6.8, ze, 'concreto', 0x6e6c6b);
      caja(X - 0.05, 2.3, y - 0.3, y + 0.05, 22.4, 25, 'concreto', 0x6e6c6b);
    }
    reja('izq', 6.8, ze, y + (k > 0 ? 0.05 : 0), half ? 0.52 + (k > 0 ? 0 : 0.3) : X + 0.05, 5, 0.95);
    reja('izq', 22.4, 25, y + (k > 0 ? 0.05 : 0), X + 0.05, 5, 0.95);
    ventana('izq', 7.0, ze - 0.2, y + 0.08, y + 2.2, 2.3, {vidrio: 0x5f6d76, marco: GR, nx: half ? 3 : 6});
    ventana('izq', 22.6, 24.8, y + 0.08, y + 2.2, 2.3, {vidrio: 0x5f6d76, marco: GR, nx: 2});
  }
  // low end volume
  ventana('izq', 28.8, 32.1, 0.95, 3.0, 0.25, {vidrio: BLIND, marco: ALU, nx: 4, ny: 2});

  // ---------- RIGHT SIDE AND BACK (inferred) ----------
  for (let k = 0; k < N; k++) {
    const y = fl(k);
    for (const w of [[5, 6.8], [9, 11.6], [14, 15.4], [18, 20.6], [24, 25.8]])
      ventana('der', w[0], w[1], y + 0.95, y + 2.15, XD, {vidrio: VID, marco: ALU, nx: 2});
    for (const w of [[1.7, 3.7], [5.2, 6.4], [8.2, 9.4], [11.2, 13.2]])
      ventana('fondo', w[0], w[1], y + 0.95, y + 2.15, ZF, {vidrio: VID, marco: ALU, nx: 2});
  }
  for (const a of [3, 8, 13])
    ventana('fondo', a, a + 2.4, 4.2, 5.4, 32.9, {vidrio: VID, marco: ALU, nx: 2});
}
