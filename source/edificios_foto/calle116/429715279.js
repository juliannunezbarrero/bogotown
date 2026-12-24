export const medidas = { ancho: 19, fondo: 27.6, alto: 18.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5540, BR2 = 0x8a4937, CR = 0xd8d0bd, GL = 0x59656c, GC = 0xa9adab,
        MA = 0x5a4b41, AL = 0xb9bab6, DK = 0x2b2826, CO = 0xa39b8f, RF = 0x8d8880;
  const F = [3.4, 6.15, 8.9, 11.65];
  const Z = 1.6, B = 24;

  // ---------- main volumes ----------
  // ground floor
  caja(0, 6, 0, 3.4, 2.6, B, 'ladrillo', BR2);
  caja(6, 12.4, 0, 3.4, 3.2, B, 'ladrillo', BR2);
  caja(12.4, 19, 0, 3.4, Z, B, 'ladrillo', BR);
  // left wing (balconies)
  caja(0, 6, 3.4, 14.4, 3.0, B, 'ladrillo', BR);
  // centre
  caja(6, 12.4, 3.4, 14.4, Z, B, 'ladrillo', BR);
  caja(6, 12.4, 14.4, 15.6, Z, 9, 'ladrillo', BR);
  // right wing
  caja(12.4, 19, 3.4, 14.4, Z, B, 'ladrillo', BR);

  // ---------- left wing: projecting balconies ----------
  for (let i = 0; i < 3; i++) {
    const y = F[i];
    caja(0, 6, y - 0.35, y + 1.0, Z, 3.0, 'ladrillo', BR);
    caja(0, 6, y + 1.0, y + 1.06, Z - 0.04, Z + 0.22, 'concreto', CO);
    caja(0, 0.25, y + 1.06, y + 2.4, 2.3, 3.0, 'ladrillo', BR);
    pano('frente', 0.25, 6, y + 1.0, y + 2.4, 2.98, 'liso', CR);
    if (i === 2) {
      ventana('frente', 0.6, 3.6, y + 1.0, y + 2.3, 2.96, {vidrio: GC, marco: AL, nx: 3});
      ventana('frente', 4.0, 5.8, y + 1.0, y + 2.3, 2.96, {vidrio: GL, marco: MA, nx: 2});
    } else {
      ventana('frente', 0.6, 2.9, y + 1.0, y + 2.3, 2.96, {vidrio: GL, marco: MA, nx: 2});
      ventana('frente', 3.4, 5.7, y + 1.0, y + 2.3, 2.96, {vidrio: i ? GL : GC, marco: AL, nx: 3});
    }
  }
  // top floor of the left wing, flush with the balcony fronts
  caja(0, 6, 11.3, 14.4, Z, 3.0, 'ladrillo', BR);
  ventana('frente', 0.9, 3.1, 12.45, 13.75, Z, {vidrio: GC, marco: MA, nx: 3});
  caja(0, 6, 14.4, 14.55, Z, Z + 0.25, 'concreto', CO);
  // stepped attic behind
  caja(1.2, 6, 14.4, 15.2, 3.6, 12, 'ladrillo', BR2);
  ventana('frente', 1.8, 3.6, 14.55, 15.05, 3.6, {vidrio: GL, marco: MA, nx: 2});
  caja(3.6, 6, 15.2, 15.6, 4.2, 12, 'ladrillo', BR2);

  // ---------- centre: two oblique facets meeting in a point ----------
  const faceta = (ax, az, bx, bz) => {
    const L = Math.sqrt((bx - ax) * (bx - ax) + (bz - az) * (bz - az));
    const dx = (bx - ax) / L, dz = (bz - az) / L;
    const P = (t, y, o) => [ax + dx * t + dz * o, y, az + dz * t - dx * o];
    const q = (t0, t1, y0, y1, o, m, c) =>
      cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), m, c);
    const win = (t0, t1, y0, y1, n, vid, ny) => {
      q(t0 - 0.07, t1 + 0.07, y0 - 0.07, y1 + 0.07, 0.025, 'metal', MA);
      q(t0, t1, y0, y1, 0.05, 'vidrio', vid);
      for (let k = 1; k < n; k++) {
        const t = t0 + (t1 - t0) * k / n;
        q(t - 0.03, t + 0.03, y0, y1, 0.075, 'metal', MA);
      }
      if (ny) q(t0, t1, ny - 0.03, ny + 0.03, 0.08, 'metal', MA);
      // projecting sill
      cuad(P(t0 - 0.1, y0 - 0.07, 0), P(t1 + 0.1, y0 - 0.07, 0),
           P(t1 + 0.1, y0 - 0.1, 0.13), P(t0 - 0.1, y0 - 0.1, 0.13), 'concreto', CO);
    };
    return {L, q, win};
  };
  const fi = faceta(6, Z, 9.2, 0);
  const fd = faceta(9.2, 0, 12.4, Z);
  [fi, fd].forEach((f, k) => {
    f.q(0, f.L, 3.05, 15.6, 0, 'ladrillo', k ? BR : BR2);
    for (let i = 0; i < 3; i++) {
      const y = F[i];
      f.win(0.3, f.L - 0.35, y + 0.85, y + 2.35, k ? 4 : 3, (i + k) % 2 ? GC : GL, 0);
    }
    f.win(0.3, f.L - 0.35, 11.95, 14.75, k ? 2 : 4, k ? GL : GC, k ? 12.95 : 0);
    f.q(0, f.L, 15.5, 15.62, 0.04, 'concreto', CO);
  });
  cuad([6, 15.6, Z], [9.2, 15.6, 0], [12.4, 15.6, Z], [9.2, 15.6, Z], 'concreto', RF);
  cuad([6, 3.05, Z], [9.2, 3.05, 0], [12.4, 3.05, Z], [9.2, 3.05, Z], 'concreto', CO);
  caja(6, 12.4, 3.05, 3.4, Z, 3.2, 'concreto', CO);
  // brick chimney on the corner
  caja(8.85, 9.55, 15.6, 16.5, 0.45, 1.25, 'ladrillo', BR2);
  caja(8.8, 9.6, 16.5, 16.58, 0.4, 1.3, 'concreto', CO);

  // ---------- right wing windows ----------
  for (let i = 0; i < 4; i++) {
    const y = F[i], up = i === 3 ? 0.55 : 0;
    ventana('frente', 13.0, 14.5, y + 0.9 + up, y + 2.2 + up, Z, {vidrio: i === 2 ? GL : GC, marco: MA, nx: 2});
    ventana('frente', 15.7, 18.3, y + 0.85, y + 2.3, Z, {vidrio: i === 1 ? GL : GC, marco: MA, nx: 3});
    caja(12.95, 14.55, y + 0.75 + up, y + 0.83 + up, Z - 0.1, Z, 'concreto', CO);
    caja(15.65, 18.35, y + 0.7, y + 0.78, Z - 0.1, Z, 'concreto', CO);
  }
  // slab course lines
  for (let i = 0; i < 4; i++)
    pano('frente', 12.4, 18.8, F[i] - 0.06, F[i] + 0.02, Z - 0.015, 'ladrillo', BR2);
  // downpipe at the joint with the neighbour
  caja(18.82, 18.94, 0, 14.7, Z - 0.12, Z, 'metal', AL);

  // ---------- ground floor ----------
  // left: piers, dark shopfront and railing
  caja(0, 0.9, 0, 3.05, Z, 2.6, 'ladrillo', BR);
  caja(5.6, 6.1, 0, 3.05, Z, 3.2, 'ladrillo', BR);
  ventana('frente', 1.1, 3.2, 0.15, 2.6, 2.6, {vidrio: 0x30363a, marco: DK, nx: 2, ny: 2});
  ventana('frente', 3.4, 5.4, 0.15, 2.6, 2.6, {vidrio: 0x30363a, marco: DK, nx: 2, ny: 2});
  pano('frente', 0.9, 5.6, 2.68, 3.02, 2.57, 'liso', DK);
  baranda('frente', 0.9, 5.6, 0, 1.75, {alto: 1.1, color: 0x4a2f27, cada: 0.25});
  // centre: raised, recessed entrance with steps
  caja(6.1, 12.4, 0, 0.75, Z, 3.2, 'ladrillo', BR2);
  for (let s = 0; s < 4; s++)
    caja(7, 11.7, 0, 0.6 - s * 0.15, Z - 0.3 * (s + 1), Z - 0.3 * s, 'concreto', 0xa77a68);
  ventana('frente', 6.4, 8.3, 0.8, 2.85, 3.2, {vidrio: 0x30363a, marco: DK, nx: 2});
  ventana('frente', 8.5, 10.4, 0.76, 2.85, 3.2, {vidrio: 0x3a4549, marco: AL, nx: 2});
  ventana('frente', 10.6, 12.2, 0.8, 2.85, 3.2, {vidrio: 0x30363a, marco: DK, nx: 2});
  caja(9.0, 9.4, 0.75, 3.05, 1.65, 2.05, 'ladrillo', BR);
  baranda('frente', 6.15, 6.95, 0.75, 1.68, {alto: 0.9, color: DK, cada: 0.2});
  // right: green shop and dark glazed shop
  ventana('frente', 12.8, 16.1, 0.2, 2.4, Z, {vidrio: 0x3b4642, marco: DK, nx: 4});
  caja(12.7, 16.2, 2.45, 3.1, Z - 0.22, Z, 'liso', 0x1f8a4c);
  inclinado(12.7, 16.2, 2.3, 0.75, 2.6, Z - 0.22, 'liso', 0x27995a);
  ventana('frente', 16.5, 18.6, 0.1, 2.75, Z, {vidrio: 0x30363a, marco: DK, nx: 3, ny: 2});
  // low brick planter
  caja(13.4, 16.3, 0, 0.6, 0.75, Z, 'ladrillo', BR);
  caja(13.5, 16.2, 0.6, 0.72, 0.85, Z - 0.1, 'liso', 0x4c6235);

  // ---------- roof ----------
  techo(0.2, 6, 12, B - 0.2, 14.42, 'concreto', RF);
  techo(6, 12.4, 9, B - 0.2, 14.42, 'concreto', RF);
  techo(12.4, 18.8, Z + 0.2, B - 0.2, 14.42, 'concreto', RF);
  techo(6.2, 12.2, Z, 8.8, 15.62, 'concreto', RF);
  // parapets
  caja(12.4, 19, 14.4, 14.85, Z, Z + 0.2, 'ladrillo', BR);
  caja(18.8, 19, 14.4, 14.85, Z + 0.2, B, 'ladrillo', BR);
  caja(0, 0.2, 14.4, 14.85, 3.0, B, 'ladrillo', BR);
  caja(0.2, 18.8, 14.4, 14.85, B - 0.2, B, 'ladrillo', BR);
  // planted terrace on the right
  caja(14, 18.4, 14.4, 14.95, Z + 0.2, 2.5, 'ladrillo', BR2);
  for (let i = 0; i < 7; i++)
    caja(14.1 + i * 0.6, 14.65 + i * 0.6, 14.95, 15.15 + (i * 3 % 4) * 0.09, Z + 0.25, 2.4, 'liso', i % 2 ? 0x566b38 : 0x445a30);
  // light sloping terrace cover
  inclinado(12.4, 18.6, 15.0, 3.6, 15.9, 7, 'metal', 0xc4c7c5);
  caja(12.4, 18.6, 14.4, 15.0, 3.6, 3.75, 'liso', CR);
  // set-back penthouse
  caja(8, 17, 14.4, 17, 7, 15, 'ladrillo', BR);
  caja(7.9, 17.1, 17, 17.12, 6.9, 15.1, 'concreto', CO);
  ventana('frente', 9, 11, 16.0, 16.7, 7, {vidrio: GL, marco: MA, nx: 3});
  ventana('frente', 13.5, 16, 16.1, 16.75, 7, {vidrio: GL, marco: MA, nx: 3});
  ventana('fondo', 9.5, 12, 15.2, 16.5, 15, {vidrio: GL, marco: MA, nx: 3});
  ventana('fondo', 13.3, 15.8, 15.2, 16.5, 15, {vidrio: GL, marco: MA, nx: 3});
  // TV antenna
  caja(13, 13.05, 17.1, 18.6, 9, 9.05, 'metal', 0x77797a);
  caja(12.2, 13.85, 18.4, 18.44, 9, 9.05, 'metal', 0x77797a);
  for (let i = 0; i < 5; i++)
    caja(12.3 + i * 0.35, 12.33 + i * 0.35, 18.38, 18.42, 8.7, 9.35, 'metal', 0x77797a);

  // ---------- back ----------
  rejilla(0.6, 18.4, 3.4, 14.4, 5, 4, (a0, a1, y0, y1, i, j) => {
    const m = (a0 + a1) / 2, w = i === 2 ? 0.6 : 1.15;
    ventana('fondo', m - w, m + w, y0 + 0.9, y0 + 2.25, B, {vidrio: (i + j) % 3 ? GL : GC, marco: MA, nx: i === 2 ? 1 : 3});
  });
  for (let i = 0; i < 4; i++)
    pano('fondo', 0, 19, F[i] - 0.1, F[i] + 0.05, B + 0.015, 'concreto', CO);
  ventana('fondo', 2, 5, 0.9, 2.5, B, {vidrio: GL, marco: MA, nx: 3});
  ventana('fondo', 13.5, 16.5, 0.9, 2.5, B, {vidrio: GL, marco: MA, nx: 3});
  pano('fondo', 9, 10, 0, 2.2, B + 0.02, 'metal', 0x4a4643);

  // ---------- blank party walls with concrete slab edges ----------
  for (let i = 0; i < 4; i++) {
    pano('izq', 3.0, B, F[i] - 0.1, F[i] + 0.05, -0.012, 'concreto', CO);
    pano('der', Z, B, F[i] - 0.1, F[i] + 0.05, 19.012, 'concreto', CO);
  }
}
