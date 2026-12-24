export const medidas = { ancho: 12.5, fondo: 5.0, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x705646, BRD = 0x57443a, BRL = 0x7d6350;
  const WH = 0xd9d9d4, SOF = 0xc4c5c1, FR = 0xe6e8e8, ROOF = 0x6c6e6b;
  const OCH = 0xd0a76c, GATE = 0xd2d0d6, SH = 0x59605b, SHD = 0x474e4a;
  const ZF = 1.5, ZB = 4.6, ZX = 0.9;

  // ---------- Main volumes ----------
  caja(0.12, 6.0, 0, 10.2, ZF, ZB, 'ladrillo', BR);
  caja(6.0, 11.9, 0, 9.1, ZF, ZB, 'ladrillo', BR);
  caja(2.3, 5.95, 7.9, 10.7, ZX, ZB - 0.02, 'ladrillo', BR);
  caja(2.25, 6.0, 7.74, 7.9, ZX - 0.05, ZF + 0.05, 'liso', WH);

  // Soldier-course brick bands
  caja(2.29, 5.96, 7.9, 8.14, ZX - 0.02, ZX + 0.05, 'ladrillo', BRL);
  caja(2.29, 5.96, 10.44, 10.7, ZX - 0.02, ZX + 0.05, 'ladrillo', BRD);
  caja(0.12, 2.3, 9.98, 10.2, ZF - 0.02, ZF + 0.05, 'ladrillo', BRD);
  caja(6.0, 11.92, 8.86, 9.1, ZF - 0.02, ZF + 0.05, 'ladrillo', BRD);
  caja(11.85, 11.92, 8.86, 9.1, ZF, ZB, 'ladrillo', BRD);

  // ---------- Windows with latticed side leaves ----------
  function vent(cara, a0, a1, y0, y1, p, izq, der, w, vidrio){
    let c0 = a0, c1 = a1;
    if (izq) {
      ventana(cara, a0, a0 + w, y0, y1, p, {vidrio: 0x8793a0, marco: FR, grosor: 0.05, nx: 2, ny: 4});
      c0 = a0 + w;
    }
    if (der) {
      ventana(cara, a1 - w, a1, y0, y1, p, {vidrio: 0x8793a0, marco: FR, grosor: 0.05, nx: 2, ny: 4});
      c1 = a1 - w;
    }
    ventana(cara, c0, c1, y0, y1, p, {vidrio: vidrio, marco: FR, grosor: 0.05});
  }
  function dintel(a0, a1, y){
    caja(a0 - 0.05, a1 + 0.05, y, y + 0.22, ZF - 0.02, ZF + 0.05, 'ladrillo', BRD);
  }
  function alfeizar(a0, a1, y, p){
    caja(a0 - 0.04, a1 + 0.04, y - 0.07, y, p - 0.09, p + 0.05, 'liso', WH);
  }

  // Left wing, three visible floors
  vent('frente', 0.6, 1.95, 8.8, 9.92, ZF, true, true, 0.29, 0x26364d);
  alfeizar(0.6, 1.95, 8.8, ZF);
  vent('frente', 0.38, 2.26, 6.1, 7.42, ZF, true, true, 0.45, 0xaeb8c0);
  dintel(0.38, 2.26, 7.44);
  alfeizar(0.38, 2.26, 6.1, ZF);
  vent('frente', 0.38, 2.36, 3.62, 4.92, ZF, true, true, 0.48, 0x8b989e);
  dintel(0.38, 2.36, 4.94);
  vent('frente', 2.85, 5.3, 3.62, 4.92, ZF, true, true, 0.5, 0xa9b1b5);
  dintel(2.85, 5.3, 4.94);

  // Small bathroom window with louvre above
  ventana('frente', 4.15, 5.1, 6.45, 7.18, ZF, {vidrio: 0x56646f, marco: FR, grosor: 0.05, nx: 2, ny: 1});
  caja(4.15, 5.1, 7.2, 7.48, ZF - 0.05, ZF + 0.05, 'metal', 0x4c4d4c);
  for (let i = 0; i < 3; i++) {
    caja(4.15, 5.1, 7.22 + i * 0.09, 7.26 + i * 0.09, ZF - 0.09, ZF, 'metal', WH);
  }
  alfeizar(4.15, 5.1, 6.45, ZF);
  caja(0.72, 0.87, 8.02, 8.17, ZF - 0.05, ZF + 0.02, 'metal', 0x2f2c2a);

  // Projecting top-floor bay
  vent('frente', 2.52, 5.62, 8.72, 10.34, ZX, true, true, 0.5, 0x929dab);
  ventana('frente', 2.52, 5.62, 8.36, 8.72, ZX, {vidrio: 0x8994a1, marco: FR, grosor: 0.05, nx: 6, ny: 1});
  alfeizar(2.52, 5.62, 8.36, ZX);

  // Right wing, half a level lower
  vent('frente', 6.2, 8.4, 7.42, 8.78, ZF, true, false, 0.48, 0x5d6c94);
  vent('frente', 9.35, 11.6, 7.42, 8.78, ZF, false, true, 0.55, 0xafbcc6);
  vent('frente', 6.25, 8.45, 4.84, 6.18, ZF, true, false, 0.52, 0x8d9ca2);
  vent('frente', 9.35, 11.6, 4.84, 6.18, ZF, false, true, 0.55, 0x99a8b0);
  dintel(6.25, 8.45, 6.2);
  dintel(9.35, 11.6, 6.2);
  alfeizar(6.2, 8.4, 7.42, ZF);
  alfeizar(9.35, 11.6, 7.42, ZF);
  alfeizar(6.25, 8.45, 4.84, ZF);
  alfeizar(9.35, 11.6, 4.84, ZF);

  // Right side facade
  const filas = [[7.42, 8.78], [4.84, 6.18], [1.2, 2.5]];
  for (let i = 0; i < 3; i++) {
    const y0 = filas[i][0], y1 = filas[i][1];
    ventana('der', 1.85, 2.45, y0, y1, 11.9, {vidrio: 0x9aa9b2, marco: FR, grosor: 0.05, nx: 2, ny: 4});
    vent('der', 3.0, 4.25, y0, y1, 11.9, false, true, 0.4, 0x8d9ca6);
  }

  // Back facade
  for (let i = 0; i < 4; i++) {
    const y = 1.1 + i * 2.53;
    vent('fondo', 0.8, 2.5, y, y + 1.25, ZB, true, false, 0.42, 0x7f8d98);
    vent('fondo', 3.6, 5.3, y, y + 1.25, ZB, false, true, 0.42, 0x7f8d98);
  }
  for (let i = 0; i < 3; i++) {
    const y = [1.2, 4.84, 7.42][i];
    vent('fondo', 6.7, 8.6, y, y + 1.3, ZB, true, false, 0.45, 0x7f8d98);
    vent('fondo', 9.4, 11.3, y, y + 1.3, ZB, false, true, 0.45, 0x7f8d98);
  }

  // ---------- Roofs and wide white eaves ----------
  function alero(x0, x1, y, z0, z1){
    caja(x0 + 0.05, x1 - 0.05, y, y + 0.08, z0 + 0.05, z1 - 0.05, 'liso', SOF);
    caja(x0, x1, y + 0.08, y + 0.22, z0, z1, 'liso', WH);
  }
  // Lower left roof
  alero(0, 2.35, 10.2, 0.95, 5.0);
  inclinado(0, 2.3, 10.42, 0.97, 10.72, 2.9, 'concreto', ROOF);
  inclinado(0, 2.3, 10.72, 2.9, 10.42, 4.98, 'concreto', ROOF);
  cuad([0.01, 10.42, 0.97], [0.01, 10.72, 2.9], [0.01, 10.42, 4.98], [0.01, 10.42, 2.9], 'liso', WH);

  // Upper roof over the bay
  alero(1.75, 6.5, 10.7, 0.3, 5.0);
  const ty = 10.92, tr = 11.35;
  cuad([1.77, ty, 0.32], [6.48, ty, 0.32], [5.6, tr, 2.7], [2.65, tr, 2.7], 'concreto', ROOF);
  cuad([6.48, ty, 4.98], [1.77, ty, 4.98], [2.65, tr, 2.7], [5.6, tr, 2.7], 'concreto', ROOF);
  cuad([1.77, ty, 4.98], [1.77, ty, 0.32], [2.65, tr, 2.7], [2.65, tr, 2.7], 'concreto', ROOF);
  cuad([6.48, ty, 0.32], [6.48, ty, 4.98], [5.6, tr, 2.7], [5.6, tr, 2.7], 'concreto', ROOF);

  // Right wing hipped roof
  alero(5.96, 12.5, 9.1, 0.85, 5.0);
  const ry = 9.32, rr = 9.85;
  cuad([5.98, ry, 0.87], [12.48, ry, 0.87], [10.6, rr, 2.95], [5.98, rr, 2.95], 'concreto', ROOF);
  cuad([12.48, ry, 4.98], [5.98, ry, 4.98], [5.98, rr, 2.95], [10.6, rr, 2.95], 'concreto', ROOF);
  cuad([12.48, ry, 0.87], [12.48, ry, 4.98], [10.6, rr, 2.95], [10.6, rr, 2.95], 'concreto', ROOF);

  // Brick chimney and metal flues
  caja(4.3, 5.05, 11.0, 11.85, 2.4, 3.1, 'ladrillo', BRD);
  caja(4.25, 5.1, 11.85, 11.93, 2.35, 3.15, 'concreto', 0x5b5450);
  for (let i = 0; i < 2; i++) {
    const x = 4.42 + i * 0.3;
    caja(x, x + 0.17, 11.9, 12.48, 2.66, 2.83, 'metal', 0xc3c6c8);
    caja(x - 0.05, x + 0.22, 12.48, 12.6, 2.61, 2.88, 'metal', 0x8d9194);
  }
  caja(8.15, 8.32, 9.5, 10.2, 2.4, 2.57, 'metal', 0xb9bcbe);
  caja(8.08, 8.39, 10.2, 10.32, 2.33, 2.64, 'metal', 0x7f8385);
  caja(8.11, 8.36, 10.02, 10.08, 2.36, 2.61, 'metal', 0x7f8385);

  // White downpipes
  caja(0.16, 0.26, 2.6, 10.22, ZF - 0.11, ZF + 0.02, 'liso', WH);
  caja(6.03, 6.13, 2.6, 9.12, ZF - 0.11, ZF + 0.02, 'liso', WH);
  caja(8.78, 8.9, 2.6, 9.0, ZF - 0.12, ZF + 0.02, 'liso', WH);
  caja(8.78, 8.9, 8.9, 9.12, ZX + 0.05, ZF + 0.02, 'liso', WH);
  caja(5.8, 5.9, 10.3, 10.72, ZX - 0.1, ZX + 0.02, 'liso', WH);

  // ---------- Street-front garage ----------
  caja(0, 12.5, 0, 2.72, 0.06, ZF + 0.02, 'liso', OCH);
  caja(0, 12.5, 2.42, 2.6, -0.06, 0.12, 'concreto', 0xc9c6be);
  const pil = [[0, 0.25], [6.05, 6.35], [9.4, 9.7], [12.25, 12.5]];
  for (let i = 0; i < pil.length; i++) {
    caja(pil[i][0], pil[i][1], 0, 2.42, -0.05, 0.1, 'liso', OCH);
  }
  // Ribbed white metal gates
  const port = [[0.25, 6.05], [6.35, 9.4], [9.7, 12.25]];
  for (let g = 0; g < port.length; g++) {
    const a = port[g][0], b = port[g][1];
    caja(a, b, 0.04, 2.42, 0, 0.1, 'metal', GATE);
    caja(a, a + 0.1, 0, 2.42, -0.05, 0.05, 'metal', 0xe2e1e4);
    caja(b - 0.1, b, 0, 2.42, -0.05, 0.05, 'metal', 0xe2e1e4);
    caja(a, b, 2.34, 2.42, -0.05, 0.05, 'metal', 0xe2e1e4);
    const n = Math.round((b - a - 0.2) / 0.24), s = (b - a - 0.2) / n;
    for (let i = 0; i < n; i++) {
      const x = a + 0.1 + i * s;
      caja(x + 0.04, x + s - 0.04, 0.06, 2.34, -0.03, 0.03, 'metal', GATE);
      pano('frente', x + s - 0.04, x + s, 0.06, 2.34, -0.005, 'metal', 0x9998a2);
    }
  }
  // Grey shingle coping, three overlapping courses
  for (let i = 0; i < 3; i++) {
    caja(0, 12.5, 2.6 + i * 0.12, 2.72 + i * 0.12, -0.1 + i * 0.15, 0.55, 'concreto', i % 2 ? SHD : SH);
  }
  caja(0, 12.5, 2.96, 3.0, 0.3, 0.6, 'concreto', SHD);

  // Translucent white vaults over the carport
  const N = 12, z0 = 0.55, z1 = ZF + 0.02, W = 12.5 / 3;
  for (let k = 0; k < 3; k++) {
    for (let i = 0; i < N; i++) {
      const t0 = i / N, t1 = (i + 1) / N;
      const xa = (k + t0) * W, xb = (k + t1) * W;
      const ya = 2.93 + 0.6 * Math.sin(Math.PI * t0);
      const yb = 2.93 + 0.6 * Math.sin(Math.PI * t1);
      const col = i % 3 === 0 ? 0xc9cecd : 0xdadedc;
      cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'liso', col);
      cuad([xa, 2.7, z0], [xb, 2.7, z0], [xb, yb, z0], [xa, ya, z0], 'liso', 0xc3c9c8);
    }
  }
  pano('izq', 0.55, ZF, 2.7, 2.95, 0.01, 'liso', WH);
  pano('der', 0.55, ZF, 2.7, 2.95, 12.49, 'liso', WH);

  // Mushroom-shaped translucent canopy
  const cx = 2.6, cz = 0.98, R = 0.5;
  caja(cx - 0.05, cx + 0.05, 2.9, 4.62, cz - 0.05, cz + 0.05, 'liso', WH);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    cuad([cx + R * ca, 4.4, cz + R * sa], [cx + R * cb, 4.4, cz + R * sb],
         [cx + 0.28 * cb, 4.56, cz + 0.28 * sb], [cx + 0.28 * ca, 4.56, cz + 0.28 * sa], 'liso', 0xb9bfbd);
    cuad([cx + 0.28 * ca, 4.56, cz + 0.28 * sa], [cx + 0.28 * cb, 4.56, cz + 0.28 * sb],
         [cx, 4.62, cz], [cx, 4.62, cz], 'liso', 0xcdd2d0);
  }
}
