export const medidas = { ancho: 13.1, fondo: 22.1, alto: 10.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e4e2, BL2 = 0xd3d3d0, NEG = 0x222224, CAFE = 0x3d2a25, VID = 0x59605f;
  const T0 = 0x8f4e35, TC = [0xb5674a, 0xa85a3e, 0xc07a58, 0x9c5239, 0xb87052];
  const mez = (a, b, t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t];
  const tri = (a, b, c, m, col) => cuad(a, b, mez(b, c, 0.5), c, m, col);

  // one barrel tile row running from a (eave) to b (ridge); d = half-width vector
  const teja = (a, b, d, col) => {
    const h = 0.1;
    const a1 = [a[0]-d[0], a[1]+0.01, a[2]-d[2]], a2 = [a[0]+d[0], a[1]+0.01, a[2]+d[2]];
    const b1 = [b[0]-d[0], b[1]+0.01, b[2]-d[2]], b2 = [b[0]+d[0], b[1]+0.01, b[2]+d[2]];
    const at = [a[0], a[1]+h, a[2]], bt = [b[0], b[1]+h, b[2]];
    cuad(a1, at, bt, b1, 'liso', col);
    cuad(at, a2, b2, bt, 'liso', col);
    tri(a1, a2, at, 'liso', T0);
  };
  // sloped tiled plane; xr1 = right limit at the top (for the hip)
  const faldon = (x0, x1, y0, z0, y1, z1, xr1) => {
    const r = xr1 === undefined ? x1 : xr1;
    cuad([x0,y0,z0], [x1,y0,z0], [r,y1,z1], [x0,y1,z1], 'liso', T0);
    const n = Math.max(1, Math.round((x1-x0)/0.28)), w = (x1-x0)/n;
    for (let i = 0; i < n; i++) {
      const x = x0 + (i+0.5)*w;
      const t = r < x1 ? Math.min(1, (x1-x)/(x1-r)) : 1;
      const a = [x,y0,z0];
      teja(a, mez(a, [x,y1,z1], t), [w*0.4,0,0], TC[(i*3+(i%4))%5]);
    }
  };

  // ---------- volumes ----------
  caja(1.9, 10.9, 0, 5.95, 0, 11.5, 'liso', BL);
  caja(0.1, 1.9, 0, 5.7, 1.2, 11.5, 'liso', BL);
  caja(10.9, 13.0, 0, 5.7, 1.3, 11.5, 'liso', BL);
  caja(0.1, 13.0, 0, 5.4, 11.5, 16.0, 'liso', BL2);
  caja(3.65, 9.45, 0, 3.0, 16.0, 21.95, 'liso', BL2);
  // plinths
  caja(1.9, 10.9, 0, 0.25, -0.04, 0, 'concreto', 0xa9a7a2);
  caja(0.1, 1.9, 0, 0.25, 1.16, 1.2, 'concreto', 0xa9a7a2);
  caja(10.9, 13.0, 0, 0.25, 1.26, 1.3, 'concreto', 0xa9a7a2);

  // ---------- main roof ----------
  const ZE = -0.45, ZR = 5.5, ZB = 11.6, YE = 6.0, YR = 8.5, XH = 8.4, XE = 10.95;
  const zs = 3.6, ys = YE + (YR-YE)*(zs-ZE)/(ZR-ZE);
  faldon(1.75, XE, YE, ZE, YR, ZR, XH);
  faldon(0.02, 1.75, ys, zs-0.12, YR, ZR);
  faldon(0.02, XE, YE, ZB, YR, ZR, XH);
  tri([XE,YE,ZE], [XE,YE,ZB], [XH,YR,ZR], 'liso', T0);
  for (let i = 0; i < 43; i++) {
    const z = ZE + (i+0.5)*(ZB-ZE)/43;
    const t = Math.min((z-ZE)/(ZR-ZE), (ZB-z)/(ZB-ZR));
    const a = [XE,YE,z];
    teja(a, mez(a, [XH,YR,z], t), [0,0,0.11], TC[(i*2+(i%3))%5]);
  }
  // ridge cap
  caja(0.02, XH, YR-0.04, YR+0.13, ZR-0.12, ZR+0.12, 'liso', 0xa85a3e);
  // stepped wall and gables on the left
  pano('frente', 0.1, 1.9, 5.6, ys, zs, 'liso', BL);
  cuad([0.1,5.6,zs], [0.1,ys,zs], [0.1,YR-0.03,ZR], [0.1,5.6,ZR], 'liso', BL);
  cuad([0.1,5.6,ZR], [0.1,YR-0.03,ZR], [0.1,YE,ZB-0.1], [0.1,5.6,ZB-0.1], 'liso', BL);
  cuad([1.9,5.9,0], [1.9,6.15,0], [1.9,ys,zs], [1.9,5.9,zs], 'liso', BL);

  // ---------- roofs of the set-back wings ----------
  faldon(0.02, 1.9, 5.75, 0.8, 6.85, zs);
  cuad([0.1,5.6,1.2], [0.1,5.88,1.2], [0.1,6.83,zs], [0.1,5.6,zs], 'liso', BL);
  faldon(10.95, 13.08, 5.75, 0.85, 6.7, ZR);
  faldon(10.95, 13.08, 5.75, ZB, 6.7, ZR);
  for (const x of [10.96, 13.0]) {
    cuad([x,5.6,1.3], [x,5.82,1.3], [x,6.68,ZR], [x,5.6,ZR], 'liso', BL);
    cuad([x,5.6,ZR], [x,6.68,ZR], [x,5.75,ZB-0.1], [x,5.6,ZB-0.1], 'liso', BL);
  }
  // rear roofs
  faldon(0.02, 13.08, 5.42, 16.08, 6.0, 11.45);
  for (const x of [0.1, 13.0])
    cuad([x,5.35,11.5], [x,5.98,11.5], [x,5.42,16], [x,5.35,16], 'liso', BL2);
  faldon(3.62, 9.48, 3.02, 22.05, 3.6, 16.0);
  for (const x of [3.65, 9.45])
    cuad([x,2.95,16], [x,3.58,16], [x,3.02,21.95], [x,2.95,21.95], 'liso', BL2);

  // eaves: white boards and rafter ends
  caja(1.9, 10.9, 5.83, 5.95, -0.38, 0, 'liso', BL2);
  for (let i = 0; i < 18; i++) caja(2.05+i*0.51, 2.15+i*0.51, 5.72, 5.83, -0.34, 0, 'liso', BL);
  caja(0.1, 1.9, 5.6, 5.72, 0.86, 1.2, 'liso', BL2);
  caja(10.95, 13.0, 5.6, 5.72, 0.92, 1.3, 'liso', BL2);
  for (let i = 0; i < 4; i++) {
    caja(0.2+i*0.48, 0.3+i*0.48, 5.5, 5.6, 0.9, 1.2, 'liso', BL);
    caja(11.1+i*0.52, 11.2+i*0.52, 5.5, 5.6, 0.96, 1.3, 'liso', BL);
  }

  // ---------- upper windows ----------
  const ventanal = (a0, a1, p, centro) => {
    const l = 0.4, y0 = 3.85, y1 = 5.45;
    pano('frente', a0-0.04, a1+0.04, y0-0.04, y1+0.04, p-0.015, 'liso', 0x4a4540);
    ventana('frente', a0+l, a1-l, y0, y1, p-0.02, {vidrio: centro, marco: 0x4a4540, grosor: 0.05});
    ventana('frente', a0, a0+l, y0, y1, p-0.02, {vidrio: VID, marco: 0xe8e8e4, nx: 2, ny: 5, grosor: 0.05});
    ventana('frente', a1-l, a1, y0, y1, p-0.02, {vidrio: VID, marco: 0xe8e8e4, nx: 2, ny: 5, grosor: 0.05});
    caja(a0-0.08, a1+0.08, y0-0.12, y0-0.04, p-0.09, p, 'liso', BL2);
  };
  ventanal(2.2, 4.05, 0, 0x8b8878);
  ventanal(8.75, 10.6, 0, 0x33363a);
  ventana('frente', 0.2, 1.72, 3.95, 5.4, 1.2, {vidrio: 0x858a72, marco: 0xd9d6cc, nx: 4, ny: 3, grosor: 0.06});
  caja(0.14, 1.78, 3.85, 3.95, 1.1, 1.2, 'liso', BL2);
  ventana('frente', 11.15, 12.35, 4.0, 5.35, 1.3, {vidrio: 0x8a5f70, marco: 0xd9d6cc, nx: 3, ny: 3, grosor: 0.06});
  caja(11.09, 12.41, 3.9, 4.0, 1.2, 1.3, 'liso', BL2);

  // yellow notice and floodlight
  aviso('frente', 4.3, 5.1, 5.0, 5.45, -0.03, 'SE VENDE', {fondo: 0xf2cf1d, tinta: 0xc0281c});
  caja(4.3, 5.1, 5.0, 5.45, -0.025, 0, 'liso', 0xf2cf1d);
  caja(3.0, 3.25, 3.3, 3.52, -0.16, 0, 'metal', NEG);

  // ---------- ground floor: tiled canopy, piers, barred gates ----------
  faldon(1.9, 10.9, 2.8, -0.95, 3.2, 0);
  caja(1.9, 10.9, 2.5, 2.78, -0.75, 0, 'concreto', BL);
  for (const q of [[1.9,2.3], [5.85,6.95], [10.5,10.9]])
    caja(q[0], q[1], 0, 2.5, -0.7, 0, 'concreto', BL);
  // white louvre in the central pier
  pano('frente', 6.1, 6.7, 0.15, 1.05, -0.71, 'liso', 0x6d6d6b);
  for (let i = 0; i < 7; i++) caja(6.08, 6.72, 0.15+i*0.14, 0.21+i*0.14, -0.77, -0.7, 'liso', 0xf0f0ee);
  aviso('frente', 1.95, 2.25, 1.6, 1.78, -0.715, '12-31', {fondo: 0x1f6b50, tinta: 0xffffff});

  // doors and glazing behind the gates
  pano('frente', 2.5, 3.9, 0, 2.3, -0.02, 'liso', 0x3a2c28);
  for (let i = 0; i < 4; i++) caja(2.58+i*0.34, 2.82+i*0.34, 0.3, 2.1, -0.06, 0, 'liso', 0x4a3831);
  ventana('frente', 4.2, 5.6, 0.9, 2.2, -0.01, {vidrio: VID, marco: 0xe0e0dc, nx: 3, ny: 2});
  ventana('frente', 7.2, 8.8, 0.9, 2.2, -0.01, {vidrio: VID, marco: 0xe0e0dc, nx: 3, ny: 2});
  pano('frente', 9.2, 10.2, 0, 2.2, -0.02, 'liso', 0x4a3831);

  const porton = (a0, a1, col, n) => {
    const z0 = -0.55, z1 = -0.48;
    caja(a0, a1, 2.36, 2.5, z0, z1, 'metal', col);
    caja(a0, a1, 0, 0.12, z0, z1, 'metal', col);
    caja(a0, a0+0.09, 0, 2.5, z0, z1, 'metal', col);
    caja(a1-0.09, a1, 0, 2.5, z0, z1, 'metal', col);
    caja(a0, a1, 1.28, 1.35, z0, z1, 'metal', col);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1-a0)*i/n;
      caja(x-0.012, x+0.012, 0.1, 2.4, -0.53, -0.505, 'metal', col);
    }
  };
  porton(2.3, 5.85, NEG, 24);
  // left gate: solid lower panel with diagonal braces
  caja(2.35, 5.8, 0.1, 1.3, -0.5, -0.48, 'metal', 0x5b4038);
  caja(4.04, 4.11, 0, 1.3, -0.56, -0.48, 'metal', NEG);
  for (const s of [[2.4,4.04], [5.75,4.11]]) {
    cuad([s[0],0.12,-0.545], [s[0],0.18,-0.545], [s[1],1.28,-0.545], [s[1],1.22,-0.545], 'metal', NEG);
    cuad([s[0],1.22,-0.545], [s[0],1.28,-0.545], [s[1],0.18,-0.545], [s[1],0.12,-0.545], 'metal', NEG);
  }
  porton(6.95, 10.5, CAFE, 24);
  caja(9.2, 9.42, 0, 2.5, -0.57, -0.47, 'metal', CAFE);
  // ornamental band
  for (let i = 0; i < 11; i++) {
    const x = 7.1 + i*0.19;
    cuad([x,1.45,-0.54], [x+0.08,1.53,-0.54], [x+0.16,1.45,-0.54], [x+0.08,1.37,-0.54], 'metal', CAFE);
  }

  // set-back wings, ground floor
  faldon(0.05, 1.9, 2.95, 0.5, 3.3, 1.2);
  caja(0.1, 1.9, 2.8, 2.93, 0.6, 1.2, 'liso', BL2);
  ventana('frente', 0.4, 1.6, 0.95, 2.3, 1.2, {vidrio: VID, marco: 0xe0e0dc, nx: 3, ny: 3});
  ventana('frente', 11.3, 12.6, 0.95, 2.3, 1.3, {vidrio: VID, marco: 0xe0e0dc, nx: 3, ny: 3});

  // ---------- back ----------
  for (const w of [[0.9,2.7], [10.4,12.2]]) {
    ventana('fondo', w[0], w[1], 3.7, 4.9, 16.0, {vidrio: VID, marco: 0xd9d6cc, nx: 3, ny: 2});
    ventana('fondo', w[0], w[1], 0.9, 2.2, 16.0, {vidrio: VID, marco: 0xd9d6cc, nx: 3, ny: 2});
  }
  ventana('fondo', 4.3, 6.0, 3.85, 4.95, 16.0, {vidrio: VID, marco: 0xd9d6cc, nx: 3, ny: 2});
  ventana('fondo', 7.1, 8.8, 3.85, 4.95, 16.0, {vidrio: VID, marco: 0xd9d6cc, nx: 3, ny: 2});
  ventana('fondo', 4.2, 5.8, 0.9, 2.2, 21.95, {vidrio: VID, marco: 0xd9d6cc, nx: 3, ny: 2});
  pano('fondo', 7.2, 8.2, 0, 2.15, 21.97, 'liso', 0x4a3831);

  // ---------- rooftop: black water tank and TV antenna ----------
  caja(9.0, 9.9, 6.8, 8.75, 7.2, 7.8, 'liso', 0x1d1d20);
  caja(9.15, 9.75, 6.8, 8.75, 7.05, 7.95, 'liso', 0x1d1d20);
  caja(9.25, 9.65, 8.75, 8.85, 7.3, 7.7, 'liso', 0x2a2a2e);
  caja(6.28, 6.33, 8.4, 10.1, 5.48, 5.53, 'metal', 0x77777a);
  caja(5.9, 6.7, 9.9, 9.93, 5.49, 5.52, 'metal', 0x77777a);
  caja(6.05, 6.55, 9.55, 9.58, 5.49, 5.52, 'metal', 0x77777a);
}
