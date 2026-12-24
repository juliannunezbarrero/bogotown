export const medidas = { ancho: 7.0, fondo: 18.1, alto: 5.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa32d2b, ROJO2 = 0x8a2525, TEJA = 0xb8322f, TEJA2 = 0x8f2626;
  const GRIS = 0xa3a9b4, GRIS2 = 0x7f8590, CREMA = 0xc9c6b8, OSC = 0x23272b, LOSA = 0x8b8985;

  // ---------- Volumes ----------
  // red front volume
  caja(0, 6.9, 0, 3.6, 0.4, 5.2, 'liso', ROJO);
  // grey middle and rear body
  caja(0, 6.6, 0, 3.2, 5.2, 15.4, 'liso', GRIS);
  // narrow rear left tail of the lot
  caja(0, 2.85, 0, 3.3, 15.4, 17.6, 'liso', GRIS);

  // front volume parapets and coping
  caja(0, 6.9, 3.6, 3.9, 0.4, 0.6, 'liso', ROJO);
  caja(0, 6.9, 3.6, 3.9, 5.0, 5.2, 'liso', ROJO);
  caja(0, 0.2, 3.6, 3.9, 0.6, 5.0, 'liso', ROJO);
  caja(6.7, 6.9, 3.6, 3.9, 0.6, 5.0, 'liso', ROJO);
  caja(0, 6.9, 3.9, 3.97, 0.34, 0.62, 'metal', ROJO2);
  caja(6.68, 6.93, 3.9, 3.97, 0.62, 5.2, 'metal', ROJO2);
  caja(0, 0.22, 3.9, 3.97, 0.62, 5.2, 'metal', ROJO2);
  techo(0.2, 6.7, 0.6, 5.0, 3.62, 'concreto', LOSA);

  // grey body parapets
  caja(6.42, 6.6, 3.2, 3.5, 5.2, 15.4, 'liso', GRIS);
  caja(0, 0.18, 3.2, 3.5, 5.2, 11, 'liso', GRIS);
  caja(4.6, 6.42, 3.2, 3.5, 15.22, 15.4, 'liso', GRIS);
  caja(6.4, 6.65, 3.5, 3.56, 5.2, 15.4, 'metal', GRIS2);
  techo(0.18, 6.42, 5.2, 15.22, 3.22, 'concreto', LOSA);

  // ---------- Raised volume with red corrugated roof ----------
  const rx0 = 0.05, rx1 = 4.6, rz0 = 11, rz1 = 15.4, ry0 = 4.3, ry1 = 5.2;
  caja(rx0, rx1, 3.2, 4.2, rz0, rz1, 'metal', TEJA2);
  for (const x of [rx0, rx1]) {
    cuad([x, 4.2, rz0], [x, 4.2, rz1], [x, ry1, rz1], [x, ry0, rz0], 'metal', TEJA2);
  }
  cuad([rx0, 4.2, rz0], [rx1, 4.2, rz0], [rx1, ry0, rz0], [rx0, ry0, rz0], 'metal', TEJA2);
  cuad([rx0, 4.2, rz1], [rx1, 4.2, rz1], [rx1, ry1, rz1], [rx0, ry1, rz1], 'metal', TEJA2);
  inclinado(rx0, rx1, ry0, rz0, ry1, rz1, 'metal', TEJA);
  const nr = 18, dr = (rx1 - rx0) / nr;
  for (let i = 0; i < nr; i++) {
    const x = rx0 + (i + 0.3) * dr;
    inclinado(x, x + dr * 0.4, ry0 + 0.03, rz0, ry1 + 0.03, rz1, 'metal', TEJA2);
    caja(x, x + dr * 0.4, 3.22, 4.28, rz0 - 0.04, rz0, 'metal', TEJA);
  }
  for (let i = 0; i < 6; i++) {
    const y = 3.55 + i * 0.13;
    caja(rx1, rx1 + 0.03, y, y + 0.05, rz0, rz1, 'metal', TEJA);
  }
  caja(rx0, rx1, 5.17, 5.27, rz1 - 0.12, rz1, 'metal', TEJA2);

  // ---------- Main facade ----------
  const F = 0.4;
  // grey plinth
  caja(0, 0.6, 0, 0.3, F - 0.04, F, 'concreto', GRIS2);
  caja(5.0, 6.9, 0, 0.3, F - 0.04, F, 'concreto', GRIS2);
  // shopfront below the canopy
  pano('frente', 0.6, 2.75, 2.3, 2.7, F - 0.02, 'liso', 0x65615e);
  ventana('frente', 0.6, 2.75, 0.45, 2.3, F, {vidrio: 0x39444b, marco: 0x6d7175, nx: 3, ny: 1});
  caja(0.6, 2.75, 0, 0.45, F - 0.06, F, 'liso', GRIS2);
  // dark glazed entrance
  ventana('frente', 3.05, 4.95, 0.04, 2.25, F, {vidrio: OSC, marco: 0x34383b, nx: 2, ny: 1});
  caja(3.05, 4.95, 0, 0.06, F - 0.18, F, 'concreto', LOSA);
  // off-white canopy, tapered profile
  caja(0, 4.7, 2.76, 2.98, -0.75, F, 'liso', CREMA);
  inclinado(0, 4.7, 2.98, -0.75, 3.2, F, 'liso', 0xd6d3c6);
  for (const x of [0, 4.7]) {
    cuad([x, 2.98, -0.75], [x, 2.98, F], [x, 3.2, F], [x, 2.98, -0.75], 'liso', CREMA);
  }
  caja(0, 4.7, 2.8, 2.94, -0.8, -0.75, 'metal', 0xaaa89e);
  // shallow joint below the coping
  caja(0, 6.9, 3.62, 3.67, F - 0.03, F, 'liso', ROJO2);
  // security cameras and lamp by the right corner
  caja(6.3, 6.42, 3.3, 3.42, F - 0.35, F, 'metal', 0xd5d5d2);
  caja(6.6, 6.75, 3.18, 3.36, F - 0.22, F, 'metal', 0x55585b);

  // ---------- Right side: red front volume ----------
  const D = 6.9, G = 6.6;
  ventana('der', 2.4, 3.75, 0.04, 2.35, D, {vidrio: 0x1d2124, marco: 0x4b2a2a, nx: 1, ny: 1, saliente: 0.05});
  caja(D, D + 0.04, 0, 0.25, 0.4, 2.35, 'concreto', GRIS2);
  caja(D, D + 0.04, 0, 0.25, 3.8, 5.2, 'concreto', GRIS2);
  caja(D, D + 0.08, 3.25, 3.4, 4.5, 4.75, 'metal', 0xd5d5d2);

  // ---------- Right side: grey sections and red piers ----------
  // barred window bay
  caja(G, G + 0.05, 2.75, 3.15, 5.2, 8.6, 'liso', 0xb7bdc6);
  ventana('der', 5.6, 7.5, 0.95, 2.55, G, {vidrio: 0x30383f, marco: 0xd0d2d3, nx: 2, ny: 1});
  for (let i = 0; i <= 10; i++) {
    const z = 5.65 + i * 0.178;
    caja(G, G + 0.11, 0.95, 2.55, z, z + 0.025, 'metal', 0x202326);
  }
  for (const y of [0.98, 1.72, 2.48]) {
    caja(G, G + 0.12, y, y + 0.035, 5.6, 7.5, 'metal', 0x202326);
  }
  caja(G, G + 0.12, 0.85, 0.93, 5.5, 7.6, 'concreto', 0xc4c5c4);
  // wide red pier
  caja(6.3, D, 0, 3.85, 8.6, 10.7, 'liso', ROJO);
  caja(6.26, D + 0.04, 3.85, 3.92, 8.56, 10.74, 'metal', ROJO2);
  pano('der', 9.4, 9.85, 1.95, 2.4, D + 0.015, 'liso', 0xe5e2dc);
  // twin service doors
  for (const z of [11.0, 11.95]) {
    ventana('der', z, z + 0.75, 0.04, 2.3, G, {vidrio: 0x66717c, marco: 0xd5d9dd, nx: 1, ny: 2});
    caja(G, G + 0.09, 1.0, 1.15, z + 0.6, z + 0.65, 'metal', 0x33373a);
  }
  caja(G, G + 0.05, 2.75, 3.15, 10.7, 12.9, 'liso', 0xb7bdc6);
  // second red pier
  caja(6.3, D, 0, 3.75, 12.9, 13.75, 'liso', ROJO);
  caja(6.26, D + 0.04, 3.75, 3.82, 12.86, 13.79, 'metal', ROJO2);
  // framed poster on the rear bay
  caja(G, G + 0.06, 1.55, 2.75, 14.0, 15.15, 'metal', 0x2c2527);
  aviso('der', 14.07, 15.08, 1.62, 2.68, G + 0.075, 'terpel', {fondo: 0xb02a2b, tinta: 0xffffff});
  // continuous grey base
  caja(G, G + 0.04, 0, 0.3, 5.2, 8.6, 'concreto', GRIS2);
  caja(G, G + 0.04, 0, 0.3, 13.75, 15.4, 'concreto', GRIS2);

  // ---------- Back ----------
  ventana('fondo', 3.6, 4.8, 1.5, 2.5, 15.4, {vidrio: 0x4a555e, marco: 0xc9cccd, nx: 2, ny: 1});
  ventana('fondo', 5.3, 6.15, 0.04, 2.2, 15.4, {vidrio: 0x4d555b, marco: 0x6d7175, nx: 1, ny: 2});
  ventana('fondo', 0.9, 1.9, 1.7, 2.4, 17.6, {vidrio: 0x4a555e, marco: 0xc9cccd, nx: 2, ny: 1});
  caja(0, 2.88, 3.3, 3.38, 15.4, 17.64, 'metal', GRIS2);

  // ---------- Small roof equipment ----------
  caja(5.2, 6.0, 3.2, 3.8, 7.0, 7.8, 'metal', 0xb4b6b5);
  caja(5.1, 5.16, 3.6, 4.7, 4.3, 4.36, 'metal', 0x55585b);
}
