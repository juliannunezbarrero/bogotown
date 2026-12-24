export const medidas = { ancho: 34, fondo: 13, alto: 41.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 34, FH = 2.45, N = 16;
  const BRICK = 0xa8593c, GREY = 0xacb3b5, NOTCH = 0x929d9e, JOINT = 0x7b8586;
  const FRAME = 0xd3d7d8, DARK = 0x3d474e, BLIND = 0xc3c9ca, COPING = 0x54403a, RAIL = 0xc2c7c9;
  const TOPG = 39.8, TOPB = 40.4, ROOF = 39.2;
  const alta = f => f === 4 || f === 5 || f === 8 || f === 9 || f === 12 || f === 13 || f === 16;

  // Flat, cheap window for the side and rear walls
  function simple(cara, a0, a1, y0, y1, p, d, partida){
    pano(cara, a0, a1, y0, y1, p + d * 0.02, 'metal', FRAME);
    if (partida) {
      const m = (a0 + a1) / 2;
      pano(cara, a0 + 0.06, m - 0.03, y0 + 0.06, y1 - 0.06, p + d * 0.04, 'vidrio', DARK);
      pano(cara, m + 0.03, a1 - 0.06, y0 + 0.06, y1 - 0.06, p + d * 0.04, 'vidrio', DARK);
    } else {
      pano(cara, a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.05, p + d * 0.04, 'vidrio', DARK);
    }
  }

  // Main facade window: normal, tall (with transom) or barred
  function vent(a0, a1, f, p, tall, h){
    const yb = (f - 1) * FH;
    const y0 = yb + (tall ? 0.27 : 0.85);
    const y1 = yb + (tall ? 2.25 : (f === 1 ? 2.05 : 2.15));
    const m = (a0 + a1) / 2;
    const tr = y0 + 0.62;
    ventana('frente', a0, a1, y0, y1, p, { vidrio: DARK, marco: FRAME });
    // blinds, seen as a paler tint of the glass
    if (h < 6) {
      const base = tall ? tr : y0 + 0.07;
      const low = h < 3 ? base : base + (y1 - base) * 0.45;
      pano('frente', a0 + 0.07, a1 - 0.07, low, y1 - 0.07, p - 0.04, 'vidrio', BLIND);
    }
    pano('frente', m - 0.025, m + 0.025, tall ? tr : y0 + 0.05, y1 - 0.05, p - 0.052, 'metal', FRAME);
    if (tall) pano('frente', a0 + 0.05, a1 - 0.05, tr - 0.035, tr + 0.035, p - 0.054, 'metal', FRAME);
    if (f <= 2) {
      for (let k = 1; k <= 4; k++) {
        const y = y0 + (y1 - y0) * k / 5;
        pano('frente', a0 + 0.04, a1 - 0.04, y - 0.018, y + 0.018, p - 0.057, 'metal', 0x4b5154);
      }
    }
  }

  // Recessed balcony with horizontal metal rails
  function balcon(a0, a1, f, p, h){
    const yb = (f - 1) * FH, y0 = yb + 0.15;
    pano('frente', a0, a1, y0, yb + 2.3, 1.385, 'liso', 0xcfd1ce);
    ventana('frente', a0 + 0.08, a1 - 0.35, y0 + 0.02, yb + 2.12, 1.38, { vidrio: h < 4 ? 0x7d878a : DARK, marco: 0x9da3a5 });
    caja(a0, a1, y0 + 0.92, y0 + 0.98, p + 0.03, p + 0.09, 'metal', RAIL);
    for (let k = 0; k < 4; k++) {
      const y = y0 + 0.14 + k * 0.2;
      pano('frente', a0, a1, y, y + 0.035, p + 0.05, 'metal', RAIL);
    }
    for (let k = 0; k < 3; k++) {
      const x = a0 + 0.03 + (a1 - a0 - 0.1) * k / 2;
      pano('frente', x, x + 0.04, y0, y0 + 0.94, p + 0.045, 'metal', RAIL);
    }
  }

  // Solid wall between the balcony openings of one column
  function rellenos(a0, a1, p, top, mat, col){
    let y = 0;
    for (let f = 1; f <= N; f++) {
      if (!alta(f)) continue;
      const yb = (f - 1) * FH;
      caja(a0, a1, y, yb + 0.15, p, 1.4, mat, col);
      y = yb + 2.3;
    }
    caja(a0, a1, y, top, p, 1.4, mat, col);
  }

  // Central connecting body, set back at front and rear
  caja(15.5, 18.5, 0, ROOF, 3.2, 10.2, 'concreto', NOTCH);
  techo(15.5, 18.5, 3.2, 10.2, ROOF + 0.02, 'concreto', 0x858987);

  // Two mirrored halves
  for (let s = 0; s < 2; s++) {
    const X = (a, b) => s ? [W - b, W - a] : [a, b];
    const bx = (a, b, y0, y1, z0, z1, mat, col) => {
      const r = X(a, b);
      caja(r[0], r[1], y0, y1, z0, z1, mat, col);
    };

    // Main mass and roof
    bx(0.3, 15.5, 0, ROOF, 1.4, 12.6, 'concreto', GREY);
    let r = X(0.5, 15.3);
    techo(r[0], r[1], 1.4, 12.4, ROOF + 0.02, 'concreto', 0x858987);

    // Front layer: grey strips and projecting brick bands
    bx(0.3, 1.9, 0, TOPG, 0.3, 1.4, 'concreto', GREY);
    bx(6.5, 8.3, 0, TOPG, 0.3, 1.4, 'concreto', GREY);
    bx(8.3, 13.3, 0, TOPB, 0, 1.4, 'ladrillo', BRICK);
    bx(1.9, 2.5, 0, TOPB, 0, 1.4, 'ladrillo', BRICK);
    bx(3.85, 6.5, 0, TOPB, 0, 1.4, 'ladrillo', BRICK);
    bx(13.3, 13.6, 0, TOPG, 0.3, 1.4, 'concreto', GREY);
    bx(14.95, 15.5, 0, TOPG, 0.3, 1.4, 'concreto', GREY);
    r = X(2.5, 3.85);
    rellenos(r[0], r[1], 0, TOPB, 'ladrillo', BRICK);
    r = X(13.6, 14.95);
    rellenos(r[0], r[1], 0.3, TOPG, 'concreto', GREY);

    // Dark copings
    bx(1.86, 6.54, TOPB, TOPB + 0.12, -0.05, 1.45, 'concreto', COPING);
    bx(8.26, 13.34, TOPB, TOPB + 0.12, -0.05, 1.45, 'concreto', COPING);

    // Side, rear and notch parapets
    bx(0.3, 0.5, ROOF, TOPG, 1.4, 12.6, 'concreto', GREY);
    bx(0.5, 15.5, ROOF, TOPG, 12.4, 12.6, 'concreto', GREY);
    bx(15.3, 15.5, ROOF, TOPG, 1.4, 12.4, 'concreto', GREY);

    // Rear brick bands
    bx(1.9, 6.5, 0, TOPB, 12.6, 12.9, 'ladrillo', BRICK);
    bx(8.3, 13.3, 0, TOPB, 12.6, 12.9, 'ladrillo', BRICK);

    // Side brick bands; the central one rises as the roof housing
    bx(0.1, 0.3, 0, TOPB, 1.8, 2.9, 'ladrillo', BRICK);
    bx(0.1, 0.3, 0, TOPB, 10.1, 11.2, 'ladrillo', BRICK);
    bx(0.3, 0.6, ROOF, TOPB, 1.8, 2.9, 'ladrillo', BRICK);
    bx(0.3, 0.6, ROOF, TOPB, 10.1, 11.2, 'ladrillo', BRICK);
    bx(0.1, 0.3, 0, 41.45, 5.0, 7.9, 'ladrillo', BRICK);
    bx(0.3, 3.6, ROOF, 41.45, 5.0, 7.9, 'ladrillo', BRICK);
    bx(0.06, 3.65, 41.45, 41.6, 4.95, 7.95, 'concreto', COPING);

    const lado = s ? 'der' : 'izq';
    const d = s ? 1 : -1;
    const xg = s ? W - 0.3 : 0.3;
    const xb = s ? W - 0.1 : 0.1;
    const inner = s ? 'izq' : 'der';
    const xi = s ? 18.5 - 0.012 : 15.5 + 0.012;

    for (let f = 1; f <= N; f++) {
      const yb = (f - 1) * FH;
      const t = alta(f);
      const hs = c => (f * 7 + c * 5 + s * 3 + f * c) % 10;

      // Main facade, seven bays per half
      r = X(0.5, 1.6);
      vent(r[0], r[1], f, 0.3, false, hs(0));
      r = X(2.5, 3.85);
      if (t) balcon(r[0], r[1], f, 0, hs(1));
      else vent(r[0], r[1], f, 0, false, hs(1));
      r = X(4.65, 5.95);
      vent(r[0], r[1], f, 0, t, hs(2));
      r = X(6.75, 8.05);
      vent(r[0], r[1], f, 0.3, false, hs(3));
      r = X(8.95, 10.25);
      vent(r[0], r[1], f, 0, t, hs(4));
      r = X(11.3, 12.6);
      vent(r[0], r[1], f, 0, t, hs(5));
      r = X(13.6, 14.95);
      if (t) balcon(r[0], r[1], f, 0.3, hs(6));
      else vent(r[0], r[1], f, 0.3, false, hs(6));

      // Rear facade, inferred with the same rhythm
      const atras = [[0.6, 1.6, 12.6], [2.5, 3.8, 12.9], [4.65, 5.95, 12.9],
        [6.75, 8.05, 12.6], [8.95, 10.25, 12.9], [11.3, 12.6, 12.9], [13.7, 15.0, 12.6]];
      for (let c = 0; c < atras.length; c++) {
        const q = atras[c];
        r = X(q[0], q[1]);
        const big = t && (c === 2 || c === 4 || c === 5);
        simple('fondo', r[0], r[1], yb + (big ? 0.3 : 0.85), yb + 2.15, q[2], 1, c !== 0);
      }

      // Side facade: grey-wall windows and small brick-wall windows alternate
      if (t) {
        simple(lado, 4.15, 4.85, yb + 0.85, yb + 2.1, xg, d, true);
        simple(lado, 8.05, 8.75, yb + 0.85, yb + 2.1, xg, d, true);
      } else {
        simple(lado, 5.65, 6.1, yb + 1.3, yb + 1.95, xb, d, false);
        simple(lado, 6.8, 7.25, yb + 1.3, yb + 1.95, xb, d, false);
      }

      // Concrete construction joints
      if (f > 1) {
        const tramos = [[0.3, 1.8], [2.9, 5.0], [7.9, 10.1], [11.2, 12.6]];
        for (const q of tramos) {
          pano(lado, q[0], q[1], yb - 0.02, yb + 0.02, xg + d * 0.012, 'liso', JOINT);
        }
        pano(inner, 0.3, 3.2, yb - 0.02, yb + 0.02, xi, 'liso', JOINT);
        r = X(0.3, 1.9);
        pano('frente', r[0], r[1], yb - 0.015, yb + 0.015, 0.288, 'liso', 0x929a9c);
        r = X(6.5, 8.3);
        pano('frente', r[0], r[1], yb - 0.015, yb + 0.015, 0.288, 'liso', 0x929a9c);
      }
    }
  }

  // Joints on the recessed central wall, front and rear
  for (let f = 2; f <= N; f++) {
    const y = (f - 1) * FH;
    pano('frente', 15.5, 18.5, y - 0.02, y + 0.02, 3.188, 'liso', JOINT);
    pano('fondo', 15.5, 18.5, y - 0.02, y + 0.02, 10.212, 'liso', JOINT);
  }
}
