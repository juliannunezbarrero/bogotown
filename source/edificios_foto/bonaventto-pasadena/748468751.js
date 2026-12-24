export const medidas = { ancho: 28.0, fondo: 12.2, alto: 6.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe4e6e8, W2 = 0xeeeeec, GR = 0x9a9c9e, DK = 0x4b5049, ROOF = 0x73756f;
  const TAN = 0xa08a68, BEI = 0xc9c0b0, GREEN = 0x3f9a2c, BLK = 0x1f2123;
  const GL = 0x59666b, MET = 0x8b8f90, BAR = 0xe8e8e6;
  const ZB = 12.15;

  // Prism with a sloping top (follows x)
  const prisma = (x0, x1, yb, ya, yc, z0, z1, mat, col) => {
    cuad([x0,yb,z0],[x1,yb,z0],[x1,yc,z0],[x0,ya,z0],mat,col);
    cuad([x1,yb,z1],[x0,yb,z1],[x0,ya,z1],[x1,yc,z1],mat,col);
    cuad([x0,yb,z1],[x0,yb,z0],[x0,ya,z0],[x0,ya,z1],mat,col);
    cuad([x1,yb,z0],[x1,yb,z1],[x1,yc,z1],[x1,yc,z0],mat,col);
    cuad([x0,yb,z0],[x1,yb,z0],[x1,yb,z1],[x0,yb,z1],mat,col);
  };
  // Sloping roof slab
  const losa = (x0, ya, x1, yb, z0, z1, t, top, col) => {
    prisma(x0, x1, Math.min(ya,yb), ya, yb, z1-0.02, z1-0.01, 'liso', col);
    cuad([x0,ya,z0],[x1,yb,z0],[x1,yb+t,z0],[x0,ya+t,z0],'liso',col);
    cuad([x1,yb,z1],[x0,ya,z1],[x0,ya+t,z1],[x1,yb+t,z1],'liso',col);
    cuad([x0,ya,z1],[x0,ya,z0],[x0,ya+t,z0],[x0,ya+t,z1],'liso',col);
    cuad([x1,yb,z0],[x1,yb,z1],[x1,yb+t,z1],[x1,yb+t,z0],'liso',col);
    cuad([x0,ya,z0],[x1,yb,z0],[x1,yb,z1],[x0,ya,z1],'liso',col);
    cuad([x0,ya+t,z0],[x1,yb+t,z0],[x1,yb+t,z1],[x0,ya+t,z1],'concreto',top);
  };
  // Vertical security bars on the front
  const rejas = (a0, a1, y0, y1, z, n, col) => {
    for (let i = 0; i <= n; i++) {
      const x = a0 + (a1-a0)*i/n;
      caja(x-0.012, x+0.012, y0, y1, z-0.03, z, 'metal', col);
    }
    caja(a0, a1, y0, y0+0.03, z-0.03, z, 'metal', col);
    caja(a0, a1, y1-0.03, y1, z-0.03, z, 'metal', col);
  };
  const rejasIzq = (a0, a1, y0, y1, p, n, col) => {
    for (let i = 0; i <= n; i++) {
      const z = a0 + (a1-a0)*i/n;
      caja(p-0.03, p, y0, y1, z-0.012, z+0.012, 'metal', col);
    }
    caja(p-0.03, p, (y0+y1)/2-0.015, (y0+y1)/2+0.015, a0, a1, 'metal', col);
  };

  // ===== CORNER HOUSE: two storeys, gable towards the main street =====
  caja(1.5, 11.4, 0, 2.72, 1.0, ZB, 'concreto', BEI);
  caja(0.5, 11.4, 2.7, 5.3, 0.4, ZB, 'concreto', W);
  cuad([0.5,2.69,0.4],[11.4,2.69,0.4],[11.4,2.69,1.0],[0.5,2.69,1.0],'liso',W2);
  cuad([0.5,2.69,1.0],[1.5,2.69,1.0],[1.5,2.69,ZB],[0.5,2.69,ZB],'liso',W2);
  prisma(0.5, 6.9, 5.3, 5.36, 6.3, 0.4, ZB, 'concreto', W);
  prisma(6.9, 11.4, 5.3, 6.3, 5.58, 0.4, ZB, 'concreto', W);
  // Roof: white fascia with a dark edge above
  losa(0.16, 5.3, 6.9, 6.3, -0.05, ZB, 0.2, ROOF, W2);
  losa(6.9, 6.3, 11.9, 5.5, -0.05, ZB, 0.2, ROOF, W2);
  losa(0.1, 5.49, 6.9, 6.5, -0.12, ZB+0.02, 0.12, ROOF, DK);
  losa(6.9, 6.5, 11.96, 5.69, -0.12, ZB+0.02, 0.12, ROOF, DK);

  // Upper floor, front
  ventana('frente', 7.1, 8.8, 2.8, 5.2, 0.4, {vidrio: 0x6f8580, marco: MET, nx: 3, ny: 1});
  rejas(7.15, 8.75, 2.85, 5.15, 0.34, 13, 0xc4c8c8);
  ventana('frente', 9.7, 11.05, 4.55, 5.15, 0.4, {vidrio: GL, marco: 0x77736c, nx: 3, ny: 1});
  rejas(9.77, 10.98, 4.6, 5.1, 0.34, 8, MET);
  caja(9.62, 11.13, 4.47, 4.55, 0.3, 0.42, 'concreto', 0xa7a49d);
  // Floodlight
  caja(9.08, 9.12, 5.0, 5.35, 0.3, 0.42, 'metal', MET);
  caja(8.95, 9.25, 5.3, 5.48, 0.18, 0.42, 'metal', BLK);
  // Corner window wrapping around to the side street
  ventana('frente', 0.5, 1.3, 3.1, 5.05, 0.4, {vidrio: GL, marco: MET, nx: 2, ny: 1});
  rejas(0.55, 1.25, 3.15, 5.0, 0.34, 6, 0xb8bcbc);
  caja(1.36, 1.42, 2.7, 5.35, 0.33, 0.42, 'metal', 0x55585a);
  // Street name plate
  pano('frente', 0.7, 1.25, 2.78, 2.98, 0.385, 'liso', 0x2f6b4b);

  // Ground floor, front: stone cladding, gate and grilled window
  caja(1.45, 7.5, 0, 2.69, 0.92, 1.02, 'ladrillo', TAN);
  ventana('frente', 7.65, 8.9, 0.05, 2.35, 1.0, {vidrio: 0x23282a, marco: BLK, nx: 2, ny: 1});
  rejas(7.7, 8.85, 0.08, 2.3, 0.94, 10, BLK);
  ventana('frente', 9.7, 11.1, 1.1, 2.3, 1.0, {vidrio: 0x3a4245, marco: BLK, nx: 2, ny: 1});
  rejas(9.75, 11.05, 1.15, 2.25, 0.94, 10, BLK);

  // Side street, upper floor
  const vi = [[0.5, 3.7, 3.1, 5.05, 4], [5.3, 7.9, 3.55, 5.0, 3], [8.8, 11.4, 3.55, 5.0, 3]];
  for (const v of vi) {
    ventana('izq', v[0], v[1], v[2], v[3], 0.5, {vidrio: GL, marco: 0x8a8378, nx: v[4], ny: 1});
    rejasIzq(v[0]+0.08, v[1]-0.08, v[2]+0.05, v[3]-0.05, 0.44, 16, 0xc9c6bd);
    caja(0.38, 0.52, v[2]-0.09, v[2], v[0]-0.05, v[1]+0.05, 'concreto', 0xb4b1a9);
  }
  caja(0.4, 0.52, 2.7, 5.33, 8.22, 8.48, 'concreto', W2);
  caja(0.42, 0.52, 2.66, 3.0, 0.4, ZB, 'liso', GR);
  aviso('izq', 3.9, 6.3, 2.68, 2.99, 0.41, "TOSTAO'", {fondo: 0xe9e9e6, tinta: 0x1c1c1c});

  // Side street, cafe ground floor
  const loc = [[1.4, 3.7], [4.6, 6.9], [7.9, 9.5], [10.1, 11.7]];
  for (const l of loc) {
    ventana('izq', l[0], l[1], 0.05, 2.45, 1.5, {vidrio: 0x2a3032, marco: BLK, nx: 2, ny: 1});
  }
  const lat = [[3.75, 4.55], [6.95, 7.85]];
  for (const l of lat) {
    pano('izq', l[0], l[1], 0.05, 2.45, 1.48, 'liso', 0xd8d2c4);
    const w = l[1]-l[0], h = 0.4;
    for (let k = 0; k < 6; k++) {
      const y = 0.05 + k*h, e = 0.035;
      cuad([1.46,y,l[0]],[1.46,y+e,l[0]],[1.46,y+h,l[0]+w],[1.46,y+h-e,l[0]+w],'metal',BLK);
      cuad([1.46,y+h,l[0]],[1.46,y+h-e,l[0]],[1.46,y,l[0]+w],[1.46,y+e,l[0]+w],'metal',BLK);
    }
  }

  // ===== CENTRAL WING: long roof falling to the right =====
  const yl = x => 5.1 - (x-11.4)*0.156;
  caja(11.4, 16.0, 0, 3.12, 1.3, ZB, 'liso', W2);
  prisma(11.4, 16.0, 3.1, yl(11.4), yl(16), 0.65, ZB, 'liso', W2);
  // Shop
  caja(16.0, 18.4, 0, 2.72, 1.9, ZB, 'liso', W2);
  caja(18.4, 21.0, 0, 2.72, 1.9, 3.92, 'liso', W2);
  caja(15.85, 16.5, 0, 3.12, 0.9, 1.95, 'liso', W2);
  caja(20.1, 21.0, 0, 2.72, 0.9, 1.95, 'liso', W2);
  prisma(16.0, 18.4, 2.7, yl(16), yl(18.4), 0.9, ZB, 'liso', W2);
  prisma(18.4, 21.0, 2.7, yl(18.4), yl(21), 0.9, 3.92, 'liso', W2);
  // Roof, stopping at the courtyard
  losa(11.4, yl(11.4), 18.42, yl(18.42), 0.4, ZB, 0.16, ROOF, W2);
  losa(18.42, yl(18.42), 21.15, yl(21.15), 0.4, 3.92, 0.16, ROOF, W2);
  losa(11.4, yl(11.4)+0.15, 18.42, yl(18.42)+0.15, 0.33, ZB+0.02, 0.12, ROOF, DK);
  losa(18.42, yl(18.42)+0.15, 21.2, yl(21.2)+0.15, 0.33, 3.94, 0.12, ROOF, DK);

  // High windows in the central wing
  ventana('frente', 11.5, 12.4, 4.35, 4.85, 0.65, {vidrio: GL, marco: 0x9a968c, nx: 2, ny: 1});
  ventana('frente', 12.7, 13.4, 3.93, 4.4, 0.65, {vidrio: 0x353c3f, marco: BAR});
  ventana('frente', 13.4, 14.4, 3.93, 4.4, 0.65, {vidrio: GL, marco: 0x6d6a64, nx: 4, ny: 1});
  ventana('frente', 14.4, 15.1, 3.93, 4.4, 0.65, {vidrio: 0x353c3f, marco: BAR});
  // Open top-hung panes
  for (const x of [12.75, 14.45]) {
    inclinado(x, x+0.6, 4.05, 0.33, 4.38, 0.6, 'vidrio', 0xa9b8bd);
    caja(x, x+0.6, 4.02, 4.06, 0.31, 0.35, 'metal', BAR);
    for (const s of [x, x+0.57]) caja(s, s+0.03, 4.03, 4.06, 0.33, 0.66, 'metal', BAR);
  }
  // Round medallion
  for (let i = 0; i < 8; i++) {
    const a = i*Math.PI/4, b = a+Math.PI/4, m = (a+b)/2, r = 0.16;
    cuad([13.5,3.6,0.62],[13.5+r*Math.cos(a),3.6+r*Math.sin(a),0.62],
      [13.5+r*Math.cos(m),3.6+r*Math.sin(m),0.62],[13.5+r*Math.cos(b),3.6+r*Math.sin(b),0.62],'metal',0x5a5a55);
  }
  // Recessed entrance
  ventana('frente', 11.65, 12.6, 0.05, 2.6, 1.3, {vidrio: 0x59605f, marco: BAR, nx: 2, ny: 2});
  rejas(11.7, 12.55, 0.08, 2.55, 1.24, 8, BAR);
  ventana('frente', 13.1, 14.05, 2.25, 2.85, 1.3, {vidrio: GL, marco: MET, nx: 2, ny: 1});
  // Green door
  caja(14.35, 15.75, 0, 3.05, 1.2, 1.32, 'liso', GREEN);
  ventana('frente', 14.5, 15.6, 0.05, 2.5, 1.2, {vidrio: 0x2b2b29, marco: GREEN, nx: 1, ny: 1});

  // Greengrocer shopfront
  ventana('frente', 16.5, 20.1, 0.05, 2.62, 1.9, {vidrio: 0x34383a, marco: GREEN, nx: 4, ny: 1});
  caja(16.5, 16.62, 0, 2.7, 0.88, 1.9, 'liso', GREEN);
  caja(19.98, 20.1, 0, 2.7, 0.88, 1.9, 'liso', GREEN);
  caja(16.5, 20.1, 2.58, 2.72, 0.86, 1.0, 'liso', GREEN);
  caja(16.45, 20.15, 2.72, 3.4, 0.78, 0.92, 'liso', BLK);
  aviso('frente', 16.5, 20.1, 2.95, 3.37, 0.77, 'MAXIFRUVER', {fondo: 0x201a1a, tinta: 0xe0342c});
  pano('frente', 16.5, 20.1, 2.75, 2.93, 0.77, 'liso', 0x2f7a30);
  // Vertical yellow sign on the pier
  const letras = 'FERRETERIA';
  caja(20.38, 20.74, 0.55, 2.75, 0.84, 0.92, 'liso', 0xe3b52c);
  for (let i = 0; i < letras.length; i++) {
    const y = 2.72 - (i+1)*0.215;
    aviso('frente', 20.4, 20.72, y, y+0.21, 0.83, letras[i], {fondo: 0xe3b52c, tinta: 0x2a2018});
  }

  // ===== LOW SHOPS ON THE RIGHT =====
  caja(21.0, 25.38, 0, 3.45, 1.1, 3.9, 'liso', W2);
  caja(21.0, 25.38, 3.4, 3.6, 1.03, 3.9, 'concreto', 0xd5d5d1);
  techo(21.0, 25.38, 1.03, 3.9, 3.61, 'concreto', ROOF);
  ventana('frente', 21.4, 23.4, 0.05, 2.35, 1.1, {vidrio: 0x3a3a36, marco: 0x8a5a2b, nx: 3, ny: 1});
  caja(21.25, 23.6, 2.45, 3.05, 0.95, 1.12, 'liso', 0xe3b52c);
  aviso('frente', 21.28, 23.57, 2.48, 3.02, 0.94, 'FERRETERIA', {fondo: 0xe3b52c, tinta: 0x9c2a1c});
  inclinado(21.2, 25.2, 3.08, 0.9, 3.3, 1.12, 'liso', 0xa5473a);
  caja(21.2, 25.2, 3.03, 3.09, 0.89, 1.12, 'liso', 0xa5473a);
  ventana('frente', 23.8, 25.1, 0.05, 2.4, 1.1, {vidrio: 0x34383a, marco: BLK, nx: 2, ny: 1});
  rejas(23.85, 25.05, 0.08, 2.35, 1.04, 9, 0x5b4a36);
  // Barbed wire supports on the parapet
  for (let i = 0; i < 4; i++) {
    const x = 21.6 + i*1.15;
    caja(x-0.02, x+0.02, 3.55, 3.95, 1.15, 1.19, 'metal', MET);
    cuad([x-0.02,3.93,1.17],[x+0.02,3.93,1.17],[x+0.24,4.2,1.17],[x+0.2,4.2,1.17],'metal',MET);
    cuad([x-0.02,3.93,1.17],[x+0.02,3.93,1.17],[x-0.2,4.2,1.17],[x-0.24,4.2,1.17],'metal',MET);
  }

  // Rear two-storey volume behind the courtyard
  caja(18.38, 25.45, 0, 5.75, 8.75, ZB, 'concreto', W);
  caja(18.38, 25.45, 5.7, 5.9, 8.72, ZB, 'concreto', 0xcfd0ce);
  techo(18.38, 25.45, 8.72, ZB, 5.91, 'concreto', ROOF);
  ventana('frente', 19.4, 21.0, 0.9, 2.2, 8.75, {vidrio: GL, marco: MET, nx: 2, ny: 1});
  ventana('frente', 22.4, 24.0, 0.9, 2.2, 8.75, {vidrio: GL, marco: MET, nx: 2, ny: 1});

  // Set-back section at the right end
  caja(25.45, 27.85, 0, 3.5, 7.2, ZB, 'liso', W2);
  caja(25.45, 27.85, 3.45, 3.65, 7.15, ZB, 'concreto', 0xd5d5d1);
  techo(25.45, 27.85, 7.15, ZB, 3.66, 'concreto', ROOF);
  caja(25.8, 26.75, 0, 2.2, 7.14, 7.22, 'metal', 0x2f6a45);
  ventana('frente', 26.95, 27.6, 1.2, 2.1, 7.2, {vidrio: GL, marco: 0x2f6a45, nx: 1, ny: 1});

  // ===== BACK: restrained, inferred =====
  rejilla(1.6, 11.0, 3.6, 4.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0+0.7, a1-0.7, y0, y1, ZB-0.02, {vidrio: GL, marco: MET, saliente: 0.04, nx: 2, ny: 1});
  });

  // ===== FRONT GARDEN ENCLOSURE: rough white wall and railings =====
  caja(0.05, 12.4, 0, 0.85, -1.4, -1.15, 'concreto', W2);
  caja(12.4, 13.3, 0, 0.7, -1.38, -1.15, 'concreto', W2);
  caja(0.05, 0.27, 0, 0.25, -1.15, 1.0, 'concreto', W2);
  caja(0.05, 1.55, 0, 0.25, 0.98, 1.15, 'concreto', W2);
  baranda('frente', 0.1, 12.3, 0.85, -1.27, {alto: 1.6, color: BAR, cada: 0.14});
  baranda('izq', -1.2, 1.0, 0.25, 0.16, {alto: 2.2, color: BAR, cada: 0.14});
  for (const x of [0.1, 4.1, 8.2, 12.24]) {
    caja(x, x+0.06, 0.8, 2.46, -1.3, -1.24, 'metal', BAR);
  }
}
