export const medidas = { ancho: 24.5, fondo: 40.9, alto: 18.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa66a4e, LAD2 = 0x9a6148, SOF = 0x4a433e, CON = 0x8f8a82;
  const MAR = 0xd9d9d4, VID = 0x8fa0a3, NEG = 0x24211f, ORO = 0xa58a4a, GRIS = 0x55585a;

  // ---------- Ground floor, recessed below the terrace slab ----------
  caja(0.3, 4.6, 0, 3.25, 1.6, 12.3, 'ladrillo', LAD2);
  caja(4.6, 24.2, 0, 3.25, 1.6, 26.2, 'ladrillo', LAD2);
  // Rear single-storey volumes, following the lot outline
  caja(4.6, 17.9, 0, 4.0, 26.2, 40.5, 'ladrillo', LAD2);
  caja(17.9, 24.2, 0, 4.0, 33.1, 40.4, 'ladrillo', LAD2);
  techo(4.7, 17.8, 26.4, 40.4, 4.02, 'concreto', CON);
  techo(17.9, 24.1, 33.2, 40.3, 4.02, 'concreto', CON);

  // ---------- Terrace slab, soffit and brick parapet ----------
  caja(0.1, 24.3, 3.25, 3.4, 0.1, 12.3, 'concreto', 0x77726b);
  caja(4.6, 24.3, 3.25, 3.4, 12.3, 26.2, 'concreto', 0x77726b);
  caja(0, 24.4, 3.4, 4.0, 0, 12.4, 'ladrillo', LAD);
  caja(4.6, 24.4, 3.4, 4.0, 12.4, 26.3, 'ladrillo', LAD);
  techo(0.25, 24.15, 0.25, 12.2, 4.02, 'concreto', 0x9b8a7c);
  techo(4.7, 24.15, 12.2, 26.1, 4.02, 'concreto', 0x9b8a7c);
  caja(0, 24.4, 4.0, 4.6, 0, 0.25, 'ladrillo', LAD);
  caja(0, 0.25, 4.0, 4.6, 0.25, 12.4, 'ladrillo', LAD);
  caja(0.25, 4.6, 4.0, 4.6, 12.15, 12.4, 'ladrillo', LAD);
  caja(24.15, 24.4, 4.0, 4.6, 0.25, 26.3, 'ladrillo', LAD);
  caja(18, 24.15, 4.0, 4.6, 26.05, 26.3, 'ladrillo', LAD);
  baranda('frente', 0.05, 24.35, 4.6, 0.12, {alto: 1.0, color: GRIS, cada: 0.2});
  baranda('izq', 0.12, 12.3, 4.6, 0.12, {alto: 1.0, color: GRIS, cada: 0.3});
  baranda('der', 0.12, 12.3, 4.6, 24.28, {alto: 1.0, color: GRIS, cada: 0.3});

  // ---------- Shopfronts ----------
  const Z = 1.6;
  // Corner cafe with corrugated fascia
  caja(0.3, 4.7, 2.55, 3.25, 1.4, Z, 'metal', 0x77787a);
  for (let i = 0; i < 22; i++) {
    pano('frente', 0.35 + i * 0.2, 0.43 + i * 0.2, 2.57, 3.23, 1.385, 'metal', 0x5d5f61);
  }
  aviso('frente', 1.5, 3.5, 2.65, 3.15, 1.36, 'TAO', {fondo: 0x55575a, tinta: 0xe0ddd5});
  ventana('frente', 0.45, 3.0, 0.45, 2.5, Z, {vidrio: 0x4a5355, marco: NEG, nx: 3, ny: 2});
  ventana('frente', 3.15, 4.5, 0.05, 2.5, Z, {vidrio: 0x3c4446, marco: NEG, nx: 2});
  ventana('izq', 1.9, 5.4, 0.45, 2.5, 0.3, {vidrio: 0x4a5355, marco: NEG, nx: 4, ny: 2});
  ventana('izq', 6.2, 9.2, 0.45, 2.5, 0.3, {vidrio: 0x4a5355, marco: NEG, nx: 3});

  // Restaurant with long black awning
  caja(4.7, 11.6, 2.5, 3.25, 1.45, Z, 'liso', NEG);
  rejilla(4.85, 11.55, 0.3, 2.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, Z, {vidrio: 0x454c4b, marco: ORO, nx: 2});
  }, {margenX: 0.06, margenY: 0});
  cuad([4.9, 2.35, 0.35], [11.5, 2.35, 0.35], [11.5, 2.95, 1.46], [4.9, 2.95, 1.46], 'liso', 0x302e2d);
  cuad([4.9, 2.17, 0.35], [11.5, 2.17, 0.35], [11.5, 2.35, 0.35], [4.9, 2.35, 0.35], 'liso', 0x262423);

  // Diana Garcia entrance
  caja(11.6, 14.1, 2.55, 3.25, 1.3, Z, 'liso', 0xb8ad98);
  aviso('frente', 11.65, 14.05, 2.6, 3.2, 1.28, 'Diana García', {fondo: 0xbdb29c, tinta: 0x3a322b});
  ventana('frente', 11.75, 13.95, 0.05, 2.5, Z, {vidrio: 0x2f3535, marco: NEG, nx: 3});
  caja(11.6, 11.72, 0, 2.55, 1.4, Z, 'metal', ORO);
  caja(13.98, 14.1, 0, 2.55, 1.4, Z, 'metal', ORO);

  // Right-hand shop
  caja(14.1, 21.0, 2.5, 3.25, 1.45, Z, 'liso', NEG);
  rejilla(14.15, 20.95, 0.3, 2.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, Z, {vidrio: 0x454c4b, marco: ORO, nx: 2});
  }, {margenX: 0.06, margenY: 0});
  cuad([14.3, 2.55, 0.7], [20.9, 2.55, 0.7], [20.9, 2.95, 1.46], [14.3, 2.95, 1.46], 'liso', 0x302e2d);

  // Glazed doors at the right end
  ventana('frente', 21.15, 24.05, 0.05, 2.45, Z, {vidrio: 0x69736f, marco: ORO, nx: 4});
  ventana('frente', 21.15, 24.05, 2.52, 3.15, Z, {vidrio: 0x59625f, marco: ORO, nx: 4});

  // ---------- Apartment tower: five storeys above the terrace ----------
  const X0 = 4.6, X1 = 18.0, XM = 11.25, ZB = 24;
  const ZI = 4.0, ZD = 4.25, ZW = 4.65, ZS = 6.2, YR = 16.9;
  caja(X0, X1, 4.0, YR, ZS, ZB, 'ladrillo', LAD);
  caja(5.0, 17.6, 4.0, YR, ZW, ZS, 'ladrillo', LAD2);
  // Central brick pier
  caja(XM, 12.45, 4.0, YR, ZD, ZW, 'ladrillo', LAD);

  const tops = [7.15, 9.7, 12.25, 14.8, 17.35];
  const H = 1.03;
  const W = 1.05, N = 0.43;
  const izqP = [W, N, W, N, N, W, N, W];
  const derP = [N, W, N, W, N, W];

  function fila(a0, a1, y0, y1, patron) {
    let suma = 0;
    for (const v of patron) suma += v;
    const k = (a1 - a0) / suma;
    let x = a0;
    for (const v of patron) {
      ventana('frente', x, x + v * k, y0, y1, ZW,
        {vidrio: VID, marco: MAR, grosor: 0.05, saliente: 0.06});
      x += v * k;
    }
  }

  for (let f = 0; f < 5; f++) {
    const t = Math.min(tops[f], YR), b = tops[f] - H;
    const piso = f === 0 ? 4.05 : tops[f - 1];
    // Projecting brick bands; the left half stands slightly forward
    caja(X0, XM, b, t, ZI, ZS, 'ladrillo', LAD);
    caja(XM, X1, b, t, ZD, ZS, 'ladrillo', LAD);
    // Dark soffit lip
    caja(X0 + 0.05, XM - 0.03, b - 0.1, b, ZI + 0.05, ZW + 0.05, 'concreto', SOF);
    caja(12.45, X1 - 0.05, b - 0.1, b, ZD + 0.05, ZW + 0.05, 'concreto', SOF);
    // Ribbon windows with alternating wide and narrow panes
    const y0 = piso + (f === 0 ? 0.3 : 0.02), y1 = b - 0.1;
    fila(5.1, 11.2, y0, y1, izqP);
    fila(12.5, 17.5, y0, y1, derP);

    // Side and rear windows (inferred)
    const s0 = f === 0 ? 4.7 : piso + 0.05, s1 = b;
    for (const c of [9.0, 14.2, 19.4]) {
      ventana('izq', c, c + 1.8, s0, s1, X0, {vidrio: VID, marco: MAR, nx: 2});
      ventana('der', c, c + 1.8, s0, s1, X1, {vidrio: VID, marco: MAR, nx: 2});
    }
    ventana('fondo', 5.4, 9.4, s0, s1, ZB, {vidrio: VID, marco: MAR, nx: 4});
    ventana('fondo', 10.6, 12.0, s0 + 0.3, s1, ZB, {vidrio: VID, marco: MAR, nx: 2});
    ventana('fondo', 13.2, 17.2, s0, s1, ZB, {vidrio: VID, marco: MAR, nx: 4});
  }

  // ---------- Roof ----------
  techo(X0 + 0.2, X1 - 0.2, 4.5, ZB - 0.2, YR + 0.02, 'concreto', CON);
  caja(X0, XM, YR, 17.5, ZI, ZI + 0.22, 'ladrillo', LAD);
  caja(XM, X1, YR, 17.35, ZD, ZD + 0.22, 'ladrillo', LAD);
  caja(X0, X0 + 0.22, YR, 17.35, ZI + 0.22, ZB, 'ladrillo', LAD);
  caja(X1 - 0.22, X1, YR, 17.35, ZD + 0.22, ZB, 'ladrillo', LAD);
  caja(X0 + 0.22, X1 - 0.22, YR, 17.35, ZB - 0.22, ZB, 'ladrillo', LAD);
  baranda('frente', X0 + 0.1, XM - 0.05, 17.5, ZI + 0.11, {alto: 0.35, color: 0x3b3d3f, cada: 1.1});
  baranda('frente', XM + 0.05, X1 - 0.6, 17.35, ZD + 0.11, {alto: 0.4, color: 0x3b3d3f, cada: 1.1});
  baranda('izq', 6.8, ZB - 0.1, 17.35, X0 + 0.11, {alto: 0.4, color: 0x3b3d3f, cada: 1.5});
  // Brick chimney at the left corner
  caja(X0, X0 + 0.95, YR, 18.35, 5.4, 6.6, 'ladrillo', LAD);
  caja(X0 + 0.15, X0 + 0.8, 18.35, 18.45, 5.55, 6.45, 'concreto', SOF);
  // Stair and lift housing, set back from the street
  caja(9.6, 13.4, YR, 18.75, 14, 18.5, 'ladrillo', LAD2);
  caja(9.5, 13.5, 18.75, 18.9, 13.9, 18.6, 'concreto', CON);
  pano('frente', 10.2, 11.1, YR + 0.03, 18.6, 13.98, 'metal', GRIS);

  // ---------- Rear and side openings of the low volumes (inferred) ----------
  for (let i = 0; i < 3; i++) {
    ventana('fondo', 6 + i * 4, 8.2 + i * 4, 1.0, 2.6, 40.5, {vidrio: VID, marco: MAR, nx: 2});
    ventana('izq', 28 + i * 4, 30 + i * 4, 1.0, 2.6, 4.6, {vidrio: VID, marco: MAR, nx: 2});
  }
  pano('fondo', 19.2, 22.6, 0.02, 2.7, 40.42, 'metal', GRIS);
}
