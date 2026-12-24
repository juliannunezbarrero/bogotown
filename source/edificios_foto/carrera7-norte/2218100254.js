export const medidas = { ancho: 7.3, fondo: 8.1, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d9d3, LADR = 0xa5654c, BEIGE = 0xa79b8a, GRIS = 0x8b8780;
  const TEJA = 0x9a9890, OSC = 0x2b2a2a, MADERA = 0x7a4a30, MARCO = 0x4a3428;
  const XM = 3.7;                 // step between the two roofs
  const F1 = 5.3, B1 = 6.3;       // left roof: front / back height
  const F2 = 5.65, B2 = 6.75;     // right roof

  // solid core
  caja(0.15, 6.55, 0, 5.2, 0.06, 7.94, 'concreto', BEIGE);

  // side walls following the lot outline
  cuad([0,0,0],[0.1,0,8.1],[0.1,B1,8.1],[0,F1,0],'ladrillo',0x9b6650);
  cuad([7.3,0,0],[6.6,0,8.0],[6.6,B2,8.0],[7.3,F2,0],'concreto',BEIGE);
  // back wall
  const zb = x => 8.1 - 0.1 * (x - 0.1) / 6.5;
  cuad([0.1,0,8.1],[XM,0,zb(XM)],[XM,B1,zb(XM)],[0.1,B1,8.1],'ladrillo',LADR);
  cuad([XM,0,zb(XM)],[6.6,0,8.0],[6.6,B2,8.0],[XM,B2,zb(XM)],'ladrillo',LADR);
  // step between roofs
  cuad([XM,F1-0.1,0],[XM,B1-0.1,zb(XM)],[XM,B2,zb(XM)],[XM,F2,0],'ladrillo',LADR);

  // main facade, ground floor
  pano('frente', 0, 7.3, 0, 2.95, 0, 'liso', BLANCO);
  // main facade, upper floor
  pano('frente', 0, XM, 2.95, F1, 0, 'ladrillo', LADR);
  pano('frente', XM, 7.3, 2.95, F2, 0, 'ladrillo', LADR);

  // ground floor: worn render, base, door, windows
  pano('frente', 1.35, 3.7, 0.35, 0.95, -0.012, 'concreto', 0xa58f70);
  pano('frente', 1.35, 7.3, 0, 0.3, -0.015, 'concreto', GRIS);
  caja(0.12, 1.22, 0, 2.3, -0.05, 0.06, 'liso', MARCO);
  caja(0.2, 1.14, 0.03, 2.22, -0.08, 0.06, 'liso', MADERA);
  for (let i = 1; i < 5; i++) {
    caja(0.2 + i*0.188 - 0.01, 0.2 + i*0.188 + 0.01, 0.05, 2.2, -0.09, 0, 'liso', 0x54321f);
  }
  ventana('frente', 1.75, 3.25, 1.05, 2.3, -0.01, {vidrio: 0x39454c, marco: MARCO, grosor: 0.09, nx: 3, ny: 1});
  caja(1.65, 3.35, 0.95, 1.05, -0.12, 0.06, 'concreto', 0xb8b3a8);
  caja(4.25, 5.15, 0, 2.25, -0.05, 0.06, 'metal', 0x5b4436);
  pano('frente', 4.33, 5.07, 0.08, 1.5, -0.056, 'metal', 0x6d5342);
  ventana('frente', 4.35, 5.05, 1.55, 2.15, -0.05, {vidrio: 0x39454c, marco: MARCO, grosor: 0.05, saliente: 0.03, nx: 2});
  ventana('frente', 5.75, 6.75, 1.1, 2.2, -0.01, {vidrio: 0x39454c, marco: MARCO, nx: 2});

  // tiled eave between storeys
  caja(0, 7.3, 2.68, 2.78, -0.6, 0.06, 'concreto', 0x55504b);
  inclinado(0, 7.3, 2.8, -0.62, 3.05, 0, 'concreto', 0x77736c);
  cuad([0,2.78,-0.6],[0,2.8,-0.62],[0,3.05,0],[0,2.78,0],'concreto',0x77736c);
  cuad([7.3,2.78,-0.6],[7.3,2.8,-0.62],[7.3,3.05,0],[7.3,2.78,0],'concreto',0x77736c);
  for (let i = 0; i < 24; i++) {
    const x = 0.08 + i * 0.305;
    inclinado(x, x + 0.07, 2.82, -0.62, 3.07, 0, 'concreto', 0x5d5953);
  }

  // upper floor left: dark opening, brick pier, white panel
  caja(0.1, 0.72, 3.06, 4.95, -0.03, 0.06, 'liso', 0x65584d);
  pano('frente', 0.17, 0.65, 3.08, 4.88, -0.036, 'liso', OSC);
  caja(1.95, 3.6, 3.06, 5.12, -0.07, 0.06, 'liso', 0xdedfdc);
  caja(3.6, 3.76, 2.95, F1, -0.08, 0.06, 'concreto', GRIS);

  // upper floor right: brick with a window
  ventana('frente', 4.75, 6.25, 3.75, 5.05, -0.01, {vidrio: 0x4b555a, marco: 0x8a8378, grosor: 0.08, nx: 3, ny: 1});
  caja(4.65, 6.35, 3.65, 3.75, -0.1, 0.06, 'concreto', GRIS);
  caja(4.6, 6.4, 5.05, 5.2, -0.03, 0.06, 'concreto', GRIS);
  caja(7.12, 7.3, 2.95, F2, -0.03, 0.02, 'concreto', BEIGE);

  // corrugated roofs, rising towards the back
  const s1 = (B1 - F1) / 8.1, s2 = (B2 - F2) / 8.0;
  const y1 = z => F1 + 0.05 + s1 * z, y2 = z => F2 + 0.05 + s2 * z;
  const zf = -0.45;
  cuad([0,y1(zf),zf],[XM,y1(zf),zf],[XM,y1(zb(XM)),zb(XM)],[0.1,y1(8.1),8.1],'metal',TEJA);
  cuad([0,y1(zf),zf],[0.1,y1(8.1),8.1],[0.1,B1-0.05,8.1],[0,y1(zf)-0.1,zf],'metal',0x7d7a73);
  cuad([XM,y2(zf),zf],[7.3,y2(zf),zf],[7.3,y2(0),0],[XM,y2(0),0],'metal',TEJA);
  cuad([XM,y2(0),0],[7.3,y2(0),0],[6.6,y2(8),8.0],[XM,y2(zb(XM)),zb(XM)],'metal',TEJA);
  // side edges of the right roof
  cuad([7.3,y2(0),0],[6.6,y2(8),8.0],[6.6,B2-0.1,8.0],[7.3,F2-0.1,0],'metal',0xb3b0a8);
  cuad([XM,y2(zf),zf],[XM,y2(8),8.0],[XM,y2(8)-0.12,8.0],[XM,y2(zf)-0.12,zf],'metal',0x7d7a73);
  // front fascias and rafters
  caja(0, XM, y1(zf)-0.1, y1(zf), zf, zf+0.05, 'metal', 0xb0ada4);
  caja(XM, 7.3, y2(zf)-0.1, y2(zf), zf, zf+0.05, 'metal', 0x86827a);
  for (let i = 0; i < 5; i++) {
    const a = 0.1 + i * 0.83, b = 3.85 + i * 0.82;
    caja(a, a + 0.08, y1(zf)-0.16, y1(zf)-0.04, zf+0.04, 0.06, 'liso', 0x5a4636);
    caja(b, b + 0.08, y2(zf)-0.16, y2(zf)-0.04, zf+0.04, 0.06, 'liso', 0x5a4636);
  }
  // corrugation ribs
  for (let i = 0; i < 14; i++) {
    const x = 0.14 + i * 0.25;
    inclinado(x, x + 0.08, y1(zf)+0.02, zf, y1(8)+0.02, 8.0, 'metal', 0x827f77);
  }
  for (let i = 0; i < 14; i++) {
    const x = 3.8 + i * 0.25;
    const ze = Math.min(7.95, (7.3 - (x + 0.08)) / 0.7 * 8.0);
    inclinado(x, x + 0.08, y2(zf)+0.02, zf, y2(ze)+0.02, ze, 'metal', 0x827f77);
  }

  // rear facade
  ventana('fondo', 1.5, 2.7, 3.9, 5.0, 8.075, {vidrio: 0x46525a, marco: 0x8a8378, saliente: 0.025, nx: 2});
  ventana('fondo', 4.4, 5.6, 3.9, 5.0, 8.04, {vidrio: 0x46525a, marco: 0x8a8378, saliente: 0.04, nx: 2});
  ventana('fondo', 1.5, 2.7, 1.1, 2.2, 8.075, {vidrio: 0x46525a, marco: 0x8a8378, saliente: 0.025, nx: 2});
  pano('fondo', 4.5, 5.4, 0, 2.15, 8.045, 'metal', 0x5b4436);
}
