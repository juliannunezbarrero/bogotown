export const medidas = { ancho: 17.0, fondo: 26.2, alto: 17.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb87a58, BR2 = 0xa66a4b, BRD = 0x9a6248, DARK = 0x2b2a2b, FR = 0x35322f;
  const ROOF = 0x8d8a84, STEP = 0x6a5350, GREEN = 0x5f7a35, GREEN2 = 0x3f5c30;
  const L = 0.1, R = 12.0, AR = 16.7;
  // The front line of the lot is slightly oblique
  const zf = x => 1.4 - x * (1.4 / 16.8);
  const zb = x => 26.1 - x * (1.6 / 15.6);

  // Prism with oblique front (za0,za1) and back (zb0,zb1)
  function prisma(x0, x1, y0, y1, za0, za1, zb0, zb1, m, c, top){
    cuad([x0,y0,za0],[x1,y0,za1],[x1,y1,za1],[x0,y1,za0], m, c);
    cuad([x1,y0,zb1],[x0,y0,zb0],[x0,y1,zb0],[x1,y1,zb1], m, c);
    cuad([x0,y0,zb0],[x0,y0,za0],[x0,y1,za0],[x0,y1,zb0], m, c);
    cuad([x1,y0,za1],[x1,y0,zb1],[x1,y1,zb1],[x1,y1,za1], m, c);
    cuad([x0,y1,za0],[x1,y1,za1],[x1,y1,zb1],[x0,y1,zb0], top === undefined ? m : 'concreto', top === undefined ? c : top);
    cuad([x0,y0,zb0],[x1,y0,zb1],[x1,y0,za1],[x0,y0,za0], m, c);
  }
  // Block parallel to the front, between depths d0 and d1 behind it
  function ob(x0, x1, y0, y1, d0, d1, m, c){
    prisma(x0, x1, y0, y1, zf(x0)+d0, zf(x1)+d0, zf(x0)+d1, zf(x1)+d1, m, c);
  }
  // Flat panel parallel to the front
  function fr(x0, x1, y0, y1, d, m, c){
    cuad([x0,y0,zf(x0)+d],[x1,y0,zf(x1)+d],[x1,y1,zf(x1)+d],[x0,y1,zf(x0)+d], m, c);
  }

  // ---------- Massing ----------
  const REC = 0.45, GF = 1.2, TB = 17.6, TOP = 15.0;
  prisma(L, R, 0, 3.5, zf(L)+GF, zf(R)+GF, TB, TB, 'ladrillo', BR2);
  prisma(L, R, 3.5, TOP, zf(L)+REC, zf(R)+REC, TB, TB, 'ladrillo', BR, ROOF);
  // Single-storey wing on the right
  prisma(R, AR, 0, 4.7, zf(R)+GF, zf(AR)+GF, 6.6, 6.6, 'ladrillo', BR2, ROOF);
  ob(R, AR, 4.7, 4.95, GF, GF+0.2, 'ladrillo', BR);
  caja(AR-0.2, AR, 4.7, 4.95, 1.5, 6.6, 'ladrillo', BR);
  // Middle side volume and rear volume
  caja(R, 14.3, 0, 6.3, 6.6, TB, 'ladrillo', BR2);
  techo(R, 14.3, 6.6, TB, 6.32, 'concreto', ROOF);
  prisma(L, 15.5, 0, 9.1, TB, TB, zb(L), zb(15.5), 'ladrillo', BR2, ROOF);
  prisma(L, 15.5, 9.1, 9.6, zb(L)-0.2, zb(15.5)-0.2, zb(L), zb(15.5), 'ladrillo', BR);
  caja(L, L+0.2, 9.1, 9.6, TB, zb(L)-0.2, 'ladrillo', BR);
  caja(15.3, 15.5, 9.1, 9.6, TB, zb(15.5)-0.2, 'ladrillo', BR);

  // ---------- Projecting brick bands ----------
  const bands = [[3.5,4.9],[6.3,7.7],[9.1,10.5],[11.9,13.3],[14.7,15.9]];
  for (const [a, b] of bands){
    ob(L, R, a, b, 0, REC, 'ladrillo', BR);
    fr(L, R, b-0.12, b, -0.012, 'ladrillo', BR2);
    fr(L, R, a, a+0.12, -0.012, 'ladrillo', BR2);
  }

  // ---------- Ribbon windows: three bays, paired middle mullions ----------
  const GL = [0x5d6a74, 0x8b8374, 0x59646c, 0x77736a, 0x6f7d88, 0x4a525a];
  const wx0 = L+0.1, wx1 = R-0.2, bw = (wx1-wx0)/3;
  for (let f = 0; f < 4; f++){
    const y0 = 4.9 + f*2.8, y1 = y0 + 1.4;
    for (let b = 0; b < 3; b++){
      const a = wx0 + b*bw, m1 = a + bw*0.46, m2 = a + bw*0.56, e = a + bw;
      fr(a, m1, y0, y1, REC-0.03, 'vidrio', GL[(f*2+b)%6]);
      fr(m1, m2, y0, y1, REC-0.03, 'vidrio', GL[(f+b+3)%6]);
      fr(m2, e, y0, y1, REC-0.03, 'vidrio', GL[(f*3+b*2+1)%6]);
      ob(m1-0.03, m1+0.03, y0, y1, REC-0.09, REC, 'metal', FR);
      ob(m2-0.03, m2+0.03, y0, y1, REC-0.09, REC, 'metal', FR);
      if (b > 0) ob(a-0.08, a+0.08, y0, y1, REC-0.14, REC, 'metal', DARK);
    }
    ob(wx0, wx1, y0, y0+0.06, REC-0.1, REC, 'metal', FR);
    ob(wx0, wx1, y1-0.1, y1, REC-0.1, REC, 'metal', DARK);
    ob(wx0-0.03, wx0+0.05, y0, y1, REC-0.1, REC, 'metal', FR);
    ob(wx1-0.05, wx1+0.03, y0, y1, REC-0.1, REC, 'metal', FR);
  }

  // ---------- Ground floor windows with horizontal grilles ----------
  function reja(x0, x1, y0, y1, n){
    fr(x0, x1, y0, y1, GF-0.02, 'vidrio', 0x2d3034);
    ob(x0-0.04, x1+0.04, y1-0.07, y1, GF-0.09, GF, 'metal', DARK);
    ob(x0-0.04, x1+0.04, y0, y0+0.07, GF-0.09, GF, 'metal', DARK);
    for (let i = 0; i <= n; i++){
      const x = x0 + (x1-x0)*i/n;
      ob(x-0.03, x+0.03, y0, y1, GF-0.09, GF, 'metal', DARK);
    }
    for (let k = 1; k < 10; k++){
      const y = y0 + (y1-y0)*k/10;
      fr(x0, x1, y-0.02, y+0.02, GF-0.06, 'metal', 0x4b4643);
    }
  }
  reja(5.2, 8.4, 1.75, 3.42, 3);
  reja(8.95, 11.7, 1.75, 3.42, 3);
  reja(12.55, 15.1, 1.75, 3.42, 3);

  // ---------- Entrance: dark metal gate ----------
  fr(1.1, 3.1, 1.1, 3.45, GF-0.02, 'metal', 0x1d1b1c);
  for (let i = 0; i <= 10; i++){
    const x = 1.1 + 0.2*i, w = i % 5 === 0 ? 0.045 : 0.015;
    ob(x-w, x+w, 1.1, 3.45, GF-0.08, GF, 'metal', 0x343031);
  }
  ob(1.1, 3.1, 3.37, 3.45, GF-0.09, GF, 'metal', 0x343031);
  ob(1.1, 3.1, 2.1, 2.16, GF-0.08, GF, 'metal', 0x343031);

  // Landing and steps, widening towards the pavement
  ob(0.7, 3.0, 0, 1.1, -0.1, GF, 'ladrillo', STEP);
  for (let i = 0; i < 6; i++){
    const h = 1.1*(i+1)/7, d0 = -0.1 - 0.3*(6-i);
    const xr = d0 < -0.95 ? 3.0 + 0.25*(4-i) : 3.0;
    ob(0.7, xr, 0, h, d0, d0+0.3, 'ladrillo', STEP);
    fr(0.7, xr, h-0.05, h, d0-0.012, 'concreto', 0x8d7770);
  }
  // Left planter and handrail
  ob(L, 0.7, 0, 1.25, -0.9, GF, 'ladrillo', BR);
  ob(L, 0.7, 0, 0.75, -1.9, -0.9, 'ladrillo', BR);
  ob(L+0.1, 0.6, 1.25, 1.65, -0.8, 0.9, 'liso', GREEN);
  ob(L+0.1, 0.6, 0.75, 1.05, -1.8, -0.9, 'liso', GREEN);
  for (let i = 0; i < 2; i++){
    const d = i ? -0.15 : -1.75, h = i ? 1.95 : 1.15;
    ob(0.74, 0.78, 0, h, d, d+0.04, 'metal', DARK);
  }
  const hz = zf(0.76);
  cuad([0.76,1.1,hz-1.75],[0.76,1.9,hz-0.13],[0.76,1.95,hz-0.13],[0.76,1.15,hz-1.75], 'metal', DARK);

  // Tall planter with clipped hedge
  ob(3.0, R, 0, 1.6, -0.7, GF, 'ladrillo', BR);
  fr(3.0, R, 1.5, 1.6, -0.712, 'ladrillo', BRD);
  ob(3.4, R-0.15, 1.6, 1.95, -0.55, 0.25, 'liso', 0x7f8b38);
  // Low planter running to the right wing
  ob(5.4, R, 0, 0.5, -1.4, -0.7, 'ladrillo', BR);
  ob(5.6, R, 0.5, 0.72, -1.25, -0.7, 'liso', GREEN2);
  ob(R, AR, 0, 0.5, -1.4, GF, 'ladrillo', BR);
  ob(R, AR-0.2, 0.5, 0.8, -1.2, GF-0.1, 'liso', GREEN2);

  // ---------- Tower roof ----------
  caja(L, L+0.2, TOP, 15.9, zf(L)+REC, TB, 'ladrillo', BR);
  caja(R-0.2, R, TOP, 15.9, zf(R)+REC, TB, 'ladrillo', BR);
  caja(L+0.2, R-0.2, TOP, 15.9, TB-0.2, TB, 'ladrillo', BR);
  // Terrace railing: posts and horizontal bars
  for (let i = 0; i <= 9; i++){
    const x = L + 0.1 + (R-L-0.24)*i/9;
    ob(x, x+0.04, 15.9, 16.7, 0.1, 0.14, 'metal', DARK);
  }
  for (let k = 0; k < 4; k++){
    const y = 16.06 + k*0.2, t = k === 3 ? 0.045 : 0.02;
    ob(L+0.1, R-0.1, y, y+t, 0.1, 0.14, 'metal', DARK);
  }
  baranda('izq', zf(L)+0.15, TB-0.1, 15.9, L+0.1, {alto: 0.8, color: DARK, cada: 1.3});
  baranda('der', zf(R)+0.15, TB-0.1, 15.9, R-0.1, {alto: 0.8, color: DARK, cada: 1.3});
  // Stair and lift housing
  caja(4.2, 8.2, TOP, 17.5, 9, 13.5, 'ladrillo', BR2);
  caja(4.1, 8.3, 17.4, 17.6, 8.9, 13.6, 'concreto', ROOF);
  pano('frente', 5.6, 6.5, TOP, 17.1, 8.98, 'metal', 0x4a4643);
  caja(9.3, 10.7, TOP, 16.0, 11, 12.6, 'metal', 0x9a9c9c);

  // ---------- Sides (mostly blank party walls) ----------
  const opt = {vidrio: 0x5d6a74, marco: FR, saliente: 0.05};
  for (let f = 0; f < 4; f++){
    const y0 = 4.9 + f*2.8;
    ventana('izq', 9.0, 10.0, y0+0.2, y0+1.3, L, opt);
    ventana('izq', 13.4, 14.4, y0+0.2, y0+1.3, L, opt);
    if (f > 0){
      ventana('der', 8.2, 10.6, y0, y0+1.4, R, {vidrio: 0x5d6a74, marco: FR, saliente: 0.05, nx: 2});
      ventana('der', 12.6, 15.0, y0, y0+1.4, R, {vidrio: 0x5d6a74, marco: FR, saliente: 0.05, nx: 2});
    }
  }
  ventana('frente', 12.3, 14.0, 5.0, 6.1, 6.6, {vidrio: 0x6f7d88, marco: FR, nx: 2});
  ventana('der', 8.5, 10.9, 4.2, 5.6, 14.3, {vidrio: 0x5d6a74, marco: FR, nx: 2});
  ventana('der', 13.0, 15.4, 4.2, 5.6, 14.3, {vidrio: 0x5d6a74, marco: FR, nx: 2});

  // ---------- Back ----------
  for (let f = 2; f < 4; f++){
    const y0 = 4.9 + f*2.8;
    for (let b = 0; b < 3; b++){
      ventana('fondo', 0.8+b*3.7, 3.9+b*3.7, y0, y0+1.4, TB, {vidrio: 0x5d6a74, marco: FR, nx: 3});
    }
  }
  for (let f = 0; f < 3; f++){
    const y0 = f === 0 ? 1.7 : 4.9 + (f-1)*2.8, y1 = y0 + 1.4;
    for (let b = 0; b < 4; b++){
      const a = 0.8 + b*3.7, e = a + 2.9;
      cuad([a,y0,zb(a)+0.03],[e,y0,zb(e)+0.03],[e,y1,zb(e)+0.03],[a,y1,zb(a)+0.03], 'vidrio', 0x5d6a74);
      for (let k = 0; k < 4; k++){
        const x = a + (e-a-0.06)*k/3;
        prisma(x, x+0.06, y0, y1, zb(x), zb(x+0.06), zb(x)+0.07, zb(x+0.06)+0.07, 'metal', FR);
      }
    }
  }
}
