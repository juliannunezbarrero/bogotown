export const medidas = { ancho: 14.7, fondo: 34.5, alto: 12.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 14.7, D = 34.5, ZM = 24;
  const BL = 0xe4e2dc, VERDE = 0x1c6e58, VERDE2 = 0x1f7a48, MARCO = 0xc9ccca, VID = 0x3b3a38;
  const ZG = 1.0, ZV = 0.15;

  // ---------- Massing ----------
  caja(0, W, 0, 3.1, ZG, ZM, 'liso', BL);
  caja(0, W, 3.1, 7.2, ZV, ZM, 'liso', BL);
  caja(0, W, 7.2, 9.1, ZV, 0.6, 'liso', BL);
  // soffit of the overhang
  cuad([0,3.1,0],[W,3.1,0],[W,3.1,ZG],[0,3.1,ZG], 'liso', 0xd6d4ce);
  // wedge below the sloping roof
  cuad([0,7.2,0.6],[0,7.2,ZM],[0,7.5,ZM],[0,9.1,0.6], 'liso', BL);
  cuad([W,7.2,0.6],[W,7.2,ZM],[W,7.5,ZM],[W,9.1,0.6], 'liso', BL);
  pano('fondo', 0, W, 7.2, 7.5, ZM, 'liso', BL);
  inclinado(0, W, 9.1, 0.6, 7.5, ZM, 'metal', 0x8b8d8a);
  // dark flashing on both sloping edges
  inclinado(0, 0.22, 9.14, 0.6, 7.54, ZM, 'metal', 0x4c4a47);
  inclinado(W-0.22, W, 9.14, 0.6, 7.54, ZM, 'metal', 0x4c4a47);
  // sheet joints
  for (let i = 1; i < 12; i++) {
    const x = i * W / 12;
    inclinado(x-0.03, x+0.03, 9.13, 0.6, 7.53, ZM, 'metal', 0x737572);
  }
  // white rooftop tower
  caja(2.5, 5.5, 7.2, 12.3, 8, 12, 'concreto', 0xd8d6d0);
  caja(2.42, 5.58, 12.25, 12.4, 7.92, 12.08, 'concreto', 0xaaa8a2);
  ventana('der', 9.2, 10.6, 10.2, 11.2, 5.5, {vidrio: VID, marco: MARCO, nx: 2});
  // low rear volume
  caja(0, W, 0, 3.7, ZM, D, 'liso', 0xd9d7d0);
  techo(0.2, W-0.2, ZM, D-0.2, 3.73, 'concreto', 0x8e8c87);
  caja(0, W, 3.7, 4.1, D-0.2, D, 'liso', 0xd9d7d0);
  caja(0, 0.2, 3.7, 4.1, ZM, D-0.2, 'liso', 0xd9d7d0);
  caja(W-0.2, W, 3.7, 4.1, ZM, D-0.2, 'liso', 0xd9d7d0);

  // ---------- Green facade frame ----------
  caja(0, W, 8.7, 9.4, 0, 0.6, 'liso', VERDE);
  caja(0, W, 9.36, 9.4, 0, 0.62, 'liso', 0x2b5a4c);
  caja(0, W, 6.0, 6.9, 0, ZV, 'liso', VERDE);
  caja(0, 0.6, 6.9, 8.7, 0, ZV, 'liso', VERDE);
  caja(6.5, 7.6, 6.9, 8.7, 0, ZV, 'liso', VERDE);
  caja(13.8, W, 6.9, 8.7, 0, ZV, 'liso', VERDE);
  caja(0.6, 13.95, 3.1, 4.0, 0, ZV, 'liso', VERDE2);
  // white piers on the second floor
  caja(0, 0.6, 3.1, 6.0, 0, ZV, 'liso', BL);
  caja(6.5, 7.6, 4.0, 6.0, 0, ZV, 'liso', BL);
  caja(13.95, W, 3.1, 6.0, 0, ZV, 'liso', BL);
  caja(13.8, 13.95, 4.0, 6.0, 0, ZV, 'liso', BL);

  // ---------- Upper windows: 5 + 5 panes per floor ----------
  const grupos = [[0.6, 6.5], [7.6, 13.8]];
  for (const g of grupos) {
    ventana('frente', g[0], g[1], 6.9, 8.7, ZV, {vidrio: 0x4a4b4a, marco: MARCO, nx: 5, grosor: 0.07});
    ventana('frente', g[0], g[1], 4.0, 6.0, ZV, {vidrio: VID, marco: MARCO, nx: 5, grosor: 0.07});
  }
  // posters and boards behind the second-floor right group
  const pw = 6.2 / 5, zp = ZV - 0.045, zq = ZV - 0.055;
  const px = i => 7.6 + i * pw;
  const poli = (a, b, c, d, z, col) =>
    cuad([a[0],a[1],z],[b[0],b[1],z],[c[0],c[1],z],[d[0],d[1],z], 'liso', col);
  const P0 = 4.09, P1 = 5.91;
  for (const i of [0, 1]) {
    pano('frente', px(i)+0.06, px(i+1)-0.06, P0, P1, zp, 'liso', 0x24523f);
  }
  pano('frente', px(0)+0.22, px(0)+0.88, 5.02, 5.76, zq, 'liso', 0xe8ece8);
  pano('frente', px(0)+0.32, px(0)+0.53, 5.42, 5.68, zq-0.008, 'liso', 0x1f6b48);
  pano('frente', px(0)+0.57, px(0)+0.78, 5.32, 5.58, zq-0.008, 'liso', 0x1f6b48);
  aviso('frente', px(0)+0.3, px(0)+0.8, 5.05, 5.29, zq-0.008, 'FC', {fondo: 0xe8ece8, tinta: 0x1f6b48});
  pano('frente', px(0)+0.12, px(0)+0.55, 4.45, 4.8, zq, 'liso', 0xb9c3c4);
  pano('frente', px(0)+0.62, px(0)+1.05, 4.45, 4.8, zq, 'liso', 0xa9b4b0);
  poli([px(0)+1.0,5.9],[px(0)+1.1,5.9],[px(1)-0.06,5.3],[px(1)-0.06,5.1], zq, 0xa3423d);
  pano('frente', px(1)+0.1, px(2)-0.1, 4.95, 5.7, zq, 'liso', 0xc3d0d8);
  pano('frente', px(1)+0.15, px(2)-0.15, 5.05, 5.35, zq-0.008, 'liso', 0xf0efea);
  for (let k = 0; k < 4; k++)
    pano('frente', px(1)+0.22+k*0.22, px(1)+0.34+k*0.22, 5.12, 5.28, zq-0.014, 'liso', 0x48545a);
  poli([px(1)+0.06,4.7],[px(1)+0.06,4.85],[px(2)-0.5,4.09],[px(2)-0.62,4.09], zq, 0xa3423d);
  aviso('frente', px(1)+0.35, px(2)-0.1, 4.45, 4.68, zq, 'Construimos', {fondo: 0x24523f, tinta: 0xffffff});
  pano('frente', px(2)+0.06, px(3)-0.06, P0, P1, zp, 'liso', 0x5b432f);
  pano('frente', px(3)+0.06, px(4)-0.06, P0, P1, zp, 'liso', 0xb8c8d3);
  pano('frente', px(3)+0.06, px(4)-0.06, P0, 4.55, zq, 'liso', 0x8d9890);
  pano('frente', px(3)+0.12, px(4)-0.12, 4.6, 5.0, zq, 'liso', 0xf0efea);
  for (let k = 0; k < 4; k++)
    pano('frente', px(3)+0.2+k*0.22, px(3)+0.32+k*0.22, 4.7, 4.88, zq-0.008, 'liso', 0x48545a);
  poli([px(3)+0.06,5.2],[px(3)+0.06,5.91],[px(4)-0.06,5.91],[px(4)-0.3,5.8], zq, 0x24523f);
  poli([px(3)+0.06,5.1],[px(3)+0.06,5.22],[px(4)-0.3,5.82],[px(4)-0.2,5.76], zq-0.008, 0xa3423d);
  // brown boards showing in the left group
  pano('frente', 5.38, 6.42, P0, P1, zp, 'liso', 0x49372b);

  // ---------- Carulla express sign ----------
  const ovalo = (cx, cy, rx, ry, z, col) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
      const xa = cx - rx*Math.cos(t0), xb = cx - rx*Math.cos(t1);
      const ha = ry*Math.sin(t0), hb = ry*Math.sin(t1);
      cuad([xa,cy-ha,z],[xb,cy-hb,z],[xb,cy+hb,z],[xa,cy+ha,z], 'liso', col);
    }
  };
  caja(5.6, 6.7, 3.35, 3.8, -0.07, 0, 'liso', 0x3f8a2c);
  ovalo(6.15, 3.57, 0.86, 0.42, -0.08, 0x2f7428);
  ovalo(6.15, 3.57, 0.8, 0.37, -0.09, 0x4b962f);
  aviso('frente', 5.58, 6.72, 3.4, 3.75, -0.1, 'Carulla', {fondo: 0x4b962f, tinta: 0xffffff});
  aviso('frente', 7.08, 8.35, 3.38, 3.7, -0.015, 'express', {fondo: VERDE2, tinta: 0xffffff});
  // remains of the old lettering, peeled paint
  aviso('frente', 10.5, 10.9, 3.4, 3.75, -0.015, '.b', {fondo: VERDE2, tinta: 0xe6ebe6});
  for (let i = 0; i < 16; i++) {
    const x = 11.3 + i*0.145, y = 3.5 + ((i*7)%5)*0.06;
    pano('frente', x, x+0.05+(i%3)*0.02, y, y+0.04+(i%2)*0.03, -0.012, 'liso', 0xc5d6ca);
  }

  // ---------- Ground floor ----------
  const z1 = ZG - 0.02, z2 = ZG - 0.032, z3 = ZG - 0.044, z4 = ZG - 0.056;
  pano('frente', 0, W, 0, 0.18, z1, 'concreto', 0x8f8d88);
  // service door
  caja(1.6, 2.6, 0, 2.35, ZG-0.05, ZG, 'metal', 0x77746e);
  pano('frente', 1.68, 2.52, 0.02, 2.27, ZG-0.06, 'metal', 0x39332e);
  // glazed shop entrance
  ventana('frente', 2.95, 4.35, 0.1, 2.5, ZG, {vidrio: 0x31443f, marco: 0x6d7472, nx: 1});
  ventana('frente', 4.35, 5.75, 0.05, 2.5, ZG, {vidrio: 0x263431, marco: 0x6d7472, nx: 2});
  ventana('frente', 5.75, 6.65, 0.1, 2.5, ZG, {vidrio: 0x1d4a3c, marco: 0x6d7472, nx: 1});
  aviso('frente', 3.2, 4.1, 1.75, 2.05, ZG-0.075, 'Carulla', {fondo: 0x2b5a4a, tinta: 0xffffff});
  aviso('frente', 3.2, 4.1, 0.95, 1.2, ZG-0.075, '24 horas', {fondo: 0x2b4a42, tinta: 0xdfe8e2});
  caja(2.95, 5.75, 2.55, 2.68, ZG-0.25, ZG, 'metal', 0x55575a);

  // flower panel
  const flor = (x, y, s, z, col, cen) => {
    poli([x,y-s*0.3],[x-s,y+s*0.4],[x-s*0.45,y+s],[x,y+s*0.4], z, col);
    poli([x,y-s*0.3],[x+s,y+s*0.4],[x+s*0.45,y+s],[x,y+s*0.4], z, col);
    poli([x,y-s*0.2],[x-s*0.3,y+s*0.5],[x,y+s*1.15],[x+s*0.3,y+s*0.5], z-0.008, cen);
  };
  const hoja = (x, y, dx, dy, w, z, col) => {
    const l = Math.sqrt(dx*dx + dy*dy), nx = -dy/l*w, ny = dx/l*w;
    poli([x,y],[x+dx*0.5+nx,y+dy*0.5+ny],[x+dx,y+dy],[x+dx*0.5-nx,y+dy*0.5-ny], z, col);
  };
  pano('frente', 6.75, 7.7, 0.18, 2.6, z1, 'liso', 0xdcd9c8);
  pano('frente', 7.2, 7.25, 0.2, 1.6, z2, 'liso', 0x3e7a3c);
  for (let k = 0; k < 4; k++) {
    hoja(7.22, 0.3+k*0.3, -0.38, 0.32, 0.09, z2, k%2 ? 0x4e8f3f : 0x2f6e46);
    hoja(7.22, 0.42+k*0.3, 0.38, 0.32, 0.09, z2, k%2 ? 0x2f6e46 : 0x7fa63c);
  }
  flor(7.2, 1.6, 0.34, z3, 0xd9532c, 0xe88b35);
  flor(6.98, 2.2, 0.16, z3, 0xc9403a, 0xe9b13c);
  flor(7.5, 2.25, 0.15, z3, 0xd9532c, 0xe9b13c);

  // grey metal door with louvre
  caja(7.8, 9.2, 0, 2.35, ZG-0.05, ZG, 'metal', 0xb9bcbd);
  pano('frente', 8.48, 8.52, 0.05, 2.3, ZG-0.06, 'metal', 0x85898b);
  aviso('frente', 7.95, 9.05, 1.8, 2.1, ZG-0.065, 'Aquí puedes pagar', {fondo: 0xc6c9ca, tinta: 0x3c6b4b});
  rejilla(8.0, 9.0, 0.85, 1.6, 3, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, ZG-0.065, 'liso',
      (i+j)%3 === 0 ? 0x4f8a63 : ((i+j)%3 === 1 ? 0xe5e7e6 : 0x7c8587));
  }, {margenX: 0.06, margenY: 0.06});
  pano('frente', 7.9, 9.1, 2.42, 2.95, z1, 'metal', 0x8a8c8a);
  for (let k = 0; k < 6; k++)
    pano('frente', 7.92, 9.08, 2.45+k*0.083, 2.485+k*0.083, z2, 'metal', 0x54575a);

  // large mural on the roller shutter
  const M0 = 9.35, M1 = 14.15;
  caja(M0-0.04, M1+0.04, 0.1, 2.6, ZG-0.018, ZG, 'metal', 0x2d4c50);
  pano('frente', M0, M1, 0.12, 2.56, z2, 'liso', 0x1d5360);
  poli([M0,0.12],[M0,0.9],[M1,0.7],[M1,0.12], z3, 0x1f5a35);
  // houses
  pano('frente', 10.35, 11.75, 0.35, 1.45, z4, 'liso', 0x3d7a35);
  poli([10.15,1.4],[10.75,2.2],[11.5,2.2],[11.95,1.4], z4-0.008, 0x274f2b);
  pano('frente', 11.8, 13.25, 0.35, 1.5, z4, 'liso', 0x6c9a35);
  poli([11.6,1.45],[12.15,2.35],[12.9,2.35],[13.45,1.45], z4-0.008, 0x2f6a33);
  poli([12.55,1.5],[12.95,2.2],[12.95,2.2],[13.35,1.5], z4-0.016, 0x8bb03c);
  const zv = z4 - 0.02;
  pano('frente', 10.6, 10.95, 0.75, 1.2, zv, 'liso', 0xe6c843);
  pano('frente', 11.2, 11.55, 0.75, 1.2, zv, 'liso', 0xe6c843);
  pano('frente', 12.0, 12.4, 0.35, 1.15, zv, 'liso', 0xd9b53a);
  pano('frente', 12.7, 13.05, 0.75, 1.2, zv, 'liso', 0xe9d04f);
  for (const x of [10.775, 11.375, 12.875])
    pano('frente', x-0.015, x+0.015, 0.75, 1.2, zv-0.008, 'liso', 0x2b4a2b);
  for (let k = 0; k < 5; k++)
    pano('frente', 11.75-k*0.02, 13.3+k*0.02, 2.2-k*0.15, 2.22-k*0.15, zv, 'liso', 0x559040);
  // foliage
  const verdes = [0x3f8a3a, 0x86ad3a, 0x2c6b42, 0xa9b93e];
  for (let k = 0; k < 12; k++) {
    const x = M0 + 0.35 + k*0.37;
    hoja(x, 0.16, ((k%3)-1)*0.22, 0.6+(k%4)*0.1, 0.1, zv-0.014, verdes[k%4]);
  }
  for (let k = 0; k < 5; k++) {
    const t = Math.PI*(0.15 + 0.175*k);
    hoja(9.95, 1.65, 0.5*Math.cos(t), 0.65*Math.sin(t), 0.08, zv, k%2 ? 0xe0a336 : 0xc98a2c);
    hoja(13.7, 1.1, 0.4*Math.cos(t), 0.7*Math.sin(t), 0.08, zv, k%2 ? 0x3f8a3a : 0x7fa63c);
    hoja(11.3, 1.5, 0.35*Math.cos(t), 0.6*Math.sin(t), 0.06, zv, 0x17352a);
  }
  flor(9.8, 0.85, 0.32, zv-0.022, 0xd9532c, 0xe88b35);
  flor(13.6, 0.75, 0.25, zv-0.022, 0xd9532c, 0xe9b13c);
  for (let k = 0; k < 4; k++)
    hoja(13.05+k*0.25, 2.2, 0.2, 0.25, 0.04, zv, 0x4f93a0);

  // scattered red petals on the white fascia
  for (let k = 0; k < 24; k++) {
    const x = 0.4 + k*0.59, y = 2.76 + ((k*5)%4)*0.055;
    if (x > 7.75 && x < 9.2) continue;
    hoja(x, y, k%2 ? 0.14 : -0.12, 0.11, 0.045, z2, k%3 ? 0xc8433f : 0xd9777a);
  }
  // meter / vent at the right end
  caja(14.3, 14.58, 1.5, 2.2, ZG-0.08, ZG, 'metal', 0x8d8f8d);

  // ---------- Facade fittings ----------
  // floodlights over the parapet
  for (const x of [1.3, 5.6, 10.5]) {
    caja(x-0.12, x+0.12, 9.4, 9.46, 0.08, 0.35, 'metal', 0x8b8f90);
    caja(x-0.03, x+0.03, 9.4, 9.75, 0.17, 0.23, 'metal', 0x8b8f90);
    cuad([x-0.03,9.7,0.2],[x+0.03,9.7,0.2],[x+0.03,9.95,-0.8],[x-0.03,9.95,-0.8], 'metal', 0x8b8f90);
    cuad([x,9.66,0.2],[x,9.74,0.2],[x,9.99,-0.8],[x,9.91,-0.8], 'metal', 0x8b8f90);
    caja(x-0.17, x+0.17, 9.88, 10.03, -1.2, -0.7, 'metal', 0x5d6060);
    cuad([x-0.15,9.88,-1.18],[x+0.15,9.88,-1.18],[x+0.15,9.88,-0.72],[x-0.15,9.88,-0.72], 'liso', 0xd8d8cc);
  }
  // cables, boxes and lamp at the right corner
  caja(14.0, 14.05, 3.3, 7.0, -0.04, 0, 'liso', 0x2c2c2c);
  caja(14.12, 14.15, 4.2, 6.9, -0.03, 0, 'liso', 0x3a3a3a);
  caja(14.0, 14.25, 6.75, 7.1, -0.1, 0, 'metal', 0x3a5f78);
  caja(14.3, 14.55, 3.3, 3.65, -0.22, 0, 'metal', 0x2e2e2e);
  // cables at the left corner
  caja(0.3, 0.34, 3.2, 6.1, -0.03, 0, 'liso', 0x2c2c2c);
  caja(0.2, 0.48, 5.55, 5.85, -0.08, 0, 'metal', 0x4b4b4b);

  // ---------- Side party walls: subtle slab joints ----------
  for (const y of [3.1, 6.3]) {
    pano('izq', 1.0, ZM, y-0.03, y+0.03, 0, 'liso', 0xcfccc4);
    pano('der', 1.0, ZM, y-0.03, y+0.03, W, 'liso', 0xcfccc4);
  }

  // ---------- Back ----------
  rejilla(0.8, W-0.8, 4.4, 7.0, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0+0.4, y1-0.4, ZM, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.35, margenY: 0});
  for (const x of [1.2, 4.4, 10.8])
    ventana('fondo', x, x+2.2, 1.2, 2.6, D, {vidrio: VID, marco: MARCO, nx: 2});
  pano('fondo', 7.9, 9.3, 0, 2.4, D-0.0, 'metal', 0x6f7371);
}
