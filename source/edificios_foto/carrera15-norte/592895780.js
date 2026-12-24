export const medidas = { ancho: 34.1, fondo: 36, alto: 22.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 34.1, L = 1.7, R = 32.2, ZB = 26;
  const BRICK = 0xa9694c, BRICK2 = 0x94583f, DARK = 0x36352f, RUST = 0x463a32;
  const GLASS = 0x9fb2c0, SHOP = 0x4a565c, BLACK = 0x1d1f20, CONC = 0x8d8479;
  const BEIGE = 0xb5a898, ROOF = 0x85817a;

  // ---------- Main volumes ----------
  caja(0, W, 5, 19.2, 2.5, ZB, 'ladrillo', BRICK);
  caja(0, 16.8, 0, 5, 2.6, ZB, 'ladrillo', BRICK);
  caja(22.4, W, 0, 5, 2.6, ZB, 'ladrillo', BRICK);
  caja(16.8, 22.4, 0, 5, 6.5, ZB, 'ladrillo', BRICK2);
  // low rear volume
  caja(0, W, 0, 6.7, ZB, 36, 'ladrillo', BRICK);
  techo(0.3, W - 0.3, ZB, 35.7, 6.73, 'concreto', ROOF);
  caja(0, 0.3, 6.7, 7.6, ZB, 36, 'ladrillo', BRICK);
  caja(W - 0.3, W, 6.7, 7.6, ZB, 36, 'ladrillo', BRICK);
  caja(0.3, W - 0.3, 6.7, 7.6, 35.7, 36, 'ladrillo', BRICK);

  // Projecting brick fins framing the facade, tops falling to the back
  const fin = (x0, x1, h) => {
    caja(x0, x1, 0, 20.2, 0, 2.5, 'ladrillo', BRICK);
    cuad([x0, 20.2, 0], [x1, 20.2, 0], [x1, h, 0], [x0, h, 0], 'ladrillo', BRICK);
    inclinado(x0, x1, h, 0, 20.2, 2.5, 'ladrillo', BRICK);
    for (const x of [x0, x1])
      cuad([x, 20.2, 0], [x, h, 0], [x, 20.2, 2.5], [x, 20.2, 2.5], 'ladrillo', BRICK);
  };
  fin(0, L, 20.6);
  fin(R, W, 20.8);

  // ---------- Curtain wall, curving back at its right end ----------
  const N = 18, XC = 28.7, ZG = 0.7;
  const curve = [[XC, 0.7], [30, 0.85], [31.1, 1.25], [31.8, 1.8], [R, 2.45]];
  const pts = (d, k) => curve.map(p => [p[0], ZG + (p[1] - ZG) * k - d]);

  const banda = (y0, y1, d, k, mat, col) => {
    caja(L, XC, y0, y1, ZG - d, 2.5, mat, col);
    cuad([L, y0, ZG - d], [XC, y0, ZG - d], [XC, y0, 2.6], [L, y0, 2.6], mat, col);
    const q = pts(d, k);
    for (let i = 0; i < 4; i++) {
      const a = q[i], b = q[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
      for (const y of [y0, y1])
        cuad([a[0], y, a[1]], [b[0], y, b[1]], [b[0], y, 2.6], [a[0], y, 2.6], mat, col);
    }
  };

  const G0 = 6.7, G1 = 16.1;
  caja(L, XC, G0, G1, ZG + 0.05, 2.5, 'liso', BLACK);
  const ys = [G0, 8.1, 9.25, 11.0, 11.85, 13.75, 14.65, G1];
  const gp = pts(0, 1);
  const pw = (XC - L) / N;
  for (let j = 0; j < ys.length - 1; j++) {
    pano('frente', L, XC, ys[j], ys[j + 1], ZG, 'vidrio', GLASS);
    for (let i = 0; i < 4; i++) {
      const a = gp[i], b = gp[i + 1];
      cuad([a[0], ys[j], a[1]], [b[0], ys[j], b[1]], [b[0], ys[j + 1], b[1]], [a[0], ys[j + 1], a[1]], 'vidrio', GLASS);
    }
  }
  // horizontal dark joints
  const jp = pts(0.05, 1);
  for (let j = 1; j < ys.length - 1; j++) {
    const y0 = ys[j] - 0.06, y1 = ys[j] + 0.06;
    caja(L, XC, y0, y1, ZG - 0.05, ZG + 0.06, 'metal', BLACK);
    for (let i = 0; i < 4; i++) {
      const a = jp[i], b = jp[i + 1];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'metal', BLACK);
    }
  }
  // fine vertical joints
  for (let i = 1; i <= N; i++) {
    const x = L + i * pw;
    caja(x - 0.018, x + 0.018, G0, G1, ZG - 0.025, ZG + 0.06, 'metal', 0x4b5257);
  }
  for (let i = 1; i < 4; i++) {
    const p = gp[i];
    caja(p[0] - 0.018, p[0] + 0.018, G0, G1, p[1] - 0.025, p[1] + 0.06, 'metal', 0x4b5257);
  }

  // dark bands below and above the glass
  banda(5.0, G0, 0.45, 0.35, 'concreto', RUST);
  banda(G1, 17.5, 0.3, 1, 'concreto', DARK);
  for (let i = 1; i < 10; i++) {
    const x = L + i * 2.7;
    pano('frente', x - 0.012, x + 0.012, G1, 17.5, ZG - 0.31, 'liso', 0x24231f);
    pano('frente', x - 0.012, x + 0.012, 5, G0, ZG - 0.46, 'liso', 0x30271f);
  }

  // ---------- Clerestory strip and brick crown ----------
  pano('frente', L, R, 17.5, 18.05, 2.44, 'vidrio', 0xb4c3cf);
  for (let i = 0; i <= 14; i++) {
    const x = L + 0.05 + i * (R - L - 0.1) / 14;
    caja(x - 0.05, x + 0.05, 17.5, 18.05, 2.36, 2.5, 'metal', BLACK);
  }
  caja(L, R, 18.0, 20.2, 2.0, 2.5, 'ladrillo', BRICK);
  cuad([L, 18.0, 2.0], [R, 18.0, 2.0], [R, 18.0, 2.5], [L, 18.0, 2.5], 'ladrillo', BRICK2);
  caja(L, R, 20.2, 20.27, 1.96, 2.54, 'concreto', 0x6b5a4e);

  // ---------- Ground floor ----------
  // concrete columns
  for (const c of [[9.2, 10.1], [15.9, 16.8], [22.4, 23.4]])
    caja(c[0], c[1], 0, 5, 0.75, 2.62, 'concreto', CONC);

  // left shopfront
  caja(L, 9.2, 4.2, 5, 2.4, 2.6, 'liso', BEIGE);
  caja(L, 9.2, 0, 0.2, 2.45, 2.6, 'concreto', 0x55504a);
  rejilla(L, 9.2, 0.2, 4.2, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.58, {vidrio: SHOP, marco: BLACK, nx: 3, ny: 4, grosor: 0.06});
  }, {margenX: 0, margenY: 0});

  // main entrance: glazing plus concrete portal
  ventana('frente', 10.1, 11.7, 0.1, 4.85, 2.58, {vidrio: SHOP, marco: BLACK, nx: 2, ny: 3});
  ventana('frente', 14.3, 15.9, 0.1, 4.85, 2.58, {vidrio: SHOP, marco: BLACK, nx: 2, ny: 3});
  ventana('frente', 11.7, 14.3, 4.1, 4.85, 2.58, {vidrio: SHOP, marco: BLACK, nx: 3});
  caja(10.1, 15.9, 4.85, 5, 2.4, 2.6, 'metal', BLACK);
  caja(11.7, 12.15, 0, 4.1, 1.5, 2.6, 'concreto', 0xa59a8c);
  caja(13.85, 14.3, 0, 4.1, 1.5, 2.6, 'concreto', 0xa59a8c);
  caja(12.15, 13.85, 3.55, 4.1, 1.5, 2.6, 'concreto', 0xa59a8c);
  cuad([12.15, 3.55, 1.5], [13.85, 3.55, 1.5], [13.85, 3.55, 2.6], [12.15, 3.55, 2.6], 'concreto', 0x8b8175);
  ventana('frente', 12.15, 13.85, 0.03, 2.6, 2.56, {vidrio: SHOP, marco: 0x2b2d2e, nx: 2});
  ventana('frente', 12.15, 13.85, 2.6, 3.55, 2.56, {vidrio: SHOP, marco: 0x2b2d2e});

  // recessed garage entrance
  cuad([16.8, 4.98, 2.5], [22.4, 4.98, 2.5], [22.4, 4.98, 6.5], [16.8, 4.98, 6.5], 'liso', 0x3a3430);
  caja(16.8, 22.4, 3.1, 3.7, 3.2, 3.7, 'ladrillo', BRICK2);
  cuad([16.8, 3.1, 3.2], [22.4, 3.1, 3.2], [22.4, 3.1, 3.7], [16.8, 3.1, 3.7], 'liso', 0x4a352b);
  caja(16.8, 22.4, 3.7, 5, 3.5, 3.7, 'liso', BLACK);
  ventana('frente', 16.8, 21.5, 3.7, 4.95, 3.48, {vidrio: 0x3e4548, marco: BLACK, nx: 4});
  caja(21.5, 22.4, 0, 5, 2.6, 6.5, 'ladrillo', BRICK);
  pano('frente', 16.8, 21.5, 0, 3.6, 6.44, 'metal', 0x202224);
  for (let i = 0; i <= 14; i++) {
    const x = 16.86 + i * (4.58 / 14);
    caja(x - 0.03, x + 0.03, 0, 3.6, 6.34, 6.5, 'metal', 0x3c3f41);
  }
  for (let j = 0; j < 4; j++)
    caja(16.8, 21.5, 0.1 + j * 1.0, 0.18 + j * 1.0, 6.32, 6.5, 'metal', 0x3c3f41);

  // exito shop
  caja(23.4, 31.6, 4.15, 5, 2.4, 2.6, 'liso', BEIGE);
  caja(23.4, 31.6, 3.15, 4.15, 2.2, 2.6, 'liso', 0xf0c62f);
  aviso('frente', 24.4, 28.2, 3.2, 4.1, 2.17, 'éxito express', {fondo: 0xf0c62f, tinta: 0x25211c});
  cuad([28.75, 3.5, 2.14], [28.95, 3.5, 2.14], [29.15, 4.3, 2.14], [28.7, 4.3, 2.14], 'liso', 0xc8322b);
  caja(28.73, 28.97, 3.2, 3.42, 2.12, 2.2, 'liso', 0xc8322b);
  caja(23.4, 31.6, 0, 0.15, 2.45, 2.6, 'concreto', 0x55504a);
  const xs = [23.4, 24.75, 26.1, 27.4, 29.0, 30.3, 31.6];
  for (let i = 0; i < 6; i++) {
    const puerta = i === 3;
    ventana('frente', xs[i], xs[i + 1], 0.15, 3.15, 2.58,
      {vidrio: puerta ? 0x2c3335 : SHOP, marco: BLACK, nx: 2, ny: 1});
    if (!puerta)
      pano('frente', xs[i] + 0.1, xs[i + 1] - 0.1, 0.25, 1.9, 2.5, 'vidrio', 0x8d9696);
  }
  caja(31.6, R, 0, 5, 2.0, 2.6, 'ladrillo', BRICK);

  // ---------- Rear facade ----------
  for (let f = 0; f < 4; f++) {
    const y = 7.9 + f * 2.85;
    for (let i = 0; i < 8; i++) {
      const x = 1.9 + i * 3.9;
      ventana('fondo', x, x + 3, y, y + 1.6, ZB, {vidrio: 0x6d7d87, marco: 0x2b2d2e, nx: 3});
    }
    caja(0.5, W - 0.5, y - 0.25, y - 0.1, ZB - 0.02, ZB + 0.1, 'concreto', 0x9a8f82);
  }
  for (let i = 0; i < 6; i++) {
    const x = 2.2 + i * 5.2;
    ventana('fondo', x, x + 3.4, 3.4, 4.8, 36, {vidrio: 0x56636a, marco: 0x2b2d2e, nx: 3, saliente: 0});
  }

  // ---------- Roof ----------
  techo(0.3, W - 0.3, 2.5, ZB - 0.3, 19.23, 'concreto', ROOF);
  caja(0, 0.3, 19.2, 20.2, 2.5, ZB, 'ladrillo', BRICK);
  caja(W - 0.3, W, 19.2, 20.2, 2.5, ZB, 'ladrillo', BRICK);
  caja(0.3, W - 0.3, 19.2, 20.2, ZB - 0.3, ZB, 'ladrillo', BRICK);
  // lift / stair housing and plant
  caja(13, 19.5, 19.2, 22.1, 14, 20, 'ladrillo', BRICK2);
  caja(12.9, 19.6, 22.1, 22.2, 13.9, 20.1, 'concreto', 0x77726a);
  ventana('frente', 14.2, 15.2, 19.3, 21.4, 14, {vidrio: 0x444c50, marco: 0x55585a});
  for (let i = 0; i < 3; i++) {
    caja(23 + i * 2.8, 25 + i * 2.8, 19.2, 20.5, 15, 16.8, 'metal', 0xa3a7a8);
    techo(23.3 + i * 2.8, 24.7 + i * 2.8, 15.2, 16.6, 20.53, 'metal', 0x4d5152);
  }
  caja(5, 8, 19.2, 19.75, 11, 17, 'metal', 0x6f7679);
  techo(5.15, 7.85, 11.15, 16.85, 19.78, 'vidrio', 0x8fa3ae);
}
