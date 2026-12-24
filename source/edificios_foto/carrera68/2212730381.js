export const medidas = { ancho: 65.7, fondo: 38.7, alto: 24.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa39e92, CON2 = 0xb3aea2, CON3 = 0x8c877c, OSC = 0x34322f, VID = 0x2b3032;
  const MAD = 0x7a6249, ROJO = 0x7d3527, NAR = 0xf0592b, VERDE = 0x9ccb3c, LAD = 0x9a5a40, ACERO = 0x6d6a66;
  const H = 3.0, T = 0.36;
  const box = (x0, x1, y0, y1, z0, z1, c = CON, m = 'concreto') => caja(x0, x1, y0, y1, z0, z1, m, c);

  // String of pennants along x (z fixed) or along z (x fixed)
  const flagsX = (x0, x1, y, z, c) => {
    box(x0, x1, y, y + 0.05, z - 0.02, z + 0.02, c, 'liso');
    const n = Math.floor((x1 - x0) / 0.5), s = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * s + 0.03, b = a + s - 0.06, m = (a + b) / 2;
      cuad([a, y + 0.02, z], [b, y + 0.02, z], [m + 0.03, y - 0.4, z], [m - 0.03, y - 0.4, z], 'liso', c);
    }
  };
  const flagsZ = (z0, z1, y, x, c) => {
    box(x - 0.02, x + 0.02, y, y + 0.05, z0, z1, c, 'liso');
    const n = Math.floor((z1 - z0) / 0.55), s = (z1 - z0) / n;
    for (let i = 0; i < n; i++) {
      const a = z0 + i * s + 0.03, b = a + s - 0.06, m = (a + b) / 2;
      cuad([x, y + 0.02, a], [x, y + 0.02, b], [x, y - 0.4, m + 0.03], [x, y - 0.4, m - 0.03], 'liso', c);
    }
  };
  // Cluster of starter bars above a column
  const varillas = (x, z, y0, y1) => {
    for (let i = 0; i < 4; i++) {
      const a = x + (i % 2) * 0.36 - 0.18, b = z + (i > 1 ? 0.18 : -0.18);
      box(a - 0.025, a + 0.025, y0, y1 - (i % 3) * 0.25, b - 0.025, b + 0.025, ACERO, 'metal');
    }
  };

  // ───────── 1. LONG REAR SLAB BLOCK ─────────
  const ZF = 19.5, ZB = 34.6, XL = 0.4, XR = 58.1, XS = 46.8;
  box(2.0, XS - 0.9, 0, 21, ZF + 1.6, ZB - 1.4, OSC, 'liso');
  box(XS - 0.9, XR, 0, 18, ZF + 1.6, ZB - 1.4, OSC, 'liso');
  box(XL, XR, 0, 0.2, ZF, ZB, CON3);
  for (let k = 1; k <= 6; k++) box(XL, XR, k * H - T, k * H, ZF, ZB, k % 2 ? CON : CON2);
  // Formwork deck on the seventh storey
  box(XL, XS, 20.78, 21.0, ZF - 0.3, ZB, MAD, 'liso');
  techo(XL + 0.3, XS - 0.3, ZF + 0.2, ZB - 0.3, 21.02, 'concreto', 0x9b9282);

  const cols = [];
  for (let i = 0; i <= 10; i++) cols.push(0.75 + i * 5.68);
  for (let k = 0; k < 7; k++) {
    const y0 = k * H, y1 = y0 + H - (k === 6 ? 0.2 : T);
    for (let i = 0; i < cols.length; i++) {
      const c = cols[i];
      if (k === 6 && c > XS) continue;
      box(c - 0.3, c + 0.3, y0, y1, ZF + 0.12, ZF + 0.8, CON2);
      box(c - 0.3, c + 0.3, y0, y1, ZB - 0.8, ZB - 0.12, CON2);
      if (i < cols.length - 1 && !(k === 6 && cols[i + 1] > XS)) {
        const a = Math.max(c + 0.35, 2.1), b = cols[i + 1] - 0.35;
        pano('frente', a, b, y0 + 0.25, y1 - 0.1, ZF + 1.56, 'vidrio', VID);
        pano('fondo', a, b, y0 + 0.25, y1 - 0.1, ZB - 1.36, 'vidrio', VID);
      }
    }
    // Left end: concrete corner walls and intermediate columns
    box(XL + 0.1, 3.0, y0, y1, ZF + 0.85, ZF + 1.7, CON3);
    for (let j = 1; j < 3; j++) {
      const z = ZF + 0.4 + j * 4.75;
      box(XL + 0.1, XL + 0.7, y0, y1, z - 0.3, z + 0.3, CON2);
    }
    for (let j = 0; j < 3; j++) {
      const z = ZF + 0.4 + j * 4.75;
      pano('izq', Math.max(z + 0.4, ZF + 1.8), Math.min(z + 4.3, ZB - 1.5), y0 + 0.25, y1 - 0.1, 1.96, 'vidrio', VID);
    }
  }
  // Shoring props on the upper storeys
  for (let k = 4; k < 7; k++) {
    const fin = k === 6 ? XS - 0.4 : XR - 1, paso = k === 4 ? 2.3 : 1.15;
    for (let x = 1.7; x < fin; x += paso)
      box(x - 0.035, x + 0.035, k * H, k * H + H - 0.2, ZF + 0.5, ZF + 0.57, ACERO, 'metal');
  }
  // Timber edges left under the newest slabs
  box(6, 26, 17.5, 17.64, ZF - 0.35, ZF + 0.6, MAD, 'liso');
  box(33, 46, 17.5, 17.64, ZF - 0.35, ZF + 0.6, MAD, 'liso');
  // Pennants on the left bays
  flagsX(0.75, 26.5, 10.9, ZF + 0.1, NAR);
  flagsX(0.75, 26.5, 7.9, ZF + 0.1, NAR);
  flagsX(0.75, 26.5, 4.9, ZF + 0.1, VERDE);

  // Main roof: scaffold railing, starter bars
  baranda('frente', XL + 0.2, XS - 0.2, 21.0, ZF + 0.1, { alto: 1.0, color: ACERO, cada: 2.2 });
  baranda('fondo', XL + 0.2, XS - 0.2, 21.0, ZB - 0.2, { alto: 1.0, color: ACERO, cada: 2.2 });
  baranda('izq', ZF + 0.2, ZB - 0.2, 21.0, XL + 0.2, { alto: 1.0, color: ACERO, cada: 2.2 });
  for (let i = 0; i < 9; i += 2) {
    const c = cols[i];
    varillas(c, ZF + 0.6, 21, 23.6);
    varillas(c, ZB - 0.7, 21, 23.4);
  }
  // Lower, unfinished roof zone beside the core
  techo(XS, XR, ZF + 0.2, ZB - 0.2, 18.02, 'concreto', 0x9b9282);
  for (const c of [cols[9], cols[10] - 0.6]) {
    box(c - 0.3, c + 0.3, 18, 20.7, ZF + 0.12, ZF + 0.8, CON2);
    varillas(c, ZF + 0.46, 20.7, 23.6);
    box(c - 0.3, c + 0.3, 18, 20.4, 27, 27.7, CON2);
    varillas(c, 27.35, 20.4, 23);
  }
  box(48.6, 49.0, 18, 20.2, ZF + 0.5, ZF + 4.5, CON2);
  for (let i = 0; i < 9; i++) {
    const x = 47.4 + i * 1.05;
    box(x - 0.04, x + 0.04, 18, 20.3, ZF + 1, ZF + 1.08, ACERO, 'metal');
    cuad([x, 20.2, ZF + 1.04], [x + 0.14, 20.2, ZF + 1.04], [x + 1.0, 18.0, ZF + 4.8], [x + 0.86, 18.0, ZF + 4.8], 'metal', 0x6f7f95);
  }
  box(47.3, 56, 20.2, 20.32, ZF + 0.98, ZF + 1.1, 0x6f7f95, 'metal');

  // ───────── 2. RIGHT WING, open side with cantilevered slabs ─────────
  const WR = 65.5, WB = 38.5;
  box(58.1, 63.4, 0, 18, 21, WB - 1.5, OSC, 'liso');
  box(58.1, WR - 0.3, 0, 0.2, 18.1, WB, CON3);
  for (let k = 1; k <= 5; k++) box(58.1, WR, k * H - T, k * H, 22.3, WB, CON2);
  box(58.1, WR, 17.76, 18.0, 22.3, WB, MAD, 'liso');
  techo(58.3, WR - 0.3, 22.6, WB - 0.3, 18.02, 'concreto', 0x9b9282);
  const zc = [22.9, 26.7, 30.5, 34.3, 37.9];
  for (let k = 0; k < 6; k++) {
    const y0 = k * H, y1 = y0 + H - (k === 5 ? 0.24 : T);
    for (let j = 0; j < 5; j++) {
      box(63.9, 64.5, y0, y1, zc[j] - 0.35, zc[j] + 0.35, CON);
      if (j < 4) pano('der', zc[j] + 0.4, Math.min(zc[j + 1] - 0.4, WB - 1.6), y0 + 0.25, y1 - 0.1, 63.44, 'vidrio', VID);
    }
    box(58.2, 58.8, y0, y1, 37.55, 38.25, CON);
    pano('fondo', 59, 63.2, y0 + 0.25, y1 - 0.1, WB - 1.46, 'vidrio', VID);
    if (k > 1) for (let z = 23.6; z < 38.3; z += 1.6)
      box(65.2, 65.26, y0, y1, z - 0.03, z + 0.03, ACERO, 'metal');
  }
  flagsZ(22.9, 37.9, 10.9, 64.52, NAR);
  flagsZ(22.9, 37.9, 7.9, 64.52, NAR);
  flagsZ(22.9, 37.9, 4.9, 64.52, VERDE);
  flagsZ(22.9, 37.9, 1.9, 64.52, VERDE);
  for (const j of [1, 2, 4]) {
    box(63.7, 64.5, 18, 19.2, zc[j] - 0.5, zc[j] + 0.5, j === 1 ? ROJO : CON2, j === 1 ? 'metal' : 'concreto');
    varillas(64.1, zc[j], 19.2, 22.6);
  }

  // ───────── 3. CONCRETE CORE with red formwork ─────────
  const CX0 = 57.6, CX1 = 65.1, CZ0 = 18.06, CZ1 = 22.8;
  box(CX0, CX1, 0, 18.9, CZ0, CZ1, 0xaaa598);
  for (let k = 1; k <= 6; k++) {
    pano('frente', CX0, CX1, k * H - 0.1, k * H + 0.02, CZ0 - 0.02, 'concreto', 0x7f7a70);
    pano('der', CZ0, CZ1, k * H - 0.1, k * H + 0.02, CX1 + 0.02, 'concreto', 0x7f7a70);
    pano('izq', CZ0, ZF, k * H - 0.1, k * H + 0.02, CX0 - 0.02, 'concreto', 0x7f7a70);
  }
  box(CX0 - 0.1, CX1 + 0.2, 18.8, 21.3, CZ0 - 0.04, CZ1 + 0.2, ROJO, 'metal');
  for (let i = 0; i < 5; i++) {
    const y = 19.05 + i * 0.5;
    pano('frente', CX0 - 0.1, CX1 + 0.2, y, y + 0.12, CZ0 - 0.07, 'metal', 0x3d211c);
    pano('der', CZ0, CZ1 + 0.2, y, y + 0.12, CX1 + 0.23, 'metal', 0x3d211c);
    pano('izq', CZ0, CZ1 + 0.2, y, y + 0.12, CX0 - 0.13, 'metal', 0x3d211c);
  }
  for (let i = 0; i < 26; i++) {
    const x = CX0 + 0.15 + i * 0.28;
    box(x - 0.025, x + 0.025, 21.3, 24.6 - (i * 7 % 5) * 0.12, CZ0 + 0.3, CZ0 + 0.35, ACERO, 'metal');
  }
  for (let i = 0; i < 12; i++) {
    const z = CZ0 + 0.6 + i * 0.36;
    box(CX0 + 0.1, CX0 + 0.15, 21.3, 24.1 - (i * 3 % 4) * 0.15, z, z + 0.05, ACERO, 'metal');
  }

  // ───────── 4. FRONT PODIUM: two tall levels ─────────
  const PX0 = 26.5, PX1 = 60.55, PM = 6.4, PT = 12.0;
  // Set-back dark interior
  box(30.2, 56.8, 0, PT - 0.3, 4.2, 11.3, OSC, 'liso');
  box(28.2, 55.0, 0, PT - 0.3, 11.2, ZF + 1.7, OSC, 'liso');
  box(PX0, PX1, 0, 0.3, 0.1, 11.3, CON3);
  box(PX0, 55.9, 0, 0.3, 11.3, ZF, CON3);
  for (const y of [PM, PT]) {
    box(PX0, PX1, y - 0.62, y, 0.05, 11.3, CON2);
    box(PX0, 55.9, y - 0.62, y, 11.3, ZF + 0.1, CON2);
  }
  techo(PX0 + 0.3, PX1 - 0.3, 0.4, 11.2, PT + 0.02, 'concreto', 0x9a958a);
  techo(PX0 + 0.3, 55.7, 11.2, ZF, PT + 0.02, 'concreto', 0x9a958a);

  const pc = [27.0, 34.5, 42.0, 49.5, 56.4, 60.0];
  for (const lv of [[0.3, PM - 0.62], [PM, PT - 0.62]]) {
    for (let i = 0; i < pc.length; i++) {
      const c = pc[i];
      box(c - 0.45, c + 0.45, lv[0], lv[1], 0.12, 1.0, CON2);
      if (i < 5) {
        const a = Math.max(c + 0.5, 30.3), b = Math.min(pc[i + 1] - 0.5, 56.7);
        if (b > a) pano('frente', a, b, lv[0] + 0.1, lv[1] - 0.1, 4.16, 'vidrio', VID);
      }
    }
    for (const z of [5.6, 10.6]) {
      box(PX0 + 0.05, PX0 + 0.85, lv[0], lv[1], z - 0.4, z + 0.4, CON2);
      box(PX1 - 0.95, PX1 - 0.1, lv[0], lv[1], z - 0.4, z + 0.4, CON2);
    }
    box(PX0 + 0.05, PX0 + 0.85, lv[0], lv[1], 15.4, 16.2, CON2);
    pano('der', 4.5, 11.1, lv[0] + 0.1, lv[1] - 0.1, 56.84, 'vidrio', VID);
    pano('izq', 4.5, 11.0, lv[0] + 0.1, lv[1] - 0.1, 30.16, 'vidrio', VID);
    pano('izq', 11.5, ZF - 0.3, lv[0] + 0.1, lv[1] - 0.1, 28.16, 'vidrio', VID);
  }
  // Raw concrete stair box beside the left column
  box(27.5, 30.3, 0.3, 3.7, 0.7, 4.4, 0xaaa598);
  box(27.5, 30.3, PM, 9.7, 0.7, 4.4, 0xaaa598);
  box(27.45, 30.3, 3.7, 4.9, 0.75, 0.82, ROJO, 'metal');
  box(27.45, 28.6, 9.7, 10.5, 0.7, 2.2, CON3);
  // Brick partitions on the lower level
  for (const c of [39.2, 42.0, 45.8, 49.5, 53.2]) box(c - 0.1, c + 0.1, 0.3, PM - 0.62, 1.3, 4.3, LAD, 'ladrillo');
  box(46.0, 48.8, 0.3, PM - 0.62, 3.9, 4.14, LAD, 'ladrillo');
  box(56.9, 59.5, 0.3, PM - 0.62, 10.5, 10.8, LAD, 'ladrillo');
  // Stacked brick pallets
  for (let i = 0; i < 5; i++) box(31 + i * 1.3, 32.1 + i * 1.3, 0.3, 1.7 + (i % 2) * 0.4, 1.7, 2.7, 0xb58a72, 'ladrillo');
  // Pennants
  flagsX(30.3, 60, 9.9, 0.3, NAR);
  flagsX(42, 60, 2.6, 0.3, NAR);
  flagsZ(0.6, 10.6, 9.9, 60.2, NAR);
  flagsZ(0.6, 10.6, 9.9, 26.8, NAR);
  flagsZ(0.6, 10.6, 2.6, 60.2, NAR);

  // ───────── 5. PORTAL FRAME on the podium terrace ─────────
  const QX1 = 36.3, QT = 15.7;
  for (const z of [0.12, 7.6]) for (const c of [27.0, 34.5])
    box(c - 0.45, c + 0.45, PT, QT - 0.5, z, z + 0.88, CON2);
  box(PX0, QX1, QT - 0.6, QT, 0.05, 0.65, CON2);
  box(PX0, QX1, QT - 0.6, QT, 7.9, 8.5, CON2);
  box(PX0, PX0 + 0.6, QT - 0.6, QT, 0.65, 7.9, CON2);
  box(34.2, 34.8, QT - 0.6, QT, 0.65, 7.9, CON2);
  box(PX0 + 0.5, QX1, QT - 0.25, QT - 0.05, 0.6, 8.0, CON3);

  // Terrace: orange safety mesh and stored materials
  const malla = { alto: 1.25, color: 0xa8492f, cada: 0.45 };
  baranda('frente', 29, 34, PT, 0.8, malla);
  baranda('frente', 35.1, PX1 - 0.2, PT, 0.8, malla);
  baranda('der', 0.8, 11.1, PT, PX1 - 0.25, malla);
  baranda('izq', 1.1, 7.5, PT, PX0 + 0.3, malla);
  baranda('izq', 8.6, ZF - 0.2, PT, PX0 + 0.3, malla);
  box(51.5, 56.5, PT, PT + 1.0, 3.2, 6.2, 0x34363a, 'liso');
  box(52.2, 55.8, PT + 1.0, PT + 1.7, 3.5, 5.9, 0x3e4044, 'liso');
  box(40, 42, PT, PT + 0.8, 5, 6.2, LAD, 'ladrillo');
  box(45, 46.6, PT, PT + 0.8, 5, 6.2, LAD, 'ladrillo');

  // ───────── 6. OPEN STAIR between podium and core ─────────
  const sx0 = 56.0, sx1 = 58.1;
  const tramo = (ya, za, yb, zb) => {
    cuad([sx0, ya, za], [sx1, ya, za], [sx1, yb, zb], [sx0, yb, zb], 'concreto', CON2);
    cuad([sx0, ya - 0.4, za], [sx1, ya - 0.4, za], [sx1, yb - 0.4, zb], [sx0, yb - 0.4, zb], 'concreto', CON3);
    cuad([sx1, ya - 0.4, za], [sx1, ya, za], [sx1, yb, zb], [sx1, yb - 0.4, zb], 'concreto', CON);
  };
  box(55.8, sx1, 0, 0.3, 11.3, 18.1, CON3);
  for (const y of [3.2, 9.2]) box(55.8, sx1, y - 0.4, y, 16.4, 18.1, CON2);
  for (const y of [PM, PT]) box(55.8, sx1, y - 0.4, y, 11.2, 12.6, CON2);
  tramo(0.4, 12.0, 3.2, 16.5);
  tramo(3.2, 16.5, PM, 12.5);
  tramo(PM, 12.5, 9.2, 16.5);
  tramo(9.2, 16.5, PT, 12.5);
}
