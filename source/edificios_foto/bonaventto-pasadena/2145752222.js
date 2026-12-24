export const medidas = { ancho: 18.6, fondo: 33.7, alto: 12.55 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xe6e1d6, CREMA = 0xd8c99c, MARRON = 0x7d6648, PANEL = 0x8d7450;
  const TEJA = 0x5a5652, BLANCO = 0xf0efea, VID = 0x66717a, CANAL = 0x8f8d86, OSC = 0x2b2824;
  const XT = 11.76, XR = 18.4, ZB = 12, H1 = 2.8, HE = 8.6;
  const yt = x => 12.4 - (x - XT) * (3.15 / (XR - XT));

  // ---------- Upper volumes, front block ----------
  caja(0, XT, H1, HE, 0, ZB, 'liso', MURO);
  caja(XT, XR, H1, 9.0, 0, ZB, 'liso', MURO);
  // tower with single-pitch top
  cuad([XT,9,0],[XR,9,0],[XR,yt(XR),0],[XT,yt(XT),0],'liso',MURO);
  cuad([XT,9,ZB],[XR,9,ZB],[XR,yt(XR),ZB],[XT,yt(XT),ZB],'liso',MURO);
  pano('izq', 0, ZB, HE, yt(XT), XT, 'liso', MURO);
  pano('der', 0, ZB, 9.0, yt(XR), XR, 'liso', MURO);
  const xa = XT - 0.08, xb = 18.58;
  cuad([xa,yt(xa)+0.08,-0.1],[xb,yt(xb)+0.08,-0.1],[xb,yt(xb)+0.08,ZB+0.05],[xa,yt(xa)+0.08,ZB+0.05],'liso',TEJA);
  cuad([xa,yt(xa)-0.03,-0.1],[xb,yt(xb)-0.03,-0.1],[xb,yt(xb)+0.08,-0.1],[xa,yt(xa)+0.08,-0.1],'liso',0xb9b6ae);
  cuad([xa,yt(xa)-0.03,-0.1],[xb,yt(xb)-0.03,-0.1],[xb,yt(xb)-0.03,0],[xa,yt(xa)-0.03,0],'liso',0xb9b6ae);
  cuad([xa,yt(xa)-0.03,-0.1],[xa,yt(xa)-0.03,ZB+0.05],[xa,yt(xa)+0.08,ZB+0.05],[xa,yt(xa)+0.08,-0.1],'liso',0xb9b6ae);
  caja(XR, 18.58, 9.0, 9.17, -0.1, ZB, 'metal', CANAL);
  // soffit of the overhang
  cuad([0,H1,0],[XR,H1,0],[XR,H1,ZB],[0,H1,ZB],'liso',0xcfc6ac);

  // ---------- Left roof, gutter, attic ----------
  inclinado(0, XT, 8.68, -0.22, 10.6, 6, 'liso', TEJA);
  inclinado(0, XT, 8.6, ZB, 10.6, 6, 'liso', TEJA);
  cuad([0.01,HE,0],[0.01,HE,ZB],[0.01,10.58,6.05],[0.01,10.58,5.95],'liso',MURO);
  caja(0, XT, 8.52, 8.7, -0.26, 0.04, 'metal', CANAL);
  cuad([0,8.52,-0.26],[XT,8.52,-0.26],[XT,8.52,0],[0,8.52,0],'metal',0x77756f);
  for (let x = 1; x < XT; x += 0.6)
    cuad([x,8.72,-0.2],[x+0.05,8.72,-0.2],[x+0.05,10.61,5.95],[x,10.61,5.95],'liso',0x47433f);
  caja(0.9, 7.2, HE, 10.4, 1.0, 5.2, 'liso', 0xddd6c2);
  caja(0.75, 7.4, 10.4, 10.52, 0.75, 5.3, 'liso', 0x9a978f);
  ventana('frente', 1.1, 4.5, 9.3, 10.15, 1.0, {vidrio: VID, marco: BLANCO, nx: 7});
  ventana('frente', 5.1, 6.9, 9.3, 10.15, 1.0, {vidrio: VID, marco: BLANCO, nx: 3});
  for (let x = 1.25; x < 4.5; x += 0.2) caja(x, x+0.025, 9.3, 10.15, 0.93, 0.96, 'metal', 0xd8d8d2);
  // chimney, antenna and dish by the tower
  caja(11.05, XT, HE, 10.75, 0.9, 2.6, 'liso', MURO);
  caja(10.98, XT, 10.75, 10.85, 0.8, 2.7, 'liso', 0xb9b6ae);
  caja(11.3, 11.34, 10.85, 11.7, 1.4, 1.44, 'metal', 0x555555);
  caja(11.12, 11.52, 11.4, 11.44, 1.4, 1.44, 'metal', 0x555555);
  caja(10.0, 10.05, 8.8, 9.75, 1.2, 1.25, 'metal', 0x777777);
  cuad([9.75,9.65,1.18],[10.3,9.65,1.18],[10.3,10.1,1.32],[9.75,10.1,1.32],'metal',0xb8b8b4);

  // ---------- Projecting brown window bays ----------
  const F = 0.15, ZF = -0.24;
  function bajo(x0, x1, y){
    cuad([x0,y,ZF],[x1,y,ZF],[x1,y,0],[x0,y,0],'liso',0x65523a);
  }
  function hueco(x0, x1, y0, y1, nx){
    ventana('frente', x0, x1, y0, y1, -0.05, {vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.05, nx: nx});
  }
  function bahia(x0, x1, y0, y1, vs){
    caja(x0, x0+F, y0, y1, ZF, 0, 'liso', MARRON);
    caja(x1-F, x1, y0, y1, ZF, 0, 'liso', MARRON);
    caja(x0+F, x1-F, y0, y0+F, ZF, 0, 'liso', MARRON);
    caja(x0+F, x1-F, y1-F, y1, ZF, 0, 'liso', MARRON);
    bajo(x0, x1, y0);
    bajo(x0+F, x1-F, y1-F);
    pano('frente', x0+F, x1-F, y0+F, y1-F, -0.04, 'liso', PANEL);
    for (const v of vs){
      hueco(x0+F, x1-F, v[0], v[1], v[2]);
      if (v[3]) caja(x0+F, x1-F, v[0]+0.42, v[0]+0.48, -0.13, -0.05, 'liso', BLANCO);
      if (v[4]) for (let k = 1; k < 5; k++){
        const y = v[0] + (v[1]-v[0])*k/5;
        caja(x0+F, x1-F, y, y+0.03, -0.12, -0.05, 'metal', 0xc9cac6);
      }
    }
  }
  bahia(0.55, 2.15, 3.25, 8.1, [[3.4,5.4,2,1,0],[6.55,7.95,2,0,0]]);
  bahia(3.1, 4.8, 4.9, 8.15, [[5.05,5.6,2,0,1],[6.65,8.0,2,0,0]]);
  bahia(5.95, 7.7, 3.4, 8.2, [[3.55,5.65,2,1,0],[6.75,8.05,2,0,0]]);
  bahia(8.7, 10.5, 5.1, 8.4, [[5.25,5.8,2,0,1],[6.9,8.25,2,0,0]]);
  bahia(16.2, 18.05, 5.2, 8.75, [[5.35,5.95,2,0,1],[7.1,8.6,2,0,0]]);
  // slim security bars on the first bay
  for (let x = 0.85; x < 1.95; x += 0.16) caja(x, x+0.02, 3.9, 5.35, -0.13, -0.1, 'metal', 0xd5d5cf);

  // tall tower bay with slanted head
  {
    const a = 12.5, b = 14.4, y0 = 3.4, ya = 11.5, yb = 10.65;
    const m = (yb-ya)/(b-a), q = x => ya + (x-a)*m;
    const i0 = a+F, i1 = b-F;
    caja(a, i0, y0, q(i0)-0.08, ZF, 0, 'liso', MARRON);
    caja(i1, b, y0, q(b)-0.08, ZF, 0, 'liso', MARRON);
    caja(i0, i1, y0, y0+F, ZF, 0, 'liso', MARRON);
    bajo(a, b, y0);
    cuad([a,q(a)-0.18,ZF],[b,q(b)-0.18,ZF],[b,q(b),ZF],[a,q(a),ZF],'liso',MARRON);
    cuad([a,q(a),ZF],[b,q(b),ZF],[b,q(b),0],[a,q(a),0],'liso',MARRON);
    cuad([a,q(a)-0.18,ZF],[b,q(b)-0.18,ZF],[b,q(b)-0.18,0],[a,q(a)-0.18,0],'liso',0x65523a);
    cuad([a,q(a)-0.18,ZF],[a,q(a),ZF],[a,q(a),0],[a,q(a)-0.18,0],'liso',MARRON);
    cuad([b,q(b)-0.18,ZF],[b,q(b),ZF],[b,q(b),0],[b,q(b)-0.18,0],'liso',MARRON);
    cuad([i0,y0+F,-0.04],[i1,y0+F,-0.04],[i1,q(i1)-0.18,-0.04],[i0,q(i0)-0.18,-0.04],'liso',PANEL);
    hueco(i0, i1, 3.55, 5.85, 1);
    caja(i0, i1, 4.0, 4.06, -0.13, -0.05, 'liso', BLANCO);
    caja(13.75, 13.81, 4.06, 5.8, -0.12, -0.05, 'liso', BLANCO);
    hueco(i0, i1, 6.95, 8.35, 1);
    caja(13.75, 13.81, 7.0, 8.3, -0.12, -0.05, 'liso', BLANCO);
    // trapezoidal top window
    const w0 = 9.5, t = 0.2;
    cuad([i0,w0,-0.07],[i1,w0,-0.07],[i1,q(i1)-t,-0.07],[i0,q(i0)-t,-0.07],'vidrio',VID);
    caja(i0, i1, w0, w0+0.07, -0.12, -0.04, 'liso', BLANCO);
    caja(i0, i0+0.06, w0, q(i0+0.06)-t, -0.12, -0.04, 'liso', BLANCO);
    caja(i1-0.06, i1, w0, q(i1)-t, -0.12, -0.04, 'liso', BLANCO);
    caja(13.75, 13.81, w0, q(13.81)-t, -0.12, -0.04, 'liso', BLANCO);
    cuad([i0,q(i0)-t-0.07,-0.12],[i1,q(i1)-t-0.07,-0.12],[i1,q(i1)-t,-0.12],[i0,q(i0)-t,-0.12],'liso',BLANCO);
  }
  aviso('frente', 16.65, 18.25, 3.5, 3.78, -0.02, 'CRA-51 104969', {fondo: MURO, tinta: 0x1d1c1a});

  // ---------- Ground floor, recessed ----------
  const ZG = 1.2;
  caja(0.1, 11.3, 0, H1, ZG, ZB, 'liso', CREMA);
  caja(11.3, 14.3, 0, H1, 5, ZB, 'liso', 0xb9a980);
  caja(14.3, 16.7, 0, H1, 1.5, ZB, 'liso', CREMA);
  // dry cleaner's
  aviso('frente', 1.5, 4.95, 1.98, 2.5, ZG-0.06, 'LIMPIASECO SERVIBLANCA', {fondo: 0xd9ccb0, tinta: 0xa52a22});
  caja(1.5, 4.95, 1.96, 2.52, ZG-0.05, ZG, 'liso', 0xc9bb9c);
  aviso('frente', 1.0, 1.4, 1.98, 2.4, ZG-0.02, '104', {fondo: 0xe4e2da, tinta: 0x555555});
  pano('frente', 5.05, 5.85, 1.98, 2.7, ZG-0.02, 'liso', 0x6d5a45);
  for (let k = 0; k < 7; k++) caja(5.05, 5.85, 2.0+k*0.1, 2.04+k*0.1, ZG-0.06, ZG, 'liso', 0x8f7b62);
  ventana('frente', 1.5, 4.65, 0.45, 1.9, ZG, {vidrio: 0x565d60, marco: BLANCO, nx: 4, ny: 2});
  for (let x = 1.65; x < 4.6; x += 0.17) caja(x, x+0.025, 0.47, 1.88, ZG-0.1, ZG-0.05, 'metal', 0xe4e4de);
  for (let k = 1; k < 4; k++) caja(1.5, 4.65, 0.45+k*0.36, 0.48+k*0.36, ZG-0.1, ZG-0.05, 'metal', 0xe4e4de);
  pano('frente', 4.72, 5.85, 0, 1.94, ZG-0.02, 'liso', OSC);
  for (let x = 5.35; x < 5.85; x += 0.09) caja(x, x+0.03, 0.03, 1.92, ZG-0.07, ZG, 'metal', 0xe4e4de);
  for (let k = 0; k < 4; k++) caja(5.33, 5.86, 0.03+k*0.61, 0.09+k*0.61, ZG-0.08, ZG, 'metal', 0xe4e4de);
  // Studio 104
  ventana('frente', 6.1, 10.85, 1.12, 2.45, ZG, {vidrio: 0x4d5559, marco: 0xd9d6cb, nx: 3});
  for (let x = 6.25; x < 10.8; x += 0.19) caja(x, x+0.022, 1.14, 2.43, ZG-0.11, ZG-0.05, 'metal', 0x34322f);
  caja(6.1, 10.85, 1.75, 1.78, ZG-0.11, ZG-0.05, 'metal', 0x34322f);
  caja(6.05, 10.9, 1.04, 1.12, ZG-0.1, ZG, 'liso', 0xe2d8b8);
  caja(6.2, 9.0, 2.45, 2.75, ZG-0.13, ZG, 'liso', 0x1d1d1d);
  aviso('frente', 6.2, 9.0, 2.46, 2.74, ZG-0.14, 'STUDIO 104', {fondo: 0x1d1d1d, tinta: 0xf2f2f2});
  pano('frente', 10.05, 10.8, 0.12, 0.6, ZG-0.015, 'liso', 0x77716a);
  for (let k = 0; k < 7; k++) caja(10.05+k*0.118, 10.09+k*0.118, 0.12, 0.6, ZG-0.04, ZG, 'metal', 0xe8e6de);
  for (let k = 0; k < 4; k++) caja(10.05, 10.8, 0.12+k*0.15, 0.15+k*0.15, ZG-0.04, ZG, 'metal', 0xe8e6de);
  // garage recess with chevron gate
  ventana('der', 2.1, 3.3, 1.35, 2.3, 11.3, {vidrio: 0x4d5559, marco: 0x4a4036, nx: 4});
  pano('frente', 11.3, 14.3, 1.9, H1, 4.98, 'liso', 0x3b352c);
  caja(11.3, 14.3, 1.25, 1.9, 4.4, 5, 'liso', 0xcdbd90);
  pano('frente', 11.35, 14.25, 0, 1.25, 4.4, 'liso', OSC);
  caja(11.35, 14.25, 0, 0.08, 4.32, 4.4, 'metal', 0x66533e);
  caja(11.35, 14.25, 1.17, 1.25, 4.32, 4.4, 'metal', 0x66533e);
  for (let h = 0; h < 2; h++){
    const s = h ? 1 : -1, c = 12.8;
    caja(h ? 14.17 : 11.35, h ? 14.25 : 11.43, 0, 1.25, 4.32, 4.4, 'metal', 0x66533e);
    for (let k = 0; k < 6; k++){
      const d = 0.02 + k*0.2;
      cuad([c+s*d,0.08,4.35],[c+s*(d+0.09),0.08,4.35],[c+s*(d+0.44),1.17,4.35],[c+s*(d+0.35),1.17,4.35],'metal',0x7b654a);
    }
  }
  caja(12.76, 12.84, 0, 1.25, 4.31, 4.4, 'metal', 0x66533e);

  // ---------- Downpipes on the left edge ----------
  caja(0.02, 0.15, 0, 8.52, -0.14, 0, 'liso', 0xc2a469);
  caja(0.22, 0.33, 2.7, 8.52, -0.12, 0, 'liso', 0xe2dccb);
  caja(0.15, 1.9, 2.72, 2.82, -0.12, 0.02, 'liso', 0xe2dccb);
  caja(0.55, 0.7, 8.6, 10.45, 0.75, 0.9, 'liso', 0xe0dccf);
  caja(0.55, 1.1, 10.3, 10.45, 0.75, 1.02, 'liso', 0xe0dccf);
  caja(0.55, 0.7, 8.6, 8.8, -0.2, 0.9, 'liso', 0xe0dccf);

  // ---------- Rear wing ----------
  const XW = 16.7, ZE = 33.55, XM = 8.35, HR = 10.9;
  caja(0, XW, 0, HE, ZB, ZE, 'liso', MURO);
  pano('der', ZB, ZE, 0, H1, XW+0.01, 'liso', CREMA);
  pano('fondo', 0, XW, 0, H1, ZE+0.01, 'liso', CREMA);
  cuad([0,HE,ZB-0.1],[XM,HR,ZB-0.1],[XM,HR,33.68],[0,HE,33.68],'liso',TEJA);
  cuad([16.95,HE-0.05,ZB-0.1],[XM,HR,ZB-0.1],[XM,HR,33.68],[16.95,HE-0.05,33.68],'liso',TEJA);
  for (const z of [ZB, ZE])
    cuad([0,HE,z],[XW,HE,z],[XM+0.03,HR-0.02,z],[XM-0.03,HR-0.02,z],'liso',MURO);
  caja(XW, 16.95, 8.45, 8.6, ZB, 33.65, 'metal', CANAL);
  caja(XM-0.12, XM+0.12, HR-0.05, HR+0.06, ZB-0.1, 33.68, 'liso', 0x6b6660);

  // simplified bays for the side and back
  function lateral(cara, a0, a1, p, y0, y1, vs){
    const s = p + 0.03;
    pano(cara, a0, a1, y0, y1, s, 'liso', MARRON);
    for (const v of vs)
      ventana(cara, a0+0.14, a1-0.14, v[0], v[1], s, {vidrio: VID, marco: BLANCO, nx: 2});
  }
  const larga = [[3.45,5.4],[6.6,7.95]], corta = [[5.1,5.65],[6.65,8.0]];
  for (let i = 0; i < 6; i++){
    const z = 13.2 + i*3.4;
    if (i % 2) lateral('der', z, z+1.7, XW, 4.95, 8.15, corta);
    else lateral('der', z, z+1.7, XW, 3.3, 8.1, larga);
    ventana('der', z, z+1.7, 1.0, 2.3, XW+0.01, {vidrio: VID, marco: BLANCO, nx: 2});
  }
  for (let i = 0; i < 5; i++){
    const x = 0.9 + i*3.3;
    if (i % 2) lateral('fondo', x, x+1.7, ZE, 4.95, 8.15, corta);
    else lateral('fondo', x, x+1.7, ZE, 3.3, 8.1, larga);
    if (i !== 2) ventana('fondo', x, x+1.7, 1.0, 2.3, ZE+0.01, {vidrio: VID, marco: BLANCO, nx: 2});
  }
  caja(7.8, 8.9, 0, 2.2, ZE, ZE+0.06, 'metal', 0x5b4a38);
  // right flank of the tower
  lateral('der', 2.6, 4.3, XR, 5.0, 8.2, corta);
  lateral('der', 7.4, 9.1, XR, 3.3, 8.1, larga);
}
