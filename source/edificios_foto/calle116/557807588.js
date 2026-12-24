export const medidas = { ancho: 13.0, fondo: 21.6, alto: 11.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x25272b, NEGRO2 = 0x303338, LADR = 0xa9804f, LADR2 = 0x98704a;
  const GRIS = 0x8d8b86, VID = 0x55636d, VOSC = 0x28323a, ROJO = 0xc2202c, BLANCO = 0xe9e7e2;
  const XI = 0.12, XD = 12.8, ZF = 0.6, ZM = 16.6, ZB = 21.35, XB = 3.1;

  // ---------- main volumes ----------
  caja(XI, XD, 0, 9.3, ZF, ZM, 'ladrillo', LADR);
  caja(XB, XD, 0, 9.3, ZM, ZB, 'ladrillo', LADR2);
  techo(XI, XD, ZF, ZM, 9.32, 'concreto', 0x77756f);
  techo(XB, XD, ZM, ZB, 9.32, 'concreto', 0x77756f);

  // dark parapet around the roof
  caja(0.06, 0.32, 8.6, 10, ZF, ZM + 0.05, 'liso', NEGRO);
  caja(XD - 0.2, XD + 0.05, 8.6, 10, ZF, ZB + 0.05, 'liso', NEGRO);
  caja(0.06, XB + 0.2, 8.6, 10, ZM - 0.2, ZM + 0.05, 'liso', NEGRO);
  caja(XB - 0.05, XB + 0.2, 8.6, 10, ZM, ZB + 0.05, 'liso', NEGRO);
  caja(XB - 0.05, XD + 0.05, 8.6, 10, ZB - 0.2, ZB + 0.05, 'liso', NEGRO);

  // ---------- front fascia with the sign ----------
  caja(0.05, 12.95, 8.6, 10, -0.25, 0.85, 'liso', NEGRO);
  cuad([0.05, 8.6, -0.25], [12.95, 8.6, -0.25], [12.95, 8.6, ZF], [0.05, 8.6, ZF], 'liso', 0x1b1c1f);
  caja(0.03, 12.97, 9.92, 10.04, -0.29, 0.88, 'metal', 0x3c3f44);
  aviso('frente', 3.8, 8.3, 8.78, 9.82, -0.28, 'Pizza Hut', {fondo: NEGRO, tinta: 0xf4f4f2});

  // ---------- black tower with round logo ----------
  caja(1.2, 3.3, 0, 11.6, -0.5, 2.4, 'liso', NEGRO);
  caja(1.17, 3.33, 11.58, 11.7, -0.53, 2.43, 'metal', 0x3c3f44);
  for (const y of [2.9, 5.8, 8.7]) pano('frente', 1.2, 3.3, y, y + 0.04, -0.51, 'liso', 0x111214);
  const disco = (cx, cy, r, z, color) => {
    const n = 20, p = (i) => [cx + r * Math.cos(i * 2 * Math.PI / n), cy + r * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', color);
  };
  const logo = (cx, cy, r, z) => {
    disco(cx, cy, r, z, ROJO);
    const q = z - 0.015, s = r / 0.7;
    // white hat: brim, roof and knob
    cuad([cx - 0.5 * s, cy - 0.16 * s, q], [cx + 0.5 * s, cy - 0.1 * s, q], [cx + 0.42 * s, cy + 0.0 * s, q], [cx - 0.38 * s, cy - 0.04 * s, q], 'liso', 0xf5f3ef);
    cuad([cx - 0.32 * s, cy - 0.03 * s, q], [cx + 0.34 * s, cy + 0.0 * s, q], [cx + 0.12 * s, cy + 0.24 * s, q], [cx - 0.08 * s, cy + 0.24 * s, q], 'liso', 0xf5f3ef);
    cuad([cx - 0.05 * s, cy + 0.24 * s, q], [cx + 0.09 * s, cy + 0.24 * s, q], [cx + 0.07 * s, cy + 0.33 * s, q], [cx - 0.03 * s, cy + 0.33 * s, q], 'liso', 0xf5f3ef);
  };
  logo(2.25, 10.35, 0.7, -0.53);

  // ---------- left brick strip with banner ----------
  caja(XI, 1.2, 0, 8.6, 0.1, 0.7, 'ladrillo', LADR);
  pano('frente', XI, 1.2, 0, 3.3, 0.08, 'liso', NEGRO2);
  pano('frente', 0.16, 1.16, 5.0, 7.1, 0.06, 'liso', BLANCO);
  aviso('frente', 0.2, 1.12, 6.2, 7.0, 0.04, 'CHORI', {fondo: 0xeeeae4, tinta: 0x33302e});
  aviso('frente', 0.2, 1.12, 5.1, 6.15, 0.04, 'PIZZA', {fondo: ROJO, tinta: 0xffffff});

  // ---------- recessed central glazed bay ----------
  pano('frente', 3.3, 7.7, 0, 8.6, ZF - 0.02, 'liso', NEGRO);
  ventana('frente', 3.5, 7.6, 4.7, 7.7, ZF - 0.03, {vidrio: VID, marco: 0x17181a, nx: 4, ny: 2, saliente: 0.1});
  ventana('frente', 3.5, 7.6, 0.7, 3.5, ZF - 0.03, {vidrio: VOSC, marco: 0x17181a, nx: 4, ny: 1, saliente: 0.1});
  caja(3.3, 7.7, 3.8, 4.4, 0.1, ZF, 'liso', NEGRO2);
  cuad([3.3, 3.8, 0.1], [7.7, 3.8, 0.1], [7.7, 3.8, ZF], [3.3, 3.8, ZF], 'liso', 0x1b1c1f);
  caja(3.3, 7.7, 0, 0.65, 0.05, ZF, 'concreto', 0x6d6a65);
  // black frame column
  caja(7.65, 8.1, 0, 8.6, -0.15, 0.7, 'liso', NEGRO);

  // ---------- right side: upper brick panel over dark ground floor ----------
  caja(8.1, 12.88, 4.1, 8.6, 0.05, 0.7, 'ladrillo', LADR);
  cuad([8.1, 4.1, 0.05], [12.88, 4.1, 0.05], [12.88, 4.1, ZF], [8.1, 4.1, ZF], 'liso', 0x1b1c1f);
  pano('frente', 8.2, 10.8, 4.9, 7.1, 0.02, 'liso', 0xe4d9d2);
  aviso('frente', 8.27, 10.73, 5.95, 7.03, 0.0, 'PIZZA', {fondo: 0xb5303a, tinta: 0xffffff});
  aviso('frente', 8.27, 10.73, 4.97, 5.93, 0.0, '$17.900', {fondo: 0xa3232d, tinta: 0xffffff});

  pano('frente', 8.1, XD, 0, 4.1, ZF - 0.02, 'liso', NEGRO2);
  ventana('frente', 8.25, 9.6, 0.7, 3.2, ZF - 0.03, {vidrio: VOSC, marco: 0x17181a, nx: 2});
  aviso('frente', 9.72, 10.5, 0.8, 3.0, ZF - 0.05, 'Pizza', {fondo: ROJO, tinta: 0xffffff});
  // glazed double entrance door, steps and canopy
  ventana('frente', 10.65, 12.25, 0.45, 3.0, ZF - 0.03, {vidrio: VOSC, marco: 0x4a4d52, nx: 2, ny: 1});
  pano('frente', 11.34, 11.38, 1.3, 2.1, ZF - 0.12, 'metal', 0xb9bcc0);
  pano('frente', 11.52, 11.56, 1.3, 2.1, ZF - 0.12, 'metal', 0xb9bcc0);
  caja(8.1, 12.6, 0, 0.15, -0.9, ZF, 'concreto', 0x55544f);
  caja(8.1, 12.6, 0.15, 0.3, -0.5, ZF, 'concreto', 0x5b5a55);
  caja(8.1, 12.6, 0.3, 0.44, -0.1, ZF, 'concreto', 0x62615b);
  caja(8.1, 12.9, 3.35, 3.85, -0.75, ZF, 'liso', NEGRO);
  cuad([8.1, 3.35, -0.75], [12.9, 3.35, -0.75], [12.9, 3.35, ZF], [8.1, 3.35, ZF], 'liso', 0x3a3b3d);
  caja(12.45, 12.9, 0, 4.1, -0.75, ZF, 'liso', NEGRO2);

  // ---------- left side: dark wall, white windows, brick piers ----------
  pano('izq', 2.4, ZM, 0, 4.2, XI - 0.02, 'liso', NEGRO2);
  pano('izq', 2.4, ZM, 7.6, 8.6, XI - 0.02, 'liso', NEGRO);
  for (let i = 0; i < 4; i++) {
    const a = 2.9 + i * 3.45;
    pano('izq', a - 0.15, a + 2.55, 4.2, 7.6, XI - 0.02, 'liso', NEGRO);
    ventana('izq', a, a + 2.4, 4.9, 7.4, XI - 0.03, {vidrio: 0x8d989d, marco: BLANCO, nx: 3, ny: 2, saliente: 0.04});
  }
  ventana('izq', 6.4, 8.8, 1.1, 3.1, XI - 0.03, {vidrio: VOSC, marco: 0x17181a, nx: 3, saliente: 0.04});

  // ---------- rear notch and back ----------
  ventana('fondo', 0.8, 2.4, 5.0, 7.2, ZM, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('izq', 18.0, 20.0, 5.0, 7.2, XB, {vidrio: VID, marco: BLANCO, nx: 2});
  rejilla(3.6, 12.4, 4.7, 7.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: BLANCO, nx: 3, ny: 2});
  }, {margenX: 0.4, margenY: 0.25});
  pano('fondo', 4.2, 5.4, 0, 2.3, ZB + 0.02, 'metal', 0x4b4e52);
  ventana('fondo', 6.6, 8.6, 1.6, 2.9, ZB, {vidrio: VOSC, marco: 0x3a3d40, nx: 2});
  ventana('fondo', 9.7, 11.7, 1.6, 2.9, ZB, {vidrio: VOSC, marco: 0x3a3d40, nx: 2});

  // right side: blank party wall with dark base
  pano('der', ZF, ZB, 0, 3.8, XD + 0.02, 'liso', NEGRO2);

  // ---------- low rooftop equipment ----------
  caja(8.6, 10.4, 9.3, 10.3, 12.5, 14.0, 'metal', 0x9a9d9f);
  caja(5.2, 6.2, 9.3, 10.1, 13.0, 14.0, 'metal', 0x85888a);
  caja(5.5, 5.9, 10.1, 10.6, 13.3, 13.7, 'metal', 0x6f7274);
  caja(5.0, 7.0, 9.3, 9.6, 6.5, 9.0, 'concreto', GRIS);
  techo(5.1, 6.9, 6.6, 8.9, 9.63, 'vidrio', 0x7d8c94);
}
