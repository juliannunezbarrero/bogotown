export const medidas = { ancho: 44.7, fondo: 26.1, alto: 17.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb5693f, BRICK2 = 0xa65d38, WHITE = 0xe3e3e1, GREY = 0xbfc0c0;
  const DARK = 0x2b2f37, DARK2 = 0x3a3f49, TILE = 0x26262b, GLASS = 0x8fa0a8, SHOP = 0x4a565c;
  const FRAME = 0xd6d8d8, RAIL = 0x8b9094, SOFF = 0x9a9a98;
  const YB = 3.9, YR = 15.2, YP = 15.95, ZB = 26.0, XR = 44.6;

  // ---------- helpers working on 'frente' and 'izq' planes; d = distance outwards ----------
  const P = (c, p, a, y, d) => c === 'frente' ? [a, y, p - d] : [p - d, y, a];
  const box = (c, p, a0, a1, y0, y1, d0, d1, m, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, p - d1, p - d0, m, col);
    else caja(p - d1, p - d0, y0, y1, a0, a1, m, col);
  };
  const under = (c, p, a0, a1, y, d0, d1, col) =>
    cuad(P(c, p, a0, y, d0), P(c, p, a1, y, d0), P(c, p, a1, y, d1), P(c, p, a0, y, d1), 'liso', col);
  const win = (c, p, a0, a1, y0, y1, nx, vid) => {
    ventana(c, a0, a1, y0, y1, p, {vidrio: vid || GLASS, marco: FRAME, nx: nx || 2, ny: 1});
    const yt = y0 + (y1 - y0) * 0.27;
    box(c, p, a0 + 0.05, a1 - 0.05, yt, yt + 0.05, 0, 0.06, 'metal', FRAME);
  };
  const sill = (c, p, a0, a1, y) => box(c, p, a0 - 0.08, a1 + 0.08, y - 0.12, y, 0, 0.08, 'ladrillo', BRICK2);

  // ---------- massing: main block plus the stepped left side ----------
  const S = [
    {x: 13.5, z: 0}, {x: 12.4, z: 1.8}, {x: 10.7, z: 4.7}, {x: 8.7, z: 8},
    {x: 6.3, z: 12}, {x: 3.9, z: 16}, {x: 1.5, z: 20}, {x: 0, z: 22.5}
  ];
  const white = [false, false, true, false, true, false, false, false];
  for (let k = 0; k < S.length; k++) {
    const s = S[k];
    const xe = k === 0 ? XR : S[k - 1].x;
    const ze = k === S.length - 1 ? ZB : S[k + 1].z;
    caja(s.x, xe, YB, YR, s.z, ZB, 'ladrillo', BRICK);
    techo(s.x, xe, s.z, ZB, YR + 0.02, 'concreto', 0x8d8b86);
    // recessed ground floor
    const gz = k === 0 ? 0.9 : s.z + 0.5;
    caja(s.x + 0.5, k === 0 ? XR : xe + 0.5, 0, YB, gz, ZB, 'liso', TILE);
    // soffits
    cuad([s.x, YB, s.z], [xe, YB, s.z], [xe, YB, gz], [s.x, YB, gz], 'liso', SOFF);
    cuad([s.x, YB, gz], [s.x + 0.5, YB, gz], [s.x + 0.5, YB, ze + 0.0], [s.x, YB, ze + 0.0], 'liso', SOFF);
    // parapets on the left side
    if (!white[k]) caja(s.x, s.x + 0.3, YR, YP, s.z, ze, 'ladrillo', BRICK);
    if (k > 0) {
      if (!white[k]) caja(s.x + 0.3, xe, YR, YP, s.z, s.z + 0.3, 'ladrillo', BRICK);
      // dark vertical strip in the inner corner of each step
      pano('frente', xe - 0.5, xe - 0.03, YB + 0.05, YR - 0.1, s.z - 0.02, 'liso', DARK);
    }
  }
  // parapets: front brick bays, right side and back
  for (const [a, b] of [[13.8, 17], [24, 31], [37.8, XR]])
    caja(a, b, YR, YP, 0, 0.3, 'ladrillo', BRICK);
  caja(XR - 0.3, XR, YR, YP, 0.3, ZB, 'ladrillo', BRICK);
  caja(0.3, XR - 0.3, YR, YP, ZB - 0.3, ZB, 'ladrillo', BRICK);

  // rooftop stair / lift housings
  caja(25, 29.5, YR, 17.2, 11, 15, 'ladrillo', BRICK2);
  techo(24.95, 29.55, 10.95, 15.05, 17.2, 'concreto', 0x96948f);
  caja(14.5, 17.5, YR, 16.8, 13, 16, 'ladrillo', BRICK2);
  caja(35, 38, YR, 15.7, 11, 14, 'metal', 0xa9b0b3);

  // ---------- white arched module ----------
  const modulo = (c, p, ac, H, lateral) => {
    const w = H - 0.55, D = 0.35;
    for (const s of [-1, 1]) {
      const a0 = s < 0 ? ac - H : ac + w, a1 = s < 0 ? ac - w : ac + H;
      box(c, p, a0, a1, YB, 15.05, 0, D, 'concreto', WHITE);
      under(c, p, a0, a1, YB, 0, D, WHITE);
      for (let j = 0; j < 8; j++)
        pano(c, a0, a1, 5.2 + j * 1.33, 5.225 + j * 1.33, p - D - 0.01, 'liso', GREY);
    }
    pano(c, ac - w, ac + w, YB, 12.9, p - 0.02, 'liso', lateral ? 0xd2d2d0 : DARK);

    // arch: outer and inner curves
    const yo = a => 15.1 + 0.85 * (1 - (a / H) * (a / H));
    const yi = a => 14.9 + 0.6 * (1 - (a / w) * (a / w));
    const xs = [-H, -(H + w) / 2];
    for (let i = 0; i <= 8; i++) xs.push(-w + 2 * w * i / 8);
    xs.push((H + w) / 2, H);
    for (let i = 0; i < xs.length - 1; i++) {
      const a = xs[i], b = xs[i + 1];
      const inside = i >= 2 && i < 10;
      const la = inside ? yi(a) : 15.05, lb = inside ? yi(b) : 15.05;
      cuad(P(c, p, ac + a, la, D), P(c, p, ac + b, lb, D), P(c, p, ac + b, yo(b), D), P(c, p, ac + a, yo(a), D), 'concreto', WHITE);
      cuad(P(c, p, ac + a, yo(a), D), P(c, p, ac + b, yo(b), D), P(c, p, ac + b, yo(b), -2.5), P(c, p, ac + a, yo(a), -2.5), 'concreto', WHITE);
      cuad(P(c, p, ac + a, 15.0, -2.5), P(c, p, ac + b, 15.0, -2.5), P(c, p, ac + b, yo(b), -2.5), P(c, p, ac + a, yo(a), -2.5), 'concreto', WHITE);
      if (inside) {
        cuad(P(c, p, ac + a, la, D), P(c, p, ac + b, lb, D), P(c, p, ac + b, lb, 0), P(c, p, ac + a, la, 0), 'concreto', GREY);
        cuad(P(c, p, ac + a, 12.9, 0.04), P(c, p, ac + b, 12.9, 0.04), P(c, p, ac + b, lb, 0.04), P(c, p, ac + a, la, 0.04), 'vidrio', 0x71828b);
      }
    }
    // sides of the vault above the roof
    for (const s of [-1, 1])
      cuad(P(c, p, ac + s * H, 15.0, D), P(c, p, ac + s * H, 15.0, -2.5), P(c, p, ac + s * H, 15.1, -2.5), P(c, p, ac + s * H, 15.1, D), 'concreto', WHITE);
    // mullions of the arched window
    for (const m of [-0.37, 0.37])
      box(c, p, ac + m - 0.03, ac + m + 0.03, 12.9, 15.4, 0.02, 0.1, 'metal', FRAME);
    for (const y of [13.75, 14.8])
      box(c, p, ac - w, ac + w, y, y + 0.05, 0.02, 0.1, 'metal', FRAME);

    // balconies
    const dep = lateral ? 0.85 : 1.0;
    const balcon = (y0, y1) => {
      const h = H - 0.15;
      box(c, p, ac - h, ac + h, y0, y1, 0, dep, 'concreto', WHITE);
      under(c, p, ac - h, ac + h, y0, 0, dep, GREY);
      const o = {alto: 0.8, color: RAIL, cada: 0.35};
      baranda(c, ac - h + 0.05, ac + h - 0.05, y1, p - dep + 0.06, o);
      const q = c === 'frente' ? 'izq' : 'frente';
      baranda(q, p - dep + 0.06, p - D, y1, ac - h + 0.06, o);
      baranda(q, p - dep + 0.06, p - D, y1, ac + h - 0.06, o);
    };
    balcon(YB, 4.95);
    balcon(12.2, 12.95);
    if (lateral) {
      for (let j = 0; j < 3; j++) {
        const y = 4.95 + 2.667 * j;
        if (j > 0) balcon(y - 0.75, y);
        ventana(c, ac - w + 0.04, ac + w - 0.04, y, y + 1.85, p - 0.03, {vidrio: 0x71828b, marco: FRAME, nx: 3, ny: 1});
      }
    } else {
      ventana(c, ac - w + 0.03, ac + w - 0.03, 4.95, 7.1, p - 0.03, {vidrio: 0x9aa5a9, marco: FRAME, nx: 3, ny: 1});
      for (let j = 1; j < 3; j++) {
        const y = 5.2 + 2.65 * j;
        win(c, p - 0.03, ac - w + 0.2, ac + w - 0.2, y, y + 1.65, 2);
      }
      for (const y of [7.3, 7.52, 9.72, 9.94, 10.16, 11.98 + 0.12])
        pano(c, ac - w, ac + w, y, y + 0.04, p - 0.03, 'liso', DARK2);
    }
  };

  // ---------- main facade, upper floors ----------
  for (const [b0, b1] of [[17, 24], [31, 37.8]]) {
    const c0 = b0 + 1.7, c1 = b1 - 1.7;
    modulo('frente', 0, c0, 1.65, false);
    modulo('frente', 0, c1, 1.65, false);
    caja(c0 + 1.65, c1 - 1.65, YB, YR, -0.15, 0, 'concreto', GREY);
  }
  for (let j = 0; j < 4; j++) {
    const y0 = 5.2 + 2.65 * j, y1 = y0 + 1.65;
    // window wrapping the left corner
    win('frente', 0, 13.52, 15.25, y0, y1, 2);
    win('izq', 13.5, 0.02, 0.95, y0, y1, 1);
    sill('frente', 0, 13.6, 15.25, y0);
    // two-window brick bays
    for (const b of [24, 37.8]) {
      for (const o of [1.15, 4.05]) {
        const v = (j + (o > 2 ? 1 : 0)) % 3 === 0 ? 0xa4adaf : 0x75858d;
        win('frente', 0, b + o, b + o + 1.85, y0, y1, 2, v);
        sill('frente', 0, b + o, b + o + 1.85, y0);
      }
    }
  }

  // ---------- left side, upper floors ----------
  modulo('izq', 10.7, 6.35, 1.62, true);
  modulo('izq', 6.3, 14, 1.75, true);
  for (let j = 0; j < 4; j++) {
    const y0 = 5.2 + 2.65 * j, y1 = y0 + 1.6;
    win('izq', 8.7, 10.5, 11.6, y0, y1, 1);
    win('izq', 3.9, 17.6, 19.3, y0, y1, 2);
    win('izq', 1.5, 20.5, 21.9, y0, y1, 2);
    sill('izq', 8.7, 10.5, 11.6, y0);
    sill('izq', 3.9, 17.6, 19.3, y0);
    sill('izq', 1.5, 20.5, 21.9, y0);
    // small windows on the faces of the steps
    ventana('frente', 9.2, 9.85, y0 + 0.4, y1, 8, {vidrio: GLASS, marco: FRAME});
    ventana('frente', 4.4, 5.05, y0 + 0.4, y1, 16, {vidrio: GLASS, marco: FRAME});
  }

  // ---------- back and right side ----------
  for (let j = 0; j < 4; j++) {
    const y0 = 5.2 + 2.65 * j;
    for (let i = 0; i < 11; i++) {
      const a = 1.6 + i * 3.95;
      ventana('fondo', a, a + 1.8, y0, y0 + 1.6, ZB, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
    }
    for (const z of [9, 17])
      ventana('der', z, z + 1.2, y0, y0 + 1.5, XR, {vidrio: GLASS, marco: FRAME, nx: 2, ny: 1});
  }
  for (let i = 0; i < 5; i++)
    ventana('fondo', 3 + i * 8.4, 5.4 + i * 8.4, 1.1, 2.7, ZB, {vidrio: SHOP, marco: 0x55585c, nx: 2, ny: 1});

  // ---------- ground floor, main street ----------
  const G = 0.9;
  caja(14, XR, 0, 0.15, 0.4, G, 'liso', 0x38383c);
  const shop = (a0, a1, y0, y1, nx, vid) =>
    ventana('frente', a0, a1, y0, y1, G, {vidrio: vid || SHOP, marco: 0x9a9da0, nx: nx, ny: 1});
  const letrero = (a0, a1, y0, y1, t, fondo, tinta) => {
    caja(a0, a1, y0, y1, G - 0.12, G, 'liso', fondo);
    aviso('frente', a0, a1, y0, y1, G - 0.14, t, {fondo: fondo, tinta: tinta});
  };
  // tile joints
  for (const y of [0.9, 1.6, 2.3, 3.55])
    pano('frente', 14, XR, y, y + 0.02, G - 0.01, 'liso', 0x3b3b41);

  // Juan Valdez
  const RED = 0x7d2a26;
  caja(14.6, 16.7, 2.75, 3.35, G - 0.12, G, 'liso', RED);
  shop(14.6, 16.7, 0.15, 2.75, 2);
  caja(18, 19.4, 2.75, 3.35, G - 0.12, G, 'liso', RED);
  letrero(19.4, 22.0, 2.75, 3.35, 'Juan Valdez Café', RED, 0xf0e6da);
  caja(22.0, 23.4, 2.75, 3.35, G - 0.12, G, 'liso', RED);
  shop(18, 22.4, 0.15, 2.75, 5);
  pano('frente', 19.4, 20.5, 0.25, 0.95, G - 0.08, 'liso', 0xa3322d);
  pano('frente', 22.5, 23.35, 0.15, 2.75, G - 0.03, 'liso', 0x5a211f);
  caja(23.15, 23.2, 0.7, 2.0, G - 0.1, G, 'metal', 0xc4c7c9);

  // Lico Mart
  const TEAL = 0x1f3b40;
  letrero(24.4, 27.0, 2.75, 3.4, 'LICO MART', TEAL, 0xf2f2f2);
  caja(27.0, 29.8, 2.75, 3.4, G - 0.12, G, 'liso', TEAL);
  shop(24.5, 26.15, 0.15, 2.75, 2, 0x38444a);
  caja(25.15, 25.2, 0.9, 1.6, G - 0.12, G, 'metal', 0xd0d2d3);
  caja(25.42, 25.47, 0.9, 1.6, G - 0.12, G, 'metal', 0xd0d2d3);
  shop(26.2, 26.75, 0.45, 2.7, 1);
  pano('frente', 26.22, 26.73, 1.05, 1.5, G - 0.09, 'liso', 0xe2c22c);
  pano('frente', 26.3, 26.65, 1.75, 2.2, G - 0.09, 'liso', 0xd8c13a);
  shop(26.8, 28.4, 0.45, 2.7, 1);
  aviso('frente', 26.87, 28.33, 0.52, 2.63, G - 0.09, 'MACALLAN', {fondo: 0xc0252f, tinta: 0xf6e9d8});
  shop(28.45, 30.0, 0.45, 2.7, 1, 0x8b9aa2);
  pano('frente', 28.95, 29.5, 0.65, 2.2, G - 0.08, 'liso', 0xcdd5d8);
  pano('frente', 28.9, 29.55, 0.65, 0.95, G - 0.09, 'liso', 0x202327);
  caja(29.85, 30.4, 2.55, 3.45, G - 0.3, G, 'liso', 0xe08a1e);

  // CLC Librería
  letrero(31.1, 36.4, 2.7, 3.35, 'CLC LIBRERÍA', 0xe9e7e4, 0xd0452f);
  pano('frente', 31.1, 36.4, 2.7, 2.77, G - 0.15, 'liso', 0xc93a30);
  shop(31.1, 34.7, 0.5, 2.7, 4);
  pano('frente', 31.2, 34.6, 0.95, 1.15, G - 0.08, 'liso', 0xd2c23a);
  for (let i = 0; i < 9; i++)
    pano('frente', 31.25 + i * 0.37, 31.52 + i * 0.37, 0.58, 0.9, G - 0.08, 'liso', [0xb5443c, 0x4a6f9c, 0xd9d2c0][i % 3]);
  shop(34.8, 36.4, 0.15, 2.7, 2);

  // Protección
  caja(37.6, 39.4, 2.7, 3.35, G - 0.12, G, 'liso', 0xe3cf2b);
  letrero(39.4, 41.9, 2.7, 3.35, 'Protección', 0xe6e6e4, 0x2c4a7c);
  shop(37.6, 40.2, 0.15, 2.7, 3);
  shop(40.3, 41.9, 0.3, 2.7, 2, 0x9fa9ac);
  shop(42.7, 44.2, 0.15, 2.9, 2, 0x333c42);

  // ---------- ground floor, left street ----------
  const lado = (p, a0, a1, y0, y1, nx, vid) =>
    ventana('izq', a0, a1, y0, y1, p, {vidrio: vid || SHOP, marco: 0x8d9194, nx: nx, ny: 1});
  lado(12.9, 2.6, 4.9, 0.7, 2.7, 2);
  caja(12.78, 12.9, 2.75, 3.4, 2.5, 5.0, 'liso', RED);
  lado(11.2, 5.4, 8.3, 0.7, 2.7, 4);
  caja(11.08, 11.2, 2.75, 3.4, 5.3, 8.4, 'liso', RED);
  aviso('izq', 5.3, 8.4, 2.75, 3.4, 11.06, 'Juan Valdez Café', {fondo: RED, tinta: 0xf0e6da});
  // steps under the café windows
  caja(10.8, 11.2, 0, 0.3, 5.2, 8.5, 'liso', 0x38383c);
  caja(12.5, 12.9, 0, 0.3, 2.3, 5.2, 'liso', 0x38383c);
  // light glazed panel
  lado(9.2, 8.9, 11.6, 0.2, 3.2, 3, 0xa9b8bd);
  // brown louvred gate
  pano('izq', 12.8, 16.2, 0.1, 3.1, 6.78, 'liso', 0x4a3328);
  for (let i = 0; i < 12; i++)
    caja(6.72, 6.8, 0.2 + i * 0.24, 0.32 + i * 0.24, 12.8, 16.2, 'liso', 0x6d4c3a);
  // residential entrance
  lado(4.4, 17.2, 19.6, 0.1, 2.9, 3, 0x39454c);
  caja(4.0, 4.4, 2.95, 3.1, 16.9, 19.9, 'concreto', 0xb9b9b5);
  // garage door
  pano('izq', 23.4, 25.7, 0.05, 2.8, 0.48, 'metal', 0x4c4a48);
  for (let i = 0; i < 6; i++)
    pano('izq', 23.4, 25.7, 0.45 + i * 0.4, 0.49 + i * 0.4, 0.47, 'liso', 0x2d2c2b);
}
