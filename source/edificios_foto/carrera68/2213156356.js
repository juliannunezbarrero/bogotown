export const medidas = { ancho: 23.3, fondo: 10.0, alto: 5.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5e47, BR2 = 0x8a503c, CAP = 0x7d4a3a, AZ = 0x2f62b5, AZ2 = 0x24509a;
  const BL = 0xe4e4de, GR = 0x59636a, PISO = 0x8d8a84, BASE = 0x85786c;
  const H = 3.4;

  // ---------- Main brick body ----------
  caja(0.3, 23.0, 0, H, 2.1, 9.9, 'ladrillo', BR);
  techo(0.4, 22.9, 2.2, 9.8, H + 0.015, 'concreto', PISO);

  // ---------- Three projecting front modules ----------
  caja(2.0, 7.0, 0, H, 0.2, 2.1, 'ladrillo', BR);
  caja(9.0, 14.0, 0, H, 0.06, 2.1, 'ladrillo', BR);
  caja(16.0, 20.9, 0, H, 0.12, 2.1, 'ladrillo', BR);

  // Oblique walls with their white louvres
  const oblicuo = (xa, za, xb, zb) => {
    const L = Math.hypot(xb - xa, zb - za);
    const nx = (zb - za) / L, nz = -(xb - xa) / L;
    const P = (t, y, o) => [xa + (xb - xa) * t + nx * o, y, za + (zb - za) * t + nz * o];
    const q = (t0, t1, y0, y1, o, m, c) =>
      cuad(P(t0, y0, o), P(t1, y0, o), P(t1, y1, o), P(t0, y1, o), m, c);
    q(0, 1, 0, H, 0, 'ladrillo', BR2);
    cuad([xa, H, za], [xb, H, zb], [xb, H, 2.12], [xa, H, 2.12], 'concreto', PISO);
    q(0, 1, 0, 0.18, 0.015, 'concreto', BASE);
    q(0, 1, H - 0.1, H, 0.015, 'ladrillo', CAP);
    q(0.2, 0.8, 2.2, 3.0, 0.02, 'vidrio', GR);
    for (let i = 0; i < 6; i++) {
      const y = 2.2 + i * 0.145;
      q(0.2, 0.8, y, y + 0.08, 0.035, 'liso', BL);
    }
    q(0.17, 0.21, 2.17, 3.03, 0.04, 'liso', BL);
    q(0.79, 0.83, 2.17, 3.03, 0.04, 'liso', BL);
  };
  oblicuo(7.0, 0.2, 8.95, 2.05);
  oblicuo(20.9, 0.12, 22.95, 2.05);

  // ---------- Plinth and top brick course ----------
  const mods = [[2.0, 7.0, 0.2], [9.0, 14.0, 0.06], [16.0, 20.9, 0.12]];
  for (const [a, b, z] of mods) {
    pano('frente', a, b, 0, 0.18, z - 0.015, 'concreto', BASE);
    pano('frente', a, b, H - 0.1, H, z - 0.015, 'ladrillo', CAP);
    pano('izq', z, 2.1, H - 0.1, H, a - 0.012, 'ladrillo', CAP);
    techo(a + 0.08, b - 0.08, z + 0.08, 2.2, H + 0.012, 'concreto', PISO);
  }
  pano('der', 0.06, 2.1, H - 0.1, H, 14.012, 'ladrillo', CAP);
  pano('izq', 2.1, 9.9, H - 0.1, H, 0.288, 'ladrillo', CAP);
  pano('der', 2.1, 9.9, H - 0.1, H, 23.012, 'ladrillo', CAP);
  pano('fondo', 0.3, 23.0, H - 0.1, H, 9.915, 'ladrillo', CAP);
  pano('fondo', 0.3, 23.0, 0, 0.18, 9.915, 'concreto', BASE);

  // ---------- Louvred openings high on the front ----------
  const louver = (cara, a, b, p) =>
    ventana(cara, a, b, 2.25, 3.0, p, {vidrio: GR, marco: BL, grosor: 0.06, saliente: 0.04, ny: 5});
  louver('frente', 12.5, 13.7, 0.06);

  // ---------- Recesses: glazed entrances in shadow ----------
  ventana('frente', 14.2, 15.8, 0.05, 2.7, 2.1, {vidrio: 0x34434d, marco: AZ2, nx: 2, ny: 2});
  pano('frente', 14.05, 15.95, 2.8, 3.25, 2.08, 'liso', 0x5b4038);
  ventana('frente', 0.5, 1.8, 0.05, 2.6, 2.1, {vidrio: 0x34434d, marco: AZ2, nx: 2, ny: 2});

  // ---------- White scribble on the right-hand panel ----------
  const garabato = [[18.0, 1.75], [18.5, 2.15], [19.1, 2.3], [19.8, 2.75], [20.2, 2.55], [19.6, 2.35]];
  for (let i = 0; i < garabato.length - 1; i++) {
    const [x0, y0] = garabato[i], [x1, y1] = garabato[i + 1];
    cuad([x0, y0, 0.1], [x1, y1, 0.1], [x1, y1 + 0.07, 0.1], [x0, y0 + 0.07, 0.1], 'liso', 0xd9d2c8);
  }

  // ---------- Sides and back ----------
  for (const z of [3.6, 7.2]) {
    louver('izq', z, z + 1.2, 0.3);
    louver('der', z, z + 1.2, 23.0);
  }
  for (const x of [2.6, 6.0, 9.6, 12.8, 16.6, 20.0]) louver('fondo', x, x + 1.2, 9.9);
  for (const x of [4.5, 11.3, 18.4]) {
    pano('fondo', x, x + 1.0, 0.02, 2.15, 9.92, 'metal', AZ2);
  }

  // ---------- Blue canopy raised above the brick walls ----------
  const X0 = 0.4, X1 = 22.9, Z0 = 2.2, Z1 = 9.7, ZM = 5.95, YB = 4.4, YT = 5.0;
  const n = 6, paso = (X1 - X0) / n;
  // Edge beams
  caja(X0, X1, YB - 0.16, YB + 0.04, Z0, Z0 + 0.12, 'metal', AZ);
  caja(X0, X1, YB - 0.16, YB + 0.04, Z1 - 0.12, Z1, 'metal', AZ);
  caja(X0, X1, YT - 0.14, YT, ZM - 0.06, ZM + 0.06, 'metal', AZ);
  // Posts, cross beams and rafters
  for (let i = 0; i <= n; i++) {
    const x = Math.min(X1 - 0.12, X0 + i * paso);
    caja(x, x + 0.12, H - 0.05, YB, Z0, Z0 + 0.12, 'metal', AZ2);
    caja(x, x + 0.12, H - 0.05, YT - 0.05, ZM - 0.06, ZM + 0.06, 'metal', AZ2);
    caja(x, x + 0.12, H - 0.05, YB, Z1 - 0.12, Z1, 'metal', AZ2);
    caja(x, x + 0.12, YB - 0.14, YB - 0.02, Z0, Z1, 'metal', AZ2);
  }
  // Roofing sheets, slightly folded in every bay
  for (let i = 0; i < n; i++) {
    const a = X0 + i * paso, m = a + paso / 2, b = a + paso;
    for (const [u, v, du, dv] of [[a, m, 0, 0.08], [m, b, 0.08, 0]]) {
      cuad([u, YB + 0.03 + du, Z0], [v, YB + 0.03 + dv, Z0],
           [v, YT + dv, ZM], [u, YT + du, ZM], 'metal', AZ);
      cuad([u, YB + 0.03 + du, Z1], [v, YB + 0.03 + dv, Z1],
           [v, YT + dv, ZM], [u, YT + du, ZM], 'metal', AZ);
      // Hanging valance on the front and back edges
      cuad([u, YB - 0.16, Z0 - 0.02], [v, YB - 0.16, Z0 - 0.02],
           [v, YB + 0.04 + dv, Z0 - 0.02], [u, YB + 0.04 + du, Z0 - 0.02], 'liso', AZ);
      cuad([u, YB - 0.16, Z1 + 0.02], [v, YB - 0.16, Z1 + 0.02],
           [v, YB + 0.04 + dv, Z1 + 0.02], [u, YB + 0.04 + du, Z1 + 0.02], 'liso', AZ);
    }
  }
  // Full-height blue posts seen in front of the walls at the recesses
  for (const x of [8.86, 14.94]) {
    caja(x, x + 0.13, 0, YB - 0.02, 1.98, 2.24, 'metal', AZ);
  }

  // ---------- Small satellite dish on the roof edge ----------
  caja(9.98, 10.04, H - 0.02, H + 0.55, 0.9, 0.96, 'metal', 0xa8acae);
  const cx = 10.01, cy = H + 0.6, r = 0.36;
  for (let i = 0; i < 4; i++) {
    const g = k => {
      const t = k * Math.PI / 4;
      return [cx + r * Math.cos(t), cy + r * Math.sin(t), 0.89 - 0.12 * Math.sin(t)];
    };
    cuad([cx, cy, 0.93], g(i * 2), g(i * 2 + 1), g(i * 2 + 2), 'liso', 0xdedfdc);
  }
}
