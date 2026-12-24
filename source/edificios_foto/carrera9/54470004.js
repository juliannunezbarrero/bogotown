export const medidas = { ancho: 13.6, fondo: 25.5, alto: 16 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8f6f59, LAD2 = 0xa58266, LINT = 0x7d5a45, AZUL = 0x6d7f8c, NEGRO = 0x1b1c20;
  const VID = 0x56636c, MADERA = 0x7a4630, GRIS = 0x8b8a86, HUECO = 0x1a2128;
  const W = 0.8;            // main wall plane (the bay stands forward, at z = 0)
  const B0 = 1.55, B1 = 10.5; // bay extent
  const YB = 4.5, YT = 13.4;

  // ---------- Ground floor volumes ----------
  caja(0, 6.3, 0, YB, W, 6.4, 'ladrillo', LAD);
  caja(6.3, 8.6, 0, YB, 3.0, 6.4, 'ladrillo', LAD);
  caja(8.6, 9.2, 0, YB, W, 6.4, 'ladrillo', LAD);
  caja(9.2, 13.25, 0, YB, 1.1, 6.4, 'ladrillo', LAD);
  caja(13.25, 13.6, 0, YB, W, 6.4, 'ladrillo', LAD);

  // ---------- Upper body, narrow middle by the light well, rear block ----------
  caja(0, 13.6, YB, YT, W, 6.4, 'ladrillo', LAD);
  caja(0, 9.5, 0, YT, 6.4, 10.4, 'ladrillo', LAD);
  caja(0, 13.5, 0, YT, 10.4, 25.5, 'ladrillo', LAD);

  // ---------- Roof and parapets ----------
  techo(0.2, 13.4, 1.0, 6.2, YT + 0.02, 'concreto', GRIS);
  techo(0.2, 9.3, 6.2, 10.6, YT + 0.02, 'concreto', GRIS);
  techo(0.2, 13.3, 10.6, 25.3, YT + 0.02, 'concreto', GRIS);
  const P = 13.9;
  caja(0, 0.2, YT, P, 1.0, 25.5, 'ladrillo', LAD);
  caja(13.4, 13.6, YT, P, 1.0, 6.4, 'ladrillo', LAD);
  caja(9.5, 13.4, YT, P, 6.2, 6.4, 'ladrillo', LAD);
  caja(9.3, 9.5, YT, P, 6.2, 10.6, 'ladrillo', LAD);
  caja(9.5, 13.5, YT, P, 10.4, 10.6, 'ladrillo', LAD);
  caja(13.3, 13.5, YT, P, 10.6, 25.5, 'ladrillo', LAD);
  caja(0.2, 13.3, YT, P, 25.3, 25.5, 'ladrillo', LAD);
  // blue painted fascia on both recessed ends
  caja(0, B0, 13.0, P, W - 0.05, 1.0, 'concreto', AZUL);
  caja(B1, 13.2, 13.0, P, W - 0.05, 1.0, 'concreto', AZUL);
  caja(13.2, 13.6, 13.0, P, W, 1.0, 'ladrillo', LAD);
  // clay tile cresting on the right parapet
  for (let i = 0; i < 14; i++) {
    const x = B1 + 0.03 + i * 0.19;
    caja(x, x + 0.12, P, P + 0.13, W, 0.98, 'ladrillo', 0x8a7f78);
  }
  caja(B1, 13.2, P + 0.13, P + 0.18, W - 0.03, 1.0, 'concreto', 0x9a9692);
  // chimney
  caja(7.0, 8.1, YT, 15.85, 1.7, 2.5, 'ladrillo', LAD2);
  caja(6.93, 8.17, 15.85, 16, 1.63, 2.57, 'ladrillo', LINT);
  // stair head and skylights
  caja(4.0, 7.2, YT, 15.5, 11.5, 15.0, 'ladrillo', LAD);
  caja(3.9, 7.3, 15.5, 15.65, 11.4, 15.1, 'concreto', AZUL);
  pano('frente', 5.0, 5.9, YT + 0.05, 15.3, 11.48, 'metal', NEGRO);
  for (const z of [17, 20.5]) {
    caja(9.2, 11, YT, YT + 0.35, z, z + 1.6, 'metal', 0x55595c);
    techo(9.3, 10.9, z + 0.1, z + 1.5, YT + 0.37, 'vidrio', VID);
  }

  // ---------- Projecting bay ----------
  const pisos = [[5.5, 7.3], [8.45, 10.2], [11.35, 13.0]];
  caja(B0, B1, YB, 5.5, 0, W, 'concreto', AZUL);
  caja(B0, B1, 7.3, 8.45, 0, W, 'ladrillo', LAD2);
  caja(B0, B1, 10.2, 11.35, 0, W, 'ladrillo', LAD2);
  caja(B0, B1, 13.0, 14.0, 0, 1.0, 'concreto', AZUL);
  // soldier-course joints of the upright brickwork
  for (const y0 of [7.3, 10.2]) {
    for (let k = 1; k < 5; k++) {
      const y = y0 + k * 0.23;
      pano('frente', B0, B1, y, y + 0.018, -0.008, 'liso', 0x7c6250);
    }
  }
  for (const [y0, y1] of pisos) {
    caja(B0 + 0.08, B1 - 0.08, y0, y1, 0.12, W, 'metal', NEGRO);
    ventana('frente', B0 + 0.1, 5.75, y0 + 0.06, y1 - 0.04, 0.12, {vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.07, nx: 8, ny: 3});
    ventana('frente', 6.15, B1 - 0.1, y0 + 0.06, y1 - 0.04, 0.12, {vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.07, nx: 8, ny: 3});
    caja(5.75, 6.15, y0, y1, 0.04, 0.12, 'metal', 0x24272d);
    // side returns: timber casement on the left, black steel on the right
    ventana('izq', 0.16, W - 0.04, y0 + 0.06, y1 - 0.04, B0 + 0.08, {vidrio: VID, marco: MADERA, grosor: 0.08, saliente: 0.05, nx: 1, ny: 3});
    ventana('der', 0.16, W - 0.04, y0 + 0.06, y1 - 0.04, B1 - 0.08, {vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.05, nx: 1, ny: 3});
    // thin black sill and head trims
    caja(B0 - 0.04, B1 + 0.04, y0 - 0.03, y0 + 0.05, -0.06, W, 'metal', NEGRO);
    caja(B0, B1, y1 - 0.04, y1 + 0.02, -0.02, 0.2, 'metal', NEGRO);
  }

  // ---------- Small windows on the recessed ends ----------
  const chica = (a0, a1, y0, y1, lado) => {
    ventana('frente', a0, a1, y0, y1, W, {vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.06, nx: 2, ny: 2});
    const m = (a0 + a1) / 2, h = (y0 + y1) / 2;
    const c0 = lado ? m : a0 + 0.05, c1 = lado ? a1 - 0.05 : m;
    ventana('frente', c0, c1, y0 + 0.05, h, W - 0.03, {vidrio: VID, marco: MADERA, grosor: 0.06, saliente: 0.05});
    pano('frente', a0 - 0.08, a1 + 0.08, y1, y1 + 0.24, W - 0.012, 'ladrillo', LINT);
    caja(a0 - 0.05, a1 + 0.05, y0 - 0.07, y0, W - 0.07, W, 'ladrillo', LINT);
  };
  for (const [y0, y1] of [[5.95, 7.25], [8.75, 10.0], [11.55, 12.7]]) {
    chica(11.45, 12.65, y0, y1, false);
    chica(0.22, 1.22, y0, y1, true);
  }
  // blue bands level with the bay's base
  caja(B1, 13.25, 4.8, 5.3, W - 0.04, W, 'concreto', AZUL);
  caja(0, B0, 4.8, 5.3, W - 0.04, W, 'concreto', AZUL);

  // ---------- Ground floor, left ----------
  ventana('frente', 0.2, 1.0, 2.6, 4.15, W, {vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.12, nx: 2, ny: 1});
  pano('frente', 0.1, 1.1, 4.15, 4.4, W - 0.012, 'ladrillo', LINT);
  caja(0.12, 1.08, 2.5, 2.6, W - 0.12, W, 'ladrillo', LINT);
  ventana('frente', 1.95, 4.9, 2.45, 4.2, W, {vidrio: VID, marco: NEGRO, grosor: 0.07, saliente: 0.07, nx: 5, ny: 3});
  ventana('frente', 2.02, 2.54, 2.52, 3.03, W - 0.03, {vidrio: VID, marco: MADERA, grosor: 0.06, saliente: 0.06});
  ventana('frente', 4.31, 4.83, 2.52, 3.03, W - 0.03, {vidrio: VID, marco: MADERA, grosor: 0.06, saliente: 0.06});
  pano('frente', 1.85, 6.3, 4.2, 4.48, W - 0.012, 'ladrillo', LINT);
  caja(1.88, 4.97, 2.37, 2.45, W - 0.08, W, 'ladrillo', LINT);
  // blue vent strip of the semi-basement
  caja(1.2, 4.9, 1.1, 1.34, W - 0.03, W, 'concreto', AZUL);
  rejilla(1.25, 4.85, 1.13, 1.31, 16, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, W - 0.04, 'liso', HUECO);
  }, {margenX: 0.035, margenY: 0.01});
  // downpipe
  caja(5.68, 5.75, 0.2, YB, W - 0.08, W, 'metal', 0x6f7478);

  // ---------- Recessed entrance and brick steps ----------
  const n = 8, r = 0.17;
  for (let i = 0; i < n; i++) {
    const z = 0.1 + i * 0.3;
    const x0 = z < W ? 6.0 : 6.3;
    const zf = z < W ? W : 3.0;
    caja(x0, 8.6, i * r, (i + 1) * r, z, zf, 'ladrillo', i % 2 ? 0x94705a : 0x9d7961);
    // fill the part of the low steps that runs inside the recess
    if (z < W) caja(6.3, 8.6, i * r, (i + 1) * r, W, 3.0, 'ladrillo', LAD);
    pano('frente', x0, 8.6, (i + 1) * r - 0.05, (i + 1) * r - 0.01, z - 0.008, 'liso', 0x5f463a);
  }
  const yp = n * r;
  ventana('frente', 6.35, 8.55, yp, 4.3, 3.0, {vidrio: 0x23262b, marco: NEGRO, grosor: 0.08, saliente: 0.08, nx: 6, ny: 7});
  caja(7.5, 8.5, yp, 3.75, 2.9, 3.0, 'metal', 0x211c1d);
  caja(7.6, 7.66, 2.1, 2.9, 2.84, 2.9, 'metal', 0x8b8d8f);
  // sloping handrails with posts
  for (const x of [6.36, 8.54]) {
    cuad([x, 1.05, 0.75], [x, 1.12, 0.75], [x, 2.35, 2.5], [x, 2.28, 2.5], 'metal', NEGRO);
    caja(x - 0.02, x + 0.02, 0.4, 1.1, 0.75, 0.79, 'metal', NEGRO);
    caja(x - 0.02, x + 0.02, 1.2, 2.33, 2.46, 2.5, 'metal', NEGRO);
  }
  // house-number plates on the pier
  aviso('frente', 8.7, 9.1, 3.65, 4.05, W - 0.02, '051', {fondo: 0xd9d6cc, tinta: 0x55504a});
  aviso('frente', 8.68, 9.12, 3.25, 3.45, W - 0.02, '96-30', {fondo: 0xc9c2b6, tinta: 0x4a4540});

  // ---------- Garage ----------
  caja(9.2, 13.25, 3.05, YB, W + 0.05, 1.1, 'concreto', AZUL);
  rejilla(9.27, 13.18, 3.72, 4.44, 13, 3, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, W + 0.04, 'liso', HUECO);
  }, {margenX: 0.045, margenY: 0.03});
  pano('frente', 8.6, 13.25, 4.5, 4.78, W - 0.012, 'ladrillo', LINT);
  pano('frente', 9.2, 13.25, 0.02, 3.05, 1.08, 'metal', 0x0e0f12);
  const ns = 26, paso = 4.05 / ns;
  for (let i = 0; i < ns; i++) {
    const x = 9.2 + i * paso;
    caja(x + 0.02, x + paso - 0.02, 0.05, 3.03, 0.99, 1.1, 'metal', 0x25262b);
  }
  for (const y of [0.05, 0.75, 2.25, 2.93]) caja(9.2, 13.25, y, y + 0.09, 0.97, 1.1, 'metal', NEGRO);
  caja(11.19, 11.26, 0.05, 3.03, 0.96, 1.1, 'metal', NEGRO);

  // lamp and camera under the bay
  caja(9.45, 9.7, 4.4, YB, 0.25, 0.45, 'metal', 0xc9c9c4);
  caja(7.3, 7.42, 4.3, YB, 0.4, 0.6, 'metal', 0xd4d4d0);

  // ---------- Light well (inferred) ----------
  for (const y of [2.6, 5.9, 8.75, 11.55]) {
    ventana('der', 7.4, 9.4, y, y + 1.3, 9.5, {vidrio: VID, marco: NEGRO, nx: 3, ny: 2});
    ventana('fondo', 10.6, 12.4, y, y + 1.3, 6.4, {vidrio: VID, marco: NEGRO, nx: 3, ny: 2});
    ventana('frente', 10.6, 12.4, y, y + 1.3, 10.4, {vidrio: VID, marco: NEGRO, nx: 3, ny: 2});
  }

  // ---------- Rear facade (inferred, same rhythm) ----------
  for (const y of [2.5, 5.7, 8.55, 11.4]) {
    ventana('fondo', 1.2, 5.6, y, y + 1.6, 25.42, {vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.07, nx: 8, ny: 3});
    ventana('fondo', 7.9, 12.3, y, y + 1.6, 25.42, {vidrio: VID, marco: NEGRO, grosor: 0.06, saliente: 0.07, nx: 8, ny: 3});
  }
}
