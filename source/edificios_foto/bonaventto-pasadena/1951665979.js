export const medidas = { ancho: 24.5, fondo: 9.1, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e8e4, W2 = 0xdedcd6, GR = 0x85837f, FAS = 0xc3c2bd, NEG = 0x1d2024;
  const VID = 0x98a4a8, OSC = 0x2a2f38, TEJA = 0x9b9890;
  const ZB = 9.0, S = 8.8, R = 3.2;

  // roof line of the two-storey volume: shallow asymmetric gable
  const rt = x => x < R ? 6.5 + 0.5 * x / R : 7.0 - 0.193 * (x - R);
  const ru = x => rt(x) - 0.3;

  // prism with sloping top and bottom along x
  function prisma(x0, x1, b0, b1, t0, t1, z0, z1, mat, col, colTop){
    cuad([x0,b0,z0],[x1,b1,z0],[x1,t1,z0],[x0,t0,z0],mat,col);
    cuad([x1,b1,z1],[x0,b0,z1],[x0,t0,z1],[x1,t1,z1],mat,col);
    cuad([x0,b0,z1],[x0,b0,z0],[x0,t0,z0],[x0,t0,z1],mat,col);
    cuad([x1,b1,z0],[x1,b1,z1],[x1,t1,z1],[x1,t1,z0],mat,col);
    cuad([x0,t0,z0],[x1,t1,z0],[x1,t1,z1],[x0,t0,z1],mat,colTop === undefined ? col : colTop);
    cuad([x0,b0,z1],[x1,b1,z1],[x1,b1,z0],[x0,b0,z0],mat,col);
  }
  // wall from y0 up to the underside of the roof
  function muro(x0, x1, y0, z0, z1, mat, col){
    if (x0 < R && x1 > R){
      muro(x0, R, y0, z0, z1, mat, col);
      muro(R, x1, y0, z0, z1, mat, col);
      return;
    }
    prisma(x0, x1, y0, y0, ru(x0), ru(x1), z0, z1, mat, col);
  }

  // ---------- TWO-STOREY VOLUME ----------
  // ground floor, set back behind the porch on the left side
  caja(1.9, 5.3, 0, 2.9, 0.45, ZB, 'concreto', W);
  caja(5.3, 6.7, 0, 2.9, 1.0, ZB, 'concreto', W);
  caja(6.7, S, 0, 2.9, 0, ZB, 'concreto', W);
  // upper floor
  muro(0.3, S, 2.9, 0.45, 6.1, 'concreto', W);
  muro(1.9, S, 2.9, 6.1, ZB, 'concreto', W);
  muro(0.3, 1.9, 2.9, 8.8, ZB, 'concreto', W);
  // blank corner wall
  muro(0.3, 3.4, 0, 0, 0.45, 'concreto', W);
  // entrance bay
  caja(5.2, 5.3, 0, 2.9, 0, 1.0, 'concreto', W);
  caja(5.3, 6.7, 2.65, 2.9, 0, 1.0, 'concreto', W);
  caja(5.2, S, 2.9, 4.15, 0, 0.45, 'concreto', W);
  muro(5.2, 5.75, 4.15, 0, 0.45, 'concreto', W);
  muro(8.62, S, 4.15, 0, 0.45, 'concreto', W);
  // rounded edge next to the recess
  const N = 6;
  for (let i = 0; i < N; i++){
    const a = i / N * Math.PI / 2, b = (i + 1) / N * Math.PI / 2;
    const xa = 5.2 - 0.45 * Math.cos(a), za = 0.45 - 0.45 * Math.sin(a);
    const xb = 5.2 - 0.45 * Math.cos(b), zb = 0.45 - 0.45 * Math.sin(b);
    cuad([xa,0,za],[xb,0,zb],[xb,ru(xb),zb],[xa,ru(xa),za],'concreto',W);
  }

  // roof slabs with thick grey fascia
  prisma(0, R, ru(0), ru(R), rt(0), rt(R), -0.25, 9.1, 'concreto', FAS, TEJA);
  prisma(R, 9.05, ru(R), ru(9.05), rt(R), rt(9.05), -0.25, 9.1, 'concreto', FAS, TEJA);

  // chimney
  caja(1.0, 1.5, 6.3, 7.3, 4.5, 5.1, 'concreto', W2);
  caja(1.08, 1.42, 7.3, 7.52, 4.58, 5.02, 'liso', 0x55534f);
  caja(0.85, 1.65, 7.52, 7.7, 4.35, 5.25, 'concreto', FAS);

  // recess: tall slot window and niche with flowerpots
  ventana('frente', 3.9, 4.35, 3.7, 5.55, 0.45, {vidrio: OSC, marco: NEG, saliente: 0.05});
  ventana('frente', 3.6, 4.6, 0.85, 1.95, 0.45, {vidrio: OSC, marco: W2, saliente: 0.04, nx: 2});
  caja(3.4, 4.75, 0.72, 0.85, 0.12, 0.45, 'concreto', GR);
  for (const px of [3.7, 4.2]){
    caja(px, px + 0.24, 0.85, 1.15, 0.17, 0.4, 'liso', 0xa4532f);
    caja(px + 0.03, px + 0.21, 1.15, 1.45, 0.2, 0.37, 'liso', 0x4c6b34);
  }

  // big upper window, recessed, with slanted dark panel above
  prisma(5.75, 8.62, 5.25, 5.25, ru(5.75), ru(8.62), 0.3, 0.45, 'metal', OSC);
  for (let i = 1; i < 12; i++){
    const x = 5.75 + i * 2.87 / 12;
    caja(x - 0.015, x + 0.015, 5.25, ru(x) - 0.02, 0.27, 0.3, 'metal', NEG);
  }
  caja(5.75, 8.62, 4.15, 5.25, 0.36, 0.45, 'liso', W2);
  ventana('frente', 5.75, 6.2, 4.15, 4.92, 0.36, {vidrio: VID, marco: NEG});
  ventana('frente', 5.75, 6.2, 4.92, 5.25, 0.36, {vidrio: VID, marco: NEG});
  ventana('frente', 6.2, 8.17, 4.15, 5.25, 0.36, {vidrio: 0xa9b5b8, marco: NEG});
  ventana('frente', 8.17, 8.62, 4.15, 4.92, 0.36, {vidrio: VID, marco: NEG});
  ventana('frente', 8.17, 8.62, 4.92, 5.25, 0.36, {vidrio: VID, marco: NEG});
  caja(5.5, 8.72, 4.05, 4.15, -0.14, 0.36, 'concreto', 0xb0aea8);

  // recessed entrance
  caja(5.3, 6.7, 0, 0.12, 0.05, 1.0, 'concreto', GR);
  ventana('frente', 5.45, 5.85, 0.12, 2.6, 1.0, {vidrio: 0xb4bcbc, marco: NEG});
  ventana('frente', 5.85, 6.7, 2.3, 2.6, 1.0, {vidrio: VID, marco: NEG});
  caja(5.85, 6.7, 0.12, 2.3, 0.95, 1.0, 'metal', 0x16181f);
  caja(5.95, 6.0, 1.0, 1.35, 0.9, 0.95, 'metal', 0x8b8d90);
  caja(5.3, 5.34, 1.5, 1.7, 0.4, 0.52, 'metal', NEG);
  caja(5.3, 5.34, 1.05, 1.22, 0.4, 0.55, 'metal', NEG);

  // ---------- SINGLE-STOREY WING ----------
  caja(S, 24.5, 0, 4.0, 0.25, ZB, 'concreto', W2);
  caja(S, 24.5, 0, 4.6, 0, 0.25, 'concreto', W);
  caja(24.3, 24.5, 4.0, 4.6, 0.25, ZB, 'concreto', W);
  caja(S, 24.3, 4.0, 4.4, 8.8, ZB, 'concreto', W);
  techo(S, 24.3, 0.25, 8.8, 4.02, 'concreto', TEJA);
  caja(S, 24.5, 4.6, 4.64, -0.02, 0.27, 'concreto', 0xb9b7b1);
  // exposed brick on the side of the taller volume
  pano('der', 0.45, 8.95, 4.02, 5.58, S + 0.02, 'ladrillo', 0x9c6248);

  // projecting band over the windows
  caja(5.0, 24.5, 2.9, 3.22, -0.05, 0.02, 'concreto', W2);
  caja(5.0, 24.5, 2.88, 2.9, -0.05, 0.02, 'concreto', 0x9d9a94);
  // grey plinth
  caja(0.3, 3.4, 0, 0.35, -0.03, 0.02, 'concreto', GR);
  caja(3.4, 4.75, 0, 0.35, 0.42, 0.47, 'concreto', GR);
  caja(6.7, 24.5, 0, 0.35, -0.03, 0.02, 'concreto', GR);

  // six high strip windows, middle leaf tilted open
  const vs = [[6.95, 8.35], [9.45, 11.5], [11.85, 14.0], [15.4, 17.7], [19.2, 21.2], [21.7, 23.85]];
  vs.forEach(([a, b], k) => {
    const y0 = 1.95, y1 = 2.75, w = (b - a) / 3;
    ventana('frente', a, b, y0, y1, 0, {vidrio: VID, marco: NEG, grosor: 0.06, saliente: 0.05, nx: 3});
    // blinds
    for (let j = 1; j < 7; j++){
      const y = y0 + j * (y1 - y0) / 7;
      for (const m of [0, 2])
        pano('frente', a + m * w + 0.06, a + (m + 1) * w - 0.06, y - 0.01, y + 0.01, -0.035, 'liso', 0x7d888c);
    }
    if (k !== 1){
      const m0 = a + w, m1 = a + 2 * w, zt = -0.05, zb = -0.22;
      cuad([m0,y0+0.04,zb],[m1,y0+0.04,zb],[m1,y1-0.04,zt],[m0,y1-0.04,zt],'vidrio',0xa8b3b6);
      cuad([m0,y0+0.04,zb],[m0,y0+0.04,zt],[m0,y1-0.04,zt],[m0,y1-0.04,zt-0.01],'metal',NEG);
      cuad([m1,y0+0.04,zb],[m1,y0+0.04,zt],[m1,y1-0.04,zt],[m1,y1-0.04,zt-0.01],'metal',NEG);
      caja(m0, m1, y0 + 0.02, y0 + 0.06, zb - 0.01, -0.04, 'metal', NEG);
    }
  });
  aviso('frente', 6.99, 7.27, 2.0, 2.28, -0.07, 'PROSEGUR', {fondo: 0xe0ad2c, tinta: 0x1a1a1a});
  aviso('frente', 21.76, 21.98, 2.0, 2.25, -0.07, 'PROSEGUR', {fondo: 0xe0ad2c, tinta: 0x1a1a1a});
  aviso('frente', 5.82, 6.12, 3.0, 3.13, -0.07, '48 - 09', {fondo: 0x2f4a4c, tinta: 0xffffff});

  // floodlights
  for (const [x, y] of [[6.05, 3.75], [11.6, 3.95], [16.55, 3.95], [21.2, 3.95]]){
    caja(x - 0.03, x + 0.03, y, y + 0.08, -0.1, 0, 'metal', NEG);
    caja(x - 0.1, x + 0.1, y - 0.04, y + 0.1, -0.2, -0.08, 'metal', NEG);
  }
  // low vent
  caja(8.35, 8.85, 0.38, 0.62, -0.02, 0.01, 'metal', NEG);

  // ---------- LEFT FACADE (corner side) ----------
  // porch: floor, slab, end wall, low wall and fence
  caja(0.3, 1.9, 0, 0.1, 0.45, ZB, 'concreto', GR);
  caja(0, 1.9, 2.75, 2.9, 0.02, ZB, 'concreto', 0xa39d94);
  caja(0.3, 1.9, 0, 2.75, 8.8, ZB, 'concreto', W);
  caja(0.05, 0.32, 0, 0.42, 0.45, ZB, 'concreto', 0x9d9a94);
  baranda('izq', 0.48, 8.95, 0.42, 0.2, {alto: 2.2, color: NEG, cada: 0.16});
  for (const z of [0.5, 2.3, 3.4, 6.2, 8.9])
    caja(0.15, 0.23, 0.42, 2.75, z - 0.04, z + 0.04, 'metal', NEG);
  ventana('izq', 0.8, 3.6, 0.5, 2.5, 1.9, {vidrio: OSC, marco: NEG, nx: 4});
  caja(1.85, 1.9, 0.1, 2.3, 4.1, 5.1, 'metal', 0x2b2522);
  ventana('izq', 5.6, 8.4, 0.5, 2.5, 1.9, {vidrio: OSC, marco: NEG, nx: 4});

  // large upper window with narrow divided side leaves
  ventana('izq', 0.55, 1.05, 3.95, 5.1, 0.3, {vidrio: VID, marco: NEG});
  ventana('izq', 0.55, 1.05, 5.1, 5.6, 0.3, {vidrio: VID, marco: NEG});
  ventana('izq', 1.05, 3.45, 3.95, 5.6, 0.3, {vidrio: 0xa3afb2, marco: NEG});
  ventana('izq', 3.45, 3.95, 3.95, 5.1, 0.3, {vidrio: VID, marco: NEG});
  ventana('izq', 3.45, 3.95, 5.1, 5.6, 0.3, {vidrio: VID, marco: NEG});
  for (let j = 0; j < 6; j++)
    pano('izq', 1.13, 3.37, 4.3 + j * 0.12, 4.34 + j * 0.12, 0.26, 'liso', 0xd3dadb);
  caja(0.12, 0.3, 3.84, 3.95, 0.4, 4.15, 'concreto', 0xd0cec8);
  // small high window
  ventana('izq', 4.45, 5.8, 5.2, 5.65, 0.3, {vidrio: OSC, marco: NEG, nx: 2});
  caja(0.16, 0.3, 5.1, 5.2, 4.35, 5.9, 'concreto', 0xd0cec8);
  aviso('izq', 0.12, 0.72, 3.3, 3.6, 0.28, 'CARRERA 48', {fondo: 0x1f6b52, tinta: 0xffffff});

  // recessed planted terrace
  caja(0.3, 0.5, 2.9, 3.85, 6.1, 8.8, 'concreto', W);
  caja(0.5, 0.8, 2.9, 3.8, 6.1, 8.8, 'concreto', 0x6b5a45);
  for (let i = 0; i < 9; i++){
    const z = 6.15 + i * 0.29;
    caja(0.4, 0.75, 3.78, 4.15 + 0.08 * (i % 3), z, z + 0.27, 'liso', i % 2 ? 0x8d9440 : 0x6f8238);
  }
  ventana('izq', 6.4, 8.4, 2.95, 5.3, 1.9, {vidrio: OSC, marco: NEG, nx: 3});

  // ---------- BACK (inferred) ----------
  ventana('fondo', 2.6, 4.2, 4.0, 5.3, ZB, {vidrio: VID, marco: NEG, saliente: 0.05, nx: 2});
  ventana('fondo', 5.8, 7.4, 4.0, 5.3, ZB, {vidrio: VID, marco: NEG, saliente: 0.05, nx: 2});
  rejilla(9.6, 23.8, 1.95, 2.75, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: NEG, saliente: 0.05, nx: 3});
  }, {margenX: 0.5, margenY: 0});
}
