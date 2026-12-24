export const medidas = { ancho: 13.6, fondo: 20.8, alto: 19.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.6, ZB = 20.6, H = 2.8, B0 = 2.9, HB = 1.15;
  const BANDA = 0xa06c52, LADR = 0xb07c58, ROJO = 0x8c4240, PIEDRA = 0xc2b59b,
        BLANCO = 0xcfccc4, CONC = 0xa8a294, ALU = 0xa3a5a3, OSCURO = 0x2b2c2d,
        VID = 0x6f7d80, PISO = 0x9b6f5a;
  const CX0 = 6.3, CX1 = 7.6;   // central stone pier
  const LX0 = 0.5, RX1 = 13.1;  // inner faces of the end fins

  // ---------- main massing ----------
  caja(0.05, W - 0.05, 2.95, 14.5, 1.6, ZB, 'ladrillo', LADR);
  caja(0.05, W - 0.05, 0, 2.95, 10, ZB, 'ladrillo', LADR);
  // ground floor side walls and floor
  caja(0.05, 0.45, 0, 2.95, 0.22, 10, 'ladrillo', LADR);
  caja(13.15, W - 0.05, 0, 2.95, 0.22, 10, 'ladrillo', LADR);
  caja(12.85, 13.55, 0, 2.92, 0.2, 1.7, 'concreto', CONC);
  caja(0.05, 0.6, 0, 2.92, 0.2, 1.2, 'concreto', CONC);
  caja(0.05, W - 0.05, 0, 0.06, 0.05, 10, 'ladrillo', PISO);

  // end fins, rising above the roof as party walls
  caja(0.05, LX0, 2.95, 15.3, 0.22, 1.62, 'concreto', PIEDRA);
  caja(RX1, W - 0.05, 2.95, 15.3, 0.22, 1.62, 'concreto', PIEDRA);
  caja(0.05, 0.4, 15.3, 18.1, 0.22, 1.62, 'concreto', PIEDRA);
  caja(13.2, W - 0.05, 15.3, 18.1, 0.22, 1.62, 'concreto', PIEDRA);
  caja(0.05, 0.4, 14.5, 18.1, 1.62, 14, 'ladrillo', LADR);
  caja(13.2, W - 0.05, 14.5, 18.1, 1.62, 14, 'ladrillo', LADR);

  // painted red frame on the side walls
  for (const [a, b] of [[0, 0.06], [W - 0.06, W]]) {
    caja(a, b, 0, 18.1, 0.22, 1.5, 'liso', ROJO);
    for (let k = 0; k < 5; k++) {
      const y = B0 + k * H;
      caja(a, b, y, y + 0.45, 1.5, ZB, 'liso', ROJO);
    }
    caja(a, b, 16.9, 17.3, 1.5, 14, 'liso', ROJO);
  }

  // central pier
  caja(CX0, CX1, 2.95, 18.3, 0.22, 2.2, 'concreto', PIEDRA);

  // ---------- brick bands and slabs ----------
  for (let k = 0; k < 5; k++) {
    const y = B0 + k * H;
    caja(0, W, y, y + HB, 0, 0.2, 'ladrillo', BANDA);
    caja(0.06, W - 0.06, y, y + 0.35, 0.2, k === 0 ? 10 : 1.65, 'liso', BLANCO);
  }

  // low railing: thick weathered top rail, thin steel bars below
  const riel = (x0, x1, y, col) => {
    caja(x0, x1, y + 0.4, y + 0.53, 0.04, 0.2, 'concreto', col);
    caja(x0, x1, y + 0.19, y + 0.22, 0.1, 0.13, 'metal', OSCURO);
    const n = 4;
    for (let i = 0; i <= n; i++) {
      const x = x0 + 0.03 + (x1 - x0 - 0.06) * i / n;
      caja(x - 0.02, x + 0.02, y, y + 0.42, 0.09, 0.13, 'metal', OSCURO);
    }
  };

  // ---------- typical floors 2 to 5 ----------
  for (let k = 0; k < 4; k++) {
    const b = B0 + k * H, y0 = b + 0.36, y1 = b + H - 0.17, t = b + HB;
    // left bay: double window, stone wall, narrower window
    ventana('frente', 0.6, 3.2, y0, y1, 1.6, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
    caja(3.2, 4.4, b + 0.35, b + H, 1.15, 1.62, 'concreto', PIEDRA);
    ventana('frente', 4.45, 6.22, y0, y1, 1.6, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
    // right bay: four sliding panes
    ventana('frente', 7.68, 13.02, y0, y1, 1.6, {vidrio: VID, marco: ALU, nx: 4, ny: 1});
    riel(LX0, CX0, t, 0xaaa598);
    riel(CX1, RX1, t, 0xaaa598);
    // wall lamp on the right fin
    caja(RX1 - 0.1, RX1, b + 2.2, b + 2.45, 0.75, 0.95, 'liso', 0xe2dfd6);
  }
  // glazed balcony enclosure, 5th floor right
  {
    const t = B0 + 3 * H + HB;
    ventana('frente', CX1, RX1, t + 0.53, t + 1.5, 0.2,
      {vidrio: 0xb4c2c6, marco: 0xb9bebf, grosor: 0.04, saliente: 0.03, nx: 4, ny: 1});
  }

  // ---------- set-back top floor ----------
  caja(0.4, 13.2, 14.45, 17.3, 2.2, 16, 'concreto', PIEDRA);
  ventana('frente', 0.6, 6.2, 14.6, 16.4, 2.2, {vidrio: VID, marco: ALU, nx: 4, ny: 1});
  ventana('frente', 7.7, 13.0, 14.6, 16.4, 2.2, {vidrio: VID, marco: ALU, nx: 4, ny: 1});
  caja(0.4, CX0, 16.45, 17.4, 0.9, 2.25, 'concreto', PIEDRA);
  caja(CX1, 13.2, 16.45, 17.4, 0.9, 2.25, 'concreto', PIEDRA);
  caja(0.4, CX0, 17.4, 17.46, 0.86, 2.25, 'metal', 0x55524d);
  caja(CX1, 13.2, 17.4, 17.46, 0.86, 2.25, 'metal', 0x55524d);
  riel(0.4, CX0, 15.25, 0x4a4844);
  riel(CX1, 13.2, 15.25, 0x4a4844);
  techo(0.4, 13.2, 2.25, 16, 17.32, 'concreto', 0x8b8780);
  // rear roof parapet, stair and lift housing
  caja(0.4, 13.2, 17.3, 17.75, 15.8, 16, 'concreto', PIEDRA);
  caja(5.0, 8.6, 17.3, 18.9, 8, 11.5, 'concreto', PIEDRA);
  caja(4.9, 8.7, 18.9, 19.0, 7.9, 11.6, 'concreto', 0x8b8780);
  // rear terrace
  techo(0.05, W - 0.05, 16, ZB, 14.52, 'concreto', 0x8b8780);
  baranda('fondo', 0.1, 13.5, 14.5, 20.5, {alto: 1.0, color: OSCURO, cada: 0.4});
  ventana('fondo', 1.2, 6.0, 14.7, 16.7, 16, {vidrio: VID, marco: ALU, nx: 3, ny: 1});
  ventana('fondo', 7.6, 12.4, 14.7, 16.7, 16, {vidrio: VID, marco: ALU, nx: 3, ny: 1});

  // chimney tower head
  caja(6.2, 7.7, 18.25, 19.58, 0.12, 2.3, 'concreto', PIEDRA);
  caja(6.12, 7.78, 18.2, 18.3, 0.06, 2.36, 'concreto', 0x9d927c);
  caja(6.12, 7.78, 19.58, 19.7, 0.06, 2.36, 'concreto', 0x7d776c);
  pano('frente', 6.55, 7.35, 18.95, 19.4, 0.11, 'liso', 0x25231f);
  for (const z of [0.4, 1.35]) {
    pano('izq', z, z + 0.65, 18.95, 19.4, 6.19, 'liso', 0x25231f);
    pano('der', z, z + 0.65, 18.95, 19.4, 7.71, 'liso', 0x25231f);
  }

  // ---------- sign on the first band ----------
  aviso('frente', 8.35, 11.35, 3.52, 3.96, -0.015, 'EL TREBOL', {fondo: BANDA, tinta: 0x292726});
  aviso('frente', 7.7, 12.15, 3.02, 3.46, -0.015, 'CRA 9 No 96-62', {fondo: BANDA, tinta: 0x292726});

  // ---------- open ground floor ----------
  // lobby block with pale wall
  caja(4.7, 6.7, 0, 2.92, 2.8, 7, 'liso', 0xc9c5ba);
  caja(6.7, 6.95, 0, 2.92, 3.0, 7, 'ladrillo', 0x8a5a44);
  caja(5.02, 5.14, 1.4, 1.65, 2.76, 2.82, 'metal', OSCURO);
  caja(0.45, 4.7, 0, 2.92, 4.2, 7, 'ladrillo', 0x96644c);
  ventana('frente', 2.9, 4.5, 0.06, 2.4, 4.2, {vidrio: 0x4c585b, marco: 0x4a4a48, nx: 2, ny: 1});
  // back wall with openwork brick screen behind bars
  pano('frente', 6.95, 13.15, 0.06, 2.9, 9.97, 'liso', 0x3b3029);
  rejilla(7.1, 12.4, 1.1, 2.5, 12, 7, (a0, a1, y0, y1, i, j) => {
    if (i === 6) return;
    pano('frente', a0, a1, y0, y1, 9.94, 'ladrillo', (i + j) % 2 ? 0xc98d62 : 0x6e4732);
  }, {margenX: 0.03, margenY: 0.03});
  for (let i = 0; i < 6; i++) {
    const y = 1.1 + i * 0.28;
    caja(7.0, 12.5, y, y + 0.04, 9.85, 9.98, 'metal', OSCURO);
  }
  // ramp down to the basement
  techo(8.9, 12.75, 1.8, 8, 0.075, 'liso', 0x24211e);
  caja(8.8, 13.15, 0, 1.15, 8, 8.2, 'concreto', 0x6d6a60);
  pano('frente', 8.95, 12.7, 0.08, 0.75, 7.98, 'liso', 0x1c1a18);
  caja(12.75, 13.15, 0, 0.35, 1.7, 8, 'concreto', CONC);
  caja(8.75, 8.9, 0, 0.14, 1.8, 8, 'concreto', CONC);
  baranda('izq', 1.85, 7.95, 0.13, 8.82, {alto: 0.95, color: 0x3a3d3f, cada: 0.35});
  // round lamps on the ramp wall and ceiling duct
  for (const z of [3.2, 5.6]) caja(13.07, 13.16, 1.6, 1.85, z, z + 0.25, 'liso', 0xd8d3c4);
  caja(12.7, 12.95, 2.62, 2.91, 1.9, 9.95, 'metal', 0x9b9a94);
  // ceiling lights
  for (const x of [3, 7.8, 11]) caja(x, x + 0.25, 2.87, 2.91, 1.4, 1.65, 'liso', 0xf0ead8);

  // ---------- rear facade ----------
  for (let k = 0; k < 4; k++) {
    const b = B0 + k * H;
    caja(0.06, W - 0.06, b, b + 0.4, ZB - 0.02, ZB + 0.06, 'concreto', PIEDRA);
    rejilla(0.8, 12.8, b + 1.15, b + 2.55, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: ALU, nx: 2, ny: 1});
    }, {margenX: 0.4, margenY: 0});
  }
  caja(0.06, W - 0.06, 14.1, 14.5, ZB - 0.02, ZB + 0.06, 'concreto', PIEDRA);
  ventana('fondo', 1.5, 4.5, 1.0, 2.4, ZB, {vidrio: VID, marco: ALU, nx: 3, ny: 1});
  ventana('fondo', 9.0, 12.0, 1.0, 2.4, ZB, {vidrio: VID, marco: ALU, nx: 3, ny: 1});
}
