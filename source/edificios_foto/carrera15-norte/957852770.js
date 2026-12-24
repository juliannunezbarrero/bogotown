export const medidas = { ancho: 14.5, fondo: 25.1, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BEIGE = 0xcfab7e, NARANJA = 0xc9794f, MADERA = 0x8a4f2c, NEGRO = 0x26272b;
  const GRIS = 0x85868a, TEJA = 0x8a3f38, VID = 0x2c363c, AZUL = 0x22427f, OSCURO = 0x3a3432;
  const W = 13.9, F = 0.8, B = 12.5;

  // ---------- Main volumes ----------
  caja(0, W, 0, 5.45, F, 10.5, 'concreto', BEIGE);
  caja(0, B, 0, 2.9, 10.5, 25, 'concreto', BEIGE);
  caja(0, B, 2.9, 5.1, 10.5, 14, 'concreto', BEIGE);
  caja(0, 11.2, 2.9, 5.1, 14, 19, 'concreto', 0xb99a74);
  caja(0, B, 2.9, 5.1, 19, 25, 'concreto', BEIGE);

  // ---------- Front hipped roof ----------
  caja(0, 14.5, 5.42, 5.5, 0.1, 10.5, 'liso', 0x70442c);
  const y0 = 5.5, H = 1.5, xl = 3, xr = 10.7, zt = 4.3;
  cuad([0, y0, 0.1], [14.5, y0, 0.1], [xr, y0 + H, zt], [xl, y0 + H, zt], 'liso', 0x6d302c);
  cuad([0, y0, 0.1], [xl, y0 + H, zt], [xl, y0 + H, 10.5], [0, y0, 10.5], 'liso', TEJA);
  cuad([14.5, y0, 0.1], [xr, y0 + H, zt], [xr, y0 + H, 10.5], [14.5, y0, 10.5], 'metal', GRIS);
  cuad([0, y0, 10.5], [14.5, y0, 10.5], [xr, y0 + H, 10.5], [xl, y0 + H, 10.5], 'concreto', BEIGE);
  techo(xl, xr, zt, 10.5, y0 + H, 'metal', GRIS);
  // clay tile rolls, laid in overlapping courses
  const P = (x, t, d) => [x, y0 + H * t + d, 0.1 + 4.2 * t];
  const tonos = [0x8f433b, 0x7e3833, 0x9b4d42];
  const nc = 46, cw = 14.5 / nc, filas = 7;
  for (let i = 0; i < nc; i++) {
    const a = i * cw, b = a + cw, m = (a + b) / 2;
    const tm = Math.min(1, m / xl, (14.5 - m) / (14.5 - xr));
    for (let k = 0; k < filas; k++) {
      const t0 = k / filas, t1 = Math.min((k + 1) / filas, tm);
      if (t1 - t0 < 0.02) continue;
      const c = tonos[(i * 2 + k * 5) % 3];
      cuad(P(a, t0, 0.05), P(m, t0, 0.15), P(m, t1, 0.09), P(a, t1, 0.01), 'liso', c);
      cuad(P(m, t0, 0.15), P(b, t0, 0.05), P(b, t1, 0.01), P(m, t1, 0.09), 'liso', c);
    }
  }
  // ridge and hip caps
  caja(xl, xr, y0 + H - 0.05, y0 + H + 0.15, zt - 0.12, zt + 0.12, 'liso', 0x7a3732);
  const lima = (x0, x1) => {
    const ym = y0 + H;
    cuad([x0, y0 + 0.16, 0.1], [x1, ym + 0.16, zt], [x1 - 0.14, ym + 0.02, zt + 0.1], [Math.max(0, x0 - 0.14), y0 + 0.02, 0.2], 'liso', 0x7a3732);
    cuad([x0, y0 + 0.16, 0.1], [x1, ym + 0.16, zt], [x1 + 0.14, ym + 0.02, zt + 0.1], [Math.min(14.5, x0 + 0.14), y0 + 0.02, 0.2], 'liso', 0x7a3732);
  };
  lima(0.02, xl);
  lima(14.48, xr);
  // grey corrugated sheets on the side slope
  const Q = (z, t, d) => [14.5 - (14.5 - xr) * t, y0 + H * t + d, z];
  const ns = 34, sw = 10.4 / ns;
  for (let i = 0; i < ns; i++) {
    const a = 0.1 + i * sw, b = a + sw, m = (a + b) / 2;
    const t = Math.min(1, (m - 0.1) / 4.2);
    cuad(Q(a, 0, 0.01), Q(m, 0, 0.08), Q(m, t, 0.08), Q(a, t, 0.01), 'metal', 0x8f9092);
    cuad(Q(m, 0, 0.08), Q(b, 0, 0.01), Q(b, t, 0.01), Q(m, t, 0.08), 'metal', 0x77787b);
  }
  // timber rafters under the eaves
  for (let x = 0.15; x < 14.3; x += 0.7) caja(x, x + 0.1, 5.28, 5.42, 0.18, F, 'liso', MADERA);
  for (let z = 0.95; z < 10.3; z += 0.7) caja(W, 14.42, 5.28, 5.42, z, z + 0.1, 'liso', MADERA);

  // ---------- Rear roof ----------
  caja(0, 12.9, 5.1, 5.22, 10.5, 25, 'liso', 0x6a5a4c);
  cuad([12.9, 5.22, 10.5], [6.4, 6.1, 10.5], [6.4, 6.1, 25], [12.9, 5.22, 25], 'metal', GRIS);
  cuad([0, 5.22, 10.5], [6.4, 6.1, 10.5], [6.4, 6.1, 25], [0, 5.22, 25], 'metal', GRIS);
  cuad([0, 5.22, 25], [6.4, 6.1, 25], [12.9, 5.22, 25], [6.4, 5.22, 25], 'concreto', BEIGE);
  for (let z = 10.7; z < 24.8; z += 0.5)
    cuad([12.9, 5.25, z], [6.4, 6.13, z], [6.4, 6.13, z + 0.2], [12.9, 5.25, z + 0.2], 'metal', 0x9a9b9c);

  // ---------- Main facade, upper floor ----------
  const marco = { vidrio: VID, marco: MADERA, grosor: 0.1 };
  ventana('frente', 1.2, 2.7, 3.65, 5.05, F, { ...marco, nx: 2, ny: 1 });
  ventana('frente', 10.1, 13.0, 3.4, 5.25, F, { ...marco, grosor: 0.12, nx: 3, ny: 1 });
  caja(13.72, 13.98, 3.35, 5.42, F - 0.08, F + 0.18, 'liso', MADERA);

  // CAFÉ DEL EJE: raised white letters on a rail
  caja(10.1, 13.8, 3.3, 3.37, 0.56, F, 'metal', NEGRO);
  const E = [[0, 0.25, 0, 1], [0.25, 1, 0, 0.17], [0.25, 0.85, 0.42, 0.58], [0.25, 1, 0.83, 1]];
  const L = {
    C: [[0, 0.25, 0, 1], [0.25, 1, 0, 0.17], [0.25, 1, 0.83, 1]],
    A: [[0, 0.25, 0, 1], [0.75, 1, 0, 1], [0.25, 0.75, 0.83, 1], [0.25, 0.75, 0.35, 0.5]],
    F: [[0, 0.25, 0, 1], [0.25, 0.85, 0.42, 0.58], [0.25, 1, 0.83, 1]],
    E: E,
    X: E.concat([[0.4, 0.75, 1, 1.18]]),
    D: [[0, 0.25, 0, 1], [0.25, 0.8, 0, 0.17], [0.25, 0.8, 0.83, 1], [0.75, 1, 0.1, 0.9]],
    L: [[0, 0.25, 0, 1], [0.25, 1, 0, 0.17]],
    J: [[0.7, 1, 0, 1], [0, 0.7, 0, 0.17], [0, 0.25, 0.17, 0.4]]
  };
  const texto = 'CAFX DEL EJE';
  for (let i = 0; i < texto.length; i++) {
    const g = L[texto[i]];
    if (!g) continue;
    const x = 10.2 + i * 0.3;
    for (const r of g)
      caja(x + r[0] * 0.23, x + r[1] * 0.23, 3.37 + r[2] * 0.52, 3.37 + r[3] * 0.52, 0.58, 0.68, 'liso', 0xf2f2f0);
  }

  // ---------- Left shop with blue awning ----------
  pano('frente', 0.1, 5.35, 0, 3.0, F - 0.01, 'liso', 0x5a4a40);
  ventana('frente', 0.4, 1.9, 0.5, 2.5, F - 0.02, { vidrio: VID, marco: 0xd8d8d4, nx: 2, ny: 1 });
  ventana('frente', 2.0, 3.9, 0.5, 2.5, F - 0.02, { vidrio: 0x40505a, marco: 0xd8d8d4, nx: 2, ny: 1 });
  aviso('frente', 0.5, 1.75, 1.35, 1.8, F - 0.12, 'CAFÉ', { fondo: 0x2b2b2b, tinta: 0xf0f0f0 });
  aviso('frente', 2.1, 3.1, 1.6, 2.0, F - 0.12, 'LASAGNA', { fondo: 0xe8e4da, tinta: 0x5a3a2a });
  pano('frente', 3.15, 3.85, 0.6, 1.8, F - 0.12, 'liso', 0x3b93c4);
  caja(4.05, 5.2, 0, 2.6, F - 0.06, F, 'metal', 0x35363a);
  for (let y = 0.2; y < 2.5; y += 0.2) caja(4.05, 5.2, y, y + 0.05, F - 0.1, F - 0.06, 'metal', 0x4a4b50);
  inclinado(0.15, 5.3, 2.4, -1.2, 3.2, F, 'liso', AZUL);
  cuad([0.15, 2.4, -1.2], [0.15, 3.2, F], [0.15, 2.95, F], [0.15, 2.12, -1.2], 'liso', AZUL);
  cuad([5.3, 2.4, -1.2], [5.3, 3.2, F], [5.3, 2.95, F], [5.3, 2.12, -1.2], 'liso', AZUL);
  caja(0.15, 5.3, 2.12, 2.42, -1.22, -1.18, 'liso', AZUL);
  aviso('frente', 0.3, 5.15, 2.14, 2.38, -1.24, 'Frutas, Smoothies, Sandwiches, Café', { fondo: AZUL, tinta: 0xffffff });

  // ---------- Café ground floor ----------
  pano('frente', 5.5, 13.85, 0, 3.2, F - 0.01, 'liso', OSCURO);
  rejilla(5.7, 13.7, 0.75, 2.55, 5, 1, (a0, a1, b0, b1) => {
    ventana('frente', a0, a1, b0, b1, F - 0.02, { vidrio: VID, marco: MADERA, grosor: 0.09, nx: 2, ny: 2 });
  }, { margenX: 0.12, margenY: 0 });
  for (let i = 0; i <= 5; i++) {
    const x = 5.55 + i * 1.62;
    caja(x, x + 0.16, 0, 3.0, F - 0.14, F, 'liso', MADERA);
  }
  for (const y of [0.15, 0.35, 0.55]) caja(5.6, 13.8, y, y + 0.1, F - 0.1, F, 'liso', 0x9c6238);

  // large black awning
  inclinado(5.5, 14.4, 2.35, -1.42, 3.35, F, 'liso', NEGRO);
  inclinado(5.5, 14.4, 2.31, -1.42, 3.31, F, 'liso', 0x1c1d20);
  caja(5.5, 14.4, 2.1, 2.37, -1.44, -1.4, 'liso', NEGRO);
  for (const x of [5.5, 14.4])
    cuad([x, 2.35, -1.42], [x, 3.35, F], [x, 3.1, F], [x, 2.1, -1.42], 'liso', NEGRO);
  for (const x of [5.55, 9.9, 14.25]) caja(x, x + 0.07, 0, 2.36, -1.4, -1.33, 'metal', 0x303136);
  for (let x = 7.3; x < 14; x += 1.8)
    cuad([x, 2.365, -1.42], [x + 0.04, 2.365, -1.42], [x + 0.04, 3.365, F], [x, 3.365, F], 'liso', 0x3a3b40);

  // round blade sign at the awning corner
  const disco = (cx, cy, r, z, c) => {
    const p = [];
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      p.push([cx + r * Math.cos(a), cy + r * Math.sin(a), z]);
    }
    for (let i = 1; i < 11; i += 2) cuad(p[0], p[i], p[i + 1], p[(i + 2) % 12], 'liso', c);
  };
  disco(13.95, 2.6, 0.42, -1.45, 0x18191b);
  disco(13.95, 2.6, 0.36, -1.465, 0xf0efea);
  aviso('frente', 13.67, 14.23, 2.49, 2.71, -1.48, 'CAFÉ DEL EJE', { fondo: 0x18191b, tinta: 0xffffff });

  // ---------- Right side facade: upper floor ----------
  ventana('der', 1.15, 4.1, 3.45, 5.2, W, { ...marco, grosor: 0.12, nx: 2, ny: 1 });
  pano('der', 2.95, 3.8, 4.2, 4.95, W + 0.09, 'liso', 0x2f7a55);
  for (const y of [4.32, 4.53, 4.74]) pano('der', 3.05, 3.7, y, y + 0.1, W + 0.1, 'liso', 0xe6efe8);
  ventana('der', 5.5, 7.7, 3.75, 5.1, W, { ...marco, nx: 2, ny: 1 });
  ventana('der', 8.9, 10.0, 4.0, 5.0, W, { ...marco, nx: 2, ny: 1 });

  // corner: beige fascia, timber slats and stone base
  caja(W, 14.2, 2.3, 3.15, F, 4.25, 'liso', 0xd0b066);
  caja(W, 14.3, 3.15, 3.27, F, 4.3, 'liso', NEGRO);
  pano('der', 0.9, 4.2, 0.9, 2.3, W + 0.01, 'vidrio', VID);
  for (const y of [1.35, 1.65, 1.95]) caja(W, W + 0.12, y, y + 0.14, 0.9, 4.2, 'liso', 0xb98245);
  caja(W, 14.15, 0, 0.95, F, 4.25, 'concreto', 0x5b4d42);
  for (let i = 0; i < 11; i++) for (let j = 0; j < 3; j++)
    caja(14.15, 14.19, 0.06 + j * 0.3, 0.29 + j * 0.3, 0.86 + i * 0.3, 1.1 + i * 0.3, 'concreto', [0x74665a, 0x4a4039, 0x857262][(i + j * 2) % 3]);

  // terracotta frame with dark panelled glazing
  caja(W, 14.15, 2.55, 2.95, 4.3, 10.45, 'liso', NARANJA);
  for (const z of [4.3, 7.15, 10.1]) caja(W, 14.2, 0, 2.6, z, z + 0.35, 'liso', NARANJA);
  ventana('der', 4.75, 7.05, 0.3, 2.45, W, { vidrio: 0x2b3438, marco: 0x202225, nx: 5, ny: 4 });
  ventana('der', 7.6, 10.0, 0.3, 2.45, W, { vidrio: 0x2b3438, marco: 0x202225, nx: 5, ny: 4 });
  caja(W, 14.1, 0, 0.3, 4.6, 10.2, 'liso', NARANJA);
  caja(W, 14.12, 0.3, 2.3, 7.95, 9.35, 'liso', 0x2a201d);
  aviso('der', 8.0, 9.3, 1.75, 2.2, 14.14, 'CAFÉ DEL EJE', { fondo: 0x2a201d, tinta: 0xf3e6cf });
  pano('der', 8.3, 9.0, 1.0, 1.6, 14.14, 'liso', 0xd2a868);
  aviso('der', 8.05, 9.25, 0.45, 0.8, 14.14, 'EL MEJOR CAFÉ', { fondo: 0x8d2f28, tinta: 0xffffff });
  // corrugated canopy above the ground floor
  cuad([W, 3.35, 4.3], [14.5, 2.95, 4.3], [14.5, 2.95, 10.48], [W, 3.35, 10.48], 'metal', 0x77706b);
  caja(W, 14.48, 2.9, 2.96, 4.3, 10.48, 'liso', 0x6a5a4c);
  for (let z = 4.4; z < 10.3; z += 0.3)
    cuad([W, 3.38, z], [14.5, 2.98, z], [14.5, 2.98, z + 0.12], [W, 3.38, z + 0.12], 'metal', 0x969089);

  // ---------- Right side, set-back rear wing ----------
  caja(B, 12.75, 2.5, 2.9, 10.5, 25, 'liso', NARANJA);
  const col = [10.55, 13.7, 17.2, 20.9, 24.6];
  for (const z of col) caja(B, 12.8, 0, 2.5, z, z + 0.35, 'liso', NARANJA);
  for (let i = 0; i < 4; i++) {
    const a = col[i] + 0.5, b = col[i + 1] - 0.15;
    if (i % 2 === 0) {
      ventana('der', a, b, 0.25, 2.4, B, { vidrio: VID, marco: 0x202225, nx: 4, ny: 3 });
    } else {
      caja(B, B + 0.06, 0, 2.4, a, b, 'metal', 0x3b3d42);
      for (let y = 0.25; y < 2.3; y += 0.25) caja(B + 0.06, B + 0.09, y, y + 0.05, a, b, 'metal', 0x55575c);
    }
  }
  ventana('der', 11.4, 12.9, 3.75, 4.85, B, { ...marco, nx: 2, ny: 1 });
  // recessed balcony
  ventana('der', 14.3, 16.3, 2.95, 4.9, 11.2, { vidrio: VID, marco: 0x2a2a2c, nx: 2, ny: 1 });
  ventana('der', 16.7, 18.7, 2.95, 4.9, 11.2, { vidrio: VID, marco: 0x2a2a2c, nx: 2, ny: 1 });
  baranda('der', 14, 19, 2.9, 12.42, { alto: 1.0, color: 0x1f2023, cada: 0.16 });
  caja(12.3, B, 2.9, 5.1, 16.4, 16.6, 'liso', MADERA);
  ventana('der', 20, 21.6, 3.75, 4.85, B, { ...marco, nx: 2, ny: 1 });
  ventana('der', 22.5, 24.1, 3.75, 4.85, B, { ...marco, nx: 2, ny: 1 });

  // ---------- Rear: inferred ----------
  for (const x of [1.5, 5.3, 9.1]) {
    ventana('fondo', x, x + 1.7, 3.6, 4.8, 25, { vidrio: VID, marco: MADERA, saliente: 0.05, nx: 2, ny: 1 });
    ventana('fondo', x, x + 1.7, 1.0, 2.2, 25, { vidrio: VID, marco: MADERA, saliente: 0.05, nx: 2, ny: 1 });
  }
}
