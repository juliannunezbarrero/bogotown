// NOTE: the photos show only a brick boundary wall with trees behind it (photos 3, 4 and 5);
// photos 1 and 2 show poles and street. The building itself is not visible in any of them.
// The front wall follows the photos. The two-storey brick house behind it, its windows,
// heights and roof are inferred, fitted to the cadastre outline.
export const medidas = { ancho: 11, fondo: 26, alto: 6.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x93604c, BRICK2 = 0x87594a, COPING = 0x7a4e40;
  const CONC = 0xa39c90, ROOF = 0x77736c, GLASS = 0x40505a, FRAME = 0x35322f;

  // Boundary wall seen in the photos: blank brick with a brick-on-edge coping
  caja(0, 11, 0, 3.1, 0, 0.3, 'ladrillo', BRICK);
  caja(0, 11, 3.1, 3.25, -0.05, 0.35, 'ladrillo', COPING);
  caja(0, 11, 0, 0.12, -0.03, 0, 'concreto', 0x77706a);

  // Front yard and its side walls
  caja(0.25, 10.75, 0, 0.1, 0.3, 3, 'concreto', CONC);
  for (const x of [0, 10.75]) {
    caja(x, x + 0.25, 0, 3.1, 0.3, 3, 'ladrillo', BRICK);
    caja(x, x + 0.25, 3.1, 3.25, 0.35, 3, 'ladrillo', COPING);
  }

  // Stepped volumes following the lot outline (inferred)
  caja(0, 11, 0, 6.3, 3, 11.9, 'ladrillo', BRICK2);
  caja(0, 9, 0, 6.3, 11.9, 15.9, 'ladrillo', BRICK2);
  caja(0, 6, 0, 3.3, 15.9, 19.85, 'ladrillo', BRICK2);
  caja(0, 3, 0, 3.3, 19.85, 25.9, 'ladrillo', BRICK2);

  // Flat roofs
  techo(0.2, 10.8, 3.2, 11.7, 6.33, 'concreto', ROOF);
  techo(0.2, 8.8, 11.7, 15.7, 6.33, 'concreto', ROOF);
  techo(0.2, 5.8, 15.95, 19.65, 3.33, 'concreto', ROOF);
  techo(0.2, 2.8, 19.65, 25.7, 3.33, 'concreto', ROOF);

  // Parapets of the main volume
  const par = (x0, x1, z0, z1, y, h) => {
    caja(x0, x1, y, y + h, z0, z1, 'ladrillo', BRICK2);
    caja(x0, x1, y + h, y + h + 0.1, z0, z1, 'concreto', CONC);
  };
  par(0, 11, 3, 3.2, 6.3, 0.5);
  par(0, 0.2, 3.2, 15.9, 6.3, 0.5);
  par(10.8, 11, 3.2, 11.9, 6.3, 0.5);
  par(8.8, 10.8, 11.7, 11.9, 6.3, 0.5);
  par(8.8, 9, 11.9, 15.9, 6.3, 0.5);
  par(0.2, 8.8, 15.7, 15.9, 6.3, 0.5);

  // Parapets of the low rear wings
  par(0, 0.2, 15.9, 25.9, 3.3, 0.25);
  par(5.8, 6, 15.9, 19.85, 3.3, 0.25);
  par(3, 5.8, 19.65, 19.85, 3.3, 0.25);
  par(2.8, 3, 19.65, 25.9, 3.3, 0.25);
  par(0.2, 2.8, 25.7, 25.9, 3.3, 0.25);

  // House front: floor band, upper windows visible above the wall
  caja(0, 11, 3.3, 3.5, 2.92, 3, 'concreto', CONC);
  rejilla(0.5, 10.5, 3.95, 5.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3, {vidrio: GLASS, marco: FRAME, nx: 3});
    caja(a0 - 0.08, a1 + 0.08, y0 - 0.12, y0, 2.86, 3, 'concreto', CONC);
  }, {margenX: 0.3, margenY: 0});

  // Ground floor behind the boundary wall
  for (const [a, b] of [[0.8, 3.0], [3.3, 4.6], [7.0, 10.2]]) {
    ventana('frente', a, b, 1.0, 2.6, 3, {vidrio: GLASS, marco: FRAME, nx: 2});
  }
  caja(5.2, 6.4, 0.1, 2.5, 2.93, 3, 'liso', 0x4b3528);
  caja(4.9, 6.7, 2.65, 2.8, 2.1, 3, 'concreto', CONC);

  // Rear windows
  for (const [a, b] of [[0.8, 2.6], [3.4, 5.2], [6.6, 8.3]]) {
    ventana('fondo', a, b, 4.1, 5.5, 15.9, {vidrio: GLASS, marco: FRAME, nx: 2});
  }
  ventana('fondo', 6.6, 8.3, 1.0, 2.5, 15.9, {vidrio: GLASS, marco: FRAME, nx: 2});
  ventana('fondo', 0.7, 2.3, 1.0, 2.5, 25.9, {vidrio: GLASS, marco: FRAME, nx: 2});
}
