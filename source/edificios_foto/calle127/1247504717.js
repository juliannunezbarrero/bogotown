export const medidas = { ancho: 60, fondo: 47.7, alto: 19.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xd3cfc7, MURO2 = 0xc6c2ba, CUB = 0x8d8b86, REMATE = 0x77756f;
  const MARCO = 0x39434b, CLARO = 0x9db6ca, OSCURO = 0x34495a, NEGRO = 0x25313b;
  const HS = 3.3;    // underside of the upper floors
  const HR = 15.1;   // roof deck
  const HT = 15.8;   // top of parapet
  const ZB = 47;     // back wall
  const REC = 1.4;   // ground floor recess
  const G = 0.2;     // parapet thickness
  const pisos = [
    [5.35, 6.65, NEGRO, NEGRO],
    [9.5, 10.95, CLARO, OSCURO],
    [12.65, 13.95, CLARO, OSCURO]
  ];

  // Straight bay: upper volume, recessed ground floor, piers, glass bands and parapet
  function cuerpo(x0, x1, z, zPrev, tipo){
    caja(x0, x1, HS, HR, z, ZB, 'concreto', MURO);
    caja(x0, x1, 0, HS, z + REC, ZB, 'concreto', MURO2);
    cuad([x0, HS - 0.01, z], [x1, HS - 0.01, z], [x1, HS - 0.01, z + REC], [x0, HS - 0.01, z + REC], 'liso', MURO2);
    const w = x1 - x0;
    const pl = 0.75;
    caja(x0, x0 + pl, 0, HS, z, z + REC, 'concreto', MURO);
    caja(x1 - pl, x1, 0, HS, z, z + REC, 'concreto', MURO);
    techo(x0, x1, z, ZB, HR + 0.02, 'liso', CUB);

    // continuous glass bands that turn the corner
    const n = Math.max(3, Math.round(w / 1.45));
    for (const [y0, y1, cf, cl] of pisos) {
      ventana('frente', x0 + 0.06, x1 - 0.12, y0, y1, z, {vidrio: cf, marco: MARCO, nx: n, ny: 1, grosor: 0.05});
      if (zPrev !== null) {
        const d = zPrev - z;
        ventana('izq', z + 0.06, zPrev - 0.1, y0, y1, x0, {vidrio: cl, marco: MARCO, nx: Math.max(1, Math.round(d / 1.4)), ny: 1, grosor: 0.05});
      }
    }

    // ground floor
    const a = x0 + pl, b = x1 - pl, p = z + REC;
    if (tipo === 'entrada') {
      const m = (a + b) / 2;
      ventana('frente', a + 0.05, m - 1.35, 0.1, 3.0, p, {vidrio: NEGRO, marco: MARCO, nx: 1, ny: 2});
      ventana('frente', m + 1.35, b - 0.05, 0.1, 3.0, p, {vidrio: NEGRO, marco: MARCO, nx: 1, ny: 2});
      ventana('frente', m - 1.25, m + 1.25, 0.02, 2.35, p, {vidrio: 0x2c3a44, marco: 0x8b9095, nx: 2, ny: 1, saliente: 0.1});
      ventana('frente', m - 1.25, m + 1.25, 2.42, 3.0, p, {vidrio: NEGRO, marco: MARCO, nx: 2, ny: 1});
      caja(m - 0.09, m - 0.05, 0.9, 1.5, p - 0.14, p, 'metal', 0xc4c7c9);
      caja(m + 0.05, m + 0.09, 0.9, 1.5, p - 0.14, p, 'metal', 0xc4c7c9);
      caja(m - 1.9, m + 1.9, 3.05, 3.25, z - 0.7, z + REC, 'metal', 0x6b7074);
    } else if (tipo === 'doble') {
      const m = (a + b) / 2;
      ventana('frente', a + 0.15, m - 0.25, 0.45, 2.75, p, {vidrio: NEGRO, marco: MARCO, nx: 2, ny: 1});
      ventana('frente', m + 0.25, b - 0.15, 0.45, 2.75, p, {vidrio: NEGRO, marco: MARCO, nx: 2, ny: 1});
    } else {
      ventana('frente', a + 0.15, b - 0.15, 0.4, 2.8, p, {vidrio: NEGRO, marco: MARCO, nx: Math.max(2, Math.round((b - a) / 1.4)), ny: 1});
    }

    // parapet with thin dark flashing
    caja(x0, x1, HR, HT, z, z + G, 'concreto', MURO);
    caja(x0, x1, HT, HT + 0.06, z - 0.03, z + G + 0.03, 'metal', REMATE);
    if (zPrev !== null) {
      caja(x0, x0 + G, HR, HT, z + G, zPrev + G, 'concreto', MURO);
      caja(x0 - 0.03, x0 + G + 0.03, HT, HT + 0.06, z + G, zPrev + G, 'metal', REMATE);
    }
  }

  // Oblique bay: solid behind, slanted wall in front
  function oblicuo(x0, z0, x1, z1, n){
    caja(x0, x1, 0, HR, z0, ZB, 'concreto', MURO);
    techo(x0, x1, z0, ZB, HR + 0.02, 'liso', CUB);
    cuad([x0, 0, z0], [x1, 0, z1], [x1, HT, z1], [x0, HT, z0], 'concreto', MURO);
    cuad([x0, HR + 0.02, z0], [x1, HR + 0.02, z1], [x1, HR + 0.02, z0], [(x0 + x1) / 2, HR + 0.02, z0], 'liso', CUB);
    const dx = x1 - x0, dz = z1 - z0, L = Math.sqrt(dx * dx + dz * dz);
    const ux = dx / L, uz = dz / L, nx = uz, nz = -ux;
    const P = (s, y, o) => [x0 + ux * s + nx * o, y, z0 + uz * s + nz * o];
    const q = (s0, s1, y0, y1, o, mat, col) =>
      cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), mat, col);
    // parapet inner face and flashing
    q(0, L, HR, HT, -G, 'concreto', MURO2);
    cuad(P(0, HT + 0.03, 0.03), P(L, HT + 0.03, 0.03), P(L, HT + 0.03, -G), P(0, HT + 0.03, -G), 'metal', REMATE);
    q(0, L, HT - 0.05, HT + 0.03, 0.03, 'metal', REMATE);
    const banda = (s0, s1, y0, y1, k, col) => {
      q(s0, s1, y0, y1, 0.02, 'metal', MARCO);
      const w = (s1 - s0) / k;
      for (let i = 0; i < k; i++) {
        q(s0 + i * w + 0.04, s0 + (i + 1) * w - 0.04, y0 + 0.06, y1 - 0.06, 0.045, 'vidrio', col);
      }
    };
    for (const [y0, y1, , cl] of pisos) banda(0.12, L - 0.08, y0, y1, n, cl);
    banda(0.9, L - 0.9, 0.45, 2.75, Math.max(2, n - 2), NEGRO);
  }

  // Stepped facade, left (deep) to right (close to the street)
  cuerpo(0, 5, 38.5, null, 'doble');
  oblicuo(5, 38.5, 9, 32.1, 5);
  cuerpo(9, 16, 32.1, null, 'doble');
  oblicuo(16, 32.1, 20.1, 29.6, 3);
  cuerpo(20.1, 24.1, 25.85, 29.6, 'vitrina');
  cuerpo(24.1, 31, 21.85, 25.85, 'doble');
  cuerpo(31, 38, 17.95, 21.85, 'vitrina');
  cuerpo(38, 45, 14.0, 17.95, 'vitrina');
  cuerpo(45, 52, 12.7, 14.0, 'entrada');
  cuerpo(52, 60, 11.4, 12.7, 'vitrina');

  // Side and rear parapets
  caja(0, G, HR, HT, 38.7, ZB, 'concreto', MURO);
  caja(0, G + 0.03, HT, HT + 0.06, 38.7, ZB, 'metal', REMATE);
  caja(60 - G, 60, HR, HT, 11.6, ZB, 'concreto', MURO);
  caja(60 - G - 0.03, 60, HT, HT + 0.06, 11.6, ZB, 'metal', REMATE);
  caja(G, 60 - G, HR, HT, ZB - G, ZB, 'concreto', MURO);
  caja(G, 60 - G, HT, HT + 0.06, ZB - G - 0.03, ZB, 'metal', REMATE);

  // Left side: short wall with modest windows
  for (const [y0, y1, , cl] of pisos) {
    ventana('izq', 39.6, 45.8, y0, y1, 0, {vidrio: cl, marco: MARCO, nx: 4, ny: 1, grosor: 0.05, saliente: 0.03});
  }

  // Rear: horizontal bands in the same rhythm, plus service doors
  for (const [y0, y1, , cl] of pisos) {
    rejilla(0.8, 59.2, y0, y1, 8, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, ZB, {vidrio: cl, marco: MARCO, nx: 4, ny: 1, grosor: 0.05});
    }, {margenX: 0.5, margenY: 0});
  }
  for (let i = 0; i < 8; i++) {
    const a = 2.6 + i * 7.3;
    if (i === 2 || i === 5) {
      caja(a, a + 3, 0, 2.8, ZB, ZB + 0.05, 'metal', 0x70757a);
    } else {
      ventana('fondo', a, a + 3, 1.2, 2.6, ZB, {vidrio: NEGRO, marco: MARCO, nx: 2, ny: 1});
    }
  }

  // Set-back top storey on the left part
  const PZ = 36.6, PT = 18.7;
  caja(9.5, 23, HR, PT, PZ, 46, 'concreto', MURO);
  caja(2, 9.5, HR, PT - 0.5, 40.5, 46, 'concreto', MURO);
  techo(9.7, 22.8, PZ + 0.2, 45.8, PT + 0.08, 'liso', CUB);
  techo(2.2, 9.5, 40.7, 45.8, PT - 0.42, 'liso', CUB);
  caja(9.45, 23.05, PT, PT + 0.06, PZ - 0.05, 46.05, 'metal', REMATE);
  caja(1.95, 9.5, PT - 0.5, PT - 0.44, 40.45, 46.05, 'metal', REMATE);
  ventana('frente', 11.6, 13.0, 16.9, 17.8, PZ, {vidrio: OSCURO, marco: MARCO, nx: 2, ny: 1});
  // ventilation louvre
  pano('frente', 17.2, 19.0, 17.0, 17.8, PZ - 0.02, 'metal', 0x55585a);
  for (let i = 0; i < 5; i++) {
    caja(17.2, 19.0, 17.02 + i * 0.16, 17.09 + i * 0.16, PZ - 0.08, PZ, 'metal', 0xa9aaa8);
  }
  ventana('fondo', 11, 15, 16.6, 17.8, 46, {vidrio: OSCURO, marco: MARCO, nx: 3, ny: 1});
  ventana('izq', 42, 44.5, 16.6, 17.6, 2, {vidrio: OSCURO, marco: MARCO, nx: 2, ny: 1});

  // Low sloping roof beside the top storey
  caja(23, 29, HR, 16.3, 34, 44, 'concreto', MURO2);
  inclinado(23, 29, 16.3, 34, 17.7, 44, 'metal', 0xc9cbca);
  cuad([29, 16.3, 34], [29, 16.3, 44], [29, 17.7, 44], [29, 17, 39], 'liso', MURO2);
  pano('fondo', 23, 29, 16.3, 17.7, 44, 'liso', MURO2);

  // Stair and lift tower
  caja(31.5, 37.5, HR, 18.9, 23.5, 30, 'concreto', 0xdcd9d2);
  caja(31.45, 37.55, 18.9, 18.97, 23.45, 30.05, 'metal', REMATE);
  techo(31.7, 37.3, 23.7, 29.8, 19.0, 'liso', CUB);
  pano('frente', 34.6, 36.4, 17.2, 18.2, 23.48, 'metal', 0x8b8d8c);
  for (let i = 0; i < 5; i++) {
    caja(34.6, 36.4, 17.22 + i * 0.2, 17.31 + i * 0.2, 23.42, 23.5, 'metal', 0xb9bab7);
  }
  pano('izq', 25.2, 26.2, HR, 17.2, 31.48, 'metal', 0x767b7e);

  // Rooftop equipment
  for (let i = 0; i < 3; i++) {
    caja(43 + i * 4.2, 45.4 + i * 4.2, HR, 16.5, 32, 34.4, 'metal', 0xa8abab);
    caja(43.4 + i * 4.2, 45 + i * 4.2, 16.5, 16.65, 32.4, 34, 'metal', 0x5d6163);
  }

  // Antenna and floodlights on the parapet
  caja(44.0, 44.07, HR, 19.55, 14.3, 14.37, 'metal', 0x85888a);
  caja(43.75, 44.32, 19.0, 19.05, 14.31, 14.36, 'metal', 0x85888a);
  for (const [x, z] of [[33, 17.95], [43.2, 14.0], [50, 12.7], [56.5, 11.4]]) {
    caja(x, x + 0.08, HT, 16.15, z + 0.05, z + 0.13, 'metal', 0x4a4d4f);
    caja(x - 0.2, x + 0.28, 16.08, 16.32, z - 0.18, z + 0.13, 'metal', 0x4a4d4f);
  }
}
