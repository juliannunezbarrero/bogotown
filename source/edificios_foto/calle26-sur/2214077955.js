export const medidas = { ancho: 36.2, fondo: 54.4, alto: 43.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIER = 0x737f80, PIERJ = 0x596466, GLASS = 0x465158, SPAN = 0x66727a, LINE = 0xbcc3c3;
  const RED = 0xcb362f, REDJ = 0xa62a26, DARK = 0x34393b, BAND = 0xb4b8b7, COL = 0xb9b3a8;
  const SIDE = 0x92a1a8, SLAT = 0x5e5650, MULL = 0x7f8b8e;
  const F0 = 8.2, H = 3.6, N = 8, TOP = 37, SL = 40.5, ROOF = 41;

  // ---------- main volumes ----------
  caja(0.8, 35.7, 6.7, TOP, 0.8, 54.1, 'liso', 0x59646a);
  caja(7, 35.5, 0, 6.7, 1.2, 54.1, 'liso', 0x4d5557);
  caja(1.2, 7, 0, 6.7, 34, 54.1, 'liso', 0x4d5557);
  caja(0.8, 20.3, 5.6, 6.7, 0.8, 34, 'liso', 0x55595a);
  // top level: set back behind the front terrace, with a long slot on the left
  caja(3.3, 35.7, TOP, SL, 9, 54.1, 'liso', DARK);
  caja(0.8, 3.3, TOP, SL, 9, 14.5, 'liso', PIER);
  caja(0.8, 3.3, TOP, SL, 47, 54.1, 'liso', PIER);
  caja(0.5, 3.3, 39.5, SL, 14.5, 47, 'liso', PIER);
  caja(0.8, 1.5, TOP, SL, 0.8, 9, 'liso', PIER);
  caja(35, 35.7, TOP, SL, 0.8, 9, 'liso', PIER);
  // terrace back wall glazing
  ventana('frente', 3.6, 34.7, 37.2, 40, 9, {vidrio: 0x2f383c, marco: 0x4b5557, nx: 12});

  // ---------- roof slab with the oval opening ----------
  caja(0.5, 36, SL, ROOF, 9, 54.1, 'liso', 0x50585a);
  techo(0.9, 35.6, 9.3, 53.7, ROOF + 0.02, 'concreto', 0x8b8f8d);
  caja(0.5, 5, SL, ROOF, 0, 9, 'liso', DARK);
  caja(12, 36, SL, ROOF, 0, 9, 'liso', DARK);
  caja(5, 12, SL, ROOF, 0, 1, 'liso', DARK);
  caja(5, 12, SL, ROOF, 7.4, 9, 'liso', DARK);
  const cx = 8.5, cz = 4.2, seg = 32;
  const ringPt = (k) => {
    const a = k * Math.PI * 2 / seg, c = Math.cos(a), s = Math.sin(a);
    const m = Math.max(Math.abs(c), Math.abs(s));
    return [cx + 3 * c, cz + 2.4 * s, cx + 3.5 * c / m, cz + 3.2 * s / m];
  };
  for (let k = 0; k < seg; k++) {
    const p = ringPt(k), q = ringPt(k + 1);
    cuad([p[0], SL, p[1]], [q[0], SL, q[1]], [q[2], SL, q[3]], [p[2], SL, p[3]], 'liso', DARK);
    cuad([p[0], ROOF, p[1]], [q[0], ROOF, q[1]], [q[2], ROOF, q[3]], [p[2], ROOF, p[3]], 'liso', 0x50585a);
    cuad([p[0], SL, p[1]], [q[0], SL, q[1]], [q[0], ROOF, q[1]], [p[0], ROOF, p[1]], 'liso', 0xe2e5e3);
  }
  caja(0.5, 36, 40.4, ROOF, -0.1, 0.05, 'metal', 0x95a69e);
  for (let i = 1; i < 18; i++) caja(0.5 + i * 1.97, 0.56 + i * 1.97, 40.4, ROOF, -0.14, -0.1, 'metal', 0x74847d);

  // ---------- corner piers ----------
  caja(0.5, 1.6, 5.6, SL, 0, 0.9, 'liso', PIER);
  caja(35, 36, 8, SL, 0, 1.1, 'liso', PIER);
  caja(0.5, 0.85, 8, SL, 0.9, 6, 'liso', PIER);
  caja(0.5, 0.85, 6.7, SL, 52, 54.1, 'liso', PIER);
  caja(35.65, 36, 8, SL, 52.6, 54.1, 'liso', PIER);
  for (let y = 13.6; y < 40; y += 1.8) {
    pano('izq', 0, 6, y, y + 0.05, 0.485, 'liso', PIERJ);
    pano('frente', 0.5, 1.6, y, y + 0.05, -0.015, 'liso', PIERJ);
    pano('frente', 35, 36, y, y + 0.05, -0.015, 'liso', PIERJ);
    pano('der', 0, 1.1, y, y + 0.05, 36.015, 'liso', PIERJ);
  }
  for (let z = 1.5; z < 6; z += 1.5) pano('izq', z, z + 0.04, 11.9, SL, 0.485, 'liso', PIERJ);

  // ---------- main facade: 8 storeys of ribbon glazing ----------
  for (let i = 0; i < N; i++) {
    const y = F0 + i * H, a = i === 0 ? 20.3 : 1.6, b = 35;
    ventana('frente', a, b, y + 0.1, y + 1.75, 0.8, {vidrio: GLASS, marco: 0x7b8688, nx: i === 0 ? 6 : 14, grosor: 0.06});
    pano('frente', a, b, y + 1.75, y + H, 0.77, 'vidrio', SPAN);
    caja(a, b, y - 0.03, y + 0.09, 0.62, 0.8, 'metal', LINE);
    caja(a, b, y + 1.8, y + 1.88, 0.66, 0.8, 'metal', LINE);
    caja(a, b, y + 2.75, y + 2.81, 0.68, 0.8, 'metal', 0x9aa4a6);
  }
  for (let i = 1; i < 14; i++) {
    const x = 1.6 + i * 33.4 / 14;
    caja(x - 0.025, x + 0.025, x > 20.3 ? F0 : 11.8, TOP, 0.7, 0.8, 'metal', 0x737e81);
  }
  // a lighter blind seen on the top floor
  pano('frente', 16.1, 18.1, 34.2, 35, 0.75, 'liso', 0x8d9c99);
  baranda('frente', 1.6, 35, TOP, 0.9, {alto: 1.05, color: 0x9aa5a6, vidrio: 0x5d696d});

  // ---------- pale band over the ground floor ----------
  caja(20.3, 36, 6.7, 8.1, 0, 0.85, 'liso', BAND);
  caja(35.4, 36, 6.7, 8.1, 0.85, 54.1, 'liso', BAND);
  for (let x = 22.5; x < 36; x += 2.25) pano('frente', x, x + 0.04, 6.7, 8.1, -0.015, 'liso', 0x8f9493);
  caja(0.5, 0.85, 6.7, 8.1, 34, 52, 'liso', 0x7f8685);

  // ---------- red volume wrapping the left corner ----------
  caja(0.1, 20.3, 5.6, 11.9, -0.6, 0.85, 'liso', RED);
  caja(0.1, 1, 5.6, 11.9, 0.85, 34, 'liso', RED);
  for (let k = 1; k < 5; k++) {
    const y = 5.6 + k * 1.26;
    pano('frente', 0.1, 20.3, y, y + 0.035, -0.615, 'liso', REDJ);
    pano('izq', -0.6, 34, y, y + 0.035, 0.085, 'liso', REDJ);
  }
  for (let x = 2.1; x < 20; x += 2.02) pano('frente', x, x + 0.035, 5.6, 11.9, -0.615, 'liso', REDJ);
  for (let z = 1.5; z < 34; z += 2.03) pano('izq', z, z + 0.035, 5.6, 11.9, 0.085, 'liso', REDJ);
  ventana('izq', 12, 30, 8.95, 9.95, 0.1, {vidrio: 0x3a4549, marco: 0x6d5553, nx: 10, saliente: 0.05});
  aviso('frente', 9.2, 16.6, 7.4, 9.7, -0.64, 'avianca', {fondo: RED, tinta: 0xffffff});
  // bird logo beside the lettering
  cuad([16.9, 10.1, -0.65], [17.5, 9.6, -0.65], [18.7, 8.1, -0.65], [17.7, 8.2, -0.65], 'liso', 0xffffff);
  cuad([16.9, 8.05, -0.65], [18.5, 8.15, -0.65], [19.5, 7.3, -0.65], [18.2, 7.6, -0.65], 'liso', 0xffffff);
  // bird logo high on the left side
  cuad([0.46, 39.9, 4.1], [0.46, 39.2, 3.6], [0.46, 37.5, 2.3], [0.46, 37.6, 3.4], 'metal', 0xc3cccd);
  cuad([0.46, 37.4, 4.1], [0.46, 37.5, 2.5], [0.46, 36.6, 1.5], [0.46, 36.9, 2.8], 'metal', 0xc3cccd);

  // ---------- left side curtain wall ----------
  pano('izq', 6, 34, 11.9, TOP, 0.76, 'vidrio', SIDE);
  pano('izq', 34, 52, 8.1, TOP, 0.76, 'vidrio', SIDE);
  pano('izq', 6, 14.5, TOP, SL, 0.76, 'vidrio', SIDE);
  pano('izq', 47, 52, TOP, SL, 0.76, 'vidrio', SIDE);
  caja(0.62, 0.8, 11.9, 37, 6, 6.7, 'liso', 0x4b3b34);
  for (let k = 0; k < 27; k++) {
    const y = 8.3 + k * 1.2;
    if (y < 11.9) caja(0.5, 0.8, y, y + 0.14, 34, 52, 'metal', SLAT);
    else if (y < 37) caja(0.5, 0.8, y, y + 0.14, 6.7, 52, 'metal', SLAT);
    else {
      caja(0.5, 0.8, y, y + 0.14, 6.7, 14.5, 'metal', SLAT);
      caja(0.5, 0.8, y, y + 0.14, 47, 52, 'metal', SLAT);
    }
  }
  for (let k = 1; k < 30; k++) {
    const z = 6.7 + k * 1.51;
    const top = (z < 14.5 || z > 47) ? SL : TOP;
    caja(0.64, 0.8, z > 34 ? 8.1 : 11.9, top, z - 0.03, z + 0.03, 'metal', MULL);
  }
  caja(0.5, 0.85, 36.85, 37.1, 14.5, 47, 'metal', PIER);

  // ---------- right side ----------
  pano('der', 1.1, 52.6, 8.1, SL, 35.74, 'vidrio', SIDE);
  for (let k = 0; k < 27; k++) {
    const y = 8.3 + k * 1.2;
    caja(35.7, 36, y, y + 0.14, 13, 52.6, 'metal', 0x858f91);
  }
  for (let i = 0; i <= N; i++) {
    const y = F0 + i * H;
    caja(35.7, 35.88, y, y + 0.12, 1.1, 13, 'metal', LINE);
    if (i < N) caja(35.7, 35.84, y + 1.8, y + 1.88, 1.1, 13, 'metal', 0x9aa4a6);
  }
  for (let k = 0; k < 9; k++) {
    const z = 1.9 + k * 1.35;
    caja(35.7, 35.98, 8.1, SL, z, z + 0.14, 'metal', k % 2 ? 0x9b6a4b : MULL);
  }
  for (let k = 1; k < 20; k++) {
    const z = 13 + k * 1.98;
    caja(35.7, 35.86, 8.1, SL, z - 0.03, z + 0.03, 'metal', MULL);
  }

  // ---------- back ----------
  for (let i = 0; i < N; i++) {
    const y = F0 + i * H;
    ventana('fondo', 1.6, 35, y + 0.1, y + 1.75, 54.1, {vidrio: GLASS, marco: 0x7b8688, nx: 10});
    pano('fondo', 1.6, 35, y + 1.8, y + H, 54.13, 'vidrio', SPAN);
    caja(1.6, 35, y - 0.03, y + 0.08, 54.1, 54.22, 'metal', LINE);
  }
  for (let k = 0; k < 5; k++) {
    const x = 3 + k * 6.4;
    ventana('fondo', x, x + 4.6, k === 2 ? 0.05 : 1, 4.4, 54.1, {vidrio: 0x39444a, marco: 0x788284, nx: 3, ny: 2});
  }

  // ---------- ground floor: front ----------
  for (let k = 0; k < 6; k++) {
    const a = 7.1 + k * 4.72, b = a + 4.62;
    ventana('frente', a, b, 0.3, k < 3 ? 5.5 : 6.6, 1.2, {vidrio: k % 2 ? 0x46545a : 0x3c494f, marco: 0x8b9697, nx: 3, ny: 3});
    caja(a - 0.1, a + 0.06, 0, k < 3 ? 5.6 : 6.7, 1, 1.2, 'metal', 0x747f81);
  }
  caja(7, 35.5, 0, 0.3, 1.02, 1.2, 'concreto', 0x7c7f7d);
  // entrance doors
  ventana('frente', 16.8, 19.6, 0.05, 2.7, 1.04, {vidrio: 0x2d373b, marco: 0xa5afb0, nx: 2});
  // frosted panels in the shopfront
  pano('frente', 8.7, 11.4, 0.5, 2.1, 1.12, 'liso', 0x8d999b);
  pano('frente', 23, 25.5, 0.6, 2.8, 1.12, 'liso', 0x7f8e91);

  // ---------- ground floor: left arcade ----------
  for (let k = 0; k < 7; k++) {
    const z = 0.9 + k * 5.2;
    caja(1, k === 0 ? 4.4 : 3.2, 0, 5.6, z, z + 1.6, 'concreto', COL);
  }
  for (let k = 0; k < 6; k++) {
    const z = 1.6 + k * 5.4;
    if (k === 1) {
      caja(6.7, 7, 0, 5.6, z, z + 5.1, 'liso', 0xa3231f);
    } else {
      ventana('izq', z, z + 5.1, 0.2, 5.4, 7, {vidrio: 0x344046, marco: 0x727d7f, nx: 3, ny: 2});
    }
  }
  // rear part of the left side: shopfront with a small red canopy
  for (let k = 0; k < 4; k++) {
    const z = 34.4 + k * 4.9;
    ventana('izq', z, z + 4.6, 0.3, 6.3, 1.2, {vidrio: 0x3b474c, marco: 0x7f8a8c, nx: 3, ny: 3});
  }
  caja(0.3, 1.2, 4.3, 4.8, 35, 43, 'liso', RED);

  // ---------- ground floor: right side ----------
  for (let k = 0; k < 10; k++) {
    const z = 1.4 + k * 5.25;
    ventana('der', z, z + 5.1, 0.25, 6.6, 35.5, {vidrio: k % 3 === 1 ? 0x4d5c61 : 0x3f4c52, marco: 0x8b9697, nx: 3, ny: 3});
  }
  caja(35.5, 36, 3, 3.25, 17.2, 22.2, 'metal', 0x9da5a5);

  // ---------- rooftop equipment ----------
  caja(13, 25, ROOF, 42.7, 28, 40, 'liso', 0x7b8280);
  for (let k = 0; k < 3; k++) caja(14 + k * 3.6, 16.4 + k * 3.6, 42.7, 43.2, 31, 35, 'metal', 0x989f9e);
  for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) {
    caja(3 + a, 3.07 + a, ROOF, 43.6, 14 + b, 14.07 + b, 'metal', 0x8c9293);
  }
  for (let k = 0; k < 3; k++) {
    const y = 41.8 + k * 0.8;
    for (let a = 0; a < 2; a++) {
      caja(3, 4.07, y, y + 0.06, 14 + a, 14.07 + a, 'metal', 0x8c9293);
      caja(3 + a, 3.07 + a, y, y + 0.06, 14, 15.07, 'metal', 0x8c9293);
    }
  }
}
