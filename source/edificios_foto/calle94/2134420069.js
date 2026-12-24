export const medidas = { ancho: 19, fondo: 11.4, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaea, PIZARRA = 0x5b6068, PIZARRA_OSC = 0x464a51;
  const PIEDRA = 0xa89c86, REMATE = 0xbdb4a2, VIDRIO = 0x27313a, MARCO = 0x24272b;
  const CUBIERTA = 0x5f6265, GRIS = 0xc9cbcb;
  const F = 11.3;        // back wall plane
  const XC = 9.6;        // right end of the two-storey house
  const ZF = 2.1;        // white facade plane
  const ZP = 1.6;        // slate frame plane

  // Lot base and raised front garden
  caja(0, 19, 0, 0.12, 0, 11.4, 'concreto', 0x9a978f);
  caja(0, 19, 0.12, 0.6, 0.3, 3.1, 'liso', 0x56683a);

  // Front stone wall with capping
  caja(0, 19, 0, 1.15, 0.05, 0.35, 'ladrillo', PIEDRA);
  caja(0, 19, 1.15, 1.25, 0, 0.42, 'concreto', REMATE);
  for (let i = 1; i < 6; i++) {
    const x = i * 19 / 6;
    pano('frente', x - 0.02, x + 0.02, 0, 1.15, 0.04, 'liso', 0x7d7464);
  }

  // Clipped hedge behind the wall
  const verdes = [0x3f5230, 0x4a5d38, 0x374a2b, 0x526440];
  for (let i = 0; i < 38; i++) {
    const h = 1.72 + 0.09 * ((i * 7) % 4);
    const d = 0.04 * ((i * 5) % 3);
    caja(i * 0.5, (i + 1) * 0.5, 0.6, h, 0.45 - d, 1.12 + d, 'liso', verdes[(i * 3) % 4]);
  }

  // Two-storey house: white main volume
  caja(0, XC, 0, 6.45, ZF, F, 'liso', BLANCO);

  // Slate frame: tall pier on the right and deep band across the top
  caja(7.7, XC, 0, 6.45, ZP, 3.0, 'ladrillo', PIZARRA);
  caja(0, XC, 6.45, 8.4, ZP, 3.0, 'ladrillo', PIZARRA);
  cuad([0, 6.45, ZP], [7.7, 6.45, ZP], [7.7, 6.45, ZF], [0, 6.45, ZF], 'liso', PIZARRA_OSC);
  caja(0, XC, 8.4, 8.48, ZP - 0.04, 3.04, 'metal', PIZARRA_OSC);

  // Roof falling toward the back, with white side walls
  inclinado(0, XC, 8.05, 3.0, 6.75, F, 'concreto', CUBIERTA);
  cuad([XC, 6.45, 3.0], [XC, 6.45, F], [XC, 6.75, F], [XC, 8.05, 3.0], 'liso', BLANCO);
  cuad([0, 6.45, 3.0], [0, 6.45, F], [0, 6.75, F], [0, 8.05, 3.0], 'liso', BLANCO);
  pano('fondo', 0, XC, 6.45, 6.75, F, 'liso', BLANCO);
  // Dark flashing along the sloping edges
  for (const x of [0, XC - 0.12]) {
    inclinado(x, x + 0.12, 8.12, 3.0, 6.82, F, 'metal', PIZARRA_OSC);
    const e = x === 0 ? 0 : XC;
    cuad([e, 7.93, 3.0], [e, 6.63, F], [e, 6.82, F], [e, 8.12, 3.0], 'metal', PIZARRA_OSC);
  }
  // Roof seams
  for (let i = 1; i < 12; i++) {
    const x = i * 0.8;
    inclinado(x - 0.025, x + 0.025, 8.07, 3.0, 6.77, F, 'metal', 0x4c4f52);
  }

  // High ribbon window directly below the slate band
  rejilla(0.15, 6.3, 5.65, 6.42, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZF, { vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.05 });
  }, { margenX: 0.02, margenY: 0 });

  // Vertical stair window: dark panes separated by white spandrels
  const tramos = [[4.75, 6.42], [3.5, 4.4], [2.45, 3.12], [0.75, 2.2]];
  for (const [y0, y1] of tramos) {
    ventana('frente', 6.42, 7.67, y0, y1, ZF, { vidrio: 0x1d242b, marco: MARCO, grosor: 0.06, saliente: 0.05 });
  }
  // Fine joint between the stair strip and the white panel
  pano('frente', 6.35, 6.38, 0.6, 5.65, ZF - 0.01, 'liso', 0xb5b8ba);

  // Wide ground-floor glazing, partly hidden by the hedge
  ventana('frente', 0.3, 6.15, 0.75, 2.75, ZF, {
    vidrio: 0x8fa0a6, marco: 0xd5d8d8, grosor: 0.06, saliente: 0.05, nx: 6, ny: 1
  });
  caja(0.2, 6.25, 2.75, 2.85, ZF - 0.12, ZF, 'liso', 0xd9dbdb);

  // Lower right volume behind the tall blank white wall
  caja(XC, 19, 0, 4.9, 3.2, F, 'liso', GRIS);
  caja(XC, 19, 0, 5.3, 2.95, 3.2, 'liso', BLANCO);
  caja(XC, 19, 5.3, 5.37, 2.9, 3.25, 'concreto', 0xb9bbba);
  caja(18.8, 19, 4.9, 5.25, 3.2, F, 'liso', GRIS);
  caja(XC, 18.8, 4.9, 5.25, F - 0.2, F, 'liso', GRIS);
  techo(XC, 18.8, 3.2, F - 0.2, 4.93, 'concreto', 0x85878a);
  // Skylights on the low roof
  for (let i = 0; i < 2; i++) {
    const x = 11.6 + i * 3.6;
    caja(x, x + 1.6, 4.9, 5.12, 6.2, 7.6, 'metal', 0x777b7e);
    techo(x + 0.1, x + 1.5, 6.3, 7.5, 5.14, 'vidrio', 0x52646e);
  }

  // Inferred back elevation
  rejilla(0.5, 9.1, 3.7, 5.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, F, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }, { margenX: 0.2, margenY: 0.1 });
  rejilla(0.5, 9.1, 0.5, 2.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, F, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }, { margenX: 0.2, margenY: 0.1 });
  rejilla(10.0, 18.6, 3.1, 4.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, F, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }, { margenX: 0.12, margenY: 0.05 });
  pano('fondo', 13.6, 14.6, 0.12, 2.3, F + 0.02, 'metal', 0x555a5e);
}
