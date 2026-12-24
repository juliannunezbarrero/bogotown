export const medidas = { ancho: 14.1, fondo: 21.1, alto: 7.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e3da, PIEDRA = 0x8b8474, MAD = 0x4f3023, MADO = 0x3a261d;
  const TEJA = [0xa56d50, 0x97614a, 0xb07a5b, 0x8c5b47];
  const VID = 0x2b3233, CREMA = 0xb9b09a, LAD = 0x9a5f45;
  const B = 0.9; // plinth height

  // Tiled slope with its eave along x
  function faldonX(x0, x1, ze, ye, zr, yr){
    cuad([x0,ye,ze],[x1,ye,ze],[x1,yr,zr],[x0,yr,zr],'liso',TEJA[1]);
    const n = Math.round((x1-x0)/0.3), w = (x1-x0)/n;
    for(let i=0;i<n;i++){
      const a = x0+i*w+0.04, b = x0+(i+1)*w-0.04, m = (a+b)/2, c = TEJA[(i*7+(i%3))%4];
      cuad([a,ye,ze],[m,ye+0.08,ze],[m,yr+0.08,zr],[a,yr,zr],'liso',c);
      cuad([m,ye+0.08,ze],[b,ye,ze],[b,yr,zr],[m,yr+0.08,zr],'liso',c);
    }
  }
  // Tiled slope with its eave along z
  function faldonZ(z0, z1, xe, ye, xr, yr){
    cuad([xe,ye,z0],[xe,ye,z1],[xr,yr,z1],[xr,yr,z0],'liso',TEJA[1]);
    const n = Math.round((z1-z0)/0.3), w = (z1-z0)/n;
    for(let i=0;i<n;i++){
      const a = z0+i*w+0.04, b = z0+(i+1)*w-0.04, m = (a+b)/2, c = TEJA[(i*7+(i%3))%4];
      cuad([xe,ye,a],[xe,ye+0.08,m],[xr,yr+0.08,m],[xr,yr,a],'liso',c);
      cuad([xe,ye+0.08,m],[xe,ye,b],[xr,yr,b],[xr,yr+0.08,m],'liso',c);
    }
  }

  // ---------- Stone plinth ----------
  caja(0.35,12.85,0,B,0.25,6.75,'concreto',PIEDRA);
  caja(2.45,12.85,0,B,6.7,10.1,'concreto',PIEDRA);

  // ---------- Long front volume, with recessed porch ----------
  caja(0.4,12.8,B,3.75,1.8,6.7,'liso',BL);
  caja(0.4,10.3,B,3.75,0.3,1.8,'liso',BL);
  caja(12.0,12.8,B,3.75,0.3,1.8,'liso',BL);
  caja(10.3,12.0,3.35,3.75,0.3,1.8,'liso',MADO);
  caja(2.5,12.8,B,3.55,6.7,10.0,'liso',BL);

  // Gable ends under the main roof
  cuad([0.4,3.7,0.3],[0.4,3.7,4.9],[0.4,5.57,4.9],[0.4,3.79,0.3],'liso',BL);
  cuad([0.4,3.7,4.9],[0.4,3.7,6.7],[0.4,4.88,6.7],[0.4,5.57,4.9],'liso',BL);
  pano('fondo',0.4,2.5,3.7,4.88,6.7,'liso',BL);
  cuad([2.5,3.5,6.7],[2.5,3.5,10],[2.5,3.6,10],[2.5,4.88,6.7],'liso',BL);
  cuad([12.8,3.7,0.3],[12.8,3.7,4.9],[12.8,5.57,4.9],[12.8,3.79,0.3],'liso',BL);
  cuad([12.8,3.5,4.9],[12.8,3.5,10],[12.8,3.6,10],[12.8,5.57,4.9],'liso',BL);

  // Main roof
  faldonX(0.1,13.08,-0.5,3.5,4.9,5.6);
  faldonX(2.2,13.08,10.2,3.54,4.9,5.6);
  faldonX(0.1,2.2,6.95,4.8,4.9,5.6);
  caja(0.1,13.08,5.56,5.74,4.78,5.02,'liso',TEJA[0]);
  // Eave board, soffit and rafter tails
  caja(0.1,13.08,3.37,3.5,-0.5,-0.43,'liso',MADO);
  cuad([0.1,3.4,-0.45],[13.08,3.4,-0.45],[13.08,3.68,0.3],[0.1,3.68,0.3],'liso',MAD);
  for(let i=0;i<22;i++){
    const x = 0.45+i*0.58;
    caja(x,x+0.09,3.32,3.46,-0.43,0.32,'liso',MADO);
  }

  // ---------- Main facade ----------
  // White pilasters
  for(const [a,b] of [[0.4,0.8],[3.4,3.8],[6.3,6.75],[9.25,9.7]])
    caja(a,b,B,3.55,0.17,0.32,'liso',0xeeebe3);
  // Wide gridded windows
  for(const [a,b] of [[0.88,3.32],[3.88,6.22]]){
    ventana('frente',a,b,1.65,3.15,0.3,{vidrio:VID,marco:CREMA,nx:7,ny:3,grosor:0.06});
    caja(a-0.05,b+0.05,1.55,1.65,0.18,0.32,'liso',MAD);
    caja(a-0.05,b+0.05,3.15,3.28,0.2,0.32,'liso',MADO);
  }
  // Large brown timber lattice doors
  pano('frente',6.75,9.25,B,3.3,0.28,'liso',MAD);
  for(let i=0;i<4;i++){
    const a = 6.8+i*0.6;
    ventana('frente',a,a+0.6,1.45,3.2,0.27,{vidrio:0x2e211e,marco:0x5c3528,nx:3,ny:5,grosor:0.07});
    caja(a+0.08,a+0.52,1.0,1.38,0.23,0.29,'liso',0x5c3528);
  }
  // Wall lanterns
  for(const x of [6.52,9.47]){
    caja(x-0.03,x+0.03,2.72,2.78,0.0,0.18,'metal',0x26282a);
    caja(x-0.09,x+0.09,2.42,2.74,-0.03,0.13,'metal',0x33383a);
    caja(x-0.12,x+0.12,2.74,2.8,-0.06,0.16,'metal',0x1f2123);
  }
  // Steps to the doors
  caja(6.7,9.3,0,0.3,-0.9,0.3,'concreto',0x928775);
  caja(6.7,9.3,0.3,0.6,-0.5,0.3,'concreto',0x928775);
  caja(6.7,9.3,0.6,B,-0.1,0.3,'concreto',0x928775);

  // Porch: posts, rails, door and window
  for(const x of [10.3,11.87]) caja(x,x+0.13,B,3.4,0.32,0.45,'liso',MADO);
  for(const y of [1.2,1.5,1.8]) caja(10.4,11.9,y,y+0.09,0.35,0.42,'liso',MAD);
  pano('frente',10.45,11.2,B,3.0,1.78,'liso',MAD);
  ventana('frente',11.28,11.9,1.6,2.9,1.8,{vidrio:VID,marco:MAD,nx:2,ny:3});

  // ---------- Sides of the front volume ----------
  for(const z of [1.4,4.2]){
    ventana('izq',z,z+1.4,1.75,3.05,0.4,{vidrio:VID,marco:MAD,nx:3,ny:3});
    caja(0.3,0.42,1.65,1.75,z-0.05,z+1.45,'liso',MAD);
  }
  for(const z of [2.6,5.4,8.0]){
    ventana('der',z,z+1.3,1.75,3.05,12.8,{vidrio:VID,marco:MAD,nx:3,ny:3});
    caja(12.78,12.9,1.65,1.75,z-0.05,z+1.35,'liso',MAD);
  }
  ventana('izq',7.6,9.0,1.75,3.0,2.5,{vidrio:VID,marco:MAD,nx:3,ny:3});

  // ---------- Two-storey rear volume with gable ----------
  caja(2.4,7.5,0,6.3,10.0,19.2,'liso',BL);
  for(const z of [10.0,19.2]){
    cuad([2.4,6.28,z],[4.95,6.28,z],[4.95,7.58,z],[2.4,6.34,z],'liso',BL);
    cuad([4.95,6.28,z],[7.5,6.28,z],[7.5,6.34,z],[4.95,7.58,z],'liso',BL);
  }
  faldonZ(9.75,19.42,2.12,6.2,4.95,7.6);
  faldonZ(9.75,19.42,7.78,6.2,4.95,7.6);
  caja(4.83,5.07,7.55,7.73,9.75,19.42,'liso',TEJA[0]);
  for(const x of [2.12,7.72]) caja(x,x+0.06,6.08,6.2,9.75,19.42,'liso',MADO);
  for(const x of [2.15,7.5]) cuad([x,6.18,9.8],[x+0.27,6.18,9.8],[x+0.27,6.18,19.4],[x,6.18,19.4],'liso',MAD);
  // Upper windows
  ventana('frente',3.1,4.5,4.5,5.8,10.0,{vidrio:VID,marco:MADO,nx:3,ny:2});
  ventana('frente',5.4,6.8,4.5,5.8,10.0,{vidrio:VID,marco:MADO,nx:3,ny:2});
  for(const z of [11.2,14.0,16.8]){
    ventana('izq',z,z+1.4,4.4,5.7,2.4,{vidrio:VID,marco:MADO,nx:3,ny:2});
    ventana('izq',z,z+1.4,1.6,2.9,2.4,{vidrio:VID,marco:MADO,nx:3,ny:2});
  }
  ventana('der',11.9,13.3,4.75,5.8,7.5,{vidrio:VID,marco:MADO,nx:3,ny:2});
  ventana('der',16.2,17.8,4.4,5.7,7.5,{vidrio:VID,marco:MADO,nx:3,ny:2});
  ventana('der',16.0,18.0,0.25,2.5,7.5,{vidrio:VID,marco:MADO,nx:4,ny:3});
  ventana('fondo',3.1,4.5,4.4,5.7,19.2,{vidrio:VID,marco:MADO,nx:3,ny:2});
  ventana('fondo',5.4,6.8,4.4,5.7,19.2,{vidrio:VID,marco:MADO,nx:3,ny:2});
  ventana('fondo',5.0,6.8,1.3,2.6,19.2,{vidrio:VID,marco:MADO,nx:4,ny:2});

  // ---------- Single-storey right rear wing ----------
  caja(7.5,12.8,0,3.5,10.0,10.35,'liso',BL);
  caja(7.5,13.8,0,3.6,10.35,14.8,'liso',BL);
  cuad([13.8,3.55,10.35],[13.8,3.55,12.65],[13.8,4.57,12.65],[13.8,3.6,10.35],'liso',BL);
  cuad([13.8,3.55,12.65],[13.8,3.55,14.8],[13.8,3.65,14.8],[13.8,4.57,12.65],'liso',BL);
  faldonX(7.5,14.05,10.25,3.55,12.65,4.6);
  faldonX(7.5,14.05,15.05,3.55,12.65,4.6);
  caja(7.5,14.05,4.56,4.74,12.53,12.77,'liso',TEJA[0]);
  caja(7.85,14.05,3.43,3.55,14.98,15.05,'liso',MADO);
  cuad([7.85,3.5,15.0],[14.05,3.5,15.0],[14.05,3.58,14.8],[7.85,3.58,14.8],'liso',MAD);
  ventana('der',11.8,13.4,1.4,2.7,13.8,{vidrio:VID,marco:MAD,nx:3,ny:3});
  ventana('fondo',8.4,10.2,1.3,2.7,14.8,{vidrio:VID,marco:MAD,nx:4,ny:3});
  ventana('fondo',11.2,13.0,0.2,2.7,14.8,{vidrio:VID,marco:MAD,nx:4,ny:4});

  // ---------- Small service lean-to at the back ----------
  caja(2.0,4.2,0,2.5,19.2,20.85,'liso',BL);
  faldonX(1.8,4.35,21.0,2.5,19.2,3.1);
  cuad([2.0,2.45,19.2],[2.0,2.45,20.85],[2.0,2.55,20.85],[2.0,3.08,19.2],'liso',BL);
  cuad([4.2,2.45,19.2],[4.2,2.45,20.85],[4.2,2.55,20.85],[4.2,3.08,19.2],'liso',BL);
  pano('fondo',2.4,3.3,0.02,2.1,20.87,'liso',MAD);
  ventana('fondo',3.45,4.0,1.3,2.0,20.85,{vidrio:VID,marco:MAD});

  // ---------- Brick chimneys ----------
  for(const [x,z,h] of [[11.2,5.3,6.55],[1.3,4.7,6.6]]){
    caja(x,x+0.95,3.7,h,z,z+0.7,'ladrillo',LAD);
    caja(x-0.07,x+1.02,h,h+0.12,z-0.07,z+0.77,'concreto',0x8f8171);
    caja(x+0.2,x+0.75,h+0.12,h+0.32,z+0.15,z+0.55,'ladrillo',0x7d4d3a);
  }
}
