export const medidas = { ancho: 13.3, fondo: 22.9, alto: 13.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x587391, AZUL2 = 0x647c96, BLANCO = 0xe4e6e6, VINO = 0x54282a;
  const OSCURO = 0x2e2325, GRIS = 0x77797a, LADR = 0x9a5a42, VID = 0x8b9dab, CORT = 0xa9b4bb;
  const B = 2.6, R = 10.2, T = 10.5;   // underside of upper floors, roof slab, parapet
  const F = 0.7, C = 1.0, G = 1.9;     // facade plane, recessed plane, garage plane

  // ---- main volumes ----
  caja(0, 13, 0, B, G, 8.3, 'liso', AZUL);
  caja(0, 13, B, R, C, 8.3, 'liso', AZUL);
  caja(0, 5, 0, R, 8.3, 9.1, 'liso', AZUL2);
  caja(8.2, 13, 0, R, 8.3, 15.3, 'liso', AZUL2);
  caja(0, 13.2, 0, R, 15.3, 22.8, 'liso', AZUL2);

  // ---- front skin, with the recessed windows left open ----
  const pisos = [3.0, 5.55, 8.0];
  const X0 = 9.6, X1 = 11.65;
  caja(0, X0, B, T, F, C, 'liso', AZUL);
  caja(X1, 13, B, T, F, C, 'liso', AZUL);
  let base = B;
  for (const y of pisos) {
    const v0 = y + 0.75, v1 = y + 2.0;
    caja(X0, X1, base, v0, F, C, 'liso', AZUL);
    cuad([X0, v1, F], [X1, v1, F], [X1, v1, C], [X0, v1, C], 'liso', 0x465d77);
    ventana('frente', X0 + 0.03, X1 - 0.03, v0, v1, C, {vidrio: CORT, marco: BLANCO, nx: 2, saliente: 0.06});
    caja(X0, X1, v0, v0 + 0.06, F - 0.03, C, 'liso', BLANCO);
    base = v1;
  }
  caja(X0, X1, base, T, F, C, 'liso', AZUL);

  // soffit of the overhang
  cuad([0, B, F], [13, B, F], [13, B, G], [0, B, G], 'liso', OSCURO);

  // ---- projecting white grid bays and horizontal windows ----
  for (const y of pisos) {
    const h = 2.05;
    for (const [a, b, n] of [[6.85, 9.4, 3], [11.85, 12.85, 2]]) {
      const p = a < 10 ? 0.45 : 0.4;
      caja(a, b, y, y + h, p, F, 'liso', BLANCO);
      cuad([a, y, p], [b, y, p], [b, y, F], [a, y, F], 'liso', 0xb9bdc0);
      ventana('frente', a, b, y, y + h, p, {vidrio: VID, marco: BLANCO, grosor: 0.1, saliente: 0.05, nx: n, ny: 3});
    }
    ventana('frente', 0.9, 5.1, y + 0.85, y + 1.98, F, {vidrio: VID, marco: BLANCO, grosor: 0.07, saliente: 0.04, nx: 4});
  }

  // ---- ground floor: blue pier and garage gate with white slats ----
  caja(0, 1.7, 0, B, 1.0, G, 'liso', AZUL2);
  caja(12.75, 13, 0, B, 1.0, G, 'liso', VINO);
  const g0 = 1.7, g1 = 12.75, z = G - 0.06;
  caja(g0, g1, 0, B, z, G, 'liso', OSCURO);
  caja(g0, g1, 2.2, 2.38, z - 0.08, z, 'metal', VINO);
  caja(g0, g1, 0.05, 0.25, z - 0.08, z, 'metal', VINO);
  const n = 6, w = (g1 - g0) / n;
  for (let i = 0; i <= n; i++) {
    const x = Math.min(g1 - 0.14, Math.max(g0, g0 + i * w - 0.07));
    caja(x, x + 0.14, 0, 2.38, z - 0.1, z, 'metal', VINO);
  }
  for (let i = 0; i < n; i++) {
    const a = g0 + i * w + 0.14, s = (w - 0.28) / 8;
    for (let j = 0; j < 8; j++) {
      pano('frente', a + j * s + 0.03, a + (j + 1) * s - 0.04, 0.25, 2.2, z - 0.03, 'liso', 0xd9d6d6);
    }
    caja(g0 + i * w + 0.1, g0 + (i + 1) * w - 0.1, 1.2, 1.27, z - 0.06, z, 'metal', VINO);
  }

  // ---- parapets and roof ----
  caja(0, 13, T, T + 0.08, F, C, 'concreto', GRIS);
  caja(0, 0.2, R, T, C, 9.1, 'liso', AZUL);
  caja(12.8, 13, R, T, C, 15.3, 'liso', AZUL);
  caja(0.2, 5, R, T, 8.9, 9.1, 'liso', AZUL2);
  caja(5, 8.2, R, T, 8.1, 8.3, 'liso', AZUL2);
  caja(8.2, 8.4, R, T, 8.3, 15.3, 'liso', AZUL2);
  caja(0, 8.2, R, T, 15.3, 15.5, 'liso', AZUL2);
  caja(0, 0.2, R, T, 15.5, 22.8, 'liso', AZUL2);
  caja(13, 13.2, R, T, 15.3, 22.8, 'liso', AZUL2);
  caja(0.2, 13, R, T, 22.6, 22.8, 'liso', AZUL2);
  techo(0.2, 12.8, C, 8.1, R + 0.02, 'concreto', 0x85837e);
  techo(8.4, 12.8, 8.1, 15.5, R + 0.02, 'concreto', 0x85837e);
  techo(0.2, 13, 15.5, 22.6, R + 0.02, 'concreto', 0x85837e);

  // brick stair and machine room
  caja(8.6, 12, R, 11.7, 9.5, 13.5, 'ladrillo', LADR);
  caja(8.5, 12.1, 11.7, 11.82, 9.4, 13.6, 'concreto', GRIS);
  pano('izq', 10.8, 11.7, R, 11.5, 8.59, 'metal', 0x6b6f72);

  // telecom antennas on the roof
  const mastiles = [[8.9, 9.8, 13.3], [9.6, 10.6, 13.6], [10.3, 9.8, 13.8], [11.0, 10.6, 13.5], [11.7, 9.8, 13.9]];
  for (const [x, zz, h] of mastiles) {
    caja(x - 0.04, x + 0.04, 11.8, h, zz - 0.04, zz + 0.04, 'metal', 0x9b9fa1);
    caja(x - 0.14, x + 0.14, h - 1.4, h - 0.1, zz - 0.18, zz - 0.03, 'liso', 0xd0d3d3);
  }
  caja(8.9, 11.7, 12.2, 12.26, 9.77, 9.83, 'metal', 0x9b9fa1);
  caja(9.6, 11.0, 12.2, 12.26, 10.57, 10.63, 'metal', 0x9b9fa1);

  // ---- courtyard and rear facades ----
  const niveles = [1.0, 3.7, 6.25, 8.7];
  for (const y of niveles) {
    ventana('fondo', 1.0, 4.0, y, y + 1.2, 9.1, {vidrio: VID, marco: BLANCO, nx: 3});
    ventana('fondo', 5.7, 7.4, y, y + 1.2, 8.3, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('izq', 10.4, 13.0, y, y + 1.2, 8.2, {vidrio: VID, marco: BLANCO, nx: 3});
    ventana('frente', 1.2, 3.6, y, y + 1.2, 15.3, {vidrio: VID, marco: BLANCO, nx: 2});
    ventana('frente', 4.8, 7.2, y, y + 1.2, 15.3, {vidrio: VID, marco: BLANCO, nx: 2});
    for (const a of [0.9, 5.1, 9.3]) {
      ventana('fondo', a, a + 3.0, y, y + 1.3, 22.8, {vidrio: VID, marco: BLANCO, nx: 3});
    }
  }
}
