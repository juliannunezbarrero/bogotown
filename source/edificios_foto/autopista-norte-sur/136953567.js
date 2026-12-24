export const medidas = { ancho: 14.9, fondo: 23.6, alto: 7.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x232c55, AZUL2 = 0x27315e, GRIS = 0x5a606b, GRISOSC = 0x3f4550, LAMA = 0x6d7682;
  const BLANCO = 0xd5d8da, VID = 0x2b3238, VIDOSC = 0x1b1f28, LETRA = 0xc9cdd1, MURO = 0x8b8d8e;
  const D = 14.7;   // plane of the right side wall
  const L = 19;     // depth of the main volume

  // ---------- MASSING ----------
  caja(0, D, 0, 6.95, 1.2, L, 'concreto', GRIS);
  techo(0.2, 14.5, 0.2, L - 0.2, 6.97, 'concreto', 0x85888a);
  // front layer, 1.2 m deep, with garage and entrance recesses
  caja(0, D, 5.2, 6.95, 0, 1.2, 'liso', AZUL);
  caja(0, 0.4, 0, 5.2, 0, 1.2, 'liso', AZUL);
  caja(0.4, 3.6, 2.1, 5.2, 0, 1.2, 'liso', AZUL);
  caja(3.4, 3.6, 0, 2.1, 0, 1.2, 'liso', GRISOSC);
  caja(3.6, 8.9, 0, 0.7, 0, 1.2, 'concreto', GRISOSC);
  caja(3.6, 8.9, 3.4, 5.2, 0, 1.2, 'liso', GRISOSC);
  caja(3.6, 4.5, 0.7, 3.4, 0, 1.2, 'liso', 0xc4c6c6);
  caja(6.9, 8.9, 0.7, 3.4, 0, 1.2, 'liso', GRISOSC);
  caja(8.9, D, 0, 5.2, 0, 1.2, 'liso', GRIS);
  // lower rear volume
  caja(0, D, 0, 4.4, L, 23.6, 'concreto', GRIS);
  techo(0.15, D - 0.15, L + 0.05, 23.45, 4.42, 'metal', 0x7d8285);

  // ---------- BLUE FASCIA AND PARAPET ----------
  caja(0, 14.8, 5.2, 7.3, -0.06, 0, 'liso', AZUL);
  caja(0, 14.8, 6.95, 7.3, 0, 0.2, 'liso', AZUL);
  caja(D, 14.8, 5.2, 7.3, 0, L, 'liso', AZUL);
  caja(14.5, D, 6.95, 7.3, 0.2, L, 'liso', AZUL);
  caja(0, 0.2, 6.95, 7.3, 0.2, L, 'concreto', MURO);
  caja(0.2, 14.5, 6.95, 7.3, L - 0.2, L, 'concreto', MURO);
  // thin panel joints
  for (const x of [5.4, 7.3, 9.2, 11.1, 13]) pano('frente', x, x + 0.02, 5.22, 7.28, -0.066, 'liso', 0x1b2244);
  for (let z = 4.6; z < 16; z += 1.9) pano('der', z, z + 0.02, 5.32, 7.28, 14.806, 'liso', 0x1b2244);

  // ---------- LEFT TOWER ----------
  caja(1.5, 3.6, 2.5, 7.35, -0.25, 0, 'liso', AZUL2);
  ventana('frente', 0.5, 1.45, 3.65, 5.15, 0, {vidrio: VIDOSC, marco: 0x1c2238, grosor: 0.05});
  // pale roller shutter, continuing under the blue panel
  for (let i = 0; i < 8; i++) {
    const y = 2.5 + i * 0.14;
    caja(0.45, 1.5, y, y + 0.11, -0.05, 0, 'metal', 0xa9aaa4);
  }
  for (let i = 0; i < 3; i++) {
    const y = 2.1 + i * 0.13;
    caja(0.4, 3.6, y, y + 0.1, -0.09, 0, 'metal', LAMA);
  }
  // recessed garage door
  pano('frente', 0.4, 3.4, 0, 2.1, 1.18, 'metal', 0x20232d);
  for (let i = 0; i < 9; i++) {
    const y = 0.12 + i * 0.22;
    caja(0.4, 3.4, y, y + 0.05, 1.13, 1.2, 'metal', 0x353a48);
  }

  // faceted shield logo (front or right side)
  const logo = (cara, c, y0, y1, w, p, s) => {
    const q = (a, y, o) => cara === 'frente' ? [a, y, p - o] : [p + o, y, a];
    const TL = q(c - w / 2, y1, 0.012), TR = q(c + w / 2, y1, 0.012);
    const B = q(c, y0, 0.012), M = q(c, y1 - (y1 - y0) * 0.2, s);
    cuad(TL, M, B, B, 'metal', 0xc3c8cc);
    cuad(TR, M, B, B, 'metal', 0x7d858d);
    cuad(TL, TR, M, M, 'metal', 0xe2e5e7);
  };
  logo('frente', 2.55, 3.8, 5.05, 1.05, -0.25, 0.15);

  // ---------- DEEPAL GLAZING AND ENTRANCE ----------
  ventana('frente', 3.62, 8.88, 3.5, 5.18, 0, {vidrio: VIDOSC, marco: BLANCO, nx: 4, ny: 1});
  ventana('frente', 3.62, 4.45, 2.2, 3.45, 0, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('frente', 3.62, 4.45, 0.75, 2.2, 0, {vidrio: 0xaeb4b6, marco: BLANCO});
  ventana('frente', 6.95, 8.88, 0.75, 3.45, 0, {vidrio: VID, marco: BLANCO});
  // recessed glass doors
  ventana('frente', 4.55, 6.85, 0.72, 3.38, 1.2, {vidrio: 0x353c42, marco: 0x6a7078, nx: 2});
  pano('der', 0.02, 1.18, 0.7, 3.4, 4.51, 'liso', 0xd0d1cf);
  // projecting portal frame
  caja(4.4, 4.62, 0.7, 3.6, -0.3, 0.05, 'liso', 0x4a5262);
  caja(6.78, 7.0, 0.7, 3.6, -0.3, 0.05, 'liso', 0x4a5262);
  caja(4.62, 6.78, 3.36, 3.6, -0.3, 0.05, 'liso', 0x4a5262);
  // entrance steps and planters
  for (let i = 0; i < 4; i++) {
    caja(3.95, 7.1, i * 0.175, (i + 1) * 0.175, -1.4 + i * 0.3, 0, 'concreto', i % 2 ? 0x4b4b4c : 0x434344);
  }
  caja(3.05, 3.92, 0, 0.85, -0.8, 0, 'concreto', 0x5c6470);
  caja(7.13, 8.7, 0, 0.8, -0.6, 0, 'concreto', 0x5c6470);

  // ---------- LETTERS "DEEPAL" IN RELIEF ----------
  const deepal = (cara, a0, a1, y0, y1, p, s) => {
    const h = y1 - y0, paso = (a1 - a0) / 6, w = paso * 0.8, t = h * 0.15;
    const b = (u0, u1, v0, v1) => {
      if (cara === 'frente') caja(u0, u1, v0, v1, p - s, p, 'metal', LETRA);
      else caja(p, p + s, v0, v1, u0, u1, 'metal', LETRA);
    };
    const q = (a, y) => cara === 'frente' ? [a, y, p - s] : [p + s, y, a];
    const txt = 'DEEPAL';
    for (let i = 0; i < 6; i++) {
      const c = txt[i], x = a0 + i * paso + paso * 0.1, r = x + w, m = y0 + h / 2;
      if (c !== 'A') b(x, x + t, y0, y1);
      if (c === 'D') {
        b(x + t, r - t, y1 - t, y1);
        b(x + t, r - t, y0, y0 + t);
        b(r - t, r, y0 + t * 0.7, y1 - t * 0.7);
      } else if (c === 'E') {
        b(x + t, r, y1 - t, y1);
        b(x + t, r, m - t / 2, m + t / 2);
        b(x + t, r, y0, y0 + t);
      } else if (c === 'P') {
        b(x + t, r - t, y1 - t, y1);
        b(x + t, r - t, m - t, m);
        b(r - t, r, m - t * 0.6, y1 - t * 0.4);
      } else if (c === 'A') {
        const k = x + w / 2;
        cuad(q(x - t * 0.3, y0), q(x + t * 0.8, y0), q(k + t * 0.55, y1), q(k - t * 0.55, y1), 'metal', LETRA);
        cuad(q(r - t * 0.8, y0), q(r + t * 0.3, y0), q(k + t * 0.55, y1), q(k - t * 0.55, y1), 'metal', LETRA);
        b(x + w * 0.2, r - w * 0.2, y0 + h * 0.22, y0 + h * 0.22 + t);
      } else if (c === 'L') {
        b(x + t, r, y0, y0 + t);
      }
    }
  };
  deepal('frente', 4.2, 8.15, 4.0, 4.72, 0, 0.14);

  // ---------- RIGHT SHOWROOM WINDOW ----------
  ventana('frente', 9.5, 14.25, 3.45, 4.72, 0, {vidrio: VIDOSC, marco: BLANCO, nx: 2, grosor: 0.08});
  ventana('frente', 9.5, 14.25, 0.8, 3.45, 0, {vidrio: VID, marco: BLANCO, nx: 2, grosor: 0.08});
  aviso('frente', 10.8, 13.0, 2.82, 3.28, -0.07, 'VARDÍ', {fondo: VID, tinta: 0xf0f2f3});
  caja(8.9, D, 0.66, 0.78, -0.06, 0, 'liso', 0x6b727d);
  // front fascia signs
  aviso('frente', 8.4, 11.1, 5.95, 6.4, -0.075, 'CHANGAN', {fondo: AZUL, tinta: 0xd3d6d9});
  aviso('frente', 11.4, 13.95, 5.95, 6.45, -0.075, 'VARDÍ', {fondo: AZUL, tinta: 0xd3d6d9});

  // ---------- RIGHT SIDE ----------
  // full-height blue pillars
  caja(D, 14.84, 0, 7.33, 1.15, 2.8, 'liso', AZUL2);
  caja(D, 14.84, 0, 7.33, 16.6, L, 'liso', AZUL2);
  // horizontal louvre band
  const lamas = (z0, z1, y0, y1) => {
    caja(D, 14.74, y0, y1, z0, z1, 'metal', 0x565e6a);
    const n = Math.round((y1 - y0) / 0.16), dy = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      caja(14.74, 14.79, y0 + i * dy + 0.02, y0 + i * dy + dy * 0.65, z0, z1, 'metal', LAMA);
    }
  };
  lamas(0, 1.15, 3.45, 5.2);
  lamas(2.8, 16.6, 3.45, 5.2);
  // showroom windows
  ventana('der', 0.1, 1.1, 0.8, 3.4, D, {vidrio: VID, marco: 0x6a717b});
  ventana('der', 2.85, 4.6, 0.8, 3.4, D, {vidrio: VID, marco: 0x6a717b});
  ventana('der', 5.0, 9.4, 0.8, 3.4, D, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('der', 9.8, 14.4, 0.8, 3.4, D, {vidrio: VID, marco: BLANCO, nx: 2});
  ventana('der', 14.6, 16.5, 0.8, 3.4, D, {vidrio: 0x8f979b, marco: 0x9aa0a5});
  aviso('der', 11.3, 12.9 - 0.85, 1.0, 1.22, 14.77, 'VARDÍ', {fondo: VID, tinta: 0xe8eaec});
  // sill and plinth
  caja(D, 14.8, 0.62, 0.76, 0, 1.15, 'liso', 0x8a919a);
  caja(D, 14.8, 0.62, 0.76, 2.8, 16.6, 'liso', 0x8a919a);
  for (let z = 4.7; z < 16; z += 2.4) caja(D, 14.77, 0, 0.62, z, z + 0.15, 'liso', GRISOSC);
  // side signs
  logo('der', 2.0, 5.45, 6.95, 1.3, 14.84, 0.055);
  deepal('der', 3.5, 8.9, 5.72, 6.68, 14.8, 0.07);
  aviso('der', 11.0, 13.8, 5.85, 6.35, 14.815, 'CHANGAN', {fondo: AZUL, tinta: 0xd3d6d9});
  aviso('der', 14.0, 16.4, 5.85, 6.4, 14.815, 'VARDÍ', {fondo: AZUL, tinta: 0xd3d6d9});
  aviso('der', 3.4, 9.3, 4.08, 4.72, 14.8, 'Touch the Future', {fondo: LAMA, tinta: 0xe6e8ea});
  // rear volume cladding
  lamas(L, 23.55, 0.75, 4.35);

  // ---------- LEFT PARTY WALL ----------
  for (let z = 4; z < L; z += 3.7) pano('izq', z, z + 0.25, 0, 6.9, 0.0 - 0.0, 'concreto', 0x666c76);

  // ---------- BACK ----------
  ventana('fondo', 1.5, 4.0, 2.3, 3.5, 23.52, {vidrio: VID, marco: 0x8a9096, nx: 3});
  ventana('fondo', 10.2, 12.7, 2.3, 3.5, 23.52, {vidrio: VID, marco: 0x8a9096, nx: 3});
  pano('fondo', 6.3, 8.1, 0, 2.3, 23.6, 'metal', 0x3a404b);
  for (let i = 0; i < 3; i++) {
    ventana('fondo', 1.6 + i * 4.4, 4.3 + i * 4.4, 5.2, 6.2, L, {vidrio: VID, marco: 0x8a9096, nx: 3});
  }

  // ---------- ROOF ----------
  for (let i = 0; i < 3; i++) {
    const z = 4 + i * 4.5;
    caja(3, 11.5, 6.95, 7.12, z, z + 1.2, 'metal', 0x9a9fa2);
    techo(3.1, 11.4, z + 0.1, z + 1.1, 7.14, 'vidrio', 0x8fa0aa);
  }
  caja(1.2, 2.4, 6.95, 7.3, 15.5, 16.9, 'metal', 0xa7abad);
  caja(12.2, 13.4, 6.95, 7.3, 15.5, 16.9, 'metal', 0xa7abad);
}
