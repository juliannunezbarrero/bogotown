export const medidas = { ancho: 20.6, fondo: 31.6, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.2, X1 = 19.8, Z0 = 0, Z1 = 30.8;
  const H = 4.2, F = 2.3, N = 16;
  const LAD = 0x9a6a55, LAD2 = 0x875a48, CON = 0xa9a59b;
  const VERDE = 0x4f8577, CLARO = 0xc9d6cc, AMA = 0xd9b545;
  const VID = 0x3c4a50, MAR = 0x5d6466;
  const xs = i => X0 + (X1 - X0) * i / N;
  const arco = i => { const u = 2 * i / N - 1; return H + F * (1 - u * u); };

  // Main brick volume
  caja(X0, X1, 0, H, Z0, Z1, 'ladrillo', LAD);

  // Curved gables, front and back, with concrete coping
  const P = 0.28, C = 0.12;
  const gables = [[Z0, Z0 + 0.25], [Z1 - 0.25, Z1]];
  for (const [a, b] of gables) {
    for (let i = 0; i < N; i++) {
      const xa = xs(i), xb = xs(i + 1), ya = arco(i) + P, yb = arco(i + 1) + P;
      for (const z of [a, b]) {
        cuad([xa, H, z], [xb, H, z], [xb, yb, z], [xa, ya, z], 'ladrillo', LAD);
      }
      const c0 = a - 0.05, c1 = b + 0.05;
      cuad([xa, ya + C, c0], [xb, yb + C, c0], [xb, yb + C, c1], [xa, ya + C, c1], 'concreto', CON);
      for (const z of [c0, c1]) {
        cuad([xa, ya, z], [xb, yb, z], [xb, yb + C, z], [xa, ya + C, z], 'concreto', CON);
      }
    }
    for (const x of [X0, X1]) {
      cuad([x, H, a], [x, H, b], [x, H + P + C, b], [x, H + P + C, a], 'ladrillo', LAD);
    }
  }

  // Vaulted roof: green sheets alternating with pale translucent strips
  const B = 26, r0 = Z0 + 0.25, r1 = Z1 - 0.25;
  for (let k = 0; k < B; k++) {
    const za = r0 + (r1 - r0) * k / B, zb = r0 + (r1 - r0) * (k + 1) / B;
    for (let i = 0; i < N; i++) {
      cuad([xs(i), arco(i), za], [xs(i + 1), arco(i + 1), za],
           [xs(i + 1), arco(i + 1), zb], [xs(i), arco(i), zb],
           'metal', k % 2 ? CLARO : VERDE);
    }
  }

  // Eaves gutters
  caja(0.04, X0 + 0.04, H - 0.18, H + 0.04, r0, r1, 'metal', 0x6f8f86);
  caja(X1 - 0.04, 19.96, H - 0.18, H + 0.04, r0, r1, 'metal', 0x6f8f86);

  // Yellow painted lower wall with blue mural
  caja(X0, 8.2, 0, 2.35, -0.08, 0.02, 'liso', AMA);
  caja(12.2, X1, 0, 2.35, -0.08, 0.02, 'liso', AMA);
  caja(X0, 8.2, 2.35, 2.45, -0.12, 0.02, 'concreto', CON);
  caja(12.2, X1, 2.35, 2.45, -0.12, 0.02, 'concreto', CON);
  const mural = [[12.7, 14.3, 0.6, 1.6], [14.5, 15.7, 0.8, 1.9], [15.9, 17.6, 0.5, 1.5], [17.8, 19.2, 0.7, 1.8]];
  mural.forEach(([a, b, c, d], i) => {
    cuad([a, c, -0.095], [b, c + 0.15, -0.095], [b - 0.25, d, -0.095], [a + 0.3, d - 0.2, -0.095],
         'liso', i % 2 ? 0x8fb9cf : 0x5b93b8);
  });

  // Concrete frame on the front
  for (const x of [X0, 4.1, 7.9, 12.2, 15.8, X1 - 0.3]) {
    caja(x, x + 0.3, 0, H, -0.14, 0.02, 'concreto', CON);
  }
  caja(X0, X1, H - 0.12, H + 0.13, -0.14, 0.02, 'concreto', CON);

  // High glazed strip between columns
  const vanos = [[4.4, 7.9], [12.5, 15.8], [0.5, 4.1], [16.1, 19.5]];
  for (const [a, b] of vanos) {
    ventana('frente', a + 0.3, b - 0.3, 2.75, 3.75, 0, {vidrio: VID, marco: MAR, nx: 4, ny: 1});
  }

  // Central vehicle gate and glazed pedestrian door
  caja(8.35, 10.9, 0, 3.2, -0.06, 0.02, 'metal', 0x6c7776);
  for (let i = 1; i < 8; i++) {
    caja(8.35, 10.9, i * 0.4 - 0.02, i * 0.4 + 0.02, -0.09, -0.05, 'metal', 0x505958);
  }
  ventana('frente', 11.05, 12.05, 0.05, 2.3, 0, {vidrio: VID, marco: MAR, nx: 1, ny: 2});
  ventana('frente', 11.05, 12.05, 2.45, 3.2, 0, {vidrio: VID, marco: MAR});
  caja(8.2, 12.2, 3.25, 3.4, -0.5, 0.02, 'concreto', CON);

  // Ventilation louvre in the curved gable
  caja(9.1, 10.9, 5.1, 5.8, -0.05, 0.02, 'metal', 0x6b706d);
  for (let i = 0; i < 5; i++) {
    caja(9.15, 10.85, 5.17 + i * 0.13, 5.21 + i * 0.13, -0.09, -0.04, 'metal', 0x929791);
  }

  // Side walls: buttresses, base and a few high windows
  const M = 7, paso = (Z1 - Z0 - 0.3) / M;
  for (let i = 0; i <= M; i++) {
    const z = Z0 + i * paso;
    caja(0.08, X0 + 0.02, 0, H - 0.18, z, z + 0.3, 'concreto', CON);
    caja(X1 - 0.02, 19.92, 0, H - 0.18, z, z + 0.3, 'concreto', CON);
    if (i < M) {
      ventana('izq', z + 1.2, z + paso - 0.9, 2.8, 3.6, X0, {vidrio: VID, marco: MAR, nx: 3});
      ventana('der', z + 1.2, z + paso - 0.9, 2.8, 3.6, X1, {vidrio: VID, marco: MAR, nx: 3});
    }
  }
  pano('izq', Z0 + 0.3, Z1, 0, 0.5, X0 - 0.02, 'concreto', 0x8f8b82);
  pano('der', Z0 + 0.3, Z1, 0, 0.5, X1 + 0.02, 'concreto', 0x8f8b82);

  // Back wall
  for (const x of [X0, 5.0, 9.85, 14.7, X1 - 0.3]) {
    caja(x, x + 0.3, 0, H, Z1 - 0.02, Z1 + 0.1, 'concreto', CON);
  }
  caja(X0, X1, H - 0.12, H + 0.13, Z1 - 0.02, Z1 + 0.1, 'concreto', CON);
  for (const a of [1.4, 6.2, 11.1, 15.8]) {
    ventana('fondo', a, a + 2.5, 2.75, 3.6, Z1, {vidrio: VID, marco: MAR, nx: 3});
  }
  caja(6.9, 7.9, 0, 2.2, Z1 - 0.02, Z1 + 0.05, 'metal', 0x59625f);
  pano('fondo', X0, X1, 0, 0.4, Z1 + 0.02, 'ladrillo', LAD2);
}
