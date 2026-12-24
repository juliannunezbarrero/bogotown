export const medidas = { ancho: 10.5, fondo: 26.3, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa39d92, GRISO = 0x77746e, ACERO = 0x9aa0a3, VID = 0x7d9196, VOSC = 0x3d4a4d;
  const AMA = 0xf5cf1d, ROJO = 0xc9252b, NEGRO = 0x1d1c1e, PIEL = 0xd9a184, BLANCO = 0xece9e2;
  const MURO = 0xb9b4a9;

  // ---------- massing ----------
  caja(0.3, 7.7, 0, 4.12, 1.6, 9, 'concreto', GRIS);          // recessed ground floor
  caja(0.5, 7.7, 4.1, 12.2, 0.62, 9, 'liso', 0x8b9294);       // glazed upper volume
  caja(7.7, 8.7, 0, 12.2, 2.8, 9, 'liso', 0x9a9a95);          // set back strip on the right
  caja(0, 8.7, 0, 11.4, 9, 26.3, 'concreto', MURO);           // rear body
  caja(8.7, 10.5, 0, 11.4, 10.5, 26.3, 'concreto', MURO);     // wider rear part
  cuad([8.7, 0, 2.8], [9.0, 0, 10.5], [9.0, 11.4, 10.5], [8.7, 11.4, 2.8], 'concreto', MURO);
  cuad([8.7, 11.4, 2.8], [9.0, 11.4, 10.5], [8.7, 11.4, 10.5], [8.7, 11.4, 6.6], 'concreto', GRISO);

  // ---------- canopy slab ----------
  caja(0.3, 7.7, 4.1, 4.5, 0, 1.7, 'concreto', 0xa8a197);
  caja(0.3, 7.7, 4.46, 4.53, 0, 0.62, 'liso', 0x8c877e);
  for (const x of [1.9, 4.6, 6.9]) caja(x - 0.11, x + 0.11, 4.07, 4.11, 0.38, 0.6, 'metal', 0x4a4038);

  // ---------- ground floor: billboard block ----------
  caja(0.3, 3.2, 0, 4.12, 0.9, 1.65, 'concreto', GRIS);
  caja(0.25, 3.25, 0, 0.56, 0.78, 1.65, 'liso', 0x24262a);
  caja(0.22, 3.25, 0.56, 0.74, 0.7, 1.65, 'concreto', 0xa09a8f);
  caja(3.2, 3.85, 0, 4.12, 0.72, 1.65, 'concreto', 0xa59e92);
  caja(0.33, 3.17, 0.78, 4.06, 0.86, 0.92, 'metal', 0x55585a);
  pano('frente', 0.37, 3.13, 0.82, 4.02, 0.85, 'liso', AMA);
  pano('frente', 0.37, 3.13, 0.82, 1.35, 0.843, 'liso', 0xd8432a);
  pano('frente', 0.37, 1.3, 1.35, 1.75, 0.843, 'liso', 0xf0932a);
  // woman: red sweater, hair, face, glasses, open mouth
  const zf = 0.836;
  const q = (a, b, c, d, z, col) => cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', col);
  q([1.2, 1.2], [3.13, 1.2], [3.13, 2.55], [1.75, 2.35], zf, ROJO);
  q([2.05, 2.7], [3.05, 2.6], [3.1, 3.7], [2.15, 3.75], zf, 0x3a211b);
  q([2.15, 3.75], [3.1, 3.7], [2.85, 3.99], [2.4, 3.99], zf, 0x3a211b);
  q([2.35, 2.3], [2.9, 2.3], [2.9, 2.75], [2.35, 2.75], 0.829, 0xc98d70);
  q([2.3, 2.6], [2.85, 2.5], [3.06, 3.0], [2.16, 3.05], 0.822, PIEL);
  q([2.16, 3.05], [3.06, 3.0], [2.96, 3.7], [2.28, 3.75], 0.822, PIEL);
  q([2.4, 2.68], [2.78, 2.64], [2.86, 2.95], [2.38, 2.98], 0.815, 0xb3202c);
  q([2.45, 2.88], [2.8, 2.86], [2.82, 2.93], [2.42, 2.95], 0.808, 0xffffff);
  for (const gx of [2.22, 2.66]) {
    q([gx, 3.2], [gx + 0.36, 3.18], [gx + 0.38, 3.45], [gx - 0.02, 3.47], 0.815, 0xc4323a);
    q([gx + 0.05, 3.25], [gx + 0.31, 3.23], [gx + 0.32, 3.4], [gx + 0.04, 3.42], 0.808, 0xe0b49c);
    q([gx + 0.13, 3.29], [gx + 0.22, 3.29], [gx + 0.22, 3.36], [gx + 0.13, 3.36], 0.801, 0x33231d);
  }
  // logo and texts
  aviso('frente', 0.98, 1.42, 3.76, 3.9, 0.83, 'HOME', {fondo: AMA, tinta: 0x26305f});
  pano('frente', 1.02, 1.38, 3.4, 3.75, 0.83, 'liso', 0x27408f);
  pano('frente', 1.08, 1.32, 3.46, 3.69, 0.823, 'liso', 0xffffff);
  q([1.1, 3.48], [1.3, 3.48], [1.24, 3.67], [1.16, 3.67], 0.816, ROJO);
  aviso('frente', 0.96, 1.44, 3.24, 3.38, 0.83, 'SENTRY', {fondo: AMA, tinta: 0x26305f});
  aviso('frente', 0.45, 2.08, 2.8, 3.17, 0.815, 'LIQUIDACIÓN', {fondo: AMA, tinta: ROJO});
  aviso('frente', 0.58, 2.02, 2.42, 2.8, 0.815, 'de LOCURA', {fondo: AMA, tinta: ROJO});
  aviso('frente', 0.55, 1.95, 2.14, 2.37, 0.815, 'PRECIOS IMBATIBLES!!', {fondo: NEGRO, tinta: 0xffe22e});
  aviso('frente', 0.42, 1.6, 1.42, 1.8, 0.815, '$130 MILLONES', {fondo: 0xffffff, tinta: 0xd0287a});
  pano('frente', 1.72, 2.2, 1.22, 1.78, 0.815, 'liso', 0xffffff);
  rejilla(1.8, 2.12, 1.35, 1.7, 5, 5, (a0, a1, y0, y1, i, j) => {
    if ((i * 3 + j * 2 + i * j) % 3 !== 1) pano('frente', a0, a1, y0, y1, 0.808, 'liso', 0x222222);
  });
  q([2.3, 1.6], [2.9, 1.66], [2.86, 2.05], [2.26, 1.98], 0.808, 0x1c1c20);
  aviso('frente', 2.27, 3.08, 1.2, 1.52, 0.815, '¡AHORA! APP DAVIVIENDA', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 0.45, 3.05, 0.88, 1.08, 0.815, 'www.homesentry.co | Precios Bajos, Precios Sentry', {fondo: 0xc93a2a, tinta: 0xffffff});
  for (const s of [[0.58, 3.72], [0.75, 3.38], [1.72, 3.75], [1.85, 3.4], [2.98, 2.2]]) {
    q([s[0], s[1] - 0.09], [s[0] + 0.07, s[1]], [s[0], s[1] + 0.09], [s[0] - 0.07, s[1]], 0.815, 0xf08a24);
  }

  // ---------- entrance ----------
  caja(3.85, 7.7, 2.98, 4.12, 1.0, 1.65, 'liso', 0x6d6a64);
  const deg = [0xf6c62f, 0xf3b22d, 0xef9c2b, 0xe9842a, 0xe26d2a, 0xdb5a2a, 0xd44a2a, 0xcd3d29];
  for (let i = 0; i < 8; i++) pano('frente', 3.88, 7.67, 3.03 + i * 0.13, 3.16 + i * 0.13, 0.98, 'liso', deg[i]);
  aviso('frente', 4.3, 7.25, 3.27, 3.9, 0.96, 'Entrada', {fondo: 0xe4722a, tinta: 0xf4f1ea});
  for (const x of [3.95, 5.78, 7.6]) for (const y of [3.09, 4.02])
    caja(x - 0.02, x + 0.02, y - 0.02, y + 0.02, 0.95, 1.0, 'metal', 0x5a4a40);
  caja(3.85, 7.7, 2.86, 2.98, 1.15, 1.65, 'metal', 0xc3c6c6);
  caja(3.85, 7.7, 0, 0.09, 1.25, 1.65, 'metal', 0xb9bcbb);
  ventana('frente', 3.9, 5.78, 0.09, 2.86, 1.42, {vidrio: VOSC, marco: ACERO, grosor: 0.05});
  ventana('frente', 5.78, 7.66, 0.09, 2.86, 1.42, {vidrio: VOSC, marco: ACERO, grosor: 0.05});
  caja(3.85, 7.7, 0.09, 2.86, 1.43, 1.65, 'liso', 0x3a4042);
  for (let i = 0; i < 74; i++) {
    const x = 3.98 + i * 0.049;
    pano('frente', x, x + 0.02, 1.1, 1.36 + (i % 3) * 0.03, 1.395, 'liso', 0xc9cfcd);
  }
  aviso('frente', 4.12, 5.2, 0.6, 1.0, 1.39, 'Bienvenidos', {fondo: 0x27345e, tinta: 0xdfe3ea});
  pano('frente', 5.27, 5.66, 0.55, 1.05, 1.39, 'liso', 0x2b62a8);
  pano('frente', 5.33, 5.6, 0.62, 0.88, 1.383, 'liso', ROJO);
  aviso('frente', 5.4, 5.73, 1.46, 1.73, 1.36, '8:00 am 9:00 pm', {fondo: 0xe2474a, tinta: 0xffffff});
  aviso('frente', 5.83, 6.33, 1.46, 1.75, 1.36, 'ENTRADA CLIENTES', {fondo: 0xd9b52c, tinta: 0xffffff});
  aviso('frente', 5.95, 6.75, 2.42, 2.54, 1.36, 'www.homesentry.co', {fondo: 0x34474a, tinta: 0xe5e8e6});
  for (let i = 0; i < 3; i++) {
    const x = 6.02 + i * 0.32;
    q([x, 2.08], [x + 0.11, 2.2], [x, 2.32], [x - 0.11, 2.2], 1.36, 0xaeb8b6);
  }
  pano('frente', 7.15, 7.58, 1.72, 2.08, 1.36, 'liso', 0xb9cdd6);

  // ---------- upper glass curtain wall ----------
  const xs = [0.5, 2.3, 4.1, 5.9, 7.7], ys = [4.53, 5.2, 7.1, 9.0, 10.9, 12.2];
  for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) {
    ventana('frente', xs[i], xs[i + 1], ys[j], ys[j + 1], 0.61,
      {vidrio: j === 0 ? 0xa3a7a5 : VID, marco: 0x7f878a, grosor: 0.025, saliente: 0.05});
  }
  // steel posts and spider fittings
  for (let i = 0; i < 5; i++) {
    const x = Math.min(Math.max(xs[i], 0.55), 7.65);
    caja(x - 0.035, x + 0.035, 4.5, 12.2, 0.53, 0.63, 'metal', 0x9ba2a5);
    for (let j = 1; j < 5; j++) for (const d of [-0.1, 0.1]) {
      if (x + d < 0.5 || x + d > 7.7) continue;
      caja(x + d - 0.03, x + d + 0.03, ys[j] - 0.03, ys[j] + 0.03, 0.51, 0.62, 'metal', 0x4c5052);
    }
  }
  // floor slab seen behind the glass
  for (let i = 0; i < 4; i++) pano('frente', xs[i] + 0.06, xs[i + 1] - 0.06, 8.72, 8.95, 0.59, 'liso', 0x737b7e);

  // posters and stock against the glass
  const cartel = (a0, a1, y0, y1) => {
    const w = a1 - a0, h = y1 - y0, c = (a0 + a1) / 2;
    pano('frente', a0, a1, y0, y1, 0.585, 'liso', 0xe3c33a);
    q([a0, y0], [a1, y0], [a1 - w * 0.08, y0 + h * 0.38], [a0 + w * 0.08, y0 + h * 0.38], 0.578, 0xb8353a);
    q([c - w * 0.17, y0 + h * 0.36], [c + w * 0.17, y0 + h * 0.36], [c + w * 0.2, y0 + h * 0.6], [c - w * 0.2, y0 + h * 0.6], 0.571, 0x4a2f28);
    q([c - w * 0.1, y0 + h * 0.33], [c + w * 0.1, y0 + h * 0.33], [c + w * 0.14, y0 + h * 0.54], [c - w * 0.14, y0 + h * 0.54], 0.564, 0xc99a82);
    pano('frente', c - w * 0.15, c + w * 0.15, y0 + h * 0.46, y0 + h * 0.5, 0.557, 'liso', 0xa8303a);
    aviso('frente', a0 + w * 0.06, a1 - w * 0.06, y0 + h * 0.76, y0 + h * 0.94, 0.57, 'LIQUIDACIÓN de LOCURA', {fondo: 0xe3c33a, tinta: 0xbd3035});
    aviso('frente', a0 + w * 0.08, a1 - w * 0.08, y0 + h * 0.65, y0 + h * 0.74, 0.57, 'PRECIOS IMBATIBLES!!', {fondo: 0x2c2b2c, tinta: 0xf0dc3c});
    aviso('frente', a0 + w * 0.05, a1 - w * 0.05, y0 + h * 0.04, y0 + h * 0.19, 0.55, '$130 MILLONES', {fondo: 0xd9c9c9, tinta: 0xb83268});
  };
  cartel(4.2, 5.05, 5.3, 7.0);
  cartel(6.05, 7.55, 5.3, 7.9);
  aviso('frente', 2.75, 4.0, 7.2, 8.1, 0.58, 'LIQUIDACIÓN de LOCURA', {fondo: 0xe0c03a, tinta: 0xbd3035});
  aviso('frente', 4.2, 5.8, 7.75, 8.55, 0.58, 'PRECIOS IMBATIBLES!!', {fondo: 0xd9a03a, tinta: 0x2a2726});
  aviso('frente', 6.05, 7.55, 8.0, 8.65, 0.58, 'LIQUIDACIÓN de LOCURA', {fondo: 0xe3bd38, tinta: 0xbd3035});
  aviso('frente', 0.85, 2.2, 5.72, 6.15, 0.58, 'LIQUIDACIÓN de LOCURA', {fondo: 0xe0c03a, tinta: 0xbd3035});
  pano('frente', 1.05, 2.0, 5.25, 5.7, 0.58, 'liso', 0xc9d0d2);
  rejilla(1.2, 2.1, 6.2, 7.0, 3, 2, (a0, a1, y0, y1) =>
    pano('frente', a0, a1, y0, y1, 0.58, 'liso', 0xc3c8c4), {margenX: 0.03, margenY: 0.03});
  rejilla(5.12, 5.82, 5.3, 7.0, 1, 4, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.58, 'liso', 0xc6c3bb);
    pano('frente', a0 + 0.07, a1 - 0.07, y0 + 0.07, y1 - 0.07, 0.572, 'liso', 0x928f88);
  }, {margenX: 0.02, margenY: 0.03});

  // ---------- setback strip on the right ----------
  ventana('frente', 7.76, 8.64, 0.1, 2.9, 2.79, {vidrio: VOSC, marco: ACERO, grosor: 0.05});
  pano('frente', 7.76, 8.64, 3.0, 4.1, 2.78, 'liso', 0x55534f);
  for (let j = 0; j < 5; j++)
    ventana('frente', 7.72, 8.68, ys[j], ys[j + 1], 2.79, {vidrio: j === 0 ? 0xa3a7a5 : VID, marco: 0x7f878a, grosor: 0.03});
  for (let j = 0; j < 5; j++)
    ventana('der', 0.68, 2.75, ys[j], ys[j + 1], 7.71, {vidrio: VID, marco: 0x7f878a, grosor: 0.03, saliente: 0.04});

  // ---------- left side: glass and external steel ladder frame ----------
  for (let j = 0; j < 5; j++) for (let i = 0; i < 4; i++) {
    const z0 = 0.66 + i * 2.08;
    ventana('izq', z0, z0 + 2.08, ys[j], ys[j + 1], 0.49,
      {vidrio: j === 0 ? 0xa3a7a5 : 0x8ea3a6, marco: 0x7f878a, grosor: 0.03, saliente: 0.04});
  }
  pano('izq', 0.7, 8.95, 8.72, 8.95, 0.46, 'liso', 0x737b7e);
  for (let i = 0; i < 5; i++) {
    const z = 0.64 + i * 2.06;
    caja(0.02, 0.12, 3.9, 12.3, z, z + 0.1, 'metal', 0x8d9598);
    for (let y = 4.6; y < 12.3; y += 1.26) caja(0.1, 0.52, y, y + 0.06, z + 0.02, z + 0.08, 'metal', 0x8d9598);
  }
  for (let y = 3.97; y < 12.3; y += 0.63) caja(0.03, 0.09, y, y + 0.06, 0.64, 9.02, 'metal', 0x969ea1);
  caja(0.24, 0.32, 0, 0.56, 1.6, 9, 'liso', 0x24262a);
  for (let i = 0; i < 3; i++)
    ventana('izq', 2.2 + i * 2.25, 4.1 + i * 2.25, 0.9, 3.5, 0.3, {vidrio: VOSC, marco: ACERO, nx: 2});

  // ---------- rear body: left side, back, party wall ----------
  caja(0, 0.05, 0, 0.5, 9, 26.3, 'liso', 0x3a3b3d);
  for (let i = 0; i < 5; i++) {
    const z0 = 9.8 + i * 3.3;
    for (const y of [5.6, 9.0]) ventana('izq', z0, z0 + 2.3, y, y + 1.4, 0.07, {vidrio: VID, marco: 0x6f7678, nx: 3, saliente: 0.05});
  }
  for (const y of [4.2, 7.9]) pano('izq', 9.02, 26.28, y, y + 0.22, 0.02, 'concreto', 0x9c968b);
  for (let i = 0; i < 3; i++) {
    const x0 = 0.9 + i * 3.2;
    for (const y of [5.6, 9.0]) ventana('fondo', x0, x0 + 2.2, y, y + 1.3, 26.23, {vidrio: VID, marco: 0x6f7678, nx: 2, saliente: 0.05});
    for (const y of [5.6, 9.0]) pano('fondo', x0, x0 + 2.2, y, y + 1.3, 26.3, 'vidrio', VID);
  }
  pano('fondo', 1.0, 3.8, 0, 3.0, 26.3, 'metal', 0x7d8184);
  pano('fondo', 5.0, 6.0, 0, 2.2, 26.3, 'metal', 0x5c6063);

  // ---------- roofs ----------
  techo(0.5, 7.7, 0.62, 9, 12.21, 'concreto', GRISO);
  techo(7.7, 8.7, 2.8, 9, 12.21, 'concreto', GRISO);
  caja(0.5, 7.7, 12.2, 12.5, 0.55, 0.72, 'metal', 0x8f9698);
  caja(0.5, 0.65, 12.2, 12.5, 0.72, 9, 'metal', 0x8f9698);
  caja(7.55, 7.7, 12.2, 12.5, 0.72, 2.8, 'metal', 0x8f9698);
  caja(7.55, 8.7, 12.2, 12.5, 2.8, 2.95, 'metal', 0x8f9698);
  caja(8.55, 8.7, 12.2, 12.5, 2.95, 9, 'metal', 0x8f9698);
  caja(0.5, 8.7, 12.2, 12.5, 8.85, 9, 'concreto', MURO);
  techo(0, 8.7, 9, 26.3, 11.41, 'concreto', GRISO);
  techo(8.7, 10.5, 10.5, 26.3, 11.41, 'concreto', GRISO);
  caja(0, 0.18, 11.4, 11.85, 9, 26.3, 'concreto', MURO);
  caja(0.18, 10.5, 11.4, 11.85, 26.12, 26.3, 'concreto', MURO);
  caja(10.32, 10.5, 11.4, 11.85, 10.5, 26.12, 'concreto', MURO);
  caja(8.7, 10.32, 11.4, 11.85, 10.5, 10.68, 'concreto', MURO);
  caja(5.6, 8.2, 11.4, 12.6, 19.5, 23, 'concreto', 0xa8a397);
  caja(2, 3.5, 11.4, 12.4, 13, 14.6, 'metal', 0xa7adaf);
  caja(2, 3.5, 11.4, 12.4, 15.4, 17, 'metal', 0xa7adaf);
}
