export const medidas = { ancho: 27.6, fondo: 15.4, alto: 35.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa4603f, BR2 = 0xb06a46, RED = 0x7d2f30, RIB = 0x632325, FR = 0x3f352b;
  const STONE = 0xc9c0ac, DARK = 0x2b2826, ROOF = 0x3a3837;
  const G = [0x6f7c85, 0xb4b9b7, 0x58646e, 0xc6c8c3, 0x7d8990];
  const H = 32.6, N = 11, P = 2.6, YB = 2.7;
  const g = (j, k) => G[(j * 3 + k * 2 + ((j * k) % 3)) % 5];

  // ---------- Upper brick volumes ----------
  caja(0.6, 26.6, YB, H, 5.2, 14.85, 'ladrillo', BR);
  caja(1.25, 11.9, YB, H, 1.45, 5.3, 'ladrillo', BR);
  caja(11.8, 12.9, YB, H, 1.65, 5.3, 'ladrillo', BR);
  caja(12.8, 17.2, YB, H, 2.7, 5.3, 'ladrillo', BR);
  caja(17.1, 18.3, YB, H, 1.65, 5.3, 'ladrillo', BR);
  caja(18.2, 26.4, YB, H, 0.55, 5.3, 'ladrillo', BR);
  caja(26.3, 27.5, YB, H, 4.5, 11.4, 'ladrillo', BR);
  // projecting brick piers
  caja(3.1, 5.1, YB, H, 1.2, 1.6, 'ladrillo', BR2);
  caja(22.8, 24.7, YB, H, 0.3, 0.7, 'ladrillo', BR2);

  // central V-shaped ridge
  const rp = (t, s, o, y) => [15.05 + s * (0.9 * t + 0.8 * o), y, 1.5 + 1.2 * t - 0.6 * o];
  const ridge = (s, t0, t1, y0, y1, o, m, c) =>
    cuad(rp(t0, s, o, y0), rp(t1, s, o, y0), rp(t1, s, o, y1), rp(t0, s, o, y1), m, c);
  for (const s of [-1, 1]) ridge(s, 0, 1, YB, H, 0, 'ladrillo', BR);
  // toothed brick corners
  for (let y = 3.3; y < H - 0.3; y += 0.65) {
    const r = (y - 4.2) % P;
    if (y < 4.2 || r < 0.65 || r > 1.45) caja(14.98, 15.12, y, y + 0.28, 1.44, 1.62, 'ladrillo', 0x7e452e);
    pano('frente', 12.78, 12.9, y, y + 0.3, 1.63, 'ladrillo', 0x74402b);
    pano('frente', 17.1, 17.22, y, y + 0.3, 1.63, 'ladrillo', 0x74402b);
  }

  // ---------- Ground floor volumes ----------
  caja(1.45, 18.3, 0, YB, 1.75, 5.4, 'concreto', STONE);
  caja(18.2, 26.2, 0, YB, 0.85, 5.4, 'concreto', STONE);
  caja(0.8, 26.5, 0, YB, 5.3, 14.75, 'concreto', STONE);
  caja(26.2, 27.3, 0, YB, 4.7, 11.3, 'concreto', STONE);

  // red band above the shopfronts
  const y0b = YB - 0.02, y1b = 3.0;
  caja(1.2, 8.8, y0b, y1b, 1.4, 5.2, 'liso', RED);
  caja(3.05, 5.15, y0b, y1b, 1.15, 1.6, 'liso', RED);
  caja(21.6, 26.45, y0b, y1b, 0.5, 4.5, 'liso', RED);
  caja(22.75, 24.75, y0b, y1b, 0.25, 0.7, 'liso', RED);
  caja(0.55, 1.4, y0b, y1b, 5.15, 14.85, 'liso', RED);
  caja(26.3, 27.55, y0b, y1b, 4.45, 11.4, 'liso', RED);
  caja(11.9, 18.2, y0b, y1b, 1.45, 2.8, 'liso', RED);

  // ---------- Red metal bays ----------
  const bay = (x0, x1, z, zb, k) => {
    caja(x0, x1, YB, 32.0, z, zb + 0.2, 'metal', FR);
    const w = x1 - x0;
    for (let j = 0; j < N; j++) {
      const s = 4.2 + P * j, t = s + 1.4, b = j === 0 ? YB - 0.05 : s - 1.2;
      caja(x0 - 0.05, x1 + 0.05, b, s - 0.05, z - 0.07, zb + 0.1, 'liso', RED);
      for (let i = 1; i < 12; i++) {
        const x = x0 + w * i / 12;
        pano('frente', x - 0.012, x + 0.012, b, s - 0.05, z - 0.08, 'liso', RIB);
      }
      caja(x0 - 0.08, x1 + 0.08, s - 0.06, s, z - 0.11, zb + 0.1, 'metal', DARK);
      ventana('frente', x0, x1, s, t, z, { vidrio: g(j, k), marco: FR });
      for (const f of [0.16, 0.25, 0.75, 0.84]) {
        const x = x0 + w * f;
        pano('frente', x - 0.045, x + 0.045, s, t, z - 0.065, 'metal', FR);
      }
      pano('frente', x0 + w * 0.16, x0 + w * 0.25, t - 0.42, t - 0.36, z - 0.065, 'metal', FR);
      pano('frente', x0 + w * 0.75, x0 + w * 0.84, t - 0.42, t - 0.36, z - 0.065, 'metal', FR);
      pano('izq', z + 0.06, zb - 0.03, s + 0.07, t - 0.07, x0 - 0.02, 'vidrio', g(j, k));
      pano('der', z + 0.06, zb - 0.03, s + 0.07, t - 0.07, x1 + 0.02, 'vidrio', g(j, k));
    }
    caja(x0, x1, 31.65, H, z, zb + 0.2, 'ladrillo', BR);
  };
  bay(8.8, 11.9, 0.85, 1.45, 1);
  bay(18.2, 21.6, 0.05, 0.55, 2);

  // ---------- Windows, floor by floor ----------
  const bar = (x, s, t, p) => pano('frente', x - 0.04, x + 0.04, s, t, p - 0.07, 'metal', FR);
  for (let j = 0; j < N; j++) {
    const s = 4.2 + P * j, t = s + 1.4;
    const V = (c, a, b, y0, y1, p, k) => ventana(c, a, b, y0, y1, p, { vidrio: g(j, k), marco: FR });
    // left corner window wrapping the corner
    V('frente', 1.25, 3.05, s, t, 1.45, 0);
    bar(2.65, s, t, 1.45);
    V('izq', 1.45, 2.1, s, t, 1.25, 3);
    caja(1.17, 3.1, s - 0.07, s, 1.36, 2.15, 'metal', DARK);
    // small and wide windows on the left half
    V('frente', 5.2, 6.1, s + 0.72, t, 1.45, 2);
    V('frente', 6.3, 8.75, s, t, 1.45, 1);
    bar(8.15, s, t, 1.45);
    bar(8.4, s, t, 1.45);
    caja(6.25, 8.8, s - 0.07, s, 1.34, 1.5, 'metal', DARK);
    // central recess
    V('frente', 12.05, 12.75, s + 0.72, t - 0.05, 1.65, 4);
    V('frente', 12.98, 14.1, s + 0.05, t - 0.05, 2.7, 2);
    bar(13.54, s + 0.05, t - 0.05, 2.7);
    V('frente', 16.0, 17.02, s + 0.05, t - 0.05, 2.7, 4);
    bar(16.51, s + 0.05, t - 0.05, 2.7);
    V('frente', 17.3, 17.98, s + 0.72, t - 0.05, 1.65, 2);
    for (const q of [-1, 1]) {
      ridge(q, 0, 0.8, s + 0.68, t - 0.02, 0.03, 'metal', FR);
      ridge(q, 0.05, 0.74, s + 0.76, t - 0.1, 0.05, 'vidrio', g(j, q + 2));
    }
    pano('frente', 11.95, 12.9, t + 0.3, t + 0.33, 1.64, 'liso', 0x55352a);
    pano('frente', 17.1, 18.15, t + 0.3, t + 0.33, 1.64, 'liso', 0x55352a);
    pano('frente', 16.4, 16.6, t + 0.5, t + 0.7, 2.68, 'metal', 0x6a625a);
    // right half
    V('frente', 21.75, 22.72, s + 0.72, t, 0.55, 2);
    V('frente', 24.75, 26.4, s, t, 0.55, 3);
    bar(25.08, s, t, 0.55);
    pano('frente', 24.75, 25.08, t - 0.45, t - 0.39, 0.48, 'metal', FR);
    V('der', 0.55, 1.2, s, t, 26.4, 3);
    caja(24.7, 26.48, s - 0.07, s, 0.46, 1.25, 'metal', DARK);
    // left side
    V('frente', 0.6, 1.2, s, t, 5.2, 2);
    V('izq', 5.2, 6.4, s, t, 0.6, 1);
    caja(0.52, 1.24, s - 0.07, s, 5.11, 6.45, 'metal', DARK);
    V('izq', 8.6, 10.0, s, t, 0.6, 3);
    V('izq', 12.0, 13.4, s, t, 0.6, 0);
    // right side
    V('frente', 26.5, 27.5, s, t, 4.5, 1);
    V('der', 4.5, 5.6, s, t, 27.5, 4);
    caja(26.42, 27.57, s - 0.07, s, 4.41, 5.65, 'metal', DARK);
    V('der', 8.0, 9.4, s, t, 27.5, 3);
    // back
    V('fondo', 2.5, 5.0, s, t, 14.85, 0);
    V('fondo', 9.0, 11.5, s, t, 14.85, 1);
    V('fondo', 15.7, 18.2, s, t, 14.85, 3);
    V('fondo', 22.2, 24.7, s, t, 14.85, 2);
  }

  // downpipes
  caja(1.13, 1.27, YB, H, 4.6, 4.74, 'metal', 0x70452f);
  caja(18.04, 18.16, YB, H, 1.53, 1.67, 'metal', DARK);
  caja(11.94, 12.04, YB, H, 1.54, 1.67, 'metal', DARK);

  // ---------- Ground floor: shopfronts ----------
  const zl = 1.75, zr = 0.85;
  const sign = (a, b, y0, y1, z, text, fondo, tinta) => {
    caja(a - 0.06, b + 0.06, y0 - 0.06, y1 + 0.06, z - 0.06, z + 0.05, 'metal', FR);
    aviso('frente', a, b, y0, y1, z - 0.075, text, { fondo, tinta });
  };
  const art = (a, b, y0, y1, z, c) => pano('frente', a, b, y0, y1, z - 0.09, 'liso', c);

  // dental clinic
  caja(1.55, 3.95, 0.56, 2.6, zl - 0.06, zl + 0.05, 'metal', FR);
  pano('frente', 1.62, 3.88, 0.62, 2.54, zl - 0.07, 'liso', 0xd3d7d8);
  aviso('frente', 1.7, 2.95, 2.0, 2.45, zl - 0.085, '324 4963044', { fondo: 0xd3d7d8, tinta: 0x26313a });
  aviso('frente', 1.7, 2.95, 1.7, 1.95, zl - 0.085, 'odontología Pernett Hernández', { fondo: 0xd3d7d8, tinta: 0x3b5b86 });
  aviso('frente', 1.7, 3.3, 0.7, 0.9, zl - 0.085, 'www.odontologiapernetthernandez.net', { fondo: 0xd3d7d8, tinta: 0x44505a });
  art(3.5, 3.88, 0.62, 2.54, zl, 0xa9c79a);
  cuad([2.95, 1.35, 1.65], [3.35, 1.05, 1.65], [3.85, 1.35, 1.65], [3.4, 1.62, 1.65], 'liso', 0x53636b);
  cuad([2.95, 1.45, 1.65], [3.4, 1.68, 1.65], [3.85, 1.5, 1.65], [3.55, 2.05, 1.65], 'liso', 0x3f4d55);
  sign(4.02, 4.18, 2.2, 2.5, zl, '★', 0x1d1b19, 0xc9a24a);
  sign(4.3, 6.05, 0.75, 2.55, zl, 'PERNETT HERNÁNDEZ', 0xc5ced3, 0x4a5259);
  caja(6.2, 7.5, 0, 2.62, zl - 0.06, zl + 0.05, 'metal', FR);
  pano('frente', 6.28, 7.2, 0.25, 2.54, zl - 0.07, 'liso', 0xaebfca);
  aviso('frente', 6.33, 7.15, 1.85, 2.45, zl - 0.085, 'PERNETT HERNÁNDEZ', { fondo: 0xaebfca, tinta: 0x3c4c5a });
  art(6.33, 7.15, 1.2, 1.65, zl, 0x5e9cc0);
  art(6.33, 7.15, 0.3, 1.0, zl, 0xd9a3a0);
  // pet shop
  sign(8.1, 9.35, 0.7, 2.55, zl, '', 0x82c3cf, 0x222222);
  aviso('frente', 8.2, 9.25, 2.1, 2.5, zl - 0.09, 'PetCastle', { fondo: 0xe6ecea, tinta: 0x26282c });
  art(8.35, 9.1, 1.15, 1.95, zl, 0xc9a583);
  caja(9.45, 10.85, 0, 2.62, zl - 0.06, zl + 0.05, 'metal', DARK);
  art(9.5, 9.8, 0.5, 2.5, zl, 0xd9b23a);
  ventana('frente', 9.9, 10.78, 0.08, 2.1, zl - 0.06, { vidrio: 0x39444a, marco: FR, nx: 2 });
  aviso('frente', 9.95, 10.7, 2.15, 2.52, zl - 0.09, 'PetCastle', { fondo: 0x2a2420, tinta: 0xe0b44a });
  sign(11.2, 12.5, 0.35, 2.55, zl, '', 0x7fc0cd, 0x222222);
  aviso('frente', 11.2, 12.5, 2.0, 2.55, zl - 0.09, 'PetCastle', { fondo: 0xe6ecea, tinta: 0x26282c });
  art(11.5, 12.2, 0.75, 1.75, zl, 0x8f5a38);
  sign(12.75, 14.1, 0.65, 2.5, zl, '', 0xe0b02f, 0x222222);
  art(12.9, 13.85, 1.35, 2.3, zl, 0xe3e0d4);
  art(13.15, 13.6, 0.85, 1.9, zl, 0x5b4a43);

  // residential entrance gate
  pano('frente', 14.6, 18.0, 0, 2.6, zl - 0.02, 'liso', 0x1c1815);
  const GATE = 0x6b5638;
  for (let i = 0; i <= 24; i++) {
    const x = 14.63 + i * 3.34 / 24;
    pano('frente', x - 0.022, x + 0.022, 0, 2.6, zl - 0.06, 'metal', GATE);
  }
  for (const y of [0.05, 0.6, 1.15, 1.7, 2.25, 2.55])
    pano('frente', 14.6, 18.0, y, y + 0.05, zl - 0.065, 'metal', GATE);
  for (const x of [14.6, 15.65, 16.7, 17.92])
    caja(x, x + 0.09, 0, 2.62, zl - 0.09, zl + 0.02, 'metal', GATE);

  // dark grilled ledges over the entrances
  for (const [a, b] of [[12.0, 14.7], [15.4, 18.1]]) {
    caja(a, b, 2.72, 3.25, 0.95, 2.75, 'metal', 0x37312c);
    for (let i = 0; i < 14; i++) {
      const x = a + 0.1 + i * (b - a - 0.2) / 13;
      pano('frente', x - 0.03, x + 0.03, 2.8, 3.18, 0.94, 'metal', 0x5a5048);
    }
  }

  // Asociacion Creemos en Ti
  const aso = (a, b, a2) => {
    sign(a, b, 0.65, 2.58, zr, '', 0xe9edf0, 0x1f3f7a);
    aviso('frente', a2, b - 0.06, 1.9, 2.5, zr - 0.09, 'Asociación Creemos en Ti', { fondo: 0xe9edf0, tinta: 0x26304a });
    aviso('frente', a2, b - 0.06, 1.66, 1.86, zr - 0.09, 'Atención Psicológica Especializada', { fondo: 0xe9edf0, tinta: 0x4a80b8 });
    aviso('frente', a, b, 0.86, 1.02, zr - 0.09, 'www.asociacioncreemosenti.gov.co', { fondo: 0x2b62ad, tinta: 0xffffff });
    aviso('frente', a, b, 0.66, 0.84, zr - 0.09, 'LÍNEAS DE ATENCIÓN 601 244 6502', { fondo: 0xe9edf0, tinta: 0x333a48 });
  };
  aso(18.65, 21.7, 19.65);
  art(18.8, 19.55, 1.4, 2.45, zr, 0x2f69b5);
  art(18.92, 19.15, 1.55, 2.0, zr - 0.01, 0xe2b13b);
  art(19.22, 19.42, 1.55, 1.95, zr - 0.01, 0xc9473f);
  ventana('frente', 21.85, 23.0, 0.05, 2.58, zr, { vidrio: 0x7f8d8c, marco: 0xa9aaa6, ny: 3 });
  aso(23.35, 26.05, 24.0);
  art(23.4, 23.95, 2.2, 2.55, zr, 0x2f6b3c);
  art(23.45, 23.9, 1.3, 2.05, zr, 0x2f69b5);

  // for-sale poster on the first apartment of the right bay
  aviso('frente', 19.35, 20.45, 4.42, 5.3, -0.03, 'VENDO APARTAMENTO 310 249 7742', { fondo: 0xf0efea, tinta: 0xb03030 });

  // side and rear ground floor
  ventana('izq', 2.7, 5.1, 0.6, 2.55, 1.45, { vidrio: 0x9aa7ab, marco: FR, nx: 3 });
  ventana('izq', 5.6, 7.6, 0.5, 2.55, 0.8, { vidrio: 0x87959b, marco: FR, nx: 2 });
  ventana('izq', 7.8, 8.8, 0.05, 2.55, 0.8, { vidrio: 0x4b565b, marco: FR });
  ventana('izq', 9.0, 11.6, 0.5, 2.55, 0.8, { vidrio: 0x9aa7ab, marco: FR, nx: 3 });
  ventana('frente', 26.45, 27.2, 0.3, 2.5, 4.7, { vidrio: 0x3c474c, marco: FR });
  ventana('der', 5.2, 9.8, 0.5, 2.5, 27.3, { vidrio: 0x4b565b, marco: FR, nx: 4 });
  pano('fondo', 11.5, 15.5, 0, 2.4, 14.77, 'metal', 0x5b5248);
  ventana('fondo', 4.0, 6.0, 1.2, 2.3, 14.75, { vidrio: 0x6f7c85, marco: FR });
  ventana('fondo', 20.5, 22.5, 1.2, 2.3, 14.75, { vidrio: 0x6f7c85, marco: FR });

  // ---------- Roof: dark stepped eaves and machine rooms ----------
  const E = H + 0.28;
  caja(0.48, 26.7, H, E, 5.0, 14.98, 'metal', ROOF);
  caja(1.1, 12.0, H, E, 1.25, 5.1, 'metal', ROOF);
  caja(11.9, 18.2, H, E, 1.4, 5.1, 'metal', ROOF);
  caja(18.1, 26.5, H, E, 0.35, 5.1, 'metal', ROOF);
  caja(26.4, 27.58, H, E, 4.4, 11.45, 'metal', ROOF);
  // raised eaves over bays and piers
  caja(2.95, 5.25, H, E + 0.22, 1.0, 5.0, 'metal', ROOF);
  caja(8.65, 12.05, H, E + 0.22, 0.7, 5.0, 'metal', ROOF);
  caja(18.05, 24.85, H, E + 0.22, 0.02, 5.0, 'metal', ROOF);
  techo(1.0, 26.3, 5.5, 14.5, E + 0.02, 'concreto', 0x77736c);
  // stair and lift core, water tank room
  caja(11.6, 18.4, E, 35.1, 6.6, 11.6, 'ladrillo', BR);
  caja(11.45, 18.55, 35.1, 35.4, 6.45, 11.75, 'metal', ROOF);
  ventana('frente', 13.0, 14.4, 33.7, 34.6, 6.6, { vidrio: 0x6f7c85, marco: FR });
  ventana('frente', 15.7, 17.1, 33.7, 34.6, 6.6, { vidrio: 0x6f7c85, marco: FR });
  pano('fondo', 14.4, 15.4, E + 0.02, 34.8, 11.62, 'metal', 0x5b5248);
}
