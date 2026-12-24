export const medidas = { ancho: 8.8, fondo: 21.5, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8.8, ZM = 15, ZF = 21.5;
  const BLANCO = 0xe6e6e4, NEGRO = 0x1f2023, MARCO = 0x17181a, VID = 0x59646a;
  const MEDIAN = 0xb9b4a8, GRIS = 0x85837e, PUERTA = 0x1e1b26;

  // ---------- Ground floor, set back under the overhang ----------
  caja(0, 3.6, 0, 2.5, 1.0, ZM, 'ladrillo', BLANCO);
  caja(3.6, 5.35, 0, 2.5, 1.55, ZM, 'liso', 0xd2d0ca);
  caja(5.35, 6.0, 0, 2.5, 1.0, ZM, 'ladrillo', BLANCO);
  caja(6.0, 8.6, 0, 2.5, 1.2, ZM, 'liso', 0x2a2830);
  caja(8.6, W, 0, 2.5, 1.0, ZM, 'ladrillo', BLANCO);

  // ---------- Upper floor: left bay recessed, right bay projecting ----------
  caja(0, 3.45, 2.5, 5.35, 0.45, ZM, 'ladrillo', BLANCO);
  caja(3.45, W, 2.5, 5.35, 0.06, ZM, 'ladrillo', BLANCO);

  // Black fascia and roof parapets
  caja(0, W, 5.15, 5.75, 0, 0.65, 'liso', NEGRO);
  caja(0, W, 5.72, 5.78, 0, 0.7, 'metal', 0x35373b);
  caja(0, 0.15, 5.3, 5.65, 0.65, ZM, 'concreto', GRIS);
  caja(W - 0.15, W, 5.3, 5.65, 0.65, ZM, 'concreto', GRIS);
  caja(0.15, W - 0.15, 5.3, 5.65, ZM - 0.15, ZM, 'concreto', GRIS);
  techo(0.15, W - 0.15, 0.65, ZM - 0.15, 5.37, 'concreto', 0x77756f);

  // ---------- Large upper windows with heavy black frames ----------
  const ventanal = (a, b, y0, y1, p) => {
    ventana('frente', a, b, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.17, saliente: 0.14});
    const w = b - a;
    for (const f of [0.19, 0.8]) {
      caja(a + w * f - 0.035, a + w * f + 0.035, y0 + 0.1, y1 - 0.1, p - 0.07, p, 'metal', MARCO);
    }
    // scalloped lower edge of the frame
    caja(a, b, y0 - 0.05, y0 + 0.04, p - 0.16, p, 'liso', MARCO);
    const zq = p - 0.15, n = 12;
    const h = t => 0.05 + 0.09 * Math.abs(Math.sin(t * Math.PI * 2)) * (t > 0.25 && t < 0.75 ? 0.6 : 1);
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 1) / n;
      const xa = a + w * t0, xb = a + w * t1;
      cuad([xa, y0, zq], [xb, y0, zq], [xb, y0 - h(t1), zq], [xa, y0 - h(t0), zq], 'liso', MARCO);
    }
  };
  ventanal(0.3, 3.2, 3.42, 4.95, 0.45);
  ventanal(5.45, 8.45, 3.42, 4.98, 0.06);
  // small notices stuck on the glass
  pano('frente', 6.65, 7.1, 3.66, 3.96, -0.02, 'liso', 0xe9ecee);
  pano('frente', 2.55, 2.8, 3.66, 3.82, 0.37, 'liso', 0xe3e3dc);

  // ---------- Ground floor openings ----------
  // left shop window with its blue and white poster
  ventana('frente', 0.35, 3.05, 0.85, 2.35, 1.0, {vidrio: 0x363d43, marco: MARCO, grosor: 0.1, saliente: 0.08, nx: 3, ny: 1});
  pano('frente', 1.5, 2.4, 1.0, 2.25, 0.93, 'liso', 0xc9dce6);
  pano('frente', 1.72, 2.18, 1.35, 1.95, 0.92, 'liso', 0x3f83b0);
  // recessed glazed entrance
  ventana('frente', 3.68, 5.27, 0.08, 2.4, 1.55, {vidrio: 0x4b5557, marco: 0x55585a, grosor: 0.07, saliente: 0.06, nx: 3, ny: 1});
  caja(3.6, 5.35, 0, 0.08, 1.0, 1.55, 'liso', 0x9a5a50);
  caja(4.68, 4.72, 0.95, 1.3, 1.46, 1.55, 'metal', 0xb8babb);
  // dark folding garage door
  caja(6.05, 8.55, 0.04, 2.38, 1.14, 1.2, 'metal', PUERTA);
  for (let i = 0; i <= 12; i++) {
    const x = 6.07 + i * (2.42 / 12);
    caja(x, x + 0.04, 0.04, 2.38, 1.1, 1.14, 'metal', i % 4 === 0 ? 0x0f0e13 : 0x302c3a);
  }
  caja(6.05, 8.55, 1.98, 2.05, 1.09, 1.14, 'metal', 0x121116);
  // white meter box on the garage front
  caja(7.15, 7.5, 0.75, 1.15, 1.03, 1.14, 'liso', 0xc9cac8);

  // Signs by the garage
  aviso('frente', 5.8, 6.35, 2.58, 3.06, 0.04, 'P', {fondo: 0xb8322c, tinta: 0xffffff});
  pano('frente', 5.45, 5.92, 2.05, 2.38, 0.98, 'liso', 0xeeeeee);
  pano('frente', 5.5, 5.87, 2.25, 2.34, 0.97, 'liso', 0x33363a);

  // ---------- Single-storey rear volume ----------
  caja(0, W, 0, 2.8, ZM, ZF, 'concreto', MEDIAN);
  techo(0.15, W - 0.15, ZM, ZF - 0.15, 2.82, 'concreto', 0x7d7a73);
  caja(0, 0.15, 2.8, 3.1, ZM, ZF, 'concreto', GRIS);
  caja(W - 0.15, W, 2.8, 3.1, ZM, ZF, 'concreto', GRIS);
  caja(0.15, W - 0.15, 2.8, 3.1, ZF - 0.15, ZF, 'concreto', GRIS);

  // Back facades
  for (const [a, b] of [[0.9, 3.1], [5.6, 7.9]]) {
    ventana('fondo', a, b, 3.6, 4.85, ZM, {vidrio: VID, marco: 0x3a3c3e, nx: 3, ny: 1});
  }
  ventana('fondo', 4.0, 4.9, 3.95, 4.85, ZM, {vidrio: VID, marco: 0x3a3c3e});
  // stop the rear details just inside the lot limit
  pano('fondo', 0.6, 8.2, 0, 0.35, ZF, 'concreto', GRIS);

  // Party walls: plain grey render over the brick
  pano('izq', 1.0, ZM, 0, 5.3, 0, 'concreto', MEDIAN);
  pano('der', 1.0, ZM, 0, 5.3, W, 'concreto', MEDIAN);

  // ---------- Rooftop ----------
  // chimney stack at the left end
  caja(0.05, 0.6, 5.3, 6.2, 1.5, 2.1, 'concreto', 0x8a8268);
  caja(0.02, 0.65, 6.2, 6.27, 1.45, 2.15, 'concreto', 0x6f6a58);

  // satellite dishes
  const antena = (x, y, z, r, color) => {
    caja(x - 0.025, x + 0.025, 5.3, y, z, z + 0.05, 'metal', 0x55585a);
    const q = [];
    for (let i = 0; i < 8; i++) {
      const t = (i + 0.5) * Math.PI / 4;
      q.push([x + r * Math.cos(t), y + r * Math.sin(t) * 0.87, z + r * Math.sin(t) * 0.5]);
    }
    cuad(q[0], q[1], q[2], q[3], 'metal', color);
    cuad(q[0], q[3], q[4], q[7], 'metal', color);
    cuad(q[4], q[5], q[6], q[7], 'metal', color);
    // feed arm
    cuad([x - 0.015, y - r * 0.8, z - r * 0.46], [x + 0.015, y - r * 0.8, z - r * 0.46],
         [x + 0.015, y - 0.02, z - 0.5], [x - 0.015, y - 0.02, z - 0.5], 'metal', 0x4a4c4e);
  };
  antena(0.95, 6.02, 1.2, 0.33, 0x3c3e41);
  antena(5.65, 5.98, 1.2, 0.3, 0x7f9db2);

  // black water tank
  const cx = 3.0, cz = 5, R = 0.6, N = 10;
  for (let i = 0; i < N; i++) {
    const t0 = i * 2 * Math.PI / N, t1 = (i + 1) * 2 * Math.PI / N;
    const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    cuad([cx + R * 0.88 * c0, 5.34, cz + R * 0.88 * s0], [cx + R * 0.88 * c1, 5.34, cz + R * 0.88 * s1],
         [cx + R * c1, 6.25, cz + R * s1], [cx + R * c0, 6.25, cz + R * s0], 'liso', 0x1b1c1e);
    cuad([cx + R * c0, 6.25, cz + R * s0], [cx + R * c1, 6.25, cz + R * s1],
         [cx, 6.4, cz], [cx, 6.4, cz], 'liso', 0x25272a);
  }
}
