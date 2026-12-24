export const medidas = { ancho: 7.3, fondo: 32.4, alto: 7.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dce0, CREMA = 0xb9ad98, LADR = 0x9c5f48, GRIS = 0x8f8b84;
  const JUNTA = 0xa3a8ae, VID = 0x46535c, MARCO = 0xd5d5d0, ZINC = 0x8b9092;
  const F = 0.12, R = 7.0; // front plane and right party wall

  // ---------- MASSING ----------
  caja(0, R, 0, 3.6, F, 8.3, 'liso', BLANCO);             // front ground floor
  caja(0, R, 3.6, 3.92, -0.25, 8.3, 'concreto', CREMA);   // slab with small overhang
  caja(0, R, 3.92, 6.4, 4.6, 8.3, 'ladrillo', LADR);      // upper floor set back behind terrace
  caja(0, 3.3, 0, 6.1, 8.3, 23.4, 'ladrillo', LADR);      // narrow wing beside the patio
  caja(0, 7.2, 0, 6.1, 23.4, 32.3, 'ladrillo', LADR);     // rear volume

  // ---------- GROUND FLOOR FACADE ----------
  caja(0, R, 0, 0.22, F - 0.04, F, 'concreto', GRIS);
  // wide white panelled garage door
  caja(0.3, 4.55, 0.04, 3.2, F - 0.06, F, 'metal', 0xe4e7ea);
  for (let i = 1; i < 5; i++) {
    const y = 0.04 + i * 0.632;
    caja(0.3, 4.55, y - 0.015, y + 0.015, F - 0.075, F - 0.06, 'liso', JUNTA);
  }
  for (const x of [1.7, 3.13])
    caja(x - 0.015, x + 0.015, 0.04, 3.2, F - 0.075, F - 0.06, 'liso', JUNTA);
  caja(0.2, 0.3, 0, 3.3, F - 0.1, F, 'liso', 0xc6c8c8);
  caja(4.55, 4.65, 0, 3.3, F - 0.1, F, 'liso', 0xc6c8c8);
  caja(0.3, 4.55, 3.2, 3.3, F - 0.1, F, 'liso', 0xc6c8c8);
  caja(3.98, 4.08, 1.2, 1.4, F - 0.11, F - 0.06, 'metal', 0x555555);
  // pedestrian door with transom
  caja(4.85, 5.7, 0.04, 2.2, F - 0.05, F, 'metal', 0xcfd2d4);
  caja(4.95, 5.6, 0.2, 1.0, F - 0.07, F - 0.05, 'metal', 0xbfc3c6);
  caja(4.95, 5.6, 1.15, 2.05, F - 0.07, F - 0.05, 'metal', 0xbfc3c6);
  ventana('frente', 4.85, 5.7, 2.25, 2.85, F, {vidrio: VID, marco: MARCO, nx: 2});
  // window with security bars
  ventana('frente', 5.92, 6.85, 1.05, 2.85, F, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
  for (let i = 1; i < 6; i++) {
    const x = 5.92 + i * 0.155;
    caja(x - 0.012, x + 0.012, 1.05, 2.85, F - 0.09, F - 0.05, 'metal', 0xe0e0dc);
  }
  caja(5.85, 6.92, 0.95, 1.05, F - 0.12, F, 'concreto', CREMA);

  // ---------- TERRACE ----------
  caja(0, R, 3.92, 4.1, -0.2, -0.06, 'liso', 0xc9bfae);
  baranda('frente', 0.05, R - 0.05, 4.1, -0.13, {alto: 0.85, color: 0xc4b2a2, cada: 0.16});
  caja(0, 0.14, 3.92, 5.0, -0.06, 4.6, 'ladrillo', LADR);
  caja(R - 0.14, R, 3.92, 5.0, -0.06, 4.6, 'ladrillo', LADR);
  caja(0, 0.14, 5.0, 5.07, -0.06, 4.6, 'concreto', GRIS);
  caja(R - 0.14, R, 5.0, 5.07, -0.06, 4.6, 'concreto', GRIS);
  techo(0.14, R - 0.14, -0.06, 4.6, 3.935, 'concreto', 0x99958d);

  // ---------- SET BACK UPPER FLOOR ----------
  pano('frente', 0, R, 3.94, 6.2, 4.58, 'liso', 0xcfcabd);
  ventana('frente', 0.6, 2.5, 4.85, 6.0, 4.58, {vidrio: VID, marco: MARCO, nx: 3});
  caja(2.95, 3.85, 3.94, 6.0, 4.53, 4.6, 'metal', 0xb8bcbe);
  ventana('frente', 3.07, 3.73, 4.95, 5.85, 4.53, {vidrio: VID, marco: MARCO});
  ventana('frente', 4.4, 6.4, 4.85, 6.0, 4.58, {vidrio: VID, marco: MARCO, nx: 3});
  // light canopy with blue sheeting seen above the railing
  inclinado(0.6, 4.2, 6.02, 3.4, 6.24, 4.6, 'metal', 0x3f6fa8);
  caja(0.6, 4.2, 5.96, 6.02, 3.4, 3.46, 'metal', 0x8a8f94);
  for (const x of [0.6, 4.14]) {
    caja(x, x + 0.06, 3.92, 6.02, 3.4, 3.46, 'metal', 0x8a8f94);
    caja(x, x + 0.06, 5.96, 6.02, 3.46, 4.6, 'metal', 0x8a8f94);
  }

  // ---------- RIGHT SIDE: exposed frame on brick ----------
  pano('der', F, 8.3, 0, 3.6, R + 0.01, 'ladrillo', LADR);
  for (const z of [F, 4.6, 8.05])
    caja(R, R + 0.03, 0, z < 1 ? 3.92 : 6.4, z, z + 0.25, 'concreto', GRIS);
  caja(R, R + 0.03, 3.6, 3.85, F + 0.25, 8.05, 'concreto', GRIS);
  for (const z of [23.4, 26.3, 29.2, 32.05])
    caja(7.2, 7.23, 0, 6.1, z, z + 0.25, 'concreto', GRIS);
  caja(7.2, 7.225, 2.95, 3.2, 23.4, 32.3, 'concreto', GRIS);

  // ---------- PATIO ----------
  techo(3.3, R, 8.3, 23.4, 0.03, 'concreto', 0x86837c);
  caja(R - 0.15, R, 0, 2.6, 8.3, 23.4, 'ladrillo', LADR);
  caja(R - 0.15, R, 2.6, 2.68, 8.3, 23.4, 'concreto', GRIS);
  caja(3.3, 3.33, 2.95, 3.2, 8.3, 23.4, 'concreto', GRIS);
  rejilla(8.8, 22.9, 0, 6.1, 4, 2, (a0, a1, y0, y1, i, j) => {
    const c = (a0 + a1) / 2;
    if (j === 0 && i % 2 === 1) {
      caja(3.3, 3.36, 0.03, 2.15, c - 0.45, c + 0.45, 'metal', 0x77736c);
    } else {
      const b = j === 0 ? 1.0 : 4.1;
      ventana('der', c - 0.75, c + 0.75, b, b + 1.2, 3.3, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }, {margenX: 0.3, margenY: 0.3});
  // front volume, rear face
  ventana('fondo', 4.2, 6.1, 1.0, 2.3, 8.3, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 4.2, 6.1, 4.8, 5.9, 8.3, {vidrio: VID, marco: MARCO, nx: 2});
  // rear volume, face to the patio
  caja(3.7, 4.6, 0.03, 2.15, 23.34, 23.4, 'metal', 0x77736c);
  ventana('frente', 5.0, 6.5, 1.0, 2.2, 23.4, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 4.3, 6.2, 4.1, 5.3, 23.4, {vidrio: VID, marco: MARCO, nx: 2});

  // ---------- BACK ----------
  caja(0, 7.2, 2.95, 3.2, 32.3, 32.33, 'concreto', GRIS);
  for (const x of [0.9, 4.5]) {
    ventana('fondo', x, x + 1.6, 1.0, 2.2, 32.3, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('fondo', x, x + 1.6, 4.1, 5.3, 32.3, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // ---------- ROOFS ----------
  function pretil(x0, x1, z0, z1, y, h) {
    const t = 0.14;
    caja(x0, x1, y, y + h, z0, z0 + t, 'concreto', GRIS);
    caja(x0, x1, y, y + h, z1 - t, z1, 'concreto', GRIS);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, 'concreto', GRIS);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, 'concreto', GRIS);
    techo(x0 + t, x1 - t, z0 + t, z1 - t, y + 0.02, 'metal', ZINC);
  }
  pretil(0, R, 4.6, 8.3, 6.4, 0.25);
  pretil(0, 3.3, 8.3, 23.4, 6.1, 0.25);
  pretil(0, 7.2, 23.4, 32.3, 6.1, 0.25);
  // corrugation ribs on the rear roofs
  for (let z = 9.2; z < 23; z += 1.2)
    caja(0.14, 3.16, 6.1, 6.15, z, z + 0.05, 'metal', 0x777c7e);
  for (let z = 24.3; z < 32; z += 1.2)
    caja(0.14, 7.06, 6.1, 6.15, z, z + 0.05, 'metal', 0x777c7e);
  // water tank on a small plinth
  caja(0.7, 1.9, 6.4, 6.6, 6.5, 7.7, 'concreto', GRIS);
  caja(0.8, 1.8, 6.6, 7.4, 6.6, 7.6, 'liso', 0x2e3338);
  caja(1.1, 1.5, 7.4, 7.45, 6.9, 7.3, 'liso', 0x24282c);
}
