export const medidas = { ancho: 13.5, fondo: 23.8, alto: 9.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8a5a45, BR2 = 0xa06a50, W = 0xe9e8e4, W2 = 0xd9dad8, TILE = 0x9c5546, TILE2 = 0xb36a57;
  const DARK = 0x2b2f33, GL = 0x39444c, GREY = 0xa9adae;
  const E = 6.75, ZE = -0.45, RH = 9.2, RZ = 4.8, LH = 8.17, LZ = 2.6, BZ = 9.6, BH = 6.6, XS = 4.6;
  const lx = z => 0.06 + 0.0615 * z;

  // ---------- main front volume (walls follow the skewed lot) ----------
  pano('frente', 0.06, 13.47, 0, E, 0, 'ladrillo', BR);
  cuad([lx(0),0,0],[lx(RZ),0,RZ],[lx(RZ),RH,RZ],[lx(0),6.93,0],'ladrillo',BR2);
  cuad([lx(RZ),0,RZ],[lx(BZ),0,BZ],[lx(BZ),BH,BZ],[lx(RZ),RH,RZ],'ladrillo',BR2);
  cuad([13.47,0,0],[13.33,0,BZ],[13.33,BH,BZ],[13.47,E,0],'ladrillo',BR);
  pano('fondo', lx(BZ), 13.33, 0, BH, BZ, 'ladrillo', BR);

  // ---------- tiled roofs ----------
  cuad([0.02,E,ZE],[XS,E,ZE],[XS,RH,RZ],[lx(RZ),RH,RZ],'liso',TILE);
  cuad([lx(RZ),RH,RZ],[XS,RH,RZ],[XS,BH,BZ],[lx(BZ),BH,BZ],'liso',TILE);
  cuad([XS,E,ZE],[13.48,E,ZE],[12,LH,LZ],[XS,LH,LZ],'liso',TILE);
  cuad([XS,LH,LZ],[12,LH,LZ],[13.33,BH,BZ],[XS,BH,BZ],'liso',TILE);
  cuad([13.48,E,ZE],[13.33,BH,BZ],[12,LH,LZ],[12.74,7.46,1.075],'liso',TILE);
  // brick step between the high left roof and the lower right one
  cuad([XS,LH,LZ],[XS,RH,RZ],[XS,BH,BZ],[XS,7.68,RZ],'ladrillo',BR2);
  // tile ribs
  const sl = (RH - E) / (RZ - ZE);
  for (let x = 0.42; x < 13.3; x += 0.27) {
    let zt = x < XS ? RZ : LZ;
    if (x > 12) zt = ZE + (13.4 - x) / 1.48 * (LZ - ZE);
    if (zt < ZE + 0.2) continue;
    inclinado(x, x + 0.11, E + 0.03, ZE, E + 0.03 + (zt - ZE) * sl, zt, 'liso', TILE2);
  }
  // ridges and verges
  caja(lx(RZ), XS + 0.06, RH - 0.06, RH + 0.08, RZ - 0.1, RZ + 0.1, 'liso', TILE2);
  caja(XS, 12.05, LH - 0.06, LH + 0.07, LZ - 0.1, LZ + 0.1, 'liso', TILE2);
  cuad([0.02,E+0.05,ZE],[0.2,E+0.05,ZE],[lx(RZ)+0.18,RH+0.05,RZ],[lx(RZ),RH+0.05,RZ],'liso',0x7c4a3c);
  cuad([XS-0.14,LH+0.06,LZ],[XS+0.05,LH+0.06,LZ],[XS+0.05,RH+0.06,RZ],[XS-0.14,RH+0.06,RZ],'liso',0x7c4a3c);

  // white cornice, gutter and downpipe
  caja(0.02, 13.48, 6.42, 6.56, -0.2, 0, 'liso', W2);
  caja(0.02, 13.48, 6.55, 6.66, -0.38, 0, 'liso', W);
  caja(0.02, 13.48, 6.64, 6.78, -0.5, 0, 'liso', W);
  caja(0.02, 0.13, 0, 6.5, -0.11, 0, 'liso', W);

  // chimney
  caja(12.1, 12.95, 6.8, 9.05, 2.2, 3.0, 'ladrillo', 0xa8623f);
  caja(12.04, 13.01, 9.02, 9.17, 2.14, 3.06, 'concreto', 0xb5b1a6);
  caja(11.98, 13.07, 9.17, 9.36, 2.08, 3.12, 'concreto', 0xc4c0b5);
  caja(12.1, 12.95, 9.36, 9.5, 2.2, 3.0, 'concreto', 0xa5a196);

  // ---------- upper windows ----------
  const wins = [[0.72,3.02],[5.2,6.92],[8.2,9.86],[11.02,12.72]];
  for (const [a, b] of wins) {
    ventana('frente', a, b, 4.3, 6.12, 0, {vidrio: GL, marco: W, grosor: 0.18, saliente: 0.1, nx: a < 1 ? 4 : 3, ny: 2});
    caja(a - 0.03, b + 0.03, 4.24, 4.32, -0.15, 0, 'liso', W);
    const n = a < 1 ? 13 : 9, w = b - a - 0.36;
    for (let i = 1; i < n; i++) {
      const x = a + 0.18 + w * i / n;
      pano('frente', x - 0.011, x + 0.011, 4.46, 5.6, -0.06, 'metal', 0xc9ccca);
    }
  }

  // ---------- arched doors ----------
  function ring(cx, cy, r0, r1, z, n, col) {
    for (let i = 0; i < n; i++) {
      const t = 2 * Math.PI * i / n, u = 2 * Math.PI * (i + 1) / n;
      cuad([cx+r0*Math.cos(t),cy+r0*Math.sin(t),z],[cx+r1*Math.cos(t),cy+r1*Math.sin(t),z],
           [cx+r1*Math.cos(u),cy+r1*Math.sin(u),z],[cx+r0*Math.cos(u),cy+r0*Math.sin(u),z],'liso',col);
    }
  }
  function arco(a0, a1, top, w, cols, leaves) {
    const c = (a0 + a1) / 2, R = (a1 - a0) / 2, r = R - w, s = top - R, zf = -0.15, zd = -0.025, N = 14;
    caja(a0, a0 + w, 0, s, zf, 0, 'liso', W);
    caja(a1 - w, a1, 0, s, zf, 0, 'liso', W);
    pano('frente', a0 + w, a1 - w, 0, s, zd, 'liso', GREY);
    for (let i = 0; i < N; i++) {
      const t = Math.PI * i / N, u = Math.PI * (i + 1) / N;
      const ct = Math.cos(t), st = Math.sin(t), cu = Math.cos(u), su = Math.sin(u);
      cuad([c+r*ct,s+r*st,zf],[c+R*ct,s+R*st,zf],[c+R*cu,s+R*su,zf],[c+r*cu,s+r*su,zf],'liso',W);
      cuad([c+R*ct,s+R*st,zf],[c+R*ct,s+R*st,0],[c+R*cu,s+R*su,0],[c+R*cu,s+R*su,zf],'liso',W2);
      cuad([c+r*ct,s+r*st,zf],[c+r*ct,s+r*st,0],[c+r*cu,s+r*su,0],[c+r*cu,s+r*su,zf],'liso',W2);
      cuad([c+r*ct,s,zd],[c+r*ct,s+r*st,zd],[c+r*cu,s+r*su,zd],[c+r*cu,s,zd],'liso',GREY);
    }
    // keystone
    cuad([c-0.1,top-w-0.03,-0.2],[c+0.1,top-w-0.03,-0.2],[c+0.17,top+0.17,-0.2],[c-0.17,top+0.17,-0.2],'liso',W);
    caja(c - 0.1, c + 0.1, top - w, top + 0.16, -0.19, 0, 'liso', W);
    // solid lower panel
    const b0 = a0 + w, b1 = a1 - w;
    caja(b0, b1, 0.03, 0.8, -0.06, 0, 'liso', W);
    // iron lattice of circles
    const d = (b1 - b0) / cols;
    for (let j = 0; 0.8 + (j + 0.5) * d < top; j++) for (let i = 0; i < cols; i++) {
      const x = b0 + (i + 0.5) * d, y = 0.8 + (j + 0.5) * d;
      if (y > s && Math.hypot(x - c, y - s) > r - d * 0.35) continue;
      ring(x, y, d * 0.33, d * 0.5, -0.05, 8, W);
      pano('frente', x - d * 0.13, x + d * 0.13, y - d * 0.13, y + d * 0.13, -0.05, 'liso', W);
    }
    caja(b0, b1, s - 0.03, s + 0.03, -0.075, 0, 'liso', W);
    if (leaves === 2) caja(c - 0.035, c + 0.035, 0.03, top - w, -0.085, 0, 'liso', W);
    for (let k = 0; k < leaves; k++) {
      const m = b0 + (b1 - b0) * (k + 0.5) / leaves, h = (b1 - b0) / leaves / 2 - 0.09;
      ring(m, 0.42, 0.13, 0.17, -0.07, 10, 0xb9bcbc);
      pano('frente', m - h, m + h, 0.7, 0.72, -0.07, 'liso', 0xb9bcbc);
      pano('frente', m - h, m + h, 0.12, 0.14, -0.07, 'liso', 0xb9bcbc);
    }
  }
  arco(0.65, 2.95, 3.0, 0.2, 7, 2);
  arco(4.0, 5.2, 3.0, 0.15, 4, 1);
  arco(5.2, 6.8, 3.0, 0.16, 5, 2);

  // meter cabinet with grille
  caja(3.0, 3.82, 0.08, 1.38, -0.06, 0, 'metal', 0x59645a);
  rejilla(3.04, 3.78, 0.12, 1.34, 4, 6, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, -0.08, 'metal', 0x808b7e);
  }, {margenX: 0.04, margenY: 0.04});
  caja(3.88, 3.96, 0, 2.95, -0.08, 0, 'metal', DARK);
  caja(3.76, 3.79, 2.9, 6.45, -0.03, 0, 'metal', 0x4a403a);
  caja(0.15, 9.9, 3.27, 3.3, -0.03, 0, 'metal', 0x4a403a);
  caja(4.25, 4.5, 3.6, 3.8, -0.15, 0, 'metal', 0x4b4742);

  // ---------- roller shutters ----------
  function cortina(a0, a1, top, w) {
    caja(a0, a0 + w, 0, top, -0.14, 0, 'liso', W);
    caja(a1 - w, a1, 0, top, -0.14, 0, 'liso', W);
    caja(a0, a1, top - 0.18, top, -0.15, 0, 'liso', W);
    const b0 = a0 + w, b1 = a1 - w;
    pano('frente', b0, b1, 0, top - 0.18, -0.02, 'metal', 0xe2e3e2);
    caja(b0, b1, top - 0.5, top - 0.18, -0.08, 0, 'metal', 0xcfd1d0);
    for (let y = 0.1; y < top - 0.52; y += 0.105)
      pano('frente', b0, b1, y, y + 0.025, -0.035, 'metal', 0xb4b8b9);
    caja(b0, b1, 0, 0.08, -0.06, 0, 'metal', 0xc4c6c5);
  }
  cortina(7.88, 9.74, 3.15, 0.2);
  cortina(9.98, 12.62, 3.12, 0.2);
  caja(8.72, 8.98, 0.27, 0.42, -0.06, 0, 'metal', 0x8b8d8d);
  caja(9.85, 12.72, 3.16, 3.25, -0.4, 0, 'metal', 0x3d443f);

  // little wall boxes and plates
  function cajita(a0, a1, y0, y1, col) {
    caja(a0, a1, y0, y1, -0.05, 0, 'liso', W);
    pano('frente', a0 + 0.06, a1 - 0.06, y0 + 0.06, y1 - 0.06, -0.065, 'liso', col);
  }
  cajita(6.98, 7.3, 2.18, 2.5, 0x7d3f31);
  cajita(7.55, 7.86, 2.12, 2.48, 0x35383a);
  cajita(12.74, 13.06, 2.2, 2.5, 0x202325);

  // signs
  aviso('frente', 1.27, 2.32, 3.62, 4.22, -0.05, 'ARRIENDO 310-291-7599', {fondo: 0xf0eeee, tinta: 0xc0343c});
  aviso('frente', 7.08, 7.84, 2.58, 3.1, -0.05, 'ARRIENDO 310-291-7599', {fondo: 0xf0eeee, tinta: 0xc0343c});
  aviso('frente', 5.05, 5.35, 3.17, 3.25, -0.045, '71-15', {fondo: 0x2f6b4a, tinta: 0xffffff});
  caja(0.17, 0.62, 2.62, 2.96, -0.05, 0, 'liso', DARK);
  caja(0.25, 0.54, 2.55, 3.03, -0.05, 0, 'liso', DARK);
  pano('frente', 0.22, 0.57, 2.77, 2.81, -0.065, 'liso', W);
  cajita(0.17, 0.62, 0.25, 0.52, 0x6d7072);

  // left side: white security grille over an opening, near the street
  const ox = -0.035;
  const L = (z0, z1, y0, y1, o, mat, col) =>
    cuad([lx(z0)+o,y0,z0],[lx(z1)+o,y0,z1],[lx(z1)+o,y1,z1],[lx(z0)+o,y1,z0],mat,col);
  L(0.6, 2.6, 0.05, 2.5, -0.02, 'liso', 0x9b9e9f);
  L(0.6, 2.6, 0.05, 0.75, ox, 'liso', W);
  for (let i = 0; i <= 10; i++) L(0.6 + i * 0.194, 0.65 + i * 0.194, 0.05, 2.5, -0.045, 'liso', W);
  for (let j = 0; j <= 7; j++) L(0.6, 2.6, 0.75 + j * 0.24, 0.79 + j * 0.24, -0.045, 'liso', W);

  // ---------- rear volumes ----------
  caja(0.88, 13.27, 0, 6.3, BZ, 13.05, 'ladrillo', BR);
  techo(0.88, 13.27, BZ, 13.05, 6.32, 'concreto', 0x8f8a82);
  caja(0.88, 13.27, 6.3, 6.5, 12.87, 13.05, 'concreto', 0xb8b3a8);
  caja(1.28, 7.95, 0, 6.0, 13.05, 19.15, 'ladrillo', BR);
  inclinado(1.28, 7.95, 6.02, 13.05, 6.28, 16.1, 'liso', TILE);
  inclinado(1.28, 7.95, 6.28, 16.1, 6.02, 19.15, 'liso', TILE);
  for (const x of [1.28, 7.95])
    cuad([x,6,13.05],[x,6,19.15],[x,6.28,16.1],[x,6.14,14.575],'ladrillo',BR);
  caja(3.9, 7.95, 0, 3.2, 19.15, 23.4, 'liso', 0xd6d2c8);
  caja(7.95, 13.05, 0, 3.2, 19.7, 23.55, 'liso', 0xd6d2c8);
  techo(3.9, 7.95, 19.15, 23.4, 3.22, 'concreto', 0x8f8a82);
  techo(7.95, 13.05, 19.7, 23.55, 3.22, 'concreto', 0x8f8a82);

  const op = {vidrio: GL, marco: W, grosor: 0.1, saliente: 0.05, nx: 3, ny: 2};
  for (const a of [8.7, 11.0]) {
    ventana('fondo', a, a + 1.5, 4.2, 5.7, 13.05, op);
    ventana('fondo', a, a + 1.5, 1.0, 2.5, 13.05, op);
  }
  for (const z of [14.0, 16.7]) {
    ventana('der', z, z + 1.5, 4.0, 5.4, 7.95, op);
    ventana('der', z, z + 1.5, 1.0, 2.5, 7.95, op);
  }
  for (const a of [2.0, 5.4]) ventana('fondo', a, a + 1.5, 4.0, 5.4, 19.15, op);
  for (const a of [4.9, 6.2]) ventana('fondo', a, a + 1.0, 1.1, 2.3, 23.4, op);
  ventana('fondo', 9.0, 10.5, 1.1, 2.3, 23.55, op);
  caja(11.3, 12.2, 0, 2.2, 23.55, 23.6, 'metal', 0x6e7274);
}
