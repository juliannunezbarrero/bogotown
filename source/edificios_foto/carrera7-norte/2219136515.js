export const medidas = { ancho: 37.7, fondo: 71.3, alto: 8.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xc3c6ca, GRIS2 = 0xd6d8da, JUNTA = 0x83888d, BLANCO = 0xf1f2f3;
  const ROJO = 0xc8432f, LAD = 0xb0684a, OSC = 0x2b2e31, VID = 0x3d4a50, MARCO = 0xa9afb3;
  const CONC = 0x9b9a94, CUB = 0x8d9194, CROMO = 0x70767c, TINTA = 0x2a2c2e, RT = 0xc4262e;

  // ---------- SHOWROOM: recessed glazed base ----------
  caja(5.2, 37.4, 0, 4.2, 1, 20, 'liso', 0x4a4e51);
  caja(37.4, 37.65, 0, 4.2, 1, 20, 'ladrillo', LAD);
  // upper body and roof
  caja(4.6, 37.6, 4.2, 5.9, 0.3, 20, 'liso', GRIS);
  techo(4.7, 37.5, 0.4, 20, 5.93, 'concreto', 0xa3a5a5);
  // fascia / parapets
  caja(4.35, 37.7, 4.2, 6.3, 0, 0.4, 'liso', GRIS);
  caja(4.35, 4.75, 4.2, 6.3, 0.4, 20.2, 'liso', GRIS);
  // soffits
  cuad([4.35, 4.19, 0], [37.7, 4.19, 0], [37.7, 4.19, 1.05], [4.35, 4.19, 1.05], 'liso', 0x8f9396);
  cuad([4.35, 4.19, 1], [5.25, 4.19, 1], [5.25, 4.19, 20], [4.35, 4.19, 20], 'liso', 0x8f9396);
  // panel joints and edge trims, front
  for (let x = 7; x < 37.5; x += 2.65) pano('frente', x - 0.015, x + 0.015, 4.2, 6.3, -0.012, 'liso', JUNTA);
  pano('frente', 4.35, 37.7, 5.24, 5.27, -0.012, 'liso', JUNTA);
  pano('frente', 4.35, 37.7, 6.2, 6.3, -0.016, 'metal', GRIS2);
  pano('frente', 4.35, 37.7, 4.2, 4.28, -0.016, 'metal', 0x9da2a6);
  // left side
  for (let z = 2.65; z < 20; z += 2.65) pano('izq', z - 0.015, z + 0.015, 4.2, 6.3, 4.338, 'liso', JUNTA);
  pano('izq', 0, 20.2, 5.24, 5.27, 4.338, 'liso', JUNTA);
  pano('izq', 0, 20.2, 6.2, 6.3, 4.334, 'metal', GRIS2);
  pano('izq', 0, 20.2, 4.2, 4.28, 4.334, 'metal', 0x9da2a6);
  // right side: brick with concrete ring beam
  pano('der', 0.4, 20, 4.2, 5.4, 37.65, 'ladrillo', LAD);
  pano('der', 0.4, 20, 5.4, 5.9, 37.66, 'concreto', CONC);

  // ---------- Front glazing ----------
  const vanos = [[5.3, 9.9, 3], [9.9, 17.6, 4], [17.6, 18.7, 1], [24, 25.5, 1], [25.5, 33.5, 4], [33.5, 37.35, 2]];
  for (const [a, b, n] of vanos) {
    ventana('frente', a + 0.05, b - 0.05, 0.08, 2.75, 1, {vidrio: VID, marco: MARCO, nx: n});
    if (a < 33) ventana('frente', a + 0.05, b - 0.05, 2.95, 4.15, 1, {vidrio: VID, marco: MARCO, nx: n});
  }
  // opaque panel over the right-hand bay
  caja(33.6, 37.6, 2.95, 4.2, 0.6, 1.02, 'liso', 0x989da0);
  pano('frente', 35.58, 35.61, 2.95, 4.2, 0.588, 'liso', JUNTA);
  // continuous horizontal beam
  caja(5.0, 18.75, 2.74, 2.96, 0.5, 1.05, 'metal', GRIS2);
  caja(23.95, 37.65, 2.74, 2.96, 0.5, 1.05, 'metal', GRIS2);
  // paired steel columns
  for (const x of [5.1, 9.9, 17.6, 25.5, 33.5]) {
    caja(x - 0.24, x - 0.06, 0, 4.2, 0.35, 0.55, 'metal', 0xb9c2c6);
    caja(x + 0.06, x + 0.24, 0, 4.2, 0.35, 0.55, 'metal', 0xb9c2c6);
  }
  caja(37.5, 37.68, 0, 4.2, 0.1, 1.05, 'liso', GRIS2);

  // ---------- Red Toyota portal ----------
  caja(18.7, 19.55, 0, 4.5, -0.15, 1.05, 'liso', ROJO);
  caja(23.1, 24, 0, 4.5, -0.15, 1.05, 'liso', ROJO);
  caja(19.5, 23.15, 2.5, 4.55, -0.28, 1.05, 'liso', BLANCO);
  cuad([19.5, 2.49, -0.28], [23.15, 2.49, -0.28], [23.15, 2.49, 1], [19.5, 2.49, 1], 'liso', 0xc9cacb);
  ventana('frente', 19.6, 23.05, 0.04, 2.45, 1, {vidrio: VID, marco: OSC, nx: 4});
  for (const x of [21.2, 21.45]) caja(x - 0.02, x + 0.02, 0.9, 1.6, 0.88, 1, 'metal', GRIS2);

  // ---------- Toyota emblem, built from elliptical rings ----------
  const anillo = (cara, c, y, rx, ry, g, p, color) => {
    const N = 20;
    const P = (t, k) => {
      const u = c + (rx - k) * Math.cos(t), v = y + (ry - k) * Math.sin(t);
      return cara === 'frente' ? [u, v, p] : [p, v, u];
    };
    for (let i = 0; i < N; i++) {
      const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
      cuad(P(a, 0), P(b, 0), P(b, g), P(a, g), 'liso', color);
    }
  };
  const logo = (cara, c, y, r, p) => {
    const d = 0.006;
    anillo(cara, c, y, r, r * 0.66, r * 0.13, p, CROMO);
    anillo(cara, c, y + r * 0.27, r * 0.66, r * 0.3, r * 0.1, p - d, CROMO);
    anillo(cara, c, y - r * 0.02, r * 0.28, r * 0.58, r * 0.1, p - 2 * d, CROMO);
  };
  aviso('frente', 20.1, 22.55, 2.6, 3.1, -0.29, 'TOYOTA', {fondo: BLANCO, tinta: RT});
  logo('frente', 21.33, 3.72, 0.78, -0.3);

  // ---------- Fascia signs, front ----------
  caja(6.7, 12.9, 4.6, 5.95, -0.25, 0.02, 'liso', BLANCO);
  aviso('frente', 8.7, 12.75, 4.75, 5.8, -0.26, 'TOYOTA', {fondo: BLANCO, tinta: RT});
  logo('frente', 7.75, 5.28, 0.78, -0.27);
  caja(18, 24, 4.6, 5.9, -0.32, 0.02, 'liso', BLANCO);
  aviso('frente', 18.2, 23.8, 4.75, 5.75, -0.33, 'Servicio - Repuestos', {fondo: BLANCO, tinta: TINTA});
  caja(29.1, 35.1, 4.6, 5.9, -0.25, 0.02, 'liso', BLANCO);
  aviso('frente', 30.2, 34, 4.75, 5.75, -0.26, 'Yokomotor', {fondo: BLANCO, tinta: TINTA});

  // ---------- Fascia signs, left ----------
  caja(4.15, 4.37, 4.6, 5.9, 2.2, 8.2, 'liso', BLANCO);
  aviso('izq', 3.3, 7.1, 4.75, 5.75, 4.14, 'Yokomotor', {fondo: BLANCO, tinta: TINTA});
  caja(4.15, 4.37, 4.6, 5.95, 10.6, 16.8, 'liso', BLANCO);
  aviso('izq', 10.75, 14.8, 4.75, 5.8, 4.14, 'TOYOTA', {fondo: BLANCO, tinta: RT});
  logo('izq', 15.75, 5.28, 0.78, 4.13);

  // ---------- Left side glazing ----------
  for (const [a, b, n] of [[1.1, 4.8, 2], [4.8, 8.7, 2], [13.2, 16.6, 2], [16.6, 19.9, 2]]) {
    ventana('izq', a + 0.05, b - 0.05, 0.08, 2.75, 5.2, {vidrio: VID, marco: MARCO, nx: n});
    ventana('izq', a + 0.05, b - 0.05, 2.95, 4.15, 5.2, {vidrio: VID, marco: MARCO, nx: n});
  }
  caja(4.9, 5.25, 2.74, 2.96, 1, 20, 'metal', GRIS2);
  for (const z of [4.8, 16.6]) caja(4.7, 4.95, 0, 4.2, z - 0.12, z + 0.12, 'metal', 0xb9c2c6);

  // ---------- Side entrance: black portal and canopies ----------
  caja(1.6, 5.25, 0, 3.6, 8.75, 9.35, 'liso', OSC);
  caja(1.6, 5.25, 0, 3.6, 12.6, 13.2, 'liso', OSC);
  caja(1.6, 5.25, 2.9, 3.6, 9.3, 12.65, 'liso', OSC);
  cuad([1.6, 2.89, 9.3], [5.2, 2.89, 9.3], [5.2, 2.89, 12.65], [1.6, 2.89, 12.65], 'liso', 0x3a3d40);
  caja(3, 5.25, 0, 2.9, 9.3, 12.65, 'liso', OSC);
  ventana('izq', 9.4, 12.55, 0.04, 2.85, 3, {vidrio: VID, marco: 0x55595c, nx: 4});
  // pale canopy next to the corner
  caja(2.7, 5.25, 3.0, 3.6, 6.4, 8.8, 'liso', GRIS2);
  cuad([2.7, 2.99, 6.4], [5.2, 2.99, 6.4], [5.2, 2.99, 8.8], [2.7, 2.99, 8.8], 'liso', 0xa5a9ac);
  // light metal canopy, tilted outwards
  cuad([0.15, 4.0, 13.1], [5.2, 3.45, 13.1], [5.2, 3.45, 18.5], [0.15, 4.0, 18.5], 'metal', 0xb9c0bd);
  for (let i = 0; i < 5; i++) {
    const z = 13.15 + i * 1.3;
    cuad([0.15, 3.99, z], [5.2, 3.44, z], [5.2, 3.24, z], [0.15, 3.84, z], 'metal', 0x858b8c);
  }
  caja(0.1, 0.22, 3.82, 4.05, 13.1, 18.5, 'metal', GRIS2);
  for (const z of [13.4, 18.2]) caja(0.5, 0.65, 0, 3.95, z - 0.08, z + 0.08, 'metal', 0x858b8c);

  // ---------- WORKSHOP: brick hall with undulating roof ----------
  caja(4.25, 37.65, 0, 6.6, 20, 57.65, 'ladrillo', LAD);
  pano('der', 20, 57.65, 5.75, 6.3, 37.665, 'concreto', CONC);
  pano('fondo', 4.25, 37.65, 6.1, 6.6, 57.665, 'concreto', CONC);
  techo(31, 37.6, 20, 57.6, 6.63, 'concreto', 0xa0a19d);
  const NV = 5, SEG = 8, L = 37.6 / NV;
  const yv = t => 6.85 + 1.14 * Math.sin(Math.PI * t);
  for (let v = 0; v < NV; v++) {
    for (let s = 0; s < SEG; s++) {
      const z0 = 20 + (v + s / SEG) * L, z1 = 20 + (v + (s + 1) / SEG) * L;
      const y0 = yv(s / SEG), y1 = yv((s + 1) / SEG);
      cuad([4.2, y0, z0], [31.1, y0, z0], [31.1, y1, z1], [4.2, y1, z1], 'metal', CUB);
      for (const x of [4.27, 31]) {
        cuad([x, 6.58, z0], [x, 6.58, z1], [x, y1, z1], [x, y0, z0], 'ladrillo', LAD);
      }
      for (const x of [4.2, 31.1]) {
        cuad([x, y0 - 0.25, z0], [x, y1 - 0.25, z1], [x, y1, z1], [x, y0, z0], 'liso', 0x4b4f52);
      }
    }
  }
  // vault end closures
  for (const z of [20, 57.6]) cuad([4.2, 6.58, z], [31.1, 6.58, z], [31.1, 6.86, z], [4.2, 6.86, z], 'liso', 0x4b4f52);

  // left side: vehicle doors and high windows
  for (let v = 0; v < NV; v++) {
    const a = 20 + v * L + 1.1, b = a + L - 2.2;
    ventana('izq', a, b, 4.5, 5.7, 4.25, {vidrio: VID, marco: 0x6d7275, nx: 4});
    if (v < 3) {
      pano('izq', a + 0.4, b - 0.4, 0, 3.6, 4.235, 'metal', 0x8b9093);
      for (let k = 1; k < 7; k++) pano('izq', a + 0.4, b - 0.4, k * 0.51, k * 0.51 + 0.03, 4.225, 'liso', 0x5f6467);
    }
    pano('izq', 20 + v * L, 20 + v * L + 0.35, 0, 6.6, 4.23, 'concreto', CONC);
  }
  // right side: brick party wall with concrete posts
  for (let z = 5; z < 57; z += 7.5) pano('der', z, z + 0.35, 0, z < 20 ? 5.4 : 5.75, 37.67, 'concreto', CONC);

  // small service volume on the left
  caja(0.4, 4.3, 0, 3.3, 44.6, 53.8, 'liso', 0xd3cdbd);
  caja(0.35, 4.3, 3.3, 3.5, 44.55, 53.85, 'concreto', CONC);
  ventana('izq', 45.6, 48.2, 1.1, 2.5, 0.4, {vidrio: VID, marco: OSC, nx: 2});
  ventana('izq', 50, 52.6, 1.1, 2.5, 0.4, {vidrio: VID, marco: OSC, nx: 2});
  pano('frente', 1.6, 2.6, 0, 2.2, 44.585, 'metal', 0x5b6063);

  // ---------- Rear annex ----------
  caja(27.5, 37.65, 0, 4.5, 57.6, 71.2, 'ladrillo', LAD);
  caja(27.45, 37.68, 4.5, 4.8, 57.6, 71.25, 'concreto', CONC);
  rejilla(28, 37.2, 2.4, 3.8, 3, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 71.2, {vidrio: VID, marco: 0x6d7275, nx: 3});
  }, {margenX: 0.4, margenY: 0.1});
  ventana('izq', 60, 63, 2.4, 3.7, 27.5, {vidrio: VID, marco: 0x6d7275, nx: 3});
  ventana('izq', 65.5, 68.5, 2.4, 3.7, 27.5, {vidrio: VID, marco: 0x6d7275, nx: 3});
  // rear wall of the hall
  for (let i = 0; i < 4; i++) {
    const a = 5.6 + i * 5.4;
    ventana('fondo', a, a + 3.8, 4.4, 5.6, 57.65, {vidrio: VID, marco: 0x6d7275, nx: 3});
  }
  pano('fondo', 11, 15, 0, 3.6, 57.67, 'metal', 0x8b9093);
}
