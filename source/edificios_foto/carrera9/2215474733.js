export const medidas = { ancho: 8.0, fondo: 17.4, alto: 3.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2f55a0, BLANCO = 0xc9ccd0, PUERTA = 0x9ba8b1, PUERTA2 = 0xabb7bf;
  const LADR = 0xa8674f, CONC = 0x8f8b82, ZINC = 0x9a9c9b, REJA = 0xe4e6e6;
  const H = 3.1;

  // Oblique facade lines, following the lot outline
  const frente = x => 0.4 - 0.4 * x / 3.0;
  const porton = x => 9.6 - 0.3 * (x - 3.1) / 4.9;

  // Raised slab on an oblique wall: d0 = back offset, d1 = front offset
  function placa(f, a0, a1, y0, y1, d0, d1, mat, col){
    const b0 = f(a0) - d0, b1 = f(a1) - d0, c0 = f(a0) - d1, c1 = f(a1) - d1;
    cuad([a0, y0, c0], [a1, y0, c1], [a1, y1, c1], [a0, y1, c0], mat, col);
    cuad([a0, y1, c0], [a1, y1, c1], [a1, y1, b1], [a0, y1, b0], mat, col);
    cuad([a0, y0, c0], [a1, y0, c1], [a1, y0, b1], [a0, y0, b0], mat, col);
    cuad([a0, y0, b0], [a0, y0, c0], [a0, y1, c0], [a0, y1, b0], mat, col);
    cuad([a1, y0, b1], [a1, y0, c1], [a1, y1, c1], [a1, y1, b1], mat, col);
  }

  // ---------- Main volumes ----------
  caja(0.1, 2.9, 0, 2.55, 0.5, 16.7, 'ladrillo', LADR);
  caja(2.9, 7.9, 0, 2.55, 9.7, 16.7, 'ladrillo', LADR);

  // Party walls rising above the roof
  caja(0, 0.15, 0, 3.0, 0.55, 16.8, 'ladrillo', LADR);
  caja(2.85, 3.0, 0, 3.0, 0.55, 9.6, 'ladrillo', LADR);
  caja(7.85, 8.0, 0, 3.0, 9.75, 16.8, 'ladrillo', LADR);
  caja(0.15, 7.85, 0, 3.0, 16.65, 16.8, 'ladrillo', LADR);

  // Oblique back wall
  cuad([0, 0, 17.4], [8, 0, 16.8], [8, 3.0, 16.8], [0, 3.0, 17.4], 'ladrillo', LADR);
  cuad([0, 0, 16.8], [0, 0, 17.4], [0, 3.0, 17.4], [0, 3.0, 16.8], 'ladrillo', LADR);
  cuad([0, 3.0, 16.8], [8, 3.0, 16.8], [8, 3.0, 16.8], [0, 3.0, 17.4], 'concreto', CONC);

  // Low-pitched metal roof hidden behind the parapets
  const yr = z => 2.6 + 0.018 * z;
  inclinado(0.15, 2.85, yr(0.55), 0.55, yr(16.65), 16.65, 'metal', ZINC);
  inclinado(2.85, 7.85, yr(9.75), 9.75, yr(16.65), 16.65, 'metal', ZINC);
  for (let i = 0; i < 15; i++) {
    const x = 0.4 + i * 0.5;
    const z0 = x < 2.8 ? 0.55 : 9.75;
    inclinado(x, x + 0.07, yr(z0) + 0.015, z0, yr(16.65) + 0.015, 16.65, 'metal', 0x7f8283);
  }

  // ---------- Front wall: white with blue frame ----------
  caja(0, 3.0, 0, H, 0.4, 0.55, 'liso', BLANCO);
  cuad([0, 0, 0.4], [3, 0, 0], [3, H, 0], [0, H, 0.4], 'liso', BLANCO);
  cuad([3, 0, 0], [3, 0, 0.4], [3, H, 0.4], [3, H, 0], 'liso', AZUL);
  cuad([0, H, 0.4], [3, H, 0], [3, H, 0.4], [0, H, 0.4], 'liso', AZUL);
  placa(frente, 0, 0.24, 0, 2.8, 0, 0.04, 'liso', AZUL);
  placa(frente, 2.64, 3.0, 0, 2.8, 0, 0.04, 'liso', AZUL);
  placa(frente, 0, 3.0, 2.8, H, 0, 0.05, 'liso', AZUL);
  placa(frente, 0.24, 2.64, 0, 0.1, 0, 0.02, 'concreto', CONC);

  // Narrow window with projecting white security grille
  const w0 = 1.72, w1 = 2.42, v0 = 0.4, v1 = 1.8;
  caja(w0, w1, v0, v1, 0.02, 0.4, 'liso', BLANCO);
  ventana('frente', w0, w1, v0, v1, 0.02, {vidrio: 0x3b464e, marco: REJA, grosor: 0.06, saliente: 0.06, nx: 2, ny: 1});
  for (let i = 0; i < 6; i++) {
    const x = w0 + 0.01 + i * (w1 - w0 - 0.045) / 5;
    caja(x, x + 0.025, v0, v1, -0.08, -0.035, 'metal', REJA);
  }
  for (let j = 0; j < 6; j++) {
    const y = v0 + j * (v1 - v0 - 0.03) / 5;
    caja(w0, w1, y, y + 0.03, -0.09, -0.03, 'metal', REJA);
  }
  caja(w0 - 0.1, w1 + 0.1, v1, v1 + 0.07, -0.28, 0.4, 'liso', AZUL);
  caja(w0 - 0.04, w1 + 0.04, v0 - 0.06, v0, -0.1, 0.4, 'concreto', BLANCO);

  // ---------- Set-back gate front ----------
  caja(3.0, 8.0, 0, H, 9.6, 9.75, 'liso', AZUL);
  cuad([3.1, 0, 9.6], [8, 0, 9.3], [8, H, 9.3], [3.1, H, 9.6], 'liso', PUERTA);
  cuad([8, 0, 9.3], [8, 0, 9.6], [8, H, 9.6], [8, H, 9.3], 'liso', BLANCO);
  cuad([3.1, H, 9.6], [8, H, 9.3], [8, H, 9.6], [3.1, H, 9.6], 'liso', AZUL);
  placa(porton, 3.1, 3.55, 0, 2.72, 0, 0.12, 'liso', AZUL);
  placa(porton, 7.75, 8.0, 0, 2.72, 0, 0.12, 'liso', AZUL);
  placa(porton, 3.1, 8.0, 2.72, H, 0, 0.14, 'liso', AZUL);
  placa(porton, 3.55, 7.75, 0, 0.18, 0, 0.13, 'concreto', CONC);

  // Double grey metal door with raised panels and glazed transom
  const hojas = [[3.55, 5.62], [5.68, 7.75]];
  for (let h = 0; h < 2; h++) {
    const a = hojas[h][0], b = hojas[h][1];
    placa(porton, a, b, 0.18, 2.14, 0, 0.03, 'metal', PUERTA);
    const filas = [[0.32, 0.88], [0.98, 1.3], [1.42, 2.0]];
    for (let c = 0; c < 2; c++) {
      const p0 = a + 0.38 + c * 0.7, p1 = p0 + 0.55;
      for (let r = 0; r < 3; r++) {
        placa(porton, p0, p1, filas[r][0], filas[r][1], 0.03, 0.05, 'metal', 0x82909a);
        placa(porton, p0 + 0.05, p1 - 0.05, filas[r][0] + 0.05, filas[r][1] - 0.05, 0.05, 0.075, 'metal', PUERTA2);
      }
    }
    // Transom
    const zt = porton(b) - 0.01;
    caja(a, b, 2.18, 2.7, zt, 9.65, 'metal', PUERTA);
    ventana('frente', a, b, 2.18, 2.7, zt, {vidrio: 0x47545a, marco: PUERTA2, grosor: 0.06, saliente: 0.05});
    // Scroll ironwork, simplified as segmented arches
    const cx = (a + b) / 2;
    for (let s = -1; s <= 1; s += 2) {
      const ox = cx + s * 0.45, n = 10;
      for (let k = 0; k < n; k++) {
        const t0 = 2 * Math.PI * k / n, t1 = 2 * Math.PI * (k + 1) / n;
        const q = (t, rx, ry) => [ox + rx * Math.cos(t), 2.44 + ry * Math.sin(t), zt - 0.03];
        cuad(q(t0, 0.42, 0.21), q(t1, 0.42, 0.21), q(t1, 0.38, 0.175), q(t0, 0.38, 0.175), 'metal', REJA);
      }
      caja(ox - 0.015, ox + 0.015, 2.22, 2.66, zt - 0.045, zt, 'metal', REJA);
    }
  }
  placa(porton, 5.6, 5.7, 0.18, 2.72, 0, 0.09, 'metal', PUERTA2);
  placa(porton, 3.55, 7.75, 2.12, 2.2, 0, 0.09, 'metal', PUERTA2);
  placa(porton, 5.2, 5.5, 1.33, 1.38, 0.03, 0.11, 'metal', 0x3c4145);

  // ---------- Concrete frame on the brick side and back walls ----------
  for (let i = 0; i < 5; i++) {
    const z = 0.6 + i * 3.95;
    caja(0, 0.17, 0, 3.02, z, z + 0.22, 'concreto', CONC);
  }
  for (let i = 0; i < 3; i++) {
    const z = 0.6 + i * 4.2;
    caja(2.83, 3.02, 0, 3.02, z, z + 0.22, 'concreto', CONC);
  }
  for (let i = 0; i < 3; i++) {
    const z = 9.8 + i * 3.35;
    caja(7.83, 8.0, 0, 3.02, z, z + 0.22, 'concreto', CONC);
  }
}
