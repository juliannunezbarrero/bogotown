export const medidas = { ancho: 25, fondo: 14.5, alto: 10.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const OSC = 0x43474d, OSC2 = 0x34373c, BLANCO = 0xd9dad8, GRIS = 0x858b92, GRIS2 = 0x747a81;
  const LAD = 0xb87850, NEGRO = 0x1d1f22, METAL = 0xa3a7a8, VID = 0x5d7482;
  const W = 14.5, PX = 7.4, EAVE = 5.6, PEAK = 7.1, ZB = 6;
  const ex0 = 10.7, ex1 = 14.1, eh = 3.7;

  // ---------- Dark gabled warehouse (Bonaparte) ----------
  caja(0, ex0, 0, 5.4, 0, ZB, 'liso', OSC);
  caja(ex1, W, 0, 5.4, 0, ZB, 'liso', OSC);
  caja(ex0, ex1, eh, 5.4, 0, ZB, 'liso', OSC);
  caja(ex0, ex1, 0, eh, 2.2, ZB, 'liso', OSC2);
  // gable front
  cuad([0,5.4,0],[PX,5.4,0],[PX,PEAK,0],[0,EAVE,0], 'liso', OSC);
  cuad([PX,5.4,0],[W,5.4,0],[W,EAVE,0],[PX,PEAK,0], 'liso', OSC);
  pano('izq', 0, ZB, 5.4, EAVE, 0, 'liso', OSC);
  pano('der', 0, ZB, 5.4, EAVE, W, 'liso', OSC);
  // sloping metal roof
  cuad([0,EAVE,-0.12],[PX,PEAK,-0.12],[PX,PEAK,ZB],[0,EAVE,ZB], 'metal', 0x777c80);
  cuad([PX,PEAK,-0.12],[W,EAVE,-0.12],[W,EAVE,ZB],[PX,PEAK,ZB], 'metal', 0x777c80);
  // edge flashing
  cuad([0,EAVE-0.2,-0.12],[PX,PEAK-0.2,-0.12],[PX,PEAK,-0.12],[0,EAVE,-0.12], 'metal', 0x6b7075);
  cuad([PX,PEAK-0.2,-0.12],[W,EAVE-0.2,-0.12],[W,EAVE,-0.12],[PX,PEAK,-0.12], 'metal', 0x6b7075);
  cuad([0,EAVE-0.2,-0.12],[PX,PEAK-0.2,-0.12],[PX,PEAK-0.2,0],[0,EAVE-0.2,0], 'metal', 0x55595e);
  cuad([PX,PEAK-0.2,-0.12],[W,EAVE-0.2,-0.12],[W,EAVE-0.2,0],[PX,PEAK-0.2,0], 'metal', 0x55595e);
  // plinth
  caja(0, ex0, 0, 0.35, -0.05, 0, 'concreto', 0x55585b);

  // Framed display windows with posters
  ventana('frente', 0.8, 4.9, 3.45, 5.0, 0, {vidrio: VID, marco: BLANCO, grosor: 0.16, saliente: 0.12, nx: 2});
  aviso('frente', 1.05, 2.75, 3.65, 4.8, -0.08, 'BONA PARTE', {fondo: 0xa8382f, tinta: 0xf2eeee});
  aviso('frente', 2.95, 4.65, 3.65, 4.8, -0.08, 'BONAPARTE', {fondo: 0x2f5f88, tinta: 0xf2f2f2});
  ventana('frente', 6.5, 9.6, 3.45, 5.0, 0, {vidrio: VID, marco: BLANCO, grosor: 0.16, saliente: 0.12, nx: 2});
  aviso('frente', 6.75, 8.35, 3.65, 4.8, -0.08, 'BONA PARTE', {fondo: 0xb23a30, tinta: 0xf5f0f0});

  // White wall sign
  caja(5.0, 7.5, 2.3, 3.3, -0.12, 0, 'liso', 0xe6e7e6);
  aviso('frente', 5.6, 7.45, 2.82, 3.26, -0.14, 'BONA', {fondo: 0xe6e7e6, tinta: 0x24507e});
  aviso('frente', 5.6, 7.45, 2.34, 2.78, -0.14, 'PARTE', {fondo: 0xc23a31, tinta: 0xffffff});
  pano('frente', 5.1, 5.5, 2.5, 3.1, -0.14, 'liso', 0x2b5f91);

  // Rolling shutter
  caja(5.4, 9.3, 0, 2.2, -0.06, 0, 'metal', 0x777c81);
  for (let i = 1; i < 11; i++) caja(5.45, 9.25, i*0.2-0.02, i*0.2+0.02, -0.09, -0.06, 'metal', 0x5d6267);
  // Service windows and door on the left, behind the fence
  ventana('frente', 0.8, 2.6, 0.9, 2.5, 0, {vidrio: VID, marco: 0x24272a, nx: 2});
  ventana('frente', 3.2, 4.4, 0.02, 2.4, 0, {vidrio: 0x3f4f59, marco: 0x24272a, nx: 2});

  // Recessed main entrance and its light surround
  caja(ex0-0.3, ex0, 0, eh+0.1, -0.15, 0, 'liso', 0xb3b6b6);
  caja(ex1, ex1+0.3, 0, eh+0.1, -0.15, 0, 'liso', 0xb3b6b6);
  caja(ex0-0.3, ex1+0.3, eh, eh+0.22, -0.2, 0, 'liso', 0xb3b6b6);
  ventana('frente', ex0+0.2, ex1-0.2, 0.05, 2.9, 2.2, {vidrio: 0x3c4a52, marco: 0x202326, nx: 4});
  // Sign over the entrance
  caja(ex0-0.1, ex1+0.2, eh+0.22, 5.35, -0.22, 0, 'liso', 0xe8e8e6);
  aviso('frente', ex0+0.8, ex1+0.15, 4.65, 5.3, -0.24, 'BONA', {fondo: 0xe8e8e6, tinta: 0x24507e});
  aviso('frente', ex0+0.8, ex1+0.15, 3.97, 4.6, -0.24, 'PARTE', {fondo: 0xc23a31, tinta: 0xffffff});
  // Round logo (octagon) at the left of the sign
  {
    const cx = 10.75, cy = 5.0, disco = (r, z, c) => {
      const p = [];
      for (let i = 0; i < 8; i++) {
        const a = (i+0.5)*Math.PI/4;
        p.push([cx+r*Math.cos(a), cy+r*Math.sin(a), z]);
      }
      cuad(p[0],p[1],p[2],p[3],'liso',c);
      cuad(p[0],p[3],p[4],p[7],'liso',c);
      cuad(p[4],p[5],p[6],p[7],'liso',c);
    };
    caja(cx-0.4, cx+0.4, cy-0.4, cy+0.4, -0.26, 0, 'liso', 0xe8e8e6);
    disco(0.62, -0.27, 0xf0f0ee);
    disco(0.5, -0.285, 0x263f59);
    disco(0.28, -0.3, 0xd8b59b);
  }

  // Black street fence on the left
  for (let i = 0; i <= 4; i++) caja(0.02+i*1.2, 0.1+i*1.2, 0, 2.6, -1.2, -1.12, 'metal', NEGRO);
  caja(0.02, 4.9, 0.1, 0.18, -1.19, -1.13, 'metal', NEGRO);
  caja(0.02, 4.9, 2.35, 2.43, -1.19, -1.13, 'metal', NEGRO);
  for (let x = 0.2; x < 4.8; x += 0.16) caja(x, x+0.035, 0.05, 2.6, -1.18, -1.145, 'metal', NEGRO);
  for (const x of [0.02, 4.82]) {
    caja(x, x+0.08, 0.1, 0.18, -1.15, 0, 'metal', NEGRO);
    caja(x, x+0.08, 2.35, 2.43, -1.15, 0, 'metal', NEGRO);
    for (let k = 1; k < 7; k++) caja(x+0.02, x+0.055, 0, 2.5, -1.15+k*0.16, -1.115+k*0.16, 'metal', NEGRO);
  }

  // ---------- Taller brick volume behind ----------
  caja(0, W, 0, 7.8, ZB, 14.4, 'ladrillo', LAD);
  caja(0, W, 7.8, 7.95, ZB-0.06, ZB+0.2, 'concreto', 0xa9a39a);
  caja(0, W, 7.8, 7.95, 14.2, 14.4, 'concreto', 0xa9a39a);
  caja(0, 0.2, 7.8, 7.95, ZB+0.2, 14.2, 'concreto', 0xa9a39a);
  techo(0.2, W, ZB+0.2, 14.2, 7.82, 'metal', METAL);
  for (let i = 1; i < 16; i++) caja(0.2+i*0.88, 0.25+i*0.88, 7.8, 7.87, ZB+0.2, 14.2, 'metal', 0x8b9092);
  // Light lean-to roof on top
  for (const x of [0.4, 2.7, 5.0]) {
    caja(x, x+0.1, 7.8, 8.2, 6.6, 6.7, 'metal', 0x6d7174);
    caja(x, x+0.1, 7.8, 8.8, 9.9, 10, 'metal', 0x6d7174);
  }
  cuad([0.2,8.17,6.5],[5.3,8.17,6.5],[5.3,8.82,10.1],[0.2,8.82,10.1], 'metal', 0xc3c8c7);
  // Black water tanks
  caja(9.0, 11.4, 7.8, 8.0, 8, 9.2, 'concreto', 0x8c8a85);
  caja(9.1, 10.1, 8.0, 8.75, 8.1, 9.1, 'liso', 0x25272a);
  caja(10.3, 11.3, 8.0, 8.75, 8.1, 9.1, 'liso', 0x25272a);

  // ---------- Grey volume with stone tower ----------
  const X1 = 24.9;
  caja(W, 18.2, 0, 9.5, 0, 14.4, 'liso', GRIS);
  caja(18.2, X1, 0, 9.0, 0, 14.4, 'liso', GRIS2);
  caja(W, 18.2, 9.5, 9.62, -0.05, 14.4, 'metal', 0x5f656b);
  caja(21.0, X1, 9.0, 9.12, -0.05, 0.25, 'metal', 0x5b6066);
  caja(X1-0.25, X1, 9.0, 9.12, 0.25, 14.4, 'metal', 0x5b6066);
  caja(18.2, X1-0.25, 9.0, 9.12, 14.15, 14.4, 'metal', 0x5b6066);
  techo(18.2, X1-0.25, 0.25, 14.15, 9.02, 'concreto', 0x8b8c8a);
  // panel joints
  for (const y of [3.4, 4.9, 6.4, 7.9]) pano('frente', W, 18.2, y, y+0.035, -0.015, 'liso', 0x666c73);
  for (const x of [15.7, 16.95]) pano('frente', x, x+0.035, 3.4, 9.5, -0.015, 'liso', 0x666c73);
  for (const y of [8.4, 9.0]) pano('izq', 0, 14.3, y, y+0.03, W-0.015, 'liso', 0x666c73);

  // Stone tower
  const sx0 = 18.2, sx1 = 21.0, sz = -0.35, top = 10.7;
  caja(sx0, sx1, 0, top, sz, 3.6, 'concreto', 0x55524f);
  caja(sx0-0.04, sx1+0.04, top, 10.85, sz-0.04, 3.64, 'concreto', 0x474543);
  const tonos = [0x5b5855, 0x706b66, 0x4a4948, 0x827b73, 0x625e5b, 0x545250, 0x77716b];
  const filas = 27, alto = top/filas;
  for (let j = 0; j < filas; j++) {
    const y = j*alto, c1 = 0.55+((j*37)%9)*0.06, c2 = 1.55+((j*23)%8)*0.09;
    const cortes = [0, c1, c2, 2.8];
    for (let i = 0; i < 3; i++) {
      const s = 0.02+((i*5+j*3)%4)*0.02;
      caja(sx0+cortes[i]+0.01, sx0+cortes[i+1]-0.01, y+0.012, y+alto-0.012, sz-s, sz, 'concreto', tonos[(i*3+j*5+(j%3))%7]);
    }
    if (y > 9.1) {
      for (let i = 0; i < 3; i++) {
        pano('der', sz+i*1.31, sz+(i+1)*1.31-0.02, y+0.012, y+alto-0.012, sx1+0.015, 'concreto', tonos[(i*2+j*3)%7]);
        pano('izq', sz+i*1.31, sz+(i+1)*1.31-0.02, y+0.012, y+alto-0.012, sx0-0.015, 'concreto', tonos[(i*4+j*3)%7]);
      }
    }
  }

  // Large sign on the right grey wall
  caja(21.0, X1, 6.9, 8.85, -0.12, 0, 'liso', 0x7c8289);
  aviso('frente', 21.15, X1-0.1, 7.35, 8.4, -0.14, 'palabra y fuego', {fondo: 0x7c8289, tinta: 0xd9dcde});
  // Glazing: upper floor and ground floor
  rejilla(21.2, X1-0.1, 3.9, 6.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0, {vidrio: VID, marco: 0x33373b, ny: 2});
  }, {margenX: 0.08, margenY: 0.1});
  ventana('frente', 21.3, X1-0.15, 0.05, 2.9, 0, {vidrio: 0x4f636f, marco: 0x2b2e31, nx: 4});
  caja(21.0, X1, 3.05, 3.25, -0.8, 0, 'metal', 0x4a4e53);
  ventana('frente', 15.1, 17.6, 0.05, 2.9, 0, {vidrio: 0x4f636f, marco: 0x2b2e31, nx: 3});
  ventana('frente', 15.3, 17.4, 4.0, 5.8, 0, {vidrio: VID, marco: 0x33373b, nx: 2});

  // Inferred rear openings; the side walls stay blank party walls
  rejilla(0.8, 14, 4.4, 6.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14.4, {vidrio: VID, marco: 0x4b4f53, nx: 2});
  }, {margenX: 0.5, margenY: 0.2});
  rejilla(15, 24.5, 1, 8.5, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14.4, {vidrio: VID, marco: 0x4b4f53, nx: 2});
  }, {margenX: 0.4, margenY: 0.9});
  caja(5.5, 7.0, 0, 2.3, 14.4, 14.46, 'metal', 0x5d6267);

  // Rooftop equipment on the right volume
  caja(22, 23.6, 9.0, 9.9, 8, 9.4, 'metal', 0x9a9fa1);
}
