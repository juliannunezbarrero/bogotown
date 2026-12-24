export const medidas = { ancho: 9.5, fondo: 28.0, alto: 10.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2f8fb0, AZUL2 = 0x3f9fc4, BLANCO = 0xe4e4e0, CREMA = 0xd9cfb4;
  const LADR = 0x8a4a35, TEJA = 0x8c6652, TEJA2 = 0x755243, VID = 0x35454b;
  const MARCO = 0xb9bec0, OSC = 0x3a3836;

  // tiled slope: e0,e1 = eave ends; r0,r1 = ridge ends; n = tile rows
  const mix = (a, b, t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t];
  const up = (p, h) => [p[0], p[1]+h, p[2]];
  function tejado(e0, e1, r0, r1, n){
    cuad(e0, e1, r1, r0, 'concreto', TEJA2);
    for (let i = 0; i < n; i++){
      const a = i/n, m = (i+0.4)/n, b = (i+0.8)/n;
      const em = up(mix(e0, e1, m), 0.08), rm = up(mix(r0, r1, m), 0.08);
      cuad(mix(e0, e1, a), em, rm, mix(r0, r1, a), 'concreto', TEJA);
      cuad(em, mix(e0, e1, b), mix(r0, r1, b), rm, 'concreto', i%3 === 0 ? 0x9a7460 : TEJA);
    }
  }

  // ---------- MAIN VOLUME ----------
  caja(1.6, 9.45, 0, 5.35, 1.0, 14.0, 'liso', BLANCO);

  // gable ends, ridge parallel to the street
  for (const x of [1.6, 9.45]){
    cuad([x, 7.05, 8.5], [x, 5.35, 14.0], [x, 5.35, 8.5], [x, 5.35, 2.8], 'liso', BLANCO);
  }
  tejado([1.55, 5.42, 2.8], [9.5, 5.42, 2.8], [1.55, 7.12, 8.5], [9.5, 7.12, 8.5], 26);
  tejado([1.55, 5.38, 14.15], [9.5, 5.38, 14.15], [1.55, 7.12, 8.5], [9.5, 7.12, 8.5], 26);
  caja(1.55, 9.5, 7.05, 7.24, 8.38, 8.62, 'concreto', TEJA);

  // chimney and antenna
  caja(1.6, 2.15, 5.3, 8.45, 8.05, 8.95, 'liso', 0xd6d6d2);
  caja(1.66, 2.09, 8.45, 8.7, 8.18, 8.82, 'liso', 0xcfcfca);
  caja(1.85, 1.89, 8.65, 10.0, 8.48, 8.52, 'metal', 0x55585a);

  // roof monitor with louvres
  caja(5.0, 8.4, 5.8, 7.65, 6.5, 9.6, 'liso', 0xcfc8b8);
  for (const x of [5.0, 8.4]){
    cuad([x, 8.15, 8.0], [x, 7.65, 9.6], [x, 7.65, 8.0], [x, 7.65, 6.5], 'liso', 0xcfc8b8);
  }
  tejado([4.85, 7.67, 6.2], [8.55, 7.67, 6.2], [4.85, 8.2, 8.0], [8.55, 8.2, 8.0], 12);
  tejado([4.85, 7.67, 9.8], [8.55, 7.67, 9.8], [4.85, 8.2, 8.0], [8.55, 8.2, 8.0], 12);
  ventana('frente', 5.15, 8.25, 6.72, 7.55, 6.5, {vidrio: 0x3c4244, marco: 0x5c5148, nx: 8, ny: 1});
  for (let i = 0; i < 4; i++) caja(5.2, 8.2, 6.84+i*0.18, 6.88+i*0.18, 6.42, 6.5, 'metal', 0x6d6a64);

  // ---------- PROJECTING BLUE UPPER FRONT ----------
  caja(1.5, 4.7, 2.5, 4.8, 0, 2.9, 'liso', AZUL);
  caja(5.75, 9.05, 2.5, 4.8, 0, 2.9, 'liso', AZUL);
  caja(1.5, 9.5, 4.8, 6.25, 0, 2.9, 'liso', AZUL);
  // brick strip and right pier
  caja(4.7, 5.75, 0, 4.8, 0.3, 1.2, 'ladrillo', LADR);
  caja(4.35, 4.7, 0, 2.5, 0.5, 1.2, 'ladrillo', LADR);
  caja(9.05, 9.5, 0, 4.8, 0.12, 4.2, 'ladrillo', LADR);
  for (let i = 0; i < 9; i++) caja(4.7, 5.75, 2.65+i*0.24, 2.71+i*0.24, 0.25, 0.3, 'ladrillo', 0x6f3828);
  // parapet coping
  caja(1.5, 9.5, 6.25, 6.33, 0, 0.2, 'metal', 0xc4c8c8);

  // sign band
  caja(1.6, 9.5, 4.78, 6.3, -0.16, 0, 'liso', 0xe9eaea);
  aviso('frente', 1.8, 4.2, 4.98, 6.12, -0.18, 'Ramguiflex', {fondo: 0x2450a0, tinta: 0xffffff});
  aviso('frente', 4.35, 5.9, 5.88, 6.2, -0.18, 'COLCHONES', {fondo: 0xe9eaea, tinta: 0x9a7f78});
  aviso('frente', 4.35, 7.3, 5.24, 5.88, -0.18, 'TRUE COLORS', {fondo: 0xe9eaea, tinta: 0x1f86a8});
  aviso('frente', 4.8, 7.2, 4.9, 5.2, -0.18, 'DESCANSA DIFERENTE', {fondo: 0xe9eaea, tinta: 0xb0705c});
  aviso('frente', 7.45, 9.4, 4.96, 6.12, -0.18, 'DORMILUNA', {fondo: 0x1f6b4a, tinta: 0xf3efc0});

  // faded picture panel, address plate
  caja(6.2, 8.45, 3.5, 4.68, -0.04, 0, 'liso', 0x8fb9cc);
  pano('frente', 6.27, 8.38, 3.57, 4.61, -0.05, 'liso', 0x5e9dbb);
  cuad([6.5, 3.75, -0.06], [8.0, 3.65, -0.06], [8.2, 3.95, -0.06], [6.9, 4.15, -0.06], 'liso', 0xc9dbe2);
  pano('frente', 1.65, 2.25, 3.62, 3.92, -0.02, 'liso', 0x24303a);
  pano('frente', 1.69, 2.21, 3.75, 3.79, -0.03, 'liso', 0xe6e6e6);

  // ---------- GROUND FLOOR ----------
  ventana('frente', 1.9, 3.35, 0.15, 2.45, 1.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('frente', 3.35, 4.33, 0.05, 2.45, 1.0, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
  pano('frente', 2.0, 4.25, 1.05, 1.25, 0.91, 'liso', 0x3a9aa8);
  caja(3.5, 3.54, 0.9, 1.5, 0.86, 1.0, 'metal', 0xd0d4d6);
  ventana('frente', 5.8, 8.75, 0.12, 2.45, 1.0, {vidrio: VID, marco: 0xd2d4d2, nx: 3, ny: 1});
  aviso('frente', 5.95, 6.75, 1.75, 2.25, 0.91, 'OFERTAS', {fondo: 0xc7b23a, tinta: 0x2a4a30});
  caja(8.75, 9.05, 0, 2.5, 0.5, 1.05, 'liso', BLANCO);
  caja(5.75, 9.05, 0, 0.1, 0.4, 1.0, 'concreto', 0x9a958b);
  caja(1.6, 1.88, 0, 2.5, 0.6, 1.0, 'liso', BLANCO);
  // poster on the brick pier
  caja(4.6, 5.55, 1.0, 2.3, 0.26, 0.3, 'liso', 0xd8d2c8);
  pano('frente', 4.66, 5.49, 1.68, 2.24, 0.25, 'liso', 0x4a4a4c);
  pano('frente', 4.8, 5.35, 1.8, 2.08, 0.24, 'liso', 0xcfcac2);
  aviso('frente', 4.66, 5.49, 1.06, 1.62, 0.25, 'COLCHONES', {fondo: 0xc9764c, tinta: 0xffffff});

  // low blue planter wall
  caja(1.5, 1.68, 0, 0.75, -0.9, 1.0, 'concreto', AZUL2);
  caja(1.68, 4.5, 0, 0.75, -0.9, -0.72, 'concreto', AZUL2);
  caja(4.32, 4.5, 0, 0.75, -0.72, 0.5, 'concreto', AZUL2);
  caja(1.68, 4.32, 0, 0.45, -0.72, 0.0, 'concreto', 0x5f5a45);

  // totem sign
  for (const x of [2.15, 2.62, 3.62]) caja(x, x+0.06, 0, 3.85, -0.5, -0.44, 'metal', 0x9aa0a2);
  caja(2.1, 2.6, 1.55, 3.85, -0.56, -0.5, 'liso', 0xd9b92e);
  caja(2.6, 3.7, 1.55, 3.85, -0.56, -0.5, 'liso', 0xe6e8e8);
  aviso('frente', 2.13, 2.57, 3.1, 3.7, -0.58, '$', {fondo: 0xd9b92e, tinta: 0xffffff});
  aviso('frente', 2.13, 2.57, 1.7, 2.3, -0.58, '%', {fondo: 0xd9b92e, tinta: 0xffffff});
  aviso('frente', 2.62, 3.68, 3.12, 3.83, -0.58, 'DORMILUNA', {fondo: 0x24523f, tinta: 0xf0e08a});
  aviso('frente', 2.62, 3.68, 2.4, 3.1, -0.58, 'TRUE COLORS', {fondo: 0xe9eaea, tinta: 0x1f86a8});
  aviso('frente', 2.62, 3.68, 1.57, 2.36, -0.58, 'Ramguiflex', {fondo: 0x2450a0, tinta: 0xffffff});

  // ---------- MURAL on the left party wall (plane x = 1.6) ----------
  pano('izq', 6.8, 13.4, 0.3, 3.2, 1.58, 'liso', 0x5b8fd0);
  const m = 1.565;
  const cerro = [[6.8,1.0],[7.8,1.35],[8.8,1.1],[9.8,1.9],[10.8,2.15],[11.6,1.5],[12.5,1.2],[13.4,0.9]];
  for (let i = 0; i < cerro.length-1; i++){
    const a = cerro[i], b = cerro[i+1];
    cuad([m, 0.3, a[0]], [m, 0.3, b[0]], [m, b[1], b[0]], [m, a[1], a[0]], 'liso', i%2 ? 0x3f8a48 : 0x4fa552);
    cuad([m-0.012, 0.3+a[1]*0.2, a[0]], [m-0.012, 0.3+b[1]*0.2, b[0]], [m-0.012, b[1]*0.72, b[0]], [m-0.012, a[1]*0.6, a[0]], 'liso', i%2 ? 0x2c5a3a : 0x3a7a40);
  }
  // clouds and red figure
  cuad([m, 2.6, 7.4], [m, 2.55, 9.0], [m, 2.85, 8.7], [m, 2.9, 7.7], 'liso', 0xa9c6e6);
  cuad([m, 2.7, 10.0], [m, 2.65, 11.3], [m, 2.95, 11.0], [m, 2.95, 10.3], 'liso', 0xa9c6e6);
  cuad([m-0.02, 1.3, 12.2], [m-0.02, 1.1, 13.3], [m-0.02, 2.5, 13.35], [m-0.02, 2.75, 12.6], 'liso', 0xb8483f);
  cuad([m-0.03, 1.9, 11.9], [m-0.03, 1.8, 12.6], [m-0.03, 2.3, 12.7], [m-0.03, 2.35, 12.1], 'liso', 0xcf6a5c);
  cuad([m-0.02, 0.4, 12.7], [m-0.02, 0.4, 13.3], [m-0.02, 1.2, 13.3], [m-0.02, 1.3, 12.7], 'liso', 0xe0d8d4);
  // stained wall base
  pano('izq', 2.9, 14.0, 0, 0.22, 1.585, 'concreto', 0xb5b3ab);

  // ---------- LOW LINK ----------
  caja(1.6, 9.45, 0, 3.8, 14.0, 18.5, 'liso', BLANCO);
  caja(1.55, 9.5, 3.8, 3.92, 14.0, 18.5, 'concreto', 0xa29a8e);
  ventana('fondo', 3.0, 4.8, 4.1, 5.1, 14.0, {vidrio: VID, marco: 0x6b5a4a, nx: 2});
  ventana('fondo', 6.2, 8.0, 4.1, 5.1, 14.0, {vidrio: VID, marco: 0x6b5a4a, nx: 2});

  // ---------- BACK HOUSE (two storeys, cream) ----------
  caja(0.75, 9.45, 0, 2.7, 18.5, 27.75, 'liso', BLANCO);
  caja(0.4, 9.45, 2.7, 5.5, 18.5, 27.75, 'liso', CREMA);
  for (const z of [18.5, 27.75]){
    cuad([4.9, 6.85, z], [9.45, 5.5, z], [4.9, 5.5, z], [0.4, 5.5, z], 'liso', CREMA);
  }
  tejado([0.02, 5.42, 18.42], [0.02, 5.42, 27.88], [4.9, 6.92, 18.42], [4.9, 6.92, 27.88], 30);
  tejado([9.5, 5.5, 18.42], [9.5, 5.5, 27.88], [4.9, 6.92, 18.42], [4.9, 6.92, 27.88], 30);
  caja(4.78, 5.02, 6.85, 7.04, 18.42, 27.88, 'concreto', TEJA);
  // timber eave and floor beam
  caja(0.1, 0.4, 5.3, 5.42, 18.5, 27.75, 'liso', 0x5c4333);
  caja(0.34, 0.4, 2.7, 2.85, 18.5, 27.75, 'liso', 0x6a5040);
  // park-side windows and doors
  rejilla(18.9, 27.4, 3.6, 5.0, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0+0.4, a1-0.4, y0, y1, 0.4, {vidrio: VID, marco: 0x5c4333, nx: 3});
  });
  caja(0.68, 0.75, 0, 2.3, 19.4, 22.0, 'metal', 0x5b5048);
  for (let i = 1; i < 6; i++) caja(0.65, 0.68, 0.05, 2.25, 19.4+i*0.43, 19.44+i*0.43, 'metal', OSC);
  caja(0.68, 0.75, 0, 2.2, 23.0, 24.0, 'liso', 0x5c4333);
  ventana('izq', 24.9, 26.9, 0.9, 2.2, 0.75, {vidrio: VID, marco: 0x5c4333, nx: 3});
  // upper window facing the street over the low link
  ventana('frente', 2.4, 4.2, 4.1, 5.1, 18.5, {vidrio: VID, marco: 0x5c4333, nx: 2});
  // rear facade
  rejilla(0.9, 9.0, 3.6, 4.9, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0+0.45, a1-0.45, y0, y1, 27.75, {vidrio: VID, marco: 0x5c4333, nx: 2});
  });
  ventana('fondo', 1.5, 3.6, 0.9, 2.2, 27.75, {vidrio: VID, marco: 0x5c4333, nx: 2});
  ventana('fondo', 6.4, 8.5, 0.9, 2.2, 27.75, {vidrio: VID, marco: 0x5c4333, nx: 2});
  caja(4.5, 5.5, 0, 2.2, 27.75, 27.82, 'liso', 0x5c4333);
}
