export const medidas = { ancho: 13.3, fondo: 23.2, alto: 8.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdddf, NEGRO = 0x1d1d20, PANEL = 0x3b3b41, REJA = 0x17171a;
  const VID = 0x6f7b82, VIDB = 0x39424a, ROJO = 0xc4262c, GRISC = 0x77787c;
  const ZF = 17.3; // end of the glazed showroom, start of the rear white body

  // ---------- main volumes ----------
  caja(0, 12.75, 0, 5.8, 0.45, ZF, 'liso', BLANCO);
  caja(0, 13.15, 0, 5.8, ZF, 23.2, 'liso', BLANCO);
  caja(0, 3.3, 0, 5.8, 0.04, 0.45, 'liso', BLANCO);        // white wall, left
  caja(12.7, 13.2, 0, 5.8, 0.04, 0.55, 'liso', BLANCO);    // white corner column
  caja(12.75, 13.2, 0, 5.8, ZF - 0.4, ZF, 'liso', BLANCO); // rear column of the side

  // black fascia as a parapet around a lower roof
  caja(0.2, 13.0, 5.8, 7.6, 0.2, ZF + 0.1, 'concreto', GRISC);
  caja(0, 13.22, 5.8, 8.2, 0, 0.3, 'liso', NEGRO);
  caja(12.92, 13.22, 5.8, 8.2, 0.3, ZF, 'liso', NEGRO);
  caja(0, 0.25, 5.8, 8.2, 0.3, ZF, 'liso', NEGRO);
  // raised stretch on the left
  caja(0, 3.45, 8.2, 8.6, 0, 0.3, 'liso', NEGRO);
  caja(0, 0.25, 8.2, 8.6, 0.3, 5, 'liso', NEGRO);
  caja(3.2, 3.45, 7.6, 8.55, 0.3, 5, 'liso', 0xc9cacc);

  // taller dark rear box
  caja(0, 13.22, 5.8, 8.6, ZF, 23.2, 'liso', NEGRO);
  caja(0, 13.22, 8.6, 8.9, ZF, ZF + 0.25, 'liso', NEGRO);
  caja(0, 13.22, 8.6, 8.9, 22.95, 23.2, 'liso', NEGRO);
  caja(0, 0.25, 8.6, 8.9, ZF + 0.25, 22.95, 'liso', NEGRO);
  caja(12.97, 13.22, 8.6, 8.9, ZF + 0.25, 22.95, 'liso', NEGRO);
  techo(0.25, 12.97, ZF + 0.25, 22.95, 8.62, 'concreto', GRISC);

  // ---------- fascia panels and signs ----------
  cuad([0.55, 6.3, -0.02], [13.1, 6.3, -0.02], [13.1, 7.8, -0.02], [1.1, 7.8, -0.02], 'liso', PANEL);
  aviso('frente', 1.8, 5.3, 6.5, 7.65, -0.04, 'Spring', {fondo: PANEL, tinta: 0xd8342f});
  aviso('frente', 7.4, 11.3, 6.5, 7.65, -0.04, 'rosen', {fondo: PANEL, tinta: 0xf0f0f0});
  pano('der', 0.3, ZF - 0.3, 6.3, 7.8, 13.235, 'liso', PANEL);
  aviso('der', 1.5, 6.0, 6.4, 7.7, 13.25, 'Spring', {fondo: PANEL, tinta: 0xd8342f});
  aviso('der', 10.6, 14.6, 6.45, 7.65, 13.25, 'AMPLIE', {fondo: PANEL, tinta: 0xf0f0f0});
  aviso('der', 18.2, 22.4, 6.5, 8.0, 13.25, 'Spring', {fondo: NEGRO, tinta: 0xd8342f});
  // soffit line under the fascia
  caja(3.3, 12.7, 5.72, 5.8, 0.02, 0.45, 'liso', NEGRO);
  caja(12.75, 13.2, 5.72, 5.8, 0.55, ZF - 0.4, 'liso', NEGRO);

  // ---------- upper window in the white wall ----------
  ventana('frente', 0.3, 2.85, 3.15, 5.1, 0.03, {vidrio: VID, marco: REJA, grosor: 0.05, saliente: 0.04});
  ventana('frente', 0.3, 2.85, 5.1, 5.75, 0.03, {vidrio: VID, marco: REJA, grosor: 0.05, saliente: 0.04});

  // ---------- main shopfront ----------
  const ejes = [3.3, 6.3, 9.15, 12.0, 12.7];
  pano('frente', 3.3, 12.7, 0, 5.8, 0.44, 'liso', NEGRO);
  for (let i = 0; i < 4; i++) {
    const a = ejes[i], b = ejes[i + 1];
    ventana('frente', a, b, 3.1, 5.0, 0.43, {vidrio: VID, marco: REJA, grosor: 0.05, saliente: 0.05});
    ventana('frente', a, b, 0.12, 3.0, 0.43, {vidrio: VIDB, marco: REJA, grosor: 0.05, saliente: 0.05});
  }
  for (let i = 1; i < 4; i++) caja(ejes[i] - 0.06, ejes[i] + 0.06, 0, 5.75, 0.28, 0.45, 'metal', REJA);
  caja(3.3, 12.7, 2.98, 3.14, 0.28, 0.45, 'metal', REJA);
  // dark louvre above the glass
  for (let k = 0; k < 6; k++) {
    const y = 5.02 + k * 0.12;
    caja(3.3, 12.7, y, y + 0.06, 0.32, 0.45, 'metal', 0x2b2b2f);
  }
  // red banners behind the grille
  aviso('frente', 5.8, 7.7, 1.0, 2.25, 0.36, 'RUEDA GRATIS', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 7.7, 11.4, 1.0, 2.25, 0.355, 'Spring', {fondo: ROJO, tinta: 0xffffff});
  pano('frente', 9.25, 11.5, 0.2, 0.95, 0.36, 'liso', 0xbfc6cc);

  // ---------- grille, front ----------
  const zr = 0.12;
  for (const y of [0.08, 2.2, 3.0]) caja(3.3, 12.7, y, y + 0.07, zr - 0.02, zr + 0.05, 'metal', REJA);
  const nb = 34;
  for (let i = 0; i <= nb; i++) {
    const x = 3.34 + i * (9.32 / nb);
    const g = i % 4 === 0 ? 0.04 : 0.018;
    caja(x - g, x + g, 0, 3.07, zr - 0.01, zr + 0.04, 'metal', REJA);
  }

  // ---------- side shopfront (right) ----------
  const z0 = 0.55, z1 = ZF - 0.4, n = 6, paso = (z1 - z0) / n;
  pano('der', z0, z1, 0, 5.8, 12.76, 'liso', NEGRO);
  for (let i = 0; i < n; i++) {
    const a = z0 + i * paso, b = a + paso;
    ventana('der', a, b, 3.1, 5.0, 12.77, {vidrio: VID, marco: REJA, grosor: 0.05, saliente: 0.05});
    ventana('der', a, b, 0.12, 3.0, 12.77, {vidrio: VIDB, marco: REJA, grosor: 0.05, saliente: 0.05});
    if (i > 0) caja(12.75, 12.92, 0, 5.75, a - 0.06, a + 0.06, 'metal', REJA);
  }
  caja(12.75, 12.92, 2.98, 3.14, z0, z1, 'metal', REJA);
  for (let k = 0; k < 6; k++) {
    const y = 5.02 + k * 0.12;
    caja(12.75, 12.88, y, y + 0.06, z0, z1, 'metal', 0x2b2b2f);
  }
  aviso('der', z0 + 0.3, z0 + paso - 0.2, 0.7, 2.4, 12.84, 'Spring', {fondo: ROJO, tinta: 0xffffff});
  aviso('der', z0 + 2 * paso + 0.3, z0 + 3 * paso - 0.3, 0.7, 2.4, 12.84, 'Spring', {fondo: ROJO, tinta: 0xffffff});
  // grille, side
  const xr = 13.06;
  for (const y of [0.08, 2.2, 3.0]) caja(xr - 0.03, xr + 0.04, y, y + 0.07, z0, z1, 'metal', REJA);
  const ns = 56;
  for (let i = 0; i <= ns; i++) {
    const z = z0 + 0.04 + i * ((z1 - z0 - 0.08) / ns);
    const g = i % 4 === 0 ? 0.04 : 0.018;
    caja(xr - 0.02, xr + 0.03, 0, 3.07, z - g, z + g, 'metal', REJA);
  }

  // ---------- rear white body, side ----------
  ventana('der', 18.6, 22.3, 3.4, 5.0, 13.15, {vidrio: VID, marco: REJA, grosor: 0.06, saliente: 0.05, nx: 3});
  pano('der', 21.0, 22.1, 0, 2.3, 13.17, 'metal', 0x4a4c50);

  // ---------- back ----------
  rejilla(1, 12.3, 3.3, 4.9, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 23.2, {vidrio: VID, marco: REJA, saliente: 0.0, nx: 2});
  }, {margenX: 0.5, margenY: 0});

  // ---------- roof equipment ----------
  caja(5, 6.4, 7.6, 8.15, 9, 10.2, 'metal', 0xa9acae);
  caja(7.2, 8.6, 7.6, 8.15, 9, 10.2, 'metal', 0xa9acae);
}
