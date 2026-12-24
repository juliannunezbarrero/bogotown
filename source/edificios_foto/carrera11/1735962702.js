export const medidas = { ancho: 20.9, fondo: 35.3, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaec, BLANCO2 = 0xdcdde0, LOSA = 0x9d9a92, ALERO = 0xc4c2bd;
  const MARCO = 0x2b302d, VID = 0x59636a, VID2 = 0x4a4a48, OSC = 0x1d1f20, GRIS = 0x8d9194;
  const XI = 3.6, XD = 19.2, ZF = 1.1, ZP = 6.6;
  const C0 = 8.1, C1 = 13.7, ZC = 0.55;
  const PB = 2.9, PISO = 2.75, TOPE = 13.75;
  const sill = i => 3.9 + i * PISO;
  const HV = 1.58;

  // ribbon of panes with irregular rhythm
  const cinta = (cara, a0, a1, y0, y1, p, fr, vid) => {
    let s = 0;
    for (const f of fr) s += f;
    let a = a0;
    for (const f of fr) {
      const b = a + (a1 - a0) * f / s;
      ventana(cara, a, b, y0, y1, p, { vidrio: vid, marco: MARCO, grosor: 0.05, saliente: 0.05 });
      a = b;
    }
  };
  // dark louvred opening with vertical bars
  const persiana = (cara, a0, a1, y0, y1, p) => {
    ventana(cara, a0, a1, y0, y1, p, { vidrio: OSC, marco: MARCO, nx: 5, ny: 1, grosor: 0.05 });
  };

  // ---------- FRONT BLOCK ----------
  // recessed ground floor
  caja(XI + 0.4, XD - 0.4, 0, PB, ZF + 0.5, ZP, 'liso', BLANCO2);
  // core behind the ribbon glazing
  caja(XI + 0.15, XD - 0.15, PB, TOPE, ZF + 0.15, ZP, 'liso', 0x3a3d3c);
  // white spandrel bands
  for (let i = 0; i < 4; i++) {
    const y0 = i === 0 ? PB : sill(i - 1) + HV;
    caja(XI, XD, y0, sill(i), ZF, ZP, 'liso', BLANCO);
  }
  // projecting central panel, down to the ground
  caja(C0, C1, 0, TOPE, ZC, ZF + 0.7, 'liso', BLANCO);

  for (let i = 0; i < 4; i++) {
    const y0 = sill(i), y1 = y0 + HV;
    cinta('frente', XI + 0.17, C0, y0, y1, ZF + 0.15, [0.21, 0.1, 0.27, 0.07, 0.28, 0.07], VID);
    cinta('frente', C1, XD - 0.17, y0, y1, ZF + 0.15, [0.06, 0.28, 0.08, 0.28, 0.08, 0.22], VID);
    cinta('der', ZF + 0.17, ZP, y0, y1, XD - 0.15, [0.25, 0.22, 0.08, 0.25, 0.2], VID2);
    cinta('izq', ZF + 0.17, ZP, y0, y1, XI + 0.15, [0.26, 0.1, 0.26, 0.1, 0.28], VID);
    // glazed corner posts
    caja(XI + 0.07, XI + 0.19, y0, y1, ZF + 0.07, ZF + 0.19, 'metal', MARCO);
    caja(XD - 0.19, XD - 0.07, y0, y1, ZF + 0.07, ZF + 0.19, 'metal', MARCO);
    // horizontal slot windows of the central panel
    ventana('frente', 9.1, 11.85, y1 - 0.58, y1 - 0.03, ZC, { vidrio: VID, marco: 0x1f2322, nx: 2, ny: 1, grosor: 0.08 });
  }

  // ground floor openings
  const zb = ZF + 0.5;
  ventana('frente', 4.2, 7.0, 1.0, 2.75, zb, { vidrio: VID2, marco: MARCO, nx: 4, ny: 2 });
  persiana('frente', 7.1, 8.0, 1.0, 2.75, zb);
  persiana('frente', 13.8, 14.8, 1.0, 2.75, zb);
  ventana('frente', 14.95, 16.6, 0.05, 2.75, zb, { vidrio: VID2, marco: MARCO, nx: 2, ny: 1, grosor: 0.09 });
  ventana('frente', 16.75, 18.65, 1.0, 2.75, zb, { vidrio: VID2, marco: MARCO, nx: 3, ny: 2 });
  ventana('der', 2.0, 6.2, 1.0, 2.75, XD - 0.4, { vidrio: VID2, marco: MARCO, nx: 5, ny: 1 });
  ventana('izq', 2.0, 6.2, 1.0, 2.75, XI + 0.4, { vidrio: VID2, marco: MARCO, nx: 5, ny: 1 });

  // ---------- MIDDLE AND REAR VOLUMES ----------
  caja(XI, XD, 0, TOPE, ZP, 16.4, 'liso', BLANCO);
  caja(2.3, XD, 0, TOPE, 16.4, 20.3, 'liso', BLANCO);
  caja(0.7, XD, 0, TOPE, 20.3, 33.3, 'liso', BLANCO);
  caja(4.1, XD, 0, TOPE, 33.3, 35.0, 'liso', BLANCO);
  // taller tower on the left rear
  caja(0.15, 9.0, 0, 17.1, 20.35, 27.0, 'liso', BLANCO);
  caja(0.02, 9.25, 17.1, 17.4, 20.1, 27.25, 'concreto', LOSA);

  // ---------- SIDE WINDOWS ----------
  for (let i = 0; i < 4; i++) {
    const y0 = 3.65 + i * PISO, y1 = y0 + 1.9;
    // right side
    ventana('der', 8.1, 12.5, y0, y1, XD, { vidrio: VID2, marco: MARCO, nx: 3, ny: 2 });
    ventana('der', 12.8, 14.3, y0 + 0.3, y1, XD, { vidrio: VID2, marco: MARCO, nx: 2, ny: 1 });
    persiana('der', 14.7, 16.4, y0 + 0.3, y1, XD);
    ventana('der', 17.0, 18.6, y0 + 0.3, y1, XD, { vidrio: VID2, marco: MARCO, nx: 2, ny: 1 });
    persiana('der', 19.0, 20.4, y0 + 0.3, y1, XD);
    ventana('der', 21.8, 26.0, y0, y1, XD, { vidrio: VID2, marco: MARCO, nx: 3, ny: 2 });
    ventana('der', 27.6, 33.4, y0 + 0.3, y1, XD, { vidrio: VID2, marco: MARCO, nx: 5, ny: 1 });
    // left side
    ventana('izq', 8.0, 12.2, y0, y1, XI, { vidrio: VID, marco: MARCO, nx: 3, ny: 2 });
    ventana('izq', 12.8, 14.3, y0 + 0.3, y1, XI, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });
    persiana('izq', 14.6, 15.8, y0 + 0.3, y1, XI);
    ventana('izq', 16.9, 19.8, y0, y1, 2.3, { vidrio: VID, marco: MARCO, nx: 3, ny: 2 });
    ventana('izq', 27.6, 30.0, y0, y1, 0.7, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
    ventana('izq', 30.5, 32.8, y0, y1, 0.7, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
    // back
    rejilla(4.6, 18.8, y0 + 0.2, y1, 4, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, 35.0, { vidrio: VID2, marco: MARCO, nx: 3, ny: 1 });
    }, { margenX: 0.35, margenY: 0 });
  }
  // tower windows, one storey higher
  for (let i = 0; i < 5; i++) {
    const y0 = 3.8 + i * PISO, y1 = y0 + 1.7;
    ventana('izq', 20.8, 23.3, y0, y1, 0.15, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
    ventana('izq', 23.9, 26.5, y0, y1, 0.15, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  }
  // ground level windows on the sides and back
  for (const z of [8.2, 12.6]) {
    ventana('izq', z, z + 3, 1.0, 2.6, XI, { vidrio: VID2, marco: MARCO, nx: 3, ny: 1 });
    ventana('der', z, z + 3, 1.0, 2.6, XD, { vidrio: VID2, marco: MARCO, nx: 3, ny: 1 });
  }
  for (const z of [21.8, 28.0]) {
    ventana('der', z, z + 4, 1.0, 2.6, XD, { vidrio: VID2, marco: MARCO, nx: 4, ny: 1 });
  }
  ventana('izq', 21.2, 26.2, 1.0, 2.6, 0.15, { vidrio: VID2, marco: MARCO, nx: 5, ny: 1 });
  ventana('fondo', 6, 10, 1.0, 2.6, 35.0, { vidrio: VID2, marco: MARCO, nx: 4, ny: 1 });
  ventana('fondo', 12.5, 14, 0.05, 2.5, 35.0, { vidrio: VID2, marco: MARCO, nx: 2, ny: 1 });

  // ---------- ROOF SLAB WITH DEEP EAVES ----------
  const S0 = TOPE, S1 = TOPE + 0.42;
  caja(XI - 0.45, XD + 0.4, S0, S1, -0.3, 16.1, 'concreto', LOSA);
  caja(2.05, XD + 0.4, S0, S1, 16.1, 20.35, 'concreto', LOSA);
  caja(0.35, XD + 0.4, S0, S1, 20.35, 33.4, 'concreto', LOSA);
  caja(4.05, XD + 0.4, S0, S1, 33.4, 35.25, 'concreto', LOSA);
  // lighter painted soffit under the front eave
  caja(XI - 0.35, XD + 0.3, S0 - 0.04, S0, -0.2, ZF + 0.15, 'liso', ALERO);
  // roof finish
  techo(XI, XD, 0.2, 16.1, S1 + 0.02, 'concreto', 0x85837d);
  techo(9.3, XD, 16.1, 35.0, S1 + 0.02, 'concreto', 0x85837d);

  // roof terrace and top storey of the tower
  caja(2.3, 5.4, S1, S1 + 0.95, 18.5, 18.65, 'liso', BLANCO);
  caja(2.3, 2.45, S1, S1 + 0.95, 18.65, 20.35, 'liso', BLANCO);
  caja(5.25, 5.4, S1, S1 + 0.95, 18.65, 20.35, 'liso', BLANCO);
  ventana('frente', 0.6, 4.6, 14.75, 16.7, 20.35, { vidrio: VID, marco: MARCO, nx: 4, ny: 1 });
  ventana('frente', 5.8, 8.4, 14.75, 16.7, 20.35, { vidrio: VID, marco: MARCO, nx: 3, ny: 1 });
  ventana('der', 21.4, 25.8, 14.8, 16.5, 9.0, { vidrio: VID2, marco: MARCO, nx: 4, ny: 1 });
  ventana('fondo', 1.5, 7.5, 14.8, 16.5, 27.0, { vidrio: VID2, marco: MARCO, nx: 5, ny: 1 });

  // roof railing along the rear right edge, plant room and vents
  baranda('der', 15.5, 34.5, S1, XD, { alto: 0.8, color: GRIS, cada: 1.2 });
  caja(12.0, 15.5, S1, S1 + 2.1, 22.0, 26.0, 'liso', BLANCO2);
  caja(11.8, 15.7, S1 + 2.1, S1 + 2.28, 21.8, 26.2, 'concreto', LOSA);
  ventana('frente', 13.2, 14.2, S1 + 0.05, S1 + 1.95, 22.0, { vidrio: OSC, marco: MARCO });
  caja(10.4, 11.3, S1, S1 + 0.7, 11.0, 12.0, 'metal', GRIS);
  caja(14.2, 14.8, S1, S1 + 0.6, 14.0, 14.6, 'metal', GRIS);
  caja(4.0, 5.0, 17.4, 17.58, 22.8, 24.0, 'metal', GRIS);
}
