export const medidas = { ancho: 18.6, fondo: 28, alto: 16.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 1.8, X1 = 16.8, ZG = 22, ROW = 1.19, NR = 12, YT = ROW * NR;
  const CW = (X1 - X0) / 8, DW = ZG / 8;
  const PANEL = 0xc3c5c3, MULL = 0xa3bfc2, CONC = 0xb4b2aa, FASCIA = 0xb9bcb8, SOFFIT = 0x6d7173;
  const RED = 0xc8232c, STEEL = 0xbfc6c6;
  const h = z => 14.0 + 1.6 * (1 - Math.pow((z - 11) / 12.5, 2));
  const glass = [0x5c98a0, 0x3d727d, 0x4f8993];
  const tone = (i, j) => {
    if (j === 1 && i % 3 !== 1) return 0x2f5d69;
    if ((i * 5 + j * 7) % 11 === 0) return 0x6aa5ab;
    return glass[j % 3];
  };

  // ---------- main volumes ----------
  caja(X0 + 0.06, X1 - 0.06, 0, 14.2, 0.06, ZG, 'liso', 0x416b74);
  caja(2.2, 16.6, 0, 13.4, ZG, 28, 'concreto', CONC);

  // ---------- front curtain wall ----------
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < NR; j++) {
      if (i > 1 && i < 6 && j < 9) continue;
      const c = (i === 0 && j === 10) ? 0x9fcbd3 : (i === 4 && j === 10) ? 0x2b4f59 : tone(i, j);
      pano('frente', X0 + i * CW, X0 + (i + 1) * CW, j * ROW, (j + 1) * ROW, 0.03, 'vidrio', c);
    }
  }
  pano('frente', X0, X1, YT, 14.5, 0.03, 'metal', 0x7f9697);
  for (let i = 0; i <= 8; i++) {
    const x = Math.min(X1 - 0.07, Math.max(X0, X0 + i * CW - 0.035));
    caja(x, x + 0.07, (i > 2 && i < 6) ? 11.2 : 0, 14.42, -0.02, 0.08, 'metal', MULL);
  }
  for (let j = 1; j <= NR; j++) {
    const y = j * ROW - 0.03;
    if (j < 10) {
      caja(X0, X0 + 2 * CW, y, y + 0.06, -0.01, 0.08, 'metal', MULL);
      caja(X1 - 2 * CW, X1, y, y + 0.06, -0.01, 0.08, 'metal', MULL);
    } else caja(X0, X1, y, y + 0.06, -0.01, 0.08, 'metal', MULL);
  }

  // Structural X bracing seen through the glazed end bays
  const barra = (xa, ya, xb, yb) => {
    const w = 0.09;
    cuad([xa, ya - w, 0.0], [xb, yb - w, 0.0], [xb, yb + w, 0.0], [xa, ya + w, 0.0], 'metal', 0x8fb6bd);
  };
  for (const xa of [X0 + 0.1, X1 - 2 * CW + 0.1]) {
    const xb = xa + 2 * CW - 0.2;
    for (const [ya, yb] of [[0.7, 3.5], [6.8, 9.4]]) {
      barra(xa, ya, xb, yb);
      barra(xa, yb, xb, ya);
      const xm = (xa + xb) / 2, ym = (ya + yb) / 2;
      pano('frente', xm - 0.22, xm + 0.22, ym - 0.2, ym + 0.2, -0.005, 'metal', 0x8fb6bd);
    }
  }

  // ---------- side curtain walls ----------
  for (const s of ['der', 'izq']) {
    const R = s === 'der';
    const p = R ? X1 - 0.03 : X0 + 0.03;
    const xa = R ? X1 - 0.08 : X0 - 0.01, xb = R ? X1 + 0.01 : X0 + 0.08;
    for (let i = 0; i < 8; i++) {
      const z0 = i * DW, z1 = z0 + DW;
      for (let j = 0; j < NR; j++) {
        pano(s, Math.max(z0, 0.03), z1, j * ROW, (j + 1) * ROW, p, 'vidrio', tone(i + 3, j));
      }
      // glass following the curved roof
      const za = Math.max(z0, 0.03), zm = (z0 + z1) / 2;
      cuad([p, YT, za], [p, YT, zm], [p, h(zm) + 0.1, zm], [p, h(za) + 0.1, za], 'vidrio', 0x4f8993);
      cuad([p, YT, zm], [p, YT, z1], [p, h(z1) + 0.1, z1], [p, h(zm) + 0.1, zm], 'vidrio', 0x4f8993);
    }
    for (let i = 0; i <= 8; i++) {
      const z = Math.min(ZG - 0.07, Math.max(0, i * DW - 0.035));
      caja(xa, xb, 0, h(z) + 0.05, z, z + 0.07, 'metal', MULL);
    }
    for (let j = 1; j <= NR; j++) {
      caja(xa, xb, j * ROW - 0.03, j * ROW + 0.03, 0, ZG, 'metal', MULL);
    }
    caja(xa, xb, 0, 0.25, 0, ZG, 'concreto', 0xa7aaa7);
  }

  // Opening lights on the right side
  const abierta = (i, y0, y1, f0, f1, out, col) => {
    const za = (i + f0) * DW, zb = (i + f1) * DW, x = X1 - 0.02;
    pano('der', za, zb, y0, y1, X1 - 0.015, 'vidrio', 0x24434c);
    cuad([x, y1, za], [x, y1, zb], [x + out, y0 + 0.1, zb], [x + out, y0 + 0.1, za], 'vidrio', col);
  };
  abierta(6, 5.98, 7.1, 0.1, 0.8, 0.6, 0xc9d3d2);
  abierta(5, 10.74, 11.85, 0.05, 0.5, 0.45, 0x9dbcc0);
  for (const i of [1, 2, 3]) {
    pano('der', i * DW + 0.1, i * DW + 1.5, 6.15, 7.05, X1 - 0.012, 'vidrio', i === 2 ? 0xa9a69b : 0x7f908e);
  }
  pano('der', 5 * DW + 1.5, 6 * DW - 0.08, 10.76, 11.84, X1 - 0.012, 'vidrio', 0x9cc6d0);

  // ---------- entrance portal and sign panel ----------
  const PA = X0 + 2 * CW, PB = X0 + 6 * CW, DA = 7.75, DB = 10.15, ZP = -0.25;
  caja(PA, PB, 5.2, 11.3, ZP, 0.1, 'liso', PANEL);
  caja(PA, DA, 0, 5.2, ZP, 0.1, 'liso', 0xb8bab7);
  caja(DB, PB, 0, 5.2, ZP, 0.1, 'liso', 0xb8bab7);
  caja(DA, DB, 3.2, 5.2, ZP, 0.1, 'liso', 0xb8bab7);
  ventana('frente', DA, DB, 0, 3.2, 0.04, {vidrio: 0x26343a, marco: 0x545b5e, nx: 2, ny: 1});
  // cladding joints
  for (const y of [1.6, 3.35, 6.7, 9.6, 10.45]) {
    if (y < 3.2) {
      pano('frente', PA, DA, y, y + 0.035, ZP - 0.008, 'liso', 0x91948f);
      pano('frente', DB, PB, y, y + 0.035, ZP - 0.008, 'liso', 0x91948f);
    } else pano('frente', PA, PB, y, y + 0.035, ZP - 0.008, 'liso', 0x999c99);
  }
  for (const x of [PA + CW, PA + 3 * CW]) {
    pano('frente', x, x + 0.03, 9.6, 11.3, ZP - 0.008, 'liso', 0x999c99);
    pano('frente', x, x + 0.03, 5.35, 6.7, ZP - 0.008, 'liso', 0x999c99);
  }

  // canopy with tie rods
  caja(PA - 0.5, PB + 0.3, 5.05, 5.32, -1.5, ZP + 0.02, 'metal', 0xb3b0a8);
  caja(PA - 0.3, PB + 0.1, 4.93, 5.06, -1.35, ZP + 0.02, 'metal', 0x77736c);
  for (const x of [PA + 0.6, PB - 0.9]) {
    cuad([x, 7.1, ZP], [x + 0.1, 7.1, ZP], [x + 0.1, 5.3, -1.4], [x, 5.3, -1.4], 'metal', STEEL);
    cuad([x + 0.05, 7.16, ZP], [x + 0.05, 7.04, ZP], [x + 0.05, 5.26, -1.4], [x + 0.05, 5.38, -1.4], 'metal', STEEL);
  }

  // lettering
  aviso('frente', 7.2, 10.1, 8.1, 8.95, ZP - 0.02, 'Avianca', {fondo: PANEL, tinta: RED});
  aviso('frente', 8.4, 10.2, 7.45, 8.05, ZP - 0.02, 'Cargo', {fondo: PANEL, tinta: RED});
  const zs = ZP - 0.025;
  cuad([10.15, 8.95, zs], [10.45, 8.95, zs], [10.85, 8.5, zs], [10.6, 8.45, zs], 'liso', RED);
  cuad([10.2, 8.4, zs], [10.6, 8.55, zs], [11.1, 8.3, zs], [10.7, 8.35, zs], 'liso', RED);
  aviso('frente', 7.2, 10.7, 3.75, 4.5, ZP - 0.02, 'CSU + C', {fondo: 0xb8bab7, tinta: 0x24272b});

  // ---------- curved roof with deep eaves ----------
  const N = 10, T = 0.45, RW = 18.6;
  for (let k = 0; k < N; k++) {
    const za = -1.5 + k * 2.5, zb = za + 2.5, a = h(za), b = h(zb);
    cuad([0, a + T, za], [0, b + T, zb], [RW, b + T, zb], [RW, a + T, za], 'metal', 0xa4a9a8);
    cuad([0, a, za], [RW, a, za], [RW, b, zb], [0, b, zb], 'metal', SOFFIT);
    for (const x of [0, RW]) {
      cuad([x, a, za], [x, b, zb], [x, b + T, zb], [x, a + T, za], 'metal', FASCIA);
    }
  }
  pano('frente', 0, RW, h(-1.5), h(-1.5) + T, -1.5, 'metal', FASCIA);
  pano('fondo', 0, RW, h(23.5), h(23.5) + T, 23.5, 'metal', FASCIA);
  pano('fondo', X0 + 0.03, X1 - 0.03, 13.3, 14.45, ZG + 0.01, 'liso', 0x8d9695);

  // ---------- rear concrete core ----------
  for (let j = 1; j < 11; j++) {
    const y = j * 1.2;
    pano('der', ZG, 28, y, y + 0.04, 16.61, 'liso', 0x8b8982);
    pano('izq', ZG, 28, y, y + 0.04, 2.19, 'liso', 0x8b8982);
  }
  for (const z of [24, 26]) {
    pano('der', z, z + 0.04, 0, 13.4, 16.61, 'liso', 0x8b8982);
    pano('izq', z, z + 0.04, 0, 13.4, 2.19, 'liso', 0x8b8982);
  }
  // inferred back elevation: four storeys of plain strip windows
  rejilla(3.2, 15.6, 3.9, 13.0, 5, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.6, y1 - 0.7, 27.93, {vidrio: 0x47808a, marco: 0x9fb4b6, nx: 2, saliente: 0.05});
  }, {margenX: 0.25, margenY: 0.1});
  ventana('fondo', 8.2, 10.6, 0, 2.6, 27.93, {vidrio: 0x2b3a40, marco: 0x6a7173, nx: 2, saliente: 0.05});
}
