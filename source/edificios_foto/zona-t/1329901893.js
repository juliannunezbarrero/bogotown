export const medidas = { ancho: 10, fondo: 14.2, alto: 8.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e5e2, BLANCO2 = 0xd6d5d2, CAFE = 0x54413d, CAFE2 = 0x463531;
  const REJA = 0x4a322b, NEGRO = 0x1d1c1c, VID = 0x5d564a, VOSC = 0x2c2f31;
  const GRIS = 0x8d8a85, ZF = 14.05;

  // ---------- Main two-storey volume ----------
  caja(0, 10, 0, 5.95, 0.9, ZF, 'liso', BLANCO);
  // front strip, leaving the entrance recess open
  caja(0, 3.3, 0, 2.7, 0, 0.9, 'liso', BLANCO);
  caja(5.2, 10, 0, 2.7, 0, 0.9, 'liso', BLANCO);
  caja(0, 10, 2.7, 5.95, 0, 0.9, 'liso', BLANCO);

  // parapets around the front terrace roof
  caja(0, 10, 5.95, 6.3, 0, 0.2, 'liso', BLANCO);
  caja(0, 0.18, 5.95, 6.3, 0.2, 5, 'liso', BLANCO);
  caja(9.82, 10, 5.95, 6.3, 0.2, 5, 'liso', BLANCO);
  techo(0.18, 9.82, 0.2, 5, 5.97, 'concreto', GRIS);
  // projecting coping
  caja(0, 10, 6.18, 6.36, -0.14, 0.24, 'liso', 0xf0efec);

  // ---------- Set-back upper volume ----------
  caja(1.6, 10, 5.95, 8.8, 5, ZF, 'liso', BLANCO2);
  caja(1.55, 10, 5.95, 7.9, 4.92, 5, 'liso', 0x65504a);
  caja(1.55, 10, 8.75, 8.95, 4.9, 5.15, 'liso', BLANCO);
  caja(1.55, 1.75, 8.75, 8.95, 5.15, ZF, 'liso', BLANCO);
  caja(9.8, 10, 8.75, 8.95, 5.15, ZF, 'liso', BLANCO);
  caja(1.75, 9.8, 8.75, 8.95, ZF - 0.2, ZF, 'liso', BLANCO);
  techo(1.75, 9.8, 5.15, ZF - 0.2, 8.82, 'concreto', GRIS);
  techo(0, 1.6, 5, ZF, 5.97, 'concreto', GRIS);
  // barred opening on the right of the upper volume
  ventana('frente', 8.1, 9.6, 7.35, 8.4, 4.92, {vidrio: VOSC, marco: NEGRO, nx: 2});
  for (let i = 0; i <= 10; i++) {
    const x = 8.12 + i * 0.144;
    caja(x, x + 0.03, 7.3, 8.5, 4.82, 4.92, 'metal', NEGRO);
  }

  // ---------- Second-floor windows ----------
  ventana('frente', 0.6, 2.55, 3.6, 5.4, 0, {vidrio: VID, marco: NEGRO, grosor: 0.08, nx: 2});
  ventana('frente', 6.72, 9.45, 3.6, 5.4, 0, {vidrio: VID, marco: NEGRO, grosor: 0.09, nx: 2});
  // white sills
  caja(0.5, 2.55, 3.47, 3.59, -0.09, 0, 'liso', 0xf0efec);
  caja(6.65, 9.55, 3.47, 3.59, -0.09, 0, 'liso', 0xf0efec);

  // ---------- Projecting brown central panel ----------
  caja(2.55, 6.6, 2.7, 5.78, -0.38, 0, 'liso', CAFE);
  caja(2.54, 6.61, 4.57, 4.63, -0.4, 0, 'liso', 0xd9d4cf);
  // light plaque on the panel
  caja(5.35, 6.2, 4.85, 5.38, -0.43, -0.38, 'liso', 0xaaa19e);

  // ---------- Ground floor: brown portal and entrance ----------
  caja(2.55, 3.3, 0, 2.7, -0.38, 0, 'liso', CAFE);
  caja(5.2, 6.6, 0, 2.7, -0.38, 0, 'liso', CAFE);
  caja(2.54, 3.31, 1.4, 1.45, -0.4, 0, 'liso', 0xd9d4cf);
  caja(5.19, 6.61, 1.4, 1.45, -0.4, 0, 'liso', 0xd9d4cf);
  pano('der', 0, 0.9, 0, 2.7, 3.305, 'liso', CAFE2);
  pano('izq', 0, 0.9, 0, 2.7, 5.195, 'liso', CAFE2);
  caja(3.3, 5.2, 0, 0.2, -0.38, 0.9, 'concreto', 0xa39b90);
  ventana('frente', 3.35, 5.15, 0.2, 2.65, 0.9, {vidrio: VOSC, marco: CAFE2, nx: 2});
  caja(4.13, 4.17, 1.0, 1.6, 0.78, 0.86, 'metal', 0xb9b9b7);
  // small gold emblem on the portal
  caja(5.6, 6.2, 2.05, 2.4, -0.42, -0.38, 'metal', 0xb98d35);

  // ground-floor windows
  ventana('frente', 0.6, 2.35, 0.75, 2.5, 0, {vidrio: VOSC, marco: NEGRO, nx: 2});
  ventana('frente', 7.1, 9.45, 0.35, 2.5, 0, {vidrio: VOSC, marco: NEGRO, nx: 3});

  // cameras under the parapet
  caja(1.0, 1.1, 5.6, 5.7, -0.2, 0, 'metal', 0xc9c9c7);
  caja(9.0, 9.1, 5.65, 5.75, -0.2, 0, 'metal', 0x333333);

  // ---------- Front yard and brown steel fence ----------
  caja(0, 10, 0, 0.1, -1.45, 0, 'concreto', 0xb0a595);
  caja(0, 10, 0.1, 0.32, -1.47, -1.3, 'concreto', 0x857a6e);
  caja(9.86, 10, 0.1, 0.32, -1.3, 0, 'concreto', 0x857a6e);
  caja(0, 0.14, 0.1, 0.32, -1.3, 0, 'concreto', 0x857a6e);
  for (const y of [0.42, 2.05]) {
    caja(0, 10, y, y + 0.05, -1.41, -1.36, 'metal', REJA);
    caja(9.91, 9.96, y, y + 0.05, -1.36, 0, 'metal', REJA);
    caja(0.04, 0.09, y, y + 0.05, -1.36, 0, 'metal', REJA);
  }
  for (let i = 1; i < 56; i++) {
    const x = i * 10 / 56;
    caja(x - 0.02, x + 0.02, 0.32, 2.3, -1.41, -1.37, 'metal', REJA);
  }
  for (let i = 1; i < 8; i++) {
    const z = -1.4 + i * 0.175;
    caja(9.915, 9.955, 0.32, 2.3, z - 0.02, z + 0.02, 'metal', REJA);
    caja(0.045, 0.085, 0.32, 2.3, z - 0.02, z + 0.02, 'metal', REJA);
  }
  for (const x of [0, 3.3, 5.1, 9.9]) {
    caja(x, x + 0.1, 0.1, 2.4, -1.44, -1.34, 'metal', REJA);
  }

  // ---------- Back facade (inferred) ----------
  rejilla(0.5, 9.5, 3.4, 5.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: VID, marco: NEGRO, nx: 2});
  }, {margenX: 0.4, margenY: 0.15});
  rejilla(2.2, 9.5, 6.6, 8.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: VID, marco: NEGRO, nx: 2});
  }, {margenX: 0.4, margenY: 0.15});
  ventana('fondo', 0.9, 3.1, 1.0, 2.4, ZF, {vidrio: VOSC, marco: NEGRO, nx: 2});
  ventana('fondo', 4.2, 5.4, 0.05, 2.4, ZF, {vidrio: VOSC, marco: NEGRO});
  ventana('fondo', 6.6, 9.1, 1.0, 2.4, ZF, {vidrio: VOSC, marco: NEGRO, nx: 2});
}
