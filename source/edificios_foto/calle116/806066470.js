export const medidas = { ancho: 33.3, fondo: 25.2, alto: 17.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe8eaec, W2 = 0xd9dcdf, G = 0xb4b8bb, D = 0x2c3236, V = 0x3a4852, R = 0x8d8f8f, B = 0x6a5a4c;
  const H = 14.25, F = 2.85, P = 14.85, N = 5;
  const X0 = 2.35, X1 = 32.7, Z1 = 25.0;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, H, 0, Z1, 'liso', W);
  caja(0.4, X0, 0, H, 3.75, 21.2, 'liso', W2); // west bay, over the side street

  // ---------- Parapets and flat roof ----------
  techo(X0, X1, 0, Z1, H + 0.02, 'concreto', R);
  caja(X0, X1, H, P, 0, 0.25, 'liso', W);
  caja(X0, X1, H, P, Z1 - 0.25, Z1, 'liso', W);
  caja(X0, X0 + 0.25, H, P, 0.25, Z1 - 0.25, 'liso', W);
  caja(X1 - 0.25, X1, H, P, 0.25, Z1 - 0.25, 'liso', W);

  // ---------- Sloping roof volumes, rising towards the east ----------
  const cuna = (xa, xb, za, zb, ya, yb) => {
    cuad([xa, H, za], [xb, H, za], [xb, yb, za], [xa, ya, za], 'liso', W);
    cuad([xa, H, zb], [xb, H, zb], [xb, yb, zb], [xa, ya, zb], 'liso', W);
    cuad([xb, H, za], [xb, H, zb], [xb, yb, zb], [xb, yb, za], 'liso', W);
    cuad([xa, H, za], [xa, H, zb], [xa, ya, zb], [xa, ya, za], 'liso', W);
    cuad([xa, ya, za], [xb, yb, za], [xb, yb, zb], [xa, ya, zb], 'metal', G);
    ventana('der', za + 1, zb - 1, H + 0.75, yb - 0.4, xb, {vidrio: V, marco: D, nx: 5});
  };
  cuna(6, 23, 0, 8.5, P, 16.8);
  cuna(8, 27, 12, 20.5, P, 16.5);

  // Stair / lift core, chimneys and tanks
  caja(12, 17, H, 16.7, 8.5, 12, 'liso', W2);
  caja(11.9, 17.1, 16.7, 16.85, 8.5, 12, 'concreto', G);
  caja(25, 26, H, 16.4, 4, 5, 'liso', W);
  caja(24.9, 26.1, 16.4, 16.55, 3.9, 5.1, 'metal', D);
  caja(28.8, 29.7, H, 16.2, 10, 11, 'liso', W);
  caja(28.7, 29.8, 16.2, 16.35, 9.9, 11.1, 'metal', D);
  caja(14, 14.6, 16.85, 17.3, 9.6, 10.4, 'metal', G);

  // ---------- South facade: mostly blank white wall, windows near the east corner ----------
  for (let f = 0; f < N; f++) {
    const y = f * F;
    if (f > 0) pano('frente', X0, X1, y - 0.02, y + 0.02, -0.01, 'liso', 0xd0d4d7);
    ventana('frente', 21.6, 23.2, y + 0.85, y + 2.4, 0, {vidrio: V, marco: D, nx: 2});
    ventana('frente', 26.4, 28.2, y + 0.75, y + 2.45, 0, {vidrio: V, marco: D, nx: 2});
    ventana('frente', 30.2, 31.4, y + 0.75, y + 2.45, 0, {vidrio: V, marco: D, ny: 2});
  }
  // white piers framing the windowed end
  caja(24.6, 25.2, 0, P, -0.18, 0, 'liso', W);
  caja(32.1, X1, 0, P, -0.18, 0, 'liso', W);
  // ground floor openings
  ventana('frente', 13.6, 15.8, 0.05, 2.35, 0, {vidrio: V, marco: D, nx: 2});
  caja(13.2, 16.2, 2.5, 2.65, -0.9, 0, 'metal', D);
  ventana('frente', 17.0, 19.6, 0.9, 2.3, 0, {vidrio: V, marco: D, nx: 3});
  // dark plinth
  pano('frente', X0, 13.5, 0, 0.4, -0.012, 'concreto', G);
  pano('frente', 16, 24.6, 0, 0.4, -0.012, 'concreto', G);

  // ---------- East facade: large windows between projecting piers ----------
  const pilares = [[0, 2.3], [9.75, 10.65], [17.1, 17.9], [24.4, Z1]];
  for (const q of pilares) caja(X1, 33.05, 0, P, q[0], q[1], 'liso', W);
  const grandes = [[5.0, 9.3], [11.1, 15.0], [18.4, 22.0]];
  const chicas = [[3.0, 4.1], [15.7, 16.7], [22.8, 23.9]];
  for (let f = 0; f < N; f++) {
    const y = f * F;
    for (const g of grandes) {
      ventana('der', g[0], g[1], y + 0.55, y + 2.5, X1, {vidrio: V, marco: D, nx: 4, ny: 2});
      if (f > 0) caja(X1, X1 + 0.18, y + 0.32, y + 0.47, g[0] - 0.1, g[1] + 0.1, 'liso', W2);
    }
    for (const c of chicas)
      ventana('der', c[0], c[1], y + 0.8, y + 2.45, X1, {vidrio: V, marco: D, ny: 2});
    if (f > 0) pano('der', 2.3, 24.4, y - 0.02, y + 0.02, X1 + 0.01, 'liso', 0xd0d4d7);
  }
  // roof coping above the large windows
  caja(X1, 33.05, H + 0.35, P, 2.3, 9.75, 'liso', W2);
  caja(X1, 33.05, H + 0.35, P, 10.65, 17.1, 'liso', W2);
  caja(X1, 33.05, H + 0.35, P, 17.9, 24.4, 'liso', W2);

  // ---------- West facade: projecting bay on the side street ----------
  const pz = [3.75, 8.0, 12.2, 16.4, 20.75];
  for (const z of pz) caja(0.1, 0.4, 0, H, z, z + 0.45, 'liso', W);
  for (let i = 0; i < 4; i++) {
    const a = pz[i] + 0.45, b = pz[i + 1];
    for (let f = 0; f < N; f++) {
      const y = f * F;
      if (f === 0) {
        if (i === 1) {
          ventana('izq', a + 0.6, b - 0.6, 0.05, 2.4, 0.4, {vidrio: V, marco: D, nx: 2});
        } else {
          pano('izq', a + 0.3, b - 0.3, 0.02, 2.35, 0.385, 'metal', 0x6d7274);
          for (let k = 1; k < 5; k++)
            pano('izq', a + 0.3, b - 0.3, k * 0.46, k * 0.46 + 0.04, 0.375, 'metal', D);
        }
      } else {
        ventana('izq', a + 0.25, b - 0.25, y + 0.7, y + 2.45, 0.4, {vidrio: V, marco: D, nx: 3});
        caja(0.16, 0.4, y - 0.15, y + 0.4, a, b, 'liso', W2);
      }
    }
  }
  // dark brown overhanging cornice
  caja(0.03, X0, H, H + 0.22, 3.7, 21.25, 'metal', B);
  caja(0.35, X0, H + 0.22, P, 3.9, 21.05, 'liso', W);
  // recessed ends of the west side
  for (let f = 1; f < N; f++) {
    const y = f * F;
    ventana('izq', 1.3, 2.6, y + 0.8, y + 2.4, X0, {vidrio: V, marco: D});
    ventana('izq', 22.3, 23.8, y + 0.8, y + 2.4, X0, {vidrio: V, marco: D});
  }

  // ---------- North (back) facade, inferred ----------
  for (let f = 0; f < N; f++) {
    const y = f * F;
    rejilla(4, 31.5, y, y + F, 7, 1, (a0, a1, y0, y1, i) => {
      const m = (a0 + a1) / 2, w = i % 2 ? 0.65 : 1.3;
      ventana('fondo', m - w, m + w, y + 0.85, y + 2.4, Z1, {vidrio: V, marco: D, nx: i % 2 ? 1 : 3});
    }, {margenX: 0, margenY: 0});
  }
}
