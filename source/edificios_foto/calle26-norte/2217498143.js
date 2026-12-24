export const medidas = { ancho: 11.3, fondo: 21.8, alto: 12.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const WHITE = 0xd6d7d6, WHITE2 = 0xc6c8c8, BLUE = 0x24409a, DBLUE = 0x1c3276;
  const DARK = 0x24262a, GREY = 0x8f9294, FRAME = 0x4a3a32, GLASS = 0x5b4c45;

  // Oblique facade line, and depth d measured behind it
  const zf = x => 0.9 - 0.9 * x / 11.3;
  const P = (x, y, d) => [x, y, zf(x) + d];
  const xl = z => (z - 0.9) * 6.6 / 19.9 + 0.03; // left party line
  const xr = z => 11.27 - 0.5 * z / 21.8;        // right party line

  // Box parallel to the oblique facade
  function ob(x0, x1, y0, y1, d0, d1, m, c){
    cuad(P(x0,y0,d0), P(x1,y0,d0), P(x1,y1,d0), P(x0,y1,d0), m, c);
    cuad(P(x0,y1,d0), P(x1,y1,d0), P(x1,y1,d1), P(x0,y1,d1), m, c);
    cuad(P(x0,y0,d0), P(x1,y0,d0), P(x1,y0,d1), P(x0,y0,d1), m, c);
    cuad(P(x0,y0,d0), P(x0,y0,d1), P(x0,y1,d1), P(x0,y1,d0), m, c);
    cuad(P(x1,y0,d0), P(x1,y0,d1), P(x1,y1,d1), P(x1,y1,d0), m, c);
  }
  function face(x0, x1, y0, y1, d, m, c){
    cuad(P(x0,y0,d), P(x1,y0,d), P(x1,y1,d), P(x0,y1,d), m, c);
  }
  // Window parallel to the oblique facade; d is the wall plane
  function win(x0, x1, y0, y1, d, nx, glass, frame, transom){
    const g = 0.06, a = d - 0.06, b = d + 0.02;
    face(x0, x1, y0, y1, d - 0.02, 'vidrio', glass);
    ob(x0, x1, y0, y0 + g, a, b, 'metal', frame);
    ob(x0, x1, y1 - g, y1, a, b, 'metal', frame);
    for (let i = 0; i <= nx; i++){
      const x = x0 + (x1 - x0 - g) * i / nx;
      ob(x, x + g, y0 + g, y1 - g, a, b, 'metal', frame);
    }
    if (transom) ob(x0, x1, transom, transom + 0.05, a, b, 'metal', frame);
  }
  // Prism over a four-sided plan
  function prism(q, y0, y1, m, c, roof){
    for (let i = 0; i < 4; i++){
      const a = q[i], b = q[(i + 1) % 4];
      cuad([a[0],y0,a[1]], [b[0],y0,b[1]], [b[0],y1,b[1]], [a[0],y1,a[1]], m, c);
    }
    cuad([q[0][0],y1,q[0][1]], [q[1][0],y1,q[1][1]], [q[2][0],y1,q[2][1]], [q[3][0],y1,q[3][1]], 'concreto', roof);
  }
  function plan(d, zb){
    const x0 = xl(0.9 + d), x1 = 11.25;
    return [[x0, zf(x0) + d], [x1, zf(x1) + d], [xr(zb), zb], [xl(zb), zb]];
  }
  function stroke(xa, ya, xb, yb, w, d, c){
    const dx = xb - xa, dy = yb - ya, l = Math.sqrt(dx*dx + dy*dy) || 1;
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad(P(xa+nx,ya+ny,d), P(xb+nx,yb+ny,d), P(xb-nx,yb-ny,d), P(xa-nx,ya-ny,d), 'liso', c);
  }
  function poly(pts, w, d, c){
    for (let i = 0; i < pts.length - 1; i++) stroke(pts[i][0], pts[i][1], pts[i+1][0], pts[i+1][1], w, d, c);
  }

  // ---------- Massing ----------
  caja(4.5, 10.85, 0, 8.4, 1.6, 13.9, 'liso', WHITE2);
  prism(plan(0.6, 14), 0, 2.95, 'liso', WHITE2, GREY);
  prism(plan(0.08, 14), 2.95, 6.0, 'liso', WHITE, GREY);
  prism(plan(0.1, 14), 6.0, 8.45, 'liso', WHITE, GREY);
  // underside of the projecting upper floors
  cuad(P(0.05,2.95,0.08), P(11.25,2.95,0.08), P(11.25,2.95,0.65), P(0.15,2.95,0.65), 'liso', WHITE2);
  // lower rear volumes
  prism([[xl(14),14],[xr(14),14],[xr(20),20],[xl(20),20]], 0, 5.9, 'liso', WHITE2, GREY);
  caja(8.8, 10.75, 0, 2.9, 19.9, 21.75, 'liso', WHITE2);

  // ---------- Ground floor ----------
  const G = 0.33, B = 0.62;
  ob(0.14, 0.55, 0, 2.95, G - 0.06, B, 'liso', BLUE);
  const piers = [[0.55,1.15],[3.75,4.5],[5.5,5.7],[6.85,7.35],[9.95,11.25]];
  for (const p of piers) ob(p[0], p[1], 0, 2.95, G, B, 'liso', WHITE);
  ob(1.15, 3.75, 2.72, 2.95, G, B, 'liso', WHITE);
  ob(4.5, 6.85, 2.5, 2.95, G, B, 'liso', WHITE);
  ob(7.35, 9.95, 2.5, 2.95, G, B, 'liso', WHITE);
  // grey plinth
  for (const p of piers) ob(p[0], p[1], 0, 0.22, G - 0.03, B, 'concreto', 0x85868a);

  // roller shutters
  function shutter(x0, x1, y1, c, c2){
    face(x0, x1, 0, y1, 0.55, 'metal', c);
    const n = 13;
    for (let i = 1; i < n; i++) face(x0, x1, y1*i/n, y1*i/n + 0.025, 0.542, 'metal', c2);
    ob(x0, x0 + 0.06, 0, y1, 0.48, B, 'metal', c2);
    ob(x1 - 0.06, x1, 0, y1, 0.48, B, 'metal', c2);
  }
  shutter(1.15, 3.75, 2.72, DARK, 0x3a3c41);
  shutter(7.35, 9.95, 2.5, 0x2a302d, 0x414843);

  // lettering above the left shutter
  const zs = zf(3.75) + G - 0.04;
  caja(1.15, 3.75, 2.43, 2.7, zs, zf(1.15) + B, 'liso', DARK);
  aviso('frente', 1.2, 3.7, 2.45, 2.68, zs - 0.015, 'PUBLICIDAD EMPRESARIAL', {fondo: 0x24262a, tinta: 0xd8d8d8});

  // white graffiti, left shutter
  const W = 0xd5d8da, gd = 0.53;
  poly([[2.0,1.95],[1.5,2.1],[1.35,1.7],[1.85,1.4],[1.8,0.95],[1.35,0.8]], 0.09, gd, W);
  poly([[2.1,1.5],[1.75,1.75],[1.7,1.55],[2.0,1.25],[2.0,0.7],[1.45,0.55],[1.25,0.95],[1.55,1.15]], 0.06, gd, W);
  poly([[2.15,0.8],[2.15,2.0],[2.65,2.05],[2.65,1.75],[2.35,1.7],[2.35,1.45],[2.6,1.4],[2.6,1.15],[2.35,1.1],[2.35,0.9],[2.7,0.85],[2.65,0.6],[2.15,0.8]], 0.07, gd, W);
  poly([[2.8,0.7],[2.8,2.05],[3.3,2.1],[3.5,1.75],[3.25,1.4],[3.6,0.75],[3.3,0.65],[3.05,1.2],[3.0,0.65],[2.8,0.7]], 0.07, gd, W);
  poly([[2.98,1.5],[2.98,1.85],[3.25,1.8],[2.98,1.5]], 0.05, gd, W);
  poly([[1.3,0.45],[1.9,0.3],[2.2,0.5],[2.7,0.28],[3.1,0.48],[3.6,0.35]], 0.05, gd, W);

  // green graffiti, right shutter
  const GR = 0x5b9147, LG = 0xb5d3a0;
  face(7.65, 9.65, 0.75, 1.95, 0.535, 'liso', GR);
  face(7.85, 9.45, 0.55, 2.12, 0.533, 'liso', GR);
  poly([[8.15,1.9],[7.75,1.8],[7.7,0.9],[8.15,0.8],[8.15,1.3],[7.95,1.3]], 0.05, gd - 0.01, LG);
  poly([[8.3,0.8],[8.3,1.95],[8.7,1.9],[8.75,1.5],[8.35,1.35],[8.8,0.75]], 0.05, gd - 0.01, LG);
  poly([[8.9,0.75],[9.05,1.95],[9.25,0.8]], 0.05, gd - 0.01, LG);
  poly([[9.3,1.95],[9.4,1.4],[9.6,1.9],[9.4,1.4],[9.4,0.75]], 0.05, gd - 0.01, LG);
  poly([[7.65,0.75],[7.55,1.5],[7.8,2.1],[8.8,2.2],[9.6,2.05],[9.75,1.2],[9.5,0.6],[8.4,0.5],[7.65,0.75]], 0.05, gd - 0.01, 0x15201a);

  // dark entrance gate
  face(4.5, 5.5, 0, 2.5, 0.56, 'metal', 0x211d1e);
  for (let i = 0; i <= 6; i++) ob(4.5 + i*0.16, 4.54 + i*0.16, 0, 2.5, 0.5, 0.57, 'metal', 0x35302f);
  ob(4.5, 5.5, 1.15, 1.22, 0.49, 0.57, 'metal', 0x35302f);

  // blue door with dark panel and pale swirl
  face(5.7, 6.85, 0, 2.5, 0.55, 'metal', DBLUE);
  face(5.93, 6.62, 0.75, 2.2, 0.535, 'vidrio', 0x2b3340);
  ob(5.7, 5.85, 0, 2.5, 0.45, 0.57, 'metal', BLUE);
  ob(6.7, 6.85, 0, 2.5, 0.45, 0.57, 'metal', BLUE);
  ob(5.85, 6.7, 2.35, 2.5, 0.45, 0.57, 'metal', BLUE);
  poly([[6.1,1.9],[6.4,1.85],[6.45,1.6],[6.2,1.5],[6.1,1.2],[6.3,1.0],[6.5,1.15],[6.4,1.35],[6.28,1.22]], 0.05, 0.52, 0x79b5d4);
  poly([[6.0,0.55],[6.25,0.35],[6.5,0.5],[6.4,0.65]], 0.05, 0.53, 0x79b5d4);

  // white canopy over the entrances
  ob(4.0, 7.3, 2.62, 2.84, -0.25, 0.4, 'liso', 0xe0e1e0);

  // notices, meter and tags on the piers
  ob(0.68, 1.02, 1.3, 2.25, G - 0.03, G + 0.02, 'liso', 0xb9b7a9);
  poly([[0.6,0.95],[0.68,1.12],[0.74,0.95],[0.82,1.1],[0.9,0.95],[0.97,1.1],[1.1,1.0]], 0.035, G - 0.02, 0xc23a37);
  ob(4.08, 4.42, 1.2, 2.3, G - 0.04, G + 0.02, 'liso', 0xe2e4e0);
  poly([[4.15,1.75],[4.3,1.9],[4.2,1.6],[4.36,1.7]], 0.03, G - 0.055, 0x7fb648);
  poly([[3.84,1.6],[3.96,1.72],[3.86,1.5],[3.98,1.55]], 0.025, G - 0.02, 0x33343a);
  ob(10.2, 10.85, 1.05, 2.1, G - 0.05, G + 0.02, 'metal', 0x53555b);
  ob(10.26, 10.79, 1.55, 1.6, G - 0.065, G, 'metal', 0x85878b);
  ob(10.5, 10.54, 1.1, 2.05, G - 0.065, G, 'metal', 0x85878b);

  // ---------- Second floor: blue frame, three bays ----------
  const F0 = -0.08, F1 = 0.12;
  ob(0.03, 11.25, 2.9, 3.2, F0, F1, 'liso', BLUE);
  ob(0.03, 11.25, 5.75, 6.02, F0, F1, 'liso', BLUE);
  for (const c of [[0.03,0.36],[4.32,4.54],[6.82,7.04],[11.0,11.25]])
    ob(c[0], c[1], 3.2, 5.75, F0, F1, 'liso', BLUE);
  // white surround of the left bay
  ob(0.36, 0.52, 3.2, 5.75, -0.04, F1, 'liso', WHITE);
  ob(4.18, 4.32, 3.2, 5.75, -0.04, F1, 'liso', WHITE);
  win(0.52, 4.18, 4.36, 5.68, 0.06, 4, GLASS, FRAME, 0);
  win(4.6, 6.76, 4.3, 5.68, 0.06, 2, GLASS, FRAME, 0);
  win(7.1, 10.95, 4.3, 5.68, 0.06, 4, GLASS, FRAME, 0);
  // sills
  ob(0.52, 4.18, 4.27, 4.36, -0.06, F1, 'liso', WHITE);
  ob(4.54, 6.82, 4.21, 4.3, -0.03, F1, 'liso', WHITE);
  ob(7.04, 11.0, 4.21, 4.3, -0.03, F1, 'liso', WHITE);

  // SERVICOPY banner
  const zb = zf(4.15) - 0.08;
  caja(0.6, 4.15, 3.28, 4.24, zb, zf(0.6) + 0.1, 'liso', 0x39506a);
  aviso('frente', 1.75, 3.5, 3.62, 4.16, zb - 0.02, 'SERVICOPY', {fondo: 0x39506a, tinta: 0xf2f2f2});
  aviso('frente', 1.75, 3.5, 3.36, 3.6, zb - 0.02, 'PUBLICIDAD EMPRESARIAL', {fondo: 0x39506a, tinta: 0xdfe6ec});
  for (let i = 0; i < 6; i++)
    pano('frente', 0.72, 1.2 + (i % 3) * 0.12, 3.5 + i*0.11, 3.54 + i*0.11, zb - 0.02, 'liso', 0xd9e0e6);
  pano('frente', 3.5, 4.15, 3.28, 4.24, zb - 0.012, 'liso', 0xa9bccb);
  pano('frente', 3.66, 3.98, 3.72, 4.04, zb - 0.02, 'liso', 0xe8c84a);
  cuad([1.52,3.9,zb-0.02], [1.74,4.06,zb-0.02], [1.68,3.9,zb-0.02], [1.74,3.74,zb-0.02], 'liso', 0xe9a53a);
  const cmy = [0x35a9d6, 0xd6468f, 0xe5cf3e, 0x222428];
  for (let i = 0; i < 4; i++)
    pano('frente', 2.6 + i*0.21, 2.81 + i*0.21, 3.595, 3.635, zb - 0.03, 'liso', cmy[i]);

  // right bay signs
  ob(7.75, 9.5, 3.4, 4.12, -0.08, F1, 'liso', 0xc9c6c0);
  face(8.15, 9.2, 3.84, 3.9, -0.09, 'liso', 0x77727a);
  face(8.0, 9.3, 3.66, 3.7, -0.09, 'liso', 0x8b868c);
  face(8.3, 9.0, 3.52, 3.56, -0.09, 'liso', 0x8b868c);
  ob(9.55, 10.85, 3.4, 4.12, -0.1, F1, 'liso', 0x6b2d5c);
  face(9.7, 10.65, 3.86, 3.93, -0.11, 'liso', 0xdccbd8);
  for (let i = 0; i < 3; i++) face(9.95 + i*0.24, 10.12 + i*0.24, 3.52, 3.7, -0.11, 'liso', 0xdccbd8);
  ob(7.2, 7.6, 3.62, 3.72, -0.12, F1, 'metal', 0x2d2e31);

  // ---------- Third floor ----------
  const CUR = 0x9da19f, WF = 0xd9dad6;
  win(0.95, 3.5, 6.85, 8.0, 0.1, 4, CUR, WF, 7.6);
  win(4.1, 6.35, 6.85, 8.0, 0.1, 4, 0x858b8d, WF, 7.6);
  win(7.95, 10.4, 6.85, 8.0, 0.1, 4, CUR, WF, 7.6);
  for (const s of [[0.88,3.57],[4.03,6.42],[7.88,10.47]])
    ob(s[0], s[1], 6.77, 6.85, 0, 0.12, 'liso', WHITE2);
  // blue band and coping
  ob(0.04, 11.25, 8.18, 8.45, 0.0, 0.3, 'liso', BLUE);
  ob(0.04, 11.25, 8.45, 8.6, -0.04, 0.3, 'concreto', 0xa7a9aa);

  // low parapets along the other edges
  function parapet(a, b, y0, y1, c){
    cuad([a[0],y0,a[1]], [b[0],y0,b[1]], [b[0],y1,b[1]], [a[0],y1,a[1]], 'liso', c);
  }
  parapet([xl(1.0), 1.0], [xl(14), 14], 8.4, 8.6, WHITE2);
  parapet([11.25, 0.1], [xr(14), 14], 8.4, 8.6, WHITE2);
  caja(xl(14), xr(14), 8.4, 8.6, 13.85, 14, 'liso', WHITE2);

  // ---------- Set-back blue rooftop room ----------
  const rf = [[xl(6),6],[xr(6),6],[xr(13),13],[xl(13),13]];
  prism(rf, 8.4, 9.75, 'liso', 0xb9bdc2, GREY);
  prism(rf, 9.75, 10.85, 'liso', BLUE, 0x77796c);
  caja(xl(6), xr(6), 9.75, 10.85, 5.75, 6.05, 'liso', BLUE);
  ventana('frente', 2.6, 5.4, 8.85, 9.6, 6, {vidrio: 0x59636b, marco: WF, nx: 4});
  ventana('frente', 6.6, 9.8, 8.85, 9.6, 6, {vidrio: 0x59636b, marco: WF, nx: 4});
  // corrugated sheet roof and its ribbed edge
  cuad([xl(6),10.95,5.65], [xr(6),10.95,5.65], [xr(13),10.85,13], [xl(13),10.85,13], 'metal', 0x77796c);
  caja(xl(6), xr(6), 10.83, 10.95, 5.65, 6.05, 'metal', 0x7f8160);
  for (let i = 0; i < 30; i++){
    const x = xl(6) + 0.05 + i * 0.305;
    caja(x, x + 0.13, 10.93, 11.0, 5.62, 6.1, 'metal', 0x8a8c68);
  }
  // antenna
  caja(2.2, 2.25, 10.8, 12.2, 6.2, 6.25, 'metal', 0x6d7073);
  for (let i = 0; i < 4; i++) caja(1.95, 2.5, 11.45 + i*0.2, 11.48 + i*0.2, 6.2, 6.24, 'metal', 0x6d7073);

  // ---------- Rear ----------
  ventana('fondo', 5.2, 7.2, 6.9, 8.0, 14, {vidrio: 0x7d8588, marco: WF, nx: 3});
  ventana('fondo', 8.3, 10.3, 6.9, 8.0, 14, {vidrio: 0x7d8588, marco: WF, nx: 3});
  ventana('fondo', 6.8, 8.3, 3.9, 5.1, 20, {vidrio: 0x7d8588, marco: WF, nx: 2});
  ventana('fondo', 8.9, 10.4, 3.9, 5.1, 20, {vidrio: 0x7d8588, marco: WF, nx: 2});
  ventana('fondo', 6.8, 8.2, 1.1, 2.2, 20, {vidrio: 0x7d8588, marco: WF, nx: 2});
  pano('fondo', 9.3, 10.2, 0, 2.1, 21.765, 'metal', 0x4c5054);
}
