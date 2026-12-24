export const medidas = { ancho: 19, fondo: 33.1, alto: 6.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb3131f, ROJO2 = 0x8d0f19, GRIS = 0xa9abad, GRIS2 = 0x85888b, BLANCO = 0xd9d9d6;
  const NEGRO = 0x1d1e20, TOLDO = 0xbfa892, AMAR = 0xe5a91c, TEJA = 0x8a5f49, VID = 0x2b3338;
  let i;

  // ===== OLIMPICA (x 0 - 10.4) =====
  caja(0, 10.4, 0, 5.5, 0.6, 32.8, 'concreto', 0xb9b7b1);
  // low metal gable roof hidden behind the parapet
  cuad([0,5.52,1.0],[5.2,6.15,1.0],[5.2,6.15,32.8],[0,5.52,32.8], 'metal', 0x9a9c9c);
  cuad([10.4,5.52,1.0],[5.2,6.15,1.0],[5.2,6.15,32.8],[10.4,5.52,32.8], 'metal', 0x929494);
  cuad([0,5.5,32.8],[10.4,5.5,32.8],[5.2,6.15,32.8],[5.2,6.15,32.8], 'liso', 0xb9b7b1);
  caja(5.05, 5.35, 6.08, 6.2, 1.0, 32.8, 'metal', 0x7f8283);
  for (i = 0; i < 5; i++) {
    const z = 5 + i * 5.5;
    cuad([1.6,5.75,z],[3.6,5.99,z],[3.6,5.99,z+1.6],[1.6,5.75,z+1.6], 'vidrio', 0x9fb0b5);
    cuad([8.8,5.75,z],[6.8,5.99,z],[6.8,5.99,z+1.6],[8.8,5.75,z+1.6], 'vidrio', 0x9fb0b5);
  }
  // red portal
  caja(0, 10.4, 4.55, 6.5, 0, 1.0, 'liso', ROJO);
  caja(0, 0.8, 0, 4.55, 0, 1.0, 'liso', ROJO);
  caja(9.7, 10.4, 0, 4.55, 0, 1.0, 'liso', ROJO);
  caja(0, 10.4, 6.5, 6.55, 0, 1.0, 'metal', ROJO2);
  // panel joints
  for (i = 1; i < 8; i++) pano('frente', i*1.3-0.012, i*1.3+0.012, 4.55, 6.5, -0.012, 'liso', ROJO2);
  pano('frente', 0, 0.8, 3.2, 3.225, -0.012, 'liso', ROJO2);
  pano('frente', 0, 0.8, 1.6, 1.625, -0.012, 'liso', ROJO2);
  pano('frente', 9.7, 10.4, 3.2, 3.225, -0.012, 'liso', ROJO2);
  pano('frente', 9.7, 10.4, 1.6, 1.625, -0.012, 'liso', ROJO2);
  // parapet floodlights
  [1.0, 5.2, 9.2].forEach(function(x){ caja(x, x+0.2, 6.55, 6.72, 0.1, 0.35, 'metal', NEGRO); });
  // grey metal band under the sign
  caja(0.8, 9.7, 4.05, 4.55, 0.12, 0.6, 'metal', GRIS);
  caja(0.8, 9.7, 3.3, 4.05, 0.2, 0.6, 'metal', GRIS2);
  for (i = 1; i < 4; i++) pano('frente', 0.8+i*2.225-0.012, 0.8+i*2.225+0.012, 4.05, 4.55, 0.108, 'liso', 0x77797b);
  // logo lettering
  aviso('frente', 2.75, 9.45, 5.1, 6.05, -0.03, 'OLIMPICA', {fondo: ROJO, tinta: 0xffffff});
  // flame emblem
  const forma = function(pts, cx, cy, z, col){
    for (let k = 0; k < pts.length; k++) {
      const a = pts[k], b = pts[(k+1) % pts.length];
      cuad([cx,cy,z],[a[0],a[1],z],[b[0],b[1],z],[cx,cy,z], 'liso', col);
    }
  };
  forma([[1.1,5.5],[1.3,5.72],[1.62,5.8],[1.72,6.08],[2.05,5.98],[2.4,5.8],[2.6,5.55],[2.55,5.3],[2.2,5.13],[1.75,5.1],[1.3,5.2]], 1.85, 5.5, -0.03, 0xf2f2f2);
  forma([[1.38,5.48],[1.62,5.66],[1.8,6.0],[2.12,5.83],[2.36,5.6],[2.34,5.34],[2.08,5.2],[1.72,5.19],[1.45,5.29]], 1.87, 5.45, -0.042, 0x1d3f8f);
  forma([[1.65,5.36],[1.78,5.53],[1.92,5.74],[2.1,5.54],[2.13,5.36],[1.95,5.24],[1.75,5.24]], 1.9, 5.42, -0.054, 0xd8281f);

  // shopfront, recessed under the band
  ventana('frente', 0.85, 2.15, 0.02, 2.75, 0.6, {vidrio: 0x23201f, marco: 0x7a1218, nx: 2});
  pano('frente', 0.85, 9.7, 2.75, 3.3, 0.585, 'liso', 0x3a3a3c);
  caja(2.15, 4.1, 0, 2.75, 0.5, 0.6, 'liso', 0x8f9496);
  ventana('frente', 2.2, 4.05, 0.15, 2.65, 0.5, {vidrio: 0x59646a, marco: 0x9a9c9e, nx: 2});
  // offer posters
  aviso('frente', 3.2, 4.0, 2.2, 2.5, 0.42, 'OFERTA', {fondo: 0xb8202a, tinta: 0xffffff});
  rejilla(3.2, 4.0, 0.6, 2.18, 2, 3, function(a0,a1,y0,y1){
    pano('frente', a0, a1, y0, y1, 0.42, 'liso', 0xdedbd6);
    pano('frente', a0+0.06, a1-0.06, y0+0.08, y0+0.2, 0.41, 'liso', 0xc23a3f);
  }, {margenX: 0.03, margenY: 0.03});
  pano('frente', 2.3, 3.05, 0.6, 2.4, 0.42, 'liso', 0xcfd3d2);
  pano('frente', 2.4, 2.95, 1.9, 2.25, 0.41, 'liso', 0x4f8578);
  pano('frente', 2.4, 2.95, 0.8, 1.2, 0.41, 'liso', 0xb8323a);
  // long window over grey panels
  caja(4.1, 8.2, 0, 1.4, 0.45, 0.6, 'liso', 0x9a9da0);
  for (i = 1; i < 4; i++) pano('frente', 4.1+i*1.025-0.01, 4.1+i*1.025+0.01, 0, 1.4, 0.438, 'liso', 0x6e7174);
  ventana('frente', 4.15, 8.2, 1.42, 2.75, 0.6, {vidrio: VID, marco: 0x2a2a2c, nx: 4});
  caja(8.2, 8.7, 0, 3.3, 0.4, 0.6, 'liso', NEGRO);
  caja(8.7, 9.7, 0, 2.75, 0.5, 0.6, 'liso', 0x9a9da0);
  pano('frente', 9.19, 9.21, 0, 2.75, 0.488, 'liso', 0x6e7174);
  aviso('frente', 0.12, 0.68, 1.65, 2.35, -0.03, 'OLIMPICA', {fondo: 0xc9c9cc, tinta: 0x8d0f19});

  // large beige awning
  cuad([0.02,2.58,-1.46],[10.38,2.58,-1.46],[10.38,3.62,0.0],[0.02,3.62,0.0], 'liso', TOLDO);
  cuad([0.8,3.62,0.0],[9.7,3.62,0.0],[9.7,3.65,0.2],[0.8,3.65,0.2], 'liso', TOLDO);
  caja(0.02, 10.38, 2.42, 2.6, -1.48, -1.44, 'liso', 0xa8937f);
  [0.02, 10.32].forEach(function(x){
    caja(x, x+0.06, 0, 2.5, -1.46, -1.4, 'metal', NEGRO);
    caja(x, x+0.06, 2.45, 2.51, -1.44, 0.0, 'metal', NEGRO);
  });

  // ===== SR BUNUELO (x 10.4 - 13) =====
  caja(10.4, 13, 0, 4.15, 0.1, 6.3, 'liso', 0xcfd6dc);
  techo(10.4, 13, 0.1, 6.3, 4.17, 'concreto', 0x8d8b86);
  pano('frente', 10.4, 13, 0, 3.0, 0.085, 'liso', AMAR);
  ventana('frente', 10.75, 12.15, 1.05, 2.4, 0.085, {vidrio: 0x3a3127, marco: NEGRO, nx: 2});
  caja(10.7, 12.2, 0.95, 1.05, -0.2, 0.1, 'liso', 0x4a3527);
  pano('frente', 10.75, 12.15, 0.08, 0.9, 0.07, 'liso', 0x2b2927);
  ventana('frente', 12.3, 12.92, 0.03, 2.35, 0.085, {vidrio: 0x6b5a30, marco: AMAR, ny: 2});
  caja(10.6, 12.6, 3.0, 4.1, -0.12, 0.1, 'liso', AMAR);
  aviso('frente', 10.95, 11.5, 3.72, 3.98, -0.14, 'SR', {fondo: AMAR, tinta: NEGRO});
  aviso('frente', 10.75, 12.45, 3.12, 3.72, -0.14, 'BU\u00d1UELO', {fondo: AMAR, tinta: NEGRO});
  // corrugated awning
  cuad([10.5,2.35,-1.25],[13.2,2.35,-1.25],[13.2,3.02,0.1],[10.5,3.02,0.1], 'metal', 0x8b8e8c);
  for (i = 0; i < 14; i++) {
    const x = 10.55 + i*0.195;
    cuad([x,2.365,-1.25],[x+0.06,2.365,-1.25],[x+0.06,3.035,0.1],[x,3.035,0.1], 'metal', 0x5f6361);
  }
  caja(10.5, 13.2, 2.27, 2.36, -1.27, -1.22, 'metal', NEGRO);
  caja(10.5, 10.56, 0, 2.3, -1.26, -1.2, 'metal', NEGRO);
  caja(13.14, 13.2, 0, 2.3, -1.26, -1.2, 'metal', NEGRO);
  // set-back pale volume with sloping clay-tile roof
  caja(10.4, 13, 4.15, 4.6, 2.2, 6.3, 'liso', 0xc3cfda);
  cuad([10.4,4.6,2.2],[13,4.6,2.2],[13,4.65,2.2],[10.4,5.5,2.2], 'liso', 0xdde1e4);
  cuad([10.4,4.6,6.3],[13,4.6,6.3],[13,4.65,6.3],[10.4,5.5,6.3], 'liso', 0xdde1e4);
  cuad([10.4,5.55,1.95],[13.1,4.65,1.95],[13.1,4.65,6.4],[10.4,5.55,6.4], 'ladrillo', TEJA);
  cuad([10.4,5.42,1.95],[13.1,4.52,1.95],[13.1,4.65,1.95],[10.4,5.55,1.95], 'liso', 0x5d463a);

  // ===== SALVADOR'S + LA CASONA (x 13 - 19), shared gable =====
  caja(13, 19, 0, 2.75, 0.9, 6.3, 'liso', 0xc9c4ba);
  caja(13, 19, 2.75, 4.05, 0.1, 6.3, 'liso', 0xc9c7c2);
  caja(16, 19, 4.05, 4.35, 0.1, 6.3, 'liso', 0xc9c7c2);
  [0.1, 6.3].forEach(function(z){
    cuad([13,4.05,z],[16,4.05,z],[16,5.05,z],[13,4.07,z], 'liso', z < 1 ? 0xb5261f : 0xc9c7c2);
    cuad([16,4.05,z],[19,4.05,z],[19,4.37,z],[16,5.05,z], 'liso', 0xc9c7c2);
  });
  cuad([13,4.1,-0.3],[16,5.1,-0.3],[16,5.1,6.3],[13,4.1,6.3], 'metal', 0x9b9c99);
  cuad([16,5.1,-0.3],[19,4.4,-0.3],[19,4.4,6.3],[16,5.1,6.3], 'metal', 0x929390);
  // light fascias
  cuad([13,3.92,-0.3],[16,4.92,-0.3],[16,5.12,-0.3],[13,4.12,-0.3], 'liso', 0xc4c5c3);
  cuad([16,4.92,-0.3],[19,4.22,-0.3],[19,4.42,-0.3],[16,5.12,-0.3], 'liso', 0xc4c5c3);
  // red gable and script sign
  pano('frente', 13, 16.2, 3.4, 4.05, 0.085, 'liso', 0xb5261f);
  aviso('frente', 14.1, 15.7, 3.62, 4.2, 0.07, "Salvador's", {fondo: 0xb5261f, tinta: 0xf0e6dc});
  // pillars
  [[13,13.25,0xc9c4ba],[16.3,16.6,0xa8321f],[18.7,19,0xa8321f]].forEach(function(c){
    caja(c[0], c[1], 0, 2.75, 0.1, 0.9, 'liso', c[2]);
  });
  // recessed shopfronts
  ventana('frente', 13.3, 14.9, 0.9, 2.6, 0.9, {vidrio: 0x2d2a27, marco: 0x5a3a28, nx: 2});
  pano('frente', 13.3, 14.9, 0, 0.88, 0.885, 'liso', 0x9b2c20);
  ventana('frente', 15.0, 16.25, 0.03, 2.6, 0.9, {vidrio: 0x2d2a27, marco: 0x5a3a28, nx: 2});
  pano('frente', 16.6, 18.7, 0, 2.75, 0.885, 'liso', 0xa8321f);
  ventana('frente', 16.7, 17.6, 0.03, 2.5, 0.88, {vidrio: 0x2a2522, marco: 0x4a2a20});
  ventana('frente', 17.7, 18.6, 0.9, 2.5, 0.88, {vidrio: 0x2a2522, marco: 0x4a2a20});
  // Salvador's awning and black sign
  cuad([13.25,2.5,-1.35],[17.5,2.5,-1.35],[17.0,3.45,0.08],[13.25,3.45,0.08], 'liso', 0x9c9385);
  caja(13.25, 17.5, 2.44, 2.52, -1.38, -1.32, 'metal', 0x55504a);
  caja(14.0, 17.5, 2.17, 2.46, -1.38, -1.33, 'liso', NEGRO);
  aviso('frente', 14.05, 17.45, 2.18, 2.45, -1.4, 'DESAYUNOS Y ALMUERZOS', {fondo: NEGRO, tinta: 0xe8d63a});
  caja(13.25, 13.31, 0, 2.46, -1.37, -1.31, 'metal', NEGRO);
  caja(17.44, 17.5, 0, 2.46, -1.37, -1.31, 'metal', NEGRO);
  // La Casona signs with checkered borders
  const casona = function(x0, x1, y0, y1, z){
    caja(x0, x1, y0, y1, z, 0.1, 'liso', 0xe3b32c);
    const n = 20, w = (x1-x0)/n, h = 0.075;
    for (let k = 0; k < n; k++) for (let r = 0; r < 2; r++) {
      const c = (k+r) % 2 ? 0xf0eee6 : NEGRO;
      pano('frente', x0+k*w, x0+(k+1)*w, y0+r*h, y0+(r+1)*h, z-0.012, 'liso', c);
      pano('frente', x0+k*w, x0+(k+1)*w, y1-(r+1)*h, y1-r*h, z-0.012, 'liso', c);
    }
    aviso('frente', x0+0.3, x1-0.3, y0+0.16, y1-0.16, z-0.02, 'La Casona', {fondo: 0xe3b32c, tinta: 0x1c1a18});
  };
  casona(16.45, 18.95, 3.55, 4.25, -0.32);
  casona(16.6, 18.9, 2.8, 3.4, -0.1);
  // chimneys
  [[13.6,2.6,5.75],[14.75,2.9,5.6]].forEach(function(c){
    caja(c[0]-0.11, c[0]+0.11, 4.1, c[2], c[1]-0.11, c[1]+0.11, 'metal', 0x6c6f70);
    caja(c[0]-0.2, c[0]+0.2, c[2], c[2]+0.08, c[1]-0.2, c[1]+0.2, 'metal', 0x3e4142);
    caja(c[0]-0.17, c[0]+0.17, c[2]-0.25, c[2]-0.18, c[1]-0.17, c[1]+0.17, 'metal', 0x3e4142);
  });

  // ===== REAR BODY (patio left open at x 14.6-19, z 6.3-8.1) =====
  caja(10.4, 14.6, 0, 4.1, 6.3, 8.1, 'concreto', 0xc2beb5);
  techo(10.4, 14.6, 6.3, 8.1, 4.12, 'concreto', 0x8d8b86);
  caja(10.4, 19, 0, 4.1, 8.1, 32.8, 'concreto', 0xc2beb5);
  cuad([10.4,4.12,8.1],[14.7,5.4,8.1],[14.7,5.4,32.8],[10.4,4.12,32.8], 'ladrillo', TEJA);
  cuad([19,4.12,8.1],[14.7,5.4,8.1],[14.7,5.4,32.8],[19,4.12,32.8], 'ladrillo', 0x80573f);
  [8.1, 32.8].forEach(function(z){
    cuad([10.4,4.1,z],[19,4.1,z],[14.7,5.4,z],[14.7,5.4,z], 'liso', 0xc2beb5);
  });
  caja(14.58, 14.82, 5.32, 5.47, 8.1, 32.8, 'liso', 0x6f4a38);
  // patio openings
  ventana('frente', 15.2, 16.6, 1.0, 2.4, 8.1, {vidrio: VID, marco: 0xd8d8d4, nx: 2});
  ventana('frente', 17.2, 18.1, 0.03, 2.2, 8.1, {vidrio: VID, marco: 0x6b4a35});
  ventana('fondo', 15.4, 16.8, 1.0, 2.3, 6.3, {vidrio: VID, marco: 0xd8d8d4, nx: 2});
  // back facade
  rejilla(0.6, 9.8, 3.4, 4.5, 4, 1, function(a0,a1,y0,y1){
    ventana('fondo', a0, a1, y0, y1, 32.8, {vidrio: VID, marco: 0x8b8d8e, nx: 3});
  }, {margenX: 0.3, margenY: 0.05});
  pano('fondo', 3.6, 6.6, 0, 2.9, 32.815, 'metal', 0x7d8184);
  for (i = 1; i < 10; i++) pano('fondo', 3.6, 6.6, i*0.29, i*0.29+0.025, 32.83, 'metal', 0x5c6063);
  rejilla(10.8, 18.6, 1.0, 2.5, 3, 1, function(a0,a1,y0,y1){
    ventana('fondo', a0, a1, y0, y1, 32.8, {vidrio: VID, marco: 0xd8d8d4, nx: 2});
  }, {margenX: 0.45, margenY: 0.05});
}
