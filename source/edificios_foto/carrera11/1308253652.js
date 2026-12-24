export const medidas = { ancho: 28.5, fondo: 35.1, alto: 17.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9e8e6, BL2 = 0xd6d7d8, LAD = 0x9a6452, LAD2 = 0x74443a, COP = 0x8d4a3c;
  const VID = 0x2b3138, VAZ = 0x3a5478, MAR = 0x2a221f, GRIS = 0x8b8b88, PIZ = 0x59606a, VERDE = 0x4c6a35, NEG = 0x17181a;
  const X0 = 0.1, X1 = 28.4;
  const LI = 6.7, RI = 17.2;      // inner edges of the two wings
  const ZL = 0.8, ZR = 7;         // left wing front, recessed courtyard wall
  const TOP = 14.8, LOSA = 14.35;
  const pisos = [3.2, 6.1, 9.0, 11.9];
  const HV = 1.6;

  // ---------- main volumes ----------
  caja(RI, X1, 0, LOSA, 0, ZR, 'liso', BL);
  caja(X0, LI, 0, LOSA, ZL, ZR, 'liso', BL);
  caja(X0, X1, 0, LOSA, ZR, 17, 'liso', BL);
  caja(1.6, 26.9, 0, LOSA, 17, 32.5, 'liso', BL);

  // roofs
  techo(RI, X1, 0, ZR, LOSA + 0.02, 'concreto', GRIS);
  techo(X0, LI, ZL, ZR, LOSA + 0.02, 'concreto', GRIS);
  techo(X0, X1, ZR, 17, LOSA + 0.02, 'concreto', GRIS);
  techo(1.6, 26.9, 17, 32.5, LOSA + 0.02, 'concreto', GRIS);

  // parapets
  const g = 0.2;
  const par = (a, b, c, d) => caja(a, b, LOSA, TOP, c, d, 'liso', BL);
  par(RI, X1, 0, g);
  par(RI, RI + g, g, ZR);
  par(X1 - g, X1, g, 17);
  par(X0, LI, ZL, ZL + g);
  par(LI - g, LI, ZL + g, ZR);
  par(X0, X0 + g, ZL + g, 17);
  par(LI - g, 8.4, ZR, ZR + g);
  par(15.4, RI + g, ZR, ZR + g);
  par(X0 + g, 1.8, 17 - g, 17);
  par(26.7, X1 - g, 17 - g, 17);
  par(1.6, 1.8, 17, 32.5);
  par(26.7, 26.9, 17, 32.5);
  par(1.8, 26.7, 32.3, 32.5);

  // metal coping on street parapets
  caja(RI - 0.03, X1 + 0.04, TOP, TOP + 0.06, -0.05, g + 0.03, 'metal', 0x77797b);
  caja(X0 - 0.04, LI + 0.03, TOP, TOP + 0.06, ZL - 0.05, ZL + g + 0.03, 'metal', 0x77797b);

  // set-back rooftop volumes
  const atico = (a, b, c, d, h) => {
    caja(a + 0.15, b - 0.15, LOSA, 15.2, c + 0.15, d - 0.15, 'liso', 0x55595d);
    caja(a, b, 15.2, h, c, d, 'liso', BL2);
    techo(a, b, c, d, h + 0.02, 'concreto', GRIS);
  };
  atico(17.6, 25.6, 1.5, 13, 16.5);
  atico(0.9, 6.3, 3.2, 13, 16.3);
  caja(10, 17, LOSA, 16.6, 20, 26, 'liso', BL2);
  techo(10, 17, 20, 26, 16.62, 'concreto', GRIS);

  // ---------- ribbon windows ----------
  const cortes = [
    [0, 0.24, 0.34, 0.39, 0.44, 0.55, 0.86, 1],
    [0, 0.26, 0.32, 0.38, 0.43, 0.66, 0.72, 0.85, 1],
    [0, 0.17, 0.36, 0.41, 0.63, 0.69, 0.88, 1],
    [0, 0.2, 0.36, 0.41, 0.61, 0.66, 0.84, 1]
  ];
  const cinta = (cara, a, b, y, p, cs, vid) => {
    for (let k = 0; k < cs.length - 1; k++) {
      ventana(cara, a + (b - a) * cs[k], a + (b - a) * cs[k + 1], y, y + HV, p,
        { vidrio: vid, marco: MAR, grosor: 0.05, saliente: 0.05 });
    }
  };
  for (let f = 0; f < 4; f++) {
    const y = pisos[f];
    const v = f > 1 ? 0x3b4654 : VID;
    // street fronts
    cinta('frente', RI + 0.12, X1 - (f === 0 ? 0.45 : 0.12), y, 0, cortes[f], v);
    cinta('frente', X0 + 0.12, LI - 0.12, y, ZL, [0, 0.27, 0.36, 0.62, 0.71, 1], v);
    // courtyard side of each wing
    ventana('der', 1.7, 6.6, y, y + HV, LI, { vidrio: v, marco: MAR, grosor: 0.05, nx: 4 });
    ventana('izq', 3.6, 6.6, y, y + HV, RI, { vidrio: v, marco: MAR, grosor: 0.05, nx: 3 });
    // recessed walls beside the brick tower
    ventana('frente', 6.85, 8.32, y, y + HV, ZR, { vidrio: v, marco: MAR, grosor: 0.05, nx: 2 });
    ventana('frente', 15.5, 17.05, y, y + HV, ZR, { vidrio: v, marco: MAR, grosor: 0.05, nx: 3 });
    // outer sides
    ventana('der', 1.2, 5.8, y, y + HV, X1, { vidrio: v, marco: MAR, nx: 4 });
    ventana('der', 8.6, 14.6, y, y + HV, X1, { vidrio: v, marco: MAR, nx: 5 });
    ventana('izq', 8.6, 14.6, y, y + HV, X0, { vidrio: v, marco: MAR, nx: 5 });
    for (let k = 0; k < 2; k++) {
      const z = 18.6 + k * 7;
      ventana('der', z, z + 5, y, y + HV, 26.9, { vidrio: v, marco: MAR, nx: 4 });
      ventana('izq', z, z + 5, y, y + HV, 1.6, { vidrio: v, marco: MAR, nx: 4 });
    }
    // back
    rejilla(2.2, 26.3, y, y + HV, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 32.5, { vidrio: v, marco: MAR, nx: 4 });
    }, { margenX: 0.5, margenY: 0 });
  }

  // small spotlights on the right parapet
  for (const x of [21.6, 25.7]) {
    caja(x - 0.05, x + 0.05, 14.1, 14.2, -0.3, 0, 'metal', 0x55575a);
    caja(x - 0.1, x + 0.1, 14.0, 14.24, -0.48, -0.28, 'metal', 0x6a6c6e);
  }

  // ---------- projecting brick tower ----------
  const TA = 8.4, TB = 15.4, TZ = 4.5;
  caja(TA, TB, 4.95, 17.8, TZ, 10.5, 'ladrillo', LAD);
  caja(TA, TB, 4.8, 4.95, TZ, ZR, 'liso', BL);
  techo(TA, TB, TZ, 10.5, 17.82, 'concreto', GRIS);
  caja(TA, TB, 17.8, 17.87, TZ, TZ + 0.25, 'ladrillo', LAD2);

  // vertical stair window: alternating three-part bands and large panes
  const VA = 10.25, VB = 12.85;
  let yv = 6.4;
  for (let k = 0; k < 7; k++) {
    const tri = k % 2 === 0;
    const h = tri ? 1.4 : 1.25;
    ventana('frente', VA, VB, yv, yv + h, TZ, {
      vidrio: k < 3 ? 0x46505c : VAZ, marco: MAR, grosor: 0.06, saliente: 0.05, nx: tri ? 3 : 1
    });
    yv += h;
  }
  caja(VA - 0.07, VA, 6.35, yv + 0.05, TZ - 0.09, TZ, 'metal', MAR);
  caja(VB, VB + 0.07, 6.35, yv + 0.05, TZ - 0.09, TZ, 'metal', MAR);

  // sign and stone plaque
  aviso('frente', 9.6, 13.4, 5.3, 6.0, TZ - 0.03, 'El Gran Dorah', { fondo: LAD, tinta: 0xd2aa52 });
  caja(8.7, 9.9, 6.4, 7.15, TZ - 0.05, TZ, 'concreto', 0xc4a793);

  // ---------- recessed entrance ----------
  const TER = 1.9;
  caja(LI, RI, 0, TER, 3.8, ZR, 'ladrillo', LAD2);
  techo(LI, RI, 3.8, ZR, TER + 0.02, 'concreto', PIZ);
  caja(TA, TB, TER, 4.8, 6.7, ZR, 'ladrillo', LAD2);
  caja(TA + 0.15, 9.5, TER, 4.8, 5.7, 6.7, 'ladrillo', LAD2);
  caja(14.4, TB - 0.15, TER, 4.8, 5.7, 6.7, 'ladrillo', LAD2);
  ventana('frente', 9.55, 14.35, TER + 0.05, 4.7, 6.7, { vidrio: 0x1d2023, marco: 0x1c1715, nx: 6 });
  caja(11.88, 11.94, 2.7, 3.6, 6.55, 6.7, 'metal', 0xb09a5c);
  caja(12.0, 12.06, 2.7, 3.6, 6.55, 6.7, 'metal', 0xb09a5c);
  // concrete flower boxes on the terrace
  for (const x of [6.8, 7.75]) {
    caja(x, x + 0.8, TER, TER + 0.4, 4.7, 5.1, 'concreto', 0xa39c90);
    techo(x + 0.06, x + 0.74, 4.76, 5.04, TER + 0.42, 'liso', VERDE);
  }

  // ---------- access steps ----------
  const P = 0.17;
  for (let i = 0; i < 5; i++) {
    const z = -1.2 + i * 0.3;
    caja(9, 12, 0, P * (i + 1), z, 0.3, 'ladrillo', COP);
    techo(9.05, 11.95, z + 0.05, i < 4 ? z + 0.3 : 0.3, P * (i + 1) + 0.01, 'concreto', PIZ);
  }
  caja(LI, 12, 0, 0.85, 0.3, 3.8, 'ladrillo', LAD2);
  techo(LI, 12, 0.3, 3.8, 0.87, 'concreto', PIZ);
  for (let i = 0; i < 6; i++) {
    caja(7.6, 11.4, 0.85, 0.85 + 0.175 * (i + 1), 2.0 + i * 0.3, 3.8, 'ladrillo', COP);
  }

  // black sloping handrails
  const pasamano = (x, y0, z0, y1, z1) => {
    const n = 7;
    for (let k = 0; k <= n; k++) {
      const t = k / n, z = z0 + (z1 - z0) * t, y = y0 + (y1 - y0) * t;
      const r = k === 0 || k === n ? 0.035 : 0.012;
      caja(x - r, x + r, y - 0.12, y + 0.92, z - r, z + r, 'metal', NEG);
    }
    for (const h of [0.15, 0.88]) {
      cuad([x, y0 + h, z0], [x, y1 + h, z1], [x, y1 + h + 0.06, z1], [x, y0 + h + 0.06, z0], 'metal', NEG);
      cuad([x - 0.03, y0 + h + 0.06, z0], [x + 0.03, y0 + h + 0.06, z0],
        [x + 0.03, y1 + h + 0.06, z1], [x - 0.03, y1 + h + 0.06, z1], 'metal', NEG);
    }
  };
  pasamano(9.1, 0.17, -1.1, 0.85, 0.25);
  pasamano(11.85, 0.17, -1.1, 0.85, 0.25);
  pasamano(9.5, 1.02, 2.1, 1.9, 3.75);

  // ---------- brick base and planters ----------
  const jardinera = (a, b, c, d, h) => {
    caja(a, b, 0, h, c, d, 'ladrillo', LAD2);
    caja(a, b, h, h + 0.08, c, c + 0.25, 'ladrillo', COP);
    techo(a + 0.02, b - 0.02, c + 0.25, d, h + 0.03, 'liso', VERDE);
  };
  caja(RI, X1, 0, TER, -0.06, 0, 'ladrillo', LAD2);
  caja(X0, LI, 0, TER, ZL - 0.06, ZL, 'ladrillo', LAD2);
  jardinera(RI, X1, -1.4, -0.06, 1.1);
  jardinera(X0, 9, -1.4, 0.3, 0.85);
  jardinera(X0, LI, 0.3, ZL - 0.06, 0.85);
  jardinera(12, RI, -0.6, 3.8, 1.25);
  jardinera(LI, 7.6, 2.4, 3.8, 1.25);
}
