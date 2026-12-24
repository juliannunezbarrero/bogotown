export const medidas = { ancho: 9.1, fondo: 24.2, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa58c70, BR2 = 0xb59c80, BR3 = 0x967d63;
  const CON = 0xb3a89a, YESO = 0xcfc9be, GRIS = 0x9da1a6, GRIS2 = 0x868b91;
  const BL = 0xe6e6e2, VID = 0x6d8590, ROOF = 0x8f8a83;

  // ---------- Main volumes, following the lot outline ----------
  const H = 5.8;
  caja(0, 6.9, 0, H, 0.35, 15.8, 'liso', YESO);
  caja(6.9, 9.1, 0, H, 0.35, 6.1, 'liso', YESO);
  caja(6.9, 9.1, 0, H, 9.5, 15.8, 'liso', YESO);
  caja(5.75, 9.1, 0, 3.2, 15.8, 24.1, 'liso', YESO);

  // ---------- Brick front skin with recessed upper windows ----------
  const wins = [[1.3, 3.6], [5.2, 7.7]];
  const wy0 = 3.95, wy1 = 5.35;
  caja(0, 9.1, 0, wy0, 0.2, 0.35, 'ladrillo', BR);
  caja(0, 1.3, wy0, wy1, 0.2, 0.35, 'ladrillo', BR);
  caja(3.6, 5.2, wy0, wy1, 0.2, 0.35, 'ladrillo', BR);
  caja(7.7, 9.1, wy0, wy1, 0.2, 0.35, 'ladrillo', BR);
  caja(0, 9.1, wy1, H, 0.2, 0.35, 'ladrillo', BR);
  for (const [a, b] of wins) {
    const w = b - a, s = w * 0.2;
    const o = { vidrio: VID, marco: BL, grosor: 0.06, saliente: 0.05 };
    ventana('frente', a, a + s, wy0, wy1, 0.35, o);
    ventana('frente', a + s, b - s, wy0, wy1, 0.35, o);
    ventana('frente', b - s, b, wy0, wy1, 0.35, o);
    caja(a - 0.12, b + 0.12, wy0 - 0.13, wy0, 0.04, 0.35, 'concreto', 0xc4b39c);
  }

  // ---------- Projecting concrete band, brick parapet and coping ----------
  caja(0, 9.1, 5.5, 5.8, -0.2, 0.2, 'concreto', CON);
  caja(0, 9.1, 5.8, 6.34, -0.12, 0.35, 'ladrillo', BR);
  const n = 44, cw = 9.1 / n;
  for (let i = 0; i < n; i++) {
    caja(i * cw, Math.min(9.1, (i + 1) * cw), 6.34, 6.5, -0.17, 0.38, 'liso', i % 2 ? BR2 : BR3);
  }

  // ---------- Address and small yellow sign ----------
  aviso('frente', 1.75, 3.45, 3.5, 3.72, 0.18, 'CALLE 104 # 47A - 12', { fondo: 0xa58c70, tinta: 0xf2f2ee });
  caja(3.5, 3.88, 3.08, 3.32, 0.16, 0.2, 'liso', 0xe0a52e);

  // ---------- Ground floor behind the gate ----------
  ventana('frente', 0.5, 3.3, 0.7, 2.25, 0.2, { vidrio: VID, marco: BL, nx: 4 });
  caja(0.4, 3.5, 2.36, 2.62, -0.55, 0.2, 'liso', 0x9a86bd);
  caja(4.0, 4.95, 0, 2.2, 0.13, 0.2, 'liso', 0x6b4a33);
  caja(4.72, 4.78, 0.95, 1.15, 0.08, 0.13, 'metal', 0xc9c9c9);
  caja(5.4, 8.5, 0, 2.3, 0.14, 0.2, 'metal', 0xb9bcc0);
  for (let i = 1; i < 8; i++) {
    const y = i * 0.285;
    caja(5.4, 8.5, y, y + 0.03, 0.11, 0.14, 'metal', GRIS2);
  }

  // ---------- Grey steel street gate ----------
  const g0 = -1.38, g1 = -1.32;
  caja(0, 0.12, 0, 2.4, -1.4, 0.2, 'ladrillo', BR);
  caja(8.98, 9.1, 0, 2.4, -1.4, 0.2, 'ladrillo', BR);
  for (const x of [0, 4.48, 8.96]) {
    caja(x, x + 0.14, 0, 2.7, -1.44, -1.28, 'metal', GRIS);
  }
  for (const [a, b] of [[0.14, 4.48], [4.62, 8.96]]) {
    caja(a, b, 0.12, 1.6, g0, g1, 'metal', GRIS);
    for (const y of [0.08, 0.72, 1.58, 1.76, 2.42]) {
      caja(a, b, y, y + 0.08, -1.42, -1.29, 'metal', GRIS);
    }
    const m = 26, st = (b - a) / m;
    for (let i = 0; i < m; i++) {
      const x = a + (i + 0.5) * st;
      caja(x - 0.02, x + 0.02, 1.6, 2.64, g0, g1, 'metal', GRIS);
      caja(x - 0.035, x + 0.035, 0.16, 1.58, -1.41, g0, 'metal', i % 2 ? GRIS2 : GRIS);
    }
    const mid = (a + b) / 2;
    caja(mid - 0.05, mid + 0.05, 0.08, 2.5, -1.43, -1.28, 'metal', GRIS);
  }

  // Electric fence above the gate
  for (const x of [0.05, 4.53, 9.01]) {
    caja(x, x + 0.04, 2.7, 3.5, -1.38, -1.34, 'metal', 0xb5b8ba);
  }
  for (let i = 0; i < 5; i++) {
    const y = 2.82 + i * 0.15;
    caja(0.05, 9.05, y, y + 0.012, -1.366, -1.354, 'metal', 0x777777);
    for (const x of [0.05, 4.53, 9.01]) {
      caja(x - 0.01, x + 0.05, y - 0.025, y + 0.035, -1.4, -1.33, 'liso', 0x222222);
    }
  }

  // ---------- Roof surfaces and side/back parapets ----------
  techo(0, 6.9, 0.35, 15.8, H + 0.01, 'concreto', ROOF);
  techo(6.9, 9.1, 0.35, 6.1, H + 0.01, 'concreto', ROOF);
  techo(6.9, 9.1, 9.5, 15.8, H + 0.01, 'concreto', ROOF);
  techo(5.75, 9.1, 15.8, 24.1, 3.21, 'concreto', ROOF);
  const P = 6.1;
  caja(0, 0.15, H, P, 0.38, 15.8, 'liso', YESO);
  caja(8.95, 9.1, H, P, 0.38, 6.1, 'liso', YESO);
  caja(8.95, 9.1, H, P, 9.5, 15.8, 'liso', YESO);
  caja(6.75, 6.9, H, P, 5.95, 9.65, 'liso', YESO);
  caja(6.9, 8.95, H, P, 5.95, 6.1, 'liso', YESO);
  caja(6.9, 8.95, H, P, 9.5, 9.65, 'liso', YESO);
  caja(0.15, 8.95, H, P, 15.65, 15.8, 'liso', YESO);
  caja(5.75, 5.9, 3.2, 3.45, 15.8, 24.1, 'liso', YESO);
  caja(8.95, 9.1, 3.2, 3.45, 15.8, 24.1, 'liso', YESO);
  caja(5.9, 8.95, 3.2, 3.45, 23.95, 24.1, 'liso', YESO);

  // ---------- Black water tank on a plinth ----------
  const cx = 4.1, cz = 4.6, yb = 6.35, yt = 7.35, seg = 12;
  caja(cx - 0.65, cx + 0.65, H, yb, cz - 0.65, cz + 0.65, 'concreto', CON);
  for (let i = 0; i < seg; i++) {
    const t0 = i / seg * Math.PI * 2, t1 = (i + 1) / seg * Math.PI * 2;
    const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    const r = 0.52, R = 0.62, q = 0.25;
    cuad([cx + r * c0, yb, cz + r * s0], [cx + r * c1, yb, cz + r * s1],
         [cx + R * c1, yt, cz + R * s1], [cx + R * c0, yt, cz + R * s0], 'liso', 0x24292a);
    cuad([cx + R * c0, yt, cz + R * s0], [cx + R * c1, yt, cz + R * s1],
         [cx + q * c1, 7.52, cz + q * s1], [cx + q * c0, 7.52, cz + q * s0], 'liso', 0x2d3534);
  }
  caja(cx - 0.25, cx + 0.25, 7.45, 7.58, cz - 0.25, cz + 0.25, 'liso', 0x24292a);

  // Small masonry chimney at the left
  caja(0.55, 1.25, H, 6.75, 1.5, 2.1, 'liso', 0xc8bfae);
  caja(0.47, 1.33, 6.75, 6.85, 1.42, 2.18, 'concreto', CON);

  // ---------- Light well and rear windows (inferred) ----------
  const ob = { vidrio: VID, marco: BL, nx: 2 };
  for (const y of [0.95, 3.95]) {
    ventana('der', 6.8, 8.8, y, y + 1.3, 6.9, ob);
    ventana('fondo', 0.7, 2.5, y, y + 1.3, 15.8, ob);
  }
  ventana('fondo', 3.3, 5.1, 3.95, 5.25, 15.8, ob);
  ventana('fondo', 3.3, 5.1, 0.05, 2.25, 15.8, ob);
  ventana('fondo', 6.3, 8.5, 3.95, 5.25, 15.8, ob);
  ventana('izq', 17.2, 19.2, 0.95, 2.25, 5.75, ob);
  ventana('izq', 20.6, 22.6, 0.95, 2.25, 5.75, ob);
  ventana('fondo', 6.5, 8.3, 0.95, 2.25, 24.1, ob);
}
