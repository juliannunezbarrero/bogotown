export const medidas = { ancho: 11.6, fondo: 136.8, alto: 6.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.6, D = 136.8, C = W / 2;
  const blanco = 0xeeece4, blanco2 = 0xe2dfd5, sombra = 0xc9c5b9, zocalo = 0xa8a294;
  const oscuro = 0x23282b, teja = 0xb27a5c, tejaA = 0xc08a69, tejaB = 0xa36b50, borde = 0x8d8377;
  const yE = 3.85, yR = 6.25;
  const yT = (x) => yE + (yR - yE) * (1 - Math.abs(x - C) / C);

  // plinth, recessed niche block, entablature and eaves
  caja(0, W, 0, 0.2, 0, D, 'concreto', zocalo);
  caja(2.6, 9.0, 0.2, 3.35, 2.8, 133.9, 'liso', blanco2);
  caja(0.3, 11.3, 3.35, 3.72, 0, D - 0.3, 'liso', blanco);
  caja(0, W, 3.72, yE, -0.12, D, 'liso', blanco2);

  // square columns with base and capital
  const columna = (x0, z0) => {
    const s = 0.6;
    caja(x0 + 0.05, x0 + s - 0.05, 0.5, 3.12, z0 + 0.05, z0 + s - 0.05, 'liso', blanco);
    caja(x0, x0 + s, 0.2, 0.5, z0, z0 + s, 'liso', blanco2);
    caja(x0 - 0.05, x0 + s + 0.05, 3.12, 3.35, z0 - 0.05, z0 + s + 0.05, 'liso', blanco);
  };
  const N = 40, zFin = D - 0.95, paso = (zFin - 0.05) / N;
  for (let i = 0; i <= N; i++) {
    const z = 0.05 + i * paso;
    columna(0.3, z);
    columna(10.7, z);
  }
  columna(3.75, 0.05);
  columna(7.25, 0.05);
  columna(3.75, zFin);
  columna(7.25, zFin);

  // burial niches on the long sides
  const tonos = [sombra, 0x8b8980, 0xd6d2c6, 0x5e5f5b, 0xbdb9ad];
  for (let b = 1; b < N - 1; b++) {
    const z0 = 0.35 + b * paso + 0.12;
    const z1 = z0 + paso - 0.24;
    rejilla(z0, z1, 0.4, 3.2, 3, 4, (a0, a1, y0, y1, i, j) => {
      const t = tonos[(b * 3 + i * 2 + j * 7 + i * j) % 5];
      pano('izq', a0, a1, y0, y1, 2.58, 'liso', t);
      pano('der', a0, a1, y0, y1, 9.02, 'liso', t);
    }, { margenX: 0.07, margenY: 0.06 });
  }

  // niches on the front and back ends of the block
  rejilla(2.7, 8.9, 0.35, 3.25, 9, 5, (a0, a1, y0, y1, i, j) => {
    if (j < 2 && (i + j) % 3 !== 0) {
      caja(a0, a1, y0, y1, 2.7, 2.82, 'liso', blanco);
    } else {
      ventana('frente', a0, a1, y0, y1, 2.8, { vidrio: oscuro, marco: blanco, grosor: 0.06, saliente: 0.05 });
    }
    pano('fondo', a0, a1, y0, y1, 133.92, 'liso', tonos[(i * 2 + j * 3) % 5]);
  }, { margenX: 0.04, margenY: 0.04 });

  // pediments, front and back
  for (const z of [0, D - 0.3]) {
    cuad([0, 3.72, z], [C, 3.72, z], [C, yR - 0.02, z], [0, yE - 0.02, z], 'liso', blanco);
    cuad([C, 3.72, z], [W, 3.72, z], [W, yE - 0.02, z], [C, yR - 0.02, z], 'liso', blanco);
  }

  // raking cornices
  for (const lado of [0, W]) {
    for (const [zA, zB] of [[-0.15, 0], [D, D - 0.3]]) {
      cuad([lado, yE - 0.12, zA], [C, yR - 0.16, zA], [C, yR, zA], [lado, yE, zA], 'liso', blanco2);
      cuad([lado, yE - 0.12, zA], [C, yR - 0.16, zA], [C, yR - 0.16, zB], [lado, yE - 0.12, zB], 'liso', sombra);
      cuad([lado, yE - 0.03, zA], [C, yR - 0.03, zA], [C, yR + 0.03, zA], [lado, yE + 0.03, zA], 'liso', borde);
    }
  }

  // clay tile gable roof with raised tile courses
  cuad([0, yE, -0.15], [C, yR, -0.15], [C, yR, D], [0, yE, D], 'liso', teja);
  cuad([W, yE, -0.15], [C, yR, -0.15], [C, yR, D], [W, yE, D], 'liso', teja);
  const nR = 226, pr = (D + 0.15) / nR;
  for (let i = 0; i < nR; i++) {
    const a = -0.15 + i * pr, m = a + pr * 0.5, b = a + pr;
    const c1 = i % 5 === 2 ? 0xc99a7b : tejaA;
    const c2 = i % 7 === 3 ? 0x8f604a : tejaB;
    for (const x of [0, W]) {
      cuad([x, yE, a], [C, yR, a], [C, yR + 0.06, m], [x, yE + 0.06, m], 'liso', c1);
      cuad([x, yE + 0.06, m], [C, yR + 0.06, m], [C, yR, b], [x, yE, b], 'liso', c2);
    }
  }
  caja(C - 0.13, C + 0.13, yR - 0.08, 6.35, -0.15, D, 'liso', tejaB);

  // round oculus
  const cy = 4.95, r = 0.47, R = 0.6, n = 16;
  const pt = (i, rad, z) => {
    const t = (i + 0.5) * 2 * Math.PI / n;
    return [C + rad * Math.cos(t), cy + rad * Math.sin(t), z];
  };
  for (let i = 0; i < 7; i++) {
    cuad(pt(i, r, -0.02), pt(i + 1, r, -0.02), pt(14 - i, r, -0.02), pt(15 - i, r, -0.02), 'vidrio', oscuro);
  }
  for (let i = 0; i < n; i++) {
    cuad(pt(i, r, -0.06), pt(i + 1, r, -0.06), pt(i + 1, R, -0.06), pt(i, R, -0.06), 'liso', blanco2);
    cuad(pt(i, r, -0.06), pt(i + 1, r, -0.06), pt(i + 1, r, 0), pt(i, r, 0), 'liso', sombra);
    cuad(pt(i, R, -0.06), pt(i + 1, R, -0.06), pt(i + 1, R, 0), pt(i, R, 0), 'liso', sombra);
  }

  // small triangular vents, rising toward the centre
  for (const s of [-1, 1]) {
    const xa = C + s * 2.65, xb = C + s * 1.9;
    cuad([xa, 4.47, -0.02], [xb, 4.47, -0.02], [xb, 4.87, -0.02], [xa, 4.5, -0.02], 'vidrio', oscuro);
  }

  // lettering across the pediment
  aviso('frente', 2.9, 8.7, 3.92, 4.32, -0.03, 'LA VIDA ES SAGRADA', { fondo: blanco, tinta: 0x3a3a3a });
}
