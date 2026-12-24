export const medidas = { ancho: 17.3, fondo: 11.9, alto: 14.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0x9c4a3b, ROJO2 = 0x843c30, CREMA = 0xd8ccb0, CREMA2 = 0xc4b799;
  const GRIS = 0x8d8a84, ZOC = 0x6f6a64, MARCO = 0xe4e2dc, OSC = 0x3b3d40, VID = 0x7f96a3;
  const X0 = 4.8, X1 = 17.2, ZF = 1.0, ZB = 11.3;
  const PB = 3.2, HP = 2.9, TOP = 11.9, PAR = 12.7;

  // Main volumes
  caja(X0, X1, 0, TOP, ZF, ZB, 'liso', CREMA);
  caja(0.15, X0, 0, 9.0, 4.7, 10.95, 'liso', CREMA);
  caja(7.9, X1, 0, TOP, ZB, 11.55, 'liso', CREMA2);

  // Red projecting volumes on the upper floors
  const cuerpos = [[X0, 9.1], [12.9, X1]];
  for (const [a, b] of cuerpos) {
    caja(a, b, PB - 0.25, PAR, 0.6, 1.3, 'liso', ROJO);
    caja(a, b, PAR, PAR + 0.12, 0.55, 1.35, 'concreto', GRIS);
  }
  // Red side walls, slightly proud of the cream volume
  caja(X0 - 0.06, X0 + 0.15, PB - 0.25, PAR, 0.6, 4.7, 'liso', ROJO);
  caja(X0 - 0.06, X0 + 0.15, 9.0, PAR, 4.7, ZB, 'liso', ROJO);
  caja(X1 - 0.15, X1 + 0.06, PB - 0.25, PAR, 0.6, ZB, 'liso', ROJO);

  // Chamfered glazed bays
  function mirador(a, b) {
    const zw = 0.6, zf = 0.14, c = 0.5;
    const banda = (y0, y1, mat, col) => {
      cuad([a, y0, zw], [a + c, y0, zf], [a + c, y1, zf], [a, y1, zw], mat, col);
      cuad([a + c, y0, zf], [b - c, y0, zf], [b - c, y1, zf], [a + c, y1, zf], mat, col);
      cuad([b - c, y0, zf], [b, y0, zw], [b, y1, zw], [b - c, y1, zf], mat, col);
    };
    const tapa = (y, col) =>
      cuad([a, y, zw], [a + c, y, zf], [b - c, y, zf], [b, y, zw], 'liso', col);
    tapa(PB, ROJO2);
    for (let i = 0; i < 3; i++) {
      const y = PB + i * HP;
      banda(y, y + 0.8, 'liso', ROJO);
      banda(y + 0.8, y + 0.88, 'metal', MARCO);
      banda(y + 0.88, y + 2.4, 'vidrio', VID);
      banda(y + 2.4, y + HP, 'liso', ROJO);
      ventana('frente', a + c, b - c, y + 0.86, y + 2.42, zf, {vidrio: VID, marco: MARCO, nx: 3, saliente: 0.04});
    }
    tapa(TOP, GRIS);
  }
  mirador(5.6, 8.4);
  mirador(13.6, 16.4);

  // Central section: ribbon windows and light spandrels
  for (let i = 0; i < 3; i++) {
    const y = PB + i * HP;
    caja(9.1, 12.9, y - 0.15, y + 0.12, 0.7, ZF, 'concreto', GRIS);
    ventana('frente', 9.35, 12.65, y + 0.95, y + 2.45, ZF, {vidrio: VID, marco: MARCO, nx: 4});
    caja(9.25, 12.75, y + 0.83, y + 0.93, 0.88, ZF, 'concreto', GRIS);
  }
  caja(9.1, 12.9, TOP - 0.1, PAR - 0.2, 0.85, 1.15, 'liso', CREMA);
  caja(9.1, 12.9, PAR - 0.2, PAR - 0.08, 0.78, 1.2, 'concreto', GRIS);

  // Ground floor
  caja(X0, 10.1, 0, 0.5, 0.92, ZF, 'concreto', ZOC);
  caja(11.9, X1, 0, 0.5, 0.92, ZF, 'concreto', ZOC);
  for (const [a, b] of [[5.4, 8.8], [13.2, 16.6]]) {
    ventana('frente', a, b, 0.95, 2.5, ZF, {vidrio: VID, marco: MARCO, nx: 4});
    caja(a - 0.1, b + 0.1, 0.83, 0.93, 0.88, ZF, 'concreto', GRIS);
    // Window security bars
    for (let k = 1; k < 14; k++) {
      const x = a + (b - a) * k / 14;
      caja(x - 0.012, x + 0.012, 0.9, 2.55, 0.9, 0.93, 'metal', MARCO);
    }
    caja(a, b, 1.7, 1.74, 0.9, ZF, 'metal', MARCO);
  }
  // Entrance
  caja(10.1, 10.3, 0, 2.75, 0.85, ZF, 'concreto', GRIS);
  caja(11.7, 11.9, 0, 2.75, 0.85, ZF, 'concreto', GRIS);
  ventana('frente', 10.3, 11.7, 0.08, 2.5, ZF, {vidrio: 0x55666e, marco: OSC, nx: 2, ny: 2});
  caja(10.3, 11.7, 0, 0.08, 0.7, ZF, 'concreto', ZOC);
  caja(9.8, 12.2, 2.65, 2.8, 0.25, ZF, 'concreto', GRIS);

  // Left side of the front body: mostly blank, with one narrow window per floor
  for (let i = 0; i < 3; i++) {
    const y = PB + i * HP;
    ventana('izq', 1.7, 2.7, y + 0.95, y + 2.35, X0 - 0.06, {vidrio: VID, marco: MARCO, ny: 2});
  }

  // Recessed left wing
  for (let i = 0; i < 3; i++) {
    const y = i === 0 ? 0 : PB + (i - 1) * HP;
    if (i === 0) {
      ventana('frente', 0.6, 1.6, 0.05, 2.3, 4.7, {vidrio: 0x55666e, marco: OSC});
      ventana('frente', 2.1, 4.2, 0.95, 2.4, 4.7, {vidrio: VID, marco: MARCO, nx: 3});
    } else {
      ventana('frente', 0.8, 4.2, y + 0.95, y + 2.4, 4.7, {vidrio: VID, marco: MARCO, nx: 4});
      caja(0.15, X0 - 0.06, y - 0.12, y + 0.1, 4.62, 4.7, 'concreto', GRIS);
    }
  }
  techo(0.15, X0, 4.7, 10.95, 9.02, 'concreto', GRIS);
  caja(0.15, X0 - 0.06, 9.0, 9.5, 4.7, 4.88, 'liso', CREMA);
  caja(0.15, 0.33, 9.0, 9.5, 4.88, 10.95, 'liso', CREMA);
  caja(0.33, X0 - 0.06, 9.0, 9.5, 10.77, 10.95, 'liso', CREMA);

  // Rear facade
  for (let i = 0; i < 4; i++) {
    const y = i === 0 ? 0 : PB + (i - 1) * HP;
    rejilla(8.3, 16.8, y + 1.0, y + 2.4, 4, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 11.55, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.35, margenY: 0});
    if (i < 3) ventana('fondo', 1.3, 3.6, y + 1.0, y + 2.4, 10.95, {vidrio: VID, marco: MARCO, nx: 2});
  }

  // Roof and parapets
  techo(X0, X1, ZF, ZB, TOP + 0.02, 'concreto', GRIS);
  caja(X0, X1, TOP, PAR, ZB - 0.2, ZB, 'liso', CREMA2);
  caja(X0 - 0.06, X0 + 0.2, PAR, PAR + 0.1, 1.35, ZB, 'concreto', GRIS);
  caja(X1 - 0.2, X1 + 0.06, PAR, PAR + 0.1, 1.35, ZB, 'concreto', GRIS);
  caja(X0 + 0.2, X1 - 0.2, PAR, PAR + 0.1, ZB - 0.22, ZB, 'concreto', GRIS);

  // Stair and water tank enclosure
  caja(9.3, 12.9, TOP, 14.5, 6.2, 9.8, 'liso', ROJO);
  caja(9.2, 13.0, 14.5, 14.65, 6.1, 9.9, 'concreto', GRIS);
  ventana('frente', 11.2, 12.5, 12.9, 14.0, 6.2, {vidrio: VID, marco: MARCO, nx: 2});
  pano('der', 7.4, 8.3, TOP + 0.05, 14.0, 12.92, 'metal', OSC);
  // Skylight
  caja(14.2, 16.0, TOP, TOP + 0.35, 6.0, 8.0, 'concreto', GRIS);
  techo(14.3, 15.9, 6.1, 7.9, TOP + 0.37, 'vidrio', VID);
}
