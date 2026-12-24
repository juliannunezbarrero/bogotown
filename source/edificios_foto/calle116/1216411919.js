export const medidas = { ancho: 20.1, fondo: 37.7, alto: 15.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BE = 0xcfc8ae, BE2 = 0xdad5c2, RO = 0x8a2a24, ROD = 0x74231f;
  const TE = 0xa2503c, GR = 0x8b8880, MA = 0x3a3431, VI = 0x4d5b66, COP = 0xa8674f;
  const L = 0.08, R = 20.1, N = 5, H = 2.6, YT = 13.2;
  const sill = i => 0.75 + i * H;

  // ---------- Main volumes ----------
  caja(L, R, 0, YT, 0.5, 15.5, 'liso', BE);
  caja(4, 16.4, 0, YT, 15.5, 22, 'liso', BE);
  caja(2.4, 17.7, 0, YT, 22, 37.6, 'liso', BE);
  techo(L + 0.2, R - 0.2, 0.7, 15.3, YT + 0.02, 'concreto', GR);
  techo(4.2, 16.2, 15.3, 22.2, YT + 0.02, 'concreto', GR);
  techo(2.6, 17.5, 22.2, 37.4, YT + 0.02, 'concreto', GR);

  // ---------- Main facade: beige planes in front of the red recess ----------
  caja(L, 3.35, 0, 13.85, 0, 0.5, 'liso', BE);
  caja(3.7, 7.4, 0, 13.8, 0, 0.5, 'liso', BE);
  caja(13.65, 19.45, 0, 13.75, 0, 0.5, 'liso', BE);
  caja(7.4, 8.1, 10.8, 13.8, 0, 0.5, 'liso', BE);
  caja(13.0, 13.65, 10.8, 13.75, 0, 0.5, 'liso', BE);
  // chamfered lower corners of the upper piers
  cuad([7.4, 9.9, 0], [8.1, 10.6, 0], [8.1, 10.8, 0], [7.4, 10.8, 0], 'liso', BE);
  cuad([7.4, 9.9, 0], [8.1, 10.6, 0], [8.1, 10.6, 0.5], [7.4, 9.9, 0.5], 'liso', BE);
  pano('der', 0, 0.5, 10.6, 10.8, 8.1, 'liso', BE);
  cuad([13.65, 9.9, 0], [13.0, 10.6, 0], [13.0, 10.8, 0], [13.65, 10.8, 0], 'liso', BE);
  cuad([13.65, 9.9, 0], [13.0, 10.6, 0], [13.0, 10.6, 0.5], [13.65, 9.9, 0.5], 'liso', BE);
  pano('izq', 0, 0.5, 10.6, 10.8, 13.0, 'liso', BE);

  // taller chimney piers at both sides of the red bay
  caja(6.7, 8.1, 13.7, 14.25, 0, 1.1, 'liso', BE);
  caja(13.0, 14.4, 13.7, 14.25, 0, 1.1, 'liso', BE);
  caja(6.7, 8.1, 13.15, 13.7, 0.5, 1.1, 'liso', BE);
  caja(13.0, 14.4, 13.15, 13.7, 0.5, 1.1, 'liso', BE);
  caja(6.66, 8.14, 14.25, 14.31, 0, 1.14, 'liso', COP);
  caja(12.96, 14.44, 14.25, 14.31, 0, 1.14, 'liso', COP);
  for (const x of [7.4, 13.35]) {
    caja(x - 0.12, x + 0.12, 14.31, 14.75, 0.4, 0.64, 'ladrillo', 0x7a4436);
    caja(x - 0.18, x + 0.18, 14.75, 14.82, 0.34, 0.7, 'liso', 0x4a3a34);
    caja(x - 0.1, x + 0.1, 14.82, 15.0, 0.42, 0.62, 'liso', 0x5a4038);
  }

  // red central bay, red slot and right-hand joint
  caja(7.4, 13.65, 0, 10.8, 0.35, 0.55, 'liso', RO);
  caja(8.1, 13.0, 10.8, 13.65, 0.35, 0.7, 'liso', RO);
  caja(9.95, 11.15, 0, 13.75, 0.15, 0.4, 'liso', RO);
  caja(3.35, 3.7, 0, 13.65, 0.3, 0.7, 'liso', RO);
  caja(19.45, R, 0, 13.95, 0.25, 0.7, 'liso', BE2);

  // thin copings
  caja(L, 3.35, 13.85, 13.91, 0, 0.5, 'liso', COP);
  caja(3.7, 6.66, 13.8, 13.86, 0, 0.5, 'liso', COP);
  caja(14.44, 19.45, 13.75, 13.81, 0, 0.5, 'liso', COP);
  caja(8.14, 9.95, 13.65, 13.71, 0.35, 0.7, 'liso', ROD);
  caja(11.15, 12.96, 13.65, 13.71, 0.35, 0.7, 'liso', ROD);
  caja(9.95, 11.15, 13.75, 13.81, 0.15, 0.4, 'liso', ROD);

  // ---------- Main facade windows ----------
  for (let i = 0; i < N; i++) {
    const y = sill(i), t = y + 1.42;
    // wide corner window
    ventana('frente', 0.16, 2.3, y, t, 0, {vidrio: VI, marco: MA, nx: 3});
    caja(L, 2.4, y - 0.1, y, -0.07, 0, 'liso', BE2);
    // narrow lights in the red slot
    ventana('frente', 3.38, 3.67, y, t, 0.3, {vidrio: VI, marco: MA, grosor: 0.04});
    // regular windows on the beige planes
    for (const w of [[5.35, 6.72], [14.55, 15.95], [17.75, 19.15]]) {
      ventana('frente', w[0], w[1], y, t, 0, {vidrio: VI, marco: MA, nx: 2});
      if (i === 0) baranda('frente', w[0], w[1], y, -0.06, {alto: 1.42, color: 0x2b2928, cada: 0.17});
    }
    // red bay: taller windows with lower panel and railing
    for (const w of [[8.2, 9.75], [11.35, 12.92]]) {
      ventana('frente', w[0], w[1], y, t, 0.35, {vidrio: VI, marco: MA, nx: 2});
      ventana('frente', w[0], w[1], y - 0.48, y, 0.35, {vidrio: 0x38424a, marco: MA, nx: 2, grosor: 0.05});
      baranda('frente', w[0], w[1], y - 0.48, 0.28, {alto: i === 0 ? 1.85 : 0.55, color: 0x2b2928, cada: 0.17});
    }
  }

  // ---------- Left side ----------
  pano('izq', 0.02, 15.48, 0, 13.2, L - 0.01, 'liso', BE2);
  for (let i = 0; i < N; i++) {
    const y = sill(i), t = y + 1.42;
    ventana('izq', 4.3, 4.85, y, t, L - 0.01, {vidrio: VI, marco: MA, saliente: 0.05});
    ventana('izq', 8.2, 9.6, y, t, L - 0.01, {vidrio: VI, marco: MA, nx: 2, saliente: 0.05});
    ventana('izq', 12.2, 13.6, y, t, L - 0.01, {vidrio: VI, marco: MA, nx: 2, saliente: 0.05});
    // central link, both courts
    ventana('izq', 17.8, 19.6, y, t, 4, {vidrio: VI, marco: MA, nx: 2});
    ventana('der', 17.8, 19.6, y, t, 16.4, {vidrio: VI, marco: MA, nx: 2});
    // rear block sides
    for (const z of [24.2, 29, 33.8]) {
      ventana('izq', z, z + 1.4, y, t, 2.4, {vidrio: VI, marco: MA, nx: 2});
      ventana('der', z, z + 1.4, y, t, 17.7, {vidrio: VI, marco: MA, nx: 2});
    }
    // back facade
    for (const w of [[3.1, 4.9], [6.1, 7.5], [8.3, 9.7], [10.7, 12.1], [12.9, 14.3], [15.2, 17.0]]) {
      ventana('fondo', w[0], w[1], y, t, 37.6, {vidrio: VI, marco: MA, nx: 2});
    }
  }
  // entrance from the side court
  caja(3.2, 4, 2.45, 2.6, 16, 17.7, 'concreto', BE2);
  ventana('izq', 16.2, 17.5, 0, 2.3, 4, {vidrio: 0x3b444a, marco: MA, nx: 2});
  // red accent on the rear facade
  caja(9.8, 10.6, 0, 13.6, 37.5, 37.66, 'liso', RO);

  // ---------- Parapets ----------
  caja(L, L + 0.2, YT, 13.85, 0.5, 5.5, 'liso', BE2);
  caja(L, L + 0.2, YT, 13.95, 5.5, 15.5, 'liso', TE);
  caja(R - 0.2, R, YT, 13.75, 0.7, 15.5, 'liso', BE);
  caja(L + 0.2, 4.2, YT, 13.75, 15.3, 15.5, 'liso', BE);
  caja(16.2, R - 0.2, YT, 13.75, 15.3, 15.5, 'liso', BE);
  caja(4, 4.2, YT, 13.75, 15.5, 22, 'liso', BE);
  caja(16.2, 16.4, YT, 13.75, 15.5, 22, 'liso', BE);
  caja(2.4, 4.2, YT, 13.75, 22, 22.2, 'liso', BE);
  caja(16.2, 17.7, YT, 13.75, 22, 22.2, 'liso', BE);
  caja(2.4, 2.6, YT, 13.75, 22.2, 37.4, 'liso', BE);
  caja(17.5, 17.7, YT, 13.75, 22.2, 37.4, 'liso', BE);
  caja(2.4, 17.7, YT, 13.75, 37.4, 37.6, 'liso', BE);

  // ---------- Low gabled roof volumes set back from the street ----------
  const atico = (x0, x1, z0, z1) => {
    const xm = (x0 + x1) / 2, e = 14.0, c = 14.65;
    caja(x0, x1, YT, e, z0, z1, 'liso', BE);
    cuad([x0, e, z0], [xm, c, z0], [xm, c, z1], [x0, e, z1], 'liso', TE);
    cuad([xm, c, z0], [x1, e, z0], [x1, e, z1], [xm, c, z1], 'liso', TE);
    for (const z of [z0, z1]) {
      cuad([x0, e, z], [xm, e, z], [xm, c, z], [(x0 + xm) / 2, (e + c) / 2, z], 'liso', BE);
      cuad([xm, e, z], [x1, e, z], [(x1 + xm) / 2, (e + c) / 2, z], [xm, c, z], 'liso', BE);
    }
  };
  atico(7.2, 13.9, 3.2, 12.5);
  atico(6.8, 13.3, 25, 34.5);

  // rear chimneys
  for (const p of [[2.6, 9], [2.6, 12.5], [17.2, 10], [4.6, 27], [15.4, 27], [4.6, 33], [15.4, 33]]) {
    caja(p[0] - 0.35, p[0] + 0.35, YT, 14.4, p[1] - 0.3, p[1] + 0.3, 'liso', BE);
    caja(p[0] - 0.12, p[0] + 0.12, 14.4, 14.95, p[1] - 0.12, p[1] + 0.12, 'ladrillo', 0x7a4436);
    caja(p[0] - 0.18, p[0] + 0.18, 14.95, 15.03, p[1] - 0.18, p[1] + 0.18, 'liso', 0x4a3a34);
  }
}
