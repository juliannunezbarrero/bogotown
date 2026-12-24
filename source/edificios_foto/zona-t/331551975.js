export const medidas = { ancho: 9.0, fondo: 13.3, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const RED = 0xa82f3a, AWN = 0xc9656c, AWN2 = 0xb4525b, VAL = 0xa03040;
  const WOOD = 0xc9ae88, PIL = 0xa2968b, WALL = 0x9b948b, CONC = 0xa39c90;
  const WHITE = 0xf1eeea, STEEL = 0xc4c6c7, DARK = 0x2c2e30, GLASS = 0x46545a;
  // oblique front line of the lot
  const zf = x => x * 0.5 / 9;

  // prism whose front follows the oblique line; back at fixed z
  function prisma(x0, x1, y0, y1, off, zb, mat, col){
    const a = zf(x0) + off, b = zf(x1) + off;
    cuad([x0,y0,a],[x1,y0,b],[x1,y1,b],[x0,y1,a],mat,col);
    cuad([x0,y0,zb],[x1,y0,zb],[x1,y1,zb],[x0,y1,zb],mat,col);
    cuad([x0,y0,a],[x0,y0,zb],[x0,y1,zb],[x0,y1,a],mat,col);
    cuad([x1,y0,b],[x1,y0,zb],[x1,y1,zb],[x1,y1,b],mat,col);
    cuad([x0,y1,a],[x1,y1,b],[x1,y1,zb],[x0,y1,zb],mat,col);
    cuad([x0,y0,a],[x1,y0,b],[x1,y0,zb],[x0,y0,zb],mat,col);
  }
  // bar parallel to the oblique front, with thickness t
  function barra(x0, x1, y0, y1, off, t, mat, col){
    const a = zf(x0) + off, b = zf(x1) + off;
    cuad([x0,y0,a],[x1,y0,b],[x1,y1,b],[x0,y1,a],mat,col);
    cuad([x0,y0,a+t],[x1,y0,b+t],[x1,y1,b+t],[x0,y1,a+t],mat,col);
    cuad([x0,y1,a],[x1,y1,b],[x1,y1,b+t],[x0,y1,a+t],mat,col);
    cuad([x0,y0,a],[x1,y0,b],[x1,y0,b+t],[x0,y0,a+t],mat,col);
    cuad([x0,y0,a],[x0,y0,a+t],[x0,y1,a+t],[x0,y1,a],mat,col);
    cuad([x1,y0,b],[x1,y0,b+t],[x1,y1,b+t],[x1,y1,b],mat,col);
  }
  // flat strip just in front of the oblique wall
  function franja(x0, x1, y0, y1, off, mat, col){
    cuad([x0,y0,zf(x0)+off],[x1,y0,zf(x1)+off],[x1,y1,zf(x1)+off],[x0,y1,zf(x0)+off],mat,col);
  }

  // ---------- MASSING (L-shaped lot) ----------
  caja(0, 9, 0, 5.7, 0.6, 9.6, 'concreto', WALL);
  caja(2.9, 9, 0, 5.7, 9.6, 13.2, 'concreto', WALL);
  prisma(0, 9, 3.0, 6.35, 0, 0.8, 'liso', PIL);
  prisma(0, 0.3, 0, 3.0, 0, 0.62, 'liso', PIL);
  prisma(8.7, 9, 0, 3.0, 0, 0.62, 'liso', PIL);

  // ---------- ROOF ----------
  techo(0.15, 8.85, 0.8, 9.6, 5.72, 'concreto', 0x85837e);
  techo(3.05, 8.85, 9.6, 13.05, 5.72, 'concreto', 0x85837e);
  caja(0, 0.15, 5.7, 6.1, 0.8, 9.6, 'concreto', WALL);
  caja(8.85, 9, 5.7, 6.1, 0.8, 13.2, 'concreto', WALL);
  caja(0.15, 3.05, 5.7, 6.1, 9.45, 9.6, 'concreto', WALL);
  caja(2.9, 3.05, 5.7, 6.1, 9.6, 13.2, 'concreto', WALL);
  caja(3.05, 8.85, 5.7, 6.1, 13.05, 13.2, 'concreto', WALL);
  // white roof ventilator visible above the sign
  caja(2.95, 3.25, 5.7, 6.55, 1.45, 1.75, 'metal', STEEL);
  caja(2.85, 3.35, 6.55, 6.8, 1.35, 1.85, 'metal', 0xe2e3e2);
  caja(2.95, 3.25, 6.8, 6.95, 1.45, 1.75, 'metal', 0xe2e3e2);
  // air conditioning, kitchen extraction and skylight
  caja(5.6, 6.9, 5.7, 6.5, 6.2, 7.2, 'metal', 0xb9bcbc);
  for (let i = 0; i < 5; i++) pano('frente', 5.7, 6.8, 5.85 + i*0.12, 5.9 + i*0.12, 6.18, 'metal', 0x6d7172);
  caja(7.4, 8.1, 5.7, 6.4, 10.2, 11.0, 'metal', 0x9da1a2);
  caja(7.6, 7.9, 5.7, 6.0, 7.0, 10.2, 'metal', 0xb0b3b3);
  caja(1.4, 3.6, 5.7, 5.9, 4.6, 6.6, 'metal', 0x777b7d);
  techo(1.5, 3.5, 4.7, 6.5, 5.92, 'vidrio', 0x6d8288);

  // ---------- SIGN PARAPET ----------
  franja(0.75, 8.35, 4.3, 6.35, -0.012, 'liso', WOOD);
  const tonos = [0xc2a57d, 0xd0b792, 0xc6aa82, 0xd3bc99, 0xbfa179];
  for (let j = 0; j < 10; j++) for (let i = 0; i < 4; i++) {
    const x0 = 0.75 + i*1.9, y0 = 4.3 + j*0.205;
    franja(x0, x0 + 1.9, y0 + 0.012, y0 + 0.193, -0.02, 'liso', tonos[(i*3 + j*2 + i*j) % 5]);
  }
  for (let i = 1; i < 4; i++) franja(0.74 + i*1.9, 0.765 + i*1.9, 4.3, 6.35, -0.026, 'liso', 0x96795a);
  prisma(0, 0.75, 4.3, 6.35, -0.1, 0.7, 'liso', PIL);
  prisma(8.35, 9, 4.3, 6.35, -0.1, 0.7, 'liso', PIL);
  prisma(0, 9, 6.35, 6.55, -0.14, 0.85, 'liso', RED);
  // rust stains along the base and below the letters
  for (let i = 0; i < 18; i++) {
    const x = 3.3 + i*0.26, h = 0.1 + ((i*7) % 5)*0.045;
    franja(x, x + 0.07, 4.66 - h, 4.66, -0.028, 'liso', 0xa87e50);
  }
  barra(0.75, 8.35, 4.3, 4.36, -0.06, 0.07, 'metal', 0x85705c);

  // white lettering, word by word so it follows the oblique wall
  const palabras = [['A LA', 3.1, 3.9], ['PARRILLA', 4.0, 5.7], ['DESDE', 5.82, 6.92], ['1954', 7.04, 7.9]];
  for (const [t, a, b] of palabras) {
    const p = zf(a) - 0.05;
    caja(a, b, 4.68, 5.12, p, zf(b) + 0.05, 'liso', WOOD);
    aviso('frente', a, b, 4.68, 5.12, p - 0.012, t, {fondo: WOOD, tinta: WHITE});
  }

  // round logo
  const lx = 2.2, ly = 5.45, lz = zf(1.45) - 0.14;
  function disco(cx, cy, r, z, col, lo, hi, n){
    const t0 = Math.asin(lo), t1 = Math.asin(hi);
    for (let i = 0; i < n; i++) {
      const a = t0 + (t1 - t0)*i/n, b = t0 + (t1 - t0)*(i + 1)/n;
      const wa = Math.max(0.01, r*Math.cos(a)), wb = Math.max(0.01, r*Math.cos(b));
      const ya = cy + r*Math.sin(a), yb = cy + r*Math.sin(b);
      cuad([cx - wa, ya, z],[cx + wa, ya, z],[cx + wb, yb, z],[cx - wb, yb, z],'liso',col);
    }
  }
  const N = 28;
  for (let i = 0; i < N; i++) {
    const a = 2*Math.PI*i/N, b = 2*Math.PI*(i + 1)/N, r = 0.74;
    const xa = lx + r*Math.cos(a), ya = ly + r*Math.sin(a), xb = lx + r*Math.cos(b), yb = ly + r*Math.sin(b);
    cuad([xa,ya,lz],[xb,yb,lz],[xb,yb,zf(xb)+0.02],[xa,ya,zf(xa)+0.02],'metal',0xbfc0c2);
  }
  disco(lx, ly, 0.74, lz, 0xe9e8e6, -1, 1, 18);
  disco(lx, ly, 0.66, lz - 0.012, 0x27457f, -1, 1, 18);
  disco(lx + 0.05, ly + 0.06, 0.6, lz - 0.024, WHITE, -1, 1, 18);
  disco(lx + 0.03, ly + 0.03, 0.52, lz - 0.036, 0xf0ad35, 0.6, 1, 7);
  disco(lx + 0.03, ly + 0.03, 0.52, lz - 0.036, 0xf0ad35, -1, -0.62, 7);
  aviso('frente', lx - 0.5, lx + 0.54, ly + 0.03, ly + 0.33, lz - 0.05, 'BURGER', {fondo: WHITE, tinta: 0xcf2b2b});
  aviso('frente', lx - 0.42, lx + 0.46, ly - 0.28, ly + 0.03, lz - 0.05, 'KING', {fondo: WHITE, tinta: 0xcf2b2b});

  // ---------- AWNING ----------
  prisma(0, 9, 4.12, 4.27, -0.2, 0.3, 'metal', RED);
  const AO = -1.38, yT = 4.14, yB = 3.05;
  const nA = 6;
  for (let i = 0; i < nA; i++) {
    const a = 9*i/nA, b = 9*(i + 1)/nA;
    cuad([a,yB,zf(a)+AO],[b,yB,zf(b)+AO],[b,yT,zf(b)-0.1],[a,yT,zf(a)-0.1],'liso', i % 2 ? AWN : 0xc55f67);
    if (i > 0) cuad([a-0.02,yB+0.012,zf(a)+AO],[a+0.02,yB+0.012,zf(a)+AO],[a+0.02,yT+0.012,zf(a)-0.1],[a-0.02,yT+0.012,zf(a)-0.1],'liso',AWN2);
  }
  barra(0, 9, 3.0, 3.08, AO - 0.05, 0.09, 'metal', 0xd8d2d0);
  for (let i = 0; i < 18; i++) {
    const a = i*0.5, b = a + 0.5;
    franja(a, b, 2.66 + (i % 2)*0.025, 3.02, AO - 0.01, 'liso', i % 3 ? VAL : 0x962b3a);
  }
  // folding arms
  for (const x of [0.12, 3.0, 6.0, 8.84]) {
    const z = zf(x);
    cuad([x,3.45,z],[x+0.05,3.45,z],[x+0.05,3.02,z+AO],[x,3.02,z+AO],'metal',STEEL);
    cuad([x,3.52,z],[x,3.45,z],[x,3.02,z+AO],[x,3.09,z+AO],'metal',STEEL);
  }

  // ---------- SHOPFRONT (recessed under the awning) ----------
  pano('frente', 0.3, 8.7, 0, 3.0, 0.59, 'liso', DARK);
  rejilla(0.3, 2.4, 0.14, 2.95, 2, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.58, {vidrio: GLASS, marco: DARK, grosor: 0.05, saliente: 0.05, nx: 1, ny: 1});
  }, {margenX: 0.02, margenY: 0});
  // entrance, double glass door with transom
  ventana('frente', 2.45, 4.2, 2.35, 2.95, 0.58, {vidrio: 0x36434a, marco: DARK, grosor: 0.05, saliente: 0.05});
  for (const a of [2.45, 3.33]) {
    ventana('frente', a, a + 0.87, 0.14, 2.32, 0.58, {vidrio: 0x36434a, marco: 0x3a3c3e, grosor: 0.06, saliente: 0.05});
  }
  caja(3.22, 3.26, 0.9, 1.5, 0.48, 0.59, 'metal', STEEL);
  caja(3.4, 3.44, 0.9, 1.5, 0.48, 0.59, 'metal', STEEL);
  rejilla(4.25, 8.7, 0.14, 2.95, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.58, {vidrio: GLASS, marco: DARK, grosor: 0.05, saliente: 0.05, nx: 1, ny: 1});
  }, {margenX: 0.02, margenY: 0});

  // ---------- TERRACE ENCLOSURE ----------
  const FO = -1.16;
  prisma(0, 9, 0, 0.1, FO, 0.62, 'concreto', 0x9a7a63);
  for (let i = 1; i < 5; i++) {
    const x = 2.35 + i*0.39;
    cuad([x,0.106,zf(x)+FO],[x+0.015,0.106,zf(x)+FO],[x+0.015,0.106,0.55],[x,0.106,0.55],'liso',0x6e5545);
  }
  const verdes = [0x4b6633, 0x3c552b, 0x5f7a3c, 0x344a28];
  function cerca(x0, x1, n){
    const w = (x1 - x0)/n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i*w, b = a + w;
      barra(a + 0.012, b - 0.012, 0, 1.05, FO, 0.14, 'concreto', i % 2 ? CONC : 0xaaa397);
      franja(a + 0.02, b - 0.02, 1.05, 2.4, FO + 0.1, 'vidrio', 0x7d8d88);
      barra(b - 0.02, b, 1.05, 2.4, FO + 0.08, 0.03, 'metal', 0x4a4d4e);
    }
    barra(x0, x1, 2.38, 2.42, FO + 0.08, 0.04, 'metal', 0x8e9292);
    // planting rising from the concrete planters
    const m = Math.floor((x1 - x0)/0.14);
    for (let i = 0; i < m; i++) {
      const x = x0 + 0.05 + i*0.14, h = 0.22 + ((i*5 + 3) % 7)*0.085, z = zf(x) + FO + 0.075;
      const d = ((i*3) % 5 - 2)*0.02;
      const xa = Math.max(x0, x - 0.03 + d), xb = Math.min(x1, x + 0.13 + d);
      cuad([x,1.04,z],[x+0.1,1.04,z],[xb,1.05+h*0.6,z-0.02],[xa,1.05+h*0.55,z-0.02],'liso',verdes[i % 4]);
      cuad([xa,1.05+h*0.55,z-0.02],[xb,1.05+h*0.6,z-0.02],[x+0.07,1.05+h,z],[x+0.02,1.05+h*0.95,z],'liso',verdes[(i + 2) % 4]);
    }
  }
  cerca(0, 2.3, 3);
  cerca(4.3, 9, 4);
  // returns of the enclosure to the facade
  for (const [x, conVidrio] of [[0, true], [2.2, false], [4.3, false], [8.9, true]]) {
    const z0 = zf(x) + FO + 0.1, z1 = zf(x) + 0.05;
    caja(x, x + 0.1, 0, 1.05, z0, z1, 'concreto', CONC);
    if (conVidrio) cuad([x+0.05,1.05,z0],[x+0.05,1.05,z1],[x+0.05,2.4,z1],[x+0.05,2.4,z0],'vidrio',0x7d8d88);
  }
  // white posts supporting the awning edge
  for (const x of [0.02, 2.24, 4.3, 8.92]) {
    const z = zf(x) + FO + 0.03;
    caja(x, x + 0.06, 0, 3.2, z, z + 0.06, 'metal', 0xdcdcd8);
  }

  // promotional board at the entrance
  const bz = -0.98;
  caja(2.42, 3.2, 0.08, 0.2, bz - 0.05, bz + 0.3, 'metal', 0x8b9096);
  caja(2.44, 3.18, 0.2, 2.05, bz, bz + 0.07, 'metal', 0x9aa0a6);
  pano('frente', 2.49, 3.13, 0.26, 2.0, bz - 0.01, 'liso', 0xf0ebe4);
  aviso('frente', 2.52, 3.1, 1.72, 1.88, bz - 0.022, 'AHORA EN', {fondo: 0xf0ebe4, tinta: 0xc9282d});
  aviso('frente', 2.52, 3.1, 1.46, 1.72, bz - 0.022, '$8.900', {fondo: 0xf0ebe4, tinta: 0xc9282d});
  rejilla(2.52, 3.1, 0.86, 1.42, 2, 2, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, bz - 0.022, 'liso', 0x3c2a22);
    const h = y1 - y0;
    pano('frente', a0 + 0.04, a1 - 0.04, y0 + h*0.55, y0 + h*0.82, bz - 0.032, 'liso', 0xd08a3c);
    pano('frente', a0 + 0.03, a1 - 0.03, y0 + h*0.4, y0 + h*0.55, bz - 0.032, 'liso', 0x8c3322);
    pano('frente', a0 + 0.04, a1 - 0.04, y0 + h*0.2, y0 + h*0.4, bz - 0.032, 'liso', 0xd59a50);
  }, {margenX: 0.02, margenY: 0.02});
  aviso('frente', 2.55, 3.07, 0.42, 0.62, bz - 0.022, '+6.000', {fondo: 0xf0ebe4, tinta: 0x3a2622});
  pano('frente', 2.49, 3.13, 0.26, 0.32, bz - 0.022, 'liso', 0xc9282d);

  // ---------- BACK AND SIDES (inferred service elevations) ----------
  rejilla(3.3, 7.2, 3.4, 4.7, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 13.2, {vidrio: 0x53636a, marco: 0x55585a, nx: 2});
  }, {margenX: 0.15, margenY: 0});
  caja(7.4, 8.4, 0, 2.2, 13.18, 13.25, 'metal', 0x5a5f62);
  ventana('fondo', 3.5, 5.0, 1.2, 2.3, 13.2, {vidrio: 0x53636a, marco: 0x55585a, nx: 2});
  ventana('fondo', 0.7, 2.1, 3.4, 4.6, 9.6, {vidrio: 0x53636a, marco: 0x55585a, nx: 2});
  caja(0.9, 1.8, 0, 2.15, 9.58, 9.66, 'metal', 0x5a5f62);
  ventana('izq', 10.6, 12.0, 3.4, 4.6, 2.9, {vidrio: 0x53636a, marco: 0x55585a, nx: 2});
}
