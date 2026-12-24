export const medidas = { ancho: 4.0, fondo: 16.1, alto: 33.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb2432f, ROJO2 = 0x8e3527, ACERO = 0x6f7673, ACERO2 = 0x565d5b;
  const ANT = 0xbcc1c1, AMAR = 0xe6d04c, NEGRO = 0x2b2d2f, BLANCO = 0xdcdcd6;

  // ---------- helpers ----------
  const cruz = (a, b) => [a[1]*b[2]-a[2]*b[1], a[2]*b[0]-a[0]*b[2], a[0]*b[1]-a[1]*b[0]];
  const norma = (a) => { const l = Math.sqrt(a[0]*a[0]+a[1]*a[1]+a[2]*a[2]); return [a[0]/l, a[1]/l, a[2]/l]; };
  const mas = (p, u, s, v, t) => [p[0]+u[0]*s+v[0]*t, p[1]+u[1]*s+v[1]*t, p[2]+u[2]*s+v[2]*t];
  function ejes(p, q){
    const d = norma([q[0]-p[0], q[1]-p[1], q[2]-p[2]]);
    const ref = Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
    const u = norma(cruz(d, ref));
    return [u, norma(cruz(d, u))];
  }
  function barra(p, q, w, color){
    const e = ejes(p, q), h = w/2, o = [0, 0, 0];
    for (let i = 0; i < 2; i++)
      cuad(mas(p, e[i], -h, o, 0), mas(p, e[i], h, o, 0), mas(q, e[i], h, o, 0), mas(q, e[i], -h, o, 0), 'metal', color);
  }
  function tubo(p, q, w, color){
    const e = ejes(p, q), h = w/2, s = [[-h,-h],[h,-h],[h,h],[-h,h]];
    for (let i = 0; i < 4; i++){
      const a = s[i], b = s[(i+1)%4];
      cuad(mas(p, e[0], a[0], e[1], a[1]), mas(p, e[0], b[0], e[1], b[1]),
           mas(q, e[0], b[0], e[1], b[1]), mas(q, e[0], a[0], e[1], a[1]), 'metal', color);
    }
  }
  function cilindro(cx, cz, r0, r1, y0, y1, n, color){
    for (let i = 0; i < n; i++){
      const a = i*2*Math.PI/n, b = (i+1)*2*Math.PI/n;
      cuad([cx+r0*Math.cos(a), y0, cz+r0*Math.sin(a)], [cx+r0*Math.cos(b), y0, cz+r0*Math.sin(b)],
           [cx+r1*Math.cos(b), y1, cz+r1*Math.sin(b)], [cx+r1*Math.cos(a), y1, cz+r1*Math.sin(a)], 'liso', color);
    }
  }

  // ---------- lot slab ----------
  caja(0, 3.4, 0, 0.1, 0, 16.1, 'concreto', 0x9a968c);
  cuad([3.4, 0.1, 0], [3.4, 0.1, 16.1], [4.0, 0.1, 16.1], [3.4, 0.1, 0], 'concreto', 0x9a968c);

  // ---------- low front booth (orange brick, white roof, glazed front) ----------
  caja(0.2, 3.0, 0, 2.6, 0.35, 3.3, 'ladrillo', 0xb5633f);
  caja(0.08, 3.12, 2.6, 2.78, 0.15, 3.45, 'metal', BLANCO);
  ventana('frente', 0.24, 1.8, 0.12, 2.24, 0.35, {vidrio: 0x50626a, marco: BLANCO, nx: 2, ny: 2});
  ventana('frente', 1.84, 2.96, 0.12, 2.24, 0.35, {vidrio: 0x50626a, marco: BLANCO, nx: 1, ny: 2});
  aviso('frente', 0.35, 2.85, 2.27, 2.57, 0.31, 'PARQUEADERO', {fondo: 0xe2b93b, tinta: 0x2b2d2f});
  ventana('der', 0.8, 2.6, 1.0, 2.0, 3.0, {vidrio: 0x50626a, marco: BLANCO, nx: 3, ny: 1});

  // ---------- white corrugated shed between pole and mast ----------
  caja(0.2, 2.9, 0, 2.5, 5.4, 11.7, 'metal', 0xc9cbc6);
  // glazed front of the shed (inferred: hidden behind the booth and the hedge)
  ventana('frente', 0.25, 2.85, 0.14, 2.42, 5.4, {vidrio: 0x50626a, marco: BLANCO, nx: 3, ny: 2});
  inclinado(0.1, 3.05, 2.5, 5.3, 2.85, 11.8, 'metal', 0xdedfda);
  cuad([2.9, 2.5, 5.4], [2.9, 2.5, 11.7], [2.9, 2.84, 11.7], [2.9, 2.5, 5.4], 'metal', 0xc9cbc6);
  cuad([0.2, 2.5, 5.4], [0.2, 2.5, 11.7], [0.2, 2.84, 11.7], [0.2, 2.5, 5.4], 'metal', 0xc9cbc6);
  pano('fondo', 0.2, 2.9, 2.5, 2.84, 11.7, 'metal', 0xc9cbc6);
  for (let i = 0; i < 21; i++) caja(2.88, 2.94, 0.1, 2.5, 5.5+i*0.3, 5.58+i*0.3, 'metal', 0xb4b7b2);
  caja(2.88, 2.97, 0.1, 2.15, 9.2, 10.2, 'metal', 0x7d8583);

  // ---------- side fence following the oblique boundary ----------
  const xf = (z) => 3.4 + 0.6*z/16.1;
  const muro = 0x8f8c84;
  cuad([xf(0), 0, 0], [xf(16.1), 0, 16.1], [xf(16.1), 0.7, 16.1], [xf(0), 0.7, 0], 'concreto', muro);
  cuad([xf(0)-0.15, 0, 0], [xf(16.1)-0.15, 0, 16.1], [xf(16.1)-0.15, 0.7, 16.1], [xf(0)-0.15, 0.7, 0], 'concreto', muro);
  cuad([xf(0)-0.15, 0.7, 0], [xf(16.1)-0.15, 0.7, 16.1], [xf(16.1), 0.7, 16.1], [xf(0), 0.7, 0], 'concreto', 0xa5a298);
  cuad([xf(0)-0.15, 0, 0], [xf(0), 0, 0], [xf(0), 0.7, 0], [xf(0)-0.15, 0.7, 0], 'concreto', muro);
  for (let i = 0; i < 7; i++){
    const z = 0.06 + i*2.65;
    caja(xf(z)-0.12, xf(z)-0.03, 0.6, 2.9, z, z+0.09, 'metal', 0xe2e4e0);
  }
  for (let i = 1; i < 53; i++){
    const z = i*0.3, x = xf(z)-0.075;
    cuad([x, 0.65, z], [x, 0.65, z+0.03], [x, 2.6, z+0.03], [x, 2.6, z], 'metal', 0x8b918e);
  }
  for (const y of [0.9, 1.7, 2.55]) barra([xf(0.1)-0.075, y, 0.1], [xf(15.95)-0.075, y, 15.95], 0.05, 0x8b918e);

  // ---------- billboard column ----------
  const px = 1.45, pz = 4.3;
  caja(px-0.8, px+0.8, 0, 0.35, pz-0.8, pz+0.8, 'concreto', 0x89857c);
  cilindro(px, pz, 0.54, 0.52, 0.3, 5.0, 16, ROJO);
  cilindro(px, pz, 0.68, 0.68, 4.88, 5.02, 16, ROJO2);
  cilindro(px, pz, 0.68, 0.68, 5.08, 5.22, 16, ROJO2);
  caja(px-0.48, px+0.48, 4.88, 5.22, pz-0.48, pz+0.48, 'metal', ROJO2);
  cilindro(px, pz, 0.51, 0.46, 5.0, 16.6, 16, ROJO);
  cilindro(px, pz, 0.62, 0.62, 16.0, 16.5, 16, ROJO2);
  // ladder on the front side of the column
  const lz = pz-0.72;
  tubo([px-0.2, 0.1, lz], [px-0.2, 17, lz], 0.05, 0x5b4a3c);
  tubo([px+0.2, 0.1, lz], [px+0.2, 17, lz], 0.05, 0x5b4a3c);
  for (let i = 0; i < 46; i++) barra([px-0.2, 0.4+i*0.36, lz], [px+0.2, 0.4+i*0.36, lz], 0.04, 0x5b4a3c);
  for (let i = 0; i < 6; i++){
    barra([px-0.2, 2+i*2.7, lz], [px-0.2, 2+i*2.7, pz-0.4], 0.05, 0x5b4a3c);
    barra([px+0.2, 2+i*2.7, lz], [px+0.2, 2+i*2.7, pz-0.4], 0.05, 0x5b4a3c);
  }

  // ---------- billboard structure ----------
  const z0 = -1.4, L = 11.8, z1 = z0+L, b0 = 17.55, b1 = 23.4, cara = 1.95;
  caja(px-0.3, px+0.3, 16.4, 17.0, z0+0.1, z1-0.1, 'metal', ROJO);
  caja(2.7, 2.82, 16.82, 17.0, z0+0.1, z1-0.1, 'metal', ROJO2);
  caja(0.6, 0.72, 16.82, 17.0, z0+0.1, z1-0.1, 'metal', ROJO2);
  for (let i = 0; i < 9; i++){
    const z = z0+0.15+i*(L-0.42)/8;
    caja(0.6, 2.82, 16.84, 16.98, z, z+0.12, 'metal', ROJO2);
    caja(1.68, 1.8, 16.95, b1-0.05, z, z+0.12, 'metal', ACERO2);
    tubo([0.68, 16.98, z+0.06], [0.95, b1-0.2, z+0.06], 0.07, ACERO2);
    for (let k = 0; k < 4; k++){
      const ya = 17.1+k*1.55, xa = 0.68+k*0.065;
      barra([xa, ya, z+0.06], [1.72, ya+1.5, z+0.06], 0.06, ACERO2);
      barra([xa, ya, z+0.06], [1.72, ya, z+0.06], 0.06, ACERO2);
    }
    // catwalk railing in front
    barra([2.76, 16.98, z+0.06], [2.76, 17.95, z+0.06], 0.05, ACERO2);
    barra([1.9, 17.6, z+0.06], [2.76, 17.0, z+0.06], 0.05, ACERO2);
  }
  techo(1.9, 2.75, z0+0.15, z1-0.15, 17.01, 'metal', 0x6b5a50);
  barra([2.76, 17.95, z0+0.2], [2.76, 17.95, z1-0.2], 0.05, ACERO2);
  barra([2.76, 17.5, z0+0.2], [2.76, 17.5, z1-0.2], 0.04, ACERO2);
  for (let k = 0; k < 4; k++) barra([0.75+k*0.065, 17.1+k*1.55, z0+0.2], [0.75+k*0.065, 17.1+k*1.55, z1-0.2], 0.06, ACERO2);
  caja(2.8, 2.86, 16.75, 17.2, z0+0.3, z0+1.9, 'liso', 0xd5d8d8);

  // panel
  caja(1.78, cara, b0, b1, z0, z1, 'liso', AMAR);
  pano('izq', z0+0.05, z1-0.05, b0+0.05, b1-0.05, 1.77, 'metal', 0x9b9d98);
  const Z = (u) => z0+u*L, Y = (v) => b1-v*(b1-b0);
  const texto = (u0, u1, v0, v1, t) => aviso('der', Z(u0), Z(u1), Y(v1), Y(v0), cara+0.02, t, {fondo: AMAR, tinta: 0x38342b});
  for (let i = 0; i < 3; i++)
    cuad([cara+0.02, Y(0.125+i*0.035), Z(0.055)], [cara+0.02, Y(0.105+i*0.035), Z(0.09)],
         [cara+0.02, Y(0.125+i*0.035), Z(0.09)], [cara+0.02, Y(0.145+i*0.035), Z(0.055)], 'liso', 0x38342b);
  texto(0.1, 0.4, 0.07, 0.22, 'Bancolombia');
  texto(0.05, 0.54, 0.25, 0.35, 'Pasar plata entre bancos*');
  texto(0.05, 0.56, 0.35, 0.45, 'con llaves es como sonreír.');
  texto(0.05, 0.35, 0.46, 0.67, 'Gratis.');
  texto(0.05, 0.33, 0.7, 0.79, 'Elígelas en tu app');

  // illustration: ribbon and person
  const poli = (pts, d, col) => cuad(...pts.map(p => [cara+d, Y(p[1]), Z(p[0])]), 'liso', col);
  const arco = (r0, r1, d, col) => {
    for (let i = 0; i < 12; i++){
      const a = Math.PI*(0.42+i*1.15/12), b = Math.PI*(0.42+(i+1)*1.15/12);
      const q = (r, t) => [0.695+r*Math.cos(t)/L, 0.7-r*Math.sin(t)/(b1-b0)];
      poli([q(r0, a), q(r1, a), q(r1, b), q(r0, b)], d, col);
    }
  };
  arco(1.02, 1.24, 0.02, 0x4fb3b0);
  arco(0.82, 1.02, 0.02, 0xe58a5a);
  arco(0.64, 0.82, 0.02, 0xd98fb5);
  const zig = [[0.83,0.42],[0.875,0.36],[0.89,0.46],[0.93,0.36],[0.945,0.27],[0.9,0.24],[0.86,0.27]];
  for (let i = 0; i < zig.length-1; i++){
    const a = zig[i], b = zig[i+1];
    poli([[a[0]-0.007, a[1]-0.02], [a[0]+0.007, a[1]+0.02], [b[0]+0.007, b[1]+0.02], [b[0]-0.007, b[1]-0.02]], 0.02, 0xdf9bb4);
  }
  poli([[0.655,0.62],[0.7,0.53],[0.73,0.55],[0.7,0.86]], 0.025, 0x3b3f58);
  poli([[0.72,0.54],[0.83,0.54],[0.85,0.99],[0.705,0.99]], 0.03, 0xd996ae);
  poli([[0.72,0.54],[0.74,0.62],[0.71,0.83],[0.675,0.78]], 0.035, 0xcf88a2);
  poli([[0.82,0.54],[0.86,0.6],[0.875,0.8],[0.83,0.8]], 0.035, 0xcf88a2);
  poli([[0.69,0.77],[0.79,0.69],[0.8,0.74],[0.71,0.84]], 0.04, 0xe0a0b7);
  poli([[0.785,0.65],[0.82,0.65],[0.82,0.75],[0.785,0.75]], 0.045, 0x7a4a33);
  poli([[0.79,0.62],[0.808,0.62],[0.808,0.71],[0.79,0.71]], 0.05, NEGRO);
  poli([[0.76,0.48],[0.79,0.48],[0.795,0.56],[0.755,0.56]], 0.04, 0x6d402c);
  poli([[0.75,0.36],[0.803,0.36],[0.797,0.51],[0.76,0.51]], 0.045, 0x7f4d35);
  poli([[0.745,0.33],[0.805,0.32],[0.808,0.39],[0.743,0.41]], 0.05, 0x27201d);
  poli([[0.767,0.455],[0.793,0.455],[0.788,0.475],[0.772,0.475]], 0.05, 0xf2ece4);
  poli([[0.715,0.92],[0.845,0.92],[0.85,0.995],[0.705,0.995]], 0.04, 0x39465f);

  // floodlights: four above, five below
  for (let i = 0; i < 4; i++){
    const z = Z(0.13+i*0.245);
    barra([1.86, b1-0.1, z], [3.05, b1+0.75, z], 0.06, ACERO2);
    caja(2.95, 3.25, b1+0.65, b1+0.8, z-0.16, z+0.16, 'metal', NEGRO);
  }
  for (let i = 0; i < 5; i++){
    const z = Z(0.12+i*0.2);
    barra([2.76, 17.0, z], [3.05, 18.0, z], 0.06, ACERO2);
    caja(2.9, 3.18, 17.95, 18.13, z-0.18, z+0.18, 'metal', NEGRO);
  }

  // ---------- telecom lattice mast ----------
  const tx = 1.98, tz = 14.0, top = 30.6;
  const semi = (y) => y < 20 ? 1.6-0.75*y/20 : 0.85-0.15*(y-20)/10.6;
  const S = [[-1,-1],[1,-1],[1,1],[-1,1]];
  const nodo = (i, y) => [tx+S[i%4][0]*semi(y), y, tz+S[i%4][1]*semi(y)];
  for (let i = 0; i < 4; i++){
    const n = nodo(i, 0);
    caja(n[0]-0.25, n[0]+0.25, 0, 0.35, n[2]-0.25, n[2]+0.25, 'concreto', 0x8d8a82);
    tubo(nodo(i, 0.1), nodo(i, 20), 0.17, ACERO);
    tubo(nodo(i, 20), nodo(i, top), 0.13, ACERO);
  }
  let y = 0.3, k = 0;
  while (y < top-0.3){
    let s = y+semi(y)*1.25;
    if (s > top-0.6) s = top;
    for (let i = 0; i < 4; i++){
      barra(nodo(i, y), nodo(i+1, s), 0.08, ACERO);
      barra(nodo(i+1, y), nodo(i, s), 0.08, ACERO);
      barra(nodo(i, s), nodo(i+1, s), 0.08, ACERO2);
    }
    if (k % 3 === 0) barra(nodo(0, s), nodo(2, s), 0.06, ACERO2);
    y = s; k++;
  }
  // inner ladder and feeder cables
  caja(tx-0.32, tx-0.27, 0.1, top, tz-0.03, tz+0.03, 'metal', ACERO2);
  caja(tx+0.07, tx+0.12, 0.1, top, tz-0.03, tz+0.03, 'metal', ACERO2);
  for (let i = 0; i < 60; i++) barra([tx-0.3, 0.5+i*0.5, tz], [tx+0.1, 0.5+i*0.5, tz], 0.035, ACERO2);
  caja(tx+0.2, tx+0.42, 0.1, top, tz-0.2, tz-0.1, 'metal', 0xa9afae);
  caja(tx+0.2, tx+0.34, 0.1, top, tz+0.1, tz+0.18, 'metal', 0x3d4242);

  // top hexagonal platform
  const hex = (r, i, yy) => { const a = Math.PI/6+i*Math.PI/3; return [tx+r*Math.cos(a), yy, tz+r*Math.sin(a)]; };
  for (let i = 0; i < 6; i++){
    cuad(hex(0.75, i, 30.3), hex(1.65, i, 30.3), hex(1.65, i+1, 30.3), hex(0.75, i+1, 30.3), 'metal', 0x4c5150);
    cuad(hex(1.65, i, 30.12), hex(1.65, i+1, 30.12), hex(1.65, i+1, 30.42), hex(1.65, i, 30.42), 'metal', 0x5a5a57);
    tubo(hex(1.7, i, 31.3), hex(1.7, i+1, 31.3), 0.06, ACERO);
    tubo(hex(0.3, i, 30.25), hex(1.7, i, 30.25), 0.1, ACERO2);
    barra(hex(0.75, i, 28.9), hex(1.6, i, 30.2), 0.08, ACERO);
    tubo(hex(1.7, i, 29.5), hex(1.7, i, 32.3), 0.07, ACERO);
  }
  const antena = (x, z, ya, yb, w) => caja(x-w/2, x+w/2, ya, yb, z-w/2, z+w/2, 'liso', ANT);
  for (let i = 0; i < 6; i++){
    const p = hex(1.72, i, 0), q = hex(1.72, i+1, 0);
    antena(p[0], p[2], 30.5+(i%2)*0.2, 32.5+(i%3)*0.2, 0.24);
    const m = [(p[0]+q[0])/2, (p[2]+q[2])/2];
    tubo([m[0], 29.2, m[1]], [m[0], 31.7, m[1]], 0.06, ACERO);
    if (i % 2 === 0) antena(m[0], m[1], 28.7, 30.6, 0.28);
    else antena(m[0], m[1], 30.4, 31.9, 0.2);
  }
  // radio units under the platform
  for (let i = 0; i < 4; i++){
    const n = nodo(i, 27.8);
    const x = n[0]+S[i][0]*0.12, z = n[2]+S[i][1]*0.12;
    caja(x-0.17, x+0.17, 27.2, 28.3, z-0.17, z+0.17, 'liso', i === 1 ? 0x8a4a38 : 0x9da3a3);
  }
  // lightning rod
  barra([tx, 30.2, tz], [tx, 33.5, tz], 0.06, ACERO2);
  barra(nodo(0, top), nodo(2, top), 0.08, ACERO2);
  barra(nodo(1, top), nodo(3, top), 0.08, ACERO2);

  // middle antenna sectors
  for (let i = 0; i < 4; i++){
    const n0 = nodo(i, 22), n1 = nodo(i, 23.4);
    const ex = tx+S[i][0]*1.6, ez = tz+S[i][1]*1.6;
    tubo(n0, [ex, 22, ez], 0.07, ACERO);
    tubo(n1, [ex, 23.4, ez], 0.07, ACERO);
    tubo([ex, 21.5, ez], [ex, 24.4, ez], 0.07, ACERO);
    antena(ex+S[i][0]*0.08, ez+S[i][1]*0.08, 21.9+(i%2)*0.3, 23.9+(i%2)*0.4, 0.26);
    if (i % 2 === 0) caja(ex-0.15, ex+0.15, 21.4, 21.9, ez-0.15, ez+0.15, 'liso', 0x9da3a3);
  }
  // small side bracket lower on the mast
  const yb = 19.6, zb = tz+semi(yb);
  tubo([tx+0.5, yb, zb-0.05], [tx+0.5, yb, zb+0.6], 0.06, ACERO);
  tubo([tx+0.5, yb-1.6, zb+0.6], [tx+0.5, yb+0.7, zb+0.6], 0.06, ACERO);
}
