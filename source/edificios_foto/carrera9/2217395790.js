export const medidas = { ancho: 6.9, fondo: 42.4, alto: 8.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb47c5a, LAD2 = 0x9c6748, GRIS = 0x92958a, LOSA = 0x7d7f78;
  const NEGRO = 0x1d1f21, MARCO = 0xd5d8d6, VID = 0x8f9da3, CUB = 0x77756f;
  const H = 8.3;
  const xl = z => 0.02 + z * 0.0094;

  // Volume with straight or oblique sides, parapet and sunken flat roof
  const prisma = (za, ra, zb, rb, h) => {
    const la = xl(za), lb = xl(zb), t = h - 0.25;
    caja(lb + 0.06, Math.min(ra, rb) - 0.06, 0, t - 0.06, za + 0.06, zb - 0.06, 'ladrillo', LAD);
    cuad([la, 0, za], [ra, 0, za], [ra, h, za], [la, h, za], 'ladrillo', LAD);
    cuad([lb, 0, zb], [rb, 0, zb], [rb, h, zb], [lb, h, zb], 'ladrillo', LAD);
    cuad([la, 0, za], [lb, 0, zb], [lb, h, zb], [la, h, za], 'ladrillo', LAD);
    cuad([ra, 0, za], [rb, 0, zb], [rb, h, zb], [ra, h, za], 'ladrillo', LAD);
    cuad([la, t, za], [ra, t, za], [rb, t, zb], [lb, t, zb], 'concreto', CUB);
  };

  // Massing following the stepped outline of the lot
  prisma(0.25, 6.86, 8.7, 5.5, H);
  prisma(8.7, 6.8, 15.5, 6.8, H);
  prisma(15.5, 5.6, 20.6, 5.6, 7.9);
  prisma(20.6, 6.8, 27.5, 6.8, H);
  prisma(27.5, 5.5, 32.6, 6.8, 7.9);
  prisma(32.6, 6.8, 39.6, 6.8, H);
  prisma(39.6, 6.8, 42.3, 5.5, 7.9);

  // Main facade: brick skin around a recessed grey bay
  const b0 = 4.5, b1 = 6.15;
  caja(0.02, b0, 0, H, 0.1, 0.27, 'ladrillo', LAD);
  caja(b1, 6.86, 0, H, 0.1, 0.27, 'ladrillo', LAD);
  caja(b0, b1, 7.15, H, 0.1, 0.27, 'ladrillo', LAD);
  caja(b0, b1, 0, 5.32, 0.17, 0.27, 'concreto', GRIS);
  caja(0.02, 6.86, H, H + 0.07, 0.08, 0.32, 'ladrillo', LAD2);

  // Rain stain on the left part of the wall
  pano('frente', 1.0, 1.3, 5.3, 8.0, 0.093, 'ladrillo', 0xa57052);

  // Top floor window with pale blinds
  ventana('frente', b0, b1, 5.4, 7.13, 0.2, {vidrio: 0xaab4b6, marco: MARCO, nx: 2, ny: 1});
  for (let i = 1; i < 9; i++) {
    const y = 5.4 + i * 0.19;
    caja(b0 + 0.08, b1 - 0.08, y, y + 0.025, 0.155, 0.22, 'metal', 0xc3c8c7);
  }
  // Shallow balcony and black railing
  caja(b0 - 0.12, b1 + 0.08, 5.28, 5.4, -0.2, 0.24, 'concreto', LOSA);
  baranda('frente', b0 - 0.12, b1 + 0.08, 5.4, -0.17, {alto: 0.55, color: NEGRO, cada: 0.14});
  caja(b0 - 0.12, b0 - 0.08, 5.9, 5.95, -0.19, 0.12, 'metal', NEGRO);
  caja(b1 + 0.04, b1 + 0.08, 5.9, 5.95, -0.19, 0.12, 'metal', NEGRO);

  // Ground floor, inferred behind the fence and hedge
  ventana('frente', b0 + 0.08, b1 - 0.08, 0.08, 2.3, 0.17, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 1.1, 3.1, 0.8, 2.2, 0.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(1.0, 3.2, 0.7, 0.78, 0.0, 0.14, 'concreto', LOSA);

  // Right side: grey bays with windows on the wider volumes
  const tramos = [8.7, 20.6, 32.6];
  for (const z of tramos) {
    const a = z + 0.9, b = z + 2.6;
    caja(6.76, 6.83, 0, 7.15, a, b, 'concreto', GRIS);
    for (let k = 0; k < 3; k++) {
      const y = k * 2.65;
      ventana('der', a + 0.08, b - 0.08, y + (k ? 0.12 : 0.08), y + 1.82, 6.83,
        {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.04});
      ventana('der', z + 4.3, z + 5.7, y + 0.75, y + 1.95, 6.81,
        {vidrio: VID, marco: MARCO, nx: 2, ny: 1, saliente: 0.05});
    }
    // Small windows on the left side
    for (let k = 0; k < 3; k++) {
      const y = k * 2.65;
      ventana('izq', z + 3, z + 4.1, y + 1.0, y + 2.0, xl(z + 3),
        {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
  }
  // Set-back middle volume
  for (let k = 0; k < 3; k++) {
    const y = k * 2.65;
    ventana('der', 17.2, 18.9, y + 0.6, y + 1.95, 5.6, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }

  // Rear facade
  for (let k = 0; k < 3; k++) {
    const y = k * 2.65;
    ventana('fondo', 0.9, 2.5, y + 0.75, y + 1.95, 42.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', 3.3, 4.9, y + (k ? 0.75 : 0.08), y + 1.95, 42.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }

  // Brick chimneys on the roof
  const chimenea = (x0, z0) => {
    caja(x0, x0 + 0.65, 7.9, 8.68, z0, z0 + 0.6, 'ladrillo', LAD);
    caja(x0 - 0.04, x0 + 0.69, 8.68, 8.75, z0 - 0.04, z0 + 0.64, 'concreto', LOSA);
  };
  chimenea(5.75, 0.6);
  chimenea(5.8, 13.5);
  chimenea(5.8, 25.5);
  chimenea(5.8, 37.5);
}
