export const medidas = { ancho: 18.3, fondo: 37.0, alto: 37.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe9eaec, GR = 0xa39b8c, PI = 0xa98f72, VI = 0x4f8a86, VO = 0x2f5f60;
  const MA = 0x3b4446, OS = 0x24282a, ORO = 0x8d8168, AZ = 0x2b4a8c;
  const F = k => 6.3 + 2.8 * k;
  const BASE = 5.6, T = F(10), P = T + 0.7;
  const B0 = F(1) + 0.7, B1 = F(1) + 2.4;   // lower glass band
  const C0 = F(5) + 0.7, C1 = F(5) + 2.4;   // upper band, at the step
  const S = 0.9, H = 2.3;                   // sill and head within each storey
  const op = (nx, ny) => ({ vidrio: VI, marco: MA, nx: nx || 1, ny: ny || 1 });
  const vent = (cara, a0, a1, k, p) => {
    ventana(cara, a0, a1, F(k) + S, F(k) + H, p, op(2, 1));
  };

  // ---------- MAIN VOLUMES ----------
  caja(1.8, 18.3, 0, BASE, 3, 30, 'concreto', PI);
  caja(1.4, 18.3, BASE, F(5), 0.3, 30, 'liso', BL);
  caja(1.4, 12.9, F(5), T, 0.3, 30, 'liso', BL);
  caja(1.4, 18.3, 0, 5.2, 30, 37, 'concreto', GR);
  // backing of the left facade
  caja(0.55, 1.4, BASE, C0, 2.2, 7.2, 'concreto', GR);
  caja(0.55, 1.4, BASE, P, 7.2, 23, 'concreto', GR);
  // soffit of the overhang
  cuad([0.6, 5.59, 0.3], [18.3, 5.59, 0.3], [18.3, 5.59, 3], [0.6, 5.59, 3], 'liso', 0xd5d5d2);
  cuad([0.3, 5.59, 2.2], [1.9, 5.59, 2.2], [1.9, 5.59, 30], [0.3, 5.59, 30], 'liso', 0xd5d5d2);

  // ---------- MAIN FACADE: white panels ----------
  caja(1.4, 18.3, BASE, B0, 0, 0.3, 'liso', BL);
  caja(1.4, 4.2, B0, P, 0, 0.3, 'liso', BL);
  caja(6.7, 18.3, B1, C0, 0, 0.3, 'liso', BL);
  caja(6.7, 12.9, C1, P, 0, 0.3, 'liso', BL);
  // white return of the front slab above the corner
  caja(1.38, 1.6, F(5), P, 0.02, 1.7, 'liso', BL);

  // wavy lower edge
  const yb = x => {
    const t = Math.max(0, Math.min(1, (x - 4) / 7.5));
    return BASE - 1.1 * t * t * (3 - 2 * t);
  };
  const N = 20;
  for (let i = 0; i < N; i++) {
    const a = 4 + 7.5 * i / N, b = 4 + 7.5 * (i + 1) / N;
    const ya = yb(a), yc = yb(b);
    cuad([a, ya, 0], [b, yc, 0], [b, BASE, 0], [a, BASE, 0], 'liso', BL);
    cuad([a, ya, 0], [b, yc, 0], [b, yc, 0.5], [a, ya, 0.5], 'liso', 0xd5d5d2);
    cuad([a, ya, 0.5], [b, yc, 0.5], [b, BASE, 0.5], [a, BASE, 0.5], 'liso', BL);
  }
  caja(11.5, 18.3, 4.5, BASE, 0, 0.5, 'liso', BL);
  cuad([11.5, 4.5, 0], [18.3, 4.5, 0], [18.3, 4.5, 0.5], [11.5, 4.5, 0.5], 'liso', 0xd5d5d2);

  // vertical curtain wall strip
  ventana('frente', 4.2, 6.7, B0, P - 0.1, 0.2, { vidrio: VI, marco: MA, grosor: 0.06, nx: 2, ny: 18 });
  caja(4.2, 6.7, B0, P, 0.2, 0.3, 'liso', MA);
  // lower band
  ventana('frente', 6.7, 15.9, B0, B1, 0.3, op(5, 1));
  pano('frente', 15.9, 18.3, B0, B1, 0.28, 'concreto', GR);
  caja(1.4, 18.3, B0 - 0.06, B0, -0.05, 0.02, 'liso', MA);
  caja(6.7, 18.3, B1, B1 + 0.06, -0.05, 0.02, 'liso', MA);
  // upper band
  pano('frente', 6.7, 12.9, C0, C1, 0.28, 'concreto', GR);
  ventana('frente', 8.3, 11.8, C0 + 0.1, C1 - 0.05, 0.26, op(3, 1));
  caja(6.7, 18.3, C0, C0 + 0.06, -0.05, 0.3, 'liso', MA);
  caja(6.7, 12.9, C1, C1 + 0.06, -0.05, 0.02, 'liso', MA);
  // punched windows
  vent('frente', 4.1, 6.8, 0, 0);
  vent('frente', 8.6, 11.3, 0, 0);
  vent('frente', 13.2, 15.9, 0, 0);
  for (let k = 2; k <= 4; k++) {
    vent('frente', 8.6, 11.2, k, 0);
    vent('frente', 13.1, 15.8, k, 0);
  }
  for (let k = 6; k <= 9; k++) vent('frente', 8.6, 11.2, k, 0);

  // ---------- LOGO AND LETTERING ----------
  aviso('frente', 8.5, 14.2, 5.55, 6.15, -0.03, 'ANDES PLAZA', { fondo: BL, tinta: ORO });
  pano('frente', 8.16, 8.21, 5.5, 6.75, -0.03, 'metal', ORO);
  const aro = (cx, cy, r) => {
    const n = 12, r2 = r - 0.075;
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), -0.03],
           [cx + r * Math.cos(b), cy + r * Math.sin(b), -0.03],
           [cx + r2 * Math.cos(b), cy + r2 * Math.sin(b), -0.03],
           [cx + r2 * Math.cos(a), cy + r2 * Math.sin(a), -0.03], 'metal', ORO);
    }
  };
  aro(6.2, 6.12, 0.3); aro(6.65, 6.42, 0.29); aro(7.15, 6.42, 0.29); aro(7.6, 6.12, 0.3);
  aro(6.68, 5.97, 0.2); aro(7.12, 5.97, 0.2);
  for (let i = 0; i < 4; i++) {
    const cx = 10.2 + i * 0.72, cy = 6.5;
    for (let j = 0; j < 5; j++) {
      const a = Math.PI / 2 + j * 2 * Math.PI / 5, d = Math.PI / 5;
      cuad([cx, cy, -0.03],
           [cx + 0.07 * Math.cos(a - d), cy + 0.07 * Math.sin(a - d), -0.03],
           [cx + 0.17 * Math.cos(a), cy + 0.17 * Math.sin(a), -0.03],
           [cx + 0.07 * Math.cos(a + d), cy + 0.07 * Math.sin(a + d), -0.03], 'metal', ORO);
    }
  }

  // ---------- GREY AND GLASS CORNER BANDS ----------
  const bandas = (z0, z1, k0, k1, ciego, nx, tope) => {
    const yIni = k0 === 0 ? BASE : C0 - 0.7;
    caja(0.75, 1.4, yIni, tope, z0 + 0.15, z1, 'concreto', GR);
    let y = yIni;
    for (let k = k0; k <= k1; k++) {
      if (k === ciego) continue;
      caja(0.6, 1.4, y, F(k) + S, z0, z1, 'concreto', GR);
      cuad([0.6, y, z0], [1.4, y, z0], [1.4, y, z1], [0.6, y, z1], 'concreto', GR);
      ventana('izq', z0 + 0.15, z1, F(k) + S, F(k) + H, 0.75, op(nx, 1));
      if (z0 < 5) ventana('frente', 0.75, 1.38, F(k) + S, F(k) + H, z0 + 0.15, op());
      y = F(k) + H;
    }
    caja(0.6, 1.4, y, tope, z0, z1, 'concreto', GR);
    cuad([0.6, y, z0], [1.4, y, z0], [1.4, y, z1], [0.6, y, z1], 'concreto', GR);
  };
  bandas(0.5, 2.2, 0, 4, 1, 1, C0);
  bandas(1.7, 7.2, 5, 9, -1, 4, P);
  bandas(23, 30, 0, 9, -1, 4, P);

  // ---------- LEFT FACADE: white panels ----------
  caja(0.3, 0.55, BASE, B0, 2.2, 23, 'liso', BL);
  caja(0.3, 0.55, B1, C0, 2.2, 15, 'liso', BL);
  caja(0.3, 0.55, C1, P, 7.2, 15, 'liso', BL);
  caja(0.3, 0.55, B0, P, 18, 23, 'liso', BL);
  ventana('izq', 15, 18, B0, P - 0.1, 0.5, { vidrio: VI, marco: MA, grosor: 0.06, nx: 2, ny: 18 });
  ventana('izq', 2.2, 15, B0, B1, 0.55, op(8, 1));
  ventana('izq', 10.2, 13.4, C0 + 0.1, C1 - 0.05, 0.55, op(3, 1));
  caja(0.25, 0.32, B0 - 0.06, B0, 2.2, 18, 'liso', MA);
  caja(0.25, 0.32, B1, B1 + 0.06, 2.2, 15, 'liso', MA);
  caja(0.25, 0.55, C0, C0 + 0.06, 2.2, 15, 'liso', MA);
  vent('izq', 5.3, 7.6, 0, 0.3);
  vent('izq', 10.5, 12.6, 0, 0.3);
  vent('izq', 15.0, 18.2, 0, 0.3);
  for (let k = 2; k <= 4; k++) {
    vent('izq', 5.3, 7.5, k, 0.3);
    vent('izq', 10.4, 12.5, k, 0.3);
  }
  for (let k = 6; k <= 9; k++) vent('izq', 10.4, 12.5, k, 0.3);
  for (let k = 5; k <= 9; k++) vent('izq', 19.3, 21.4, k, 0.3);

  // ---------- GROUND FLOOR ----------
  ventana('frente', 1.8, 9.2, 0.1, 5.45, 3, { vidrio: VO, marco: OS, nx: 6, ny: 3 });
  ventana('frente', 6.7, 8.7, 0.05, 2.5, 2.9, { vidrio: 0x1f3a3c, marco: OS, grosor: 0.1, nx: 2 });
  caja(6.5, 8.9, 2.5, 2.65, 2.2, 3, 'metal', MA);
  ventana('izq', 3, 17, 0.1, 5.45, 1.8, { vidrio: VO, marco: OS, nx: 11, ny: 3 });
  // stone wall with plaque
  caja(9.2, 11, 0, BASE, 1.6, 3, 'concreto', PI);
  aviso('frente', 9.6, 10.9, 1.9, 2.8, 1.57, 'ANDES PLAZA', { fondo: 0xb9b9b5, tinta: 0x4a4a48 });
  pano('frente', 9.6, 10.9, 1.3, 1.8, 1.57, 'metal', 0x5b5148);
  // stone columns
  caja(0.7, 1.7, 0, BASE, 0.5, 1.5, 'concreto', PI);
  caja(11, 11.9, 0, BASE, 0.5, 1.5, 'concreto', PI);
  caja(17.4, 18.3, 0, BASE, 0.5, 3, 'concreto', PI);
  caja(0.8, 1.8, 0, BASE, 17, 17.7, 'concreto', PI);
  caja(0.8, 1.8, 0, BASE, 29.3, 30, 'concreto', PI);
  // garage entrance
  pano('frente', 12, 17.3, 0, 3.1, 2.97, 'liso', OS);
  caja(11.9, 17.4, 3.1, 3.3, 2.7, 3, 'concreto', 0x8c765e);
  ventana('frente', 12, 17.3, 4.0, 5.4, 3, { vidrio: VO, marco: OS, nx: 5 });
  // rear part of the left side
  caja(1.0, 1.8, 4.2, BASE, 17.7, 29.3, 'concreto', 0x8f7458);
  for (let i = 0; i < 4; i++) {
    const a = 18.1 + i * 2.8;
    ventana('izq', a, a + 2.4, 0.3, 3.9, 1.8, { vidrio: 0x27393c, marco: OS, nx: 2 });
  }

  // ---------- RIGHT SIDE AND BACK ----------
  for (let k = 6; k <= 9; k++) {
    vent('der', 9, 11, k, 12.9);
    vent('der', 16, 18, k, 12.9);
    vent('der', 23, 25, k, 12.9);
  }
  for (let k = 0; k <= 9; k++) {
    vent('fondo', 2.8, 4.9, k, 30);
    vent('fondo', 6.6, 8.7, k, 30);
    vent('fondo', 10.2, 12.2, k, 30);
    if (k < 5) vent('fondo', 14.4, 16.6, k, 30);
  }
  ventana('fondo', 3, 6, 1, 3.4, 37, op(3, 1));
  ventana('fondo', 8, 11, 1, 3.4, 37, op(3, 1));
  pano('fondo', 13, 16, 0, 3.2, 37.0, 'metal', 0x6d7173);

  // ---------- STEP TERRACE ----------
  caja(12.9, 17.2, F(5), F(6), 2.2, 11, 'liso', BL);
  ventana('frente', 13.7, 16.2, F(5) + 1.1, F(5) + 2.3, 2.2, op(3, 1));
  techo(12.9, 18.1, 0.3, 30, F(5) + 0.02, 'concreto', 0x8f8d88);
  caja(18.1, 18.3, F(5), C0, 0.3, 30, 'liso', BL);
  caja(12.9, 18.1, F(5), C0, 29.8, 30, 'liso', BL);

  // ---------- MAIN ROOF ----------
  techo(1.4, 12.9, 0.3, 30, T + 0.02, 'concreto', 0x8f8d88);
  caja(12.7, 12.9, T, P, 0.3, 30, 'liso', BL);
  caja(1.4, 12.7, T, P, 29.8, 30, 'liso', BL);
  // dark coping
  caja(1.38, 12.9, P, P + 0.06, -0.03, 0.32, 'metal', MA);
  caja(12.68, 12.93, P, P + 0.06, 0.3, 30, 'metal', MA);
  caja(0.27, 0.57, P, P + 0.06, 7.2, 23, 'metal', MA);
  caja(0.57, 0.8, P, P + 0.06, 1.7, 7.2, 'metal', MA);
  caja(0.57, 0.8, P, P + 0.06, 23, 30, 'metal', MA);
  // rooftop sign, visible on two sides
  caja(1.7, 6.2, T, 37.1, 7, 14.2, 'liso', 0xd8d9d8);
  aviso('izq', 7.2, 14.0, 35.2, 36.9, 1.67, 'HOTEL ANDES PLAZA', { fondo: AZ, tinta: 0xffffff });
  aviso('frente', 1.9, 6.0, 35.2, 36.9, 6.97, 'HOTEL ANDES PLAZA', { fondo: AZ, tinta: 0xffffff });
  caja(1.55, 6.3, 37.1, 37.2, 6.85, 14.3, 'metal', MA);
  for (let i = 0; i < 6; i++) {
    const z = 7.3 + i * 1.28;
    caja(1.5, 1.7, 37.15, 37.3, z, z + 0.15, 'metal', OS);
  }
  // machine room and equipment
  caja(6.8, 11.2, T, T + 2.3, 15, 21, 'concreto', 0xc9c8c4);
  caja(4, 6, T, T + 1.2, 23, 25.5, 'metal', 0x9a9d9e);
  caja(8, 9.6, T, T + 1.1, 24, 26, 'metal', 0x9a9d9e);
}
