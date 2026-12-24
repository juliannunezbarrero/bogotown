export const medidas = { ancho: 8.7, fondo: 13.8, alto: 5.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TAN = 0xa8967a, TAN2 = 0x94836a, CLARO = 0xd2d0c9, ROJO = 0xb3262b;
  const GRIS = 0x77756f, OSC = 0x3a3c3e, VID = 0x50606a, BLANCO = 0xe6e4de;
  const X0 = 0.1, X1 = 8.6, XM = 5.9, Z1 = 13.65, H = 5.1;

  // Main volumes: tan block on the left, light bay on the right
  caja(X0, XM, 0, H, 0, Z1, 'ladrillo', TAN);
  caja(XM, X1, 0, 4.7, 0.25, Z1, 'liso', CLARO);

  // Parapets and copings of the tan block
  caja(X0, XM, H, 5.6, 0, 0.2, 'ladrillo', TAN);
  caja(X0, XM, H, 5.6, Z1 - 0.2, Z1, 'ladrillo', TAN);
  caja(X0, X0 + 0.2, H, 5.6, 0.2, Z1 - 0.2, 'ladrillo', TAN);
  caja(XM - 0.2, XM, H, 5.6, 0.2, Z1 - 0.2, 'ladrillo', TAN);
  caja(X0 - 0.05, XM + 0.05, 5.6, 5.7, -0.06, 0.25, 'concreto', GRIS);
  caja(X0 - 0.05, XM + 0.05, 5.6, 5.7, Z1 - 0.25, Z1 + 0.05, 'concreto', GRIS);
  caja(X0 - 0.05, X0 + 0.25, 5.6, 5.7, 0.25, Z1 - 0.25, 'concreto', GRIS);
  caja(XM - 0.25, XM + 0.05, 5.6, 5.7, 0.25, Z1 - 0.25, 'concreto', GRIS);
  techo(X0 + 0.2, XM - 0.2, 0.2, Z1 - 0.2, H + 0.02, 'concreto', 0x7d7c78);

  // Parapet of the light bay, with red band
  caja(XM, X1, 4.7, 5.0, 0.25, 0.45, 'liso', CLARO);
  caja(X1 - 0.2, X1, 4.7, 5.0, 0.45, Z1, 'liso', CLARO);
  caja(XM, X1 - 0.2, 4.7, 5.0, Z1 - 0.2, Z1, 'liso', CLARO);
  techo(XM, X1 - 0.2, 0.45, Z1 - 0.2, 4.72, 'concreto', 0x858480);
  caja(XM, X1 + 0.05, 4.15, 4.6, 0.15, 0.25, 'liso', ROJO);
  caja(X1, X1 + 0.05, 4.15, 4.6, 0.25, Z1, 'liso', ROJO);

  // Plinth
  caja(X0, 3.75, 0, 0.35, -0.05, 0, 'concreto', GRIS);
  caja(5.55, XM, 0, 0.35, -0.05, 0, 'concreto', GRIS);
  caja(X0 - 0.04, X0, 0, 0.35, 0, Z1, 'concreto', GRIS);
  caja(X1, X1 + 0.04, 0, 0.35, 0.25, Z1, 'concreto', GRIS);

  // Facade pilasters
  for (const x of [X0, 1.85, 3.75, 5.55]) {
    caja(x, x + 0.3, 0.35, 5.6, -0.08, 0, 'ladrillo', TAN2);
  }

  // Main sign
  caja(1.3, 5.3, 3.85, 4.75, -0.2, 0, 'liso', TAN2);
  aviso('frente', 1.45, 2.15, 3.97, 4.63, -0.22, 'B', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 2.25, 5.2, 3.97, 4.63, -0.22, 'BOSCH', {fondo: TAN2, tinta: 0xffffff});

  // Shopfront glazing, posters and entrance
  ventana('frente', 0.5, 1.75, 0.5, 2.75, 0, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 2.25, 3.65, 0.5, 2.75, 0, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  ventana('frente', 4.15, 5.45, 0.05, 2.75, 0, {vidrio: 0x44525a, marco: OSC, nx: 2, ny: 1});
  aviso('frente', 0.5, 1.75, 2.9, 3.6, -0.03, 'OFERTAS', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 2.25, 3.65, 2.95, 3.55, -0.03, 'SERVICIO', {fondo: BLANCO, tinta: ROJO});
  caja(4.0, 5.6, 2.85, 2.98, -0.8, 0, 'metal', OSC);
  aviso('frente', 4.3, 5.3, 3.15, 3.5, -0.03, 'SALIDA', {fondo: 0x2f8a58, tinta: 0xffffff});

  // Right bay: glazed front
  ventana('frente', 6.15, 8.4, 0.45, 2.7, 0.25, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
  ventana('frente', 6.15, 8.4, 2.95, 3.85, 0.25, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});

  // Right side: regular bays with high windows
  for (let i = 0; i < 4; i++) {
    const z = 0.9 + i * 3.2;
    ventana('der', z, z + 2.2, 2.5, 3.7, X1, {vidrio: VID, marco: BLANCO, nx: 3, ny: 1});
    if (i > 0) caja(X1, X1 + 0.05, 0.35, 4.15, z - 0.6, z - 0.4, 'liso', 0xbab8b1);
  }

  // Left side: mostly blank wall with piers
  for (let i = 0; i < 5; i++) {
    const z = 0.1 + i * 3.3;
    caja(X0 - 0.05, X0, 0.35, 5.6, z, z + 0.25, 'ladrillo', TAN2);
  }

  // Back: service door and high windows
  caja(1.0, 3.4, 0, 2.8, Z1, Z1 + 0.05, 'metal', 0x6d7174);
  ventana('fondo', 4.0, 5.5, 2.4, 3.4, Z1, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  ventana('fondo', 6.4, 8.1, 2.4, 3.4, Z1, {vidrio: VID, marco: OSC, nx: 2, ny: 1});

  // Rooftop equipment and skylights
  caja(1.4, 2.8, H, 5.9, 8.6, 10.0, 'metal', 0x9a9d9d);
  caja(3.7, 4.7, H, 5.75, 9.0, 10.0, 'metal', 0x8b8e8f);
  for (let i = 0; i < 2; i++) {
    const z = 2.6 + i * 2.6;
    caja(2.0, 4.0, H, 5.3, z, z + 1.2, 'metal', GRIS);
    techo(2.1, 3.9, z + 0.1, z + 1.1, 5.32, 'vidrio', 0x8299a3);
  }
}
