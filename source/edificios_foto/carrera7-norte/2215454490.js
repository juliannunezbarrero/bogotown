export const medidas = { ancho: 14.8, fondo: 18.3, alto: 10.45 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xc98d68, BRICKL = 0xd2a377, BRICKS = 0xb06f50, CONC = 0xa39c90;
  const WHITE = 0xd9d8cf, OLIVE = 0x77735a, FRAME = 0x827b60, GLASS = 0x3b4248;
  const BLACK = 0x25262a, DARK = 0x3d4248, SHEET = 0x67645f, ROLL = 0x8b8663;
  const L = 7.0, R = 14.7, B = 16.9;
  const zG = 0.4, z2 = 0.2, z3 = -0.1;

  // ---------- FOUR-STOREY BUILDING: massing ----------
  caja(L, R, 0, 2.9, 1.9, B, 'ladrillo', BRICKS);
  caja(L, R, 2.9, 5.5, z2, B, 'ladrillo', BRICK);
  caja(L, R, 5.5, 9.6, z3, B, 'ladrillo', BRICK);
  caja(L, R, 9.6, 10.12, z3, 0.3, 'liso', WHITE);
  // wedges under the sloping roof
  cuad([L, 9.6, z3], [L, 9.6, B], [L, 9.65, B], [L, 10.15, z3], 'ladrillo', BRICKS);
  cuad([R, 9.6, z3], [R, 9.6, B], [R, 9.65, B], [R, 10.15, z3], 'liso', WHITE);
  cuad([L, 9.6, B], [R, 9.6, B], [R, 9.65, B], [L, 9.65, B], 'ladrillo', BRICKS);

  // right party wall: white render
  pano('der', z3, B, 5.5, 9.6, R + 0.02, 'liso', WHITE);
  pano('der', z2, B, 2.9, 5.5, R + 0.02, 'liso', WHITE);
  pano('der', 1.9, B, 0, 2.9, R + 0.02, 'liso', WHITE);

  // left party wall: rough brick with exposed concrete frame
  pano('izq', 0.7, B, 2.9, 9.6, L - 0.015, 'ladrillo', BRICKS);
  for (const z of [1.7, 6.6, 11.6, 16.4])
    caja(L - 0.05, L + 0.05, 0, 9.6, z, z + 0.45, 'concreto', CONC);
  for (const y of [5.4, 8.15])
    caja(L - 0.04, L + 0.05, y, y + 0.22, 0.7, B, 'concreto', CONC);

  // corrugated roof
  const rn = 32, rx0 = L - 0.15, rx1 = 14.78, rw = (rx1 - rx0) / rn;
  for (let i = 0; i < rn; i++) {
    const a = rx0 + i * rw, b = a + rw;
    cuad([a, 10.2, -0.55], [b, 10.2, -0.55], [b, 9.68, 17.0], [a, 9.68, 17.0], 'metal', i % 2 ? 0x77736c : 0x5d5a55);
  }
  caja(rx0, rx1, 10.1, 10.22, -0.57, -0.5, 'metal', 0x4d4a46);
  for (let i = 0; i < 6; i++) {
    const x = L + 0.05 + i * 1.5;
    caja(x, x + 0.07, 10.06, 10.17, -0.52, 0.1, 'metal', 0x55514a);
  }

  // slab bands between storeys
  caja(L, R, 5.42, 5.54, z3 - 0.02, z2 + 0.05, 'concreto', 0x9b8672);
  caja(L, R, 2.8, 2.92, z2 - 0.02, 1.95, 'concreto', 0xa08c78);
  pano('frente', 10.72, 12.38, 3.95, 5.42, z2 - 0.012, 'ladrillo', BRICKL);

  // ---------- top floor: continuous glazing ----------
  caja(L, R, 8.3, 8.42, z3 - 0.07, z3 + 0.02, 'liso', WHITE);
  for (const [a, b] of [[L + 0.12, 10.72], [10.95, R - 0.1]]) {
    ventana('frente', a, b, 8.43, 10.02, z3, { vidrio: GLASS, marco: FRAME, nx: 5, ny: 1, grosor: 0.07 });
    caja(a, b, 9.58, 9.63, z3 - 0.06, z3, 'metal', FRAME);
  }
  caja(10.74, 10.93, 8.42, 10.1, z3 - 0.05, z3 + 0.02, 'liso', 0xc9c5b4);

  // ---------- windows with small-pane grilles ----------
  const reja = (a, b, y0, y1, p, side, mid) => {
    ventana('frente', a, b, y0, y1, p, { vidrio: GLASS, marco: FRAME, grosor: 0.07 });
    const f = p - 0.055, t = 0.035, yb = y0 + 0.27;
    const v = (x, q0, q1) => caja(x - t / 2, x + t / 2, q0, q1, f, p, 'metal', FRAME);
    const h = (x0, x1, y) => caja(x0, x1, y - t / 2, y + t / 2, f, p, 'metal', FRAME);
    h(a, b, yb);
    v(a + side, y0, y1); v(b - side, y0, y1);
    v(a + side / 2, y0, y1); v(b - side / 2, y0, y1);
    for (let k = 1; k < 4; k++) {
      const y = yb + (y1 - yb) * k / 4;
      h(a, a + side, y); h(b - side, b, y);
    }
    const n = Math.max(2, Math.round((b - a - 2 * side) / 0.28));
    for (let k = 1; k < n; k++) v(a + side + (b - a - 2 * side) * k / n, y0, yb);
    for (let k = 1; k <= mid; k++) v(a + side + (b - a - 2 * side) * k / (mid + 1), yb, y1);
    caja(a - 0.05, b + 0.05, y0 - 0.07, y0, p - 0.07, p + 0.02, 'concreto', 0xa97a5c);
  };
  reja(7.85, 10.7, 6.4, 7.87, z3, 0.5, 2);
  reja(12.4, 14.2, 6.4, 7.87, z3, 0.45, 1);
  reja(7.85, 10.7, 3.95, 5.4, z2, 0.5, 2);
  reja(12.4, 14.3, 3.95, 5.4, z2, 0.45, 1);
  // small vent
  pano('frente', 11.55, 11.8, 5.95, 6.2, z3 - 0.015, 'metal', 0x5b4034);

  // cloth banner
  aviso('frente', 9.55, 12.3, 2.83, 3.85, z2 - 0.09, 'AVISO - LICENCIA DE CONSTRUCCION', { fondo: 0xdcdcd8, tinta: 0x44464a });
  caja(9.55, 12.3, 2.83, 3.85, z2 - 0.08, z2 + 0.01, 'liso', 0xd4d4d0);

  // ---------- ground floor ----------
  caja(L, 7.95, 0, 2.85, zG, 1.95, 'liso', BLACK);
  caja(10.65, 11.35, 0, 2.85, zG, 1.95, 'liso', BLACK);
  caja(14.5, R, 0, 2.85, zG, 1.95, 'liso', 0x8f7560);
  caja(7.95, 10.65, 0, 0.12, zG, 1.95, 'concreto', 0x9c968b);
  caja(11.35, 14.5, 0, 0.14, zG, 1.95, 'concreto', 0x9c968b);
  // open shop, recessed
  pano('frente', 7.95, 10.65, 0.12, 2.85, 1.88, 'liso', 0x34302d);
  ventana('frente', 8.85, 10.6, 0.15, 2.2, 1.86, { vidrio: 0x24272a, marco: 0x4a4038, nx: 3, ny: 4 });
  caja(7.95, 8.75, 0.12, 2.3, 1.7, 1.9, 'liso', 0xb9c0c6);
  pano('frente', 8.25, 8.5, 1.3, 1.75, 1.68, 'metal', 0x7d858b);
  caja(8.9, 10.5, 0.12, 0.85, 1.3, 1.88, 'liso', 0x3b332e);
  caja(8.87, 10.53, 0.3, 0.72, 1.27, 1.32, 'liso', 0xd6d6d2);
  // rolled-up shutter
  caja(7.95, 10.65, 2.15, 2.85, zG + 0.12, zG + 0.3, 'metal', ROLL);
  for (let i = 0; i < 6; i++)
    caja(7.95, 10.65, 2.17 + i * 0.11, 2.2 + i * 0.11, zG + 0.095, zG + 0.13, 'metal', 0x6f6b4e);
  // closed shutter
  caja(11.35, 13.6, 0.1, 2.85, zG + 0.12, 1.95, 'metal', ROLL);
  for (let i = 0; i < 19; i++)
    caja(11.4, 13.55, 0.2 + i * 0.11, 0.235 + i * 0.11, zG + 0.09, zG + 0.13, 'metal', 0x6f6b4e);
  caja(13.6, 13.72, 0.1, 2.85, zG, 1.95, 'metal', OLIVE);
  // narrow stair door
  caja(13.72, 14.5, 0.1, 2.85, zG + 0.15, 1.95, 'metal', OLIVE);
  ventana('frente', 13.78, 14.45, 2.2, 2.75, zG + 0.15, { vidrio: GLASS, marco: FRAME, nx: 3 });
  caja(13.8, 14.43, 0.2, 2.1, zG + 0.11, zG + 0.16, 'metal', 0x68654c);

  // signs
  caja(8.65, 10.45, 1.98, 2.83, zG - 0.03, zG + 0.14, 'liso', 0x35312f);
  aviso('frente', 8.65, 10.45, 2.2, 2.83, zG - 0.045, 'COCINAS INTEGRALES', { fondo: 0x3a3130, tinta: 0xf2efe8 });
  aviso('frente', 8.65, 10.45, 1.98, 2.2, zG - 0.045, '304 339 5671 - 310 479 6229', { fondo: 0x7c2925, tinta: 0xffffff });
  caja(11.42, 13.5, 2.15, 2.8, zG - 0.02, zG + 0.14, 'liso', 0x4a3a30);
  aviso('frente', 11.42, 13.5, 2.15, 2.8, zG - 0.035, 'COCINAS - CLOSETS - PUERTAS', { fondo: 0x574437, tinta: 0xd8c8b0 });
  caja(7.12, 7.8, 1.9, 2.75, zG - 0.05, zG + 0.02, 'liso', 0xd8d8d4);
  aviso('frente', 7.12, 7.8, 2.3, 2.75, zG - 0.065, '304 339 5671', { fondo: 0xe2e2de, tinta: 0x222222 });
  aviso('frente', 7.12, 7.8, 1.9, 2.3, zG - 0.065, 'COCINAS', { fondo: 0x4b4d50, tinta: 0xffffff });
  for (let i = 0; i < 3; i++)
    caja(7.35, 7.6, 0.75 + i * 0.32, 1.0 + i * 0.32, zG - 0.05, zG + 0.01, 'metal', 0x9a9c9c);

  // ---------- rear facade (inferred) ----------
  for (const y of [3.9, 6.5, 8.5])
    for (const x of [8.0, 11.9])
      ventana('fondo', x, x + 1.8, y, y + (y > 8 ? 0.95 : 1.3), B, { vidrio: GLASS, marco: FRAME, nx: 3 });
  for (const y of [2.8, 5.4, 8.1])
    caja(L, R, y, y + 0.2, B - 0.02, B + 0.03, 'concreto', CONC);
  caja(10.4, 11.3, 0, 2.1, B - 0.02, B + 0.04, 'metal', OLIVE);

  // ---------- LOW GARAGE / WORKSHOP ON THE LEFT ----------
  const S = 0.35, zs = 0.75, sb = 15.9;
  caja(S, L, 0, 3.6, zs, sb, 'ladrillo', 0xa9634a);
  cuad([S, 3.6, zs], [S, 3.6, sb], [S, 4.2, sb], [S, 3.68, zs], 'ladrillo', 0xa9634a);
  cuad([S, 3.6, sb], [L, 3.6, sb], [L, 4.2, sb], [S, 4.2, sb], 'ladrillo', 0xa9634a);
  // concrete frame on the exposed side
  for (const z of [0.76, 5.5, 10.5, 15.4])
    caja(S - 0.03, S + 0.1, 0, 3.6, z, z + 0.35, 'concreto', CONC);
  caja(S - 0.02, S + 0.1, 2.3, 2.48, zs, sb, 'concreto', CONC);
  // corrugated sheet roof with front eave
  const sn = 26, sx0 = 0.32, sw = (L - 0.02 - sx0) / sn;
  for (let i = 0; i < sn; i++) {
    const a = sx0 + i * sw, b = a + sw;
    cuad([a, 3.66, -0.15], [b, 3.66, -0.15], [b, 4.23, sb], [a, 4.23, sb], 'metal', i % 2 ? SHEET : 0x504c48);
  }
  caja(sx0, L - 0.02, 3.58, 3.67, -0.16, -0.08, 'metal', 0x3c3936);
  for (let i = 0; i < 6; i++) {
    const x = 0.45 + i * 1.26;
    caja(x, x + 0.08, 3.55, 3.65, -0.1, zs + 0.05, 'metal', 0x403c38);
  }
  // front frame
  pano('frente', S, L, 0, 3.6, zs - 0.01, 'metal', 0x33373c);
  for (const [a, b] of [[S, 0.55], [4.6, 4.85], [6.75, 6.97]])
    caja(a, b, 0, 3.6, 0.62, zs + 0.02, 'metal', DARK);
  caja(S, L - 0.03, 3.25, 3.6, 0.65, zs + 0.02, 'metal', 0x4a4d50);

  // double gate: barred glass above, ribbed panels below
  for (let j = 0; j < 2; j++) {
    const a = 0.6 + j * 2.0, b = a + 1.95;
    caja(a, b, 0.08, 1.85, 0.69, zs, 'metal', DARK);
    ventana('frente', a, b, 1.92, 3.22, 0.72, { vidrio: 0x23282d, marco: DARK, nx: 2, grosor: 0.09 });
    for (let k = 1; k < 10; k++) {
      const x = a + (b - a) * k / 10;
      caja(x - 0.012, x + 0.012, 1.95, 3.2, 0.67, 0.72, 'metal', 0x4d5258);
    }
    for (const y of [2.35, 2.8]) caja(a, b, y, y + 0.03, 0.665, 0.72, 'metal', 0x4d5258);
    for (let k = 0; k < 11; k++) {
      const x = a + 0.1 + k * 0.17;
      caja(x, x + 0.06, 0.2, 1.75, 0.655, 0.7, 'metal', 0x555b62);
    }
    caja(a, b, 1.82, 1.93, 0.65, zs, 'metal', 0x4a5057);
    caja(a, a + 0.09, 0.05, 3.25, 0.64, zs, 'metal', 0x4a5057);
    caja(b - 0.09, b, 0.05, 3.25, 0.64, zs, 'metal', 0x4a5057);
  }
  // pale pedestrian leaf within the gate
  for (let k = 0; k < 5; k++)
    caja(2.8 + k * 0.17, 2.9 + k * 0.17, 0.2, 1.75, 0.645, 0.7, 'metal', 0x9a9fa2);

  // grey roller door with fixed upper panel
  caja(4.85, 6.75, 0.03, 3.25, 0.7, zs + 0.01, 'metal', 0x5d6165);
  for (let i = 0; i < 27; i++) {
    const y = 0.12 + i * 0.115;
    caja(4.88, 6.72, y, y + 0.035, 0.675, 0.71, 'metal', 0x4a4e52);
  }
  caja(4.85, 6.75, 2.2, 2.36, 0.65, zs, 'metal', 0x6d7174);
}
