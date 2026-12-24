export const medidas = { ancho: 11.4, fondo: 5.5, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9c49a, CREMA2 = 0xcdb585, ROJO = 0x9c4538, GRIS = 0x8d877c;
  const ZINC = 0x9aa3a8, OSC = 0x2b2826, TEJA = 0xb5584a, TEJA2 = 0x984438;
  const VID = 0x39444a, MADERA = 0x7a5c40, VERDE = 0x1f6b4c;
  const L = 0.1, R = 11.3, F = 5.5, T = 2.65;

  // ---------- Main volumes ----------
  caja(L, R, 0, 5.4, 0, F, 'liso', CREMA);
  caja(T, R, 5.4, 7.25, 0, F, 'liso', CREMA);
  // asymmetric gable, front and back
  for (const z of [0, F]) {
    cuad([T, 7.25, z], [R, 7.25, z], [R, 7.65, z], [5.8, 8.2, z], 'liso', z === 0 ? CREMA : GRIS);
  }
  pano('der', 0, F, 7.25, 7.65, R, 'liso', CREMA);

  // ---------- Metal roof, two slopes with fascia ----------
  const zf = -0.25;
  const faldon = (xa, ya, xb, yb) => {
    cuad([xa, ya + 0.12, zf], [xb, yb + 0.12, zf], [xb, yb + 0.12, F], [xa, ya + 0.12, F], 'metal', ZINC);
    cuad([xa, ya - 0.06, zf], [xb, yb - 0.06, zf], [xb, yb + 0.12, zf], [xa, ya + 0.12, zf], 'metal', 0x87939a);
    cuad([xa, ya - 0.06, zf], [xb, yb - 0.06, zf], [xb, yb - 0.06, 0], [xa, ya - 0.06, 0], 'metal', 0x6f777b);
    cuad([xa, ya, F], [xb, yb, F], [xb, yb + 0.12, F], [xa, ya + 0.12, F], 'metal', 0x87939a);
    const n = 9;
    for (let i = 1; i < n; i++) {
      const t = i / n, x = xa + (xb - xa) * t, y = ya + (yb - ya) * t + 0.13;
      cuad([x - 0.03, y, zf], [x + 0.03, y, zf], [x + 0.03, y, F], [x - 0.03, y, F], 'metal', 0x7f898e);
    }
  };
  faldon(T - 0.05, 7.24, 5.8, 8.2);
  faldon(5.8, 8.2, 11.36, 7.65);
  caja(R, 11.38, 7.55, 7.76, zf, F, 'metal', 0x4a4644);
  caja(T - 0.05, T, 7.16, 7.36, zf, F, 'metal', 0x87939a);

  // ---------- Covered terrace, third floor left ----------
  caja(L, T, 5.4, 6.1, 0, 0.15, 'liso', CREMA);
  caja(L, L + 0.12, 5.4, 6.1, 0.15, 2.7, 'liso', CREMA);
  caja(L, T, 5.4, 7.7, 2.7, F, 'liso', CREMA2);
  caja(L, T, 6.02, 6.12, -0.05, 0.17, 'liso', ROJO);
  caja(L + 0.08, T - 0.03, 6.12, 7.05, 0.05, 0.09, 'liso', VERDE);
  baranda('frente', L + 0.05, T - 0.02, 6.12, 0.02, { alto: 0.98, color: 0x174a37, cada: 0.17 });
  caja(L, L + 0.1, 6.1, 7.55, 0.02, 0.12, 'liso', MADERA);
  caja(T - 0.1, T, 6.1, 7.55, 0.02, 0.12, 'liso', MADERA);
  caja(L, T, 7.42, 7.54, 0.02, 0.12, 'liso', MADERA);
  for (let i = 0; i < 7; i++) {
    const x = L + 0.05 + i * 0.4;
    cuad([x, 7.46, -0.3], [x + 0.07, 7.46, -0.3], [x + 0.07, 7.7, 2.7], [x, 7.7, 2.7], 'liso', 0xa58058);
  }
  inclinado(0.02, T + 0.2, 7.55, -0.35, 7.82, 2.9, 'metal', 0x5b5048);
  caja(0.02, T + 0.2, 7.46, 7.56, -0.36, -0.3, 'metal', 0x3c3330);
  techo(L, T, 2.7, F, 7.72, 'metal', 0x6d6a66);
  ventana('frente', 0.9, 2.1, 5.7, 7.2, 2.7, { vidrio: VID, marco: OSC, nx: 2, ny: 1 });

  // ---------- Raw grey rear volume above the roof ----------
  const g0 = 1.8, g1 = 8.3, gz = 4.1;
  caja(g0, g1, 7.0, 8.55, gz, F, 'concreto', GRIS);
  for (const z of [gz, F]) {
    cuad([g0, 8.55, z], [g1, 8.55, z], [g1, 8.8, z], [5, 9.08, z], 'concreto', GRIS);
  }
  pano('der', gz, F, 8.55, 8.8, g1, 'concreto', GRIS);
  const tapa = (xa, ya, xb, yb) => {
    cuad([xa, ya + 0.09, gz - 0.12], [xb, yb + 0.09, gz - 0.12], [xb, yb + 0.09, F], [xa, ya + 0.09, F], 'metal', 0x59606a);
    cuad([xa, ya - 0.02, gz - 0.12], [xb, yb - 0.02, gz - 0.12], [xb, yb + 0.09, gz - 0.12], [xa, ya + 0.09, gz - 0.12], 'metal', 0x33343a);
    cuad([xa, ya - 0.02, gz - 0.12], [xb, yb - 0.02, gz - 0.12], [xb, yb - 0.02, gz], [xa, ya - 0.02, gz], 'metal', 0x33343a);
  };
  tapa(g0, 8.55, 5, 9.08);
  tapa(5, 9.08, g1 + 0.1, 8.79);
  ventana('frente', 3.6, 4.0, 7.95, 8.3, gz, { vidrio: 0x1d2022, marco: 0x4a4540, grosor: 0.04 });
  pano('frente', 7.55, g1, 7.9, 8.72, gz - 0.02, 'liso', 0x3d3b3b);

  // ---------- Red-trimmed windows ----------
  const vf = (a0, a1, y0, y1, marco, nx, ny) => {
    caja(a0, a1, y0, y1, -0.05, 0, 'liso', ROJO);
    ventana('frente', a0 + 0.13, a1 - 0.13, y0 + 0.13, y1 - 0.13, -0.05, { vidrio: VID, marco, grosor: 0.05, saliente: 0.04, nx, ny });
  };
  const vd = (a0, a1, y0, y1, marco, nx, ny) => {
    caja(R, R + 0.04, y0, y1, a0, a1, 'liso', ROJO);
    ventana('der', a0 + 0.13, a1 - 0.13, y0 + 0.13, y1 - 0.13, R + 0.04, { vidrio: VID, marco, grosor: 0.05, saliente: 0.04, nx, ny });
  };
  const BL = 0xc9c7c0, NG = 0x34302d;
  // third floor
  vf(3.05, 4.3, 6.05, 7.2, NG, 3, 3);
  vf(4.95, 6.58, 6.15, 7.38, NG, 4, 3);
  vf(8.6, 10.35, 6.18, 7.38, 0x5a4a40, 4, 3);
  // second floor
  vf(1.2, 2.48, 3.68, 4.85, BL, 5, 3);
  vf(2.97, 4.28, 3.68, 4.85, NG, 4, 3);
  vf(8.65, 10.45, 3.68, 4.9, BL, 5, 3);
  // right side facade
  vd(0.75, 2.4, 6.15, 7.38, NG, 3, 2);
  vd(3.2, 4.85, 6.15, 7.38, NG, 3, 2);
  vd(0.75, 2.4, 3.65, 4.9, NG, 3, 2);
  vd(3.2, 4.85, 3.65, 4.9, NG, 3, 2);

  // ---------- Red bands and corner trim ----------
  caja(L, R, 5.08, 5.3, -0.05, 0, 'liso', ROJO);
  caja(R, R + 0.05, 5.08, 5.3, -0.05, F, 'liso', ROJO);
  caja(R - 0.15, R + 0.04, 0, 7.58, -0.04, 0, 'liso', ROJO);
  caja(R, R + 0.04, 0, 7.55, 0, 0.15, 'liso', ROJO);
  caja(R, R + 0.04, 0, 7.55, F - 0.15, F, 'liso', ROJO);

  // ---------- Corrugated red awning ----------
  const n = 44, w = (11.38 - 0.02) / n;
  for (let i = 0; i < n; i++) {
    const x = 0.02 + i * w;
    inclinado(x, x + w, 3.08, -1.25, 3.55, 0, 'metal', i % 2 ? TEJA : TEJA2);
  }
  caja(0.02, 11.38, 2.98, 3.08, -1.25, -1.17, 'metal', OSC);
  for (let i = 0; i < 8; i++) {
    const x = 0.1 + i * 1.59;
    caja(x, x + 0.06, 2.98, 3.05, -1.2, 0, 'metal', OSC);
    cuad([x + 0.03, 2.35, 0], [x + 0.03, 2.45, 0], [x + 0.03, 3.0, -0.8], [x + 0.03, 2.98, -0.9], 'metal', OSC);
  }
  caja(L, R, 3.5, 3.6, -0.06, 0, 'metal', 0x7a3a30);

  // ---------- Ground floor, front ----------
  caja(L, R, 2.6, 2.76, -0.05, 0, 'liso', ROJO);
  // narrow entrance door
  pano('frente', 0.22, 0.92, 0, 2.6, -0.02, 'metal', OSC);
  ventana('frente', 0.3, 0.84, 1.95, 2.5, -0.02, { vidrio: VID, marco: NG, grosor: 0.04, nx: 2 });
  caja(0.1, 0.22, 0, 2.6, -0.05, 0, 'liso', ROJO);
  caja(0.92, 1.05, 0, 2.6, -0.05, 0, 'liso', ROJO);
  // wide cream panelled front
  pano('frente', 1.05, 7.65, 0.4, 2.6, -0.02, 'liso', CREMA2);
  for (let i = 1; i < 17; i++) {
    const x = 1.05 + i * 6.6 / 17;
    caja(x - 0.012, x + 0.012, 0.4, 2.6, -0.035, 0, 'liso', 0xb59d70);
  }
  caja(1.05, 7.65, 0, 0.4, -0.04, 0, 'liso', 0x9a6258);
  caja(7.65, 7.82, 0, 2.6, -0.05, 0, 'liso', ROJO);
  // dark metal gate with glazed top
  pano('frente', 7.82, 10.7, 0, 2.6, -0.02, 'metal', 0x37302d);
  rejilla(7.86, 10.66, 1.65, 2.52, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, -0.02, { vidrio: VID, marco: NG, grosor: 0.05, saliente: 0.04, nx: 3 });
  }, { margenX: 0.04, margenY: 0.02 });
  for (let i = 0; i <= 12; i++) {
    const x = 7.84 + i * 0.235;
    caja(x - 0.015, x + 0.015, 0.05, 1.62, -0.05, 0, 'metal', 0x211d1c);
  }
  caja(10.7, 10.85, 0, 2.6, -0.05, 0, 'liso', ROJO);

  // ---------- Ground floor, right side ----------
  pano('der', 0.15, F - 0.15, 0, 2.7, R + 0.015, 'ladrillo', 0xa4583f);
  caja(R, R + 0.05, 2.7, 2.85, 0, F, 'liso', ROJO);
  pano('der', 0.6, 1.9, 0, 2.2, R + 0.03, 'metal', OSC);
  pano('der', 2.2, 4.9, 1.95, 2.6, R + 0.03, 'liso', 0xc9743a);
  ventana('der', 2.8, 4.3, 0.9, 1.8, R + 0.02, { vidrio: VID, marco: NG, grosor: 0.05, saliente: 0.05, nx: 3 });

  // ---------- Blank party walls, left and back ----------
  pano('izq', 0, F, 0, 5.4, L - 0.01, 'concreto', 0xb3a68c);
  pano('fondo', L, R, 0, 7.25, F, 'concreto', GRIS);
}
