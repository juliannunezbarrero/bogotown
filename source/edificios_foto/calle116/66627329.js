export const medidas = { ancho: 10, fondo: 22, alto: 7.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e3de, BL2 = 0xd3d2cc, GR = 0x8d8a84, TEJA = 0x77706a, TEJA2 = 0x5d5751;
  const VID = 0x28323c, MAR = 0x2b2a2c, AZ = 0x27406b, REJA = 0x8f9aa6, ZOC = 0xaaa9a4;
  const P = 0.95;

  // ---------- volumes ----------
  caja(1.5, 6.5, 0, 6.0, P, 10.4, 'liso', BL);            // main two-storey block
  caja(0, 1.5, 0, 3.2, P, 10.4, 'liso', BL);              // left ground floor
  caja(0, 1.5, 3.2, 5.8, 2.3, 10.4, 'liso', BL2);         // left upper floor, set back
  caja(0, 3.5, 0, 5.6, 10.4, 21.8, 'liso', BL2);          // rear left wing
  caja(6.5, 10, 0, 5.2, 3.5, 10.4, 'liso', BL);           // right volume, set back
  caja(6.85, 10, 0, 5.2, 10.4, 13.9, 'liso', BL2);        // right rear
  caja(6.5, 7.8, 0, 2.8, P, 3.5, 'liso', BL);             // entrance block
  caja(9.85, 10, 0, 2.6, 0.4, 3.5, 'liso', BL);           // boundary wall

  // ---------- sloped tiled roofs with ribs ----------
  function tejado(x0, x1, za, ya, zb, yb) {
    inclinado(x0, x1, ya, za, yb, zb, 'concreto', TEJA);
    const n = Math.max(2, Math.round((x1 - x0) / 0.28));
    const w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w, m = a + w * 0.3, b = a + w * 0.6;
      cuad([a, ya, za], [m, ya + 0.07, za], [m, yb + 0.07, zb], [a, yb, zb], 'concreto', TEJA);
      cuad([m, ya + 0.07, za], [b, ya, za], [b, yb, zb], [m, yb + 0.07, zb], 'concreto', TEJA2);
    }
  }
  function hastial(x, y, z0, z1, zm, ym, color) {
    cuad([x, ym, zm], [x, y, z0], [x, y, zm], [x, y, z1], 'liso', color);
  }

  // main gable, ridge parallel to the street
  tejado(1.4, 6.6, 0.5, 6.08, 5.6, 7.1);
  tejado(1.4, 6.6, 10.45, 6.08, 5.6, 7.1);
  hastial(1.5, 6.0, P, 10.4, 5.6, 7.08, BL);
  hastial(6.5, 6.0, P, 10.4, 5.6, 7.08, BL);
  caja(1.4, 6.6, 7.06, 7.18, 5.5, 5.7, 'concreto', TEJA2);
  caja(1.4, 6.6, 5.96, 6.07, 0.55, 1.0, 'liso', 0x6a6259);

  // left roof
  tejado(0, 1.5, 1.8, 5.86, 5.6, 6.45);
  tejado(0, 1.5, 10.4, 5.86, 5.6, 6.45);
  hastial(0.01, 5.8, 2.3, 10.4, 5.6, 6.43, BL2);
  caja(0, 1.5, 5.68, 5.85, 1.8, 2.4, 'liso', BL);
  caja(0.35, 0.95, 5.8, 7.1, 4.2, 4.8, 'concreto', 0x68625c);
  caja(0.28, 1.02, 7.1, 7.2, 4.13, 4.87, 'concreto', 0x55504b);

  // flat roofs with parapets
  techo(0, 3.5, 10.4, 21.8, 5.62, 'concreto', GR);
  caja(0, 0.15, 5.6, 5.95, 10.4, 21.8, 'liso', BL2);
  caja(3.35, 3.5, 5.6, 5.95, 10.4, 21.8, 'liso', BL2);
  caja(0.15, 3.35, 5.6, 5.95, 21.65, 21.8, 'liso', BL2);
  techo(6.5, 10, 3.5, 10.4, 5.22, 'concreto', GR);
  techo(6.85, 10, 10.4, 13.9, 5.22, 'concreto', GR);
  caja(6.5, 10, 5.2, 5.5, 3.5, 3.65, 'liso', BL);
  caja(9.85, 10, 5.2, 5.5, 3.65, 13.9, 'liso', BL);
  caja(6.85, 9.85, 5.2, 5.5, 13.75, 13.9, 'liso', BL2);

  // ---------- diamond security grille ----------
  function rombos(a0, a1, y0, y1, z, paso, color) {
    const nx = Math.max(1, Math.round((a1 - a0) / paso));
    const ny = Math.max(1, Math.round((y1 - y0) / paso));
    const t = 0.022;
    rejilla(a0, a1, y0, y1, nx, ny, (u0, u1, v0, v1) => {
      cuad([u0, v0 - t, z], [u1, v1 - t, z], [u1, v1 + t, z], [u0, v0 + t, z], 'metal', color);
      cuad([u0, v1 - t, z], [u1, v0 - t, z], [u1, v0 + t, z], [u0, v1 + t, z], 'metal', color);
    });
  }

  // ---------- main facade, ground floor ----------
  ventana('frente', 0.12, 1.65, 0.75, 2.7, P, {vidrio: VID, marco: AZ, nx: 2, ny: 1, grosor: 0.08});
  rombos(0.2, 1.57, 0.85, 2.6, P - 0.07, 0.34, REJA);
  ventana('frente', 2.2, 5.95, 0.75, 2.7, P, {vidrio: VID, marco: AZ, nx: 4, ny: 1, grosor: 0.08});
  rombos(2.28, 5.87, 0.85, 2.6, P - 0.07, 0.34, REJA);
  caja(0.05, 1.75, 0.65, 0.75, P - 0.1, P, 'liso', BL2);
  caja(2.1, 6.05, 0.65, 0.75, P - 0.1, P, 'liso', BL2);
  pano('frente', 0, 6.5, 0, 0.3, P - 0.01, 'concreto', ZOC);
  aviso('frente', 3.3, 5.6, 2.83, 3.17, P - 0.03, 'PARQUEADERO', {fondo: 0x24417c, tinta: 0xf2f2f2});

  // ---------- main facade, upper floor ----------
  caja(1.5, 6.5, 3.22, 3.42, 0.62, P, 'liso', BL);
  caja(1.5, 1.72, 3.42, 5.97, 0.62, P, 'liso', BL);
  caja(6.15, 6.5, 3.42, 5.97, 0.62, P, 'liso', BL);
  ventana('frente', 1.95, 6.0, 3.75, 5.8, P, {vidrio: 0x2a2e33, marco: MAR, nx: 4, ny: 1, grosor: 0.09});
  caja(1.95, 6.0, 4.48, 4.55, P - 0.08, P, 'metal', MAR);
  // SELLOS sign over the lower right of the window
  caja(3.85, 5.95, 3.5, 4.5, P - 0.2, P, 'metal', 0x18181a);
  aviso('frente', 3.9, 5.9, 3.98, 4.46, P - 0.22, 'SELLOS', {fondo: 0x161616, tinta: 0xf4dc22});
  aviso('frente', 3.9, 5.9, 3.54, 3.96, P - 0.22, '571 56 20', {fondo: 0x161616, tinta: 0xe8e4da});

  // left terrace: white solid parapet and recessed window
  caja(0, 1.5, 3.2, 4.25, P - 0.1, P + 0.1, 'liso', BL);
  caja(0, 0.12, 3.2, 4.25, P + 0.1, 2.3, 'liso', BL);
  techo(0.12, 1.5, P + 0.1, 2.3, 3.22, 'concreto', GR);
  ventana('frente', 0.2, 1.35, 3.95, 5.45, 2.3, {vidrio: VID, marco: MAR, nx: 2, ny: 1});

  // ---------- entrance with tiled canopy ----------
  pano('frente', 6.62, 7.68, 0.02, 2.4, P - 0.02, 'vidrio', 0x20262e);
  caja(6.55, 6.63, 0, 2.48, P - 0.09, P, 'metal', BL);
  caja(7.67, 7.75, 0, 2.48, P - 0.09, P, 'metal', BL);
  caja(6.63, 7.67, 2.4, 2.48, P - 0.09, P, 'metal', BL);
  caja(7.12, 7.18, 0, 2.4, P - 0.08, P, 'metal', BL);
  caja(6.63, 7.67, 1.0, 1.07, P - 0.08, P, 'metal', BL);
  rombos(6.65, 7.65, 0.05, 2.38, P - 0.07, 0.26, 0xd8dadb);
  caja(6.5, 7.8, 2.65, 2.8, 0.45, P, 'liso', 0x6a6259);
  tejado(6.5, 7.9, 0.4, 2.82, 3.5, 3.75);
  cuad([7.8, 3.72, 3.5], [7.8, 2.8, 0.5], [7.8, 2.8, 2], [7.8, 2.8, 3.5], 'liso', BL);

  // ---------- right yard: white barred gate and recessed wall ----------
  caja(7.8, 7.92, 0, 2.8, 0.4, P + 0.1, 'liso', BL);
  for (const y of [0.12, 1.4, 2.55]) caja(7.9, 9.87, y, y + 0.07, 0.47, 0.53, 'metal', 0xeeeeea);
  for (let i = 0; i <= 13; i++) {
    const x = 7.94 + i * 0.143;
    caja(x, x + 0.045, 0, 2.75, 0.48, 0.52, 'metal', 0xeeeeea);
  }
  ventana('frente', 8.2, 9.5, 0.9, 2.3, 3.5, {vidrio: VID, marco: AZ, nx: 2, ny: 1});
  rombos(8.28, 9.42, 0.98, 2.22, 3.43, 0.3, REJA);

  // ---------- back ----------
  ventana('fondo', 0.6, 1.6, 1.0, 2.3, 21.8, {vidrio: VID, marco: MAR, nx: 2});
  ventana('fondo', 0.6, 2.9, 3.7, 5.0, 21.8, {vidrio: VID, marco: MAR, nx: 3});
  pano('fondo', 2.1, 2.95, 0.02, 2.15, 21.83, 'metal', 0x5b5f63);
  ventana('fondo', 4.0, 6.0, 0.9, 2.4, 10.4, {vidrio: VID, marco: MAR, nx: 3});
  ventana('fondo', 4.0, 6.0, 3.8, 5.2, 10.4, {vidrio: VID, marco: MAR, nx: 3});
  ventana('fondo', 7.4, 9.4, 0.9, 2.3, 13.9, {vidrio: VID, marco: MAR, nx: 3});
  ventana('fondo', 7.4, 9.4, 3.4, 4.6, 13.9, {vidrio: VID, marco: MAR, nx: 3});

  // rear wing windows onto the inner patio
  for (let k = 0; k < 3; k++) {
    const z = 11.6 + k * 3.4;
    ventana('der', z, z + 1.7, 0.9, 2.3, 3.5, {vidrio: VID, marco: MAR, nx: 2});
    ventana('der', z, z + 1.7, 3.7, 5.0, 3.5, {vidrio: VID, marco: MAR, nx: 2});
  }
}
