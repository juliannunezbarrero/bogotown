export const medidas = { ancho: 3.6, fondo: 12.3, alto: 4.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xb4b6b7, CLARO = 0xc9cbcb, OSCURO = 0x74787b, JUNTA = 0x9b9ea0;
  const ROJO = 0xc3262e, ROJO2 = 0x9e1c24, VIDRIO = 0x34434c, ALU = 0xd0d3d4;
  const X0 = 0.1, X1 = 3.35, Z0 = 0, Z1 = 12.2, H = 3.95, T = 4.2;

  // Main volumes, with a recessed entrance on the right side
  caja(X0, X1, 0, H, 5, Z1, 'liso', GRIS);
  caja(X0, 2.75, 0, H, Z0, 5, 'liso', GRIS);
  caja(2.75, X1, 2.7, H, Z0, 5, 'liso', GRIS);
  caja(2.75, X1, 0, 2.7, Z0, 0.4, 'liso', CLARO);
  caja(3.1, X1, 0, 2.7, 2.85, 3.1, 'liso', CLARO);
  caja(2.75, X1, 0, 0.06, 0.4, 5, 'concreto', 0x9a9994);

  // Parapet and roof
  caja(X0, X1, H, T, Z0, 0.18, 'liso', GRIS);
  caja(X0, X1, H, T, Z1 - 0.18, Z1, 'liso', GRIS);
  caja(X0, X0 + 0.18, H, T, 0.18, Z1 - 0.18, 'liso', GRIS);
  caja(X1 - 0.18, X1, H, T, 0.18, Z1 - 0.18, 'liso', GRIS);
  techo(X0 + 0.18, X1 - 0.18, 0.18, Z1 - 0.18, H + 0.015, 'concreto', 0x85868a);
  // Metal coping
  caja(X0 - 0.03, X1 + 0.03, T, T + 0.05, Z0 - 0.03, 0.2, 'metal', CLARO);
  caja(X0 - 0.03, X1 + 0.03, T, T + 0.05, Z1 - 0.2, Z1 + 0.03, 'metal', CLARO);
  caja(X0 - 0.03, X0 + 0.2, T, T + 0.05, 0.2, Z1 - 0.2, 'metal', CLARO);
  caja(X1 - 0.2, X1 + 0.03, T, T + 0.05, 0.2, Z1 - 0.2, 'metal', CLARO);
  // Rooftop equipment, kept below the parapet line
  caja(1.1, 2.1, H, 4.28, 8.2, 9.3, 'metal', 0xa8acae);

  // Panel joints
  for (const y of [0.9, 1.7, 3.55]) {
    pano('frente', X0, y < 2.6 ? 1.6 : 2.3, y, y + 0.025, -0.008, 'liso', JUNTA);
    pano('izq', 0.02, Z1 - 0.02, y, y + 0.025, X0 - 0.008, 'liso', JUNTA);
    pano('fondo', X0, X1, y, y + 0.025, Z1 + 0.008, 'liso', JUNTA);
    pano('der', 6.1, Z1 - 0.02, y, y + 0.025, X1 + 0.008, 'liso', JUNTA);
  }
  for (let i = 1; i < 6; i++) {
    const z = i * 2.03;
    pano('izq', z, z + 0.025, 0.3, 4.15, X0 - 0.008, 'liso', JUNTA);
    if (z > 6.1) pano('der', z, z + 0.025, 0.3, 4.15, X1 + 0.008, 'liso', JUNTA);
  }
  pano('frente', 0.85, 0.875, 0.3, 4.15, -0.008, 'liso', JUNTA);

  // Dark plinth
  caja(X0, X1, 0, 0.25, -0.04, 0, 'concreto', OSCURO);
  caja(X0 - 0.04, X0, 0, 0.25, 0, Z1, 'concreto', OSCURO);
  caja(X1, X1 + 0.04, 0, 0.25, 5, Z1, 'concreto', OSCURO);
  caja(X0, X1, 0, 0.25, Z1, Z1 + 0.04, 'concreto', OSCURO);

  // Continuous red band
  caja(X0 - 0.06, 2.3, 2.75, 3.22, -0.06, 0, 'liso', ROJO);
  caja(X0 - 0.06, X0, 2.75, 3.22, 0, Z1, 'liso', ROJO);
  caja(X1, X1 + 0.06, 2.75, 3.22, 6, Z1, 'liso', ROJO);
  caja(X0 - 0.06, X1 + 0.06, 2.75, 3.22, Z1, Z1 + 0.06, 'liso', ROJO);

  // Red sign fascia wrapping the entrance corner
  caja(2.3, 3.55, 2.75, 4.1, -0.18, 0, 'liso', ROJO);
  caja(X1, 3.55, 2.75, 4.1, 0, 6, 'liso', ROJO);
  caja(2.3, 3.57, 2.68, 2.75, -0.2, 0, 'metal', ROJO2);
  caja(X1, 3.57, 2.68, 2.75, 0, 6, 'metal', ROJO2);
  aviso('der', 0.7, 4.2, 3.1, 3.8, 3.565, 'Star Mart', {fondo: ROJO, tinta: 0xffffff});
  aviso('der', 4.75, 5.55, 3.05, 3.85, 3.565, '★', {fondo: 0xffffff, tinta: ROJO});
  aviso('frente', 2.4, 3.45, 3.2, 3.65, -0.195, 'Star Mart', {fondo: ROJO, tinta: 0xffffff});

  // Main facade: glazing next to the corner and small notices
  ventana('frente', 1.7, 2.7, 0.3, 2.6, 0, {vidrio: VIDRIO, marco: ALU, nx: 2, ny: 2});
  ventana('frente', 2.82, 3.28, 0.3, 2.6, 0, {vidrio: VIDRIO, marco: ALU, ny: 2});
  pano('frente', 1.0, 1.45, 1.2, 1.65, -0.02, 'liso', 0x2d62ad);
  pano('frente', 1.0, 1.45, 1.75, 2.1, -0.02, 'liso', 0xe9ecec);

  // Right side: recessed shopfront and glass doors
  ventana('der', 0.45, 2.75, 0.3, 2.62, 2.75, {vidrio: VIDRIO, marco: ALU, nx: 3, ny: 2});
  ventana('der', 3.1, 4.9, 0.08, 2.62, 2.75, {vidrio: VIDRIO, marco: ROJO, nx: 2});
  caja(2.8, 2.86, 0.95, 1.4, 3.86, 3.9, 'metal', ALU);
  caja(2.8, 2.86, 0.95, 1.4, 4.1, 4.14, 'metal', ALU);
  pano('der', 5.25, 5.8, 1.1, 1.9, X1 + 0.02, 'liso', 0xe9ecec);
  // Right side: rear windows and service door
  ventana('der', 6.6, 8.0, 1.1, 2.4, X1, {vidrio: VIDRIO, marco: ALU, nx: 2});
  ventana('der', 8.7, 10.0, 1.1, 2.4, X1, {vidrio: VIDRIO, marco: ALU, nx: 2});
  caja(X1, X1 + 0.05, 0, 2.2, 10.7, 11.6, 'metal', 0x8b9094);

  // Left side: mostly blank wall with high windows
  ventana('izq', 8.4, 9.4, 1.95, 2.5, X0, {vidrio: VIDRIO, marco: ALU, nx: 2});
  ventana('izq', 10.4, 11.4, 1.95, 2.5, X0, {vidrio: VIDRIO, marco: ALU, nx: 2});

  // Back: service door and small window
  caja(0.5, 1.4, 0, 2.2, Z1, Z1 + 0.05, 'metal', 0x8b9094);
  ventana('fondo', 1.95, 2.85, 1.6, 2.4, Z1, {vidrio: VIDRIO, marco: ALU, nx: 2});
}
