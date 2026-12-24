export const medidas = { ancho: 30, fondo: 25.2, alto: 34.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e8, BR = 0x7b6865, BASE = 0x8a5341, DK = 0x2b2c2f, FR = 0x35373a;
  const GL = 0x75848a, GLD = 0x4d5355, GLB = 0x5a544d, ROOF = 0x8b8a87;
  const N = 11, H = 2.7, Y0 = 2.7, TOP = 32.4, PAR = 33.1, BAY = 33.5;
  const yf = i => Y0 + i * H;

  // ---------- Semi-basement: dark core, brick band, short columns ----------
  caja(1.5, 28.5, 0, 2.4, 1.1, 24.2, 'liso', DK);
  caja(1.2, 28.8, 0.75, 1.95, 0.8, 24.4, 'ladrillo', BASE);
  caja(1.1, 28.9, 0, 0.3, 0.7, 24.5, 'concreto', 0x55565a);
  for (let k = 0; k < 8; k++) {
    const x = 1.6 + k * 3.77;
    caja(x, x + 0.4, 0, 2.35, 0.85, 1.25, 'concreto', 0x77736e);
    caja(x, x + 0.4, 0, 2.35, 23.95, 24.35, 'concreto', 0x77736e);
  }
  for (let k = 0; k < 6; k++) {
    const z = 2.5 + k * 3.8;
    caja(1.25, 1.65, 0, 2.35, z, z + 0.4, 'concreto', 0x77736e);
    caja(28.35, 28.75, 0, 2.35, z, z + 0.4, 'concreto', 0x77736e);
  }
  // Continuous white slab edge above the base
  caja(2.6, 27.4, 2.3, 2.8, -0.3, 24.6, 'liso', W);

  // ---------- Central core and roof ----------
  caja(2.6, 27.4, 2.4, 32.5, 0.5, 24.6, 'liso', W);
  techo(2.6, 27.4, 0.5, 24.6, 32.53, 'concreto', ROOF);
  caja(2.6, 27.4, 32.4, PAR, 24.3, 24.6, 'liso', W);
  caja(11, 19, 32.5, 34.6, 10, 16, 'liso', 0xd6d6d6);
  caja(10.85, 19.15, 34.6, 34.8, 9.85, 16.15, 'concreto', ROOF);
  ventana('frente', 13.5, 16.5, 33.2, 34.1, 9.98, {vidrio: GLD, marco: FR, nx: 3});

  // ---------- Central pier ----------
  caja(14.2, 15.8, 2.4, PAR + 0.1, -0.15, 0.6, 'liso', W);

  // ---------- Two mirrored halves (v = distance from the side edge) ----------
  for (let s = 0; s < 2; s++) {
    const side = s ? 'der' : 'izq';
    const X = v => s ? 30 - v : v;
    const bx = (a, b, y0, y1, z0, z1, m, c) =>
      s ? caja(30 - b, 30 - a, y0, y1, z0, z1, m, c) : caja(a, b, y0, y1, z0, z1, m, c);
    const vf = (a, b, y0, y1, p, o) =>
      s ? ventana('frente', 30 - b, 30 - a, y0, y1, p, o) : ventana('frente', a, b, y0, y1, p, o);
    const colTop = s ? 32.2 : 30.65;

    // Front wall strips
    bx(2.6, 3.6, 2.4, colTop, 0, 0.5, 'liso', W);
    bx(3.6, 5.4, 2.4, colTop, 0.14, 0.5, 'ladrillo', BR);
    bx(5.4, 6.4, 2.4, PAR, 0, 0.5, 'liso', W);
    if (s) {
      bx(0.6, 5.4, 32.2, PAR, 0, 1.8, 'ladrillo', BR);
    } else {
      // Top left: set-back brick attic with a wide window and small terrace
      bx(1.0, 5.4, 30.6, PAR, 0.4, 1.8, 'ladrillo', BR);
      vf(1.2, 5.2, 30.75, 32.25, 0.38, {vidrio: GLD, marco: FR, nx: 4});
    }

    // Notched corner: recessed glass core
    bx(1.1, 2.6, 2.4, s ? 32.2 : 30.6, 0.5, 1.8, 'vidrio', GLD);

    // Full-height glazed strip next to the central pier
    bx(12.2, 14.2, 2.4, 32.2, 0.4, 0.5, 'vidrio', GLB);
    bx(12.2, 14.2, 32.2, PAR, 0.2, 0.6, 'ladrillo', BR);

    // Projecting bay: glass core and top fascia
    bx(6.65, 11.95, 2.4, 32.1, -0.72, 0.5, 'vidrio', GL);
    bx(6.4, 12.2, 32.05, BAY, -1.1, 1.5, 'liso', W);

    // Side volumes
    bx(0.6, 2.6, 2.3, PAR, 1.8, 9, 'liso', W);
    bx(0.6, 2.6, 2.3, PAR, 10.5, 12.5, 'liso', W);
    bx(1.0, 2.6, 2.3, 32.3, 12.5, 15.5, 'vidrio', GLB);
    bx(0.9, 2.6, 32.3, PAR, 12.5, 15.5, 'ladrillo', BR);
    bx(0.4, 2.6, 2.4, 32.1, 15.7, 20.8, 'vidrio', GL);
    bx(0, 2.6, 32.05, PAR, 15.5, 21, 'liso', W);
    bx(0.6, 2.6, 2.3, PAR, 21, 24.6, 'liso', W);

    // Side vertical strips
    const po = s ? 0.02 : -0.02;
    pano(side, 7.2, 8.5, 2.4, PAR, X(0.6) + po, 'ladrillo', BR);
    pano(side, 5.4, 5.85, 3.2, 32.2, X(0.6) + po, 'vidrio', GLD);
    pano(side, 9.3, 10.2, 3.2, 32.2, X(2.6) + po, 'vidrio', GLD);

    for (let i = 0; i < N; i++) {
      const y = yf(i);
      const attic = !s && i === N - 1;

      // Corner spandrel and wraparound window
      bx(0.6, 2.6, i ? y - 0.35 : 2.3, y + 0.95, 0, 1.8, 'liso', W);
      if (!attic) {
        vf(1.1, 2.6, y + 0.95, y + 2.35, 0.48, {vidrio: GLD, marco: FR, nx: 2});
        ventana(side, 0.5, 1.8, y + 0.95, y + 2.35, X(1.1) + po, {vidrio: GLD, marco: FR});
        // Window in the brick strip
        vf(3.65, 5.35, y + 0.85, y + 2.35, 0.12, {vidrio: GLD, marco: FR, nx: 2});
      }

      // Projecting bay
      bx(6.4, 12.2, y - 0.35, y + 0.85, -1.1, 0.5, 'liso', W);
      bx(6.35, 12.25, y + 0.85, y + 0.94, -1.14, -1.04, 'metal', DK);
      vf(6.65, 11.95, y + 0.85, y + 2.35, -0.74, {vidrio: GL, marco: FR, nx: 4, grosor: 0.06});

      // Glazed strip: vision pane above, dark spandrel pane below
      vf(12.2, 14.2, y + 0.85, y + 2.4, 0.38, {vidrio: GLD, marco: FR, ny: 2});
      bx(12.2, 14.2, y + 0.2, y + 0.28, 0.3, 0.42, 'metal', FR);

      // Side facade
      ventana(side, 7.25, 8.45, y + 0.85, y + 2.35, X(0.6) + 2 * po, {vidrio: GLD, marco: FR});
      bx(0.5, 0.62, y - 0.1, y + 0.1, 5.35, 5.9, 'liso', W);
      ventana(side, 12.5, 15.5, y + 0.85, y + 2.4, X(1.0) + po, {vidrio: GLB, marco: FR, nx: 2});
      bx(0.9, 1.02, y + 0.2, y + 0.28, 12.5, 15.5, 'metal', FR);
      bx(0, 2.6, y - 0.35, y + 0.85, 15.5, 21, 'liso', W);
      bx(0, 0.1, y + 0.85, y + 0.93, 15.5, 21, 'metal', DK);
      ventana(side, 15.7, 20.8, y + 0.85, y + 2.35, X(0.4) + po, {vidrio: GL, marco: FR, nx: 3, grosor: 0.06});
    }

    // Back: brick strips
    const a = s ? 30 - 5.4 : 3.6;
    pano('fondo', a, a + 1.8, 2.8, PAR, 24.62, 'ladrillo', BR);
    // Back bay top fascia
    bx(6.4, 12.2, 32.05, PAR, 24.3, 25.2, 'liso', W);
  }

  // ---------- Back facade ----------
  pano('fondo', 13.6, 16.4, 2.8, PAR, 24.62, 'ladrillo', BR);
  for (let i = 0; i < N; i++) {
    const y = yf(i);
    for (let s = 0; s < 2; s++) {
      const b0 = s ? 17.8 : 6.4;
      caja(b0, b0 + 5.8, y - 0.35, y + 0.85, 24.5, 25.2, 'liso', W);
      ventana('fondo', b0 + 0.25, b0 + 5.55, y + 0.85, y + 2.35, 24.64, {vidrio: GL, marco: FR, nx: 4});
      const a = s ? 24.6 : 3.6;
      ventana('fondo', a + 0.05, a + 1.75, y + 0.85, y + 2.35, 24.64, {vidrio: GLD, marco: FR, nx: 2});
    }
    ventana('fondo', 13.9, 16.1, y + 0.95, y + 2.25, 24.64, {vidrio: GLD, marco: FR, nx: 2});
  }

  // ---------- Inferred side entrance at the base ----------
  caja(28.5, 28.95, 0, 2.35, 10.3, 12.7, 'liso', W);
  ventana('der', 10.5, 12.5, 0.05, 2.15, 28.97, {vidrio: GLD, marco: FR, nx: 2});
}
