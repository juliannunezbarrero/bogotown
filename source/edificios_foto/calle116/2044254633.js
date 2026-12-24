export const medidas = { ancho: 156.2, fondo: 195.7, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9674a, BR2 = 0xb5623f, BRD = 0x8d4a35, BRC = 0xc08a5c, ORA = 0xc9573a;
  const CON = 0xa7a49b, COP = 0x70756f, NEG = 0x1d1d20, TEAL = 0x3f7f88, TEALD = 0x1f4f58;
  const BLA = 0xd5d8d6, ROOF = 0x8b8e8b, VID = 0x33454c, OSC = 0x241f1d;

  // brick wall whose top edge slopes along x
  function remate(x0, x1, yb, y0, y1, z, g, col){
    cuad([x0,yb,z],[x1,yb,z],[x1,y1,z],[x0,y0,z],'ladrillo',col);
    cuad([x0,yb,z+g],[x1,yb,z+g],[x1,y1,z+g],[x0,y0,z+g],'ladrillo',col);
    cuad([x0,y0,z-0.08],[x1,y1,z-0.08],[x1,y1,z+g],[x0,y0,z+g],'metal',COP);
    cuad([x0,y0-0.18,z-0.08],[x1,y1-0.18,z-0.08],[x1,y1,z-0.08],[x0,y0,z-0.08],'metal',COP);
    cuad([x0,yb,z],[x0,yb,z+g],[x0,y0,z+g],[x0,y0,z],'ladrillo',col);
    cuad([x1,yb,z],[x1,yb,z+g],[x1,y1,z+g],[x1,y1,z],'ladrillo',col);
  }
  // tall arched opening with projecting brick jambs
  function arco(x0, x1, y1, z){
    const r = (x1-x0)/2, c = (x0+x1)/2, n = 8, p = z-0.04;
    pano('frente', x0, x1, 0.05, y1, p, 'liso', OSC);
    ventana('frente', x0+0.15, x1-0.15, 0.1, y1, p, {vidrio:0x2a3436, marco:NEG, nx:2, ny:4});
    for(let i=0;i<n;i++){
      const a = Math.PI*i/n, b = Math.PI*(i+1)/n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([c,y1,p],[c+r*ca,y1+r*sa,p],[c+r*(ca+cb)/2,y1+r*(sa+sb)/2,p],[c+r*cb,y1+r*sb,p],'liso',OSC);
      const R = r+0.28, q = z-0.12;
      cuad([c+r*ca,y1+r*sa,q],[c+R*ca,y1+R*sa,q],[c+R*cb,y1+R*sb,q],[c+r*cb,y1+r*sb,q],'ladrillo',BRD);
      cuad([c+r*ca,y1+r*sa,q],[c+r*cb,y1+r*sb,q],[c+r*cb,y1+r*sb,z],[c+r*ca,y1+r*sa,z],'ladrillo',BRD);
    }
    caja(x0-0.28, x0, 0, y1, z-0.12, z+0.1, 'ladrillo', BRD);
    caja(x1, x1+0.28, 0, y1, z-0.12, z+0.1, 'ladrillo', BRD);
  }

  // ---------- A: hall with curved glass facade to the side street ----------
  const curva = [[12,24],[11.1,31],[10.8,38],[11.2,45],[12.4,52],[14.6,59],[17.8,66],[22,72]];
  caja(22, 38, 0, 9.5, 24.4, 72, 'ladrillo', BR2);
  for(let i=0;i<curva.length-1;i++){
    const [xa,za] = curva[i], [xb,zb] = curva[i+1];
    cuad([xa,0,za],[xb,0,zb],[xb,0.5,zb],[xa,0.5,za],'concreto',CON);
    cuad([xa,0.5,za],[xb,0.5,zb],[xb,9.3,zb],[xa,9.3,za],'vidrio',TEAL);
    cuad([xa-0.25,9.3,za],[xb-0.25,9.3,zb],[xb-0.25,10,zb],[xa-0.25,10,za],'metal',0xa9b0b0);
    cuad([xa-0.25,9.3,za],[xb-0.25,9.3,zb],[xb,9.3,zb],[xa,9.3,za],'metal',0xa9b0b0);
    cuad([xa-0.25,10,za],[xb-0.25,10,zb],[22,10,zb],[22,10,za],'metal',ROOF);
    for(let k=0;k<4;k++){
      const t = k/4, x = xa+(xb-xa)*t, z = za+(zb-za)*t;
      caja(x-0.07, x+0.05, 0.4, 9.35, z, z+0.08, 'metal', 0x4c6a70);
    }
    for(const y of [2.6,4.8,7]){
      cuad([xa-0.05,y,za],[xb-0.05,y,zb],[xb-0.05,y+0.1,zb],[xa-0.05,y+0.1,za],'metal',0x4c6a70);
    }
  }
  caja(21.9, 38, 9.5, 10, 24.4, 72, 'metal', ROOF);
  // brick end wall facing the main street, top falling to the right
  caja(12, 38, 0, 9.6, 24, 24.45, 'ladrillo', BR2);
  remate(12, 38, 9.6, 11.4, 10.1, 24, 0.45, BR2);
  ventana('frente', 17, 20.6, 6.7, 8, 24, {vidrio:VID, marco:0x2b2b2b, nx:3});
  ventana('frente', 26.5, 30, 6.4, 7.7, 24, {vidrio:VID, marco:0x2b2b2b, nx:3});
  rejilla(13, 34, 0.15, 3.5, 8, 1, (a,b,c,d)=>ventana('frente', a, b, c, d, 24, {vidrio:TEALD, marco:0x26383c, nx:2, ny:2}), {margenX:0.05, margenY:0});
  rejilla(28, 70, 5.6, 7.4, 7, 1, (a,b,c,d)=>ventana('der', a+1.2, b-1.2, c+1.4, d+1.2, 38, {vidrio:VID, marco:0x2b2b2b, nx:3}));
  rejilla(23, 37, 1, 8.6, 3, 2, (a,b,c,d)=>ventana('fondo', a+0.8, b-0.8, c+0.8, d-0.8, 72, {vidrio:VID, marco:0x2b2b2b, nx:3}));

  // vaulted translucent canopy
  const bov = [[19,3.4],[19.7,4.1],[20.8,4.6],[22.2,4.9],[24,5]];
  for(let i=0;i<4;i++){
    inclinado(9, 35, bov[i][1], bov[i][0], bov[i+1][1], bov[i+1][0], 'metal', 0x9aaea4);
    for(let k=0;k<=13;k++){
      const x = 9+k*1.98;
      inclinado(x, x+0.12, bov[i][1]+0.04, bov[i][0], bov[i+1][1]+0.04, bov[i+1][0], 'metal', 0x66766f);
    }
  }
  for(const x of [9,35]){
    cuad([x,3.4,19],[x,3.4,24],[x,5,24],[x,4.1,19.7],'metal',0x8fa39a);
    cuad([x,4.1,19.7],[x,4.6,20.8],[x,4.9,22.2],[x,5,24],'metal',0x8fa39a);
  }
  caja(9, 35, 3.22, 3.42, 18.95, 19.15, 'metal', 0x5f6d68);
  for(let k=0;k<6;k++) caja(9.1+k*5.13, 9.25+k*5.13, 0, 3.3, 19, 19.15, 'metal', 0x4b5653);

  // ---------- link with louvred concrete panel ----------
  caja(33, 40, 0, 6.6, 20, 34, 'ladrillo', BR);
  caja(32.8, 40, 6.6, 6.85, 19.8, 34, 'concreto', CON);
  pano('frente', 33.4, 37.6, 3.6, 6.4, 19.96, 'concreto', 0xb7b5aa);
  for(let i=0;i<9;i++) caja(33.6, 37.4, 3.8+i*0.28, 3.9+i*0.28, 19.86, 20, 'metal', 0x7d807a);
  ventana('frente', 33.6, 37.4, 0.1, 3, 20, {vidrio:TEALD, marco:NEG, nx:4, ny:2});

  // ---------- B: parish offices ----------
  caja(38, 62, 0, 7.4, 12, 46, 'ladrillo', BR);
  caja(37.92, 50, 7.4, 7.55, 11.92, 46, 'concreto', COP);
  caja(50, 62, 7.4, 7.6, 12.4, 46, 'metal', ROOF);
  remate(50, 62, 7.4, 7.9, 9.3, 12, 0.4, BR);
  cuad([50,7.0,11.93],[62,7.5,11.93],[62,7.68,11.93],[50,7.18,11.93],'metal',COP);
  for(let i=0;i<5;i++) pano('frente', 53+i*1.7, 53.6+i*1.7, 7.75+i*0.08, 8.2+i*0.08, 11.96, 'liso', OSC);
  // parish entrance
  caja(40.75, 41, 0, 2.95, 11.85, 12.1, 'ladrillo', BRD);
  caja(43.4, 43.65, 0, 2.95, 11.85, 12.1, 'ladrillo', BRD);
  caja(40.75, 43.65, 2.75, 2.95, 11.85, 12.1, 'ladrillo', BRD);
  ventana('frente', 41, 43.4, 0.05, 2.75, 12, {vidrio:TEALD, marco:NEG, nx:2, ny:2});
  aviso('frente', 41, 43.8, 3.05, 3.65, 11.95, 'PARROQUIA', {fondo:0xa9674a, tinta:0xe8e4da});
  ventana('frente', 51.6, 52.4, 0.3, 2.3, 12, {vidrio:VID, marco:NEG});
  rejilla(12.5, 20, 0.1, 3.2, 3, 1, (a,b,c,d)=>ventana('izq', a, b, c, d, 38, {vidrio:TEAL, marco:0x26383c, nx:2, ny:2}));
  rejilla(39, 61, 3.8, 6, 5, 1, (a,b,c,d)=>ventana('fondo', a+1, b-1, c, d, 46, {vidrio:VID, marco:0x2b2b2b, nx:3}));

  // ---------- C: church side, arched openings ----------
  caja(62, 80, 0, 8.6, 15, 48, 'ladrillo', BR);
  caja(62, 80, 8.6, 8.8, 14.9, 48, 'concreto', COP);
  caja(62, 80, 7.3, 7.45, 14.9, 15.1, 'metal', COP);
  arco(63.6, 65.4, 4.4, 15);
  arco(73.6, 75.4, 4.4, 15);
  caja(67.5, 71.5, 0, 7.9, 13.4, 15.1, 'ladrillo', BR);
  caja(67.4, 71.6, 7.9, 8.05, 13.3, 15.1, 'concreto', COP);
  for(let i=0;i<3;i++) pano('frente', 76.6+i*1.1, 77.1+i*1.1, 7.75, 8.2, 14.96, 'liso', OSC);

  // nave roof lantern / clerestory
  caja(54, 84, 7.5, 10.2, 21, 47, 'ladrillo', BR);
  rejilla(55, 79, 8.95, 10.05, 12, 1, (a,b,c,d)=>ventana('frente', a, b, c, d, 21, {vidrio:0x93a3a6, marco:BLA, nx:2}), {margenX:0.04, margenY:0});
  inclinado(53.7, 84.3, 10.15, 20.6, 11.3, 34, 'metal', 0xb4b9b7);
  inclinado(53.7, 84.3, 11.3, 34, 10.15, 47.4, 'metal', 0xa8adab);
  for(const x of [54,84]) cuad([x,10.1,21],[x,10.1,47],[x,11.28,34],[x,11.28,34],'ladrillo',BR);
  caja(53.7, 84.3, 10, 10.17, 20.6, 21, 'metal', COP);
  caja(53.7, 84.3, 10, 10.17, 47, 47.4, 'metal', COP);
  caja(52.4, 54.1, 7.5, 11, 20.6, 23, 'ladrillo', BR);
  rejilla(63, 79, 3.5, 6.5, 4, 1, (a,b,c,d)=>ventana('fondo', a+1.3, b-1.3, c, d, 48, {vidrio:VID, marco:NEG, ny:3}));

  // ---------- D: sanctuary and bell tower ----------
  cuad([80,0,8],[100,0,8],[100,7,8],[80,10.6,8],'ladrillo',BR);
  cuad([80,0,46],[100,0,46],[100,7,46],[80,10.6,46],'ladrillo',BR);
  cuad([100,0,8],[100,0,46],[100,7,46],[100,7,8],'ladrillo',BR);
  cuad([80,0,8],[80,0,46],[80,10.6,46],[80,10.6,8],'ladrillo',BR);
  cuad([80,10.6,7.9],[100.1,6.98,7.9],[100.1,6.98,46.1],[80,10.6,46.1],'metal',ROOF);
  cuad([80,10.42,7.9],[100.1,6.8,7.9],[100.1,6.98,7.9],[80,10.6,7.9],'concreto',COP);
  // tower: front pier, back pier and the deep slot between them
  caja(79.6, 83, 0, 13.6, 7.2, 9.2, 'ladrillo', BR);
  caja(79.6, 83, 0, 12.9, 10, 11.6, 'ladrillo', BR);
  caja(80.3, 83, 0, 13.2, 9.2, 10, 'ladrillo', BRD);
  pano('izq', 9.2, 10, 7, 12.6, 80.27, 'liso', OSC);
  caja(79.6, 80.4, 0, 7, 9.2, 10, 'ladrillo', BR);
  cuad([79.6,13.6,7.2],[83,13.6,7.2],[83,14,8.6],[79.6,14,8.6],'concreto',COP);
  cuad([79.6,14,8.6],[83,14,8.6],[83,13.6,9.2],[79.6,13.6,9.2],'concreto',COP);
  for(const x of [79.6,83]) cuad([x,13.6,7.2],[x,13.6,9.2],[x,14,8.6],[x,14,8.6],'ladrillo',BR);
  caja(78.4, 79.7, 0, 9.8, 11, 15.2, 'ladrillo', BR);
  caja(78.3, 79.7, 9.8, 9.95, 10.9, 15.2, 'concreto', COP);
  // cross
  caja(81.26, 81.34, 13.7, 15.5, 8.5, 8.58, 'metal', 0x4a4a4a);
  caja(80.85, 81.75, 14.85, 14.93, 8.5, 8.58, 'metal', 0x4a4a4a);
  // plaque
  caja(80.4, 81.9, 5.3, 6.1, 7.14, 7.25, 'concreto', 0xcdbfb0);
  // side and back openings
  rejilla(12, 44, 2.6, 5.4, 6, 1, (a,b,c,d)=>ventana('der', a+1.6, b-1.6, c, d, 100, {vidrio:VID, marco:NEG, ny:3}));

  // ---------- low glazed pavilion between church and school ----------
  caja(100, 114, 0, 3.4, 16, 34, 'ladrillo', BR);
  caja(99.9, 114, 3.4, 3.65, 15, 34.2, 'metal', 0x8fa5b5);
  rejilla(100.6, 113.6, 0.5, 3.1, 6, 1, (a,b,c,d)=>ventana('frente', a, b, c, d, 16, {vidrio:TEALD, marco:0x2b3336, nx:2, ny:2}), {margenX:0.08, margenY:0});
  rejilla(101, 113, 1, 2.8, 4, 1, (a,b,c,d)=>ventana('fondo', a+0.4, b-0.4, c, d, 34, {vidrio:VID, marco:BLA, nx:2}));

  // ---------- E: school, low left wing ----------
  caja(114, 130.2, 0, 9.4, 14, 34, 'ladrillo', BRC);
  caja(113.9, 130.2, 8.3, 9.6, 13.88, 34.1, 'liso', ORA);
  caja(114, 130.2, 4.2, 4.8, 13.9, 14.1, 'liso', ORA);
  rejilla(114.4, 129.8, 5.3, 8.2, 5, 1, (a,b,c,d)=>ventana('frente', a, b, c, d, 14, {vidrio:0x7d8c90, marco:BLA, nx:3, ny:2}), {margenX:0.05, margenY:0});
  rejilla(114.4, 129.8, 1.2, 3.8, 5, 1, (a,b,c,d)=>ventana('frente', a, b, c, d, 14, {vidrio:0x7d8c90, marco:BLA, nx:3, ny:2}), {margenX:0.05, margenY:0});
  rejilla(17, 33, 5.3, 7.9, 4, 1, (a,b,c,d)=>ventana('izq', a+0.4, b-0.4, c, d, 114, {vidrio:0x7d8c90, marco:BLA, nx:3}));

  // school, main three-storey block
  caja(131, 153, 0, 12.8, 10, 36, 'ladrillo', BR2);
  caja(129.8, 131.6, 0, 12.2, 9.6, 14.6, 'concreto', 0xb5b1a8);
  caja(130.9, 153.1, 12.8, 13.05, 9.9, 36.1, 'concreto', CON);
  caja(138.4, 142, 0, 13.6, 9.2, 10.2, 'ladrillo', BR2);
  caja(138.3, 142.1, 13.6, 13.75, 9.1, 10.3, 'concreto', CON);
  caja(138.4, 142, 13, 13.6, 10.2, 13, 'ladrillo', BR2);
  for(let f=0; f<3; f++){
    const y = 1.1+f*4;
    for(const [xa,xb,n] of [[132,138,2],[142.4,150.4,3]]){
      caja(xa, xb, y-0.9, y-0.05, 9.88, 10.05, 'liso', ORA);
      rejilla(xa, xb, y, y+2.4, n, 1, (a,b,c,d)=>ventana('frente', a, b, c, d, 10, {vidrio:0x73838a, marco:BLA, nx:3, ny:2}), {margenX:0.04, margenY:0});
    }
    rejilla(12, 34, y, y+2.2, 4, 1, (a,b,c,d)=>ventana('der', a+0.7, b-0.7, c, d, 153, {vidrio:0x73838a, marco:BLA, nx:3, ny:2}));
  }
  for(let i=0;i<4;i++) ventana('izq', 16.5+i*4.6, 19+i*4.6, 10.2, 11.8, 131, {vidrio:0x73838a, marco:BLA, nx:2});

  // school rear wing, running toward the back of the lot
  caja(120, 150, 0, 9.4, 34, 130, 'ladrillo', BRC);
  caja(119.9, 150.1, 8.5, 9.6, 36.1, 130.1, 'liso', ORA);
  techo(120, 150, 36.1, 130, 9.62, 'concreto', ROOF);
  for(let f=0; f<2; f++){
    const y = 1.2+f*4;
    rejilla(37, 129, y, y+2.4, 10, 1, (a,b,c,d)=>{
      ventana('izq', a+0.6, b-0.6, c, d, 120, {vidrio:0x73838a, marco:BLA, nx:3});
      ventana('der', a+0.6, b-0.6, c, d, 150, {vidrio:0x73838a, marco:BLA, nx:3});
    });
  }

  // school sports hall closing the back of the lot
  caja(120, 150, 0, 9.4, 129.9, 195.4, 'ladrillo', BRC);
  for(const z of [130.1,195.4]) cuad([120,9.4,z],[150,9.4,z],[135,12,z],[135,12,z],'ladrillo',BRC);
  cuad([119.8,9.38,129.9],[119.8,9.38,195.6],[135,12.02,195.6],[135,12.02,129.9],'metal',0xa8adab);
  cuad([150.2,9.38,129.9],[150.2,9.38,195.6],[135,12.02,195.6],[135,12.02,129.9],'metal',0xb4b9b7);
  for(let i=0;i<8;i++){
    const z = 132+i*8;
    pano('izq', z, z+6, 6, 8.4, 119.95, 'vidrio', 0x73838a);
    pano('der', z, z+6, 6, 8.4, 150.05, 'vidrio', 0x73838a);
  }
  for(let i=0;i<5;i++) pano('fondo', 121.5+i*5.6, 126.1+i*5.6, 6, 8.4, 195.45, 'vidrio', 0x73838a);

  // ---------- perimeter: parish railing on red brick plinth ----------
  const zf = 0.4;
  function reja(a, b){
    caja(a, b, 0, 0.65, 0.2, 0.6, 'ladrillo', BRD);
    baranda('frente', a, b, 0.65, zf, {alto:1.95, color:NEG, cada:0.45});
    caja(a, b, 1.05, 1.1, zf-0.03, zf+0.03, 'metal', NEG);
    caja(a, b, 1.42, 1.47, zf-0.03, zf+0.03, 'metal', NEG);
    const n = Math.round((b-a)/5);
    for(let i=0;i<=n;i++){
      const x = a+0.06+(b-a-0.12)*i/n;
      caja(x-0.05, x+0.05, 0.6, 2.8, zf-0.05, zf+0.05, 'metal', NEG);
    }
    const m = Math.floor((b-a)/1.35);
    for(let i=0;i<m;i++){
      const x = a+(i+0.5)*(b-a)/m, z = zf-0.04;
      cuad([x-0.2,1.08,z],[x-0.15,1.08,z],[x+0.2,1.44,z],[x+0.15,1.44,z],'metal',NEG);
      cuad([x+0.15,1.08,z],[x+0.2,1.08,z],[x-0.15,1.44,z],[x-0.2,1.44,z],'metal',NEG);
    }
  }
  reja(0.2, 52);
  reja(59, 112);
  // gate
  baranda('frente', 52, 59, 0, zf, {alto:2.6, color:NEG, cada:0.35});
  for(const x of [52,54.3,56.7,58.9]) caja(x, x+0.1, 0, 2.8, zf-0.05, zf+0.05, 'metal', NEG);
  caja(52, 59, 1.1, 1.17, zf-0.03, zf+0.03, 'metal', NEG);
  // side street railing
  caja(0.2, 0.6, 0, 0.65, 0.6, 72, 'ladrillo', BRD);
  baranda('izq', 0.6, 72, 0.65, 0.4, {alto:1.95, color:NEG, cada:0.7});
  for(let i=0;i<=14;i++) caja(0.35, 0.45, 0.6, 2.8, 0.7+i*5.08, 0.8+i*5.08, 'metal', NEG);
  // return walls tying the perimeter to the buildings
  caja(0.2, 22.3, 0, 0.65, 71.5, 71.9, 'ladrillo', BRD);
  caja(79.7, 80.1, 0, 0.65, 0.5, 7.4, 'ladrillo', BRD);
  baranda('izq', 0.6, 7.2, 0.65, 79.9, {alto:1.95, color:NEG, cada:0.6});
  caja(155.1, 155.5, 0, 0.85, 0.4, 35.8, 'ladrillo', BRC);
  caja(152.8, 155.5, 0, 0.85, 35.4, 35.8, 'ladrillo', BRC);

  // ---------- school fence: ochre brick piers with pyramidal caps ----------
  caja(111.9, 155.6, 0, 0.85, 0.25, 0.55, 'ladrillo', BRC);
  for(let i=0;i<=8;i++){
    const x = 112+i*5.36, w = 0.7, e = 0.06, z0 = 0.05, z1 = 0.75;
    caja(x, x+w, 0, 2.7, z0, z1, 'ladrillo', BRC);
    const p = [x+w/2, 3.05, 0.4];
    const q = [[x-e,2.7,z0-e],[x+w+e,2.7,z0-e],[x+w+e,2.7,z1+e],[x-e,2.7,z1+e]];
    for(let k=0;k<4;k++) cuad(q[k], q[(k+1)%4], p, p, 'concreto', 0xb9b6ac);
    if(i<8){
      baranda('frente', x+w, x+5.36, 0.85, 0.36, {alto:1.9, color:NEG, cada:0.35});
      pano('frente', x+w, x+5.36, 0.85, 2.2, 0.46, 'liso', 0x232427);
    }
  }
}
