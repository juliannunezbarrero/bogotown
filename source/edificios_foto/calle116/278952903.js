export const medidas = { ancho: 19.1, fondo: 32.3, alto: 17.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 19.1;
  const blanco = 0xe4e5e3, blanco2 = 0xd2d5d6, gris = 0x8d9091, oscuro = 0x4a4d50;
  const brick = 0x9a5a42, brick2 = 0x7f4836, conc = 0xa9a49a, rosa = 0xc79c88;
  const vid = 0x34424c, marco = 0x33373a, marcoB = 0xc9cccc;
  const op = (nx, ny, m) => ({ vidrio: vid, marco: m === undefined ? marco : m, nx: nx, ny: ny });

  // ---------- Main volumes: three bays stepping forward to the right ----------
  const y1 = 3.7, yT = 11.5, zB = 26;
  const bays = [[0, 5.5, 2.4], [5.5, 11, 1.2], [11, W, 0]];
  caja(0, W, 0, 0.9, 2.2, zB, 'concreto', conc);
  caja(0, W, 0.9, y1, 3.5, zB, 'ladrillo', brick2);
  for (const [a, b, z] of bays) {
    caja(a, b, y1, yT, z, zB, 'liso', blanco);
    cuad([a, y1, z], [b, y1, z], [b, y1, 3.5], [a, y1, 3.5], 'liso', blanco2);
    // shadow joint above the white band
    caja(a, b, 4.42, 4.5, z - 0.04, z + 0.05, 'liso', gris);
  }
  // Lower rear body with a corner notch
  caja(4.2, W, 0, 8.9, zB, 32.2, 'liso', blanco2);
  techo(4.3, W - 0.1, zB, 32.1, 8.93, 'concreto', gris);
  caja(4.2, W, 8.9, 9.4, 32.05, 32.2, 'liso', blanco2);
  caja(4.2, 4.35, 8.9, 9.4, zB, 32.05, 'liso', blanco2);
  caja(W - 0.15, W, 8.9, 9.4, zB, 32.05, 'liso', blanco2);

  // ---------- Typical floors ----------
  for (let f = 0; f < 3; f++) {
    const y = 3.7 + f * 2.6;
    const s = y + 0.95, t = y + 2.3;
    ventana('frente', 0.6, 2.6, s, t, 2.4, op(2, 1));
    ventana('frente', 3.2, 5.0, s, t, 2.4, op(2, 1));
    ventana('frente', 6.0, 8.0, s, t, 1.2, op(2, 1));
    ventana('frente', 8.6, 10.5, s, t, 1.2, op(2, 1));
    ventana('frente', 11.35, 13.3, s, t, 0, op(2, 1));
    ventana('frente', 14.4, 16.5, s, t, 0, op(2, 1));
    // windows on the returns of the steps
    ventana('izq', 0.2, 1.0, s, t, 11, op(1, 1));
    ventana('izq', 1.4, 2.2, s, t, 5.5, op(1, 1));
    // sills
    caja(0.5, 5.1, s - 0.12, s - 0.03, 2.32, 2.45, 'liso', blanco2);
    caja(5.9, 10.6, s - 0.12, s - 0.03, 1.12, 1.25, 'liso', blanco2);
    caja(11.25, 13.4, s - 0.12, s - 0.03, -0.08, 0.05, 'liso', blanco2);
    caja(14.3, 16.6, s - 0.12, s - 0.03, -0.08, 0.05, 'liso', blanco2);
  }
  // Blank projecting pier at the right end
  caja(17.5, W, y1, 12.6, -0.25, 0.3, 'liso', blanco);

  // ---------- Set-back attic, left ----------
  const zA = 3.1, yA = 13.7;
  caja(0, 11, yT, yA, zA, zB, 'liso', blanco);
  caja(0, 5.5, yT, 11.95, 2.4, 2.55, 'liso', blanco);
  caja(5.5, 11, yT, 11.95, 1.2, 1.35, 'liso', blanco);
  caja(5.5, 5.65, yT, 11.95, 1.35, 2.55, 'liso', blanco);
  techo(5.65, 11, 1.35, zA, 11.53, 'concreto', gris);
  ventana('frente', 0.4, 5.2, 11.95, 13.3, zA, op(4, 1));
  ventana('frente', 7.1, 8.7, 11.95, 13.3, zA, op(2, 1));
  ventana('frente', 9.0, 10.8, 11.95, 13.3, zA, op(2, 1));
  caja(0, 11, yA, yA + 0.18, zA - 0.35, zA + 0.3, 'liso', blanco2);
  techo(0.1, 10.9, zA + 0.3, zB - 0.1, yA + 0.03, 'concreto', gris);
  // Brick chimney in front of the attic
  caja(5.6, 6.8, yT, 14.4, 1.6, 3.2, 'ladrillo', brick);
  caja(5.52, 6.88, 14.4, 14.55, 1.52, 3.28, 'concreto', 0x6d5147);

  // ---------- Right attic: slanted glazing and sloping sheet roof ----------
  const zR = 9.5;
  caja(11, W, yT, 12.1, 0, 0.3, 'liso', blanco);
  inclinado(11.2, 17.5, 12.1, 0.3, 13.2, 2.6, 'vidrio', 0x52646f);
  inclinado(17.5, W, 12.1, 0.3, 13.2, 2.6, 'liso', blanco);
  inclinado(11, 11.2, 12.1, 0.3, 13.2, 2.6, 'liso', blanco);
  for (let i = 0; i <= 5; i++) {
    const x = 11.2 + i * 1.24;
    inclinado(x, x + 0.08, 12.14, 0.3, 13.24, 2.6, 'metal', marcoB);
  }
  inclinado(11, W, 13.2, 2.6, 14.7, zR, 'metal', 0xc8cac7);
  for (let i = 1; i < 16; i++) {
    const x = 11 + i * 0.5;
    inclinado(x, x + 0.06, 13.23, 2.6, 14.73, zR, 'metal', 0xa9adab);
  }
  for (const x of [11, W]) {
    cuad([x, yT, 0.3], [x, yT, 2.6], [x, 13.2, 2.6], [x, 12.1, 0.3], 'liso', blanco);
    cuad([x, yT, 2.6], [x, yT, zR], [x, 14.7, zR], [x, 13.2, 2.6], 'liso', blanco);
  }
  // Sloping white edge parapet beside the right-hand neighbour
  cuad([W - 0.25, 12.1, 0.3], [W - 0.25, 13.1, 0.3], [W - 0.25, 15, zR], [W - 0.25, 14.6, zR], 'liso', blanco);
  cuad([W, 12.1, 0.3], [W, 13.1, 0.3], [W, 15, zR], [W, 14.6, zR], 'liso', blanco);
  cuad([W - 0.25, 13.1, 0.3], [W, 13.1, 0.3], [W, 15, zR], [W - 0.25, 15, zR], 'liso', blanco2);
  cuad([W - 0.25, 12.1, 0.3], [W, 12.1, 0.3], [W, 13.1, 0.3], [W - 0.25, 13.1, 0.3], 'liso', blanco);
  // Rear attic
  caja(11, W, yT, yA, zR, zB, 'liso', blanco);
  pano('fondo', 11, W, yA, 14.7, zR, 'liso', blanco2);
  techo(11.1, W - 0.1, zR, zB - 0.1, yA + 0.03, 'concreto', gris);

  // ---------- Roof objects ----------
  caja(7.2, 10.9, yA, 14.9, 9, 14, 'liso', oscuro);
  caja(7.05, 11.05, 14.9, 15.02, 8.85, 14.15, 'metal', 0x6b7073);
  ventana('frente', 7.7, 10.4, 13.95, 14.7, 9, op(3, 1));
  caja(2.5, 4.3, yA, 15.1, 16, 18, 'concreto', conc);
  caja(13.5, 16, yA, 15, 17, 20, 'liso', blanco2);
  // TV antenna
  caja(16, 16.07, 13.3, 17.25, 5, 5.07, 'metal', 0x55595c);
  caja(15.1, 16.95, 16.95, 17, 5, 5.05, 'metal', 0x55595c);
  caja(15.4, 16.65, 16.55, 16.6, 5, 5.05, 'metal', 0x55595c);
  for (let i = 0; i < 6; i++) {
    const x = 15.15 + i * 0.34;
    caja(x, x + 0.03, 16.94, 16.98, 4.7, 5.35, 'metal', 0x55595c);
  }

  // ---------- Recessed ground floor ----------
  const zG = 3.5;
  // left shopfront
  ventana('frente', 0.9, 5.1, 1.2, 3.4, zG, op(3, 1, marcoB));
  caja(0, 0.6, 0, y1, 2.45, zG, 'liso', blanco);
  caja(5.3, 6.2, 0, y1, 2.4, zG, 'ladrillo', brick);
  // central shopfront
  ventana('frente', 6.5, 8.0, 0.95, 3.35, zG, op(2, 1));
  ventana('frente', 8.2, 10.5, 1.25, 3.35, zG, op(3, 1));
  caja(10.8, 11.3, 0, y1, 1.25, zG, 'ladrillo', brick);
  // Drugstore
  ventana('frente', 11.6, 13.2, 0.95, 2.85, zG, op(2, 1, marcoB));
  ventana('frente', 13.4, 15.6, 0.95, 2.85, zG, op(2, 1, marcoB));
  for (let i = 0; i < 12; i++) {
    const x = 13.5 + i * 0.18;
    caja(x, x + 0.04, 0.9, 2.85, zG - 0.14, zG - 0.1, 'metal', 0xe2e2de);
  }
  for (const y of [0.95, 1.9, 2.78]) caja(13.45, 15.55, y, y + 0.05, zG - 0.15, zG, 'metal', 0xe2e2de);
  caja(11.5, 15.7, 2.92, 3.62, zG - 0.22, zG, 'liso', 0x23366f);
  aviso('frente', 12.35, 15.65, 3.12, 3.6, zG - 0.24, 'OLIMPICA', { fondo: 0xf0f0ee, tinta: 0x23366f });
  aviso('frente', 12.35, 15.65, 2.93, 3.12, zG - 0.24, 'DROGUERIA', { fondo: 0x23366f, tinta: 0xffffff });
  pano('frente', 11.55, 12.3, 2.95, 3.6, zG - 0.24, 'liso', 0xc92a2c);
  pano('frente', 11.75, 12.1, 3.12, 3.43, zG - 0.25, 'liso', 0xffffff);
  // Residential entrance on the right
  caja(15.75, 16.05, 0.9, y1, 2.7, zG, 'liso', blanco2);
  ventana('frente', 16.2, 18.3, 0.95, 3.4, zG, op(3, 1));
  caja(18.6, W, 0, y1, 0.1, zG, 'ladrillo', brick);

  // Stairs
  const n = 5;
  for (let i = 0; i < n; i++) {
    const h = 0.18 * (i + 1);
    caja(6.5, 9.0, 0, h, 0.5 + i * 0.34, 2.25, 'concreto', 0xb9b3a4);
    caja(15.3, 17.7, 0, h, 0.5 + i * 0.34, 2.25, 'concreto', 0xb9b3a4);
  }
  for (const x of [6.3, 9.0, 15.1]) {
    cuad([x, 0, 0.4], [x, 0, 2.25], [x, 1.15, 2.25], [x, 0.3, 0.4], 'liso', 0xcac3b4);
    cuad([x + 0.2, 0, 0.4], [x + 0.2, 0, 2.25], [x + 0.2, 1.15, 2.25], [x + 0.2, 0.3, 0.4], 'liso', 0xcac3b4);
    cuad([x, 0.3, 0.4], [x + 0.2, 0.3, 0.4], [x + 0.2, 1.15, 2.25], [x, 1.15, 2.25], 'liso', 0xcac3b4);
    cuad([x, 0, 0.4], [x + 0.2, 0, 0.4], [x + 0.2, 0.3, 0.4], [x, 0.3, 0.4], 'liso', 0xcac3b4);
  }
  // Pinkish wall flanking the right stairs
  caja(17.7, 18.6, 0, 1.25, 0.1, 2.3, 'liso', rosa);
  caja(17.65, 18.6, 1.25, 1.33, 0.05, 2.35, 'concreto', 0xd0c6b6);
  // Brick planters and terrace railings
  caja(9.3, 10.7, 0, 1.2, 1.6, 2.25, 'ladrillo', brick);
  caja(11.5, 14.9, 0, 1.2, 1.6, 2.25, 'ladrillo', brick);
  baranda('frente', 0.7, 5.2, 0.9, 2.3, { alto: 0.9, color: 0x3a3d40, cada: 0.3 });

  // ---------- Back facade ----------
  for (let f = 0; f < 3; f++) {
    const y = 0.9 + f * 2.7;
    rejilla(4.7, 18.6, y, y + 1.45, 4, 1, (a, b, c, d) => {
      ventana('fondo', a, b, c, d, 32.2, op(2, 1));
    }, { margenX: 0.6, margenY: 0 });
  }
  rejilla(0.6, 18.5, 9.9, 11.2, 5, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, zB, op(2, 1));
  }, { margenX: 0.6, margenY: 0 });
  rejilla(0.6, 18.5, 12.1, 13.3, 5, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, zB, op(2, 1));
  }, { margenX: 0.6, margenY: 0 });
  // Windows onto the rear corner notch
  for (let f = 0; f < 3; f++) {
    const y = 0.9 + f * 2.7;
    ventana('fondo', 1.2, 3.2, y, y + 1.45, zB, op(2, 1));
    ventana('izq', 28, 30, y, y + 1.45, 4.2, op(2, 1));
  }
  // Party walls: slab lines
  for (const y of [6.3, 8.9, 11.5]) {
    pano('izq', 2.5, zB, y - 0.06, y + 0.06, -0.01 + 0.005, 'liso', gris);
    pano('der', 0.4, zB, y - 0.06, y + 0.06, W + 0.005, 'liso', gris);
  }
}
