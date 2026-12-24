export const medidas = { ancho: 10.9, fondo: 30.5, alto: 22.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9694c, LAD2 = 0x9a5d43, LADOSC = 0x74452f, CAP = 0x86604c;
  const MARCO = 0x2b2a29, VID = 0x4a5a63, VID2 = 0x8f9a94, CLARO = 0xc9c8c0;
  const L = 0.1, R = 10.8, B = 30.4, F = 1.2;
  const Y0 = 2.7, H = 2.85, N = 6, YT = 20.1, YP = 20.6;
  const sill = i => 3 + i * H + 0.75;
  const head = i => 3 + i * H + 2.4;

  // ---------- Ground floor ----------
  caja(L, R, 0, Y0, 5, B, 'ladrillo', LAD2);
  caja(L, 5.6, 0, Y0, F, 5, 'ladrillo', LAD);
  caja(7.9, 8.45, 0, Y0, 0.6, 5, 'ladrillo', LAD);
  caja(10.45, R, 0, Y0, F, 5, 'ladrillo', LAD);
  // garage ceiling
  cuad([5.6, Y0 - 0.01, F], [R, Y0 - 0.01, F], [R, Y0 - 0.01, 5], [5.6, Y0 - 0.01, 5], 'concreto', 0x77706a);
  // garage doors at the back of the recess
  const porton = (a, b) => {
    caja(a, b, 0, 2.35, 4.9, 5, 'metal', 0x3a302b);
    for (let k = 1; k < 8; k++) {
      const x = a + (b - a) * k / 8;
      caja(x - 0.02, x + 0.02, 0, 2.35, 4.86, 4.9, 'metal', 0x54463e);
    }
  };
  porton(5.65, 7.85);
  porton(8.5, 10.4);
  // slanted buttress beside the garage
  cuad([5.6, 0, 0.2], [5.6, 0, F], [5.6, Y0, F], [5.6, Y0, 0.8], 'ladrillo', LAD);
  cuad([5.3, 0, 0.2], [5.3, 0, F], [5.3, Y0, F], [5.3, Y0, 0.8], 'ladrillo', LAD);
  cuad([5.3, 0, 0.2], [5.6, 0, 0.2], [5.6, Y0, 0.8], [5.3, Y0, 0.8], 'ladrillo', LAD);
  // entrance, low window and street number
  ventana('frente', 4.3, 5.2, 0, 2.25, F, {vidrio: 0x2c3336, marco: MARCO, nx: 1, ny: 1});
  ventana('frente', 0.4, 1.3, 1.15, 2.4, F, {vidrio: 0x2a3135, marco: MARCO, nx: 2, ny: 1});
  aviso('frente', 3.3, 4.1, 1.85, 2.2, F - 0.03, '7-24', {fondo: LAD, tinta: 0x241c18});
  // stone planter with hedge
  caja(L, 4.1, 0, 0.95, -0.9, F, 'concreto', 0x807a62);
  caja(L, 4.15, 0.95, 1.05, -0.95, -0.65, 'concreto', 0x98917a);
  caja(0.2, 4.0, 0.95, 1.13, -0.65, 0.9, 'liso', 0x3f5a2b);
  for (let k = 0; k < 6; k++) {
    const x = 0.35 + k * 0.6;
    caja(x, x + 0.35, 1.1, 1.3 + (k % 3) * 0.09, 0.0, 0.45, 'liso', k % 2 ? 0x55733a : 0x476530);
  }

  // ---------- Main volumes ----------
  caja(L, R, Y0, YT, F, 19, 'ladrillo', LAD);
  caja(L, 9.9, Y0, YT, 19, B, 'ladrillo', LAD);

  // ---------- Projecting chamfered bay ----------
  const P = [[4.2, F], [4.8, 0], [10.1, 0], [R, F]];
  const banda = (y0, y1) => {
    for (let k = 0; k < 3; k++) {
      const a = P[k], b = P[k + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'ladrillo', LAD);
      // thin dark capping under each window
      cuad([a[0], y1 - 0.09, a[1] - 0.015], [b[0], y1 - 0.09, b[1] - 0.015],
           [b[0], y1, b[1] - 0.015], [a[0], y1, a[1] - 0.015], 'concreto', CAP);
    }
    for (const y of [y0, y1]) {
      cuad([P[0][0], y, P[0][1]], [P[1][0], y, P[1][1]],
           [P[2][0], y, P[2][1]], [P[3][0], y, P[3][1]], 'concreto', CAP);
    }
  };
  caja(4.9, 10.0, Y0, YT, 0.25, F, 'ladrillo', LADOSC);
  banda(Y0, sill(0));
  for (let i = 0; i < N; i++) {
    const s = sill(i), h = head(i);
    banda(h, i < N - 1 ? sill(i + 1) : YP);
    const g = (i === 5 || i === 0) ? VID : VID2;
    ventana('frente', 4.9, 10.0, s, h, 0.25, {vidrio: g, marco: MARCO, nx: 4, ny: 1, grosor: 0.08});
    // angled corner panes
    cuad([10.0, s, 0.25], [10.55, s, F], [10.55, h, F], [10.0, h, 0.25], 'vidrio', g);
    cuad([4.9, s, 0.25], [4.45, s, F], [4.45, h, F], [4.9, h, 0.25], 'vidrio', g);
    caja(9.95, 10.05, s, h, 0.2, 0.3, 'metal', MARCO);
    caja(4.85, 4.95, s, h, 0.2, 0.3, 'metal', MARCO);
    caja(10.5, 10.6, s, h, F - 0.08, F, 'metal', MARCO);
    caja(4.4, 4.5, s, h, F - 0.08, F, 'metal', MARCO);
    // low safety rail in front of the glass
    baranda('frente', 4.9, 10.0, s, 0.1, {alto: 0.35, color: MARCO, cada: 1.3});
  }

  // ---------- Recessed left section ----------
  for (let i = 1; i < N; i++) {
    const s = sill(i), h = head(i);
    ventana('frente', 0.6, 3.9, s, h, F, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
    caja(L, 4.2, s - 0.2, s - 0.06, F - 0.15, F, 'ladrillo', LAD2);
    caja(L, 4.2, h + 0.08, h + 0.22, F - 0.15, F, 'ladrillo', LAD2);
  }
  // pale projecting box window on the first floor
  caja(1.4, 3.8, 2.8, 5.5, 0.45, F, 'liso', CLARO);
  ventana('frente', 1.5, 3.7, 3.7, 5.35, 0.45, {vidrio: VID2, marco: 0x4a4a48, nx: 2, ny: 1});
  pano('der', 0.55, 1.1, 3.7, 5.35, 3.81, 'vidrio', VID2);

  // ---------- Right side wall (sparse, irregular openings) ----------
  const vd = (a, b, y0, y1, nx) =>
    ventana('der', a, b, y0, y1, R, {vidrio: 0x3b474d, marco: MARCO, nx: nx, ny: 1});
  // fifth level: window, beige panel, narrow window
  vd(5.0, 6.8, sill(4) - 0.1, head(4), 2);
  pano('der', 6.85, 8.85, sill(4) - 0.1, head(4), R + 0.03, 'liso', 0xa99380);
  vd(8.9, 9.9, sill(4) - 0.1, head(4), 1);
  // third level
  vd(5.0, 5.8, sill(2) + 0.7, head(2) - 0.1, 1);
  vd(9.3, 11.0, sill(2) - 0.1, head(2), 2);
  // second level
  vd(5.0, 7.8, sill(1) + 0.85, head(1) - 0.1, 3);
  vd(9.3, 11.0, 3 + H + 0.1, head(1), 1);
  // first level
  vd(5.4, 7.0, sill(0) - 0.2, head(0), 2);
  // column of windows at the far end
  for (let i = 0; i < N; i++) {
    vd(16.3, 18.0, sill(i) - 0.1, head(i), 2);
    // rear setback windows
    ventana('der', 20.5, 22.3, sill(i), head(i), 9.9, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 25.2, 27.4, sill(i), head(i), 9.9, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- Left party wall: blank, small rear windows ----------
  for (let i = 1; i < N; i++) {
    ventana('izq', 21.0, 22.2, sill(i) + 0.4, head(i), L, {vidrio: VID, marco: MARCO});
    ventana('izq', 25.5, 26.7, sill(i) + 0.4, head(i), L, {vidrio: VID, marco: MARCO});
  }

  // ---------- Back ----------
  rejilla(0.7, 9.3, 3, 3 + N * H, 3, N, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.75, y0 + 2.4, B, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }, {margenX: 0.35, margenY: 0});
  ventana('fondo', 1.2, 3.4, 0.9, 2.3, B, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 6.4, 7.4, 0, 2.2, B, {vidrio: 0x2c3336, marco: MARCO});

  // ---------- Roof terrace ----------
  techo(L + 0.2, R - 0.2, F + 0.2, 19, YT + 0.02, 'concreto', 0x9a8d80);
  techo(L + 0.2, 9.7, 19, B - 0.2, YT + 0.02, 'concreto', 0x8f8a83);
  caja(L, 4.2, YT, YP, F, F + 0.25, 'ladrillo', LAD);
  caja(L, L + 0.25, YT, YP, F + 0.25, B, 'ladrillo', LAD);
  caja(R - 0.25, R, YT, YP, F, 19, 'ladrillo', LAD);
  caja(9.9, R - 0.25, YT, YP, 18.75, 19, 'ladrillo', LAD);
  caja(9.65, 9.9, YT, YP, 19, B, 'ladrillo', LAD);
  caja(L + 0.25, 9.65, YT, YP, B - 0.25, B, 'ladrillo', LAD);
  // glass balustrades
  const vb = {alto: 0.85, color: 0x9aa09f, vidrio: 0xb4c6c8};
  baranda('frente', 4.9, 10.0, YP, 0.2, vb);
  baranda('frente', 0.2, 4.2, YP, F + 0.12, vb);
  baranda('der', F + 0.1, 13, YP, R - 0.12, vb);

  // stair core, front left
  caja(0.5, 4.1, YT, 22.4, 3.2, 8.2, 'ladrillo', LAD);
  caja(0.42, 4.18, 22.4, 22.55, 3.12, 8.28, 'concreto', CAP);
  ventana('der', 4.8, 6.0, YT + 0.05, 22.1, 4.1, {vidrio: VID, marco: MARCO});
  // rear penthouse, flush with the right wall
  caja(4.6, R, YT, 22.3, 13, 18.7, 'ladrillo', LAD);
  caja(4.54, R + 0.05, 22.3, 22.45, 12.94, 18.76, 'concreto', CAP);
  ventana('frente', 5.2, 10.0, YT + 0.1, 22.0, 13, {vidrio: VID, marco: MARCO, nx: 4});
  ventana('der', 14.2, 16.2, 20.95, 21.95, R, {vidrio: VID, marco: MARCO, nx: 2});

  // roof garden along the parapets
  caja(R - 0.75, R - 0.27, YT, 20.65, 2.2, 12.6, 'concreto', 0x7d6a5b);
  for (let k = 0; k < 13; k++) {
    const z = 2.3 + k * 0.78;
    caja(R - 0.7, R - 0.32, 20.65, 21.1 + ((k * 5) % 7) * 0.09, z, z + 0.48, 'liso', k % 2 ? 0x5d7443 : 0x496238);
  }
  caja(5.0, 9.8, YP, 20.85, 0.5, 0.95, 'concreto', 0x7d6a5b);
  for (let k = 0; k < 7; k++) {
    const x = 5.1 + k * 0.68;
    caja(x, x + 0.42, 20.85, 21.15 + ((k * 3) % 5) * 0.09, 0.55, 0.9, 'liso', k % 2 ? 0x6a7d4c : 0x4f683b);
  }
}
