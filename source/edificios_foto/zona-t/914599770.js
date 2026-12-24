export const medidas = { ancho: 9.9, fondo: 16.3, alto: 7.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 9.9, D = 16.3, R = 0.2;
  const blanco = 0xe6e4df, sombra = 0xd3d0c9, junta = 0xb4b1aa, lateral = 0xd2cfc8;
  const alu = 0xc9cbcc, blancoMarco = 0xf0f0ee, negro = 0x1c1c1e, oro = 0xc9b06a;
  const vidrio = 0x5f7380, vidrioOsc = 0x39444b;

  // ---------- MASSING ----------
  // ground floor, with a real recess at the Kosher Express entrance
  caja(0, 1.7, 0, 2.65, R, 1.6, 'liso', blanco);
  caja(3.25, W, 0, 2.65, R, 1.6, 'liso', blanco);
  caja(0, W, 0, 2.65, 1.6, D, 'liso', lateral);
  // upper floor
  caja(0, W, 2.65, 5.6, R, D, 'liso', lateral);
  // front skin: piers and bands
  caja(0, 0.42, 0, 5.45, 0, R, 'liso', blanco);
  caja(4.55, 4.87, 0, 5.45, 0, R, 'liso', blanco);
  caja(9.42, W, 0, 5.45, 0, R, 'liso', blanco);
  caja(0.42, 4.55, 2.65, 3.08, 0, R, 'liso', blanco);
  caja(4.87, 9.42, 2.65, 3.08, 0, R, 'liso', blanco);
  caja(0.42, 4.55, 5.1, 5.45, 0, R, 'liso', sombra);
  caja(4.87, 9.42, 5.1, 5.45, 0, R, 'liso', sombra);
  // undersides
  cuad([0.42,2.65,0],[4.55,2.65,0],[4.55,2.65,R],[0.42,2.65,R], 'liso', sombra);
  cuad([4.87,2.65,0],[9.42,2.65,0],[9.42,2.65,R],[4.87,2.65,R], 'liso', sombra);
  cuad([0.42,5.1,0],[4.55,5.1,0],[4.55,5.1,R],[0.42,5.1,R], 'liso', sombra);
  cuad([4.87,5.1,0],[9.42,5.1,0],[9.42,5.1,R],[4.87,5.1,R], 'liso', sombra);

  // tall projecting parapet
  const P = -0.55;
  caja(0, W, 5.45, 6.95, P, R, 'liso', blanco);
  caja(0, W, 6.95, 7.0, P - 0.03, R + 0.03, 'liso', 0xc4c1ba);
  cuad([0,5.45,P],[W,5.45,P],[W,5.45,0],[0,5.45,0], 'liso', sombra);
  pano('frente', 0, W, 5.45, 5.5, P - 0.01, 'liso', 0xbdb9b1);
  pano('frente', 0, W, 5.79, 5.805, P - 0.01, 'liso', 0xcac7c0);

  // joints on the piers
  for (const y of [0.85, 1.7, 2.6, 3.5, 4.3]) {
    pano('frente', 0, 0.42, y, y + 0.02, -0.008, 'liso', junta);
    pano('frente', 4.55, 4.87, y, y + 0.02, -0.008, 'liso', junta);
    pano('frente', 9.42, W, y, y + 0.02, -0.008, 'liso', junta);
  }

  // ---------- UPPER WINDOWS ----------
  // left: louvre strip + a single big pane
  caja(0.42, 0.86, 3.08, 5.1, 0.12, R, 'metal', 0xa9adb0);
  for (let i = 0; i < 24; i++) {
    const y = 3.12 + i * 0.082;
    caja(0.44, 0.84, y, y + 0.035, 0.07, 0.12, 'metal', 0xdadcdc);
  }
  ventana('frente', 0.86, 4.55, 3.08, 5.1, R, {vidrio: vidrio, marco: blancoMarco, grosor: 0.07, saliente: 0.1});
  // right: wide pane + two narrow bays with a transom
  ventana('frente', 4.87, 7.62, 3.08, 5.1, R, {vidrio: vidrioOsc, marco: alu, grosor: 0.05, saliente: 0.08});
  for (const [a, b] of [[7.62, 8.52], [8.52, 9.42]]) {
    ventana('frente', a, b, 3.08, 4.28, R, {vidrio: vidrioOsc, marco: alu, grosor: 0.05, saliente: 0.08});
    ventana('frente', a, b, 4.28, 5.1, R, {vidrio: vidrioOsc, marco: alu, grosor: 0.05, saliente: 0.08});
  }
  // open top-hung sash
  const sash = (x0, x1, t0, t1, mat, col, o) => {
    const y = t => 5.04 - 0.4 * t, z = t => 0.11 - 0.42 * t - o;
    cuad([x0,y(t0),z(t0)],[x1,y(t0),z(t0)],[x1,y(t1),z(t1)],[x0,y(t1),z(t1)], mat, col);
  };
  sash(7.66, 8.5, 0, 1, 'vidrio', 0x8b9aa2, 0);
  sash(7.66, 8.5, 0, 0.09, 'metal', blancoMarco, 0.008);
  sash(7.66, 8.5, 0.91, 1, 'metal', blancoMarco, 0.008);
  sash(7.66, 7.71, 0, 1, 'metal', blancoMarco, 0.008);
  sash(8.45, 8.5, 0, 1, 'metal', blancoMarco, 0.008);

  // ---------- GROUND FLOOR: KOSHER EXPRESS ----------
  ventana('frente', 0.42, 1.42, 0.06, 2.65, R, {vidrio: vidrio, marco: alu, grosor: 0.06});
  // recessed entrance
  pano('frente', 1.7, 3.25, 0, 2.65, 1.59, 'liso', 0x17171a);
  pano('der', 0.2, 1.6, 0, 2.65, 1.71, 'liso', 0x3a3632);
  pano('izq', 0.2, 1.6, 0, 2.65, 3.24, 'liso', 0x3a3632);
  cuad([1.7,2.64,R],[3.25,2.64,R],[3.25,2.64,1.6],[1.7,2.64,1.6], 'liso', 0x2a2826);
  caja(1.7, 3.25, 0, 0.04, 0.02, 1.6, 'liso', 0xa58a68);
  caja(2.15, 2.75, 0.04, 0.06, 0.15, 0.5, 'liso', 0x2b2b2d);
  caja(1.64, 1.72, 0, 2.65, 0.08, 0.26, 'metal', alu);
  caja(3.23, 3.31, 0, 2.65, 0.08, 0.26, 'metal', alu);
  caja(1.64, 3.31, 2.4, 2.48, 0.06, 0.26, 'metal', alu);
  pano('frente', 1.72, 3.23, 2.48, 2.65, 0.14, 'vidrio', vidrioOsc);
  aviso('frente', 2.3, 2.68, 2.5, 2.62, 0.12, '79-25', {fondo: 0x2a2a2a, tinta: 0xe8e8e8});
  // yellow rope across the entrance, sagging
  const cy = t => 0.98 - 0.16 * 4 * t * (1 - t);
  for (let i = 0; i < 8; i++) {
    const t0 = i / 8, t1 = (i + 1) / 8;
    const x0 = 1.71 + 1.53 * t0, x1 = 1.71 + 1.53 * t1;
    cuad([x0,cy(t0),0.24],[x1,cy(t1),0.24],[x1,cy(t1)+0.04,0.24],[x0,cy(t0)+0.04,0.24], 'liso', 0xd9ab2c);
  }
  ventana('frente', 3.31, 4.12, 0.06, 2.65, R, {vidrio: vidrioOsc, marco: alu, grosor: 0.06});

  // folded concertina gates
  const reja = (x0, x1, n) => {
    for (let i = 0; i < n; i++) {
      const x = x0 + (x1 - x0 - 0.03) * i / (n - 1);
      const z = i % 2 ? 0.02 : 0.11;
      caja(x, x + 0.03, 0, 2.65, z, z + 0.04, 'metal', 0xd6d5d0);
    }
    for (const y of [0.12, 0.9, 1.7, 2.5]) caja(x0, x1, y, y + 0.035, 0.05, 0.12, 'metal', 0xc6c5c0);
    pano('frente', x0, x1, 0, 2.65, 0.19, 'liso', 0x3b3d3f);
  };
  reja(1.42, 1.64, 5);
  reja(4.12, 4.55, 8);
  reja(4.87, 5.27, 7);

  // ---------- GROUND FLOOR: LUVANIA ----------
  ventana('frente', 5.27, 6.42, 0.06, 2.65, R, {vidrio: vidrio, marco: alu, grosor: 0.05});
  ventana('frente', 6.42, 7.95, 0.02, 2.36, R, {vidrio: vidrioOsc, marco: alu, grosor: 0.05, nx: 2});
  ventana('frente', 6.42, 7.95, 2.36, 2.65, R, {vidrio: vidrioOsc, marco: alu, grosor: 0.05});
  ventana('frente', 7.95, 9.42, 0.06, 2.65, R, {vidrio: vidrio, marco: alu, grosor: 0.05});
  caja(7.06, 7.09, 0.8, 1.75, 0.06, R, 'metal', 0xe2e4e5);
  caja(7.28, 7.31, 0.8, 1.75, 0.06, R, 'metal', 0xe2e4e5);
  aviso('frente', 6.98, 7.4, 2.4, 2.52, 0.12, '79-27', {fondo: 0x2a2a2a, tinta: 0xe8e8e8});
  pano('frente', 7.62, 7.84, 1.75, 2.1, 0.13, 'liso', 0x9c2430);
  // aluminium plinths
  caja(0.42, 1.42, 0, 0.08, 0.1, R, 'metal', 0x9a9c9d);
  caja(5.27, 6.42, 0, 0.08, 0.1, R, 'metal', 0x9a9c9d);
  caja(7.95, 9.42, 0, 0.08, 0.1, R, 'metal', 0x9a9c9d);

  // sign band: blank beige panel + black Luvania sign
  caja(4.62, 6.2, 2.56, 3.2, -0.12, 0, 'liso', 0xcfc9bb);
  caja(6.2, W, 2.56, 3.2, -0.14, 0, 'liso', negro);
  cuad([4.62,2.56,-0.12],[W,2.56,-0.12],[W,2.56,0],[4.62,2.56,0], 'liso', 0x55534f);
  aviso('frente', 7.15, 9.0, 2.75, 3.16, -0.15, 'Luvania', {fondo: negro, tinta: 0xf4f4f2});
  aviso('frente', 7.35, 8.85, 2.6, 2.73, -0.15, 'INNOVACIÓN ESTÉTICA', {fondo: negro, tinta: 0xd8d8d6});
  const flor = (cx, cyy, r, n, col, a0, a1, z) => {
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, s = 0.26;
      const p = (rr, aa) => [cx + rr * Math.cos(aa), cyy + rr * Math.sin(aa), z];
      cuad(p(0, a), p(r * 0.6, a - s), p(r, a), p(r * 0.6, a + s), 'liso', col);
    }
  };
  flor(8.62, 3.07, 0.12, 8, 0xe0b04a, 0, Math.PI * 2, -0.165);
  flor(9.55, 2.86, 0.29, 8, 0x77777a, 0, Math.PI * 2, -0.155);

  // ---------- KOSHER EXPRESS SIGN ----------
  const disco = (cx, cyy, r, z, col) => {
    const n = 20, p = i => [cx + r * Math.cos(i * 2 * Math.PI / n), cyy + r * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cyy, z], p(i), p(i + 1), p(i + 2), 'liso', col);
  };
  const mx = 2.85, my = 6.2;
  caja(mx - 0.17, mx + 0.17, my - 0.17, my + 0.17, P - 0.04, P, 'liso', negro);
  disco(mx, my, 0.28, P - 0.045, negro);
  disco(mx, my, 0.26, P - 0.052, oro);
  disco(mx, my, 0.24, P - 0.059, negro);
  aviso('frente', mx - 0.16, mx + 0.16, my - 0.04, my + 0.17, P - 0.066, 'KE', {fondo: negro, tinta: oro});
  aviso('frente', mx - 0.12, mx + 0.12, my - 0.17, my - 0.05, P - 0.066, 'כשר', {fondo: negro, tinta: oro});
  aviso('frente', 3.16, 6.8, 6.1, 6.64, P - 0.02, 'Kosher Express', {fondo: blanco, tinta: 0x29282a});
  // Market & Grill plaque with rounded ends
  disco(5.8, 6.0, 0.105, P - 0.03, oro);
  disco(6.7, 6.0, 0.105, P - 0.03, oro);
  caja(5.8, 6.7, 5.895, 6.105, P - 0.03, P, 'liso', oro);
  disco(5.8, 6.0, 0.085, P - 0.038, negro);
  disco(6.7, 6.0, 0.085, P - 0.038, negro);
  aviso('frente', 5.8, 6.7, 5.915, 6.085, P - 0.038, 'Market & Grill', {fondo: negro, tinta: 0xe9dcae});

  // small cable brackets on the end piers
  caja(0.1, 0.2, 4.75, 5.05, -0.1, 0, 'metal', 0x2c2c2c);
  caja(9.6, 9.72, 5.0, 5.3, -0.1, 0, 'metal', 0x2c2c2c);

  // ---------- ROOF ----------
  techo(0.15, W - 0.15, R, D - 0.15, 5.62, 'concreto', 0x8f8c86);
  caja(0, 0.15, 5.6, 6.2, R, D, 'liso', lateral);
  caja(W - 0.15, W, 5.6, 6.2, R, D, 'liso', lateral);
  caja(0.15, W - 0.15, 5.6, 6.0, D - 0.15, D, 'liso', lateral);
  // skylight and service box
  caja(3.4, 6.4, 5.6, 5.9, 6.2, 9.2, 'liso', 0xb9b6af);
  inclinado(3.4, 6.4, 5.9, 6.2, 6.3, 7.7, 'vidrio', 0x8fa0a8);
  inclinado(3.4, 6.4, 6.3, 7.7, 5.9, 9.2, 'vidrio', 0x8fa0a8);
  cuad([3.4,5.9,6.2],[3.4,5.9,9.2],[3.4,6.3,7.7],[3.4,6.3,7.7], 'metal', alu);
  cuad([6.4,5.9,6.2],[6.4,5.9,9.2],[6.4,6.3,7.7],[6.4,6.3,7.7], 'metal', alu);
  caja(7.3, 8.9, 5.6, 6.6, 12.4, 14.2, 'concreto', 0xaaa69e);

  // ---------- BACK (inferred) ----------
  for (const [a, b] of [[0.9, 2.9], [3.95, 5.95], [7.0, 9.0]]) {
    ventana('fondo', a, b, 3.6, 4.9, D - 0.07, {vidrio: vidrioOsc, marco: alu, nx: 2});
    pano('fondo', a, b, 3.6, 4.9, D - 0.02, 'vidrio', vidrioOsc);
  }
  pano('fondo', 0, W, 2.62, 2.7, D - 0.001, 'liso', junta);
}
