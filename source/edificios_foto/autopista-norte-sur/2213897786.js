export const medidas = { ancho: 8.5, fondo: 15.6, alto: 8.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEG = 0x292b30, NEG2 = 0x222429, SIGN = 0x24272d, LIN = 0x17181b, VID = 0x55636a, VOSC = 0x20282d;
  const ALU = 0x8d9296, BLA = 0xf0f0ee, ROJO = 0xd8322c, ORO = 0xc9a03a, PINT = 0xe8503c;

  // ---------- helpers ----------
  const tri = (a, b, c, m, col) =>
    cuad(a, b, [(b[0]+c[0])/2, (b[1]+c[1])/2, (b[2]+c[2])/2], c, m, col);
  const prisma = (pts, y0, y1, mat, col, colTop) => {
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i+1) % n];
      cuad([a[0],y0,a[1]], [b[0],y0,b[1]], [b[0],y1,b[1]], [a[0],y1,a[1]], mat, col);
    }
    for (let i = 1; i < n-1; i++) {
      const a = pts[0], b = pts[i], c = pts[i+1];
      tri([a[0],y1,a[1]], [b[0],y1,b[1]], [c[0],y1,c[1]], mat, colTop);
      if (y0 > 0) tri([a[0],y0,a[1]], [b[0],y0,b[1]], [c[0],y0,c[1]], mat, col);
    }
  };
  const K = Math.SQRT1_2;
  // chamfer planes: t = metres along the chamfer, o = outward offset
  const U = (t, y, o) => [6.6 + (t+o)*K, y, -0.5 + (t-o)*K];
  const G = (t, y, o) => [6.7 + (t+o)*K, y, (t-o)*K];
  const LU = 2.475, LG = 1.838;
  const ob = (M, t0, t1, y0, y1, o, mat, col) =>
    cuad(M(t0,y0,o), M(t1,y0,o), M(t1,y1,o), M(t0,y1,o), mat, col);
  const obox = (M, t0, t1, y0, y1, o0, o1, mat, col) => {
    ob(M, t0, t1, y0, y1, o1, mat, col);
    cuad(M(t0,y0,o0), M(t0,y0,o1), M(t0,y1,o1), M(t0,y1,o0), mat, col);
    cuad(M(t1,y0,o0), M(t1,y0,o1), M(t1,y1,o1), M(t1,y1,o0), mat, col);
    cuad(M(t0,y1,o0), M(t1,y1,o0), M(t1,y1,o1), M(t0,y1,o1), mat, col);
    cuad(M(t0,y0,o0), M(t1,y0,o0), M(t1,y0,o1), M(t0,y0,o1), mat, col);
  };
  const F = {
    A:'010 101 111 101 101', U:'101 101 101 101 111', T:'111 010 010 010 010', E:'111 100 110 100 111',
    C:'111 100 100 100 111', O:'111 101 101 101 111', N:'1001 1101 1011 1001 1001', R:'110 101 110 101 101',
    M:'10001 11011 10101 10001 10001', S:'111 100 111 001 111', L:'100 100 100 100 111', I:'1 1 1 1 1',
    B:'110 101 110 101 110', D:'110 101 101 101 110', P:'111 101 111 100 100', Q:'111 101 101 111 001',
    Z:'111 001 010 100 111', a:'111 001 111 101 111', t:'010 111 010 010 011', e:'111 101 111 100 111',
    '1':'01 11 01 01 01', '2':'111 001 111 100 111', '4':'101 101 111 001 001', '5':'111 100 111 001 111',
    '6':'111 100 111 101 111', '8':'111 101 111 101 111', ' ':'00 00 00 00 00'
  };
  const letras = (P, txt, u0, u1, y0, y1, col) => {
    const gl = txt.split('').map(c => F[c].split(' '));
    let tot = -1;
    gl.forEach(g => { tot += g[0].length + 1; });
    const w = (u1-u0)/tot, h = (y1-y0)/5;
    let cx = 0;
    gl.forEach(g => {
      const n = g[0].length;
      for (let r = 0; r < 5; r++) {
        let i = 0;
        while (i < n) {
          if (g[r][i] !== '1') { i++; continue; }
          let j = i;
          while (j < n && g[r][j] === '1') j++;
          const a = u0 + (cx+i)*w, b = u0 + (cx+j)*w, yb = y1 - (r+1)*h, yt = y1 - r*h;
          cuad(P(a,yb), P(b,yb), P(b,yt), P(a,yt), 'liso', col);
          i = j;
        }
      }
      cx += n + 1;
    });
  };

  // ---------- volumes ----------
  prisma([[0.11,3.5],[7.85,3.5],[7.85,15.6],[0.5,15.6]], 0, 7.1, 'liso', NEG, 0x77756f);
  prisma([[0,0],[6.7,0],[8.0,1.3],[8.0,3.5],[0.11,3.5]], 0, 3.25, 'liso', NEG2, NEG2);
  prisma([[0,-0.62],[6.65,-0.62],[8.42,1.15],[8.42,3.5],[0.11,3.5]], 3.25, 3.95, 'liso', NEG2, NEG2);
  prisma([[0,-0.5],[6.6,-0.5],[8.35,1.25],[8.35,3.5],[0.11,3.5]], 3.95, 7.3, 'liso', NEG, 0x6a6864);
  // big sign parapet, mitred around the corner
  prisma([[0,-0.62],[6.65,-0.62],[6.55,-0.35],[0,-0.35]], 6.9, 8.4, 'liso', SIGN, SIGN);
  prisma([[6.65,-0.62],[8.42,1.15],[8.15,1.25],[6.55,-0.35]], 6.9, 8.4, 'liso', SIGN, SIGN);
  prisma([[8.42,1.15],[8.42,3.5],[8.15,3.5],[8.15,1.25]], 6.9, 8.4, 'liso', SIGN, SIGN);
  // rear roof copings
  caja(7.67, 7.85, 7.1, 7.32, 3.5, 15.6, 'liso', NEG2);
  caja(0.5, 7.67, 7.1, 7.32, 15.42, 15.6, 'liso', NEG2);
  prisma([[0.11,3.5],[0.29,3.5],[0.68,15.42],[0.5,15.42]], 7.1, 7.32, 'liso', NEG2, NEG2);

  // ---------- panel joints ----------
  for (let y = 0.45; y < 7; y += 0.45) pano('der', 3.5, 15.6, y, y+0.03, 7.86, 'liso', LIN);
  for (let y = 6.1; y < 6.9; y += 0.38) {
    pano('frente', 0, 6.6, y, y+0.03, -0.51, 'liso', LIN);
    ob(U, 0, LU, y, y+0.03, 0.01, 'liso', LIN);
    pano('der', 1.25, 3.5, y, y+0.03, 8.36, 'liso', LIN);
  }
  for (let y = 4.3; y < 6; y += 0.42) pano('frente', 0, 0.95, y, y+0.03, -0.51, 'liso', LIN);

  // ---------- ground floor, front ----------
  [[0.42,1.05],[4.08,4.55],[6.56,6.7]].forEach(q => {
    caja(q[0], q[1], 0, 3.25, -0.1, 0, 'liso', NEG);
    for (let y = 0.45; y < 3.1; y += 0.45) pano('frente', q[0], q[1], y, y+0.03, -0.11, 'liso', LIN);
  });
  caja(1.05, 4.08, 0, 0.42, -0.06, 0, 'liso', NEG);
  ventana('frente', 1.2, 3.95, 0.5, 2.35, 0, {vidrio: VOSC, marco: 0x15161a, nx: 2});
  aviso('frente', 1.72, 2.35, 0.62, 2.15, -0.07, 'RACING', {fondo: 0xc9cbc9, tinta: 0x202226});
  aviso('frente', 2.68, 3.86, 1.9, 2.2, -0.07, 'CONTACTANOS', {fondo: VOSC, tinta: PINT});
  aviso('frente', 2.68, 3.86, 1.4, 1.84, -0.07, '3103339953', {fondo: VOSC, tinta: PINT});
  letras((u, y) => [u, y, -0.07], '2MZ', 1.8, 2.5, 0.12, 0.34, 0xd5d5d2);
  // second shop opening with roller-shutter housing
  ventana('frente', 4.62, 6.5, 0.12, 2.4, 0, {vidrio: VOSC, marco: 0x1a1b1f, nx: 2});
  caja(4.6, 6.52, 2.42, 2.8, -0.08, 0, 'metal', 0x303238);
  for (let i = 0; i < 4; i++) pano('frente', 4.6, 6.52, 2.48+i*0.08, 2.5+i*0.08, -0.09, 'liso', LIN);
  caja(4.55, 6.56, 0, 0.1, -0.16, 0, 'concreto', 0xa9a59c);
  [['RECIBIMOS',1.98,2.26],['TU',1.7,1.94],['MOTO USADA',1.36,1.66],['COMO PARTE',0.96,1.24],['DE PAGO',0.66,0.92]]
    .forEach((r, i) => aviso('frente', i === 1 ? 5.3 : 4.85, i === 1 ? 5.8 : 6.35, r[1], r[2], -0.07, r[0], {fondo: VOSC, tinta: PINT}));
  // meter cabinet at the left edge
  caja(0.08, 0.36, 0.55, 2.5, -0.06, 0, 'liso', 0x8f8c80);
  rejilla(0.08, 0.36, 0.55, 2.5, 2, 9, (a, b, c, d) =>
    pano('frente', a+0.02, b-0.02, c+0.03, d-0.03, -0.07, 'liso', 0x4b4b47), {margenX: 0, margenY: 0});

  // ---------- ground floor, chamfered entrance ----------
  obox(G, 0, 0.2, 0, 3.25, 0, 0.14, 'liso', NEG);
  obox(G, LG-0.2, LG, 0, 3.25, 0, 0.14, 'liso', NEG);
  obox(G, 0.2, LG-0.2, 2.75, 3.25, 0, 0.14, 'liso', NEG);
  obox(G, 0.2, LG-0.2, 2.4, 2.75, 0, 0.08, 'metal', 0x303238);
  for (let i = 0; i < 4; i++) ob(G, 0.2, LG-0.2, 2.46+i*0.08, 2.48+i*0.08, 0.09, 'liso', LIN);
  ob(G, 0.2, LG-0.2, 0.1, 2.4, 0.02, 'vidrio', 0x181e22);
  [0.2, 0.9, LG-0.25].forEach(t => obox(G, t, t+0.05, 0.1, 2.4, 0, 0.05, 'metal', ALU));
  obox(G, 0.2, LG-0.2, 0, 0.1, 0, 0.2, 'concreto', 0xa9a59c);
  obox(G, 0.82, 0.85, 0.9, 1.4, 0, 0.08, 'metal', 0xc8cacc);
  obox(G, 0.98, 1.01, 0.9, 1.4, 0, 0.08, 'metal', 0xc8cacc);

  // ---------- ground floor, right side ----------
  ventana('der', 1.5, 3.05, 0.35, 2.5, 8.0, {vidrio: VOSC, marco: 0x15161a});
  caja(8.0, 8.07, 2.54, 2.85, 1.45, 3.1, 'metal', 0x303238);
  [['CREDITO',1.95,2.3],['TU MOTO',1.5,1.85],['FACIL',1.05,1.4]].forEach(r =>
    aviso('der', 1.65, 2.9, r[1], r[2], 8.07, r[0], {fondo: VOSC, tinta: PINT}));
  ventana('der', 4.0, 6.1, 0.95, 2.7, 7.87, {vidrio: VOSC, marco: 0x17181b, nx: 3});
  ventana('der', 7.1, 8.5, 0.95, 2.7, 7.87, {vidrio: VOSC, marco: 0x17181b, nx: 2});
  ventana('der', 11.4, 14.4, 0.05, 2.7, 7.87, {vidrio: VOSC, marco: 0x3a3230, nx: 4});
  caja(7.85, 7.95, 2.74, 2.95, 11.3, 14.5, 'liso', LIN);
  letras((u, y) => [7.88, y, u], 'ANTIZ', 4.1, 6.0, 0.3, 0.75, 0xb9bbb8);
  letras((u, y) => [7.88, y, u], 'ZEC', 8.9, 10.4, 1.0, 1.75, 0x7fa39b);

  // ---------- upper floor glazing ----------
  ventana('frente', 0.98, 1.3, 4.0, 5.85, -0.5, {vidrio: VID, marco: ALU});
  ventana('frente', 1.3, 4.05, 4.0, 5.85, -0.5, {vidrio: VID, marco: ALU});
  ventana('frente', 4.05, 4.3, 4.0, 5.85, -0.5, {vidrio: VID, marco: ALU});
  ventana('frente', 4.3, 6.55, 4.0, 5.85, -0.5, {vidrio: VID, marco: ALU});
  aviso('frente', 1.65, 3.1, 4.07, 4.27, -0.57, 'Benelli', {fondo: 0x3a4044, tinta: BLA});
  ventana('der', 1.35, 3.35, 4.0, 5.85, 8.35, {vidrio: VID, marco: 0x5d6266, nx: 2, saliente: 0.05});
  // chamfer window with the green banner
  ob(U, 0.05, LU-0.05, 4.0, 5.85, 0.02, 'vidrio', VID);
  ob(U, 0.1, 2.2, 4.07, 5.78, 0.035, 'liso', 0x3f8a48);
  ob(U, 1.35, 2.2, 4.07, 5.78, 0.04, 'liso', 0x5aa648);
  ob(U, 0.1, 2.2, 4.07, 4.3, 0.045, 'liso', 0x1f5a3a);
  ob(U, 0.2, 1.25, 5.13, 5.36, 0.045, 'liso', 0x16201a);
  const B = (u, y) => U(u, y, 0.055);
  letras(B, 'RENTABILIDAD', 0.18, 1.3, 5.45, 5.68, BLA);
  letras(B, 'COMPRALO AQUI', 0.25, 1.2, 5.18, 5.31, BLA);
  letras(B, 'TRICARCO 200'.replace('0', 'O').replace('0', 'O'), 1.42, 2.12, 5.2, 5.36, BLA);
  letras(B, 'CERONTE', 0.8, 1.4, 4.12, 4.24, BLA);
  // simplified three-wheeler artwork
  ob(U, 0.2, 0.7, 4.62, 4.95, 0.05, 'liso', 0x20242a);
  ob(U, 0.7, 1.0, 4.55, 5.0, 0.05, 'liso', 0xb8322c);
  [0.28, 0.86].forEach(t => ob(U, t, t+0.17, 4.42, 4.6, 0.055, 'liso', 0x101214));
  ob(U, 1.12, 1.3, 4.45, 5.05, 0.05, 'liso', 0x38465c);
  ob(U, 1.55, 2.05, 4.65, 4.95, 0.05, 'liso', 0x79c25c);
  [0, LU-0.07].forEach(t => obox(U, t, t+0.07, 3.95, 5.9, 0, 0.06, 'metal', ALU));
  obox(U, 0.07, LU-0.07, 5.83, 5.9, 0, 0.06, 'metal', ALU);
  obox(U, 0.07, LU-0.07, 3.95, 4.02, 0, 0.06, 'metal', ALU);

  // ---------- advertising band ----------
  const zb = -0.64;
  aviso('frente', 0.6, 1.5, 3.38, 3.87, zb, 'auteco', {fondo: 0x20264a, tinta: BLA});
  aviso('frente', 1.5, 2.45, 3.63, 3.87, zb, 'AMIGO', {fondo: 0x17181c, tinta: BLA});
  aviso('frente', 1.5, 2.45, 3.38, 3.63, zb, 'EXTRANJERO', {fondo: 0x17181c, tinta: BLA});
  pano('frente', 2.45, 2.85, 3.38, 3.87, zb, 'liso', 0x17181c);
  [0xe0bd35, 0x2b4a9a, 0xc03030].forEach((c, i) =>
    pano('frente', 2.53, 2.77, 3.67-i*0.08, 3.75-i*0.08, zb-0.01, 'liso', c));
  aviso('frente', 2.85, 4.3, 3.63, 3.87, zb, 'FINANCIAMOS', {fondo: ROJO, tinta: BLA});
  aviso('frente', 2.85, 4.3, 3.38, 3.63, zb, 'TU MOTO', {fondo: ROJO, tinta: BLA});
  aviso('frente', 4.3, 5.85, 3.65, 3.87, zb, 'REQUISITOS', {fondo: ROJO, tinta: BLA});
  aviso('frente', 4.3, 5.85, 3.38, 3.65, zb, 'PPT Y PASAPORTE', {fondo: 0xe9e9e7, tinta: 0x17181c});
  aviso('frente', 5.85, 6.6, 3.38, 3.87, zb, 'CENTROMOTOS', {fondo: 0x17181c, tinta: BLA});
  aviso('der', 1.25, 2.1, 3.38, 3.87, 8.44, 'auteco', {fondo: 0x20264a, tinta: BLA});
  aviso('der', 2.1, 3.15, 3.63, 3.87, 8.44, 'AMIGO', {fondo: 0x17181c, tinta: BLA});
  aviso('der', 2.1, 3.15, 3.38, 3.63, 8.44, 'EXTRANJERO', {fondo: 0x17181c, tinta: BLA});
  pano('der', 3.15, 3.48, 3.38, 3.87, 8.44, 'liso', ROJO);
  // address plate on the chamfer
  ob(U, 1.05, 1.6, 3.4, 3.8, 0.135, 'liso', 0xe6e6e2);
  letras((u, y) => U(u, y, 0.145), 'CALLE 168', 1.09, 1.56, 3.63, 3.75, 0x1b1c20);
  letras((u, y) => U(u, y, 0.145), 'NO 45 25', 1.09, 1.56, 3.45, 3.57, 0x1b1c20);

  // ---------- main sign: front ----------
  aviso('frente', 2.2, 5.2, 7.68, 8.2, zb, 'VICTORY', {fondo: SIGN, tinta: 0xd4d6d8});
  aviso('frente', 2.8, 4.65, 7.42, 7.64, zb, 'MOTORCYCLES', {fondo: SIGN, tinta: ORO});
  aviso('frente', 0.5, 1.8, 7.02, 7.28, zb, 'KYMCO', {fondo: SIGN, tinta: BLA});
  aviso('frente', 2.3, 3.95, 7.0, 7.35, zb, 'Kawasaki', {fondo: SIGN, tinta: BLA});
  aviso('frente', 4.7, 6.05, 7.03, 7.38, zb, 'Benelli', {fondo: SIGN, tinta: BLA});
  // KYMCO oval mark
  const q = (pts, col, z) => cuad([pts[0],pts[1],z], [pts[2],pts[3],z], [pts[4],pts[5],z], [pts[6],pts[7],z], 'liso', col);
  const oval = (rx, ry, col, z) => {
    for (let i = 0; i < 12; i++) {
      const a = i*Math.PI/6, b = (i+1)*Math.PI/6;
      tri([0.28,7.15,z], [0.28+rx*Math.cos(a),7.15+ry*Math.sin(a),z], [0.28+rx*Math.cos(b),7.15+ry*Math.sin(b),z], 'liso', col);
    }
  };
  oval(0.2, 0.13, BLA, -0.635);
  oval(0.165, 0.1, SIGN, -0.645);
  letras((u, y) => [u, y, -0.655], 'C', 0.22, 0.34, 7.09, 7.21, BLA);
  // Victory winged V
  const cx = 1.68;
  [-1, 1].forEach(s => {
    for (let i = 0; i < 3; i++) {
      const y = 7.92 - i*0.1, w = 0.56 - i*0.12;
      q([cx+s*0.13, y-0.06, cx+s*w, y, cx+s*(w-0.05), y+0.06, cx+s*0.17, y+0.02], i === 1 ? 0xd4d6d8 : ORO, zb);
    }
    q([cx, 7.45, cx+s*0.24, 7.98, cx+s*0.12, 7.98, cx, 7.68], ORO, -0.65);
    q([cx, 8.2, cx+s*0.24, 8.08, cx+s*0.24, 8.03, cx, 8.14], 0xd4d6d8, zb);
  });

  // ---------- main sign: chamfer (auteco) ----------
  const S = (u, y) => U(u, y, 0.14), S2 = (u, y) => U(u, y, 0.15);
  tri(S(0.72,7.88), S(1.8,7.88), S(1.28,8.26), 'liso', BLA);
  tri(S2(1.02,7.88), S2(1.45,7.88), S2(1.3,8.03), 'liso', SIGN);
  letras(S, 'aUteCO', 0.55, 1.95, 7.42, 7.8, BLA);
  letras(S, 'CENTROMOTOS', 0.62, 1.88, 7.17, 7.32, BLA);

  // ---------- main sign: right side (TVS) ----------
  aviso('der', 1.35, 2.45, 7.35, 7.95, 8.44, 'TVS', {fondo: SIGN, tinta: BLA});
  const H = (a, b, c, d) => cuad([8.44,a[1],a[0]], [8.44,b[1],b[0]], [8.44,c[1],c[0]], [8.44,d[1],d[0]], 'liso', ROJO);
  H([2.65,7.55], [3.12,7.58], [3.1,7.78], [2.6,7.74]);
  H([3.0,7.62], [3.12,7.6], [3.3,7.88], [3.16,7.93]);
  H([3.16,7.93], [3.2,7.82], [3.42,7.74], [3.4,7.82]);
  H([3.0,7.6], [3.1,7.62], [3.38,7.45], [3.34,7.4]);
  H([2.65,7.6], [2.76,7.57], [2.58,7.36], [2.52,7.4]);
  H([2.62,7.74], [2.65,7.66], [2.49,7.7], [2.47,7.77]);

  // ---------- back (inferred) ----------
  rejilla(0.9, 7.5, 4.0, 5.6, 3, 1, (a, b, c, d) =>
    ventana('fondo', a+0.35, b-0.35, c, d, 15.6, {vidrio: VID, marco: 0x4a4d50, nx: 2, saliente: 0.03}), {margenX: 0, margenY: 0});
  pano('fondo', 3.4, 4.5, 0, 2.2, 15.61, 'metal', 0x4a4d50);
}
