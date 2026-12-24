export const medidas = { ancho: 38.7, fondo: 31, alto: 15.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xb9b7b1, CON2 = 0xaeaca6, MUGRE = 0x8b8983, BLANCO = 0xc6c5c0;
  const TILE = 0x5e3d35, TILE2 = 0x6f473b, NEGRO = 0x2a2523, MARCO = 0x3a3632;
  const VID = 0x3d4a4c, GRIS = 0x77756f, VERDE = 0x4b6a35;

  // Roof finish plus parapet around a volume
  const azotea = (x0, x1, z0, z1, y, h) => {
    const g = 0.22;
    techo(x0 + g, x1 - g, z0 + g, z1 - g, y + 0.02, 'concreto', GRIS);
    caja(x0, x1, y, y + h, z0, z0 + g, 'concreto', CON);
    caja(x0, x1, y, y + h, z1 - g, z1, 'concreto', CON2);
    caja(x0, x0 + g, y, y + h, z0 + g, z1 - g, 'concreto', CON2);
    caja(x1 - g, x1, y, y + h, z0 + g, z1 - g, 'concreto', CON2);
    pano('frente', x0, x1, y + h - 0.13, y + h, z0 - 0.012, 'concreto', MUGRE);
  };
  // Rain stains below the parapet
  const manchas = (x0, x1, y, z, n) => {
    const paso = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + paso * (i + 0.2 + 0.12 * (i % 3));
      const largo = 0.35 + 0.28 * ((i * 5) % 4);
      pano('frente', a, a + 0.12 + 0.07 * (i % 3), y - largo, y, z - 0.01, 'concreto', 0xa09e98);
    }
  };
  const op = (nx, ny) => ({ vidrio: VID, marco: MARCO, grosor: 0.08, saliente: 0.06, nx: nx, ny: ny });

  // ---------- MASSING ----------
  caja(0, 8, 0, 10.6, 4.5, 20, 'concreto', CON);
  azotea(0, 8, 4.5, 20, 10.6, 0.5);
  caja(8, 13, 0, 11.8, 2.5, 20, 'concreto', BLANCO);
  azotea(8, 13, 2.5, 20, 11.8, 0.5);
  caja(13, 27, 0, 3.2, 1.5, 20, 'ladrillo', TILE);
  caja(13, 27, 3.2, 11.2, 0, 20, 'concreto', CON);
  azotea(13, 17.5, 0, 20, 11.2, 0.45);
  caja(17.5, 27, 11.2, 11.7, 0, 20, 'concreto', CON);
  azotea(17.5, 27, 0, 20, 11.7, 0.45);
  caja(27, 38.7, 0, 11.7, 3.5, 20, 'concreto', CON2);
  caja(8, 32, 0, 10.2, 20, 31, 'concreto', CON2);
  azotea(8, 32, 20, 31, 10.2, 0.45);

  // ---------- OBLIQUE RIGHT WING ----------
  const L = Math.sqrt(11.7 * 11.7 + 3.5 * 3.5);
  const nxo = 3.5 / L, nzo = -11.7 / L;
  const P = (t, y, o) => [27 + 11.7 * t + nxo * o, y, 3.5 * t + nzo * o];
  const obl = (t0, t1, y0, y1, o, mat, col) =>
    cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), mat, col);
  obl(0, 1, 3.2, 12.15, 0, 'concreto', CON);
  cuad([27, 0, 0.2], [38.7, 0, 3.49], [38.7, 3.2, 3.49], [27, 3.2, 0.2], 'ladrillo', TILE);
  cuad([27, 3.2, 0], [38.7, 3.2, 3.5], [38.7, 3.2, 3.6], [27, 3.2, 3.6], 'concreto', MUGRE);
  cuad([27, 11.72, 0], [38.7, 11.72, 3.5], [38.7, 11.72, 3.6], [27, 11.72, 3.6], 'concreto', GRIS);
  cuad([27, 11.7, 0.22], [38.7, 11.7, 3.72], [38.7, 12.15, 3.72], [27, 12.15, 0.22], 'concreto', CON2);
  cuad([27, 12.15, 0], [38.7, 12.15, 3.5], [38.7, 12.15, 3.72], [27, 12.15, 0.22], 'concreto', MUGRE);
  techo(27, 38.5, 3.6, 19.8, 11.72, 'concreto', GRIS);
  caja(38.48, 38.7, 11.7, 12.15, 3.5, 20, 'concreto', CON2);
  caja(27, 38.48, 11.7, 12.15, 19.78, 20, 'concreto', CON2);
  obl(0, 1, 12.02, 12.15, 0.012, 'concreto', MUGRE);
  // Long strip window on the oblique wall
  const ventObl = (t0, t1, y0, y1, n) => {
    obl(t0, t1, y0, y1, 0.02, 'metal', MARCO);
    const m = 0.007, w = (t1 - t0 - m) / n;
    for (let i = 0; i < n; i++) {
      const a = t0 + m + i * w;
      obl(a, a + w - m, y0 + 0.42, y1 - 0.08, 0.04, 'vidrio', VID);
      obl(a, a + w - m, y0 + 0.08, y0 + 0.35, 0.04, 'vidrio', VID);
    }
  };
  ventObl(0.06, 0.5, 4.6, 6.25, 3);
  ventObl(0.62, 0.74, 8.1, 9.3, 1);
  for (let i = 0; i < 10; i++) {
    const t = 0.05 + i * 0.094;
    obl(t, t + 0.012 + 0.006 * (i % 2), 11.0 - 0.4 * (i % 3), 12.02, 0.01, 'concreto', 0xa09e98);
  }
  // Slanted concrete rib at the fold in the facade
  cuad([26.45, 3.2, -0.14], [27.05, 3.2, -0.14], [26.85, 11.9, -0.03], [26.6, 11.9, -0.03], 'concreto', 0xa5a39d);
  cuad([26.45, 3.2, 0], [26.45, 3.2, -0.14], [26.6, 11.9, -0.03], [26.6, 11.9, 0], 'concreto', MUGRE);
  cuad([27.05, 3.2, 0], [27.05, 3.2, -0.14], [26.85, 11.9, -0.03], [26.85, 11.9, 0], 'concreto', MUGRE);

  // ---------- UPPER FACADE WINDOWS ----------
  ventana('frente', 2.1, 3.4, 7.9, 9.1, 4.5, op(1, 1));
  ventana('frente', 5.2, 6.5, 4.7, 5.9, 4.5, op(2, 1));
  ventana('frente', 9.7, 11.3, 8.1, 9.35, 2.5, op(1, 1));
  ventana('frente', 14.8, 16.3, 4.85, 6.05, 0, op(1, 2));
  ventana('frente', 14.8, 16.3, 8.0, 9.25, 0, op(2, 1));
  ventana('frente', 20.8, 22.2, 8.1, 9.3, 0, op(1, 1));
  ventana('frente', 21.4, 26.2, 5.0, 6.25, 0, op(2, 1));
  ventana('frente', 21.4, 26.2, 4.6, 5.0, 0, op(4, 1));
  // Sills
  caja(14.7, 16.4, 4.75, 4.85, -0.1, 0, 'concreto', MUGRE);
  caja(14.7, 16.4, 7.9, 8.0, -0.1, 0, 'concreto', MUGRE);
  caja(21.3, 26.3, 4.5, 4.6, -0.12, 0, 'concreto', MUGRE);

  manchas(0.3, 7.8, 10.95, 4.5, 8);
  manchas(8.2, 12.8, 12.15, 2.5, 6);
  manchas(13.2, 17.4, 11.5, 0, 7);
  manchas(17.7, 26.3, 12.0, 0, 12);
  pano('frente', 13, 26.45, 3.2, 3.32, -0.012, 'concreto', MUGRE);
  // Concrete formwork joints
  pano('frente', 18.55, 18.58, 3.32, 11.2, -0.008, 'concreto', 0xa5a39d);

  // ---------- HOTEL SIGN ----------
  caja(18.95, 19.35, 3.55, 3.95, -0.05, 0, 'metal', 0x8f8b80);
  pano('frente', 19.04, 19.26, 3.64, 3.86, -0.06, 'metal', 0x65625a);
  aviso('frente', 19.6, 24.4, 3.52, 3.98, -0.02, 'PARQUE HOTEL', { fondo: 0xb9b7b1, tinta: 0x89857a });

  // ---------- GROUND FLOOR ----------
  // Ventilation louvre in its tiled housing
  caja(13.5, 15.3, 0, 2.05, 0.95, 1.5, 'ladrillo', 0x7d5142);
  pano('frente', 13.68, 15.12, 0.12, 1.85, 0.94, 'metal', NEGRO);
  for (let i = 0; i < 9; i++) {
    const y = 0.2 + i * 0.18;
    caja(13.72, 14.36, y, y + 0.06, 0.89, 0.95, 'metal', 0x4a4340);
    caja(14.44, 15.08, y, y + 0.06, 0.89, 0.95, 'metal', 0x4a4340);
  }
  // Pedestrian door
  caja(15.65, 17.15, 0, 2.5, 1.4, 1.5, 'metal', 0x1f1c1b);
  pano('frente', 15.73, 17.07, 0.04, 2.42, 1.39, 'metal', 0x342d2b);
  pano('frente', 16.25, 16.65, 2.12, 2.24, 1.38, 'liso', 0xb3322b);
  caja(16.86, 16.93, 0.95, 1.2, 1.32, 1.4, 'metal', 0x9a9a98);
  pano('frente', 17.35, 17.68, 1.55, 1.95, 1.48, 'liso', 0xd9d9d4);
  // Tiled piers
  caja(17.9, 18.6, 0, 3.2, 0.7, 1.5, 'ladrillo', TILE2);
  caja(26, 27, 0, 3.2, 0.2, 1.5, 'ladrillo', TILE);
  // Garage door, 5 x 4 panels
  caja(18.6, 26, 0, 3.2, 1.0, 1.5, 'metal', NEGRO);
  rejilla(18.7, 25.9, 0.08, 3.1, 5, 4, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.94, 1.0, 'metal', 0x3a312d);
  }, { margenX: 0.05, margenY: 0.05 });
  // Tiled plinths and basement grilles on the recessed left side
  pano('frente', 8, 13, 0, 1.0, 2.48, 'ladrillo', TILE);
  pano('frente', 0.4, 7.7, 1.15, 1.85, 4.48, 'metal', NEGRO);
  for (let i = 0; i <= 18; i++) {
    const x = 0.4 + i * 0.4;
    caja(x, x + 0.05, 1.15, 1.85, 4.42, 4.5, 'metal', 0x8d8b86);
  }
  caja(0.4, 7.7, 1.48, 1.53, 4.42, 4.5, 'metal', 0x8d8b86);

  // ---------- TILED PLANTERS ATTACHED TO THE FACADE ----------
  caja(0, 12.6, 0, 1.1, 0.4, 4.5, 'ladrillo', TILE2);
  caja(0, 12.6, 1.1, 1.17, 0.4, 0.62, 'liso', 0x8a6455);
  techo(0.1, 8, 0.62, 4.4, 1.13, 'liso', VERDE);
  techo(8, 12.5, 0.62, 2.45, 1.13, 'liso', VERDE);
  caja(28.6, 38.7, 0, 1.05, -0.9, 3.5, 'ladrillo', TILE2);
  caja(28.6, 38.7, 1.05, 1.12, -0.9, -0.68, 'liso', 0x8a6455);
  techo(28.7, 38.6, -0.68, 0.6, 1.08, 'liso', VERDE);
  cuad([28.7, 1.08, 0.6], [38.6, 1.08, 0.6], [38.6, 1.08, 3.4], [28.7, 1.08, 0.75], 'liso', VERDE);

  // ---------- SETBACK ROOF VOLUME ----------
  caja(9.5, 16.5, 11.2, 14.9, 7, 15, 'concreto', BLANCO);
  azotea(9.5, 16.5, 7, 15, 14.9, 0.5);
  manchas(9.7, 16.3, 15.25, 7, 9);
  pano('der', 7, 15, 15.27, 15.4, 16.512, 'concreto', MUGRE);
  for (let i = 0; i < 4; i++) {
    const z = 8 + i * 1.7;
    ventana('der', z, z + 0.9, 13.0, 14.1, 16.5, op(1, 1));
  }
  // Small rooftop plant room
  caja(29, 33, 11.7, 13.6, 12, 16, 'concreto', CON2);
  techo(29, 33, 12, 16, 13.62, 'concreto', GRIS);

  // ---------- SIDES AND BACK ----------
  for (let f = 0; f < 3; f++) {
    const y = 1.5 + f * 3.3;
    for (let i = 0; i < 4; i++) {
      const z = 6 + i * 3.4;
      ventana('der', z, z + 1.5, y, y + 1.25, 38.7, op(2, 1));
    }
    for (let i = 0; i < 6; i++) {
      const x = 9.4 + i * 3.8;
      ventana('fondo', x, x + 2, y, y + 1.3, 31, op(2, 1));
    }
    ventana('fondo', 2.5, 4.5, y, y + 1.3, 20, op(2, 1));
    ventana('fondo', 34.2, 36.2, y, y + 1.3, 20, op(2, 1));
    ventana('der', 24.5, 26.2, y, y + 1.3, 32, op(2, 1));
  }
  pano('izq', 4.5, 20, 10.97, 11.1, -0.0, 'concreto', MUGRE);
}
