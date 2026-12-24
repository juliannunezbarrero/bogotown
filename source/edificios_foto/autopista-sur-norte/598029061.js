export const medidas = { ancho: 20.1, fondo: 32.3, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd3d5d9, LISO = 0xe2e2e0, JUNTA = 0xb0b3b9, NEGRO = 0x1d1d20;
  const TEJA = 0x8a5a44, TEJA2 = 0x6f4636, PISO = 0x8c5a4a, H = 6.4;

  // ---------- Front screen wall, continuous above the entrance recess ----------
  caja(0, 8, 0, 2.8, 0, 0.9, 'liso', BLANCO);
  caja(12, 20, 0, 2.8, 0, 0.9, 'liso', BLANCO);
  caja(0, 20, 2.8, H, 0, 0.9, 'liso', BLANCO);
  caja(0, 20, H, 6.5, -0.06, 0.96, 'liso', LISO);
  // stepped return behind the left end of the parapet
  caja(0, 1.0, 3.8, 6.0, 0.9, 2.0, 'liso', LISO);

  // ---------- Low body behind the screen wall ----------
  caja(0, 8, 0, 3.8, 0.9, 5.5, 'liso', LISO);
  caja(12, 20, 0, 3.8, 0.9, 5.5, 'liso', LISO);
  caja(8, 12, 2.8, 3.8, 0.9, 5.5, 'liso', LISO);
  caja(0, 20, 0, 3.8, 5.5, 32.3, 'liso', LISO);

  // ---------- Clay tile roof, eaves on both sides ----------
  const zr0 = 0.9, zr1 = 21, yE = 3.82, yR = 5.4;
  cuad([0, yE, zr0], [10, yR, zr0], [10, yR, zr1], [0, yE, zr1], 'ladrillo', TEJA);
  cuad([20, yE, zr0], [10, yR, zr0], [10, yR, zr1], [20, yE, zr1], 'ladrillo', TEJA);
  cuad([0, 3.8, zr1], [10, 3.8, zr1], [20, 3.8, zr1], [10, yR, zr1], 'liso', LISO);
  for (let z = 1.5; z < zr1 - 0.3; z += 0.6) {
    cuad([0, yE + 0.03, z], [10, yR + 0.03, z], [10, yR + 0.03, z + 0.16], [0, yE + 0.03, z + 0.16], 'liso', TEJA2);
    cuad([20, yE + 0.03, z], [10, yR + 0.03, z], [10, yR + 0.03, z + 0.16], [20, yE + 0.03, z + 0.16], 'liso', TEJA2);
  }
  caja(9.85, 10.15, yR - 0.1, yR + 0.08, zr0, zr1, 'liso', TEJA2);

  // Flat rear roof with a low parapet
  techo(0.2, 19.8, zr1, 32.1, 3.83, 'concreto', 0x9a9791);
  caja(0, 0.2, 3.8, 4.15, zr1, 32.3, 'liso', LISO);
  caja(19.8, 20, 3.8, 4.15, zr1, 32.3, 'liso', LISO);
  caja(0.2, 19.8, 3.8, 4.15, 32.1, 32.3, 'liso', LISO);

  // ---------- Irregular stone cladding joints ----------
  const excl = [
    [2.9, 5.2, 0, 2.9],
    [7.9, 12.1, 0, 2.85],
    [13.15, 15.85, 1.0, 2.9],
    [16.0, 19.15, 1.0, 2.9],
    [13.1, 19.3, 2.75, 3.65],
    [9.9, 10.1, 3.9, 5.55],
    [9.4, 10.6, 4.95, 5.2]
  ];
  const libre = (q) => {
    for (const e of excl) {
      if (q[0] > e[0] && q[0] < e[1] && q[1] > e[2] && q[1] < e[3]) return false;
    }
    return true;
  };
  const dx = 0.3125, dy = 0.45, NI = 64, NJ = 14;
  const lim = (v, a, b) => Math.max(a, Math.min(b, v));
  const vert = (i, j) => {
    const r1 = Math.sin(i * 12.9 + j * 78.2) * 0.09;
    const r2 = Math.sin(i * 39.3 + j * 11.1) * 0.06;
    const s = (i + j) % 2 === 0 ? 0.08 : -0.08;
    return [lim(i * dx + r1, 0.03, 19.97), lim(j * dy + s + r2, 0.03, H - 0.03)];
  };
  const zj = -0.015, g = 0.014;
  const linea = (a, b) => {
    if (!libre(a) || !libre(b)) return;
    const ux = b[0] - a[0], uy = b[1] - a[1];
    const l = Math.sqrt(ux * ux + uy * uy);
    if (l < 0.05) return;
    const nx = -uy / l * g, ny = ux / l * g;
    cuad([a[0] - nx, a[1] - ny, zj], [b[0] - nx, b[1] - ny, zj],
         [b[0] + nx, b[1] + ny, zj], [a[0] + nx, a[1] + ny, zj], 'liso', JUNTA);
  };
  for (let j = 0; j <= NJ; j++) {
    for (let i = 0; i <= NI; i++) {
      const v = vert(i, j);
      if (i < NI && j > 0 && j < NJ) linea(v, vert(i + 1, j));
      if (j < NJ && (i + j) % 2 === 0) linea(v, vert(i, j + 1));
    }
  }

  // ---------- Cross above the entrance ----------
  caja(9.89, 10.11, 3.9, 5.55, -0.12, 0, 'liso', 0x28262a);
  caja(9.38, 10.62, 4.96, 5.19, -0.13, 0, 'liso', 0x28262a);

  // ---------- Left service door and meter box ----------
  caja(3.0, 4.65, 0, 2.8, -0.04, 0, 'liso', 0xe6e7e8);
  pano('frente', 3.81, 3.84, 0.05, 2.75, -0.055, 'liso', 0x9b9ea3);
  caja(4.72, 5.12, 1.05, 1.45, -0.08, 0, 'metal', 0x2b2c30);

  // ---------- Right-hand windows below a projecting ledge ----------
  caja(13.2, 19.2, 2.85, 3.45, -0.2, 0, 'liso', BLANCO);
  caja(13.1, 19.3, 3.45, 3.57, -0.34, 0, 'liso', LISO);
  caja(15.78, 15.88, 3.26, 3.36, -0.26, -0.2, 'metal', NEGRO);
  caja(16.05, 16.15, 3.26, 3.36, -0.26, -0.2, 'metal', NEGRO);
  const vanos = [[13.3, 15.75], [16.1, 19.0]];
  for (const [a, b] of vanos) {
    ventana('frente', a, b, 1.1, 2.83, 0, {vidrio: 0x70472f, marco: 0x30231e, grosor: 0.09, saliente: 0.08, nx: 6, ny: 4});
    caja(a - 0.05, b + 0.05, 1.02, 1.1, -0.12, 0, 'liso', LISO);
  }

  // ---------- Recessed entrance ----------
  caja(8, 12, 0, 0.08, 0, 5.5, 'ladrillo', PISO);
  caja(8.35, 9.75, 0.08, 2.45, 5.42, 5.5, 'liso', 0x4a3024);
  pano('frente', 9.03, 9.07, 0.1, 2.4, 5.405, 'liso', 0x241712);
  ventana('frente', 10.15, 11.75, 0.95, 2.5, 5.5, {vidrio: 0x4a5253, marco: 0x29282a, nx: 5, ny: 2});
  ventana('der', 2.2, 4.2, 1.0, 2.4, 8, {vidrio: 0x58666b, marco: 0x29282a, nx: 3});

  // ---------- Black front fence ----------
  const zf = -1.4, hf = 2.4;
  caja(0, 20, 0, 0.1, zf - 0.06, zf + 0.06, 'concreto', 0x77736d);
  baranda('frente', 0.05, 19.95, 0.08, zf, {alto: hf - 0.08, color: NEGRO, cada: 0.16});
  caja(0, 20, 0.25, 0.31, zf - 0.03, zf + 0.03, 'metal', NEGRO);
  caja(0, 20, 2.18, 2.24, zf - 0.03, zf + 0.03, 'metal', NEGRO);
  for (let k = 0; k <= 10; k++) {
    const w = k % 2 === 0 ? 0.075 : 0.05;
    const x = 0.08 + k * 1.984;
    caja(x - w, x + w, 0, hf + 0.06, zf - w, zf + w, 'metal', NEGRO);
  }
  // Side returns joining the fence to the building
  caja(0, 0.18, 0, 1.0, zf, 0, 'liso', LISO);
  baranda('izq', zf, 0, 1.0, 0.09, {alto: 1.4, color: NEGRO, cada: 0.16});
  caja(19.9, 20, 0, 0.1, zf, 0, 'concreto', 0x77736d);
  baranda('der', zf, 0, 0.08, 19.94, {alto: hf - 0.08, color: NEGRO, cada: 0.16});

  // ---------- Plausible rear facade ----------
  for (const a of [1.8, 5.8, 12.2, 16.2]) {
    ventana('fondo', a, a + 2, 1.1, 2.6, 32.3, {vidrio: 0x5c6b72, marco: 0x4a4b4d, nx: 3});
  }
  caja(9.4, 10.6, 0, 2.3, 32.24, 32.3, 'metal', 0x65686a);
  pano('fondo', 9.42, 10.58, 0.02, 2.28, 32.3, 'metal', 0x65686a);
}
