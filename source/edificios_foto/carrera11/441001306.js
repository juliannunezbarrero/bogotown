export const medidas = { ancho: 12.9, fondo: 6.1, alto: 12.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x25272a, NEGRO2 = 0x303337, BORDE = 0x17191b;
  const VID = 0x46535a, VIDCLARO = 0x8fa3ab, VIDOSC = 0x2a3338;
  const MARCO = 0x1c1e20, GRIS = 0x8c9092, BLANCO = 0xe6e6e2;
  const X0 = 0.1, X1 = 12.8, Z1 = 6.0;
  const alturaTecho = x => 12.1 - (x - X0) * (1.2 / (X1 - X0));

  // ---------- Massing ----------
  caja(X0, X1, 0, 3.6, 1.0, Z1, 'liso', NEGRO);          // recessed ground floor
  caja(X0, X1, 3.0, 3.6, 0, 1.0, 'liso', NEGRO);         // slab / fascia over the entrance
  caja(X0, 1.0, 0, 3.0, 0, 1.0, 'liso', NEGRO);          // left pier
  caja(10.9, X1, 0, 3.0, 0, 1.0, 'liso', NEGRO);         // right pier
  caja(X0, X1, 3.6, 10.7, 0, Z1, 'liso', NEGRO);         // upper storeys

  // Sloping crown: high on the left, falling to the right
  cuad([X0,10.7,0], [X1,10.7,0], [X1,10.9,0], [X0,12.1,0], 'liso', NEGRO);
  cuad([X0,10.7,Z1], [X1,10.7,Z1], [X1,10.9,Z1], [X0,12.1,Z1], 'liso', NEGRO);
  pano('izq', 0, Z1, 10.7, 12.1, X0, 'liso', NEGRO);
  pano('der', 0, Z1, 10.7, 10.9, X1, 'liso', NEGRO);
  cuad([X0,12.1,0], [X1,10.9,0], [X1,10.9,Z1], [X0,12.1,Z1], 'metal', 0x55595c);
  // Metal edge trim following the slope
  cuad([X0,11.92,-0.06], [X1,10.72,-0.06], [X1,11.0,-0.06], [X0,12.2,-0.06], 'metal', 0x4a4e52);
  cuad([X0,12.2,-0.06], [X1,11.0,-0.06], [X1,10.9,0.12], [X0,12.1,0.12], 'metal', 0x4a4e52);
  cuad([X0,11.92,-0.06], [X1,10.72,-0.06], [X1,10.72,0], [X0,11.92,0], 'metal', 0x4a4e52);
  caja(0.02, 0.16, 12.0, 12.2, 0, Z1, 'metal', 0x4a4e52);
  // Roof seams
  for (let i = 1; i < 10; i++) {
    const x = X0 + i * 1.27, y = alturaTecho(x);
    caja(x - 0.03, x + 0.03, y - 0.06, y + 0.05, 0.12, Z1, 'metal', 0x474b4e);
  }
  // Rooftop equipment
  caja(9.2, 10.6, 10.9, 11.95, 3.6, 5.0, 'metal', 0x8b8f90);
  caja(6.6, 7.4, 11.2, 11.95, 4.2, 5.0, 'metal', 0x9a9d9d);

  // ---------- Blind black wall with the "g" logo ----------
  for (const y of [6.2, 8.5, 10.65]) caja(X0, 3.7, y - 0.02, y + 0.02, -0.025, 0, 'liso', BORDE);
  for (const x of [1.3, 2.5]) caja(x - 0.015, x + 0.015, 6.2, 10.65, -0.02, 0, 'liso', BORDE);
  aviso('frente', 1.0, 2.8, 6.75, 8.25, -0.05, 'g', {fondo: NEGRO, tinta: 0xffffff});

  // ---------- Second storey: glazing behind a glass balcony ----------
  rejilla(0.35, 3.65, 3.75, 6.0, 2, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 0, {vidrio: VID, marco: MARCO});
  }, {margenX: 0.06, margenY: 0});
  rejilla(3.9, 11.1, 3.75, 6.0, 4, 1, (a, b, c, d) => {
    ventana('frente', a, b, c, d, 0, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.06, margenY: 0});
  caja(X0, 11.3, 3.42, 3.6, -1.1, 0, 'liso', NEGRO2);
  baranda('frente', 0.15, 11.25, 3.6, -1.05, {alto: 1.0, color: GRIS, vidrio: VIDCLARO});
  baranda('izq', -1.05, 0, 3.6, 0.18, {alto: 1.0, color: GRIS, vidrio: VIDCLARO});
  baranda('der', -1.05, 0, 3.6, 11.22, {alto: 1.0, color: GRIS, vidrio: VIDCLARO});

  // ---------- Third and fourth storeys: projecting glass showcases ----------
  const vitrina = (y0, y1, zf, xa, xb) => {
    caja(xa, xb, y0, y0 + 0.2, zf, 0, 'liso', NEGRO2);
    caja(xa, xb, y1 - 0.2, y1, zf, 0, 'liso', NEGRO2);
    caja(xa + 0.08, xb - 0.08, y0 + 0.2, y1 - 0.2, zf + 0.1, 0, 'vidrio', VID);
    const n = 5, w = (xb - xa) / n;
    for (let i = 0; i <= n; i++) {
      const x = Math.min(xb - 0.08, Math.max(xa, xa + i * w - 0.04));
      caja(x, x + 0.08, y0 + 0.2, y1 - 0.2, zf + 0.02, zf + 0.12, 'metal', MARCO);
    }
    // Steel glazing rail
    caja(xa, xb, y0 + 1.0, y0 + 1.06, zf + 0.03, zf + 0.12, 'metal', GRIS);
  };
  vitrina(6.15, 8.35, -0.9, 3.8, 11.3);
  vitrina(8.5, 10.65, -0.9, 3.8, 11.3);
  // Display graphics behind the glazing: warm-toned campaign panels
  pano('frente', 5.45, 6.7, 7.28, 8.08, -0.83, 'liso', 0x70483f);
  pano('frente', 8.45, 9.7, 7.28, 8.08, -0.83, 'liso', 0x65504a);
  pano('frente', 3.95, 5.2, 9.63, 10.38, -0.83, 'liso', 0x6d5a52);
  aviso('frente', 6.9, 11.1, 9.62, 10.4, -0.94, 'LÓPEZ', {fondo: 0x4a4644, tinta: 0xe9e6e0});

  // Right-hand strip of the upper facade
  for (const y of [3.95, 6.35, 8.7]) {
    ventana('frente', 11.6, 12.5, y, y + 1.65, 0, {vidrio: VIDOSC, marco: MARCO});
  }

  // ---------- Ground floor ----------
  // Fascia with the main sign
  caja(3.6, 12.6, 2.85, 3.42, -1.0, 0, 'liso', 0x1b1c1e);
  aviso('frente', 5.6, 12.3, 2.89, 3.39, -1.03, 'giovanni lópez', {fondo: 0x1b1c1e, tinta: 0xffffff});
  // Recessed shopfront
  ventana('frente', 1.1, 3.5, 0.3, 2.8, 1.0, {vidrio: VIDOSC, marco: MARCO, nx: 2});
  ventana('frente', 3.7, 5.7, 0.3, 2.8, 1.0, {vidrio: VIDOSC, marco: MARCO, nx: 2});
  ventana('frente', 6.0, 8.2, 0.05, 2.8, 1.0, {vidrio: VID, marco: GRIS, nx: 2});
  caja(7.0, 7.04, 0.9, 1.7, 0.88, 1.0, 'metal', 0xc4c7c8);
  caja(7.16, 7.2, 0.9, 1.7, 0.88, 1.0, 'metal', 0xc4c7c8);
  ventana('frente', 8.5, 10.8, 0.3, 2.8, 1.0, {vidrio: VIDOSC, marco: MARCO, nx: 2});
  caja(5.75, 5.95, 0, 3.0, 0.3, 1.0, 'liso', BORDE);
  caja(8.25, 8.45, 0, 3.0, 0.3, 1.0, 'liso', BORDE);
  caja(1.0, 10.9, 0, 0.08, 0.05, 1.0, 'concreto', 0x77777a);
  // Entrance soffit lights
  for (let i = 0; i < 6; i++) {
    const x = 1.9 + i * 1.6;
    caja(x, x + 0.25, 2.95, 3.0, 0.4, 0.65, 'liso', 0xfff3d6);
  }

  // Black and white chevron pillar beside the entrance
  caja(11.0, 12.5, 0, 2.85, -0.1, 0, 'liso', BLANCO);
  for (let c = 0; c < 3; c++) {
    const a = 11.0 + c * 0.5, m = a + 0.25, b = a + 0.5;
    for (let j = 0; j < 9; j++) {
      const y = 0.08 + j * 0.3;
      cuad([a,y,-0.12], [m,y+0.18,-0.12], [m,y+0.31,-0.12], [a,y+0.13,-0.12], 'liso', 0x202124);
      cuad([m,y+0.18,-0.12], [b,y,-0.12], [b,y+0.13,-0.12], [m,y+0.31,-0.12], 'liso', 0x202124);
    }
  }

  // ---------- Left side: party wall below, glazed band under the roof ----------
  pano('izq', 0, Z1, 0, 5.6, 0.08, 'concreto', 0xb9b8b3);
  rejilla(0.25, 5.8, 9.5, 11.65, 4, 1, (a, b, c, d) => {
    ventana('izq', a, b, c, d, X0, {vidrio: VIDCLARO, marco: 0x3a3e41, saliente: 0.05});
  }, {margenX: 0.04, margenY: 0});
  for (const y of [7.0, 8.3]) caja(0.07, X0, y, y + 0.04, 0, Z1, 'liso', BORDE);

  // ---------- Right side: mostly blind party wall ----------
  pano('der', 0, Z1, 0, 5.6, 12.82, 'concreto', 0x8f8e8a);
  for (const y of [6.8, 9.0]) {
    ventana('der', 3.4, 4.8, y, y + 1.1, X1, {vidrio: VIDOSC, marco: MARCO, saliente: 0.05, nx: 2});
  }
  for (const y of [6.2, 8.5]) caja(X1, 12.83, y, y + 0.04, 0, Z1, 'liso', BORDE);

  // ---------- Back ----------
  for (const y of [4.3, 6.8, 9.0]) {
    rejilla(0.8, 12.1, y, y + 1.2, 5, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, Z1, {vidrio: VIDOSC, marco: MARCO, nx: 2});
    }, {margenX: 0.35, margenY: 0});
  }
  caja(1.2, 2.2, 0, 2.2, Z1, 6.05, 'metal', 0x5b5f61);
  for (const y of [3.6, 6.2, 8.5]) caja(X0, X1, y, y + 0.05, Z1, 6.04, 'liso', BORDE);
}
