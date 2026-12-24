export const medidas = { ancho: 35.6, fondo: 39.9, alto: 6.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e7e4, B = 0x23375f, BD = 0x18233f, R = 0x3f6596, G = 0x8d9193, V = 0x2c3a48;
  const H = 4.7, HB = 4.5;
  const win = {vidrio: V, marco: B, saliente: 0.05, grosor: 0.07, nx: 2, ny: 1};

  // Blue plinth and blue band at lintel height
  function franjas(cara, a0, a1, p){
    const s = (cara === 'frente' || cara === 'izq') ? -0.025 : 0.025;
    pano(cara, a0, a1, 0, 0.55, p + s, 'liso', B);
    pano(cara, a0, a1, 3.0, 3.35, p + s, 'liso', B);
  }
  function vanos(cara, a0, a1, p, n, w){
    const paso = (a1 - a0) / n;
    for (let i = 0; i < n; i++){
      const c = a0 + paso * (i + 0.5);
      ventana(cara, c - w / 2, c + w / 2, 1.2, 2.85, p, win);
    }
  }
  function cubierta(x0, x1, z0, z1, y, yc){
    const zm = (z0 + z1) / 2, d = 2.2;
    cuad([x0, y, z0], [x1, y, z0], [x1 - d, yc, zm], [x0 + d, yc, zm], 'metal', R);
    cuad([x0, y, z1], [x1, y, z1], [x1 - d, yc, zm], [x0 + d, yc, zm], 'metal', R);
    cuad([x0, y, z0], [x0, y, z1], [x0 + d, yc, zm], [x0 + d, yc, zm], 'metal', R);
    cuad([x1, y, z0], [x1, y, z1], [x1 - d, yc, zm], [x1 - d, yc, zm], 'metal', R);
    caja(x0 + d, x1 - d, yc - 0.1, yc + 0.05, zm - 0.12, zm + 0.12, 'metal', B);
  }

  // ---------- Front wing, with recessed entrance ----------
  const F = 0.25, P0 = 19.6, P1 = 23.4, XC = 24.1, XR = 25.45;
  caja(0.85, XC, 0, H, 1.6, 14.7, 'liso', W);
  caja(0.85, P0, 0, H, F, 1.6, 'liso', W);
  caja(P1, XC, 0, H, F, 1.6, 'liso', W);
  caja(P0, P1, 3.0, H, F, 1.6, 'liso', W);
  // Right end with chamfered top
  caja(XC, XR, 0, 3.8, F, 14.7, 'liso', W);
  cuad([XC, 3.8, F], [XR, 3.8, F], [XC, H, F], [XC, H, F], 'liso', W);
  cuad([XC, 3.8, 14.7], [XR, 3.8, 14.7], [XC, H, 14.7], [XC, H, 14.7], 'liso', W);
  cuad([XC, H, F], [XR, 3.8, F], [XR, 3.8, 14.7], [XC, H, 14.7], 'liso', W);
  techo(1.15, XC - 0.3, F + 0.3, 14.4, H + 0.02, 'concreto', G);
  cubierta(1.5, 18.5, 1.6, 13.8, H, 5.85);

  // Main facade
  franjas('frente', 0.85, P0, F);
  franjas('frente', P1, XR, F);
  pano('frente', P0, P1, 3.0, 3.35, F - 0.025, 'liso', B);
  vanos('frente', 1.4, 18.8, F, 6, 1.7);
  ventana('frente', 24.15, 24.95, 2.1, 2.8, F, {vidrio: V, marco: B, saliente: 0.05});

  // Entrance: blue portal and glazed doors
  caja(P0 - 0.2, P0 + 0.2, 0, 3.0, 0.08, 1.6, 'liso', B);
  caja(P1 - 0.2, P1 + 0.2, 0, 3.0, 0.08, 1.6, 'liso', B);
  caja(P0 - 0.4, P1 + 0.4, 2.95, 3.4, -0.35, F, 'liso', B);
  pano('frente', P0 + 0.2, P1 - 0.2, 0, 3.0, 1.57, 'liso', BD);
  ventana('frente', P0 + 0.3, P0 + 1.15, 0.6, 2.8, 1.55, {vidrio: V, marco: B, ny: 2});
  ventana('frente', P0 + 1.2, P1 - 1.2, 0.05, 2.8, 1.55, {vidrio: V, marco: B, nx: 2});
  ventana('frente', P1 - 1.15, P1 - 0.3, 0.6, 2.8, 1.55, {vidrio: V, marco: B, ny: 2});

  // Front wing sides and rear
  franjas('izq', F, 14.7, 0.85);
  vanos('izq', 1, 14, 0.85, 4, 1.6);
  franjas('fondo', 0.85, 8.8, 14.7);
  ventana('fondo', 2.4, 4.2, 1.2, 2.85, 14.7, win);

  // ---------- Link body ----------
  caja(8.8, XR, 0, HB, 14.7, 19.35, 'liso', W);
  techo(9.1, XR - 0.3, 14.9, 19.35, HB + 0.02, 'concreto', G);
  franjas('der', F, 19.3, XR);
  vanos('der', 1, 18.8, XR, 5, 1.6);

  // Oblique left side
  const q = [[8.8, 14.75], [5.05, 17.5], [0.5, 21.5], [0.5, 21.9]];
  for (let i = 0; i < 3; i++){
    const a = q[i], b = q[i + 1];
    cuad([a[0], 0, a[1]], [b[0], 0, b[1]], [b[0], HB, b[1]], [a[0], HB, a[1]], 'liso', W);
    if (i < 2){
      const dx = -0.015, dz = -0.02;
      for (const f of [[0, 0.55], [3.0, 3.35]]){
        cuad([a[0] + dx, f[0], a[1] + dz], [b[0] + dx, f[0], b[1] + dz],
             [b[0] + dx, f[1], b[1] + dz], [a[0] + dx, f[1], a[1] + dz], 'liso', B);
      }
      const m = (t, y) => [a[0] + (b[0] - a[0]) * t + dx, y, a[1] + (b[1] - a[1]) * t + dz];
      cuad(m(0.32, 1.2), m(0.68, 1.2), m(0.68, 2.85), m(0.32, 2.85), 'vidrio', V);
    }
  }
  cuad([8.8, HB, 14.75], [5.05, HB, 17.5], [0.5, HB, 21.9], [8.8, HB, 21.9], 'concreto', G);
  cuad([5.05, HB, 17.5], [0.5, HB, 21.5], [0.5, HB, 21.9], [0.5, HB, 21.9], 'concreto', G);

  // ---------- Rear body ----------
  caja(8.8, 22.5, 0, HB, 19.35, 21.9, 'liso', W);
  caja(0.5, 22.5, 0, HB, 21.9, 39.8, 'liso', W);
  techo(8.8, 22.5, 19.35, 21.9, HB + 0.02, 'concreto', G);
  techo(0.8, 22.2, 21.9, 39.5, HB + 0.02, 'concreto', G);
  cubierta(1.3, 21.7, 23.2, 38.8, HB, 5.8);
  franjas('izq', 21.9, 39.8, 0.5);
  vanos('izq', 22.5, 39.2, 0.5, 5, 1.6);
  franjas('fondo', 0.5, 22.5, 39.8);
  vanos('fondo', 1, 22, 39.8, 6, 1.7);

  // ---------- Set-back right body with second entrance ----------
  caja(22.5, 29.8, 0, HB, 19.35, 38.5, 'liso', W);
  techo(22.5, 29.5, 19.65, 38.2, HB + 0.02, 'concreto', G);
  franjas('frente', XR, 29.8, 19.35);
  pano('frente', 26.0, 28.7, 0, 3.0, 19.31, 'liso', BD);
  caja(25.85, 26.1, 0, 3.0, 19.33, 19.5, 'liso', B);
  caja(25.75, 28.95, 2.95, 3.35, 19.32, 19.5, 'liso', B);
  ventana('frente', 26.2, 27.3, 0.05, 2.75, 19.31, {vidrio: V, marco: B, nx: 2, saliente: 0.03});
  ventana('frente', 27.4, 28.5, 0.9, 2.75, 19.31, {vidrio: V, marco: B, nx: 2, saliente: 0.03});
  franjas('der', 19.35, 29.95, 29.8);
  vanos('der', 19.8, 29.5, 29.8, 3, 1.6);

  // ---------- Far right wing ----------
  caja(29.8, 35.4, 0, 4.2, 29.98, 38.5, 'liso', W);
  techo(30.0, 35.1, 30.28, 38.2, 4.22, 'concreto', G);
  franjas('frente', 29.8, 35.4, 29.98);
  vanos('frente', 30.1, 35.1, 29.98, 2, 1.4);
  franjas('der', 29.98, 38.5, 35.4);
  vanos('der', 30.3, 38.2, 35.4, 2, 1.6);
  franjas('fondo', 22.5, 35.4, 38.5);
  vanos('fondo', 23, 35, 38.5, 4, 1.6);
}
