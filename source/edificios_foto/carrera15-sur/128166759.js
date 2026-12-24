export const medidas = { ancho: 26.4, fondo: 12, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 26.4, D = 12, X = 15;
  const LAD = 0xa8714f, CREMA = 0xb99a78, NEGRO = 0x25272b, NEGRO2 = 0x34373c;
  const ORO = 0x9a8453, ORO2 = 0x85713f, BLANCO = 0xd8dad6, VID = 0x5d6b73, VOSC = 0x20272d;
  const ROJO = 0xb5242c, ROSA = 0xd9595c, GRIS = 0xa9adac;

  // ---------- LEFT VOLUME: two tall brick storeys ----------
  const HB = 8.7;
  caja(0, X, 0, HB, 0.3, D, 'ladrillo', LAD);
  techo(0.25, X, 0.55, D - 0.25, HB + 0.01, 'concreto', 0x77746e);
  // parapet
  caja(0, X, HB, HB + 0.5, 0.3, 0.55, 'ladrillo', LAD);
  caja(0, 0.25, HB, HB + 0.5, 0.55, D, 'ladrillo', LAD);
  caja(0.25, X, HB, HB + 0.5, D - 0.25, D, 'ladrillo', LAD);
  // stepped cornice
  caja(0, X, 7.9, 8.1, 0.1, 0.3, 'concreto', CREMA);
  caja(0, X, 8.75, 8.95, 0.05, 0.3, 'concreto', CREMA);
  caja(0, X, 8.95, 9.2, -0.1, 0.3, 'concreto', 0xc3a683);
  for (let i = 0; i < 25; i++) {
    const x = 0.2 + i * 0.6;
    caja(x, x + 0.2, 8.55, 8.75, 0.12, 0.3, 'concreto', CREMA);
  }
  // pilasters
  const pil = [[0, 0.8], [6.6, 7.2], [8.2, 8.8], [14.1, 15]];
  for (const [a, b] of pil) {
    caja(a, b, 0, 7.9, 0, 0.3, 'ladrillo', 0xb27c58);
    caja(a, b, 0, 0.7, -0.05, 0, 'concreto', 0x7d6a58);
    caja(a, b, 7.55, 7.9, -0.06, 0, 'concreto', CREMA);
    caja(a, b, 3.75, 3.95, -0.05, 0, 'concreto', CREMA);
  }

  // Left bay: MUY
  caja(0.8, 6.6, 6.0, 7.75, 0.08, 0.3, 'liso', ROSA);
  aviso('frente', 1.0, 6.4, 6.1, 7.65, 0.06, 'MUY', {fondo: ROSA, tinta: 0xffffff});
  ventana('frente', 0.8, 1.9, 3.9, 5.95, 0.3, {vidrio: VOSC, marco: 0x5a2523, ny: 2});
  ventana('frente', 5.5, 6.6, 3.9, 5.95, 0.3, {vidrio: VOSC, marco: 0x5a2523, ny: 2});
  caja(1.9, 5.5, 3.7, 5.95, 0.12, 0.3, 'liso', ROJO);
  aviso('frente', 2.1, 5.3, 4.9, 5.8, 0.1, 'COMBO MUY', {fondo: ROJO, tinta: 0xf3c64b});
  aviso('frente', 2.4, 5.0, 3.85, 4.8, 0.1, '$12.900', {fondo: 0xe0a92f, tinta: ROJO});
  // ground floor
  ventana('frente', 0.9, 2.9, 0.4, 2.8, 0.3, {vidrio: VOSC, marco: 0x1c1c1c, nx: 2});
  ventana('frente', 3.0, 4.6, 0, 2.8, 0.3, {vidrio: 0x2b3236, marco: 0x1c1c1c, nx: 2});
  ventana('frente', 4.7, 6.5, 0.4, 2.8, 0.3, {vidrio: VOSC, marco: 0x1c1c1c, nx: 2});
  caja(0.8, 6.6, 2.85, 3.5, 0.05, 0.3, 'liso', 0x242424);
  aviso('frente', 1.0, 6.4, 2.92, 3.42, 0.03, 'BURGER', {fondo: 0x242424, tinta: 0xf0ece0});
  inclinado(0.8, 6.6, 2.75, -1.2, 3.5, 0.05, 'liso', 0x2c2c2e);
  pano('frente', 0.8, 6.6, 2.5, 2.75, -1.2, 'liso', 0x1f1f21);

  // Middle strip: silver exhaust duct and side door
  ventana('frente', 7.25, 8.15, 0, 2.4, 0.3, {vidrio: VOSC, marco: 0x4a3a30});
  caja(7.4, 8.0, 2.7, 8.3, -0.35, 0.3, 'metal', GRIS);
  for (let i = 0; i < 6; i++) caja(7.35, 8.05, 3.1 + i * 0.9, 3.2 + i * 0.9, -0.4, 0.3, 'metal', 0x8d9292);
  caja(7.2, 8.2, 8.3, 9.3, -0.45, 0.3, 'metal', 0xb8bcba);
  caja(7.45, 7.95, 9.3, 9.9, -0.3, 0.2, 'metal', GRIS);
  caja(7.25, 8.15, 9.9, 10.05, -0.45, 0.35, 'metal', 0x8d9292);

  // Right bay: dark opening, round red logo, windows
  caja(8.8, 14.1, 5.7, 7.7, 0.15, 0.3, 'liso', 0x2b2524);
  const cx = 11.45, cy = 6.7, r = 0.88, N = 16;
  for (let i = 0; i < N; i += 2) {
    const q = k => [cx + r * Math.cos(k * 2 * Math.PI / N), cy + r * Math.sin(k * 2 * Math.PI / N), 0.12];
    cuad([cx, cy, 0.12], q(i), q(i + 1), q(i + 2), 'liso', 0xc8382c);
  }
  cuad([cx - 0.32, cy + 0.12, 0.09], [cx + 0.32, cy + 0.12, 0.09], [cx + 0.03, cy - 0.6, 0.09], [cx - 0.03, cy - 0.6, 0.09], 'liso', 0xe6bd80);
  caja(cx - 0.3, cx + 0.3, cy + 0.12, cy + 0.5, 0.08, 0.15, 'liso', 0xf3e6d8);
  ventana('frente', 8.9, 14.0, 3.95, 5.6, 0.3, {vidrio: VOSC, marco: 0x3a2f2b, nx: 4, ny: 2});
  baranda('frente', 8.8, 14.1, 3.7, 0.12, {alto: 0.8, color: 0x1d1d1d, cada: 0.25});
  caja(8.8, 14.1, 3.55, 3.7, 0, 0.3, 'concreto', 0x6d5a4b);
  ventana('frente', 8.9, 10.5, 0.4, 2.8, 0.3, {vidrio: VOSC, marco: 0x1c1c1c, nx: 2});
  ventana('frente', 10.6, 12.3, 0, 2.8, 0.3, {vidrio: 0x2b3236, marco: 0x1c1c1c, nx: 2});
  ventana('frente', 12.4, 14.0, 0.4, 2.8, 0.3, {vidrio: VOSC, marco: 0x1c1c1c, nx: 2});
  caja(8.8, 14.1, 2.85, 3.55, 0.08, 0.3, 'liso', 0x1f1f21);
  inclinado(8.8, 14.1, 2.7, -1.3, 3.5, 0.08, 'liso', 0x29292b);
  pano('frente', 8.8, 14.1, 2.45, 2.7, -1.3, 'liso', 0x1c1c1e);

  // Back of the brick volume
  rejilla(0.8, X - 0.6, 0.8, 8.0, 5, 2, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, D, {vidrio: VID, marco: 0x4a4038, nx: 2});
  }, {margenX: 0.7, margenY: 0.9});
  // Rooftop equipment
  caja(3, 4.6, HB, HB + 1.0, 7, 8.4, 'metal', 0x9a9d9b);
  caja(9.5, 10.7, HB, HB + 0.9, 8, 9.2, 'metal', 0x8f9391);

  // ---------- RIGHT VOLUME: black three-storey body ----------
  const HN = 9.5;
  caja(X, W, 0, HN, 0, D, 'liso', NEGRO);
  for (const y of [3.35, 6.4, 9.2]) caja(X, W, y, y + 0.22, -0.14, 0, 'liso', NEGRO2);
  for (const [a, b] of [[X, X + 0.45], [20.45, 20.95], [W - 0.45, W]])
    caja(a, b, 0, HN, -0.1, 0, 'liso', NEGRO2);
  const bays = [[X + 0.45, 20.45], [20.95, W - 0.45]];
  for (const [a, b] of bays) {
    for (const y of [3.95, 6.95]) {
      const x0 = a + 0.6, x1 = b - 0.6, y1 = y + 1.95;
      // heavy mouldings around each window
      caja(x0 - 0.2, x1 + 0.2, y1, y1 + 0.2, -0.16, 0, 'liso', 0x41454b);
      caja(x0 - 0.2, x1 + 0.2, y - 0.2, y, -0.2, 0, 'liso', 0x41454b);
      caja(x0 - 0.2, x0, y, y1, -0.13, 0, 'liso', 0x41454b);
      caja(x1, x1 + 0.2, y, y1, -0.13, 0, 'liso', 0x41454b);
      ventana('frente', x0, x1, y, y1, 0, {vidrio: 0x6b7680, marco: 0x15171a, nx: 3});
    }
  }
  // ground floor shopfronts
  ventana('frente', 15.6, 18.3, 0.35, 2.5, 0, {vidrio: VOSC, marco: 0x55585c, nx: 2});
  ventana('frente', 18.5, 20.3, 0, 2.5, 0, {vidrio: 0x2b3338, marco: 0x55585c, nx: 2});
  ventana('frente', 21.1, 22.7, 0, 2.5, 0, {vidrio: 0x2b3338, marco: 0x55585c, nx: 2});
  ventana('frente', 22.9, 25.8, 0.35, 2.5, 0, {vidrio: VOSC, marco: 0x55585c, nx: 2});
  caja(15.45, 20.45, 2.6, 3.35, -0.1, 0, 'liso', 0x151618);
  caja(20.95, 25.95, 2.6, 3.35, -0.1, 0, 'liso', 0x151618);
  aviso('frente', 15.9, 20.0, 2.68, 3.28, -0.12, 'TATTOO', {fondo: 0x151618, tinta: 0xf2f2f2});
  aviso('frente', 21.4, 25.5, 2.68, 3.28, -0.12, 'GALLERY', {fondo: 0x151618, tinta: 0xf2f2f2});
  // yellow and black vertical blade sign at the right corner
  caja(W - 0.3, W - 0.12, 3.6, 9.1, -0.95, 0, 'liso', 0x1b1b1b);
  for (let i = 0; i < 7; i++)
    pano('izq', -0.82, -0.2, 3.8 + i * 0.75, 4.3 + i * 0.75, W - 0.32, 'liso', 0xd8b43a);

  // right side and back of the black body
  for (let j = 0; j < 3; j++) {
    const y = [0.8, 3.95, 6.95][j];
    for (let i = 0; i < 3; i++) {
      const z = 1.1 + i * 3.7;
      ventana('der', z, z + 2.4, y, y + 1.8, W, {vidrio: 0x59646d, marco: 0x41454b, nx: 2, saliente: 0});
      ventana('fondo', X + 0.9 + i * 3.6, X + 3.2 + i * 3.6, y, y + 1.8, D, {vidrio: 0x59646d, marco: 0x41454b, nx: 2, saliente: 0});
    }
  }

  // ---------- TOP: gold band and glazed terrace ----------
  caja(X, W, HN, 11.2, 0, D, 'liso', ORO);
  caja(X, W, 9.5, 9.62, -0.12, 0, 'metal', ORO2);
  caja(X, W, 11.1, 11.25, -0.08, 0.15, 'metal', ORO2);
  aviso('frente', 17.6, 24.0, 9.85, 10.9, -0.03, 'EXOTICA', {fondo: ORO, tinta: 0xf0e6c4});

  const gx0 = X + 0.15, gx1 = W - 0.15, gz0 = 0.15, gz1 = D - 0.15, HT = 14.3;
  caja(gx0, gx1, 11.2, HT, gz0, gz1, 'vidrio', 0x8d9ca3);
  // corner posts
  for (const x of [X, W - 0.2]) for (const z of [0, D - 0.2])
    caja(x, x + 0.2, 11.2, HT, z, z + 0.2, 'metal', BLANCO);
  // front and back glazing
  rejilla(X + 0.2, W - 0.2, 11.25, HT, 4, 2, (a, b, c, d) => {
    ventana('frente', a, b, c, d, gz0, {vidrio: 0x9aa9b0, marco: BLANCO, grosor: 0.06});
    ventana('fondo', a, b, c, d, gz1, {vidrio: 0x87969d, marco: BLANCO, grosor: 0.06});
  }, {margenX: 0, margenY: 0});
  // white and red diagonal structure seen behind the front glazing
  cuad([20.7, 11.3, 0.07], [20.85, 11.3, 0.07], [23.4, 14.2, 0.07], [23.25, 14.2, 0.07], 'metal', BLANCO);
  cuad([19.0, 11.35, 0.07], [19.6, 11.35, 0.07], [21.1, 12.6, 0.07], [20.8, 12.75, 0.07], 'liso', 0xb8404a);

  // left and right sides: lower windows, gold louvred band, clerestory
  for (const [cara, p, x0, x1, pl] of [['izq', gx0, X, gx0, X - 0.02], ['der', gx1, gx1, W, W]]) {
    caja(x0, x1, 12.15, 13.05, 0.2, D - 0.2, 'liso', ORO);
    if (cara === 'izq') {
      pano(cara, 0.8, D - 0.8, 12.4, 12.82, pl, 'liso', 0x3b382f);
      for (let i = 1; i < 4; i++)
        pano(cara, 0.8, D - 0.8, 12.4 + i * 0.1, 12.43 + i * 0.1, pl - 0.01, 'metal', ORO2);
    }
    for (let i = 0; i < 4; i++) {
      const a = 0.3 + i * 2.85;
      ventana(cara, a, a + 2.75, 11.25, 12.12, p, {vidrio: 0x5b6a72, marco: BLANCO, nx: 2});
      ventana(cara, a, a + 2.75, 13.08, 14.27, p, {vidrio: 0x9aa9b0, marco: BLANCO});
    }
  }
  // flat roof with thin dark edge
  caja(X, W, HT, 14.52, -0.1, D, 'metal', 0x3c3f41);
  caja(X + 0.4, W - 0.4, 14.52, 14.6, 0.4, D - 0.4, 'metal', 0x8b9092);
}
