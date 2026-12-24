export const medidas = { ancho: 7.3, fondo: 10.2, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d5d8, GRIS = 0xa9b4bd, CREMA = 0xd0c4a4, PUERTA = 0xbdb8a8, RIB = 0xcac5b5;
  const HIERRO = 0xb0aa9a, OSCURO = 0x17171a, LADR = 0xa8674a, NEGRO = 0x2b2a2a;
  const ZF = 1.3, VX = 3.14;
  const HL = 7.28, HV = 6.97, HR = 7.24;
  const xl = z => 0.41 - 0.0421 * z;
  const xr = z => 6.99 + 0.0294 * z;
  const zb = (x, off) => 9.5 + 0.0959 * x + off;
  const L1 = xl(ZF), R1 = xr(ZF), L2 = 0.03, R2 = 7.27;
  const ZL = zb(L2, -0.06), ZR = zb(R2, -0.06), ZV = zb(VX, -0.06);

  // ---------- main volume ----------
  caja(0.44, 6.96, 0, 6.85, 1.36, 9.35, 'concreto', 0xb5b3ad);
  // upper front wall, with its valley-shaped top edge
  cuad([L1, 4.9, ZF], [VX, 4.9, ZF], [VX, HV, ZF], [L1, HL, ZF], 'liso', BLANCO);
  cuad([VX, 4.9, ZF], [R1, 4.9, ZF], [R1, HR, ZF], [VX, HV, ZF], 'liso', BLANCO);
  // blue-grey painted lower band
  pano('frente', L1, R1, 4.95, 5.76, ZF - 0.012, 'liso', GRIS);
  // dark interior wall behind the grilles
  pano('frente', L1, R1, 0, 4.95, ZF, 'liso', OSCURO);
  // party walls
  cuad([L1, 0, ZF], [L2, 0, ZL], [L2, HL, ZL], [L1, HL, ZF], 'ladrillo', LADR);
  cuad([R1, 0, ZF], [R2, 0, ZR], [R2, HR, ZR], [R1, HR, ZF], 'ladrillo', LADR);
  cuad([0.41, 0, 0], [L1, 0, ZF], [L1, 5.0, ZF], [0.41, 4.38, 0], 'ladrillo', LADR);
  cuad([6.99, 0, 0], [R1, 0, ZF], [R1, 5.0, ZF], [6.99, 4.38, 0], 'ladrillo', LADR);
  // back wall
  cuad([L2, 0, ZL], [VX, 0, ZV], [VX, HV, ZV], [L2, HL, ZL], 'ladrillo', LADR);
  cuad([VX, 0, ZV], [R2, 0, ZR], [R2, HR, ZR], [VX, HV, ZV], 'ladrillo', LADR);
  cuad([L2, 3.55, zb(L2, -0.045)], [R2, 3.55, zb(R2, -0.045)], [R2, 3.8, zb(R2, -0.045)], [L2, 3.8, zb(L2, -0.045)], 'concreto', 0x9a958b);
  const atras = (a, b, y0, y1, mat, c, off) =>
    cuad([a, y0, zb(a, off)], [b, y0, zb(b, off)], [b, y1, zb(b, off)], [a, y1, zb(a, off)], mat, c);
  for (const [a, b, y0, y1] of [[1.0, 2.3, 4.9, 6.0], [4.6, 5.9, 4.9, 6.0], [4.6, 5.9, 1.3, 2.4]]) {
    atras(a - 0.07, b + 0.07, y0 - 0.07, y1 + 0.07, 'metal', 0x4a423c, -0.04);
    atras(a, (a + b) / 2 - 0.02, y0, y1, 'vidrio', 0x39434b, -0.02);
    atras((a + b) / 2 + 0.02, b, y0, y1, 'vidrio', 0x39434b, -0.02);
  }
  atras(1.2, 2.1, 0, 2.15, 'metal', 0x6b665e, -0.03);

  // ---------- upper roof: two metal slopes falling to a valley ----------
  const N = 14, Z0 = 1.12;
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N;
    const c = i % 3 === 0 ? 0x6d6a67 : (i % 3 === 1 ? 0x7c7975 : 0x746960);
    const l0 = Z0 + (ZL - Z0) * t0, l1 = Z0 + (ZL - Z0) * t1;
    const v0 = Z0 + (ZV - Z0) * t0, v1 = Z0 + (ZV - Z0) * t1;
    const r0 = Z0 + (ZR - Z0) * t0, r1 = Z0 + (ZR - Z0) * t1;
    cuad([xl(l0), HL + 0.03, l0], [VX, HV + 0.03, v0], [VX, HV + 0.03, v1], [xl(l1), HL + 0.03, l1], 'metal', c);
    cuad([VX, HV + 0.03, v0], [xr(r0) - 0.01, HR + 0.03, r0], [xr(r1) - 0.01, HR + 0.03, r1], [VX, HV + 0.03, v1], 'metal', c);
  }
  const A = xl(Z0), B = xr(Z0);
  cuad([A, HL - 0.03, Z0], [VX, HV - 0.03, Z0], [VX, HV + 0.035, Z0], [A, HL + 0.035, Z0], 'metal', NEGRO);
  cuad([VX, HV - 0.03, Z0], [B, HR - 0.03, Z0], [B, HR + 0.035, Z0], [VX, HV + 0.035, Z0], 'metal', NEGRO);
  cuad([A, HL - 0.03, Z0], [VX, HV - 0.03, Z0], [VX, HV - 0.03, ZF], [A, HL - 0.03, ZF], 'metal', NEGRO);
  cuad([VX, HV - 0.03, Z0], [B, HR - 0.03, Z0], [B, HR - 0.03, ZF], [VX, HV - 0.03, ZF], 'metal', NEGRO);
  caja(1.66, 1.70, 6.93, 7.12, 1.2, ZF, 'metal', NEGRO);
  caja(5.80, 5.84, 6.93, 7.12, 1.2, ZF, 'metal', NEGRO);

  // ---------- upper windows with cream surrounds ----------
  const borde = (a, b, y0, y1) => {
    const g = 0.08, z = ZF - 0.03;
    caja(a - g, b + g, y1, y1 + g, z, ZF, 'liso', CREMA);
    caja(a - g, b + g, y0 - g, y0, z, ZF, 'liso', CREMA);
    caja(a - g, a, y0, y1, z, ZF, 'liso', CREMA);
    caja(b, b + g, y0, y1, z, ZF, 'liso', CREMA);
  };
  borde(0.86, 2.35, 5.8, 6.8);
  ventana('frente', 0.86, 2.35, 5.8, 6.8, ZF, {vidrio: 0x69737d, marco: 0x5a4a40, grosor: 0.04, saliente: 0.04});
  caja(1.19, 1.23, 5.83, 6.77, ZF - 0.04, ZF, 'metal', 0xb9b6ae);
  for (let i = 0; i < 8; i++) pano('frente', 1.32 + i * 0.125, 1.345 + i * 0.125, 5.85, 6.75, ZF - 0.025, 'liso', 0x7d8791);
  borde(3.65, 4.6, 5.8, 6.76);
  ventana('frente', 3.65, 4.6, 5.8, 6.76, ZF, {vidrio: 0x34383d, marco: 0x40352f, grosor: 0.045, saliente: 0.04});
  caja(3.87, 3.93, 5.82, 6.74, ZF - 0.06, ZF, 'metal', 0x40352f);
  borde(5.04, 5.96, 5.82, 6.76);
  ventana('frente', 5.04, 5.96, 5.82, 6.76, ZF, {vidrio: 0x3a3b3d, marco: 0x5a4c42, grosor: 0.04, saliente: 0.04});
  caja(5.49, 5.53, 5.85, 6.73, ZF - 0.045, ZF, 'metal', 0xb3b1aa);
  for (let i = 0; i < 9; i++) pano('frente', 5.08, 5.92, 5.91 + i * 0.09, 5.93 + i * 0.09, ZF - 0.025, 'liso', 0x55504b);

  // downpipe with green funnel, slightly leaning
  caja(3.17, 3.36, 6.64, 6.84, ZF - 0.16, ZF, 'metal', 0x3f7258);
  caja(3.22, 3.31, 6.84, 6.96, ZF - 0.12, ZF, 'metal', 0x55806a);
  for (let i = 0; i < 6; i++) {
    const x = 3.25 + i * 0.027, y = 6.66 - i * 0.29;
    caja(x, x + 0.085, y - 0.31, y, ZF - 0.09, ZF, 'metal', i === 2 ? 0x8d9296 : 0x55595d);
  }

  // ---------- corrugated canopy ----------
  const CZ = -0.7, CY = 4.1, CY2 = 5.02;
  const tonos = [0x9a9b9b, 0x8b8a88, 0xa5a6a6, 0x857468, 0x949494, 0x7d736c, 0xa0a09e];
  const W = 60, paso = 6.58 / W;
  for (let i = 0; i < W; i++) {
    const x = 0.41 + i * paso, m = x + paso / 2, e = x + paso;
    const hoja = Math.floor(i / 8);
    const c = tonos[(hoja * 3 + (i % 5 === 0 ? 1 : 0)) % 7];
    const zf = CZ + (hoja % 3) * 0.05, yf = CY + (hoja % 3) * 0.023;
    cuad([x, yf, zf], [m, yf + 0.045, zf], [m, CY2 + 0.045, ZF], [x, CY2, ZF], 'metal', c);
    cuad([m, yf + 0.045, zf], [e, yf, zf], [e, CY2, ZF], [m, CY2 + 0.045, ZF], 'metal', c);
  }
  // overlapping loose sheets near the wall
  const chapas = [[0.45, 1.7, 0x77716c], [1.75, 2.9, 0x9c9d9d], [2.95, 3.9, 0x7a625a], [4.0, 5.2, 0x858583], [5.3, 6.9, 0x6c6865]];
  for (let i = 0; i < chapas.length; i++) {
    const z = 0.55 + (i % 2) * 0.2;
    const y = CY + (z - CZ) * 0.46 + 0.05;
    inclinado(chapas[i][0], chapas[i][1], y, z, CY2 + 0.07, ZF, 'metal', chapas[i][2]);
  }
  caja(0.41, 4.25, 5.03, 5.1, ZF - 0.07, ZF, 'liso', 0x2c4a86);
  // bent sheet hanging from the front edge
  cuad([2.55, 4.13, -0.68], [2.85, 4.13, -0.68], [2.78, 3.98, -0.7], [2.68, 3.95, -0.7], 'metal', 0x8b8a88);
  // supporting beam and purlins
  caja(0.41, 6.99, 4.22, 4.38, 0.02, 0.12, 'metal', 0x39332f);
  caja(0.41, 1.5, 4.05, 4.24, 0, 0.12, 'liso', 0x74513b);
  for (const x of [0.45, 1.6, 3.1, 4.62, 5.6, 6.85])
    cuad([x, 4.09, -0.6], [x + 0.05, 4.09, -0.6], [x + 0.05, 4.98, ZF], [x, 4.98, ZF], 'metal', NEGRO);

  // ---------- pillars ----------
  caja(1.46, 1.78, 0, 4.36, 0, 0.35, 'concreto', 0xc3c4c6);
  caja(6.7, 6.99, 0, 4.36, 0, 0.35, 'concreto', 0xc2c3c5);
  caja(6.66, 6.99, 0, 0.55, -0.1, 0.35, 'concreto', 0x9b958a);
  pano('frente', 1.6, 1.68, 0.8, 1.02, -0.01, 'liso', 0x56657f);
  pano('frente', 6.76, 6.93, 1.72, 1.77, -0.01, 'liso', 0x4b6ca8);
  pano('frente', 6.8, 6.84, 1.6, 1.9, -0.01, 'liso', 0x4b6ca8);
  pano('frente', 6.76, 6.92, 1.36, 1.42, -0.01, 'liso', 0x77757c);

  // ---------- left bay: mesh enclosure and narrow barred door ----------
  caja(0.41, 1.46, 0, 0.45, 0, 1.3, 'concreto', 0x8a857b);
  pano('frente', 0.41, 1.46, 0.45, 4.06, 0.1, 'liso', 0x37332d);
  for (let i = 0; i < 11; i++) pano('frente', 0.44 + i * 0.055, 0.449 + i * 0.055, 0.45, 4.05, 0.07, 'metal', 0x8b877d);
  for (let i = 0; i < 64; i++) pano('frente', 0.42, i > 50 ? 1.44 : 1.02, 0.48 + i * 0.056, 0.489 + i * 0.056, 0.07, 'metal', 0x8b877d);
  for (const x of [0.41, 0.98, 1.08, 1.41]) caja(x, x + 0.05, 0.45, 4.06, 0.02, 0.1, 'metal', 0xc3c0b6);
  for (const y of [0.45, 1.05, 1.85, 3.28, 4.01]) caja(0.41, 1.03, y, y + 0.045, 0.02, 0.1, 'metal', 0xc3c0b6);
  for (const y of [0.45, 2.05, 3.22, 4.01]) caja(1.03, 1.46, y, y + 0.05, 0.02, 0.1, 'metal', 0xc3c0b6);
  for (const x of [1.18, 1.26, 1.34]) caja(x, x + 0.018, 0.5, 3.22, 0.03, 0.1, 'metal', 0xc9c6bd);
  for (const y of [0.78, 1.25, 1.7, 2.45, 2.88])
    cuad([1.269 - 0.055, y, 0.025], [1.269, y - 0.06, 0.025], [1.269 + 0.055, y, 0.025], [1.269, y + 0.06, 0.025], 'metal', 0xd6d3ca);
  // wooden boards nailed across
  cuad([0.41, 2.98, 0.01], [0.62, 2.9, 0.01], [0.62, 3.14, 0.01], [0.41, 3.2, 0.01], 'liso', 0xb39a70);
  cuad([0.42, 2.86, 0.005], [1.1, 3.02, 0.005], [1.1, 3.25, 0.005], [0.42, 3.12, 0.005], 'liso', 0xa98f66);
  aviso('frente', 0.46, 0.8, 3.36, 3.52, 0.01, '188 C 40', {fondo: 0x2f3a36, tinta: 0xe0e0d8});

  // ---------- garage gates ----------
  const G0 = 1.78, G1 = 6.7, GT = 2.85;
  caja(G0, G1, 0.05, GT, 0.06, 0.12, 'metal', PUERTA);
  for (let i = 0; i < 48; i++) {
    const x = G0 + 0.04 + i * 0.1015;
    caja(x, x + 0.045, 0.1, GT - 0.06, 0.035, 0.06, 'metal', i % 7 === 3 ? 0xc1bba9 : RIB);
  }
  caja(G0, G1, GT - 0.06, GT, 0.02, 0.12, 'metal', 0xcbc6b7);
  caja(G0, G1, 0.05, 0.11, 0.02, 0.12, 'metal', 0x9d978a);
  for (const x of [3.04, 4.7, 5.74, 6.1]) {
    pano('frente', x - 0.012, x + 0.012, 0.06, GT, 0.012, 'liso', 0x4b4640);
    caja(x + 0.012, x + 0.06, 0.06, GT, 0.015, 0.06, 'metal', 0xc6c1b2);
    caja(x - 0.06, x - 0.012, 0.06, GT, 0.015, 0.06, 'metal', 0xc6c1b2);
  }
  // wicket door on the right
  caja(6.4, 6.7, 2.42, 2.47, 0.015, 0.06, 'metal', 0xcbc6b7);
  caja(5.8, 6.7, 2.5, 2.54, 0.015, 0.06, 'metal', 0xcbc6b7);
  caja(6.4, 6.45, 0.08, 2.45, 0.015, 0.06, 'metal', 0xcbc6b7);
  pano('frente', 6.45, 6.465, 0.08, 2.42, 0.02, 'liso', 0x4b4640);
  // hinges, bolts, lock plate and rust
  for (const [x, y] of [[3.04, 0.25], [3.04, 1.55], [3.04, 2.35], [5.74, 1.5], [6.1, 1.5], [5.74, 0.5], [6.1, 0.5]])
    caja(x - 0.05, x + 0.05, y, y + 0.06, -0.01, 0.06, 'metal', 0x8b8272);
  caja(3.7, 3.92, 0.82, 1.06, 0.015, 0.06, 'metal', 0xb3ac9b);
  pano('frente', 3.79, 3.84, 0.91, 0.96, 0.01, 'liso', 0x3a3029);
  pano('frente', 2.93, 3.03, 2.65, 2.84, 0.01, 'liso', 0x5d4536);
  pano('frente', 1.9, 3.0, 2.4, 2.45, 0.03, 'liso', 0x5f564c);
  pano('frente', 2.45, 2.9, 2.37, 2.42, 0.025, 'liso', 0x3f3a36);
  pano('frente', 2.97, 3.03, 2.0, 2.4, 0.01, 'liso', 0x6b5545);
  pano('frente', 4.0, 4.06, 1.36, 1.41, 0.03, 'liso', 0x2c2826);
  pano('frente', 4.24, 4.27, 1.2, 1.48, 0.03, 'liso', 0x2c2826);

  // ---------- spiked grille above the gates ----------
  for (const x of [1.79, 4.6, 5.5, 6.63]) caja(x, x + 0.06, GT, 4.3, 0.06, 0.12, 'metal', 0x4a4540);
  for (const y of [3.05, 3.35, 3.65]) caja(G0, G1, y, y + 0.025, 0.07, 0.1, 'metal', HIERRO);
  for (let i = 0; i < 29; i++) {
    const x = 1.9 + i * 0.167;
    caja(x, x + 0.022, GT, 3.82, 0.06, 0.085, 'metal', HIERRO);
    cuad([x - 0.014, 3.82, 0.07], [x + 0.036, 3.82, 0.07], [x + 0.018, 3.88, 0.07], [x + 0.004, 3.88, 0.07], 'metal', 0xc2bcac);
    if (i < 28) {
      const s = x + 0.083;
      cuad([s - 0.012, GT, 0.075], [s + 0.012, GT, 0.075], [s + 0.03, 3.13, 0.075], [s + 0.012, 3.13, 0.075], 'metal', HIERRO);
      cuad([s - 0.012, GT, 0.075], [s + 0.012, GT, 0.075], [s - 0.012, 3.13, 0.075], [s - 0.03, 3.13, 0.075], 'metal', HIERRO);
    }
  }
  // lattice truss under the canopy
  caja(G0, G1, 3.92, 3.95, 0.08, 0.11, 'metal', 0x4a4540);
  for (let i = 0; i < 16; i++) {
    const x = G0 + i * 0.3075, m = x + 0.154, e = x + 0.3075;
    cuad([x, 3.94, 0.09], [x + 0.025, 3.94, 0.09], [m + 0.012, 4.24, 0.09], [m - 0.012, 4.24, 0.09], 'metal', 0x4a4540);
    cuad([e - 0.025, 3.94, 0.09], [e, 3.94, 0.09], [m + 0.012, 4.24, 0.09], [m - 0.012, 4.24, 0.09], 'metal', 0x4a4540);
  }
  // coil of white cable hanging on the grille
  for (let k = 0; k < 2; k++) {
    const r = 0.17 + k * 0.035, cx = 3.48 + k * 0.03, cy = 2.9 - k * 0.03, z = 0.012 - k * 0.006;
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6, q = r - 0.014;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), z], [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
           [cx + q * Math.cos(b), cy + q * Math.sin(b), z], [cx + q * Math.cos(a), cy + q * Math.sin(a), z], 'liso', 0xd9d8d3);
    }
  }
  caja(3.38, 3.395, 3.0, 3.94, 0.01, 0.09, 'liso', 0xd0cfca);
}
