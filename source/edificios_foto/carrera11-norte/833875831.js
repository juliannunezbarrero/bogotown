export const medidas = { ancho: 18.2, fondo: 22.2, alto: 18.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0x96604f, BRICK_D = 0x82503f, BASE = 0xa0614e, STONE = 0xa9a196, SOFFIT = 0x8d877c;
  const FRAME = 0xd6d7d4, GLASS = 0xaab6bc, GLASS_D = 0x59646a, STEEL = 0xb4b7b9;
  const RED = 0x742428, RED_L = 0x96413f, GRANITE = 0xa79f92, DARK = 0x1d1c1c;
  const X0 = 0.1, X1 = 18.2, SOF = 4.7, ROOF = 16.3, TOP = 16.8;
  const SILL = 6.05, WH = 1.5, PITCH = 2.75;

  // ---------- Main volumes ----------
  caja(X0, X1, SOF, ROOF, 0.35, 9.5, 'ladrillo', BRICK);
  caja(X0, X1, 0, SOF, 1.5, 9.5, 'ladrillo', BASE);
  caja(5.3, 13.2, 0, ROOF, 9.5, 12.5, 'ladrillo', BRICK);
  caja(0.3, X1, 0, ROOF, 12.5, 22.0, 'ladrillo', BRICK);

  // underside of the projecting upper floors
  cuad([X0, SOF, 0], [X1, SOF, 0], [X1, SOF, 1.5], [X0, SOF, 1.5], 'concreto', SOFFIT);

  // ---------- Upper facade: brick frame, bands and window strips ----------
  caja(X0, 1.1, SOF, TOP, 0, 0.35, 'ladrillo', BRICK);
  caja(17.1, X1, SOF, TOP, 0, 0.35, 'ladrillo', BRICK);
  const bands = [[SOF, SILL]];
  for (let f = 0; f < 3; f++) bands.push([SILL + WH + f * PITCH, SILL + (f + 1) * PITCH]);
  bands.push([SILL + WH + 3 * PITCH, TOP]);
  for (const [b0, b1] of bands) {
    caja(1.1, 17.1, b0, b1, 0.08, 0.35, 'ladrillo', BRICK);
    pano('frente', 1.1, 17.1, b0, b0 + 0.2, 0.07, 'ladrillo', BRICK_D);
    pano('frente', 1.1, 17.1, b1 - 0.2, b1, 0.07, 'ladrillo', BRICK_D);
    cuad([1.1, b0, 0.08], [17.1, b0, 0.08], [17.1, b0, 0.35], [1.1, b0, 0.35], 'concreto', SOFFIT);
  }

  const bays = [[1.1, 4.1], [4.3, 7.5], [7.72, 10.5], [10.75, 13.55], [13.8, 17.1]];
  const cas = 0.34;
  for (let f = 0; f < 4; f++) {
    const y0 = SILL + f * PITCH, y1 = y0 + WH;
    for (let b = 0; b < 5; b++) {
      const [a, c] = bays[b];
      ventana('frente', a, a + cas, y0, y1, 0.35, { vidrio: GLASS_D, marco: FRAME, grosor: 0.05, saliente: 0.07 });
      ventana('frente', a + cas, c - cas, y0, y1, 0.35, { vidrio: GLASS, marco: FRAME, grosor: 0.05, saliente: 0.05 });
      ventana('frente', c - cas, c, y0, y1, 0.35, { vidrio: GLASS_D, marco: FRAME, grosor: 0.05, saliente: 0.07 });
      if (b < 4) caja(c, bays[b + 1][0], y0, y1, 0.22, 0.35, 'concreto', 0xb9b5ac);
    }
    caja(1.1, 17.1, y0, y0 + 0.04, 0.06, 0.35, 'metal', 0xb9b8b2);
  }

  // building name, on the brick band over the entrance
  aviso('frente', 8.7, 10.45, 5.3, 5.62, 0.05, 'CALANDA', { fondo: BRICK, tinta: 0xeeeeea });
  aviso('frente', 8.85, 10.3, 5.1, 5.28, 0.05, 'CRA. 11 118-46', { fondo: BRICK, tinta: 0xe4e4e0 });

  // ---------- Ground floor: raised brick base ----------
  caja(X0, 4.2, 0, 3.0, 1.0, 1.5, 'ladrillo', BASE);
  caja(4.2, 7.4, 1.5, 3.0, 1.0, 1.5, 'ladrillo', BASE);
  caja(7.4, 8.7, 0, 3.0, 1.0, 1.5, 'ladrillo', BASE);
  caja(10.95, X1, 0, 3.0, 1.0, 1.5, 'ladrillo', BASE);
  cuad([4.2, 1.5, 1.0], [7.4, 1.5, 1.0], [7.4, 1.5, 1.5], [4.2, 1.5, 1.5], 'concreto', SOFFIT);
  pano('frente', X0, 8.7, 2.8, 3.0, 0.985, 'ladrillo', BRICK_D);
  pano('frente', 10.95, X1, 2.8, 3.0, 0.985, 'ladrillo', BRICK_D);

  // speckled stone wall holding the ground floor windows
  caja(X0, 8.7, 3.0, SOF, 1.12, 1.5, 'concreto', STONE);
  caja(10.95, X1, 3.0, SOF, 1.12, 1.5, 'concreto', STONE);

  // garage gate with vertical white slats
  pano('frente', 4.2, 7.4, 0, 1.5, 1.46, 'metal', 0x8f9294);
  for (let i = 0; i < 20; i++) {
    const x = 4.22 + i * 0.159;
    caja(x, x + 0.11, 0, 1.46, 1.4, 1.48, 'metal', 0xdfe1e1);
  }
  caja(4.2, 7.4, 0.68, 0.75, 1.38, 1.46, 'metal', 0xcfd2d2);
  pano('frente', 6.0, 6.5, 1.52, 1.64, 0.98, 'liso', 0x4a3515);
  caja(5.45, 5.9, 1.98, 2.1, 0.78, 1.0, 'metal', 0x35302c);

  // narrow basement vents
  for (const x of [1.15, 2.35, 11.6, 12.8]) {
    pano('frente', x, x + 0.19, 0.6, 1.42, 0.985, 'liso', DARK);
    caja(x + 0.08, x + 0.11, 0.6, 1.42, 0.96, 1.0, 'metal', 0x3a3532);
  }
  // air conditioning unit
  caja(2.15, 2.75, 0, 0.85, 0.7, 1.0, 'metal', 0xd2d2cc);
  pano('frente', 2.22, 2.58, 0.4, 0.78, 0.685, 'liso', 0x3c4344);

  // ground floor windows
  const W0 = 3.0, W1 = 4.6, P = 1.12;
  const gw = (a, b, g, l, r) => {
    const o = { vidrio: g, marco: FRAME, grosor: 0.06, saliente: 0.06 };
    if (l) ventana('frente', a, a + l, W0, W1, P, o);
    ventana('frente', a + l, b - r, W0, W1, P, o);
    if (r) ventana('frente', b - r, b, W0, W1, P, o);
  };
  gw(0.3, 2.7, 0x707674, 0, 0.35);
  gw(2.85, 3.95, 0x707674, 0, 0);
  gw(4.3, 5.55, 0x707674, 0.3, 0);
  gw(5.75, 8.3, 0x6d8794, 0.3, 0.3);
  gw(11.05, 13.85, 0x737b79, 0.3, 0.3);
  gw(14.1, 17.5, 0x737b79, 0.35, 0.35);

  // rectangular security bars (left windows)
  const bars = (a, b) => {
    const n = Math.round((b - a) / 0.17);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      pano('frente', x - 0.009, x + 0.009, W0 + 0.06, W1 - 0.06, P - 0.045, 'metal', 0xbfc1bd);
    }
    for (let j = 1; j < 5; j++) {
      const y = W0 + (W1 - W0) * j / 5;
      pano('frente', a + 0.05, b - 0.05, y - 0.009, y + 0.009, P - 0.047, 'metal', 0xbfc1bd);
    }
  };
  bars(0.3, 2.35); bars(2.85, 3.95); bars(4.6, 5.55);
  // horizontal blinds
  for (let j = 1; j < 13; j++) {
    const y = W0 + 0.05 + j * 0.115;
    pano('frente', 6.12, 7.93, y, y + 0.015, P - 0.045, 'liso', 0x8fa6b0);
  }

  // diamond lattice (right windows)
  const lattice = (a, b) => {
    const y0 = W0 + 0.05, y1 = W1 - 0.05, h = y1 - y0, run = h / 1.6, t = 0.011, z = P - 0.047;
    const n = Math.ceil((b - a + run) / 0.34);
    for (let i = 1; i < n; i++) {
      const s = a - run + i * 0.34;
      const u0 = Math.max(a, s), u1 = Math.min(b, s + run);
      if (u1 - u0 < 0.06) continue;
      const v0 = (u0 - s) * 1.6, v1 = (u1 - s) * 1.6;
      cuad([u0 - t, y0 + v0, z], [u0 + t, y0 + v0, z], [u1 + t, y0 + v1, z], [u1 - t, y0 + v1, z], 'metal', 0xdadcd8);
      cuad([u0 - t, y1 - v0, z], [u0 + t, y1 - v0, z], [u1 + t, y1 - v1, z], [u1 - t, y1 - v1, z], 'metal', 0xdadcd8);
    }
  };
  lattice(11.4, 13.5); lattice(14.5, 17.1);
  bars(11.07, 11.33); bars(13.57, 13.83); bars(14.12, 14.43); bars(17.17, 17.48);

  // ---------- Entrance ----------
  caja(8.7, 9.2, 2.1, SOF, 1.2, 1.5, 'concreto', STONE);
  caja(10.3, 10.95, 2.1, SOF, 1.2, 1.5, 'concreto', STONE);
  caja(9.2, 10.3, 4.45, SOF, 1.25, 1.5, 'concreto', STONE);
  ventana('frente', 9.2, 10.3, 2.1, 3.55, 1.49, { vidrio: 0x2a3033, marco: 0x8d9092, grosor: 0.06, saliente: 0.05 });
  ventana('frente', 9.2, 10.3, 3.55, 4.45, 1.49, { vidrio: 0x2a3033, marco: 0x8d9092, grosor: 0.06, saliente: 0.05 });
  caja(10.1, 10.14, 2.8, 3.4, 1.38, 1.49, 'metal', 0xd0d2d2);
  caja(9.02, 9.12, 3.2, 3.4, 1.16, 1.2, 'liso', 0x2b2b2b);
  pano('frente', 8.42, 8.65, 4.42, 4.55, 1.1, 'liso', 0x1f7a55);

  // ---------- Front stairs ----------
  const N = 12, RISE = 2.1 / N, ZS = -1.45, RUN = 0.213;
  for (let i = 0; i < N; i++) {
    const z = ZS + i * RUN, y = (i + 1) * RISE;
    const yb = i * RISE;
    caja(8.2, 10.7, yb, y, z, 1.5, 'liso', RED);
    pano('frente', 8.2, 10.7, y - 0.04, y, z - 0.008, 'liso', RED_L);
    const zEnd = 1.0;
    caja(7.85, 8.2, yb, y + 0.1, z, zEnd, 'concreto', GRANITE);
    caja(10.7, 11.05, yb, y + 0.1, z, zEnd, 'concreto', GRANITE);
  }

  // stair handrails
  const zA = ZS + 0.1, zB = ZS + 11 * RUN;
  const yA = RISE + 0.1, yB = 2.2;
  const rail = (x, h, w) => {
    cuad([x, yA + h, zA], [x, yA + h + w, zA], [x, yB + h + w, zB], [x, yB + h, zB], 'metal', STEEL);
    cuad([x - w / 2, yA + h + w, zA], [x + w / 2, yA + h + w, zA], [x + w / 2, yB + h + w, zB], [x - w / 2, yB + h + w, zB], 'metal', STEEL);
  };
  for (const x of [8.02, 10.88]) {
    rail(x, 0.9, 0.06);
    rail(x, 0.6, 0.03);
    rail(x, 0.3, 0.03);
    for (let k = 0; k < 5; k++) {
      const t = k / 4, z = zA + (zB - zA) * t, y = yA + (yB - yA) * t;
      caja(x - 0.022, x + 0.022, Math.max(0, y - 0.25), y + 0.93, z - 0.022, z + 0.022, 'metal', STEEL);
    }
  }

  // ---------- Courtyards and rear facade ----------
  const levels = [3.0];
  for (let f = 0; f < 4; f++) levels.push(SILL + f * PITCH);
  const oR = { vidrio: 0x8f9ca3, marco: FRAME, grosor: 0.06, saliente: 0.05, nx: 3, ny: 1 };
  for (const y of levels) {
    for (const [a, b] of bays) ventana('fondo', a, b, y, y + WH, 22.0, oR);
    caja(1.1, 17.1, y - 0.08, y, 21.95, 22.06, 'concreto', STONE);
    ventana('fondo', 1.2, 4.2, y, y + WH, 9.5, oR);
    ventana('fondo', 14.3, 17.3, y, y + WH, 9.5, oR);
    ventana('frente', 1.2, 4.2, y, y + WH, 12.5, oR);
    ventana('frente', 14.3, 17.3, y, y + WH, 12.5, oR);
    ventana('izq', 10.4, 11.6, y + 0.3, y + 1.3, 5.3, { vidrio: 0x8f9ca3, marco: FRAME });
    ventana('der', 10.4, 11.6, y + 0.3, y + 1.3, 13.2, { vidrio: 0x8f9ca3, marco: FRAME });
  }
  // rear service door
  pano('fondo', 8.5, 9.5, 0, 2.15, 22.02, 'metal', 0x6d7072);

  // ---------- Roof ----------
  const RC = 0x908c85, t = 0.2;
  techo(X0, X1, 0.35, 9.5, ROOF + 0.02, 'concreto', RC);
  techo(5.3, 13.2, 9.5, 12.5, ROOF + 0.02, 'concreto', RC);
  techo(0.3, X1, 12.5, 22.0, ROOF + 0.02, 'concreto', RC);
  // parapets
  caja(X0, X0 + t, ROOF, TOP, 0.35, 9.5, 'ladrillo', BRICK);
  caja(X1 - t, X1, ROOF, TOP, 0.35, 9.5, 'ladrillo', BRICK);
  caja(X0 + t, 5.3, ROOF, TOP, 9.5 - t, 9.5, 'ladrillo', BRICK);
  caja(13.2, X1 - t, ROOF, TOP, 9.5 - t, 9.5, 'ladrillo', BRICK);
  caja(5.3, 5.3 + t, ROOF, TOP, 9.5, 12.5, 'ladrillo', BRICK);
  caja(13.2 - t, 13.2, ROOF, TOP, 9.5, 12.5, 'ladrillo', BRICK);
  caja(0.3, 5.3, ROOF, TOP, 12.5, 12.5 + t, 'ladrillo', BRICK);
  caja(13.2, X1, ROOF, TOP, 12.5, 12.5 + t, 'ladrillo', BRICK);
  caja(0.3, 0.3 + t, ROOF, TOP, 12.5 + t, 22.0, 'ladrillo', BRICK);
  caja(X1 - t, X1, ROOF, TOP, 12.5 + t, 22.0, 'ladrillo', BRICK);
  caja(0.3 + t, X1 - t, ROOF, TOP, 22.0 - t, 22.0, 'ladrillo', BRICK);
  // front coping
  caja(X0, X1, TOP, TOP + 0.06, 0, 0.38, 'concreto', 0x7d6a61);

  // stair and lift head
  caja(7.2, 11.4, ROOF, 18.75, 8.6, 12.4, 'concreto', 0xaaa59b);
  caja(7.1, 11.5, 18.75, 18.88, 8.5, 12.5, 'concreto', 0x8c8881);
  pano('frente', 8.0, 8.95, ROOF + 0.02, 18.4, 8.58, 'metal', 0x6d7072);
  ventana('frente', 9.5, 10.9, 17.2, 18.3, 8.6, { vidrio: GLASS, marco: FRAME });

  // glazed terrace enclosure with a light metal frame
  const tx0 = 4.0, tx1 = 12.4, tz0 = 0.9, tz1 = 4.6, ty = 18.3, q = 0.03;
  for (let i = 0; i <= 6; i++) {
    const x = tx0 + (tx1 - tx0) * i / 6;
    caja(x - q, x + q, ROOF, ty, tz0 - q, tz0 + q, 'metal', STEEL);
    if (i % 3 === 0) {
      caja(x - q, x + q, ROOF, ty, tz1 - q, tz1 + q, 'metal', STEEL);
      caja(x - q, x + q, ty - 0.06, ty, tz0, tz1, 'metal', STEEL);
    }
  }
  caja(tx0, tx1, ty - 0.06, ty, tz0 - q, tz0 + q, 'metal', STEEL);
  caja(tx0, tx1, ty - 0.06, ty, tz1 - q, tz1 + q, 'metal', STEEL);
  baranda('frente', tx0, tx1, ROOF + 0.02, tz0, { alto: 1.4, color: STEEL, vidrio: 0xc3d0d4 });
  baranda('izq', tz0, tz1, ROOF + 0.02, tx0, { alto: 1.4, color: STEEL, vidrio: 0xc3d0d4 });
  baranda('der', tz0, tz1, ROOF + 0.02, tx1, { alto: 1.4, color: STEEL, vidrio: 0xc3d0d4 });
}
