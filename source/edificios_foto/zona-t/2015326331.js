export const medidas = { ancho: 10, fondo: 14.8, alto: 5.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e5e6, PANEL = 0xd6d8db, SEAM = 0xb9bcc0, NEGRO = 0x222326, VERDE = 0x3f6b2c,
        TOLDO = 0x0f5a45, MAD = 0xc2a070, MADO = 0x9c7d50, GRIS = 0xc9c8c4;
  const F = 0.6;

  // ---------- Massing ----------
  caja(0.1, 3.9, 0, 3.2, F, 12.1, 'liso', W);
  caja(3.9, 5.9, 0, 3.2, 2.0, 12.1, 'liso', 0x2b2b2d);
  caja(5.9, 10, 0, 3.2, F, 12.1, 'liso', VERDE);
  caja(0.1, 10, 3.2, 5.2, F, 12.1, 'liso', W);
  caja(0.1, 3.9, 0, 4.7, 12.1, 14.8, 'concreto', GRIS);
  // white party wall and rear wall on the right-hand part
  pano('der', F, 12.1, 0, 3.2, 9.999, 'liso', W);
  pano('fondo', 5.9, 10, 0, 3.2, 12.11, 'liso', W);
  pano('fondo', 3.9, 5.9, 0, 3.2, 12.11, 'liso', W);

  // ---------- Upper screen of perforated white panels ----------
  const U = 0.46;
  caja(0.1, 10, 3.2, 5.45, U, F + 0.1, 'liso', PANEL);
  cuad([0.1, 3.2, U], [10, 3.2, U], [10, 3.2, F], [0.1, 3.2, F], 'liso', SEAM);
  // old windows faintly visible through the mesh
  [[0.35, 0.95], [1.3, 1.95], [2.3, 2.85], [3.3, 4.7], [5.4, 6.0], [6.5, 7.6], [8.3, 9.5]].forEach(([a, b], i) => {
    const y0 = i === 3 ? 4.68 : 3.75;
    pano('frente', a, b, y0, 5.1, U - 0.006, 'liso', 0xcbced2);
    pano('frente', (a + b) / 2 - 0.02, (a + b) / 2 + 0.02, y0, 5.1, U - 0.01, 'liso', 0xdcdee0);
  });
  for (let i = 0; i <= 10; i++) {
    const x = 0.1 + i * 0.988;
    caja(x, x + 0.02, 3.2, 5.45, U - 0.02, U, 'liso', SEAM);
  }
  caja(0.1, 10, 3.18, 3.25, U - 0.03, U, 'metal', 0xc4c6c8);
  // dark coping
  caja(0.1, 10, 5.43, 5.55, U - 0.05, F + 0.14, 'metal', 0x2c2e33);

  // ---------- RPM RECORDS logo ----------
  const L = U - 0.06, cx = 4.55, cy = 4.05, R = 0.46;
  caja(3.5, cx, cy - R, cy + R, L, U, 'liso', NEGRO);
  const N = 12;
  const P = (r, k, z, ox) => {
    const a = -Math.PI / 2 + Math.PI * k / N;
    return [cx + ox + r * Math.cos(a), cy + r * Math.sin(a), z];
  };
  for (let k = 0; k < N; k++) {
    cuad([cx, cy, L], P(R, k, L, 0), P(R, k + 0.5, L, 0), P(R, k + 1, L, 0), 'liso', NEGRO);
    cuad(P(R, k, L, 0), P(R, k + 1, L, 0), P(R, k + 1, U, 0), P(R, k, U, 0), 'liso', NEGRO);
  }
  // white crescent
  for (let k = 0; k < N; k++) {
    const w0 = 0.13 * Math.sin(Math.PI * k / N), w1 = 0.13 * Math.sin(Math.PI * (k + 1) / N);
    const a = P(0.27, k, L - 0.012, 0.03), b = P(0.27, k + 1, L - 0.012, 0.03);
    cuad(a, b, [b[0] - w1, b[1], b[2]], [a[0] - w0, a[1], a[2]], 'liso', 0xf2f2f2);
  }
  aviso('frente', 3.56, 4.56, 4.0, 4.44, L - 0.01, 'RPM', { fondo: NEGRO, tinta: 0xf4f4f4 });
  aviso('frente', 3.56, 4.6, 3.75, 3.98, L - 0.01, 'RECORDS', { fondo: NEGRO, tinta: 0xf4f4f4 });

  // ---------- Long black sign band and lower canopy ----------
  caja(3.45, 10, 2.68, 3.18, 0.32, F, 'liso', NEGRO);
  aviso('frente', 3.6, 9.95, 2.73, 3.13, 0.31, 'RPM RECORDS • VINILO • MUSICA • CAFÉ', { fondo: NEGRO, tinta: 0xf2f2f2 });
  caja(3.6, 6.3, 2.42, 2.68, 0.12, F, 'liso', 0x35363a);
  cuad([3.45, 2.68, 0.32], [10, 2.68, 0.32], [10, 2.68, F], [3.45, 2.68, F], 'liso', NEGRO);
  cuad([3.6, 2.42, 0.12], [6.3, 2.42, 0.12], [6.3, 2.42, F], [3.6, 2.42, F], 'liso', 0x1d1d1f);
  caja(4.7, 4.9, 2.68, 2.76, 0.16, 0.32, 'metal', 0xdadada);

  // ---------- Left ground floor: papered window and wooden door ----------
  caja(0.1, 3.9, 0, 0.12, F - 0.03, F, 'concreto', 0xa9a8a4);
  ventana('frente', 0.3, 2.15, 0.5, 2.35, F, { vidrio: 0x2c3338, marco: 0xe9e4d8, grosor: 0.06 });
  rejilla(0.37, 2.08, 0.56, 1.85, 5, 1, (a, b, y0, y1, i) => {
    pano('frente', a, b, y0, y1 - (i % 2) * 0.12, F - 0.025, 'liso', i % 2 ? 0xb8a27c : 0xc6b18b);
  }, { margenX: 0.005, margenY: 0 });
  for (let i = 0; i <= 10; i++) {
    const x = 0.37 + i * 0.169;
    caja(x, x + 0.018, 0.54, 2.31, F - 0.05, F - 0.03, 'metal', i % 2 ? 0x8d7d62 : 0x1d1e20);
  }
  [1.9, 2.1].forEach(y => caja(0.34, 2.11, y, y + 0.02, F - 0.055, F - 0.03, 'metal', 0x1d1e20));
  pano('frente', 1.88, 2.03, 2.05, 2.25, F - 0.06, 'liso', 0xe0c62e);

  caja(2.22, 3.3, 0.05, 2.38, F - 0.05, F, 'liso', 0xd8c39a);
  caja(2.29, 3.23, 0.08, 2.31, F - 0.075, F - 0.05, 'liso', MAD);
  rejilla(2.35, 3.17, 0.2, 2.22, 2, 3, (a, b, y0, y1) => {
    pano('frente', a, b, y0, y1, F - 0.08, 'liso', MADO);
    pano('frente', a + 0.035, b - 0.035, y0 + 0.035, y1 - 0.035, F - 0.085, 'liso', 0xcbab7b);
  }, { margenX: 0.05, margenY: 0.06 });
  caja(3.13, 3.17, 1.05, 1.13, F - 0.12, F - 0.075, 'metal', 0x6b6b6b);

  // ---------- Recessed RPM entrance ----------
  cuad([3.9, 2.6, F], [5.9, 2.6, F], [5.9, 2.6, 2.0], [3.9, 2.6, 2.0], 'liso', 0x232325);
  pano('frente', 3.9, 5.9, 2.4, 3.2, F, 'liso', NEGRO);
  techo(3.9, 5.9, F, 2.0, 0.03, 'concreto', 0x77736d);
  pano('der', F, 2.0, 0, 2.6, 3.91, 'liso', 0x3a3a3d);
  ventana('frente', 3.98, 4.85, 0.08, 2.35, 2.0, { vidrio: 0x3b4449, marco: 0xe6e6e4, grosor: 0.08 });
  [[4.1, 1.45, 0xb8443a], [4.45, 1.45, 0xd9d5c8], [4.1, 0.85, 0xe0ddd4], [4.45, 0.85, 0x4b5d73]].forEach(([x, y, c]) =>
    pano('frente', x, x + 0.27, y, y + 0.42, 1.93, 'liso', c));
  // oblique black wall carrying the menu board
  const ob = (t, y, d) => [4.9 + t * 0.581 - d * 0.814, y, 2.0 - t * 0.814 - d * 0.581];
  const obq = (t0, t1, y0, y1, d, c) => cuad(ob(t0, y0, d), ob(t1, y0, d), ob(t1, y1, d), ob(t0, y1, d), 'liso', c);
  obq(0, 1.72, 0, 2.6, 0, 0x29292b);
  obq(0.5, 1.12, 1.05, 2.02, 0.015, 0xc99a3f);
  obq(0.56, 1.06, 1.11, 1.96, 0.025, 0x1b1b1c);
  obq(0.7, 0.92, 1.68, 1.86, 0.032, 0xe8e8e8);
  for (let i = 0; i < 5; i++) obq(0.63, 0.99 - (i % 2) * 0.08, 1.2 + i * 0.085, 1.225 + i * 0.085, 0.032, 0xcfcfcf);

  // ---------- Green "Tulia" shopfront ----------
  caja(5.88, 6.35, 0, 2.42, F - 0.12, F, 'liso', 0x55803a);
  aviso('frente', 5.72, 6.2, 2.2, 2.4, 0.11, '78 - 58', { fondo: 0x1c1c1e, tinta: 0xffffff });
  caja(6.35, 10, 0, 0.35, F - 0.05, F, 'liso', 0x2f5424);
  ventana('frente', 7.95, 9.8, 0.4, 2.1, F, { vidrio: 0x27352f, marco: 0x2c4f22, nx: 3, ny: 1 });
  // round yellow sign
  const tx = 7.12, ty = 1.62, tr = 0.5, tz = F - 0.06;
  const C = (k, z) => [tx + tr * Math.cos(k * Math.PI / 12), ty + tr * Math.sin(k * Math.PI / 12), z];
  for (let k = 0; k < 24; k += 2) {
    cuad([tx, ty, tz], C(k, tz), C(k + 1, tz), C(k + 2, tz), 'liso', 0xe0ac2b);
    cuad(C(k, tz), C(k + 2, tz), C(k + 2, F), C(k, F), 'liso', 0xa87b1c);
  }
  aviso('frente', tx - 0.38, tx + 0.38, ty - 0.04, ty + 0.26, tz - 0.01, 'Tulia', { fondo: 0xe0ac2b, tinta: 0x22201a });
  aviso('frente', tx - 0.2, tx + 0.2, ty - 0.24, ty - 0.08, tz - 0.01, 'CAFÉ', { fondo: 0xe0ac2b, tinta: 0x22201a });

  // green awning on slim posts
  const A0 = 6.35, A1 = 9.95, AZ = -0.85;
  cuad([A0, 2.66, 0.32], [A1, 2.66, 0.32], [A1, 2.4, AZ], [A0, 2.4, AZ], 'liso', TOLDO);
  cuad([A0, 2.4, AZ], [A1, 2.4, AZ], [A1, 2.12, AZ], [A0, 2.12, AZ], 'liso', 0x0c4a39);
  [A0, A1].forEach(x =>
    cuad([x, 2.66, 0.32], [x, 2.4, AZ], [x, 2.12, AZ], [x, 2.3, 0.32], 'liso', 0x0c4a39));
  [A0, A1 - 0.06].forEach(x => caja(x, x + 0.06, 0, 2.42, AZ + 0.01, AZ + 0.07, 'metal', 0x2d5a2a));

  // ---------- Roof: low gable of metal sheets behind the parapet ----------
  const RZ = 5.5, RY = 5.9, E = 5.2;
  inclinado(0.1, 10, 5.3, F + 0.1, RY, RZ, 'metal', 0x5e7898);
  inclinado(0.1, 10, RY, RZ, E, 12.1, 'metal', 0x8e989f);
  [0.1, 10].forEach(x =>
    cuad([x, E, F + 0.1], [x, 5.3, F + 0.1], [x, RY, RZ], [x, E, 12.1], 'liso', W));
  for (let i = 1; i < 14; i++) {
    const x = 0.1 + i * 0.707;
    inclinado(x, x + 0.04, 5.315, F + 0.12, RY + 0.012, RZ, 'metal', 0x49617e);
    inclinado(x, x + 0.04, RY + 0.012, RZ, E + 0.012, 12.09, 'metal', 0x747e85);
  }
  caja(0.1, 10, RY - 0.06, RY + 0.03, RZ - 0.1, RZ + 0.1, 'metal', 0x6f7b85);
  // rear wing roof
  caja(0.1, 3.9, 4.7, 4.85, 14.65, 14.8, 'concreto', 0xb5b3ad);
  caja(0.1, 0.25, 4.7, 4.85, 12.1, 14.65, 'concreto', 0xb5b3ad);
  caja(3.75, 3.9, 4.7, 4.85, 12.1, 14.65, 'concreto', 0xb5b3ad);
  techo(0.25, 3.75, 12.1, 14.65, 4.72, 'concreto', 0x8c8a86);

  // ---------- Razor-wire coil on the parapet ----------
  const wz = F, wr = 0.17, wy = 5.55 + wr - 0.01;
  for (let i = 0; i < 30; i++) {
    const x = 0.32 + i * 0.32;
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4, b = (k + 1) * Math.PI / 4, r = wr - 0.014;
      const q = (t, rr) => [x + rr * Math.cos(t), wy + rr * Math.sin(t), wz + 0.04 * Math.cos(t)];
      cuad(q(a, wr), q(b, wr), q(b, r), q(a, r), 'metal', 0x8b8f94);
    }
  }
  caja(0.12, 9.98, wy - 0.006, wy + 0.006, wz - 0.006, wz + 0.006, 'metal', 0x777b80);
  for (let i = 0; i < 6; i++) {
    const x = 0.15 + i * 1.95;
    caja(x, x + 0.03, 5.5, 5.9, wz - 0.015, wz + 0.015, 'metal', 0x5c6065);
  }

  // ---------- Inferred rear facades ----------
  const vb = { vidrio: 0x45525a, marco: 0xd8d8d4, nx: 2 };
  ventana('fondo', 0.7, 1.9, 3.1, 4.2, 14.8, vb);
  ventana('fondo', 2.3, 3.4, 3.1, 4.2, 14.8, vb);
  ventana('fondo', 0.7, 1.9, 0.9, 2.1, 14.8, vb);
  caja(2.4, 3.3, 0, 2.1, 14.75, 14.79, 'metal', 0x7d8286);
  pano('fondo', 2.4, 3.3, 0.02, 2.1, 14.8, 'metal', 0x7d8286);
  ventana('fondo', 4.6, 6.2, 3.6, 4.8, 12.11, vb);
  ventana('fondo', 7.4, 9.0, 3.6, 4.8, 12.11, vb);
  ventana('fondo', 4.6, 6.2, 0.9, 2.2, 12.11, vb);
  ventana('fondo', 7.4, 9.0, 0.9, 2.2, 12.11, vb);
}
