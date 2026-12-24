export const medidas = { ancho: 11.5, fondo: 136.2, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xece9e2, BL2 = 0xdedad0, CREMA = 0xcfc6b2, NICHO = 0xa79d8a, OSC = 0x2b2c30;
  const TEJ = [0xa9674a, 0xb5734f, 0x9c5f47, 0xb06c50];
  const CX = 5.75, L = 60, F = 136;
  const YE = 4.15, YR = 6.8;

  // ---------- base, niche blocks and entablature ----------
  caja(0.1, 11.4, 0, 0.22, 0, F, 'concreto', 0xb3aca0);
  caja(2.9, 8.6, 0.22, 3.55, 2.7, L - 2, 'liso', BL2);
  caja(2.9, 8.6, 0.22, 3.55, L + 1.5, F - 2.2, 'liso', BL2);
  caja(0.25, 11.25, 3.55, YE, 0, L, 'liso', BL);
  caja(0.25, 11.25, 3.55, YE, L, F, 'liso', BL2);
  // entablature mouldings
  caja(0.12, 11.38, 4.0, 4.15, -0.12, 0.05, 'liso', 0xf4f2ec);
  caja(0.2, 11.3, 3.55, 3.64, -0.05, 0.05, 'liso', BL2);
  caja(0.02, 0.3, 4.02, 4.17, 0, L, 'liso', 0x8d5a45);
  caja(11.2, 11.48, 4.02, 4.17, 0, L, 'liso', 0x8d5a45);

  // ---------- columns ----------
  function columna(x, z){
    caja(x - 0.24, x + 0.24, 0.22, 3.55, z - 0.24, z + 0.24, 'liso', BL);
    caja(x - 0.31, x + 0.31, 0.22, 0.5, z - 0.31, z + 0.31, 'liso', BL2);
    caja(x - 0.31, x + 0.31, 3.33, 3.55, z - 0.31, z + 0.31, 'liso', 0xf4f2ec);
  }
  const n1 = 18;
  for (let i = 0; i <= n1; i++) {
    const z = 0.36 + i * (L - 0.72) / n1;
    columna(0.6, z);
    columna(10.9, z);
  }
  const n2 = 21;
  for (let i = 1; i <= n2; i++) {
    const z = L + (i * (F - L - 0.36)) / n2;
    columna(0.6, z);
    columna(10.9, z);
  }
  for (const x of [3.85, 7.65]) {
    columna(x, 0.36);
    columna(x, F - 0.36);
  }

  // ---------- burial niches ----------
  rejilla(3.0, 8.5, 0.4, 3.4, 7, 5, (a0, a1, y0, y1) => {
    ventana('frente', a0 + 0.09, a1 - 0.09, y0 + 0.07, y1 - 0.07, 2.7,
      {vidrio: 0x77705f, marco: CREMA, grosor: 0.06, saliente: 0.05});
  }, {margenX: 0, margenY: 0});
  for (let i = 0; i < 7; i++) {
    for (let j = 0; j < 4; j++) {
      const a = 3.05 + i * 0.78, y = 0.45 + j * 0.76;
      pano('fondo', a + 0.08, a + 0.68, y, y + 0.56, F - 2.18, 'liso', NICHO);
    }
  }
  const m1 = 64, p1 = (L - 5) / m1;
  for (let i = 0; i < m1; i++) {
    const z = 2.85 + i * p1;
    for (let j = 0; j < 4; j++) {
      const y = 0.45 + j * 0.76;
      const c = (i * 7 + j * 3) % 5 === 0 ? 0x81796b : ((i + j * 2) % 3 === 0 ? CREMA : NICHO);
      pano('izq', z + 0.1, z + p1 - 0.1, y, y + 0.56, 2.88, 'liso', c);
      pano('der', z + 0.1, z + p1 - 0.1, y, y + 0.56, 8.62, 'liso', c);
    }
  }
  const m2 = 42, p2 = (F - L - 4) / m2;
  for (let i = 0; i < m2; i++) {
    const z = L + 1.65 + i * p2;
    for (let j = 0; j < 3; j++) {
      const y = 0.5 + j * 1.0;
      const c = (i + j) % 3 === 0 ? CREMA : NICHO;
      pano('izq', z + 0.14, z + p2 - 0.14, y, y + 0.75, 2.88, 'liso', c);
      pano('der', z + 0.14, z + p2 - 0.14, y, y + 0.75, 8.62, 'liso', c);
    }
  }

  // ---------- gable ends of the tiled hall ----------
  for (const z of [0, L - 0.05]) {
    cuad([0.1, YE - 0.05, z], [CX, YE - 0.05, z], [CX, YR - 0.03, z], [0.1, YE + 0.02, z], 'liso', BL);
    cuad([CX, YE - 0.05, z], [11.4, YE - 0.05, z], [11.4, YE + 0.02, z], [CX, YR - 0.03, z], 'liso', BL);
  }
  // raking cornice with tile edge
  for (const s of [-1, 1]) {
    const xe = CX + s * 5.73, zf = -0.14;
    cuad([xe, YE - 0.14, zf], [CX, YR - 0.24, zf], [CX, YR - 0.06, zf], [xe, YE + 0.03, zf], 'liso', 0xf4f2ec);
    cuad([xe, YE + 0.03, zf], [CX, YR - 0.06, zf], [CX, YR + 0.02, zf], [xe, YE + 0.1, zf], 'liso', 0x77675b);
    cuad([xe, YE - 0.14, zf], [CX, YR - 0.24, zf], [CX, YR - 0.24, 0.02], [xe, YE - 0.14, 0.02], 'liso', BL2);
  }

  // ---------- oculus, triangular vents, lettering ----------
  const N = 16, OY = 5.5, R = 0.5, R2 = 0.67;
  const pt = (i, r, z) => {
    const t = i * 2 * Math.PI / N;
    return [CX + r * Math.cos(t), OY + r * Math.sin(t), z];
  };
  for (let i = 0; i < N; i += 2) {
    cuad([CX, OY, -0.03], pt(i, R, -0.03), pt(i + 1, R, -0.03), pt(i + 2, R, -0.03), 'vidrio', 0x24272d);
  }
  for (let i = 0; i < N; i++) {
    cuad(pt(i, R, -0.07), pt(i + 1, R, -0.07), pt(i + 1, R2, -0.07), pt(i, R2, -0.07), 'liso', 0xf6f4ef);
    cuad(pt(i, R2, -0.07), pt(i + 1, R2, -0.07), pt(i + 1, R2, 0), pt(i, R2, 0), 'liso', BL2);
    cuad(pt(i, R, -0.07), pt(i + 1, R, -0.07), pt(i + 1, R, 0), pt(i, R, 0), 'liso', 0x8f8b84);
  }
  for (const s of [-1, 1]) {
    cuad([CX + s * 2.75, 4.87, -0.03], [CX + s * 1.65, 4.87, -0.03],
      [CX + s * 1.65, 5.27, -0.03], [CX + s * 2.75, 4.9, -0.03], 'vidrio', OSC);
  }
  aviso('frente', 2.25, 9.25, 4.24, 4.74, -0.03, 'LA VIDA ES SAGRADA', {fondo: BL, tinta: 0x47474a});

  // ---------- clay tile roof ----------
  const nt = 120, dz = (L + 0.14) / nt;
  for (let i = 0; i < nt; i++) {
    const z0 = -0.14 + i * dz, z1 = z0 + dz;
    const c = TEJ[(i * 3 + (i % 7)) % 4], d = TEJ[(i * 5 + (i % 3)) % 4];
    cuad([0.02, YE + 0.05, z0], [0.02, YE + 0.05, z1], [CX, YR, z1], [CX, YR, z0], 'liso', c);
    cuad([11.48, YE + 0.05, z0], [CX, YR, z0], [CX, YR, z1], [11.48, YE + 0.05, z1], 'liso', d);
  }
  caja(CX - 0.14, CX + 0.14, YR - 0.12, YR + 0.07, -0.14, L, 'liso', 0x94583f);

  // ---------- arched metal vault over the rear part ----------
  const S = 14, H = 4.2;
  const arco = i => {
    const u = -1 + 2 * i / S;
    return [CX + u * 5.72, YE + H * (1 - u * u)];
  };
  for (let i = 0; i < S; i++) {
    const [xa, ya] = arco(i), [xb, yb] = arco(i + 1);
    // outer skin, in two shades of sheet metal
    for (let k = 0; k < 8; k++) {
      const za = L + k * (F - L) / 8, zb = L + (k + 1) * (F - L) / 8;
      cuad([xa, ya, za], [xb, yb, za], [xb, yb, zb], [xa, ya, zb], 'metal', k % 2 ? 0x9da1a3 : 0xa6aaac);
    }
    // white edge bands and soffit
    for (const z of [L - 0.02, F]) {
      cuad([xa, ya - 0.38, z], [xb, yb - 0.38, z], [xb, yb, z], [xa, ya, z], 'liso', 0xf1f1ee);
    }
    cuad([xa, ya - 0.38, L - 0.02], [xb, yb - 0.38, L - 0.02], [xb, yb - 0.38, L + 1.8], [xa, ya - 0.38, L + 1.8], 'liso', 0x6b665f);
    // recessed closing walls
    cuad([xa, YE - 0.45, L + 1.6], [xb, YE - 0.45, L + 1.6], [xb, yb, L + 1.6], [xa, ya, L + 1.6], 'liso', 0x5c5853);
    cuad([xa, YE - 0.45, F - 0.2], [xb, YE - 0.45, F - 0.2], [xb, yb, F - 0.2], [xa, ya, F - 0.2], 'liso', 0xc9c6be);
  }
  // rooftop ventilator
  caja(CX - 0.7, CX + 0.7, 8.1, 8.75, 88, 90.5, 'metal', 0xb9bcbd);
}
