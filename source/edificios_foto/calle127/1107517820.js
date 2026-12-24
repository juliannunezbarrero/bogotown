export const medidas = { ancho: 27.8, fondo: 33.8, alto: 23.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BROWN = 0x74403a, BROWN2 = 0x673731, JOINT = 0x56302b, CREAM = 0xcdb598, WHITE = 0xd9dddd;
  const BASE = 0xd6d0c4, STRIPE = 0x6a3a30, DARK = 0x1c1d1f, FRAME = 0x8d9294, GREEN = 0x1c6b45, TEAL = 0x2a9583;
  const X0 = 0.4, X1 = 27.4, ZB = 33.2, S = 3.2, W0 = 4.9, WH = 1.85, P = 3.15, N = 5, TOP = 19.35, FY = 19.9, H = 21.2;
  const GW = 1.5;
  const tones = [0x59636a, 0x6b7273, 0x4a545c, 0x77796f, 0x3c4752, 0x646d70, 0x827f74, 0x505b64];

  // ---------- Main volumes ----------
  caja(X0, 20.4, 0, S, GW, ZB, 'liso', CREAM);
  caja(20.4, X1, 0, S, 6, ZB, 'liso', 0x4a4743);
  caja(X0, X1, S, FY, 1.3, ZB, 'liso', BROWN2);

  // ---------- Three stepped facade sections ----------
  const secs = [
    { a: X0, b: 5.9, z: 1.0, n: 4 },
    { a: 5.9, b: 11.3, z: 0.5, n: 4 },
    { a: 11.3, b: X1, z: 0, n: 12 }
  ];
  secs.forEach((s, k) => {
    const g = s.z + 0.25;
    caja(s.a, s.b, S, FY, g, 1.3, 'liso', BROWN2);
    // soffit over the pavement
    cuad([s.a, S - 0.01, s.z], [s.b, S - 0.01, s.z], [s.b, S - 0.01, GW], [s.a, S - 0.01, GW], 'liso', 0xb9a78f);
    // brown spandrels
    for (let i = 0; i <= N; i++) {
      const y0 = i === 0 ? S : W0 + (i - 1) * P + WH;
      const y1 = i === N ? FY : W0 + i * P;
      caja(s.a, s.b, y0, y1, s.z, g, 'liso', BROWN);
      if (i < N) {
        const m = Math.round((s.b - s.a) / 0.9);
        for (let j = 1; j < m; j++) {
          const x = s.a + (s.b - s.a) * j / m;
          pano('frente', x - 0.01, x + 0.01, y0, y1 - 0.08, s.z - 0.01, 'liso', JOINT);
        }
        const ym = (y0 + y1) / 2;
        pano('frente', s.a, s.b, ym - 0.01, ym + 0.01, s.z - 0.01, 'liso', JOINT);
      }
    }
    // ribbon windows
    for (let i = 0; i < N; i++) {
      const y0 = W0 + i * P, y1 = y0 + WH, w = (s.b - s.a) / s.n;
      for (let j = 0; j < s.n; j++) {
        const a = s.a + j * w;
        pano('frente', a, a + w, y0, y1, g - 0.02, 'vidrio', tones[(j * 3 + i * 5 + k * 2 + ((j * i) % 3)) % 8]);
        if (j > 0) caja(a - 0.025, a + 0.025, y0, y1, g - 0.07, g, 'metal', 0x4c5154);
      }
      caja(s.a, s.a + 0.08, y0, y1, s.z + 0.02, g, 'metal', FRAME);
      caja(s.b - 0.08, s.b, y0, y1, s.z + 0.02, g, 'metal', FRAME);
      // white sill and head
      caja(s.a, s.b, y0 - 0.08, y0 + 0.09, s.z - 0.08, g, 'metal', WHITE);
      caja(s.a, s.b, y1 - 0.12, y1, s.z - 0.03, g, 'metal', WHITE);
      // horizontal rails
      for (let r = 1; r <= 3; r++) {
        const y = y0 + 0.02 + r * 0.44;
        caja(s.a, s.b, y - 0.02, y + 0.02, s.z + 0.06, g, 'metal', WHITE);
      }
      // open awning vents
      const vents = k === 2 ? [(i * 2 + 1) % 5, 6 + (i * 3) % 5] : [(i + k + 1) % 4];
      vents.forEach(v => {
        const a = s.a + v * w + 0.05, b = a + w - 0.1;
        cuad([a, y0 + 0.4, g - 0.03], [b, y0 + 0.4, g - 0.03], [b, y0 + 0.1, s.z - 0.2], [a, y0 + 0.1, s.z - 0.2], 'metal', 0x34393c);
      });
    }
    // sloped soffit under the crown
    const oa = k === 0 ? 0 : s.a, ob = k === 2 ? 27.8 : s.b;
    cuad([oa, FY, -0.5], [ob, FY, -0.5], [s.b, TOP, s.z], [s.a, TOP, s.z], 'liso', BROWN2);
  });

  // ---------- Crown, parapet and roof ----------
  const ZF = 33.6;
  cuad([0, FY, -0.5], [0, FY, ZF], [X0, TOP, ZB], [X0, TOP, 1.0], 'liso', BROWN2);
  cuad([27.8, FY, -0.5], [27.8, FY, ZF], [X1, TOP, ZB], [X1, TOP, 0], 'liso', BROWN2);
  cuad([0, FY, ZF], [27.8, FY, ZF], [X1, TOP, ZB], [X0, TOP, ZB], 'liso', BROWN2);
  caja(0, 27.8, FY, H, -0.5, -0.2, 'liso', BROWN);
  caja(0, 27.8, FY, H, ZF - 0.3, ZF, 'liso', BROWN);
  caja(0, 0.3, FY, H, -0.2, ZF - 0.3, 'liso', BROWN);
  caja(27.5, 27.8, FY, H, -0.2, ZF - 0.3, 'liso', BROWN);
  caja(0.3, 27.5, FY, 20.5, -0.2, ZF - 0.3, 'concreto', 0x8f8c86);
  for (let j = 1; j < 23; j++) {
    const x = 27.8 * j / 23;
    pano('frente', x - 0.01, x + 0.01, FY, H, -0.51, 'liso', JOINT);
  }
  // lift and stair core, plant, skylight
  caja(10.5, 17, 20.5, 23.2, 15, 21, 'liso', BROWN2);
  techo(10.4, 17.1, 14.9, 21.1, 23.22, 'concreto', 0x85827c);
  ventana('frente', 11.2, 13.2, 21.4, 22.6, 15, { vidrio: 0x59636a, marco: WHITE, nx: 2 });
  pano('frente', 14.6, 15.6, 20.5, 22.6, 14.98, 'metal', 0x6d7274);
  caja(20, 22.4, 20.5, 21.7, 17, 19, 'metal', 0xa5a9aa);
  caja(5, 7.2, 20.5, 21.6, 22, 24, 'metal', 0xa5a9aa);
  // antennas
  caja(19.3, 19.5, 20.5, 23.8, 2.5, 2.7, 'metal', 0xdadada);
  caja(20.2, 20.27, 20.5, 23.5, 2.5, 2.57, 'metal', 0x55585a);
  caja(20.0, 20.5, 23.0, 23.06, 2.5, 2.57, 'metal', 0x55585a);
  caja(19.95, 20.55, 22.6, 22.66, 2.5, 2.57, 'metal', 0x55585a);
  caja(12, 12.05, 20.5, 22.6, 2.5, 2.55, 'metal', 0x55585a);
  caja(11.6, 12.5, 22.4, 22.44, 2.5, 2.55, 'metal', 0x55585a);

  // ---------- Ground floor: masonry bands ----------
  const piers = [[X0, 1.1], [3.25, 3.6], [6.05, 7.4], [10.3, 11.6], [16.0, 17.2], [20.0, 20.4]];
  piers.forEach(q => {
    pano('frente', q[0], q[1], 0, 0.85, GW - 0.015, 'liso', BASE);
    pano('frente', q[0], q[1], 1.0, 1.12, GW - 0.02, 'liso', STRIPE);
    pano('frente', q[0], q[1], 1.8, 1.92, GW - 0.02, 'liso', STRIPE);
  });
  // projecting columns beside the entrance
  [[10.7, 11.4], [16.3, 16.95], [20.0, 20.45]].forEach(q => {
    caja(q[0], q[1], 0, S, 1.0, GW, 'liso', CREAM);
    pano('frente', q[0], q[1], 0, 0.4, 0.985, 'liso', BASE);
    pano('frente', q[0], q[1], 1.0, 1.12, 0.985, 'liso', STRIPE);
    pano('frente', q[0], q[1], 1.8, 1.92, 0.985, 'liso', STRIPE);
  });
  // pharmacy
  ventana('frente', 1.1, 3.25, 0.2, 2.7, GW, { vidrio: 0x46525a, marco: 0xc9cccc, nx: 2 });
  aviso('frente', 1.3, 2.1, 1.3, 2.3, GW - 0.09, '25%', { fondo: 0x2d7fa8, tinta: 0xffffff });
  aviso('frente', 2.35, 3.1, 1.3, 2.3, GW - 0.09, '30%', { fondo: 0x2c7a45, tinta: 0xffffff });
  ventana('frente', 3.6, 5.5, 0, 2.7, GW, { vidrio: 0x23282b, marco: 0x4b4f50, nx: 2 });
  ventana('frente', 5.5, 6.05, 0.2, 2.7, GW, { vidrio: 0x46525a, marco: 0xc9cccc });
  aviso('frente', 5.58, 5.97, 1.6, 2.3, GW - 0.09, '25', { fondo: 0x2c7a45, tinta: 0xffffff });
  ventana('frente', 7.4, 10.3, 0.65, 2.65, GW, { vidrio: 0x2f383d, marco: 0x3f4344, nx: 3 });
  caja(X0, 10.6, 2.75, 3.15, 1.38, GW, 'liso', GREEN);
  aviso('frente', 2.1, 3.9, 2.78, 3.12, 1.36, 'Cruz Verde', { fondo: GREEN, tinta: 0xffffff });
  cuad([4.2, 2.75, 1.36], [5.3, 2.75, 1.36], [5.6, 3.15, 1.36], [4.5, 3.15, 1.36], 'liso', 0xe0b83c);
  pano('frente', 4.86, 4.94, 2.81, 3.09, 1.345, 'liso', GREEN);
  pano('frente', 4.76, 5.04, 2.91, 2.99, 1.34, 'liso', GREEN);
  aviso('frente', 6.95, 7.2, 2.1, 2.4, GW - 0.03, 'P', { fondo: 0xf0f0ec, tinta: 0x222222 });

  // main entrance
  ventana('frente', 11.6, 12.9, 0.35, 2.95, GW, { vidrio: 0x59605f, marco: 0xb9bcbb });
  ventana('frente', 12.9, 15.0, 0, 2.55, GW, { vidrio: 0x4b5252, marco: 0xc4c7c6, nx: 3 });
  ventana('frente', 12.9, 15.0, 2.55, 3.1, GW, { vidrio: 0x3b4141, marco: 0xc4c7c6 });
  aviso('frente', 13.0, 14.9, 2.65, 3.0, GW - 0.09, 'ACOMEDICA', { fondo: 0x3f4443, tinta: 0xd8d8d2 });
  pano('frente', 13.0, 14.9, 0.75, 1.4, GW - 0.08, 'liso', 0xb5b6b8);
  caja(13.88, 13.94, 0.8, 1.7, 1.38, GW, 'metal', 0xdedede);
  ventana('frente', 15.0, 16.0, 0.35, 2.95, GW, { vidrio: 0x59605f, marco: 0xb9bcbb });
  ventana('frente', 17.2, 20.0, 0.5, 2.9, GW, { vidrio: 0x667071, marco: 0xb9bcbb, nx: 2 });

  // ---------- Recessed car park entrance ----------
  cuad([20.4, S - 0.015, 1.5], [X1, S - 0.015, 1.5], [X1, S - 0.015, 6], [20.4, S - 0.015, 6], 'liso', 0x3a3836);
  pano('frente', 20.4, 26.95, 0, S, 5.97, 'liso', DARK);
  pano('der', 1.5, 6, 0, S, 20.42, 'liso', 0x5a5248);
  techo(20.4, 26.95, 0.4, 6, 0.02, 'concreto', 0x55544f);
  caja(26.95, X1, 0, S, 0.3, 6, 'liso', CREAM);
  pano('frente', 26.95, X1, 1.0, 1.12, 0.285, 'liso', STRIPE);
  pano('frente', 26.95, X1, 1.8, 1.92, 0.285, 'liso', STRIPE);
  aviso('frente', 27.02, 27.32, 2.2, 3.0, 0.27, 'P', { fondo: 0x4f7fb5, tinta: 0xffffff });
  caja(20.4, 20.55, 0, S, 0.4, 1.0, 'liso', CREAM);
  caja(23.6, 23.82, 0, S, 0.4, 0.75, 'metal', 0xb8b9b6);
  caja(20.4, 26.95, 2.72, S, 0.5, 0.7, 'metal', 0x4a4c4c);
  aviso('frente', 20.7, 22.9, 2.76, 3.12, 0.47, '↓ ENTRADA', { fondo: TEAL, tinta: 0xffffff });
  aviso('frente', 24.2, 26.3, 2.76, 3.12, 0.47, '↑ SALIDA', { fondo: TEAL, tinta: 0xffffff });
  // ticket machine and barriers
  caja(20.75, 21.2, 0, 1.45, 1.6, 2.1, 'metal', 0xb5482a);
  caja(21.2, 23.65, 1.08, 1.16, 1.75, 1.82, 'metal', 0xe4e4e0);
  caja(23.6, 23.95, 0, 1.25, 1.6, 2.0, 'metal', 0xb5482a);
  caja(23.95, 26.95, 1.02, 1.1, 1.75, 1.82, 'metal', 0xe4e4e0);
  pano('frente', 24.9, 25.6, 0.8, 1.06, 1.74, 'liso', 0xdcdcd8);

  // building name on the first spandrel
  aviso('frente', 21.6, 25.4, 4.02, 4.68, -0.03, 'ACOMEDICA  I', { fondo: BROWN, tinta: 0xf0eeea });
  aviso('frente', 23.3, 27.2, 3.45, 3.85, -0.03, 'AV.CLL.127 Nº 19A10/14/28', { fondo: BROWN, tinta: 0xf0eeea });

  // ---------- Sides and back ----------
  for (let i = 0; i < N; i++) {
    const y0 = W0 + i * P, y1 = y0 + WH;
    // left side: ribbon windows in three groups
    [[2.6, 11.2], [13.2, 21.8], [23.8, 32]].forEach((q, k) => {
      ventana('izq', q[0], q[1], y0, y1, X0, { vidrio: tones[(i * 3 + k * 2) % 8], marco: WHITE, nx: 6, ny: 4 });
      caja(X0 - 0.1, X0, y0 - 0.1, y0, q[0], q[1], 'metal', WHITE);
    });
    // right side: mostly blank wall, small service windows toward the rear
    [[17, 18.6], [25, 27.4]].forEach((q, k) => {
      ventana('der', q[0], q[1], y0 + 0.4, y1, X1, { vidrio: tones[(i + k * 3) % 8], marco: WHITE, nx: 2 });
    });
    // back
    [[1.4, 9.2], [10, 17.8], [18.6, 26.4]].forEach((q, k) => {
      ventana('fondo', q[0], q[1], y0, y1, ZB, { vidrio: tones[(i * 5 + k) % 8], marco: WHITE, nx: 5, ny: 3 });
    });
    // cladding joints at each floor
    pano('der', 1.3, ZB, y0 - 0.02, y0, X1 + 0.01, 'liso', JOINT);
    pano('der', 1.3, ZB, y1 - 0.02, y1, X1 + 0.01, 'liso', JOINT);
    pano('izq', 1.3, ZB, y0 - 0.9, y0 - 0.88, X0 - 0.01, 'liso', JOINT);
  }
  for (let j = 1; j < 12; j++) {
    const z = 1.3 + (ZB - 1.3) * j / 12;
    pano('der', z - 0.01, z + 0.01, S, TOP, X1 + 0.01, 'liso', JOINT);
  }
  // rear ground floor
  pano('fondo', 3, 5, 0, 2.4, ZB + 0.02, 'metal', 0x74797b);
  pano('fondo', 20.5, 24.5, 0, 2.7, ZB + 0.02, 'metal', 0x74797b);
  ventana('fondo', 7, 11, 1, 2.6, ZB, { vidrio: 0x59636a, marco: WHITE, nx: 3 });
  ventana('fondo', 13, 17, 1, 2.6, ZB, { vidrio: 0x59636a, marco: WHITE, nx: 3 });
}
