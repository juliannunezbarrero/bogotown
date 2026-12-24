export const medidas = { ancho: 26.3, fondo: 21.2, alto: 15.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x85888a, GRIS2 = 0x74787b, CLARO = 0xc3c4c2, BLANCO = 0xd6d7d5;
  const OSCURO = 0x2b2d30, VID = 0x4d6375, VID2 = 0x34424e, MARCO = 0x3a3f44, MADERA = 0x7a5138;
  const X0 = 0.2, X1 = 26.1, XM = 11.4, ZF = 4.6, ZG = 5.2, ZB = 21.0;
  const H = 13.6, HG = 13.2;
  const pisos = [0.2, 3.9, 7.1, 10.3];

  // Base
  caja(0, 26.3, 0, 0.2, 0, 21.2, 'concreto', 0x8b8a85);

  // Main masses: long grey wing and light panelled block
  caja(X0, XM, 0.2, HG, ZG, ZB, 'concreto', GRIS);
  caja(XM, X1, 0.2, H, ZF, ZB, 'liso', CLARO);

  // Parapets
  const parapeto = (x0, x1, z0, z1, y, h, c) => {
    caja(x0, x1, y, y + h, z0, z0 + 0.25, 'liso', c);
    caja(x0, x1, y, y + h, z1 - 0.25, z1, 'liso', c);
    caja(x0, x0 + 0.25, y, y + h, z0 + 0.25, z1 - 0.25, 'liso', c);
    caja(x1 - 0.25, x1, y, y + h, z0 + 0.25, z1 - 0.25, 'liso', c);
  };
  parapeto(X0, XM, ZG, ZB, HG, 0.5, GRIS2);
  parapeto(XM, X1, ZF, ZB, H, 0.6, BLANCO);
  techo(X0 + 0.25, XM - 0.25, ZG + 0.25, ZB - 0.25, HG + 0.02, 'concreto', 0x6d6e6d);
  techo(XM + 0.25, X1 - 0.25, ZF + 0.25, ZB - 0.25, H + 0.02, 'concreto', 0x777876);

  // Grey wing, front: regular punched windows
  for (let f = 0; f < 4; f++) {
    const y = pisos[f];
    for (let i = 0; i < 5; i++) {
      const a = X0 + 0.55 + i * 2.15;
      ventana('frente', a, a + 1.45, y + 0.95, y + 2.6, ZG, {vidrio: VID2, marco: MARCO, nx: 2});
    }
    if (f > 0) caja(X0, XM, y - 0.12, y + 0.06, ZG - 0.07, ZG, 'concreto', GRIS2);
  }

  // Light block, front: slightly projecting white panels
  caja(XM, XM + 1.1, 3.9, H, ZF - 0.25, ZF, 'liso', BLANCO);
  caja(16.7, 19.5, 3.9, H, ZF - 0.25, ZF, 'liso', BLANCO);
  caja(24.9, X1, 3.9, H, ZF - 0.25, ZF, 'liso', BLANCO);
  caja(XM, X1, H - 0.55, H, ZF - 0.3, ZF, 'liso', BLANCO);

  // Staggered tall windows with grey spandrels
  for (let f = 1; f < 4; f++) {
    const y = pisos[f];
    const d = f % 2 ? 0 : 0.35;
    ventana('frente', 12.7 + d, 14.2 + d, y + 0.35, y + 2.65, ZF, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
    ventana('frente', 14.55 + d, 16.2 + d, y + 0.35, y + 2.65, ZF, {vidrio: VID2, marco: MARCO, nx: 2, ny: 2});
    for (let i = 0; i < 3; i++) {
      const a = 19.75 + i * 1.7;
      ventana('frente', a, a + 1.4, y + 0.35, y + 2.65, ZF, {vidrio: i % 2 ? VID : VID2, marco: MARCO, nx: 2, ny: 2});
    }
    pano('frente', 12.6, 16.6, y - 0.2, y + 0.2, ZF - 0.03, 'liso', 0x8f9599);
    pano('frente', 19.6, 24.8, y - 0.2, y + 0.2, ZF - 0.03, 'liso', 0x8f9599);
  }

  // Low dark commercial volume in front
  const D0 = 10.4, D1 = 26.0, DZ = 0.9;
  caja(D0, D1, 0.2, 4.0, DZ, ZF, 'liso', OSCURO);
  caja(D0 - 0.2, D1 + 0.1, 3.75, 4.15, DZ - 0.6, ZF, 'metal', 0x222427);
  caja(D0, D0 + 1.5, 0.2, 3.75, DZ - 0.12, DZ, 'liso', MADERA);
  caja(17.6, 18.3, 0.2, 3.75, DZ - 0.12, DZ, 'liso', MADERA);
  caja(D1 - 0.7, D1, 0.2, 3.75, DZ - 0.12, DZ, 'liso', MADERA);
  for (let i = 0; i < 3; i++) {
    const a = 12.1 + i * 1.8;
    ventana('frente', a, a + 1.65, 0.45, 2.75, DZ, {vidrio: VID2, marco: 0x1c1e20, nx: 2});
  }
  for (let i = 0; i < 4; i++) {
    const a = 18.5 + i * 1.7;
    ventana('frente', a, a + 1.55, i === 1 ? 0.22 : 0.45, 2.75, DZ, {vidrio: VID2, marco: 0x1c1e20, nx: 2});
  }
  aviso('frente', 12.6, 17.0, 2.88, 3.65, DZ - 0.08, 'HUDSON', {fondo: 0x25272a, tinta: 0xf0f0ea});
  caja(12.6, 17.0, 2.88, 3.65, DZ - 0.07, DZ, 'metal', 0x25272a);
  // Timber slats over the right-hand glazing
  for (let i = 0; i < 13; i++) {
    const a = 18.55 + i * 0.52;
    caja(a, a + 0.12, 2.85, 3.75, DZ - 0.1, DZ, 'liso', MADERA);
  }

  // Left side
  for (let f = 0; f < 4; f++) {
    const y = pisos[f];
    for (let i = 0; i < 6; i++) {
      const a = ZG + 0.9 + i * 2.45;
      ventana('izq', a, a + 1.5, y + 0.95, y + 2.6, X0, {vidrio: VID2, marco: MARCO, nx: 2});
    }
    if (f > 0) caja(X0 - 0.07, X0, y - 0.12, y + 0.06, ZG, ZB, 'concreto', GRIS2);
  }

  // Right side: grouped windows between blank panels
  for (let f = 0; f < 4; f++) {
    const y = pisos[f];
    for (const b of [6.0, 11.4, 16.6]) {
      ventana('der', b, b + 1.4, y + 0.5, y + 2.65, X1, {vidrio: VID, marco: MARCO, nx: 2, ny: 2});
      ventana('der', b + 1.65, b + 3.05, y + 0.5, y + 2.65, X1, {vidrio: VID2, marco: MARCO, nx: 2, ny: 2});
    }
    if (f > 0) caja(X1, X1 + 0.06, y - 0.1, y + 0.06, ZF, ZB, 'liso', 0x9da1a3);
  }

  // Back
  for (let f = 0; f < 4; f++) {
    const y = pisos[f];
    for (let i = 0; i < 10; i++) {
      if (f === 0 && i === 4) continue;
      const a = X0 + 0.65 + i * 2.55;
      if (a < XM && a + 1.6 > XM) continue;
      ventana('fondo', a, a + 1.6, y + 0.95, y + 2.6, ZB, {vidrio: VID2, marco: MARCO, nx: 2});
    }
    if (f > 0) caja(X0, X1, y - 0.12, y + 0.06, ZB, ZB + 0.07, 'concreto', GRIS2);
  }
  caja(12.0, 13.4, 0.2, 2.5, ZB, ZB + 0.06, 'metal', 0x4a4e52);

  // Roof: stair core and mechanical units
  caja(8.6, 13.6, HG, 15.3, 12.5, 17.0, 'concreto', 0x8f9191);
  caja(8.5, 13.7, 15.3, 15.4, 12.4, 17.1, 'liso', GRIS2);
  caja(9.2, 10.1, HG + 0.02, 15.1, 12.44, 12.5, 'metal', 0x4a4e52);
  for (let i = 0; i < 3; i++) {
    const a = 16.2 + i * 2.6;
    caja(a, a + 1.6, H, H + 1.1, 13.5, 15.0, 'metal', 0xa3a7a9);
    techo(a + 0.3, a + 1.3, 13.75, 14.75, H + 1.12, 'metal', 0x3c4043);
  }
  caja(3.0, 5.0, HG, HG + 1.0, 14.0, 15.6, 'metal', 0x9a9ea0);
}
