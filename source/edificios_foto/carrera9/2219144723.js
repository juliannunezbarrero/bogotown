export const medidas = { ancho: 55.1, fondo: 44.0, alto: 14.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a5f48, GRIS = 0x6f757b, CON = 0xb4b0a6, BLANCO = 0xdedfdc;
  const VID = 0x5f7887, MAR = 0x3c4349, CUB = 0x8b8b86;
  const H = 11.2, HP = 12.0, PB = 1.0, P1 = 4.4;

  // ---------- Main volumes (U-shaped plan) ----------
  // ground floor, with the entrance porch recessed between x = 4 and x = 16
  caja(0.3, 4, 0, P1, 0, 19.6, 'ladrillo', LAD);
  caja(4, 16, 0, P1, 3, 19.6, 'ladrillo', LAD);
  caja(16, 53, 0, P1, 0, 19.6, 'ladrillo', LAD);
  // upper floors
  caja(0.3, 53, P1, H, 0, 19.6, 'ladrillo', LAD);
  // left wing, central rear block and right wing
  caja(0.3, 19.9, 0, H, 19.6, 34.2, 'ladrillo', LAD);
  caja(0.3, 14.9, 0, H, 34.2, 43.8, 'ladrillo', LAD);
  caja(32.1, 37.2, 0, H, 19.6, 24.1, 'ladrillo', LAD);
  caja(37.2, 53.9, 0, H, 4.4, 33.1, 'ladrillo', LAD);

  // ---------- Roofs ----------
  techo(0.3, 53, 0, 19.6, H + 0.04, 'concreto', CUB);
  techo(0.3, 19.9, 19.6, 34.2, H + 0.04, 'concreto', CUB);
  techo(0.3, 14.9, 34.2, 43.8, H + 0.04, 'concreto', CUB);
  techo(32.1, 37.2, 19.6, 24.1, H + 0.04, 'concreto', CUB);
  techo(37.2, 53.9, 19.6, 33.1, H + 0.04, 'concreto', CUB);
  techo(53, 53.9, 4.4, 19.6, H + 0.04, 'concreto', CUB);

  // ---------- Parapets ----------
  const t = 0.25;
  const px = (x0, x1, z0) => caja(x0, x1, H, HP, z0, z0 + t, 'concreto', CON);
  const pz = (z0, z1, x0) => caja(x0, x0 + t, H, HP, z0, z1, 'concreto', CON);
  caja(0.25, 53.05, H - 0.1, HP, -0.15, t, 'concreto', CON);
  pz(t, 43.8, 0.3);
  px(0.3 + t, 14.9, 43.8 - t);
  pz(34.2, 43.8 - t, 14.9 - t);
  px(14.9 - t, 19.9, 34.2 - t);
  pz(19.6, 34.2 - t, 19.9 - t);
  px(19.9 - t, 32.1, 19.6 - t);
  pz(19.6, 24.1, 32.1);
  px(32.1 + t, 37.2, 24.1 - t);
  pz(24.1, 33.1, 37.2);
  px(37.2 + t, 53.9, 33.1 - t);
  pz(4.4, 33.1 - t, 53.9 - t);
  px(53, 53.9 - t, 4.4);
  pz(t, 4.4, 53 - t);

  // ---------- Grey plinth and slab bands ----------
  caja(0.25, 4, 0, PB, -0.08, 0.05, 'concreto', GRIS);
  caja(16, 53.05, 0, PB, -0.08, 0.05, 'concreto', GRIS);
  caja(0.25, 53.05, P1 - 0.2, P1 + 0.15, -0.12, 0.05, 'concreto', CON);
  caja(0.25, 53.05, 7.65, 7.95, -0.12, 0.05, 'concreto', CON);

  // [face, start, end, plane, outward direction, bays]
  const muros = [
    ['izq', 0.3, 43.8, 0.3, -1, 12],
    ['der', 4.4, 33.1, 53.9, 1, 8],
    ['der', 0, 4.4, 53, 1, 1],
    ['fondo', 0.3, 14.9, 43.8, 1, 4],
    ['fondo', 14.9, 19.9, 34.2, 1, 1],
    ['fondo', 19.9, 32.1, 19.6, 1, 4],
    ['fondo', 32.1, 37.2, 24.1, 1, 1],
    ['fondo', 37.2, 53.9, 33.1, 1, 5],
    ['der', 34.2, 43.8, 14.9, 1, 3],
    ['der', 19.6, 34.2, 19.9, 1, 4],
    ['izq', 19.6, 24.1, 32.1, -1, 1],
    ['izq', 24.1, 33.1, 37.2, -1, 3]
  ];
  for (const [c, a0, a1, p, s, n] of muros) {
    const q = p + s * 0.03;
    pano(c, a0, a1, 0, PB, q, 'concreto', GRIS);
    pano(c, a0, a1, P1 - 0.2, P1 + 0.15, q, 'concreto', CON);
    pano(c, a0, a1, 7.65, 7.95, q, 'concreto', CON);
    const m = (a1 - a0) / n;
    for (let i = 0; i < n; i++) {
      const b0 = a0 + i * m + m * 0.17, b1 = a0 + (i + 1) * m - m * 0.17;
      for (const [y0, y1] of [[1.8, 3.8], [5.3, 7.3], [8.7, 10.7]]) {
        ventana(c, b0, b1, y0, y1, p, { vidrio: VID, marco: MAR, nx: 2, ny: 1 });
      }
    }
  }

  // ---------- Main facade ----------
  // upper floors: 14 regular bays separated by brick piers
  const mod = 52.7 / 14;
  for (let i = 0; i < 14; i++) {
    const a = 0.3 + i * mod;
    for (const [y0, y1] of [[5.2, 7.35], [8.6, 10.75]]) {
      ventana('frente', a + 0.5, a + mod - 0.5, y0, y1, 0,
        { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
      caja(a + 0.4, a + mod - 0.4, y0 - 0.14, y0, -0.14, 0.05, 'concreto', CON);
    }
  }
  for (let i = 0; i <= 14; i++) {
    const x = Math.min(Math.max(0.3 + i * mod, 0.5), 52.8);
    caja(x - 0.2, x + 0.2, P1 + 0.15, H - 0.1, -0.1, 0.05, 'ladrillo', 0x8c5440);
  }
  // ground floor: windows above the grey plinth
  ventana('frente', 0.9, 3.4, 1.6, 3.8, 0, { vidrio: VID, marco: MAR, nx: 2 });
  rejilla(16.2, 52.8, 1.6, 3.8, 10, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.45, a1 - 0.45, y0, y1, 0,
      { vidrio: VID, marco: MAR, nx: 3, ny: 1 });
  });

  // ---------- Entrance: steps, terrace, white columns ----------
  caja(4, 16, 0, PB, 0, 3, 'concreto', 0xb9b7b0);
  for (let i = 0; i < 5; i++) {
    caja(4.2, 15.8, 0, (i + 1) * PB / 6, -1.4 + i * 0.28, 0, 'concreto', 0xc3c1ba);
  }
  for (const x of [4.5, 8.17, 11.83, 15.5]) {
    caja(x - 0.2, x + 0.2, PB, P1, 0.3, 0.7, 'liso', BLANCO);
    caja(x - 0.28, x + 0.28, PB, PB + 0.15, 0.22, 0.78, 'concreto', CON);
  }
  // porch soffit
  caja(4, 16, P1 - 0.2, P1, 0.05, 3, 'liso', BLANCO);
  // recessed glazing and doors
  ventana('frente', 4.6, 8, 1.7, 3.9, 3, { vidrio: VID, marco: MAR, nx: 3 });
  ventana('frente', 8.5, 11.5, PB, 3.9, 3,
    { vidrio: 0x4c626e, marco: MAR, nx: 4, ny: 1, grosor: 0.1 });
  ventana('frente', 12, 15.4, 1.7, 3.9, 3, { vidrio: VID, marco: MAR, nx: 3 });
  for (const x of [9.75, 10.2]) {
    caja(x, x + 0.05, 1.8, 2.6, 2.88, 3, 'metal', 0xc0c4c6);
  }

  // ---------- Rooftop elements ----------
  caja(21, 27, H, 14.2, 11, 16, 'ladrillo', LAD);
  caja(20.8, 27.2, 14.2, 14.4, 10.8, 16.2, 'concreto', CON);
  pano('frente', 23.4, 24.5, H + 0.1, 13.4, 10.97, 'metal', 0x737a7e);
  for (const [x, z] of [[8, 27], [45, 23], [40, 11]]) {
    caja(x, x + 2.2, H, 12.3, z, z + 1.6, 'metal', 0xa5a9aa);
  }
  for (let i = 0; i < 3; i++) {
    const x = 5 + i * 3;
    caja(x, x + 1.8, H, 11.7, 9, 12, 'concreto', CON);
    techo(x + 0.1, x + 1.7, 9.1, 11.9, 11.73, 'vidrio', VID);
  }
}
