export const medidas = { ancho: 21.5, fondo: 25.6, alto: 6.5 }; // metres: x extent, z extent, total height
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e6e2, NEGRO = 0x26262a, CAFE = 0x43302b, ROSA = 0xd3b3a8;
  const CREMA = 0xd8caa5, GRIS = 0xa9afb5, TELA = 0xaab4b6, TELA2 = 0xb7b8b3, VID = 0x8fa3a8;
  const ROJO = 0xd02a2c, TINTA = 0x17171a, LONA = 0xeeeeec, AMAR = 0xc9b41f;

  // ---------- LEFT: single-storey dark pavilion ----------
  const PX0 = 3.12, PX1 = 12.3, PZ = 0.25;
  caja(PX0, PX1, 0, 3.3, PZ, 8.0, 'liso', 0x3a2f2d);
  caja(3.02, PX1, 3.3, 3.42, -0.3, 8.0, 'metal', 0x2e2624);
  // plinth and lower panels
  caja(PX0, 10.6, 0, 0.5, PZ - 0.14, PZ, 'concreto', NEGRO);
  caja(PX0, 10.6, 0.5, 1.18, PZ - 0.06, PZ, 'liso', 0x352d2d);
  const nP = 4, pw = (10.6 - PX0) / nP;
  for (let i = 0; i < nP; i++) {
    const a = PX0 + i * pw, b = a + pw;
    ventana('frente', a + 0.04, b - 0.04, 1.2, 2.2, PZ, {vidrio: TELA2, marco: CAFE, grosor: 0.07});
    ventana('frente', a + 0.04, b - 0.04, 2.24, 3.26, PZ, {vidrio: 0x9c9b97, marco: CAFE, grosor: 0.07});
    caja(a, a + 0.09, 0.5, 3.3, PZ - 0.1, PZ, 'metal', CAFE);
  }
  // glazed door at the right end
  caja(10.55, 10.65, 0, 3.3, PZ - 0.1, PZ, 'metal', CAFE);
  ventana('frente', 10.68, 11.45, 0.05, 2.3, PZ, {vidrio: 0x77736f, marco: CAFE, grosor: 0.1, ny: 3});
  ventana('frente', 11.48, 12.25, 0.05, 2.3, PZ, {vidrio: 0x77736f, marco: CAFE, grosor: 0.1, ny: 3});
  // hanging banner
  caja(3.75, 12.1, 2.42, 3.26, PZ - 0.2, PZ, 'liso', LONA);
  aviso('frente', 3.85, 6.05, 2.83, 3.22, PZ - 0.22, 'SE VENDE', {fondo: LONA, tinta: ROJO});
  aviso('frente', 3.85, 6.05, 2.46, 2.83, PZ - 0.22, 'FRENTE 36 MTS', {fondo: LONA, tinta: TINTA});
  aviso('frente', 6.15, 12.0, 2.5, 3.18, PZ - 0.22, '310 6791743 - 313 2114812', {fondo: LONA, tinta: TINTA});
  // left side of the pavilion
  for (let i = 0; i < 3; i++) {
    const a = 0.35 + i * 1.7;
    ventana('izq', a, a + 1.62, 1.2, 2.2, PX0, {vidrio: TELA2, marco: CAFE});
    ventana('izq', a, a + 1.62, 2.24, 3.22, PX0, {vidrio: 0x9c9b97, marco: CAFE});
  }

  // ---------- REAR VOLUMES ----------
  caja(2.1, 9.8, 0, 3.6, 8.0, 20.0, 'concreto', 0x55565a);
  techo(2.1, 9.8, 8.0, 20.0, 3.62, 'metal', 0x85878a);
  caja(9.8, 16.5, 0, 5.2, 8.0, 19.7, 'concreto', 0xd9dad8);
  techo(9.8, 16.5, 8.0, 19.7, 5.22, 'metal', 0xa5a8aa);
  caja(16.5, 21.3, 0, 4.3, 7.5, 19.6, 'concreto', 0xdededb);
  techo(16.5, 21.3, 7.5, 19.6, 4.32, 'metal', 0x9b9ea0);
  caja(0.7, 10.3, 0, 3.4, 20.0, 24.5, 'concreto', 0xb9b7b0);
  techo(0.7, 10.3, 20.0, 24.5, 3.42, 'metal', 0x8b8d8f);
  // sloping, broken black party wall above the pavilion
  const perfil = [[2.1, 4.7], [3.2, 4.45], [4.6, 4.05], [6.0, 4.0], [6.8, 4.35], [7.4, 4.5], [8.2, 5.05], [8.8, 5.3], [9.1, 5.75], [9.4, 5.6], [9.8, 5.95]];
  for (let i = 0; i < perfil.length - 1; i++) {
    const [xa, ya] = perfil[i], [xb, yb] = perfil[i + 1];
    cuad([xa, 3.4, 7.98], [xb, 3.4, 7.98], [xb, yb, 7.98], [xa, ya, 7.98], 'concreto', NEGRO);
    cuad([xa, 3.4, 8.2], [xb, 3.4, 8.2], [xb, yb, 8.2], [xa, ya, 8.2], 'concreto', 0x6d6964);
    cuad([xa, ya, 7.98], [xb, yb, 7.98], [xb, yb, 8.2], [xa, ya, 8.2], 'concreto', 0xb5a998);
    if (i > 3) cuad([xa, ya - 0.13, 7.96], [xb, yb - 0.1, 7.96], [xb, yb, 7.96], [xa, ya, 7.96], 'concreto', 0xb5a998);
  }
  cuad([2.1, 3.4, 7.98], [2.1, 3.4, 8.2], [2.1, 4.7, 8.2], [2.1, 4.7, 7.98], 'concreto', NEGRO);
  // white wall with corrugated sheet
  caja(9.8, 12.4, 3.4, 5.95, 7.9, 8.2, 'concreto', 0xd3d4d2);
  for (let i = 0; i < 9; i++) caja(10.3, 12.3, 4.0 + i * 0.19, 4.11 + i * 0.19, 7.82, 7.9, 'metal', 0xc3c5c4);
  // back openings
  for (let i = 0; i < 3; i++) ventana('fondo', 1.6 + i * 2.9, 3.4 + i * 2.9, 1.1, 2.5, 24.5, {vidrio: VID, marco: BLANCO, nx: 2});
  for (let i = 0; i < 2; i++) ventana('fondo', 11.5 + i * 2.5, 13.2 + i * 2.5, 3.0, 4.4, 19.7, {vidrio: VID, marco: BLANCO, nx: 2});

  // ---------- RIGHT: two-storey glazed building ----------
  const X0 = 12.3, X1 = 21.3, ZB = 5.15;
  const yr = z => 5.1 + 0.12 * z;
  caja(X0, X1, 0, 2.7, 0, ZB, 'liso', BLANCO);
  caja(X0, 16.5, 0, 5.1, ZB, 8.0, 'concreto', 0xdcdcd8);
  techo(X0, 16.5, ZB, 8.0, 5.12, 'metal', 0xa5a8aa);
  // pink band
  caja(X0, 21.43, 2.7, 3.4, -0.15, ZB, 'liso', ROSA);
  caja(X0, 21.45, 3.38, 3.43, -0.18, ZB, 'metal', 0xe3d6d0);
  aviso('der', 0.5, 2.2, 2.85, 3.05, 21.45, 'RESTAURANTE', {fondo: ROSA, tinta: 0xe5cf9a});

  // octagonal perforations of the breeze blocks
  const hueco = (cara, c, y, r, p) => {
    const k = r * 0.42;
    const q = (a, b) => cara === 'frente' ? [c + a, y + b, p] : [p, y + b, c + a];
    const col = 0x3d4038;
    cuad(q(-r, -k), q(r, -k), q(r, k), q(-r, k), 'liso', col);
    cuad(q(-r, k), q(r, k), q(k, r), q(-k, r), 'liso', col);
    cuad(q(-k, -r), q(k, -r), q(r, -k), q(-r, -k), 'liso', col);
  };
  const calado = (cara, a0, a1, p) => {
    const n = Math.round((a1 - a0) / 0.29), w = (a1 - a0) / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++)
      hueco(cara, a0 + (i + 0.5) * w, 0.66 + j * 0.28, (i + j) % 2 ? 0.09 : 0.115, p);
  };

  // ground floor, front: doors on the left, three bays to the right
  for (let i = 0; i < 3; i++) {
    const a = 12.45 + i * 0.8;
    ventana('frente', a, a + 0.76, 0.06, 2.62, 0, {vidrio: TELA, marco: BLANCO, grosor: 0.09});
  }
  caja(14.85, X1, 0, 0.5, -0.06, 0, 'concreto', GRIS);
  caja(14.85, X1, 0.5, 1.1, -0.05, 0, 'concreto', CREMA);
  const ejes = [14.9, 17.05, 19.25, 21.2];
  for (let i = 0; i < 3; i++) {
    ventana('frente', ejes[i] + 0.07, ejes[i + 1] - 0.07, 1.12, 2.68, 0, {vidrio: TELA, marco: BLANCO, grosor: 0.05});
    calado('frente', ejes[i] + 0.09, ejes[i + 1] - 0.09, -0.065);
  }
  for (const x of [12.37, 14.9, 17.05, 19.25, 21.22]) caja(x - 0.07, x + 0.07, 0, 2.7, -0.12, 0, 'metal', BLANCO);

  // ground floor, right side: two bays with white grilles
  caja(X1, 21.36, 0, 0.5, 0, ZB, 'concreto', GRIS);
  caja(X1, 21.35, 0.5, 1.1, 0, ZB, 'concreto', CREMA);
  const ez = [0.07, 2.6, 5.08];
  for (let i = 0; i < 2; i++) {
    ventana('der', ez[i] + 0.07, ez[i + 1] - 0.07, 1.12, 2.68, X1, {vidrio: TELA, marco: 0xdfe3e2, grosor: 0.04, nx: 5, ny: 9});
    calado('der', ez[i] + 0.09, ez[i + 1] - 0.09, 21.37);
  }
  for (const z of ez) caja(X1, 21.42, 0, 2.7, z - 0.07, z + 0.07, 'metal', BLANCO);
  caja(X1, 21.44, 0, 0.75, 3.0, 3.3, 'concreto', 0xc4c8ca);

  // upper floor: glazed box under a roof rising towards the back
  const Z1 = 0.1;
  caja(X0, X1, 3.4, 5.0, Z1, ZB, 'vidrio', VID);
  caja(X0, X1, 3.4, 5.68, ZB - 0.15, ZB, 'liso', BLANCO);
  for (const x of [X0 - 0.01, X1 + 0.01]) {
    cuad([x, 3.43, Z1], [x, 3.43, ZB], [x, yr(ZB), ZB], [x, yr(Z1), Z1], 'vidrio', VID);
  }
  // front mullions and rails
  const nU = 5, uw = (X1 - X0) / nU;
  for (let i = 0; i <= nU; i++) {
    const x = Math.min(Math.max(X0 + i * uw, X0 + 0.07), X1 - 0.07);
    caja(x - 0.06, x + 0.06, 3.4, 5.06, Z1 - 0.08, Z1, 'metal', BLANCO);
  }
  caja(X0, X1, 4.42, 4.48, Z1 - 0.06, Z1, 'metal', BLANCO);
  caja(X0, 21.4, 4.96, 5.12, -0.08, Z1 + 0.05, 'metal', BLANCO);
  // upper banner
  caja(12.55, 21.05, 3.45, 4.42, -0.06, Z1, 'liso', LONA);
  aviso('frente', 12.65, 14.95, 3.92, 4.38, -0.08, 'SE VENDE', {fondo: LONA, tinta: ROJO});
  aviso('frente', 12.65, 14.95, 3.49, 3.92, -0.08, 'FRENTE 36 MTS', {fondo: LONA, tinta: TINTA});
  aviso('frente', 15.05, 20.95, 3.55, 4.33, -0.08, '310 6791743 - 313 2114812', {fondo: LONA, tinta: TINTA});
  // side posts following the slope
  for (const z of [0.17, 2.9, 4.1, 5.07]) {
    caja(X1, 21.39, 3.4, yr(z) - 0.03, z - 0.06, z + 0.06, 'metal', BLANCO);
    caja(X0 - 0.07, X0, 3.4, yr(z) - 0.03, z - 0.06, z + 0.06, 'metal', BLANCO);
  }
  // yellow sign box near the corner
  caja(X1, 21.46, 3.45, 4.42, 0.28, 1.6, 'liso', AMAR);
  // sloped roof with fascias
  cuad([X0 - 0.1, yr(-0.1), -0.1], [21.44, yr(-0.1), -0.1], [21.44, yr(ZB), ZB], [X0 - 0.1, yr(ZB), ZB], 'metal', 0xc9cccd);
  for (const x of [X0 - 0.1, 21.44]) {
    cuad([x, yr(-0.1) - 0.15, -0.1], [x, yr(ZB) - 0.15, ZB], [x, yr(ZB), ZB], [x, yr(-0.1), -0.1], 'metal', BLANCO);
  }
  // rusty posts rising above the rear edge of the roof
  for (let i = 0; i < 5; i++) {
    const x = 12.7 + i * 2.1;
    caja(x - 0.06, x + 0.06, 5.5, 6.5, ZB - 0.13, ZB - 0.01, 'metal', 0x4a3a35);
  }
  // rear wall openings of the main body
  ventana('fondo', 17.6, 20.4, 3.7, 4.9, ZB, {vidrio: VID, marco: BLANCO, nx: 3});
}
