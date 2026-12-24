export const medidas = { ancho: 30.2, fondo: 30, alto: 5.85 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 5.5, X1 = 18.05, H = 4.2;
  const mix = (a, b, t) => [a[0]+(b[0]-a[0])*t, a[1]+(b[1]-a[1])*t, a[2]+(b[2]-a[2])*t];

  // Corrugated surface: edge a->b (one eave), edge c->d (opposite eave)
  function corr(a, b, c, d, n, amp, c1, c2, mat) {
    for (let i = 0; i < n; i++) {
      const t0 = i/n, t1 = (i+1)/n;
      const e0 = i%2 ? amp : 0, e1 = i%2 ? 0 : amp;
      const p = mix(a,b,t0), q = mix(a,b,t1), r = mix(c,d,t1), s = mix(c,d,t0);
      p[1] += e0; s[1] += e0; q[1] += e1; r[1] += e1;
      cuad(p, q, r, s, mat, i%2 ? c1 : c2);
    }
  }

  // ---------- MAIN BLOCK: tall blank mural wall ----------
  caja(X0, X1, 0, 3.9, 0, 19.95, 'concreto', 0x9b9483);
  caja(X0, X1, 3.9, H, 0, 0.25, 'concreto', 0x8f9a98);
  caja(X0, X0+0.2, 3.9, 4.1, 0.25, 7, 'concreto', 0x928c7e);
  caja(X1-0.2, X1, 3.9, 4.1, 0.25, 7, 'concreto', 0x928c7e);
  // rusty sheet edge along the top of the wall
  for (let i = 0; i < 9; i++) {
    const w = (X1-X0)/9;
    caja(X0+i*w, X0+(i+1)*w, H, H+0.05+(i%3)*0.015, -0.1-(i%2)*0.03, 0.5, 'metal', i%2 ? 0x4b4540 : 0x5a5149);
  }

  // Photo pixels -> wall metres (perspective of the mural wall)
  function P(px, py, L) {
    const u = Math.max(0, Math.min(1, (px-318)/367));
    const f = u/((1-u)/1.354+u);
    const top = 600-28*u, bot = 868+67*u;
    const y = Math.max(0.01, Math.min(H-0.01, H*(bot-py)/(bot-top)));
    return [X0+(X1-X0)*f, y, -0.008*L];
  }
  function poly(pts, L, color, k) {
    let cx = 0, cy = 0;
    for (const p of pts) { cx += p[0]/pts.length; cy += p[1]/pts.length; }
    const g = k || 0;
    const q = pts.map(p => {
      const dx = p[0]-cx, dy = p[1]-cy, l = Math.sqrt(dx*dx+dy*dy) || 1;
      return P(p[0]+dx/l*g, p[1]+dy/l*g, L);
    });
    const c = P(cx, cy, L);
    for (let i = 0; i < q.length; i++) {
      const a = q[i], b = q[(i+1)%q.length];
      cuad(c, a, mix(a,b,0.5), b, 'liso', color);
    }
  }
  const INK = 0x25282c;
  function fig(pts, L, color) { poly(pts, L, INK, 2.2); poly(pts, L+1, color, 0); }
  function trazo(x0, y0, x1, y1, w, L, color) {
    const dx = x1-x0, dy = y1-y0, l = Math.sqrt(dx*dx+dy*dy), nx = -dy/l*w/2, ny = dx/l*w/2;
    cuad(P(x0+nx,y0+ny,L), P(x1+nx,y1+ny,L), P(x1-nx,y1-ny,L), P(x0-nx,y0-ny,L), 'liso', color);
  }

  // painted sky, grey city band
  cuad(P(318,600,1), P(685,572,1), P(685,692,1), P(318,684,1), 'liso', 0x839da3);
  cuad(P(318,684,1), P(685,692,1), P(685,822,1), P(318,800,1), 'liso', 0x85867f);
  cuad(P(318,660,2), P(685,662,2), P(685,692,2), P(318,684,2), 'liso', 0x7397b5);
  // skyline
  for (let i = 0; i < 11; i++) {
    const a = 322+i*6;
    cuad(P(a,676+(i*7)%11,3), P(a+6,676+(i*7)%11,3), P(a+6,712,3), P(a,712,3), 'liso', i%2 ? 0x5d6b78 : 0x6c7881);
  }
  for (let i = 0; i < 14; i++) {
    const a = 598+i*6;
    cuad(P(a,664+(i*5)%13+i,3), P(a+6,664+(i*5)%13+i,3), P(a+6,722,3), P(a,722,3), 'liso', i%2 ? 0x46525f : 0x54606a);
  }
  // peeled paint and damp stains
  for (let i = 0; i < 16; i++) {
    const a = 325+i*22, h = 12+(i*17)%28;
    poly([[a,808+i*1.5],[a+15,803+i*1.5],[a+20,815+i*2],[a+9,815+h+i*2],[a-3,820+i*2]], 2, i%3 ? 0xa59c89 : 0x827b6d);
  }
  for (let i = 0; i < 7; i++) trazo(350+i*46, 602-i*3, 351+i*46, 632+(i*13)%20, 3, 2, 0x72878a);
  // grey ghost figure on the left
  poly([[332,745],[345,725],[360,740],[366,790],[352,815],[330,805]], 3, 0x9a9c99);
  trazo(334,755,358,748,3,4,0x4d5153); trazo(338,782,360,790,3,4,0x4d5153); trazo(345,728,340,806,2,4,0x4d5153);

  // boombox
  fig([[362,735],[397,738],[411,790],[372,796]], 2, 0xc7c5b8);
  poly([[374,748],[388,746],[394,762],[386,774],[374,768]], 4, INK);
  poly([[378,753],[386,752],[389,762],[384,768],[378,764]], 5, 0xa9a99f);
  // left man
  fig([[388,782],[414,776],[440,770],[442,815],[395,825]], 2, 0xbdb7a5);
  fig([[434,722],[446,718],[447,738],[434,746]], 2, 0xb7a58d);
  fig([[392,690],[408,682],[430,690],[437,720],[431,760],[412,782],[398,770],[390,735]], 3, 0xb9a890);
  fig([[385,702],[383,672],[400,658],[425,662],[436,692],[411,684]], 4, 0x4a78ad);
  poly([[392,726],[410,728],[433,723],[430,741],[414,742],[396,743]], 5, 0x273a55);
  trazo(396,716,430,712,3,5,INK); trazo(404,762,424,759,3,5,INK); trazo(411,740,409,752,2,5,INK);
  // centre man
  fig([[430,772],[450,735],[500,728],[511,775],[515,825],[440,830]], 2, 0x426fa6);
  trazo(456,760,452,824,3,4,0x2b4a78); trazo(486,752,496,820,3,4,0x2b4a78); trazo(446,750,500,742,4,4,0x2b4a78);
  fig([[486,672],[503,670],[502,695],[488,702]], 3, 0xb5a58f);
  fig([[438,662],[470,652],[492,668],[490,715],[470,738],[450,735],[440,700]], 3, 0xb8ab98);
  poly([[443,712],[466,704],[489,700],[487,728],[468,741],[450,737]], 5, 0x33312f);
  poly([[455,716],[477,712],[474,722],[458,724]], 6, 0xa98d7c);
  fig([[424,682],[428,640],[450,612],[478,618],[500,645],[504,670],[470,654],[440,660]], 5, 0x4c7db4);
  trazo(430,664,500,652,4,7,0x2d5180); trazo(452,616,446,652,2,7,0x2d5180); trazo(478,620,484,650,2,7,0x2d5180);
  trazo(442,680,460,684,4,6,INK); trazo(468,682,488,674,4,6,INK); trazo(464,684,462,700,3,6,INK);
  trazo(446,690,459,691,3,6,0xd8d4c8); trazo(470,689,484,686,3,6,0xd8d4c8);
  // right man
  fig([[495,770],[545,778],[598,776],[620,848],[560,846],[502,830]], 2, 0x4c6a58);
  poly([[540,783],[590,783],[602,835],[572,850],[545,846]], 4, 0x86433d);
  fig([[510,752],[530,772],[580,770],[580,784],[545,790],[514,778]], 4, 0xc6c0ae);
  for (let i = 0; i < 7; i++) trazo(520+i*9, 768+i*1.2, 521+i*9, 784+i*0.4, 1.6, 6, 0x5b5850);
  fig([[500,712],[516,708],[518,738],[504,742]], 3, 0xb9a386);
  fig([[518,690],[550,680],[585,690],[589,740],[575,773],[545,780],[522,765],[512,725]], 5, 0xc0ab8c);
  fig([[508,706],[512,665],[535,645],[575,655],[609,680],[608,699],[580,692],[545,684]], 6, 0xa88e65);
  trazo(516,690,600,688,2.5,8,0x5d4a30); trazo(540,648,536,682,2,8,0x5d4a30);
  trazo(530,703,549,697,4,7,INK); trazo(562,698,582,703,4,7,INK);
  poly([[534,709],[546,706],[549,713],[537,716]], 7, 0xe0dccf);
  poly([[564,707],[577,708],[576,715],[564,714]], 7, 0xe0dccf);
  trazo(541,707,542,714,3,8,INK); trazo(570,708,570,714,3,8,INK);
  trazo(556,712,560,730,3,7,0x776046); trazo(548,731,563,731,3,7,0x776046);
  poly([[544,741],[575,739],[570,753],[554,756]], 7, INK);
  trazo(550,744,570,743,3,8,0xe2ded0);
  // microphone, sleeve and hands
  fig([[590,785],[610,780],[626,822],[608,828]], 4, 0xc3bdab);
  fig([[625,770],[652,768],[657,806],[636,816]], 4, 0xb5a58d);
  fig([[665,772],[684,770],[684,812],[668,818]], 4, 0xaa9f8c);
  for (let i = 0; i < 3; i++) { trazo(630,780+i*10,654,777+i*10,2,6,INK); trazo(667,782+i*10,683,780+i*10,2,6,INK); }
  fig([[600,758],[621,752],[655,838],[630,845]], 5, 0x90958f);
  fig([[598,738],[608,725],[618,735],[623,753],[602,762]], 6, 0xc8c6ba);
  trazo(601,762,623,755,5,8,0x9b3f39);

  // broken masonry at the right end of the wall
  for (let i = 0; i < 8; i++) {
    const y = 1.35+i*0.35, w = 0.28+((i*7)%4)*0.13;
    caja(X1-w, X1, y, y+0.3, -0.05-(i%2)*0.02, 0.02, 'ladrillo', i%2 ? 0x967e64 : 0x80705d);
  }

  // Left and right side walls: worn lower render
  pano('izq', 0.1, 19.8, 0, 0.8, X0-0.012, 'concreto', 0x7f786a);
  pano('der', 0.1, 14.9, 0, 0.8, X1+0.012, 'concreto', 0x7f786a);
  for (let i = 0; i < 5; i++) {
    caja(X0-0.04, X0, 0, 3.9, 1+i*4.4, 1.25+i*4.4, 'concreto', 0x8a8375);
  }

  // ---------- TARPAULIN SHELTER ON THE ROOF ----------
  const zt0 = 0.45, zt1 = 6.6, rx = 9.3, ry = 5.4, ex = 17.5, ey = 4.3, ly = 4.4, lx = 5.55;
  corr([lx,ly,zt0],[lx,ly,zt1],[rx,ry,zt0],[rx,ry,zt1], 14, 0.05, 0xb3aa99, 0xa1998a, 'liso');
  corr([rx,ry,zt0],[rx,ry,zt1],[ex,ey,zt0],[ex,ey,zt1], 14, 0.05, 0x989082, 0x867f73, 'liso');
  cuad([lx,3.9,zt0],[lx,3.9,zt1],[lx,ly+0.03,zt1],[lx,ly+0.03,zt0],'liso',0xaaa18f);
  cuad([ex,3.9,zt0],[ex,3.9,zt1],[ex,ey+0.03,zt1],[ex,ey+0.03,zt0],'liso',0x7d766a);
  for (const z of [1.15, zt1-0.02]) {
    cuad([lx,3.9,z],[rx,3.9,z],[rx,ry,z],[lx,ly,z],'liso',0x35332e);
    cuad([rx,3.9,z],[ex,3.9,z],[ex,ey,z],[rx,ry,z],'liso',0x35332e);
  }
  // dark glazing deep in the shelter opening; the mural wall itself is blank
  const roofY = x => x < rx ? ly+(ry-ly)*(x-lx)/(rx-lx) : ry+(ey-ry)*(x-rx)/(ex-rx);
  for (let i = 0; i < 8; i++) {
    const a = 6.6+i*1.12, b = a+1.04;
    const y1 = Math.min(roofY(a), roofY(b))-0.1;
    ventana('frente', a, b, 3.95, y1, 1.13, {vidrio: 0x3a4648, marco: 0x5c5346, grosor: 0.05});
  }
  // timber edges of the tarpaulin
  cuad([lx,ly-0.08,zt0-0.01],[rx,ry-0.08,zt0-0.01],[rx,ry+0.04,zt0-0.01],[lx,ly+0.04,zt0-0.01],'liso',0x6e604c);
  cuad([rx,ry-0.08,zt0-0.01],[ex,ey-0.08,zt0-0.01],[ex,ey+0.04,zt0-0.01],[rx,ry+0.04,zt0-0.01],'liso',0x6e604c);
  caja(rx-0.05, rx+0.05, 3.9, ry, zt0, zt0+0.1, 'liso', 0x5f523f);
  // posts and leaning beam
  caja(12.46, 12.55, 3.9, 5.7, 0.3, 0.39, 'metal', 0x5b5a50);
  caja(13.15, 13.23, 3.9, 5.8, 0.3, 0.38, 'metal', 0x4f8f88);
  {
    const a = 9.9, b = 13.2, y0 = 5.2, y1 = 5.72, h = 0.12, z0 = 0.27, z1 = 0.46;
    cuad([a,y0,z0],[b,y1,z0],[b,y1+h,z0],[a,y0+h,z0],'liso',0x5a4d3f);
    cuad([a,y0,z1],[b,y1,z1],[b,y1+h,z1],[a,y0+h,z1],'liso',0x5a4d3f);
    cuad([a,y0+h,z0],[b,y1+h,z0],[b,y1+h,z1],[a,y0+h,z1],'liso',0x6b5d4c);
    cuad([a,y0,z0],[b,y1,z0],[b,y1,z1],[a,y0,z1],'liso',0x453b30);
    caja(a, a+0.09, 3.9, y0+0.08, z0+0.03, z1-0.03, 'liso', 0x5a4d3f);
  }

  // ---------- REAR ROOF OF MAIN BLOCK ----------
  const zr = 13.4, yr = 4.8;
  corr([X0,3.92,7],[X1,3.92,7],[X0,yr,zr],[X1,yr,zr], 56, 0.06, 0x8f8b82, 0x77736b, 'concreto');
  corr([X0,3.92,19.9],[X1,3.92,19.9],[X0,yr,zr],[X1,yr,zr], 56, 0.06, 0x8f8b82, 0x77736b, 'concreto');
  for (const x of [X0+0.01, X1-0.01])
    cuad([x,3.88,7],[x,3.88,19.9],[x,yr,zr],[x,(3.88+yr)/2,(7+zr)/2],'ladrillo',0x9a7759);
  caja(X0, X1, yr, yr+0.1, zr-0.12, zr+0.12, 'concreto', 0x858077);
  for (let i = 0; i < 3; i++)
    ventana('fondo', 11+i*2.3, 12.3+i*2.3, 1.7, 2.8, 19.95, {vidrio: 0x53636a, marco: 0x5a5248, nx: 2, ny: 1, saliente: 0.03});

  // ---------- BACK-LEFT SHED ----------
  const bx0 = 0.08, bx1 = 9.8, bz0 = 20.2, bz1 = 29.9;
  caja(bx0, bx1, 0, 2.8, bz0, bz1, 'ladrillo', 0xa58260);
  caja(5.6, 9.7, 0, 2.8, 19.9, 20.25, 'ladrillo', 0xa58260);
  cuad([bx0,2.8,bz1],[bx1,2.8,bz1],[bx1,3.9,bz1],[bx0,3.9,bz1],'ladrillo',0xa58260);
  for (const x of [bx0, bx1])
    cuad([x,2.8,bz0],[x,2.8,bz1],[x,3.9,bz1],[x,3.35,(bz0+bz1)/2],'ladrillo',0xa58260);
  corr([bx0,2.82,bz0-0.05],[bx1,2.82,bz0-0.05],[bx0,3.92,bz1],[bx1,3.92,bz1], 48, 0.06, 0x98938a, 0x7b766e, 'concreto');
  pano('frente', bx0, 5.4, 1.15, 2.75, bz0-0.012, 'liso', 0xb9b5a8);
  for (let i = 0; i < 7; i++) {
    const a = 0.3+i*0.42, z = bz0-0.025;
    cuad([a,1.3,z],[a+0.1,1.3,z],[a+0.32,1.62,z],[a+0.22,1.62,z],'liso',0x3f4142);
    pano('frente', a, a+0.09, 1.3, 1.7, z, 'liso', 0x3f4142);
  }
  ventana('frente', 0.6, 2.1, 1.8, 2.6, bz0-0.01, {vidrio: 0x55666c, marco: 0x63594b, nx: 3, ny: 1, saliente: 0.04});
  ventana('frente', 2.7, 4.2, 1.8, 2.6, bz0-0.01, {vidrio: 0x55666c, marco: 0x63594b, nx: 3, ny: 1, saliente: 0.04});
  for (let i = 0; i < 3; i++)
    ventana('fondo', 1.2+i*2.9, 2.8+i*2.9, 1.5, 2.5, bz1, {vidrio: 0x55666c, marco: 0x63594b, nx: 2, ny: 1, saliente: 0.04});

  // ---------- LINK VOLUME ----------
  caja(18.02, 19.9, 0, 2.9, 15.15, 19.15, 'ladrillo', 0x9d7a5b);
  caja(18.02, 19.9, 2.9, 3, 15.12, 19.15, 'concreto', 0x7f7a71);
  caja(18.4, 19.4, 0, 2.15, 15.1, 15.2, 'metal', 0x6f7774);

  // ---------- OBLIQUE SHED ON THE RIGHT (brick, corrugated roof) ----------
  const wx0 = 19.9, wx1 = 30.03;
  const zf = x => 16.42-0.369*(x-19.9);
  const zb = x => 19.92-0.372*(x-18);
  const F = (x, y, d) => [x, y, zf(x)-d];
  const B = (x, y) => [x, y, zb(x)];
  const fr = (a, b, y0, y1, d, mat, col) => cuad(F(a,y0,d), F(b,y0,d), F(b,y1,d), F(a,y1,d), mat, col);
  fr(wx0, wx1, 0, 2.95, 0, 'ladrillo', 0xa67d5e);
  cuad(B(wx0,0), B(wx1,0), B(wx1,3.9), B(wx0,3.9), 'ladrillo', 0x9d7a5b);
  for (const x of [wx0, wx1]) cuad(F(x,0,0), B(x,0), B(x,3.9), F(x,2.95,0), 'ladrillo', 0xa07a5a);
  corr(F(wx0,2.96,0.05), F(wx1,2.96,0.05), B(wx0,3.92), B(wx1,3.92), 50, 0.06, 0x9a958b, 0x7a756d, 'concreto');
  // blue lettered mural wall
  fr(20.05, 25.3, 0, 2.4, 0.012, 'liso', 0x294b80);
  fr(20.05, 25.3, 0, 0.22, 0.02, 'concreto', 0x7c7365);
  fr(20.8, 22.35, 0.4, 2.25, 0.022, 'liso', 0x17191f);
  fr(21.2, 21.55, 0.65, 2.0, 0.032, 'liso', 0xcfc6ae);
  fr(22.35, 22.95, 1.25, 1.65, 0.022, 'liso', 0x17191f);
  fr(22.45, 22.85, 1.36, 1.54, 0.032, 'liso', 0xcfc6ae);
  fr(23.05, 23.5, 0.35, 2.3, 0.022, 'liso', 0x17191f);
  cuad(F(23.5,1.15,0.024),F(23.5,1.6,0.024),F(24.5,2.3,0.024),F(25,2.3,0.024),'liso',0x17191f);
  cuad(F(23.7,1.5,0.026),F(24.1,1.65,0.026),F(25,0.35,0.026),F(24.45,0.35,0.026),'liso',0x17191f);
  cuad(F(24.6,1.3,0.028),F(25.28,2.0,0.028),F(25.28,1.3,0.028),F(25.28,0.6,0.028),'liso',0xcfc6ae);
  const rayo = [[20.1,1.9],[20.4,1.55],[20.3,1.2],[20.65,0.8],[21.1,0.5],[21.8,0.55],[22.3,0.35],[22.9,0.5],[23.2,1.1],[23.7,1.4],[24.1,1.95],[24.7,2.15]];
  for (let i = 0; i < rayo.length-1; i++) {
    const p = rayo[i], q = rayo[i+1];
    cuad(F(p[0],p[1],0.038),F(q[0],q[1],0.038),F(q[0],q[1]+0.06,0.038),F(p[0],p[1]+0.06,0.038),'liso',0xa9bfd6);
  }
  // pale red gate jamb, sheet and mesh gate
  fr(25.3, 25.5, 0, 2.55, 0.03, 'liso', 0xa66a62);
  fr(25.65, 29.4, 0.08, 2.25, 0.015, 'metal', 0x8f9d9d);
  for (let i = 0; i <= 4; i++) {
    const a = 25.65+i*0.92;
    fr(a, a+0.07, 0, 2.35, 0.045, 'metal', 0x594b41);
  }
  for (const y of [0.08, 1.15, 2.25]) fr(25.65, 29.4, y, y+0.07, 0.04, 'metal', 0x594b41);
  for (let i = 0; i < 28; i++) fr(25.75+i*0.13, 25.765+i*0.13, 0.1, 2.25, 0.03, 'metal', 0x6d706b);
  cuad(F(26.7,0.75,0.034),F(26.9,1.05,0.034),F(28.4,0.4,0.034),F(28.2,0.12,0.034),'liso',0x80603f);
  // small clerestory panes under the eave
  for (let i = 0; i < 6; i++) {
    const a = 20.4+i*1.55;
    fr(a-0.05, a+1.05, 2.46, 2.88, 0.02, 'metal', 0x65594b);
    fr(a, a+1, 2.5, 2.84, 0.035, 'vidrio', 0x5a6c72);
  }
}
