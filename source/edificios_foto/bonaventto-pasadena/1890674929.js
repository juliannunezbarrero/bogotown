export const medidas = { ancho: 8.9, fondo: 24.2, alto: 6.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const STONE = 0xb89f78, STONE2 = 0xa8906c, BEIGE = 0xb9aa92, DARK = 0x2b2523;
  const BROWN = 0x3a2e29, WHITE = 0xd2d1ca, GLASS = 0x3b3c48, BRICK = 0x7d4a3c;
  const SIDE = 0xb5ada0, ROOF = 0xb4b6b5;

  // ---------- Main volumes ----------
  // left: raised living room over a recessed dark base
  caja(0, 4.8, 0, 1.1, 2.1, 18.65, 'liso', 0x40362f);
  caja(0, 4.8, 1.1, 5.4, 1.4, 8, 'concreto', BEIGE);
  caja(0, 4.2, 1.1, 5.4, 8, 18.65, 'concreto', SIDE);
  caja(4.2, 4.8, 1.1, 5.4, 8, 18.65, 'concreto', SIDE);
  // right: upper floor cantilevered over the carport
  caja(4.8, 8.9, 3.0, 5.6, 0.35, 18.65, 'concreto', BEIGE);
  caja(4.8, 8.9, 0, 3.0, 3.2, 18.65, 'concreto', 0x75685a);
  // single-storey rear wing
  caja(4.35, 8.9, 0, 3.0, 18.65, 24.15, 'concreto', SIDE);
  caja(4.35, 8.9, 3.0, 3.15, 18.65, 24.15, 'concreto', 0x99948a);
  techo(4.4, 8.85, 18.7, 24.1, 3.16, 'metal', ROOF);

  // side walls framing the front
  caja(0, 0.3, 0, 5.4, 1.02, 2.1, 'concreto', BEIGE);
  caja(8.62, 8.9, 0, 3.0, 0.35, 3.2, 'concreto', BEIGE);
  caja(4.8, 4.98, 0, 3.0, 0.4, 3.2, 'concreto', STONE2);

  // ---------- Roof slabs and fascias ----------
  caja(0, 4.8, 5.4, 5.62, 1.02, 18.65, 'concreto', 0xa3947d);
  caja(0, 4.8, 5.62, 5.7, 1.02, 18.65, 'metal', WHITE);
  caja(4.8, 8.9, 5.6, 5.86, 0.1, 18.65, 'concreto', 0x9c8a70);
  caja(4.8, 8.9, 5.86, 5.95, 0.1, 18.65, 'metal', WHITE);
  techo(0.05, 4.78, 1.1, 18.6, 5.71, 'metal', ROOF);
  techo(4.85, 8.85, 0.2, 18.6, 5.96, 'metal', ROOF);
  for (let i = 1; i < 16; i++) {
    const z = 1.2 + i * 1.08;
    caja(0.05, 4.8, 5.7, 5.74, z, z + 0.06, 'metal', 0xa2a5a5);
    caja(4.85, 8.85, 5.95, 5.99, z, z + 0.06, 'metal', 0xa2a5a5);
  }
  // white upstand at the right party wall
  caja(8.72, 8.9, 5.95, 6.15, 0.5, 18.65, 'liso', WHITE);

  // ---------- Left facade ----------
  // stone-clad parapet, with vertical joints
  caja(0.3, 4.8, 1.1, 2.2, 1.3, 1.4, 'concreto', STONE);
  for (let i = 1; i < 9; i++) {
    const x = 0.3 + i * 0.5;
    pano('frente', x, x + 0.018, 1.1, 2.2, 1.292, 'liso', 0x907a59);
  }
  // large living-room window: tall panes with a transom band
  ventana('frente', 0.4, 4.68, 2.26, 4.1, 1.4, {vidrio: GLASS, marco: BROWN, grosor: 0.08, nx: 5, ny: 1});
  ventana('frente', 0.4, 4.68, 4.1, 5.25, 1.4, {vidrio: 0x5d565b, marco: BROWN, grosor: 0.08, nx: 3, ny: 1});
  pano('frente', 0.3, 4.8, 5.26, 5.4, 1.385, 'liso', DARK);

  // semi-basement glazing in the recessed base
  ventana('frente', 0.6, 4.5, 0.5, 1.02, 2.1, {vidrio: 0x25262b, marco: DARK, nx: 6, ny: 1});
  // brick planter below
  caja(0.3, 4.8, 0, 0.38, 1.04, 1.24, 'ladrillo', BRICK);
  caja(0.3, 4.8, 0, 0.28, 1.24, 2.1, 'liso', 0x4b3b2d);

  // ---------- Right facade, upper floor ----------
  caja(4.8, 8.62, 3.0, 4.24, 0.25, 0.35, 'concreto', STONE);
  for (let i = 1; i < 8; i++) {
    const x = 4.8 + i * 0.48;
    pano('frente', x, x + 0.018, 3.0, 4.24, 0.242, 'liso', 0x907a59);
  }
  caja(4.8, 8.68, 4.24, 4.31, 0.2, 0.35, 'metal', DARK);
  // ribbon window: curtained panes at left, darker panes at right
  const cortes = [4.88, 5.65, 6.5, 7.38, 7.95, 8.6];
  for (let i = 0; i < 5; i++) {
    ventana('frente', cortes[i], cortes[i + 1], 4.31, 5.5, 0.35,
      {vidrio: i < 3 ? 0x4d4c60 : 0x24252b, marco: DARK, grosor: 0.05});
  }
  // soft curtain folds
  for (let i = 0; i < 15; i++) {
    const x = 4.98 + i * 0.155;
    pano('frente', x, x + 0.035, 4.38, 5.44, 0.325, 'liso', 0x66647a);
  }
  // diamond security grilles
  const rombos = (a0, a1, y0, y1, p, n, m) => {
    const dx = (a1 - a0) / n, dy = (y1 - y0) / m, t = 0.02;
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const x = a0 + i * dx, y = y0 + j * dy;
      cuad([x, y, p], [x + t, y, p], [x + dx, y + dy, p], [x + dx - t, y + dy, p], 'metal', 0x4a4340);
      cuad([x + dx - t, y, p], [x + dx, y, p], [x + t, y + dy, p], [x, y + dy, p], 'metal', 0x4a4340);
    }
  };
  rombos(4.93, 8.55, 4.36, 5.45, 0.31, 14, 4);
  rombos(0.48, 4.6, 4.18, 5.17, 1.36, 14, 3);
  pano('frente', 4.8, 8.7, 5.5, 5.6, 0.335, 'liso', DARK);
  // wall lamps on the right pilaster and under the stone band
  caja(8.7, 8.82, 5.2, 5.38, 0.22, 0.35, 'metal', 0x4a4540);
  caja(6.75, 6.95, 3.02, 3.16, 0.12, 0.25, 'metal', 0x35302c);

  // ---------- Carport and entrance ----------
  caja(4.98, 8.62, 0, 0.06, 0.4, 3.2, 'ladrillo', 0x96594a);
  pano('frente', 4.98, 8.62, 0.06, 3.0, 3.19, 'liso', 0x4a4038);
  caja(5.1, 6.15, 0.06, 0.2, 2.75, 3.2, 'concreto', 0x7a6a5c);
  caja(5.2, 6.05, 0.2, 2.35, 3.1, 3.2, 'liso', 0x4b3022);
  ventana('frente', 5.2, 6.05, 2.4, 2.88, 3.2, {vidrio: 0x2a2c31, marco: DARK});
  caja(5.9, 5.96, 1.15, 1.35, 3.05, 3.1, 'metal', 0xa89a72);
  caja(6.35, 8.5, 0.06, 2.45, 3.1, 3.2, 'metal', BROWN);
  for (let i = 0; i <= 14; i++) {
    const x = 6.38 + i * 0.149;
    caja(x, x + 0.03, 0.08, 2.43, 3.06, 3.1, 'metal', 0x241e1c);
  }
  caja(7.39, 7.47, 0.06, 2.45, 3.04, 3.1, 'metal', DARK);
  ventana('frente', 6.35, 8.5, 2.5, 2.88, 3.2, {vidrio: 0x2a2c31, marco: DARK, nx: 4});

  // ---------- Rear ----------
  ventana('fondo', 0.7, 3.5, 3.5, 4.9, 18.65, {vidrio: GLASS, marco: BROWN, nx: 3});
  ventana('fondo', 0.7, 3.5, 1.2, 2.5, 18.65, {vidrio: GLASS, marco: BROWN, nx: 3});
  ventana('fondo', 5.3, 8.2, 3.9, 5.1, 18.65, {vidrio: GLASS, marco: BROWN, nx: 3});
  ventana('fondo', 6.6, 8.3, 1.0, 2.4, 24.15, {vidrio: GLASS, marco: BROWN, nx: 2});
  pano('fondo', 4.9, 5.8, 0, 2.2, 24.16, 'metal', BROWN);
  ventana('izq', 20, 22.5, 1.0, 2.4, 4.35, {vidrio: GLASS, marco: BROWN, nx: 3});

  // ---------- Rooftop: water tank, dish, skylight ----------
  const cx = 6.4, cz = 5.5, r = 0.45, y0 = 5.95, y1 = 6.7, N = 12;
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
    const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'liso', 0xc3c7c5);
    cuad([xa, y1, za], [xb, y1, zb], [cx, y1 + 0.08, cz], [cx, y1 + 0.08, cz], 'liso', 0xd3d6d3);
  }
  caja(4.95, 5.0, 5.95, 6.4, 3.5, 3.55, 'metal', 0x777777);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4, b = (i + 1) * Math.PI / 4;
    cuad([4.975, 6.38, 3.52], [4.975 + 0.33 * Math.cos(a), 6.38 + 0.33 * Math.sin(a), 3.42],
      [4.975 + 0.33 * Math.cos(b), 6.38 + 0.33 * Math.sin(b), 3.42], [4.975, 6.38, 3.52], 'metal', 0x9a9c9c);
  }
  caja(1.4, 3.2, 5.7, 5.95, 10, 12, 'metal', 0x8c8f8f);
  techo(1.5, 3.1, 10.1, 11.9, 5.96, 'vidrio', 0x8fa3ab);
}
