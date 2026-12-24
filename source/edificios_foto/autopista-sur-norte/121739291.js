export const medidas = { ancho: 45.9, fondo: 166.7, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa9694f, BRICK_D = 0x8a523e, CREAM = 0xd9d1bb, COPING = 0xc9c1ad;
  const WHITE = 0xdedfdc, GREY = 0x77736d, TILE = 0xb0694a, BLACK = 0x1c1c1e, GLASS = 0x5d6b73;
  const EAVE = 6.0, TOP = 6.35;

  // truncated hip roof
  function hip(x0, x1, z0, z1, y, h, ix, iz, mat, col){
    const a = x0 + ix, b = x1 - ix, c = z0 + iz, d = z1 - iz, t = y + h;
    cuad([x0,y,z0],[x1,y,z0],[b,t,c],[a,t,c],mat,col);
    cuad([x1,y,z1],[x0,y,z1],[a,t,d],[b,t,d],mat,col);
    cuad([x0,y,z1],[x0,y,z0],[a,t,c],[a,t,d],mat,col);
    cuad([x1,y,z0],[x1,y,z1],[b,t,d],[b,t,c],mat,col);
    techo(a, b, c, d, t, mat, col);
  }
  const win = (cara, a0, a1, y0, y1, p, nx, ny) =>
    ventana(cara, a0, a1, y0, y1, p, {vidrio: GLASS, marco: WHITE, nx: nx || 1, ny: ny || 1});
  function chimney(x, z, y0, y1){
    caja(x-0.45, x+0.45, y0, y1, z-0.45, z+0.45, 'ladrillo', BRICK);
    caja(x-0.28, x+0.28, y1, y1+0.45, z-0.28, z+0.28, 'metal', 0x2c2c2e);
  }

  // ---------- STREET WALL, LEFT OF THE GATE ----------
  caja(0.05, 18.4, 0, 3.4, 0, 0.35, 'concreto', CREAM);
  caja(0.05, 18.4, 3.4, 3.62, -0.04, 0.4, 'liso', COPING);
  caja(17.2, 18.4, 0, 3.4, 0.35, 2.4, 'concreto', CREAM);
  caja(17.2, 18.4, 3.4, 3.62, 0.4, 2.44, 'liso', COPING);
  caja(0.05, 0.35, 0, 3.5, 0.35, 3, 'concreto', CREAM);
  for (const x of [3.2, 9.2, 14.6]) caja(x, x+0.35, 3.12, 3.32, -0.2, 0, 'metal', 0x333333);
  caja(14.3, 14.6, 2.1, 2.8, -0.06, 0, 'metal', 0x2b2b2b);
  aviso('frente', 16.5, 17.1, 2.25, 2.7, -0.03, 'CERCA ELECTRICA', {fondo: 0xe2cf35, tinta: 0x222222});
  // electric fence
  for (let i = 0; i < 6; i++){
    const x = 0.5 + i*3.5;
    caja(x, x+0.06, 3.6, 4.75, 0.15, 0.21, 'metal', BLACK);
  }
  for (const y of [3.95, 4.3, 4.65]) caja(0.5, 18.06, y, y+0.015, 0.17, 0.185, 'metal', 0x555555);

  // ---------- VEHICLE GATE ----------
  const G0 = 18.4, G1 = 25.9, GM = 22.05, GZ = 0.9;
  caja(18.4, 25.9, 0, 0.05, 0.35, 143, 'concreto', 0x9c8f86);
  caja(G0, G0+0.12, 0, 2.95, GZ-0.06, GZ+0.06, 'metal', BLACK);
  caja(G1-0.12, G1, 0, 2.95, GZ-0.06, GZ+0.06, 'metal', BLACK);
  caja(GM-0.12, GM+0.12, 0, 3.25, GZ-0.08, GZ+0.08, 'metal', BLACK);
  for (const [a, b] of [[G0+0.12, GM-0.12], [GM+0.12, G1-0.12]]){
    caja(a, b, 0.12, 0.24, GZ-0.04, GZ+0.04, 'metal', BLACK);
    caja(a, b, 2.62, 2.74, GZ-0.04, GZ+0.04, 'metal', BLACK);
    const n = 17;
    for (let i = 1; i < n; i++){
      const x = a + (b-a)*i/n;
      caja(x-0.022, x+0.022, 0.12, 2.92, GZ-0.022, GZ+0.022, 'metal', BLACK);
    }
  }
  aviso('frente', 19.75, 20.95, 1.55, 1.98, GZ-0.07, 'ENTRADA DE VISITANTES', {fondo: 0xe6d3a0, tinta: 0x1a1a1a});
  aviso('frente', 23.4, 24.6, 1.55, 1.98, GZ-0.07, 'ENTRADA DE RESIDENTES', {fondo: 0xe6d3a0, tinta: 0x1a1a1a});

  // ---------- PEDESTRIAN ENTRANCE ----------
  caja(25.9, 26.9, 0, 3.4, 0.1, 1.6, 'concreto', CREAM);
  caja(25.9, 26.9, 3.4, 3.6, 0.06, 1.64, 'liso', COPING);
  caja(26.9, 30.9, 0, 0.25, 0.4, 4, 'ladrillo', 0xa3705a);
  caja(27.5, 27.95, 0.25, 3.3, 0.7, 1.15, 'ladrillo', BRICK);
  caja(26.9, 30.9, 3.3, 3.62, 0.15, 4, 'liso', 0xe6e6e2);
  hip(27.2, 30.8, 0.9, 4, 3.62, 0.6, 1.5, 1.3, 'liso', GREY);
  baranda('frente', 26.9, 27.5, 0.25, 0.95, {alto: 2.6, color: BLACK, cada: 0.17});
  baranda('frente', 27.95, 30.9, 0.25, 0.95, {alto: 2.75, color: BLACK, cada: 0.17});
  for (const x of [27.98, 29.85, 30.78]) caja(x, x+0.09, 0.25, 3.3, 0.9, 1.0, 'metal', BLACK);
  caja(27.95, 30.9, 2.5, 2.6, 0.91, 0.99, 'metal', BLACK);
  caja(26.9, 30.9, 0.25, 3.3, 3.8, 4, 'liso', CREAM);
  ventana('frente', 28.3, 30.5, 0.35, 2.7, 3.8, {vidrio: 0x3b3432, marco: 0x5a2a25, nx: 3, ny: 2});

  // ---------- SIGN WALL ----------
  caja(30.9, 45.7, 0, 4.0, 0, 0.4, 'concreto', CREAM);
  caja(30.9, 45.7, 4.0, 4.22, -0.04, 0.44, 'liso', COPING);
  caja(30.9, 31.3, 0, 4.0, 0.4, 4, 'concreto', CREAM);
  caja(45.4, 45.7, 0, 3.8, 0.4, 20.6, 'concreto', CREAM);
  aviso('frente', 32.1, 35.3, 2.55, 3.3, -0.03, 'LA', {fondo: CREAM, tinta: 0x25221f});
  aviso('frente', 32.1, 35.3, 2.1, 2.42, -0.03, 'AK 45 #', {fondo: CREAM, tinta: 0x25221f});
  caja(31.2, 31.55, 2.75, 3.1, -0.16, 0, 'metal', 0x9a5434);
  for (const x of [32.6, 33.2]){
    caja(x, x+0.07, 3.5, 5.0, -0.1, -0.03, 'metal', BLACK);
    caja(x, x+0.4, 5.0, 5.1, -0.18, 0.02, 'metal', BLACK);
    caja(x, x+0.07, 3.5, 3.6, -0.1, 0, 'metal', BLACK);
  }
  for (const x of [31.05, 35, 38.5, 42, 45.4]) caja(x, x+0.06, 4.2, 5.35, 0.15, 0.21, 'metal', BLACK);
  for (const y of [4.55, 4.9, 5.25]) caja(31.05, 45.46, y, y+0.015, 0.17, 0.185, 'metal', 0x555555);

  // gatehouse behind the sign wall
  caja(31.3, 40.5, 0, 3.9, 1.4, 7.5, 'liso', CREAM);
  hip(31.0, 40.8, 1.1, 7.8, 3.9, 1.7, 3, 3.1, 'liso', TILE);
  win('izq', 4.6, 6.6, 1, 2.6, 31.3, 2, 1);
  win('fondo', 33, 35, 1, 2.6, 7.5, 2, 1);
  win('fondo', 37, 39, 1, 2.6, 7.5, 2, 1);

  // ---------- FRONT LEFT BRICK HOUSE ----------
  caja(0.3, 3.9, 0, EAVE, 1.1, 14, 'ladrillo', BRICK);
  caja(3.9, 9.2, 0, EAVE, 2.5, 14, 'ladrillo', BRICK);
  caja(8.0, 10.9, 0, EAVE-0.25, 3.1, 7, 'ladrillo', BRICK);
  caja(0.3, 6.8, 0, EAVE, 14, 26, 'ladrillo', BRICK);
  // soldier course under the eaves
  caja(0.27, 3.95, 5.72, 6.0, 1.04, 1.1, 'ladrillo', BRICK_D);
  caja(3.9, 8.0, 5.72, 6.0, 2.44, 2.5, 'ladrillo', BRICK_D);
  // eaves
  caja(0.02, 4.2, EAVE, TOP, 0.8, 14.2, 'liso', WHITE);
  caja(4.2, 9.5, EAVE, TOP, 2.2, 14.2, 'liso', WHITE);
  caja(7.9, 11.2, EAVE-0.25, TOP-0.25, 2.8, 7.3, 'liso', WHITE);
  caja(0.02, 7.1, EAVE, TOP, 14.2, 26, 'liso', WHITE);
  hip(0.1, 9.4, 2.4, 14.1, TOP, 1.2, 3.6, 4, 'liso', GREY);
  hip(0.1, 7.0, 14.1, 26, TOP, 1.2, 2.8, 3, 'liso', GREY);
  // upper windows seen over the wall
  win('frente', 1.35, 2.95, 4.15, 5.55, 1.1, 3, 2);
  win('frente', 4.35, 5.95, 4.1, 5.5, 2.5, 3, 2);
  win('frente', 6.7, 7.45, 4.1, 5.5, 2.5, 1, 3);
  win('frente', 8.9, 10.2, 4.0, 5.3, 3.1, 3, 2);
  caja(1.25, 3.05, 3.98, 4.1, 0.98, 1.1, 'ladrillo', BRICK_D);
  caja(4.25, 6.05, 3.93, 4.05, 2.38, 2.5, 'ladrillo', BRICK_D);
  caja(8.8, 10.3, 3.83, 3.95, 2.98, 3.1, 'ladrillo', BRICK_D);
  // ground floor
  win('frente', 1.2, 3.0, 0.9, 2.4, 1.1, 2, 1);
  win('frente', 4.5, 6.2, 0.9, 2.4, 2.5, 2, 1);
  caja(6.6, 7.5, 0, 2.2, 2.42, 2.5, 'liso', 0x5b3d2c);
  // downpipes
  caja(3.92, 4.02, 0, 6.0, 2.4, 2.5, 'metal', WHITE);
  caja(7.88, 7.98, 0, 6.0, 2.4, 2.5, 'metal', WHITE);
  // sides
  win('der', 4.4, 5.8, 4.0, 5.2, 10.9, 2, 2);
  win('der', 8.6, 10.2, 4.1, 5.4, 9.2, 2, 2);
  win('der', 11.4, 12.8, 4.1, 5.4, 9.2, 2, 2);
  win('der', 8.6, 10.4, 0.9, 2.4, 9.2, 2, 1);
  win('der', 16, 17.6, 4.1, 5.4, 6.8, 2, 2);
  win('der', 21, 22.6, 4.1, 5.4, 6.8, 2, 2);
  win('der', 16, 17.6, 0.9, 2.4, 6.8, 2, 1);
  win('der', 21, 22.6, 0.9, 2.4, 6.8, 2, 1);
  win('izq', 5, 6.4, 4.1, 5.4, 0.3, 2, 2);
  win('izq', 18, 19.4, 4.1, 5.4, 0.3, 2, 2);
  // water tank and chimney
  caja(5.0, 6.1, 7.3, 8.6, 7.2, 8.3, 'liso', 0x242527);
  caja(4.92, 6.18, 8.6, 8.72, 7.12, 8.38, 'liso', 0x1b1c1e);
  chimney(2.6, 17.5, 6.4, 8.2);

  // ---------- CREAM HOUSE WITH CLAY TILE ROOF (right, set back) ----------
  const steps = [[26.0, 32.4, 25.4], [32.4, 39.0, 23.0], [39.0, 45.3, 20.5]];
  steps.forEach(([a, b, z], i) => {
    caja(a, b, 0, 5.8, z, 36, 'liso', 0xd8cfb4);
    caja(a-(i ? 0 : 0.4), b+(i === 2 ? 0.4 : 0), 5.8, 5.98, z-0.5, 36, 'liso', 0xc8bfa8);
    ventana('frente', a+0.6, a+3.6, 3.6, 5.2, z, {vidrio: 0x2f3437, marco: 0x3a2d26, nx: 3});
    ventana('frente', a+4.4, b-0.5, 3.9, 5.2, z, {vidrio: 0x2f3437, marco: 0x3a2d26});
    ventana('frente', a+0.6, a+3.2, 0.8, 2.5, z, {vidrio: 0x2f3437, marco: 0x3a2d26, nx: 2});
    caja(a+4.2, a+5.2, 0, 2.2, z-0.06, z, 'liso', 0x5b3d2c);
  });
  // tiled roof following the oblique front
  const RT = 7.8;
  cuad([25.6,5.98,24.9],[32.4,5.98,24.9],[32.4,RT,30.5],[29.0,RT,30.5],'liso',TILE);
  cuad([32.4,5.98,22.5],[39.0,5.98,22.5],[39.0,RT,30.5],[32.4,RT,30.5],'liso',TILE);
  cuad([39.0,5.98,20.0],[45.7,5.98,20.0],[42.3,RT,30.5],[39.0,RT,30.5],'liso',TILE);
  cuad([25.6,5.98,36],[45.7,5.98,36],[42.3,RT,30.5],[29.0,RT,30.5],'liso',TILE);
  cuad([25.6,5.98,24.9],[25.6,5.98,36],[29.0,RT,30.5],[29.0,RT,30.5001],'liso',TILE);
  cuad([45.7,5.98,20.0],[45.7,5.98,36],[42.3,RT,30.5],[42.3,RT,30.5001],'liso',TILE);
  cuad([32.4,5.98,22.5],[32.4,5.98,24.9],[32.4,RT,30.5],[32.4,RT,30.5001],'liso',TILE);
  cuad([39.0,5.98,20.0],[39.0,5.98,22.5],[39.0,RT,30.5],[39.0,RT,30.5001],'liso',TILE);
  for (const z of [27, 31.5]){
    ventana('izq', z, z+2.2, 3.7, 5.2, 26.0, {vidrio: 0x2f3437, marco: 0x3a2d26, nx: 2});
    ventana('izq', z, z+2.2, 0.8, 2.4, 26.0, {vidrio: 0x2f3437, marco: 0x3a2d26, nx: 2});
    win('der', z, z+1.6, 3.9, 5.2, 45.3, 2, 1);
  }

  // ---------- TOWNHOUSE ROWS ALONG THE INNER STREET ----------
  function row(left, z0, z1, n){
    const bx0 = left ? 0.3 : 26.9, bx1 = left ? 17.4 : 45.3;
    const cara = left ? 'der' : 'izq', back = left ? 'izq' : 'der';
    const wall = left ? bx1 : bx0, bay = left ? 18.25 : 26.05, rear = left ? bx0 : bx1;
    const s = left ? 1 : -1;
    const bx = (a, b, y0, y1, c, d, m, col) => caja(Math.min(a,b), Math.max(a,b), y0, y1, c, d, m, col);
    caja(bx0, bx1, 0, EAVE, z0, z1, 'ladrillo', BRICK);
    caja(bx0-0.28, bx1+0.28, EAVE, TOP, z0, z1, 'liso', WHITE);
    hip(bx0-0.2, bx1+0.2, z0, z1, TOP, 1.6, 7, 4, 'liso', GREY);
    const w = (z1-z0)/n;
    for (let i = 0; i < n; i++){
      const a = z0 + i*w, m = a + w*0.55, near = i < 6;
      bx(wall, bay, 0, EAVE, a+0.02, m, 'ladrillo', i % 2 ? BRICK : 0xb0705a);
      bx(wall, bay + s*0.28, EAVE-0.02, TOP+0.02, a+0.02, m+0.2, 'liso', WHITE);
      win(cara, a+0.8, m-0.8, 3.7, 5.3, bay, near ? 3 : 1, near ? 2 : 1);
      win(cara, a+0.8, m-0.8, 0.8, 2.4, bay, near ? 3 : 1, 1);
      win(cara, m+0.7, a+w-0.6, 3.8, 5.3, wall, near ? 2 : 1, 1);
      bx(wall, wall + s*0.07, 0, 2.25, m+0.5, m+1.5, 'liso', 0x5b3d2c);
      bx(wall, wall + s*0.8, 2.5, 2.65, m, a+w, 'liso', WHITE);
      win(back, a+2.6, a+4.4, 3.9, 5.2, rear, 1, 1);
      chimney(wall - s*2.2, a + w*0.75, 6.2, 8.1);
    }
  }
  row(true, 26, 143.4, 15);
  row(false, 36, 143.4, 14);
  // end wall of the left row, visible above the gate
  win('frente', 11.2, 13.4, 3.7, 5.3, 26, 3, 2);
  win('frente', 14.6, 16.6, 3.7, 5.3, 26, 3, 2);
  win('frente', 11.2, 13.4, 0.8, 2.4, 26, 3, 1);
  win('frente', 14.6, 16.6, 0.8, 2.4, 26, 3, 1);

  // ---------- BACK BLOCK ----------
  caja(0.3, 5.1, 0, EAVE, 143.4, 152.4, 'ladrillo', BRICK);
  caja(37.4, 45.3, 0, EAVE, 143.4, 152.4, 'ladrillo', BRICK);
  caja(0.05, 5.4, EAVE, TOP, 143.4, 152.1, 'liso', WHITE);
  caja(37.1, 45.6, EAVE, TOP, 143.4, 152.1, 'liso', WHITE);
  caja(0.3, 45.6, 0, EAVE, 152.4, 163.7, 'ladrillo', BRICK);
  caja(0.05, 45.85, EAVE, TOP, 152.1, 164, 'liso', WHITE);
  hip(0.1, 45.8, 152.2, 163.9, TOP, 1.6, 4, 4.5, 'liso', GREY);
  for (let i = 0; i < 6; i++){
    const a = 0.3 + i*7.55;
    if (i > 0 && i < 5){
      win('frente', a+0.9, a+3.3, 3.7, 5.3, 152.4, 2, 1);
      win('frente', a+4.6, a+6.4, 3.7, 5.3, 152.4, 2, 1);
      win('frente', a+0.9, a+3.3, 0.8, 2.4, 152.4, 2, 1);
      caja(a+4.9, a+5.9, 0, 2.25, 152.33, 152.4, 'liso', 0x5b3d2c);
    }
    win('fondo', a+0.9, a+3.0, 3.7, 5.2, 163.7, 2, 1);
    win('fondo', a+4.6, a+6.4, 3.7, 5.2, 163.7, 2, 1);
    win('fondo', a+0.9, a+3.0, 0.8, 2.4, 163.7, 2, 1);
    chimney(a+3.9, 156, 6.2, 8.4);
  }
}
