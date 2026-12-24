export const medidas = { ancho: 49.9, fondo: 90.6, alto: 10.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROSA = 0xc4666a, ROJO = 0xc8322f, ROJO2 = 0xd9493f, QUILT = 0xa8182a, NEGRO = 0x2a2a2f;
  const OSC = 0x2c3134, GRIS = 0x9ba3a9, BLANCO = 0xe9e9e6, MARCO = 0x3a3c3f, VID = 0x35444a;
  const XL = 0.15, XR = 49.88, ZP = 1.6;

  // ---------- Massing ----------
  caja(XL, XR, 0, 3.6, ZP, 10, 'liso', 0x4a4644);
  caja(XL, 13.8, 3.5, 8.05, 0.9, 10, 'liso', ROSA);
  caja(13.8, 16.9, 3.5, 7.1, 0.95, 10, 'liso', 0x8f979d);
  caja(16.9, XR, 3.5, 8.25, 4.0, 10, 'liso', ROJO);
  caja(XL, XR, 0, 5.5, 10, 33.3, 'liso', ROSA);
  caja(1.35, XR, 0, 8.2, 33.3, 90.1, 'concreto', 0xb9b4a8);

  // ---------- Curved red front ----------
  const perfil = [[1.0,3.5],[0.82,4.5],[0.8,5.4],[0.95,6.2],[1.3,6.95],[1.9,7.55],[2.8,8.0],[4.0,8.25]];
  for (let i = 0; i < perfil.length - 1; i++) {
    const a = perfil[i], b = perfil[i + 1];
    cuad([16.9,a[1],a[0]], [XR,a[1],a[0]], [XR,b[1],b[0]], [16.9,b[1],b[0]], 'liso', i > 3 ? ROJO2 : ROJO);
    for (const x of [16.9, XR]) {
      cuad([x,a[1],a[0]], [x,b[1],b[0]], [x,b[1],4.0], [x,a[1],4.0], 'liso', 0xa92b2b);
    }
    for (let k = 0; k <= 30; k++) {
      const x = 16.92 + k * 1.095;
      cuad([x,a[1]+0.02,a[0]-0.03], [x+0.06,a[1]+0.02,a[0]-0.03], [x+0.06,b[1]+0.02,b[0]-0.03], [x,b[1]+0.02,b[0]-0.03], 'metal', 0xdc8a7e);
    }
  }
  caja(16.9, XR, 5.38, 5.43, 0.76, 0.9, 'metal', 0xd4776c);
  caja(16.9, XR, 8.2, 8.3, 3.95, 4.15, 'metal', 0xd9a096);

  // ---------- Quilted red panels ----------
  pano('frente', XL, 13.8, 3.55, 8.05, 0.88, 'liso', 0xc08a8c);
  rejilla(XL + 0.03, 13.77, 3.6, 8.0, 11, 4, (a0, a1, y0, y1) => {
    const m = 0.035, x0 = a0 + m, x1 = a1 - m, b = y0 + m, t = y1 - m;
    const c = [(x0 + x1) / 2, (b + t) / 2, 0.74], z = 0.86;
    const p = [[x0,b,z],[x1,b,z],[x1,t,z],[x0,t,z]];
    for (let i = 0; i < 4; i++) {
      const q = p[i], r = p[(i + 1) % 4];
      const mid = [(r[0]+c[0])/2, (r[1]+c[1])/2, (r[2]+c[2])/2];
      cuad(q, r, mid, c, 'liso', i === 2 ? 0xb82234 : QUILT);
    }
    pano('frente', c[0]-0.035, c[0]+0.035, c[1]-0.035, c[1]+0.035, 0.73, 'metal', 0xd8c4c4);
  }, {margenX: 0, margenY: 0});
  caja(XL, 13.8, 8.02, 8.12, 0.84, 1.1, 'metal', 0xc9b4b2);

  // ---------- Helpers for signs ----------
  const trazo = (ax, ay, bx, by, w, z, col) => {
    const dx = bx - ax, dy = by - ay, l = Math.sqrt(dx*dx + dy*dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([ax+nx,ay+ny,z], [bx+nx,by+ny,z], [bx-nx,by-ny,z], [ax-nx,ay-ny,z], 'liso', col);
  };
  const disco = (cx, cy, r, z, col) => {
    const n = 16, pt = i => [cx + r*Math.cos(i*2*Math.PI/n), cy + r*Math.sin(i*2*Math.PI/n), z];
    for (let i = 0; i < n; i += 2) cuad([cx,cy,z], pt(i), pt(i+1), pt(i+2), 'liso', col);
  };
  const logoMoto = (cx, cy, s, z) => {
    const T = [cx, cy + 0.85*s], L = [cx - 0.85*s, cy - 0.7*s], R = [cx + 0.85*s, cy - 0.7*s];
    trazo(T[0], T[1], L[0], L[1], 0.75*s, z, 0xd5d7d9);
    trazo(T[0], T[1], R[0], R[1], 0.7*s, z, 0xb4b7ba);
    trazo(cx, L[1], R[0], R[1], 0.7*s, z - 0.01, 0xd6303a);
    disco(T[0], T[1], 0.62*s, z - 0.02, 0xd5d7d9);
    disco(L[0], L[1], 0.62*s, z - 0.02, 0xd5d7d9);
    disco(R[0], R[1], 0.62*s, z - 0.02, 0xd6303a);
    disco(T[0], T[1], 0.27*s, z - 0.035, NEGRO);
    disco(L[0], L[1], 0.27*s, z - 0.035, NEGRO);
    disco(R[0], R[1], 0.27*s, z - 0.035, NEGRO);
  };

  // ---------- MOTIVOS sign ----------
  const ZS = 0.4;
  caja(25.9, 41.0, 3.75, 7.5, ZS, 2.0, 'liso', NEGRO);
  cuad([25.9,3.75,ZS], [41,3.75,ZS], [41,3.75,1.2], [25.9,3.75,1.2], 'liso', NEGRO);
  logoMoto(28.0, 5.6, 1, ZS - 0.03);
  const y0 = 5.5, y1 = 6.95, w = 0.32, h = w / 2, zt = ZS - 0.04;
  const RJ = 0xdb3440, BL = 0xf0f0f0;
  const O = (x, a, col) => {
    trazo(x, y0+h, x+a, y0+h, w, zt, col);
    trazo(x, y1-h, x+a, y1-h, w, zt, col);
    trazo(x+h, y0, x+h, y1, w, zt, col);
    trazo(x+a-h, y0, x+a-h, y1, w, zt, col);
  };
  // M
  trazo(30.1, y0, 30.1, y1, w, zt, RJ);
  trazo(31.6, y0, 31.6, y1, w, zt, RJ);
  trazo(30.1, y1-0.15, 30.85, y0+0.55, w, zt, RJ);
  trazo(31.6, y1-0.15, 30.85, y0+0.55, w, zt, RJ);
  O(32.0, 1.4, RJ);
  // T
  trazo(33.55, y1-h, 34.95, y1-h, w, zt, RJ);
  trazo(34.25, y0, 34.25, y1, w, zt, RJ);
  // I
  trazo(35.3, y0, 35.3, y1, w, zt, RJ);
  // V
  trazo(35.85, y1, 36.5, y0+0.05, w, zt, BL);
  trazo(37.15, y1, 36.5, y0+0.05, w, zt, BL);
  O(37.45, 1.4, BL);
  // S
  const ym = (y0 + y1) / 2;
  trazo(39.05, y1-h, 40.45, y1-h, w, zt, BL);
  trazo(39.05, ym, 40.45, ym, w*0.85, zt, BL);
  trazo(39.05, y0+h, 40.45, y0+h, w, zt, BL);
  trazo(39.05+h, ym, 39.05+h, y1, w, zt, BL);
  trazo(40.45-h, y0, 40.45-h, ym, w, zt, BL);
  aviso('frente', 31.1, 39.3, 4.2, 5.1, ZS - 0.03, 'CENTRO MOTERO', {fondo: NEGRO, tinta: 0xf0f0f0});

  // ---------- FULL HOUSE sign (start of it) ----------
  caja(47.9, XR, 3.75, 7.5, 0.3, 2.0, 'liso', GRIS);
  cuad([47.9,3.75,0.3], [XR,3.75,0.3], [XR,3.75,1.2], [47.9,3.75,1.2], 'liso', GRIS);
  const fx = 48.9, fy = 5.65, fz = 0.26;
  const F = (pts, col) => cuad(...pts.map(q => [fx + q[0], fy + q[1], fz]), 'liso', col);
  F([[-0.8,0.45],[0,0.95],[0.1,0.45],[-0.4,0.15]], 0x5fb4d6);
  F([[-0.8,0.45],[-0.4,0.15],[-0.4,-0.7],[-0.8,-0.45]], 0x2d6f94);
  F([[0,0.95],[0.8,0.45],[0.45,0.2],[0.1,0.45]], 0xe05550);
  F([[0.8,0.45],[0.8,-0.2],[0.45,-0.35],[0.45,0.2]], 0xc4323a);
  F([[0.8,-0.2],[0,-0.6],[0,-0.15],[0.45,0.05]], 0xb02a32);
  F([[-0.2,0.1],[0,-0.05],[0,-0.95],[-0.2,-0.8]], 0x8e222b);

  // ---------- ENTRADA panel ----------
  pano('frente', 13.85, 16.88, 3.6, 7.08, 0.92, 'liso', 0xa3adb5);
  const dx = 15.35, dy = 5.6, dz = 0.89;
  cuad([dx-0.7,dy+0.2,dz], [dx-0.4,dy+0.55,dz], [dx+0.4,dy+0.55,dz], [dx+0.7,dy+0.2,dz], 'liso', 0x4cb9bd);
  cuad([dx-0.7,dy+0.15,dz], [dx,dy+0.15,dz], [dx,dy-0.6,dz], [dx-0.35,dy-0.225,dz], 'liso', 0x2a929c);
  cuad([dx+0.7,dy+0.15,dz], [dx,dy+0.15,dz], [dx,dy-0.6,dz], [dx+0.35,dy-0.225,dz], 'liso', 0x3aa8ae);
  aviso('frente', 14.2, 16.5, 4.05, 4.65, 0.89, 'ENTRADA', {fondo: 0xa3adb5, tinta: 0x25323a});

  // ---------- Canopy ----------
  caja(XL, XR, 3.42, 3.58, -0.1, ZP + 0.05, 'metal', 0xb5b3ae);
  cuad([XL,3.42,-0.1], [XR,3.42,-0.1], [XR,3.42,ZP], [XL,3.42,ZP], 'liso', 0x6d6a67);

  // ---------- Ground floor shopfronts ----------
  const V = (a0, a1, b, t, o) => ventana('frente', a0, a1, b, t, ZP, Object.assign({vidrio: VID, marco: MARCO}, o));
  caja(XL, 0.65, 0, 3.45, 0.95, ZP + 0.1, 'liso', OSC);
  V(0.75, 5.0, 0.2, 3.25, {marco: 0xc9c9c0, grosor: 0.05, nx: 6, ny: 4});
  V(5.35, 8.3, 0.03, 3.1, {vidrio: 0x1f2628, nx: 3});
  V(8.6, 11.0, 0.2, 3.25, {nx: 2});
  V(11.1, 13.6, 0.2, 3.25, {nx: 2});
  V(14.0, 16.7, 0.03, 3.1, {vidrio: 0x263034, nx: 2});
  V(17.1, 20.0, 0.2, 3.25, {nx: 3});
  pano('frente', 18.25, 18.95, 0.7, 2.5, ZP - 0.08, 'liso', 0x25262a);
  aviso('frente', 18.35, 18.85, 1.7, 2.2, ZP - 0.1, 'A', {fondo: 0x25262a, tinta: 0xd6303a});
  V(20.2, 24.8, 0.2, 3.25, {vidrio: 0x2b3033, nx: 4});
  for (let i = 0; i < 4; i++) pano('frente', 20.55 + i*1.12, 21.2 + i*1.12, 0.5, 0.95, ZP - 0.08, 'liso', 0x8f2a30);
  V(25.0, 27.7, 0.15, 3.3, {vidrio: 0x66756f, nx: 2});
  V(27.85, 32.4, 0.15, 3.3, {vidrio: 0x7b8a83, nx: 3, grosor: 0.05});
  V(32.6, 35.3, 0.03, 3.2, {vidrio: 0x1d2224, nx: 3});
  V(35.5, 38.2, 0.15, 3.3, {vidrio: 0x5d6a66, nx: 2});
  // red poster
  caja(38.35, 41.2, 0.1, 3.35, ZP - 0.08, ZP + 0.05, 'liso', 0xb03a38);
  ['QUE NUNCA', 'FALTEN', 'MOTIVOS', 'PARA', 'SEGUIR'].forEach((t, i) => {
    aviso('frente', 38.75, 40.8, 2.5 - i*0.44, 2.86 - i*0.44, ZP - 0.1, t, {fondo: 0xb03a38, tinta: 0xf0d8d2});
  });
  V(41.6, 44.3, 0.35, 3.15, {marco: 0xb5353c, grosor: 0.2, saliente: 0.1});
  V(44.5, 46.2, 0.03, 3.1, {vidrio: 0x1d2224, nx: 2});
  V(46.35, 48.6, 0.35, 3.15, {marco: 0xb5353c, grosor: 0.2, saliente: 0.1});
  // light checks on the two red frames
  for (const r of [[41.6, 44.3], [46.35, 48.6]]) {
    const n = 9, s = (r[1] - r[0]) / n;
    for (let i = 0; i < n; i++) for (const y of [0.4, 3.0]) {
      pano('frente', r[0]+i*s+0.05, r[0]+i*s+0.15, y, y+0.1, ZP - 0.12, 'liso', 0xe3c9c6);
    }
    for (let j = 1; j < 9; j++) for (const x of [r[0]+0.05, r[1]-0.15]) {
      pano('frente', x, x+0.1, 0.4+j*0.29, 0.5+j*0.29, ZP - 0.12, 'liso', 0xe3c9c6);
    }
  }
  logoMoto(47.5, 1.75, 0.42, ZP - 0.08);
  V(48.75, 49.82, 0.15, 3.25, {vidrio: 0x20282a});
  pano('frente', 48.9, 49.7, 2.3, 2.95, ZP - 0.08, 'liso', 0xd5ddd2);
  for (const x of [8.4, 13.75, 16.88, 24.88, 32.5, 41.38, 48.65]) {
    caja(x - 0.08, x + 0.08, 0, 3.45, ZP - 0.1, ZP + 0.05, 'metal', OSC);
  }

  // ---------- Left side ----------
  pano('izq', ZP, 14.5, 0, 3.45, XL - 0.02, 'liso', 0x55504e);
  for (let i = 0; i < 5; i++) {
    ventana('izq', 1.8 + i*2.5, 4.15 + i*2.5, 0.2, 3.2, XL - 0.02, {vidrio: 0x6f7f7c, marco: MARCO, nx: 2});
  }
  for (let z = 14.8; z < 33; z += 4.55) caja(XL - 0.06, XL + 0.05, 0, 5.5, z, z + 0.3, 'liso', 0xb2585d);
  ventana('izq', 17, 20, 0.03, 3, XL, {vidrio: 0x59605f, marco: 0x7e3f43, nx: 4});
  ventana('izq', 25, 27, 3.4, 4.5, XL, {vidrio: VID, marco: MARCO, nx: 2});
  caja(XL - 0.03, XL + 0.3, 5.45, 5.65, 10, 33.3, 'liso', 0xa85358);
  // rear warehouse: pink base, dark sheet above
  pano('izq', 33.3, 90.1, 0, 5.2, 1.33, 'liso', ROSA);
  pano('izq', 33.3, 90.1, 5.2, 8.2, 1.33, 'metal', 0x4b4e50);
  for (let i = 0; i < 9; i++) {
    const z = 35 + i * 6.2;
    caja(1.31, 1.5, 0, 8.2, z - 0.8, z - 0.5, 'liso', 0x6e5053);
    ventana('izq', z + 0.6, z + 3.8, 3.7, 4.7, 1.33, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.03, nx: 3});
  }

  // ---------- Warehouse front above mid roof, gables and roof ----------
  pano('frente', 1.35, XR, 5.5, 8.2, 33.28, 'metal', 0xdcd8c8);
  for (let x = 2.5; x < 49.5; x += 1.5) pano('frente', x, x + 0.07, 5.5, 8.2, 33.26, 'metal', 0xb8b4a6);
  const E = 8.2, R = 10.35, XM = 25.6;
  for (const n of [[1.35, XM], [XM, XR]]) {
    const a = n[0], b = n[1], m = (a + b) / 2;
    for (const z of [33.3, 90.1]) {
      cuad([a,E,z], [b,E,z], [m,R,z], [(a+m)/2,(E+R)/2,z], 'metal', 0xdcd8c8);
    }
    cuad([a,E,33.3], [m,R,33.3], [m,R,90.1], [a,E,90.1], 'metal', 0x8c8f8f);
    cuad([m,R,33.3], [b,E,33.3], [b,E,90.1], [m,R,90.1], 'metal', 0x848788);
    // translucent skylight strips
    for (let i = 0; i < 6; i++) {
      const z = 38 + i * 9;
      const P = t => E + (R - E) * t + 0.03;
      const u = a + (m - a) * 0.2, v = a + (m - a) * 0.8;
      const u2 = b - (b - m) * 0.2, v2 = b - (b - m) * 0.8;
      cuad([u,P(0.2),z], [v,P(0.8),z], [v,P(0.8),z+1.1], [u,P(0.2),z+1.1], 'liso', 0xc6cfcb);
      cuad([u2,P(0.2),z], [v2,P(0.8),z], [v2,P(0.8),z+1.1], [u2,P(0.2),z+1.1], 'liso', 0xc6cfcb);
    }
  }

  // ---------- Front and middle roofs ----------
  techo(XL + 0.2, 13.7, 1.2, 9.9, 8.08, 'concreto', 0x8f8a85);
  techo(XL + 0.3, XR, 10, 33.2, 5.53, 'metal', 0x8b8d8c);
  for (let i = 0; i < 7; i++) techo(4 + i*6.5, 5.1 + i*6.5, 12, 31, 5.57, 'liso', 0xc2cbc7);
  for (const x of [9, 22, 35]) {
    caja(x, x + 1.8, 5.5, 6.7, 15, 16.6, 'metal', 0xb3b5b3);
    caja(x + 0.2, x + 1.6, 6.7, 6.8, 15.2, 16.4, 'metal', 0x55585a);
  }

  // ---------- Right side (party wall) ----------
  pano('der', ZP, 33.3, 0, 3.5, XR + 0.01, 'concreto', 0xa39d94);
  pano('der', 10, 33.3, 3.5, 5.5, XR + 0.01, 'concreto', 0xa39d94);
  pano('der', 33.3, 90.1, 0, 8.2, XR + 0.01, 'concreto', 0xaaa49a);

  // ---------- Back ----------
  for (let i = 0; i < 4; i++) {
    const x = 5 + i * 12;
    caja(x, x + 4.5, 0, 4.4, 90.0, 90.16, 'metal', 0x767b7e);
    for (let j = 1; j < 8; j++) pano('fondo', x, x + 4.5, j*0.55, j*0.55 + 0.05, 90.17, 'metal', 0x5a5f62);
    ventana('fondo', x + 5.6, x + 8.6, 5.2, 6.6, 90.1, {vidrio: VID, marco: MARCO, nx: 3});
  }
}
