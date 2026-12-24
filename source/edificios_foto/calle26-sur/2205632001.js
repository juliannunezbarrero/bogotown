export const medidas = { ancho: 6.0, fondo: 8.6, alto: 4.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 6.0, D = 8.6;
  const VERDE = 0x14503a, LONA = 0x1f7a58, LONA2 = 0x19664a;
  const BLANCO = 0xc9cbc8, OSCURO = 0x23292b, GRIS = 0x8d8f8c;
  const BANNER = 0x2f9e4f;

  // Paved yard
  caja(0, W, 0, 0.08, 0, D, 'concreto', 0x85867f);
  for (let i = 1; i < 3; i++) {
    caja(0.15, W - 0.15, 0.08, 0.085, i * 1.2 - 0.015, i * 1.2 + 0.015, 'liso', 0x62645f);
  }

  // White perimeter walls: low in the yard, taller under the canopy
  const zc = 3.4;
  caja(0, 0.14, 0.08, 2.2, 0.12, zc, 'concreto', BLANCO);
  caja(W - 0.14, W, 0.08, 2.2, 0.12, zc, 'concreto', BLANCO);
  caja(0, 0.16, 2.2, 2.27, 0.12, zc, 'concreto', GRIS);
  caja(W - 0.16, W, 2.2, 2.27, 0.12, zc, 'concreto', GRIS);
  caja(0, 0.14, 0.08, 3.0, zc, D, 'concreto', BLANCO);
  caja(W - 0.14, W, 0.08, 3.0, zc, D, 'concreto', BLANCO);
  caja(0.14, W - 0.14, 0.08, 3.0, D - 0.14, D, 'concreto', BLANCO);

  // Sales office recessed under the canopy
  const zo = 4.6;
  caja(0.14, W - 0.14, 0.08, 3.0, zo, D - 0.14, 'liso', OSCURO);
  const op = { vidrio: 0x34444a, marco: 0x1b2022, grosor: 0.06 };
  ventana('frente', 0.3, 2.3, 0.35, 2.6, zo, { ...op, nx: 2, ny: 1 });
  ventana('frente', 2.4, 3.6, 0.1, 2.6, zo, { ...op, nx: 2, ny: 1 });
  ventana('frente', 3.7, 5.7, 0.35, 2.6, zo, { ...op, nx: 2, ny: 1 });
  caja(2.94, 2.97, 0.95, 1.4, zo - 0.12, zo, 'metal', 0xb5b8b8);
  caja(3.03, 3.06, 0.95, 1.4, zo - 0.12, zo, 'metal', 0xb5b8b8);

  // Green arched canopy
  const N = 18, y0 = 3.0, H = 1.33;
  const ax = i => W * i / N;
  const ay = i => y0 + H * Math.sin(Math.PI * i / N);
  for (let i = 0; i < N; i++) {
    const xa = ax(i), xb = ax(i + 1), ya = ay(i), yb = ay(i + 1);
    cuad([xa, ya, zc], [xb, yb, zc], [xb, yb, D], [xa, ya, D], 'liso', i % 6 === 5 ? LONA2 : LONA);
    // Front valance
    const la = Math.max(2.9, ya - 0.38), lb = Math.max(2.9, yb - 0.38);
    cuad([xa, la, zc], [xb, lb, zc], [xb, yb, zc], [xa, ya, zc], 'liso', LONA);
    // Dark front tympanum and rear closure
    cuad([xa, 2.98, zo], [xb, 2.98, zo], [xb, yb, zo], [xa, ya, zo], 'liso', 0x1b2624);
    cuad([xa, 2.98, D], [xb, 2.98, D], [xb, yb, D], [xa, ya, D], 'liso', LONA2);
    // Steel ribs under the fabric
    for (let k = 0; k < 2; k++) {
      const z = zc + 0.08 + k * 0.6;
      cuad([xa, ya - 0.09, z], [xb, yb - 0.09, z], [xb, yb, z], [xa, ya, z], 'metal', 0x59615e);
    }
  }
  // Canopy tie beam and columns
  caja(0, W, 2.88, 2.98, zc, zc + 0.1, 'metal', 0x2b3633);
  caja(0.14, 0.26, 0.08, 2.9, zc, zc + 0.12, 'metal', VERDE);
  caja(W - 0.26, W - 0.14, 0.08, 2.9, zc, zc + 0.12, 'metal', VERDE);
  for (let i = 1; i < 4; i++) {
    const x = W * i / 4;
    const top = y0 + H * Math.sin(Math.PI * i / 4) - 0.03;
    caja(x - 0.025, x + 0.025, 2.95, top, zc + 0.03, zc + 0.08, 'metal', 0x4b5552);
  }
  // Small yellow sign inside the arch
  caja(2.0, 2.75, 3.1, 3.65, zo - 0.05, zo + 0.02, 'liso', 0xc9b52e);

  // Green mesh street fence
  const F = 2.45, zf = 0.06;
  caja(0, W, 0.08, 0.16, 0.02, 0.12, 'concreto', GRIS);
  const postes = [0.04, 2.86, 3.08, 5.9];
  for (const x of postes) {
    caja(x - 0.04, x + 0.04, 0, F + 0.05, 0.02, 0.1, 'metal', VERDE);
  }
  const tramos = [[0.08, 2.82], [3.12, 5.86]];
  for (const [a, b] of tramos) {
    caja(a, b, F - 0.05, F, 0.035, 0.085, 'metal', VERDE);
    caja(a, b, 0.16, 0.21, 0.035, 0.085, 'metal', VERDE);
    caja(a, b, 1.28, 1.31, 0.045, 0.075, 'metal', VERDE);
    const nv = 28;
    for (let i = 1; i < nv; i++) {
      const x = a + (b - a) * i / nv;
      cuad([x - 0.005, 0.18, zf], [x + 0.005, 0.18, zf], [x + 0.005, F - 0.02, zf], [x - 0.005, F - 0.02, zf], 'metal', 0x2b6b50);
    }
    for (let j = 1; j < 16; j++) {
      const y = 0.18 + (F - 0.2) * j / 16;
      cuad([a, y - 0.005, zf], [b, y - 0.005, zf], [b, y + 0.005, zf], [a, y + 0.005, zf], 'metal', 0x2b6b50);
    }
  }
  // Hinges and latch linking the paired posts
  for (const y of [0.45, 1.25, 2.1]) {
    caja(2.88, 3.06, y, y + 0.06, 0.04, 0.08, 'metal', VERDE);
  }

  // Green advertising banner tied to the fence
  caja(0.08, 4.12, 0.5, 2.27, -0.01, 0.03, 'liso', 0xd5ddd5);
  caja(0.12, 4.07, 0.55, 2.22, -0.025, 0.0, 'liso', BANNER);
  const s = { fondo: BANNER, tinta: 0xf2f6f0 };
  aviso('frente', 0.25, 1.25, 1.82, 2.08, -0.035, 'COMPRA TU USADO', s);
  aviso('frente', 2.4, 3.85, 1.78, 2.12, -0.035, 'Renting Colombia', s);
  aviso('frente', 0.3, 3.7, 1.18, 1.62, -0.035, 'SEGUNDOS', s);
  aviso('frente', 0.3, 3.7, 0.7, 1.12, -0.035, 'DE PRIMERA', s);
}
