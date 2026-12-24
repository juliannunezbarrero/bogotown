export const medidas = { ancho: 13.0, fondo: 22.8, alto: 9.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13, BL = 0xe6e3dc, BL2 = 0xd6d2c8, SOC = 0xaaa69d;
  const ROJO = 0x7a2c1e, ROJO2 = 0x8b3727, OSC = 0x45190f;
  const TJ = [0x9c4a38, 0x8a3e30, 0xa95843, 0x7d382c, 0x96503f];

  // Barrel-tile slope from (y0,z0) to (y1,z1)
  function teja(x0, x1, y0, z0, y1, z1, paso){
    cuad([x0,y0,z0],[x1,y0,z0],[x1,y1,z1],[x0,y1,z1],'liso',0x6b3026);
    const n = Math.round((x1-x0)/paso), d = (x1-x0)/n, h = 0.085;
    for (let i=0;i<n;i++){
      const a = x0+i*d+d*0.1, b = a+d*0.24, c = a+d*0.56, e = a+d*0.8;
      const col = TJ[(i*7+(i%3)*2)%5];
      cuad([a,y0,z0],[b,y0+h,z0],[b,y1+h,z1],[a,y1,z1],'liso',col);
      cuad([b,y0+h,z0],[c,y0+h,z0],[c,y1+h,z1],[b,y1+h,z1],'liso',col);
      cuad([c,y0+h,z0],[e,y0,z0],[e,y1,z1],[c,y1+h,z1],'liso',col);
      cuad([a,y0,z0],[e,y0,z0],[c,y0+h,z0],[b,y0+h,z0],'liso',0x5e2a20);
    }
  }

  // ---------- Massing ----------
  caja(0,W,0,2.85,0.35,5,'liso',BL);
  caja(0,W,0,3.85,5,13.5,'liso',BL);
  caja(0,5.2,0,3.85,13.5,15,'liso',BL);
  caja(5.2,W,0,3.2,13.5,22.8,'liso',BL2);
  caja(0,5.2,0,3.2,15,22.8,'liso',BL2);

  // ---------- Front wall, with real recesses ----------
  const muros = [[0,1.6],[4.0,4.95],[6.1,6.6],[10.3,W]];
  for (const [a,b] of muros){
    caja(a,b,0,2.3,0,0.35,'liso',BL);
    caja(a,b,0,0.22,-0.03,0,'liso',SOC);
  }
  caja(0,W,2.3,2.85,0,0.35,'liso',BL);
  caja(1.6,4.0,0,0.35,0,0.35,'liso',BL);

  // Window with diamond grille under the awning
  ventana('frente',1.6,4.0,0.35,2.3,0.3,{vidrio:0x26302f,marco:0x2b2622,nx:3,ny:1});
  rejilla(1.6,4.0,0.35,2.3,8,6,(a0,a1,y0,y1)=>{
    const t = 0.03, z = 0.12;
    cuad([a0,y0,z],[a0+t,y0,z],[a1,y1,z],[a1-t,y1,z],'metal',0x171717);
    cuad([a1-t,y0,z],[a1,y0,z],[a0+t,y1,z],[a0,y1,z],'metal',0x171717);
  }, {margenX:0, margenY:0});
  caja(1.6,4.0,0.33,0.4,-0.05,0.3,'liso',BL2);

  // Entrance door
  caja(4.95,6.1,0,2.3,0.27,0.35,'liso',OSC);
  for (let k=0;k<2;k++){
    const a = 5.02+k*0.53;
    caja(a,a+0.48,0.05,2.22,0.22,0.27,'liso',0x57221a);
    for (let j=0;j<4;j++) caja(a+0.08,a+0.4,0.18+j*0.51,0.57+j*0.51,0.19,0.22,'liso',0x6b2b1f);
  }
  caja(5.48,5.52,0.95,1.2,0.15,0.22,'metal',0xb0a070);
  caja(4.95,6.1,0,0.06,0,0.3,'concreto',0x8d5b4c);

  // Panelled garage door
  caja(6.6,10.3,0,2.3,0.25,0.35,'liso',0x5a2015);
  rejilla(6.65,10.25,0.05,2.27,4,5,(a0,a1,y0,y1,i,j)=>{
    caja(a0+0.03,a1-0.03,y0+0.03,y1-0.03,0.21,0.25,'liso',(i+j)%2?ROJO:ROJO2);
    pano('frente',a0+0.12,a1-0.12,y0+0.11,y1-0.11,0.2,'liso',0x6a2519);
    caja(a0+0.12,a1-0.12,y0+0.1,y0+0.13,0.18,0.21,'liso',0x94402e);
  }, {margenX:0, margenY:0});
  for (let i=1;i<3;i++) ventana('frente',6.75+i*0.9,7.45+i*0.9,1.5,1.68,0.2,{vidrio:0x8b8580,marco:0x6a2519,grosor:0.03,saliente:0.03});

  // Meter box, house number, wall lamp
  caja(4.32,4.62,1.0,1.4,-0.05,0,'metal',0x34373a);
  caja(4.35,4.6,1.65,1.8,-0.02,0,'liso',0x3a2a22);
  caja(6.28,6.42,1.85,2.08,-0.12,0,'metal',0x2a2a2a);

  // Green awning
  cuad([0.02,2.5,0],[4.2,2.5,0],[4.2,2.12,-1.4],[0.02,2.12,-1.4],'liso',0x46594f);
  cuad([0.02,2.12,-1.4],[4.2,2.12,-1.4],[4.2,1.92,-1.41],[0.02,1.92,-1.41],'liso',0x35473e);
  cuad([0.02,2.5,0],[0.02,2.12,-1.4],[0.02,1.95,-1.4],[0.02,2.3,0],'liso',0x3b4d44);
  cuad([4.2,2.5,0],[4.2,2.12,-1.4],[4.2,1.95,-1.4],[4.2,2.3,0],'liso',0x3b4d44);

  // ---------- Lower tiled roof ----------
  for (const x of [0,W])
    cuad([x,2.8,0],[x,2.8,5],[x,3.95,5],[x,2.9,0],'liso',BL);
  teja(0,W,2.75,-0.7,3.95,5,0.25);
  cuad([0,2.68,-0.68],[W,2.68,-0.68],[W,2.83,0.02],[0,2.83,0.02],'liso',0xc9c2b4);
  cuad([0,2.66,-0.69],[W,2.66,-0.69],[W,2.77,-0.69],[0,2.77,-0.69],'liso',0x5a3a2c);
  for (let i=0;i<22;i++){
    const x = 0.1+i*0.605;
    cuad([x,2.6,-0.62],[x+0.09,2.6,-0.62],[x+0.09,2.76,0.02],[x,2.76,0.02],'liso',0x5a3a2c);
    cuad([x,2.6,-0.62],[x+0.09,2.6,-0.62],[x+0.09,2.7,-0.62],[x,2.7,-0.62],'liso',0x5a3a2c);
  }
  // Dark skylight panels on the left of the lower roof
  const yl = z => 2.75+(z+0.7)*1.2/5.7;
  for (let i=0;i<3;i++){
    const a = 1.7+i*1.05;
    cuad([a,yl(2.2)+0.12,2.2],[a+0.95,yl(2.2)+0.12,2.2],[a+0.95,yl(4)+0.12,4],[a,yl(4)+0.12,4],'vidrio',0x39434a);
    cuad([a,yl(2.2),2.2],[a+0.95,yl(2.2),2.2],[a+0.95,yl(2.2)+0.12,2.2],[a,yl(2.2)+0.12,2.2],'metal',0x55565a);
  }

  // ---------- Clerestory volume ----------
  caja(5.2,W,3.8,4.68,4.9,13.5,'liso',BL);
  const altas = [[5.5,6.25],[6.6,7.45],[8.35,9.35],[9.75,10.5],[10.85,11.6],[11.95,12.7]];
  for (const [a,b] of altas)
    ventana('frente',a,b,4.08,4.55,4.9,{vidrio:0x2c3438,marco:0x4a3a32,grosor:0.05,nx:2});
  for (const x of [5.2,W])
    cuad([x,4.66,4.9],[x,4.66,13.5],[x,5.72,9.2],[x,5.72,9.2],'liso',BL);
  teja(5.0,W,4.58,4.4,5.75,9.2,0.25);
  teja(5.0,W,4.6,13.9,5.75,9.2,0.25);
  cuad([5.0,4.5,4.42],[W,4.5,4.42],[W,4.66,4.92],[5.0,4.66,4.92],'liso',0xc9c2b4);
  cuad([5.0,4.48,4.41],[W,4.48,4.41],[W,4.6,4.41],[5.0,4.6,4.41],'liso',0x5a3a2c);
  caja(5.0,W,5.72,5.9,9.08,9.32,'liso',0x8a3e30);
  // Skylight in the upper roof
  const yu = z => 4.58+(z-4.4)*1.17/4.8;
  cuad([8.4,yu(5.2)+0.12,5.2],[9.9,yu(5.2)+0.12,5.2],[9.9,yu(7.4)+0.12,7.4],[8.4,yu(7.4)+0.12,7.4],'vidrio',0x5b6a70);
  cuad([8.4,yu(5.2),5.2],[9.9,yu(5.2),5.2],[9.9,yu(5.2)+0.12,5.2],[8.4,yu(5.2)+0.12,5.2],'metal',0x6a6c6e);

  // Pale corrugated roof between the front and rear volumes
  cuad([0,3.88,5],[5.2,3.88,5],[5.2,4.25,15],[0,4.25,15],'metal',0xd3d5d3);
  for (const x of [0,5.2])
    cuad([x,3.84,5],[x,3.84,15],[x,4.25,15],[x,3.88,5],'liso',BL);
  for (let i=0;i<17;i++){
    const x = 0.1+i*0.3;
    cuad([x,3.93,5],[x+0.1,3.93,5],[x+0.1,4.3,15],[x,4.3,15],'metal',0xbfc2c0);
  }

  // Chimney with a tiled cap
  caja(3.7,4.3,3.8,4.75,5.3,5.9,'liso',BL);
  caja(3.62,4.38,4.75,4.83,5.22,5.98,'liso',BL2);
  caja(3.78,4.22,4.83,5.02,5.38,5.82,'liso',0x3a2722);
  cuad([3.6,5.02,5.2],[4.4,5.02,5.2],[4.4,5.25,5.6],[3.6,5.25,5.6],'liso',0x8a3e30);
  cuad([3.6,5.02,6.0],[4.4,5.02,6.0],[4.4,5.25,5.6],[3.6,5.25,5.6],'liso',0x8a3e30);

  // ---------- Tall rear volume ----------
  caja(0.2,6.2,3.1,6.85,15,21.6,'liso',0xdad6ca);
  ventana('frente',0.45,3.65,5.35,6.5,15,{vidrio:0x3d474b,marco:0x8c8474,nx:5});
  ventana('frente',4.0,5.4,5.35,6.5,15,{vidrio:0x3d474b,marco:0x8c8474,nx:2});
  caja(0.2,6.2,5.18,5.3,14.88,15,'liso',0xb9b3a4);
  caja(0,6.5,6.85,7.0,14.4,22.0,'concreto',0x77736a);
  cuad([0,7.0,14.4],[6.5,7.0,14.4],[6.5,7.4,18.2],[0,7.4,18.2],'concreto',0x8b8880);
  cuad([0,7.0,22.0],[6.5,7.0,22.0],[6.5,7.4,18.2],[0,7.4,18.2],'concreto',0x858279);
  for (const x of [0,6.5])
    cuad([x,7.0,14.4],[x,7.0,22.0],[x,7.4,18.2],[x,7.4,18.2],'liso',0xb9b3a4);
  caja(5.1,5.6,7.0,7.75,17.4,17.9,'liso',BL2);
  caja(5.0,5.7,7.75,7.83,17.3,18.0,'concreto',0x6d6a64);
  ventana('der',16.2,17.8,5.35,6.4,6.2,{vidrio:0x3d474b,marco:0x8c8474,nx:2});
  ventana('fondo',0.8,2.6,5.2,6.4,21.6,{vidrio:0x3d474b,marco:0x8c8474,nx:3});
  ventana('fondo',3.6,5.4,5.2,6.4,21.6,{vidrio:0x3d474b,marco:0x8c8474,nx:3});

  // Rear single-storey parts: roof, parapet, openings
  techo(0,W,15,22.8,3.22,'concreto',0x96928a);
  techo(5.2,W,13.5,15,3.22,'concreto',0x96928a);
  caja(0,W,3.2,3.45,22.65,22.8,'liso',BL2);
  caja(12.85,W,3.2,3.45,13.5,22.65,'liso',BL2);
  ventana('fondo',1.2,3.2,1.0,2.3,22.72,{vidrio:0x3d474b,marco:0x5a4a40,nx:3,saliente:0.05});
  ventana('fondo',6.0,8.4,0.3,2.4,22.72,{vidrio:0x3d474b,marco:0x5a4a40,nx:3,saliente:0.05});
  ventana('fondo',9.8,11.8,1.0,2.3,22.72,{vidrio:0x3d474b,marco:0x5a4a40,nx:3,saliente:0.05});
  // Backing for the rear windows
  caja(0,W,0,0.2,22.7,22.8,'liso',SOC);

  // ---------- Radio mast on the roof ridge ----------
  const mx = 9.5, mz = 9.2, G = 0x9a9ea0;
  caja(mx-0.035,mx+0.035,5.7,9.8,mz-0.035,mz+0.035,'metal',G);
  caja(mx-0.4,mx,8.2,8.24,mz-0.02,mz+0.02,'metal',G);
  caja(mx-0.4,mx,9.2,9.24,mz-0.02,mz+0.02,'metal',G);
  caja(mx-0.42,mx-0.38,7.9,9.7,mz-0.02,mz+0.02,'metal',G);
  for (let i=0;i<4;i++)
    caja(mx-0.2,mx+0.2,7.2+i*0.6,7.23+i*0.6,mz-0.015,mz+0.015,'metal',G);
}
