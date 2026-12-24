export const medidas = { ancho: 10.9, fondo: 21.7, alto: 8.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e7e8, W2 = 0xd6d8d9, GR = 0xa9a6a1, GR2 = 0x8d8b87, ROOF = 0x8b8a86;
  const DARK = 0x3a4246, PALE = 0x9fb0ae, FR = 0xc9cccd, FRD = 0x4a4d50;
  const X0 = 0.1, X1 = 10.9, R = 0.6;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 6.75, R, 11.8, 'liso', W);
  caja(3.9, X1, 0, 6.4, 11.8, 19.7, 'liso', W2);
  caja(7.8, X1, 0, 3.4, 19.7, 21.7, 'liso', W2);

  // ---------- upper floor: projecting white frame with deep openings ----------
  const up = [[0.4, 3.2], [4.3, 6.75], [7.4, 10.35]];
  caja(0, X1, 3.15, 3.95, 0, R, 'liso', W);
  caja(0, X1, 6.5, 6.75, 0, R, 'liso', W);
  caja(0, 0.4, 3.95, 6.5, 0, R, 'liso', W);
  caja(3.2, 4.3, 3.95, 6.5, 0, R, 'liso', W);
  caja(6.75, 7.4, 3.95, 6.5, 0, R, 'liso', W);
  caja(10.35, X1, 3.95, 6.5, 0, R, 'liso', W);
  ventana('frente', up[0][0], up[0][1], 3.95, 6.5, R, {vidrio: DARK, marco: FRD, grosor: 0.06, nx: 2, ny: 1});
  ventana('frente', up[1][0], up[1][1], 3.95, 6.5, R, {vidrio: DARK, marco: FRD, grosor: 0.06, nx: 2, ny: 1});
  ventana('frente', up[2][0], up[2][1], 3.95, 6.5, R, {vidrio: DARK, marco: FRD, grosor: 0.06, nx: 3, ny: 1});

  // rental signs behind the upper glass line
  aviso('frente', 1.35, 2.3, 5.2, 5.85, 0.53, 'SE ARRIENDA', {fondo: 0x2b4fa0, tinta: 0xffffff});
  aviso('frente', 4.75, 6.3, 5.5, 5.95, 0.53, 'SE ARRIENDA', {fondo: 0xc8323a, tinta: 0xffffff});
  aviso('frente', 4.75, 6.3, 4.85, 5.5, 0.53, '321 467', {fondo: 0xf0f0ee, tinta: 0x333333});
  aviso('frente', 8.4, 9.5, 5.55, 5.85, 0.53, 'ARRIENDA', {fondo: 0xf0f0ee, tinta: 0xc8323a});
  aviso('frente', 8.4, 9.5, 5.2, 5.55, 0.53, 'LOCAL', {fondo: 0xdfe5e6, tinta: 0x3c6a62});

  // ---------- grey panelled parapet ----------
  caja(0, X1, 6.75, 7.97, 0.08, 0.38, 'metal', GR);
  caja(0, X1, 7.97, 8.05, 0.03, 0.43, 'metal', 0xc3c2be);
  for (let i = 1; i < 18; i++) {
    const x = i * X1 / 18;
    caja(x - 0.02, x + 0.02, 6.75, 7.97, 0.05, 0.08, 'metal', GR2);
  }
  caja(0, X1, 6.75, 6.83, 0.03, 0.08, 'metal', GR2);

  // ---------- ground floor ----------
  caja(0, 0.45, 0, 3.15, 0.2, R, 'liso', W);
  caja(3.2, 4.3, 0, 3.15, 0.2, R, 'liso', W);
  caja(7.0, 7.5, 0, 3.15, 0.2, R, 'liso', W);
  caja(10.2, X1, 0, 3.15, 0.2, R, 'liso', W);
  caja(0.45, 3.2, 0, 0.3, 0.3, R, 'concreto', 0xb5b3ae);

  ventana('frente', 0.45, 3.2, 0.3, 3.0, R, {vidrio: PALE, marco: FR, nx: 3, ny: 1});
  ventana('frente', 4.3, 7.0, 0.45, 3.0, R, {vidrio: PALE, marco: FR, nx: 1, ny: 1});
  ventana('frente', 7.5, 10.2, 0.45, 3.0, R, {vidrio: PALE, marco: FR, nx: 3, ny: 1});
  // entrance: transom, door leaves and handles
  caja(4.37, 6.93, 2.45, 2.52, 0.53, R, 'metal', FR);
  for (const x of [5.0, 5.65, 6.3]) caja(x - 0.025, x + 0.025, 0.45, 2.45, 0.53, R, 'metal', FR);
  caja(5.52, 5.56, 1.2, 1.75, 0.48, R, 'metal', 0x777a7c);
  caja(5.74, 5.78, 1.2, 1.75, 0.48, R, 'metal', 0x777a7c);

  aviso('frente', 0.65, 1.6, 1.85, 2.35, 0.53, 'SE ARRIENDA', {fondo: 0x2b4fa0, tinta: 0xffffff});
  aviso('frente', 1.7, 2.6, 1.85, 2.35, 0.53, 'ARRIENDA', {fondo: 0xf0f0ee, tinta: 0xc8323a});

  // landing, steps and white railings
  caja(4.0, X1, 0, 0.45, -0.6, 0.2, 'concreto', 0xb0aea8);
  caja(4.3, 7.0, 0, 0.45, 0.2, R, 'concreto', 0xb0aea8);
  caja(7.5, 10.2, 0, 0.45, 0.2, R, 'concreto', 0xb0aea8);
  caja(4.2, 6.9, 0, 0.3, -0.9, -0.6, 'concreto', 0xa7a59f);
  caja(4.2, 6.9, 0, 0.15, -1.2, -0.9, 'concreto', 0xa7a59f);
  baranda('frente', 7.0, 10.8, 0.45, -0.52, {alto: 0.9, color: 0xe9eaea, cada: 0.6});
  baranda('izq', -0.55, 0.15, 0.45, 4.08, {alto: 0.9, color: 0xe9eaea, cada: 0.35});
  for (const x of [4.25, 6.85]) {
    caja(x - 0.025, x + 0.025, 0.15, 1.05, -1.15, -1.1, 'metal', 0xe9eaea);
    caja(x - 0.025, x + 0.025, 0.45, 1.35, -0.58, -0.53, 'metal', 0xe9eaea);
    cuad([x, 1.0, -1.13], [x, 1.06, -1.13], [x, 1.36, -0.55], [x, 1.3, -0.55], 'metal', 0xe9eaea);
    cuad([x, 0.6, -1.13], [x, 0.65, -1.13], [x, 0.95, -0.55], [x, 0.9, -0.55], 'metal', 0xe9eaea);
  }

  // ---------- roofs ----------
  techo(X0 + 0.15, X1 - 0.15, 0.4, 11.65, 6.77, 'concreto', ROOF);
  caja(X0, X0 + 0.15, 6.75, 7.25, 0.38, 11.8, 'liso', W2);
  caja(X1 - 0.15, X1, 6.75, 7.25, 0.38, 11.8, 'liso', W2);
  caja(X0 + 0.15, X1 - 0.15, 6.75, 7.25, 11.65, 11.8, 'liso', W2);
  techo(4.05, X1 - 0.15, 11.8, 19.55, 6.42, 'concreto', ROOF);
  caja(3.9, 4.05, 6.4, 6.75, 11.8, 19.7, 'liso', W2);
  caja(X1 - 0.15, X1, 6.4, 6.75, 11.8, 19.7, 'liso', W2);
  caja(4.05, X1 - 0.15, 6.4, 6.75, 19.55, 19.7, 'liso', W2);
  techo(7.85, 10.85, 19.7, 21.65, 3.42, 'concreto', ROOF);
  // skylight and small roof equipment
  caja(4.4, 6.6, 6.75, 7.1, 5.0, 7.4, 'metal', 0xb9bbbb);
  techo(4.5, 6.5, 5.1, 7.3, 7.12, 'vidrio', 0x8fa3a8);
  caja(8.4, 9.4, 6.75, 7.5, 8.6, 9.5, 'metal', 0xa8aaaa);

  // ---------- back and courtyard faces ----------
  for (const y of [1.0, 4.3]) {
    ventana('fondo', 0.8, 3.2, y, y + 1.5, 11.8, {vidrio: DARK, marco: FR, nx: 2, ny: 1});
    for (let i = 0; i < 3; i++) {
      const z = 12.6 + i * 2.4;
      ventana('izq', z, z + 1.6, y, y + 1.5, 3.9, {vidrio: DARK, marco: FR, nx: 2, ny: 1});
    }
    ventana('fondo', 4.7, 7.0, y, y + 1.5, 19.7, {vidrio: DARK, marco: FR, nx: 2, ny: 1});
  }
  ventana('fondo', 8.3, 10.4, 4.3, 5.8, 19.7, {vidrio: DARK, marco: FR, nx: 2, ny: 1});
  pano('fondo', 8.2, 9.1, 0, 2.2, 21.72 - 0.03, 'metal', 0x8a8d8e);
  ventana('fondo', 9.4, 10.5, 1.1, 2.3, 21.64, {vidrio: DARK, marco: FR, saliente: 0.06});
}
