export const medidas = { ancho: 28.3, fondo: 48.9, alto: 9.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9eaea, BLANCO2 = 0xdcdfe0, MURO = 0x9b948a, PILAR = 0xaaa49a;
  const TEJA = 0x86b9c4, TEJA2 = 0x78abb7, AGUA = 0x5fa3a6, OSCURO = 0x27302f;
  const VID = 0x33413f, CUB = 0x8d8f8c;
  const HP = 8.9;

  // ---------- rear sheds, lower than the white parapet screens ----------
  // right module
  caja(19.1, 28.12, 0, 6.9, 7.5, 35.7, 'concreto', MURO);
  // middle module
  caja(10.6, 19.1, 0, 6.9, 13.8, 42.1, 'concreto', MURO);
  // left module, with its oblique party wall
  caja(6.85, 10.6, 0, 6.9, 20.1, 48.5, 'concreto', MURO);
  caja(2.1, 6.85, 0, 6.9, 20.1, 28.1, 'concreto', MURO);
  cuad([2.1, 0, 28.1], [6.85, 0, 48.5], [6.85, 6.9, 48.5], [2.1, 6.9, 28.1], 'concreto', MURO);
  cuad([2.1, 6.9, 28.1], [6.85, 6.9, 28.1], [6.85, 6.9, 38], [6.85, 6.9, 48.5], 'metal', CUB);

  // low pitched roofs hidden behind the parapets
  const dosAguas = (x0, x1, z0, z1) => {
    const m = (x0 + x1) / 2, e = 6.9, r = 7.8;
    cuad([x0, e, z0], [x0, e, z1], [m, r, z1], [m, r, z0], 'metal', CUB);
    cuad([x1, e, z0], [x1, e, z1], [m, r, z1], [m, r, z0], 'metal', CUB);
    cuad([x0, e, z1], [m, e, z1], [x1, e, z1], [m, r, z1], 'concreto', MURO);
  };
  dosAguas(19.1, 28.12, 7.6, 35.7);
  dosAguas(10.6, 19.1, 13.9, 42.1);
  dosAguas(6.85, 10.6, 20.2, 48.5);

  // exposed right side: structural piers and eave beam
  for (let i = 0; i < 6; i++) {
    const z = 11.5 + i * 4.75;
    caja(28.1, 28.28, 0, 6.7, z, z + 0.4, 'concreto', PILAR);
  }
  caja(28.1, 28.28, 6.65, 6.95, 7.7, 35.7, 'concreto', 0x6f6a64);

  // back: service doors and high windows
  const trasera = (x0, x1, z) => {
    const w = (x1 - x0) / 3;
    for (let i = 0; i < 3; i++) {
      const a = x0 + i * w;
      if (i === 1) pano('fondo', a + 0.3, a + w - 0.3, 0, 2.6, z + 0.03, 'metal', 0x6c7475);
      ventana('fondo', a + 0.3, a + w - 0.3, 4.6, 5.6, z, { vidrio: VID, marco: 0xc8cbca, nx: 2 });
    }
  };
  trasera(19.8, 28, 35.7);
  trasera(11.4, 19, 42.1);
  trasera(7, 10.5, 48.5);

  // ---------- tower with gable, medallion, OUTLET banner and door ----------
  const torre = (x, zf, zw, fondo, tinta) => {
    const w = 2.3, x1 = x + w, m = x + w / 2, e = 9.0, r = 9.62;
    caja(x, x1, 0, e, zf, zw + 0.9, 'liso', BLANCO);
    cuad([x, e, zf], [m, e, zf], [x1, e, zf], [m, r, zf], 'liso', BLANCO);
    cuad([x, e, zw + 0.9], [m, e, zw + 0.9], [x1, e, zw + 0.9], [m, r, zw + 0.9], 'liso', BLANCO);
    // roof slopes and raking trim
    const f = zf - 0.12, b = zw + 0.95;
    for (const s of [-1, 1]) {
      const xe = m + s * (w / 2 + 0.08);
      cuad([xe, e, f], [xe, e, b], [m, r + 0.06, b], [m, r + 0.06, f], 'liso', BLANCO2);
      cuad([xe, e - 0.16, f], [xe, e, f], [m, r + 0.06, f], [m, r - 0.1, f], 'liso', 0xf4f5f5);
      cuad([xe, e - 0.16, f], [xe, e - 0.16, zf + 0.02], [m, r - 0.1, zf + 0.02], [m, r - 0.1, f], 'liso', 0xb9bebf);
    }
    // side mouldings framing the banner
    caja(x, x + 0.2, 0, 8.85, zf - 0.1, zf, 'liso', BLANCO);
    caja(x1 - 0.2, x1, 0, 8.85, zf - 0.1, zf, 'liso', BLANCO);
    // octagonal medallion
    const cy = 8.48, R = 0.31, k = 0.13, zm = zf - 0.03;
    cuad([m - k, cy + R, zm], [m + k, cy + R, zm], [m + R, cy + k, zm], [m - R, cy + k, zm], 'liso', OSCURO);
    cuad([m - R, cy + k, zm], [m + R, cy + k, zm], [m + R, cy - k, zm], [m - R, cy - k, zm], 'liso', OSCURO);
    cuad([m - R, cy - k, zm], [m + R, cy - k, zm], [m + k, cy - R, zm], [m - k, cy - R, zm], 'liso', OSCURO);
    // vertical banner
    const p0 = x + 0.36, p1 = x1 - 0.36, y0 = 4.5, y1 = 7.95;
    caja(p0, p1, y0, y1, zf - 0.07, zf, 'liso', fondo);
    const L = 'OUTLET', h = (y1 - y0 - 0.5) / 6;
    for (let i = 0; i < 6; i++) {
      const t = y1 - 0.25 - i * h;
      aviso('frente', m - 0.42, m + 0.42, t - h, t, zf - 0.09, L[i], { fondo: fondo, tinta: tinta });
    }
    // entrance
    caja(x + 0.2, x1 - 0.2, 3.05, 3.25, zf - 0.1, zf, 'liso', BLANCO2);
    ventana('frente', x + 0.24, x1 - 0.24, 0.05, 3.0, zf, { vidrio: 0x26302f, marco: 0x39423f, nx: 2, grosor: 0.08 });
  };

  // ---------- projecting glazed pavilion with hipped roof ----------
  const pabellon = (x0, x1, z0, zw, der) => {
    const a = x0 + 0.28, b = der ? x1 - 0.28 : x1, f = z0 + 0.32;
    caja(a, b, 0, 3.2, f, zw, 'liso', BLANCO);
    caja(x0, x1, 3.2, 3.85, z0, zw, 'liso', BLANCO);
    caja(a - 0.06, der ? b + 0.06 : b, 0, 0.22, f - 0.08, zw, 'liso', AGUA);
    // hipped roof running back to the wall
    const e = 3.85, r = 5.4, m = (x0 + x1) / 2, za = z0 + 2.7;
    cuad([x0, e, z0], [m, e, z0], [x1, e, z0], [m, r, za], 'metal', TEJA);
    cuad([x0, e, z0], [x0, e, zw], [m, r, zw], [m, r, za], 'metal', TEJA2);
    cuad([x1, e, z0], [x1, e, zw], [m, r, zw], [m, r, za], 'metal', TEJA2);
    // hips
    const q = 0.06;
    cuad([x0, e + 0.02, z0], [x0 + 2 * q, e + 0.02, z0], [m + q, r + 0.03, za], [m - q, r + 0.03, za], 'metal', 0xa9d0d8);
    cuad([x1 - 2 * q, e + 0.02, z0], [x1, e + 0.02, z0], [m + q, r + 0.03, za], [m - q, r + 0.03, za], 'metal', 0xa9d0d8);
    // shop windows
    const c = a + (b - a) * 0.64;
    ventana('frente', a + 0.3, c - 0.12, 0.28, 3.1, f, { vidrio: VID, marco: 0xdfe3e2, nx: 2 });
    ventana('frente', c + 0.12, b - 0.3, 0.28, 3.1, f, { vidrio: 0x93a09d, marco: 0xdfe3e2 });
    const zs = f + 0.3, ze = zw - 0.9, zm = (zs + ze) / 2;
    ventana('izq', zs, zm - 0.12, 0.28, 3.1, a, { vidrio: VID, marco: 0xdfe3e2, nx: 2 });
    ventana('izq', zm + 0.12, ze, 0.28, 3.1, a, { vidrio: 0x7f8d8a, marco: 0xdfe3e2, nx: 2 });
    if (der) {
      ventana('der', zs, zm - 0.12, 0.28, 3.1, b, { vidrio: VID, marco: 0xdfe3e2, nx: 2 });
      ventana('der', zm + 0.12, ze, 0.28, 3.1, b, { vidrio: 0x7f8d8a, marco: 0xdfe3e2, nx: 2 });
    }
  };

  // ---------- white parapet screen: front plus the stepped left return ----------
  const pantalla = (x0, x1, zw, largo) => {
    caja(x0, x1, 0, HP, zw, zw + 0.4, 'liso', BLANCO);
    caja(x0, x0 + 0.35, 0, HP, zw + 0.4, zw + largo, 'liso', BLANCO2);
    // upper band and coping
    caja(x0 + 2.3, x1, 8.05, 8.15, zw - 0.06, zw, 'liso', 0xc9cdce);
    caja(x0 + 2.3, x1, HP - 0.14, HP + 0.03, zw - 0.08, zw + 0.44, 'liso', 0xd2d6d7);
    caja(x0 - 0.05, x0 + 0.4, HP - 0.14, HP + 0.03, zw + 0.95, zw + largo, 'liso', 0xd2d6d7);
    caja(x0 - 0.05, x0, 8.05, 8.15, zw + 0.95, zw + largo, 'liso', 0xc9cdce);
    // pilaster beside the tower and thin joints
    caja(x0 + 2.3, x0 + 2.75, 0, 7.2, zw - 0.22, zw, 'liso', BLANCO);
    pano('frente', x1 - 0.75, x1 - 0.7, 3.9, 8.05, zw - 0.015, 'liso', 0xbcc1c2);
  };

  // right (front) module: turquoise
  pantalla(19.0, 28.28, 7.3, 6.6);
  torre(19.0, 6.8, 7.3, 0x82c5c6, 0x2e6d76);
  pabellon(22.52, 28.28, 0.45, 7.3, true);

  // middle module: red
  pantalla(10.5, 19.0, 13.6, 6.6);
  torre(10.5, 13.12, 13.6, 0xd8502f, 0x3a1a14);
  pabellon(14.03, 19.0, 6.87, 13.6, false);

  // left module: yellow
  pantalla(2.05, 10.5, 19.9, 7.0);
  torre(2.05, 19.42, 19.9, 0xdccb3c, 0x3f4326);
  pabellon(5.65, 10.5, 13.28, 19.9, false);
}
