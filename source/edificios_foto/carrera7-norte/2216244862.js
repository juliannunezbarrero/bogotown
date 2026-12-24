export const medidas = { ancho: 14.6, fondo: 83.8, alto: 18.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa8694a, BR2 = 0x98593d, AZ = 0x2b3a6e, GRIS = 0x8b8a86, PIEDRA = 0x8a7c68;
  const NEGRO = 0x26272b, BLANCO = 0xd9dad8, VID = 0x9fb0b8, VOSC = 0x3b454c, ROSA = 0xc04a80;

  // ---------- A. Front tower (wedge plan, 6 storeys) ----------
  const HA = 17.5, zf = 0.85, zb = 6.5, xr = 14.45;
  const lx = z => 13.13 - 0.346 * (z - 0.046); // oblique left wall
  const xa = lx(zf), xb = lx(zb);
  cuad([xa, 0, zf], [xr, 0, zf], [xr, HA, zf], [xa, HA, zf], 'ladrillo', BR);
  cuad([xb, 0, zb], [xa, 0, zf], [xa, HA, zf], [xb, HA, zb], 'ladrillo', BR);
  cuad([xr, 0, zb], [xb, 0, zb], [xb, HA, zb], [xr, HA, zb], 'ladrillo', BR2);
  pano('der', zf, zb, 0, HA, xr, 'ladrillo', BR);
  cuad([xa, HA, zf], [xr, HA, zf], [xr, HA, zb], [xb, HA, zb], 'concreto', GRIS);
  // stepped parapet
  caja(14.2, xr, HA, 18.3, zf, 3.1, 'ladrillo', BR);
  caja(14.2, xr, HA, 17.9, 3.1, zb, 'ladrillo', BR);
  caja(xb + 0.1, 14.2, HA, 17.9, zb - 0.22, zb, 'ladrillo', BR2);
  // blue band
  caja(xr - 0.05, 14.55, 2.9, 3.9, zf, zb, 'liso', AZ);
  pano('frente', xa, xr, 2.9, 4.4, zf - 0.02, 'liso', AZ);
  // dark entrance under the window strip
  pano('frente', xa + 0.1, xr - 0.1, 0, 2.8, zf - 0.02, 'metal', NEGRO);
  // vertical strip of windows with blue spandrels
  for (let i = 0; i < 5; i++) {
    const y = 4.5 + i * 2.55;
    ventana('frente', xa + 0.15, xr - 0.15, y, y + 1.6, zf, {vidrio: VID, marco: BLANCO, nx: 2});
    if (i < 4) pano('frente', xa + 0.15, xr - 0.15, y + 1.68, y + 2.47, zf - 0.02, 'liso', AZ);
  }
  // windows on the oblique wall
  const obl = (z0, z1, y0, y1, d, m, c) =>
    cuad([lx(z1) - 0.945 * d, y0, z1 - 0.327 * d], [lx(z0) - 0.945 * d, y0, z0 - 0.327 * d],
         [lx(z0) - 0.945 * d, y1, z0 - 0.327 * d], [lx(z1) - 0.945 * d, y1, z1 - 0.327 * d], m, c);
  obl(1.2, zb - 0.1, 2.9, 3.9, 0.02, 'liso', AZ);
  for (let i = 0; i < 5; i++) {
    const y = 4.5 + i * 2.55;
    for (const z of [1.7, 4.2]) {
      obl(z - 0.07, z + 1.57, y - 0.07, y + 1.52, 0.02, 'liso', BLANCO);
      obl(z, z + 0.72, y, y + 1.45, 0.04, 'vidrio', VID);
      obl(z + 0.78, z + 1.5, y, y + 1.45, 0.04, 'vidrio', VID);
    }
  }

  // ---------- B. Recessed courtyard, low volume and stair tower ----------
  caja(11.0, 12.6, 0, 5.8, zb - 0.05, 9.5, 'ladrillo', BR);
  caja(12.55, 12.68, 3.1, 3.8, zb, 9.5, 'liso', AZ);
  pano('der', 7.2, 9.3, 0, 3.1, 12.63, 'liso', AZ);
  const HS = 16.8, xs = 12.0;
  caja(9.95, xs, 0, HS, 9.5, 15.5, 'ladrillo', BR);
  techo(10.0, xs - 0.1, 9.6, 15.4, HS + 0.02, 'concreto', GRIS);
  caja(xs - 0.25, xs, HS, 17.6, 9.5, 12.2, 'ladrillo', BR);
  caja(xs - 0.25, xs, HS, 17.2, 12.2, 15.5, 'ladrillo', BR);
  caja(4.65, 9.95, 0, 13.2, 11.1, 19, 'ladrillo', BR);
  caja(9.95, xs, 0, 13.2, 15.5, 18, 'ladrillo', BR2);
  techo(4.75, 9.9, 11.2, 18.9, 13.22, 'concreto', GRIS);
  techo(9.95, xs - 0.1, 15.5, 17.9, 13.22, 'concreto', GRIS);
  caja(xs - 0.02, xs + 0.1, 3.1, 3.8, 9.5, 18, 'liso', AZ);
  pano('der', 9.6, 13.5, 0.2, 3.1, xs + 0.03, 'liso', AZ);
  for (let i = 0; i < 5; i++) {
    const y = 4.5 + i * 2.5;
    ventana('der', 10.3, 11.7, y, y + 1.55, xs, {vidrio: VID, marco: BLANCO, nx: 2});
  }
  // white downpipes
  caja(xs - 0.02, xs + 0.1, 0, HS, 9.55, 9.67, 'liso', BLANCO);
  caja(12.58, 12.7, 0, 5.8, 6.9, 7.02, 'liso', BLANCO);
  // front-facing windows of the inner block
  for (let i = 0; i < 4; i++) {
    const y = 1.2 + i * 3;
    ventana('frente', 5.2, 6.7, y, y + 1.5, 11.1, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('frente', 7.4, 8.9, y, y + 1.5, 11.1, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('izq', 13.8, 15.4, y, y + 1.5, 4.65, {vidrio: VID, marco: BLANCO, nx: 2});
  }
  // courtyard wall and spiked fence
  caja(14.1, 14.3, 0, 1.2, zb - 0.05, 18.05, 'ladrillo', BR2);
  baranda('der', zb, 18, 1.2, 14.2, {alto: 1.0, color: NEGRO, cada: 0.3});

  // ---------- C. Three-storey block with shops and roof terrace ----------
  const HC = 9.7, xc = 14.3, c0 = 18, c1 = 32.5;
  caja(0.2, xc, 0, HC, 19, c1, 'ladrillo', BR);
  caja(4.65, xc, 0, HC, c0, 19, 'ladrillo', BR);
  // glazed terrace and light metal roof
  caja(5.0, xc - 0.35, HC, 10.6, c0 + 0.3, c1 - 0.1, 'vidrio', VOSC);
  caja(4.8, xc + 0.2, 10.6, 10.78, c0, c1, 'metal', 0xb9bab6);
  for (let i = 0; i <= 8; i++) {
    const z = c0 + 0.05 + i * (c1 - c0 - 0.2) / 8;
    caja(xc - 0.12, xc - 0.02, HC, 10.6, z, z + 0.1, 'metal', BLANCO);
  }
  for (let i = 0; i <= 4; i++) {
    const x = 5 + i * 2.27;
    caja(x, x + 0.1, HC, 10.6, c0 + 0.05, c0 + 0.15, 'metal', BLANCO);
  }
  techo(0.3, 4.9, 19.1, c1, HC + 0.02, 'concreto', GRIS);
  // four regular bays: barred windows below, large panes above
  for (let i = 0; i < 4; i++) {
    const z = 19.7 + i * 3.2;
    ventana('der', z, z + 1.8, 4.6, 6.2, xc, {vidrio: VOSC, marco: BLANCO, nx: 2});
    for (let k = 0; k < 8; k++) {
      const b = z + 0.1 + k * 0.22;
      caja(xc, xc + 0.1, 4.6, 6.2, b, b + 0.03, 'metal', NEGRO);
    }
    caja(xc, xc + 0.11, 5.38, 5.43, z, z + 1.8, 'metal', NEGRO);
    ventana('der', z, z + 1.8, 7.3, 8.9, xc, {vidrio: 0xb4c0c4, marco: BLANCO, nx: 2});
  }
  // blue band
  caja(xc - 0.05, 14.45, 3.1, 3.75, c0, c1, 'liso', AZ);
  caja(12.0, xc, 3.1, 3.75, c0 - 0.1, c0 + 0.05, 'liso', AZ);
  // shopfronts
  pano('der', 18.3, 20.5, 0.5, 2.95, xc + 0.03, 'liso', ROSA);
  pano('der', 18.8, 20.0, 1.2, 2.3, xc + 0.05, 'liso', 0x7fb7bd);
  ventana('der', 20.7, 22.7, 0.05, 2.95, xc, {vidrio: VOSC, marco: NEGRO, nx: 3, ny: 3});
  pano('der', 22.9, 25.0, 0.5, 2.95, xc + 0.03, 'liso', ROSA);
  pano('der', 23.4, 24.5, 1.2, 2.3, xc + 0.05, 'liso', 0x7fb7bd);
  pano('der', 25.3, 26.2, 0, 2.7, xc + 0.03, 'metal', 0x4a3a35);
  ventana('der', 26.5, 29.2, 0.05, 2.9, xc, {vidrio: VOSC, marco: ROSA, nx: 3});
  aviso('der', 25.8, 29.4, 3.0, 3.95, 14.5, 'BABY', {fondo: ROSA, tinta: 0xffffff});
  pano('der', 29.6, 32.2, 0, 3.05, xc + 0.03, 'liso', 0xc9b435);
  pano('der', 29.9, 31.9, 0, 2.7, xc + 0.05, 'metal', 0x4b4b4e);
  caja(xc - 0.02, 14.5, 3.8, 4.55, 30.2, 32.4, 'liso', 0x1d1f33);
  // front-facing returns
  for (let i = 0; i < 3; i++) {
    const y = [1.2, 4.6, 7.3][i];
    ventana('frente', 0.9, 3.7, y, y + 1.6, 19, {vidrio: VID, marco: BLANCO, nx: 3});
  }

  // ---------- D. Long commercial building, brick frames and stone panels ----------
  const HD = 10.3, xd = 14.15, d0 = 32.5, d1 = 83.6;
  caja(0.2, xd, 0, HD, d0, 78.2, 'ladrillo', BR);
  cuad([0.2, 0, 78.2], [13.35, 0, d1], [13.35, HD, d1], [0.2, HD, 78.2], 'ladrillo', BR);
  pano('fondo', 13.35, xd, 0, HD, d1, 'ladrillo', BR);
  pano('der', 78.2, d1, 0, HD, xd, 'ladrillo', BR);
  cuad([0.2, HD, 78.2], [xd, HD, 78.2], [xd, HD, d1], [13.35, HD, d1], 'concreto', GRIS);
  techo(0.4, xd - 0.1, d0 + 0.1, 78.2, HD + 0.02, 'concreto', GRIS);
  const N = 4, M = (d1 - d0) / N;
  for (let m = 0; m < N; m++) {
    const a = d0 + m * M, b = a + M;
    // projecting brick frame
    caja(xd - 0.05, 14.5, 4.2, HD, a, a + 1.4, 'ladrillo', BR);
    caja(xd - 0.05, 14.5, 4.2, HD, b - 0.6, b, 'ladrillo', BR);
    caja(xd - 0.05, 14.5, 9.4, HD, a + 1.4, b - 0.6, 'ladrillo', BR);
    // tall window, clerestory and stone cladding
    ventana('der', a + 1.5, a + 3.7, 4.4, 9.25, xd, {vidrio: VID, marco: BLANCO, nx: 2, ny: 4});
    caja(xd - 0.05, xd + 0.12, 4.2, 8.1, a + 3.85, b - 0.6, 'concreto', PIEDRA);
    ventana('der', a + 3.9, b - 0.7, 8.2, 9.25, xd, {vidrio: 0xb4c0c4, marco: BLANCO, nx: 5});
    // dark fascia and roller shutters
    caja(xd - 0.05, 14.55, 3.3, 4.2, a, b, 'liso', NEGRO);
    caja(xd - 0.05, 14.4, 0, 3.3, a, a + 0.7, 'concreto', PIEDRA);
    const w = (M - 0.7) / 4;
    for (let k = 0; k < 4; k++) {
      const s = a + 0.7 + k * w;
      pano('der', s + 0.1, s + w - 0.2, 0, 3.3, xd + 0.03, 'metal', 0x34363b);
      for (let r = 1; r < 7; r++)
        pano('der', s + 0.1, s + w - 0.2, r * 0.46, r * 0.46 + 0.05, xd + 0.05, 'metal', 0x1e1f23);
      caja(xd - 0.05, 14.3, 0, 3.3, s + w - 0.2, s + w, 'liso', NEGRO);
    }
  }
  // parapets
  caja(0.2, 0.4, HD, 10.7, d0, 78.2, 'ladrillo', BR2);
  caja(0.4, xd, HD, 10.7, d0, d0 + 0.2, 'ladrillo', BR2);
  // rooftop skylights
  for (let i = 0; i < 3; i++) {
    const z = 39 + i * 13;
    caja(4.5, 9, HD, 10.75, z, z + 4, 'metal', 0xa9aca9);
    techo(4.7, 8.8, z + 0.2, z + 3.8, 10.77, 'vidrio', VID);
  }

  // left side: mostly party wall with sparse windows
  for (let i = 0; i < 9; i++) {
    const z = 21.5 + i * 6.2;
    for (const y of [4.7, 7.5])
      ventana('izq', z, z + 1.8, y, y + 1.4, 0.2, {vidrio: VID, marco: BLANCO, nx: 2});
  }

  // oblique back wall windows and service door
  const dx = 13.15, dz = d1 - 78.2, L = Math.sqrt(dx * dx + dz * dz);
  const atras = (s0, s1, y0, y1, d, mat, col) => {
    const p = (s, y) => [0.2 + dx * s / L - dz / L * d, y, 78.2 + dz * s / L + dx / L * d];
    cuad(p(s0, y0), p(s1, y0), p(s1, y1), p(s0, y1), mat, col);
  };
  for (let i = 0; i < 4; i++) {
    const s = 1.3 + i * 3.2;
    for (const y of [4.7, 7.5]) {
      atras(s - 0.07, s + 1.87, y - 0.07, y + 1.57, 0.02, 'liso', BLANCO);
      atras(s, s + 0.87, y, y + 1.5, 0.04, 'vidrio', VID);
      atras(s + 0.93, s + 1.8, y, y + 1.5, 0.04, 'vidrio', VID);
    }
  }
  atras(5.2, 8.4, 0, 3, 0.03, 'metal', 0x4b4b4e);
}
