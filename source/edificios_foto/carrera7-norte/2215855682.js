export const medidas = { ancho: 23.7, fondo: 30.4, alto: 22.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0694a, LAD2 = 0xa66045, AZUL = 0x46507f, GRIS = 0xb9b6ae, CONC = 0xa8a398;
  const TECHO = 0x8b8a86, MARCO = 0xd2d3d0, VID = 0x4a565e, CORT = 0x9aa5a8;
  const B = 0.3, P = 2.5, N = 6, H = 15.6;
  const op = (i) => ({ vidrio: i % 3 === 1 ? CORT : VID, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 2, ny: 1 });

  // --- helpers for walls at any angle (outline ordered so the outside is (dz,-dx)) ---
  const quadO = (p, q, s0, s1, y0, y1, off, mat, col) => {
    const dx = q[0] - p[0], dz = q[1] - p[1], L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz * off, nz = -ux * off;
    const a = [p[0] + ux * s0 + nx, p[1] + uz * s0 + nz];
    const b = [p[0] + ux * s1 + nx, p[1] + uz * s1 + nz];
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
  };
  const largo = (p, q) => Math.sqrt((q[0] - p[0]) * (q[0] - p[0]) + (q[1] - p[1]) * (q[1] - p[1]));
  const pared = (p, q, y0, y1, col) => quadO(p, q, 0, largo(p, q), y0, y1, 0, 'ladrillo', col);
  const banda = (p, q, y, h, col) => quadO(p, q, 0, largo(p, q), y, y + h, 0.03, 'liso', col);
  const ventO = (p, q, t, w, y0, y1, i) => {
    const s = largo(p, q) * t;
    quadO(p, q, s - w / 2, s + w / 2, y0, y1, 0.03, 'metal', MARCO);
    if (w > 0.7) {
      quadO(p, q, s - w / 2 + 0.06, s - 0.03, y0 + 0.06, y1 - 0.06, 0.05, 'vidrio', i % 3 === 1 ? CORT : VID);
      quadO(p, q, s + 0.03, s + w / 2 - 0.06, y0 + 0.06, y1 - 0.06, 0.05, 'vidrio', i % 3 === 1 ? CORT : VID);
    } else {
      quadO(p, q, s - w / 2 + 0.06, s + w / 2 - 0.06, y0 + 0.06, y1 - 0.06, 0.05, 'vidrio', VID);
    }
  };
  const techoQ = (a, b, c, d, y, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], 'concreto', col);

  // ================= FRONT BLOCK: 6 storeys =================
  const A = [6.9, 0], Bq = [22.1, 0], C = [23.6, 2.7], D = [23.6, 11.9], E = [22.1, 14.3], F = [6.1, 13.9], G = [5.1, 2.7];
  const bx0 = 12.1, bx1 = 16.9, bm = 14.5, zr = 1.3;
  caja(7.2, 21.8, 0, H - 0.05, zr, 13.8, 'ladrillo', LAD);
  caja(A[0], bx0, 0, H, 0, zr, 'ladrillo', LAD);
  caja(bx1, Bq[0], 0, H, 0, zr, 'ladrillo', LAD);
  pared(Bq, C, 0, H, LAD2);
  pared(C, D, 0, H, LAD2);
  pared(D, E, 0, H, LAD2);
  pared(E, F, 0, H, LAD);
  pared(F, G, 0, H, LAD2);
  pared(G, A, 0, H, LAD);
  techoQ(A, Bq, C, G, H, TECHO);
  techoQ(G, C, D, F, H, TECHO);
  techoQ(F, D, E, [14.1, 14.1], H, TECHO);

  // Blue slab bands
  for (let i = 0; i < N; i++) {
    const y = B + P * i - 0.1;
    banda(A, [bx0, 0], y, 0.18, AZUL);
    banda([bx1, 0], Bq, y, 0.18, AZUL);
    banda(Bq, C, y, 0.18, AZUL);
    banda(C, D, y, 0.18, AZUL);
    banda(D, E, y, 0.18, AZUL);
    banda(E, F, y, 0.18, AZUL);
    banda(F, G, y, 0.18, AZUL);
    banda(G, A, y, 0.18, AZUL);
  }
  // Pale eave along the front, blue edging on the sides
  caja(6.85, 22.15, H - 0.12, H + 0.14, -0.18, 0.25, 'concreto', GRIS);
  banda(Bq, C, H - 0.2, 0.2, GRIS);
  banda(C, D, H - 0.2, 0.2, AZUL);
  banda(D, E, H - 0.2, 0.2, AZUL);
  banda(E, F, H - 0.2, 0.2, AZUL);
  banda(F, G, H - 0.2, 0.2, AZUL);
  banda(G, A, H - 0.2, 0.2, AZUL);

  // Main facade windows: 2 columns + 2 balcony bays + 2 columns
  const cols = [8.3, 10.8, 18.15, 20.3];
  for (let i = 0; i < N; i++) {
    const y = B + P * i;
    for (let k = 0; k < 4; k++) {
      ventana('frente', cols[k] - 0.55, cols[k] + 0.55, y + 0.85, y + 2.1, 0, op(i * 2 + k));
      caja(cols[k] - 0.6, cols[k] + 0.6, y + 0.77, y + 0.85, -0.07, 0.02, 'concreto', GRIS);
    }
    ventO(G, A, 0.5, 0.95, y + 0.85, y + 2.1, i);
    ventO(F, G, 0.9, 0.45, y + 0.9, y + 2.1, i);
    ventO(F, G, 0.55, 0.9, y + 0.9, y + 2.1, i + 1);
    if (i > 0) ventO(F, G, 0.25, 0.9, y + 0.9, y + 2.1, i);
    ventO(C, D, 0.3, 0.9, y + 0.9, y + 2.1, i);
    ventO(C, D, 0.72, 0.9, y + 0.9, y + 2.1, i + 1);
    ventO(E, F, 0.13, 1.1, y + 0.85, y + 2.1, i);
    ventO(E, F, 0.36, 1.1, y + 0.85, y + 2.1, i + 1);
  }

  // Recessed balconies
  caja(bx0, bx1, 0, B, 0, zr, 'concreto', CONC);
  for (let i = 0; i < N; i++) {
    const y = B + P * i;
    if (i > 0) caja(bx0, bx1, y - 0.18, y, -0.05, zr, 'concreto', CONC);
    for (let k = 0; k < 2; k++) {
      const a = k ? bm + 0.1 : bx0, b = k ? bx1 : bm - 0.1;
      pano('frente', a, b, y, y + P - 0.18, zr - 0.01, 'liso', 0xb8aa98);
      ventana('frente', a + 0.2, b - 0.2, y + 0.05, y + 2.1, zr - 0.01,
        { vidrio: (i + k) % 3 === 0 ? VID : CORT, marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1 });
      baranda('frente', a, b, y, 0.03, { alto: 0.95, color: 0xd0cec6, cada: 0.17 });
    }
  }
  caja(bm - 0.1, bm + 0.1, 0, H, -0.04, zr, 'concreto', CONC);
  caja(bx0 - 0.08, bx0 + 0.04, 0, H, -0.04, 0.1, 'concreto', CONC);
  caja(bx1 - 0.04, bx1 + 0.08, 0, H, -0.04, 0.1, 'concreto', CONC);
  caja(bx0, bx1, H - 0.3, H, 0, zr, 'concreto', CONC);
  // Banner on the top right balcony, clothes and panels on others
  aviso('frente', 14.75, 16.7, B + P * 5 + 0.12, B + P * 5 + 0.92, -0.06, 'SE ARRIENDA', { fondo: 0xe9e8ee, tinta: 0x4a3f8c });
  pano('frente', 12.2, 13.2, B + P * 3 + 0.1, B + P * 3 + 0.85, -0.03, 'liso', 0xdfe0de);
  pano('frente', 13.2, 14.2, B + P * 2 + 0.15, B + P * 2 + 0.9, -0.03, 'liso', 0xd9dad8);
  pano('frente', 12.3, 12.9, B + P * 2 + 0.2, B + P * 2 + 0.9, -0.03, 'liso', 0x35363c);

  // Downpipe at the right corner
  caja(21.93, 22.03, 0, H - 0.1, -0.08, 0.02, 'metal', 0x6d5a50);

  // Entrance on the left side
  {
    const s = largo(F, G) * 0.25;
    quadO(F, G, s - 0.8, s + 0.8, 0, 2.3, 0.03, 'metal', 0x8d9296);
    quadO(F, G, s - 0.7, s - 0.04, 0.1, 2.2, 0.05, 'vidrio', VID);
    quadO(F, G, s + 0.04, s + 0.7, 0.1, 2.2, 0.05, 'vidrio', VID);
  }

  // ================= UPPER VOLUMES OVER THE FRONT BLOCK =================
  const U = 21.2, M = 18.6;
  caja(6.6, 11.05, 0, M, 7.5, 16, 'ladrillo', LAD);      // lower step, links both blocks
  caja(11, 16.7, H - 0.2, U, 7, 13.9, 'ladrillo', LAD);  // two extra storeys
  const anillo = (x0, x1, z0, z1, y, h) => {
    pano('frente', x0, x1, y, y + h, z0 - 0.03, 'liso', AZUL);
    pano('fondo', x0, x1, y, y + h, z1 + 0.03, 'liso', AZUL);
    pano('izq', z0, z1, y, y + h, x0 - 0.03, 'liso', AZUL);
    pano('der', z0, z1, y, y + h, x1 + 0.03, 'liso', AZUL);
  };
  anillo(11, 16.7, 7, 13.9, B + P * 7 - 0.1, 0.18);
  anillo(11, 16.7, 7, 13.9, U - 0.2, 0.2);
  pano('frente', 6.6, 11, M - 0.2, M, 7.47, 'liso', AZUL);
  pano('izq', 7.5, 14.3, M - 0.2, M, 6.57, 'liso', AZUL);
  techo(11, 16.7, 7, 13.9, U + 0.02, 'concreto', TECHO);
  techo(6.6, 11, 7.5, 14.3, M + 0.02, 'concreto', TECHO);
  for (let i = 6; i < 8; i++) {
    const y = B + P * i;
    ventana('frente', 11.4, 12.3, y + 0.85, y + 2.1, 7, op(i));
    ventana('frente', 15.4, 16.3, y + 0.85, y + 2.1, 7, op(i + 1));
    ventana('der', 8, 8.9, y + 0.85, y + 2.1, 16.7, op(i));
    ventana('der', 11.4, 12.3, y + 0.85, y + 2.1, 16.7, op(i + 1));
    ventana('fondo', 13.5, 14.6, y + 0.85, y + 2.1, 13.9, op(i));
  }
  ventana('izq', 8.6, 9.5, B + P * 7 + 0.9, B + P * 7 + 2.1, 11, op(0));
  ventana('izq', 9, 9.9, B + P * 6 + 0.85, B + P * 6 + 2.1, 6.6, op(1));

  // ================= REAR BLOCK: 8 storeys, half a level higher =================
  const R = 21.8, BR = 1.55;
  const r0 = [0.2, 14.65], r1 = [12, 14.2], r2 = [14.4, 17], r3 = [13.92, 25.2], r4 = [14.4, 30.3], r5 = [0.25, 30.3], r6 = [0.78, 20];
  const rr = [r0, r1, r2, r3, r4, r5, r6];
  caja(1, 13.7, 0, R - 0.05, 17, 30.1, 'ladrillo', LAD2);
  for (let k = 0; k < 7; k++) {
    const p = rr[k], q = rr[(k + 1) % 7];
    pared(p, q, 0, R, k % 2 ? LAD2 : LAD);
    for (let i = 0; i < 8; i++) banda(p, q, BR + P * i - 0.1, 0.18, AZUL);
    banda(p, q, R - 0.22, 0.22, AZUL);
  }
  techoQ(r0, r1, r2, [0.48, 17], R, TECHO);
  techoQ([0.48, 17], r2, r3, r6, R, TECHO);
  techoQ(r6, r3, r4, r5, R, TECHO);

  for (let i = 0; i < 8; i++) {
    const y = BR + P * i;
    // part facing the street, left of the front block
    ventO(r0, r1, 0.12, 0.9, y + 0.85, y + 2.1, i);
    ventO(r0, r1, 0.38, 0.45, y + 0.9, y + 2.1, i);
    if (y > H) ventO(r1, r2, 0.5, 0.9, y + 0.85, y + 2.1, i);
    // left side
    ventO(r6, r0, 0.7, 0.45, y + 0.9, y + 2.1, i);
    ventO(r6, r0, 0.2, 0.45, y + 0.9, y + 2.1, i);
    ventO(r5, r6, 0.75, 0.95, y + 0.85, y + 2.1, i);
    ventO(r5, r6, 0.25, 0.95, y + 0.85, y + 2.1, i + 1);
    // right side
    ventO(r2, r3, 0.25, 0.95, y + 0.85, y + 2.1, i);
    ventO(r2, r3, 0.72, 0.95, y + 0.85, y + 2.1, i + 1);
    ventO(r3, r4, 0.5, 0.95, y + 0.85, y + 2.1, i);
    // back facade, repeating the 2 + 2 + 2 rhythm
    const cb = [1.6, 3.9, 10.7, 13];
    for (let k = 0; k < 4; k++)
      ventana('fondo', cb[k] - 0.55, cb[k] + 0.55, y + 0.85, y + 2.1, 30.3, op(i + k));
    for (let k = 0; k < 2; k++) {
      const a = k ? 7.4 : 5;
      ventana('fondo', a + 0.15, a + 2.1, y + 0.12, y + 2.1, 30.3,
        { vidrio: (i + k) % 2 ? VID : CORT, marco: MARCO, grosor: 0.06, saliente: 0.03, nx: 3, ny: 1 });
      baranda('fondo', a + 0.05, a + 2.2, y + 0.08, 30.34, { alto: 0.95, color: 0xd0cec6, cada: 0.3 });
    }
  }

  // Small rooftop elements
  caja(3, 5.2, R - 0.1, R + 0.7, 21, 23.5, 'ladrillo', LAD2);
  caja(9, 9.6, R - 0.1, R + 0.6, 26, 26.6, 'concreto', CONC);
  caja(15.6, 15.68, U - 0.1, U + 1.3, 12.5, 12.58, 'metal', 0x77797b);
  caja(9.4, 9.5, M - 0.1, M + 0.9, 8.4, 8.5, 'metal', 0x77797b);
  caja(18.5, 19.3, H - 0.1, H + 0.5, 9, 9.8, 'concreto', CONC);
}
