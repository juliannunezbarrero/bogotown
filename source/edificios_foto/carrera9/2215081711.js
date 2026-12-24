export const medidas = { ancho: 9.0, fondo: 20.9, alto: 5.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x9c8b6c, MURO2 = 0xa89878, OSC = 0x2b2622, MADERA = 0x4a3a2b;
  const PORTON = 0x4b4339, AMAR = 0xb89a2e, LAM = 0x8b8e8d, LADR = 0x9a5f45;
  // oblique street line and roof plane
  const zf = x => 1.3 * (1 - x / 9);
  const R = (x, z) => 4.85 - 0.116 * x + 0.02 * z;

  // box that follows the oblique facade
  function pr(xa, xb, y0, y1, o, t, m, c){
    const a = zf(xa) + o, b = zf(xb) + o;
    cuad([xa,y0,a],[xb,y0,b],[xb,y1,b],[xa,y1,a],m,c);
    cuad([xa,y0,a+t],[xb,y0,b+t],[xb,y1,b+t],[xa,y1,a+t],m,c);
    cuad([xa,y1,a],[xb,y1,b],[xb,y1,b+t],[xa,y1,a+t],m,c);
    cuad([xa,y0,a],[xb,y0,b],[xb,y0,b+t],[xa,y0,a+t],m,c);
    cuad([xa,y0,a],[xa,y0,a+t],[xa,y1,a+t],[xa,y1,a],m,c);
    cuad([xb,y0,b],[xb,y0,b+t],[xb,y1,b+t],[xb,y1,b],m,c);
  }

  // ---------- rendered street wall ----------
  pr(0, 6.4, 0, 2.9, 0, 0.2, 'concreto', MURO);
  pr(0, 6.4, 2.86, 2.93, -0.015, 0.23, 'concreto', MURO2);
  pr(0, 6.4, 0, 0.14, -0.012, 0.05, 'concreto', 0x7d705a);
  pr(6.2, 6.42, 0, 2.93, -0.03, 0.26, 'concreto', MURO2);
  // utility meter boxes
  pr(0.22, 0.46, 1.1, 1.65, -0.05, 0.08, 'metal', 0x8f8f88);
  pr(0.27, 0.41, 1.33, 1.57, -0.06, 0.03, 'liso', 0x3c3f40);
  pr(0.22, 0.5, 0.2, 0.55, -0.03, 0.06, 'metal', 0x9b9789);
  pr(0.27, 0.45, 0.4, 0.45, -0.04, 0.03, 'liso', 0x55524a);
  // small graffiti on the wall
  const trazo = (xa, ya, xb, yb, g, o, c) =>
    cuad([xa,ya,zf(xa)+o],[xb,yb,zf(xb)+o],[xb,yb+g,zf(xb)+o],[xa,ya+g,zf(xa)+o],'liso',c);
  trazo(5.12, 1.0, 5.24, 1.27, 0.06, -0.012, 0xd4d2cc);
  trazo(5.24, 1.27, 5.31, 0.98, 0.06, -0.012, 0xd4d2cc);
  trazo(5.1, 1.08, 5.42, 1.1, 0.05, -0.012, 0x4a4a4c);
  trazo(5.33, 1.0, 5.44, 1.16, 0.05, -0.012, 0xd4d2cc);

  // ---------- shed volume, recessed behind the wall ----------
  const zs = 2.2, ze = 14.7, xs = 6.4;
  const lado = (x, m, c) =>
    cuad([x,0,zs],[x,0,ze],[x,R(x,ze)-0.06,ze],[x,R(x,zs)-0.06,zs],m,c);
  lado(0, 'ladrillo', LADR);
  lado(xs, 'liso', 0x3b3129);
  cuad([0,0,zs],[xs,0,zs],[xs,R(xs,zs)-0.06,zs],[0,R(0,zs)-0.06,zs],'liso',OSC);
  cuad([0,0,ze],[xs,0,ze],[xs,R(xs,ze)-0.06,ze],[0,R(0,ze)-0.06,ze],'ladrillo',LADR);
  // party wall return between the street wall and the shed
  cuad([0,0,1.3],[0,0,zs],[0,R(0,zs)-0.06,zs],[0,R(0,1.3)-0.06,1.3],'ladrillo',LADR);

  // dark glazed openings under the roof and pale panel
  ventana('frente', 0.25, 2.0, 3.0, 4.42, zs, {vidrio:0x25292b, marco:0x3a332c, nx:2, ny:2, grosor:0.05});
  pano('frente', 2.05, 2.75, 2.7, 4.44, zs - 0.02, 'liso', 0xb9b8b2);
  ventana('frente', 2.85, 5.95, 3.0, 4.02, zs, {vidrio:0x25292b, marco:0x3a332c, nx:4, ny:1, grosor:0.05});

  // timber posts standing on the wall
  for (const [x, w, c] of [[0.06,0.1,MADERA],[3.3,0.12,0x8d7552],[6.2,0.12,MADERA]]) {
    const z = zf(x);
    caja(x, x + w, 2.8, R(x + w, z) - 0.04, z + 0.03, z + 0.15, 'liso', c);
  }
  // light grid in the left opening
  for (const x of [0.95, 1.8, 2.65]) {
    const z = zf(x);
    caja(x, x + 0.05, 2.85, R(x, z) - 0.04, z + 0.06, z + 0.11, 'metal', 0x352f2a);
  }
  pr(0.06, 2.75, 3.72, 3.77, 0.06, 0.05, 'metal', 0x352f2a);
  // timber slats at the right of the opening
  for (let i = 0; i < 24; i++) {
    const x = 2.78 + i * 0.142, z = zf(x);
    caja(x, x + 0.065, 2.85, R(x, z) - 0.04 - (i % 3) * 0.015, z + 0.08, z + 0.12, 'liso', i % 4 === 1 ? 0x5e4a36 : MADERA);
  }
  pr(2.75, 6.25, 3.5, 3.56, 0.12, 0.04, 'liso', 0x3a2e23);

  // ---------- corrugated roof, sloping down to the right ----------
  const n = 12, xr = 6.95, zb = 14.7;
  for (let i = 0; i < n; i++) {
    const a = xr * i / n, b = xr * (i + 1) / n;
    const za = zf(a) - 0.35, zc = zf(b) - 0.35;
    const col = [LAM, 0x7d807f, 0x969998, 0x84807a][(i * 3 + (i >> 2)) % 4];
    cuad([a,R(a,za),za],[b,R(b,zc),zc],[b,R(b,zb),zb],[a,R(a,zb),zb],'metal',col);
    cuad([a,R(a,za)-0.07,za],[b,R(b,zc)-0.07,zc],[b,R(b,zb)-0.07,zb],[a,R(a,zb)-0.07,zb],'metal',0x3d3833);
    cuad([a,R(a,za)-0.07,za],[b,R(b,zc)-0.07,zc],[b,R(b,zc),zc],[a,R(a,za),za],'metal',0x77787a);
    for (let k = 0; k < 3; k++) {
      const u = a + (b - a) * (k + 0.2) / 3, v = u + 0.06, zu = zf(u) - 0.34;
      cuad([u,R(u,zu)+0.02,zu],[v,R(v,zu)+0.02,zu],[v,R(v,zb)+0.02,zb],[u,R(u,zb)+0.02,zb],'metal',0xa0a3a2);
    }
  }
  for (const x of [0, xr])
    cuad([x,R(x,zf(x)-0.35)-0.07,zf(x)-0.35],[x,R(x,zb)-0.07,zb],[x,R(x,zb),zb],[x,R(x,zf(x)-0.35),zf(x)-0.35],'metal',0x66666a);
  cuad([0,R(0,zb)-0.07,zb],[xr,R(xr,zb)-0.07,zb],[xr,R(xr,zb),zb],[0,R(0,zb),zb],'metal',0x66666a);
  // beam under the front eave
  {
    const a = 0.02, b = 6.85, z0 = zf(a) + 0.03, z1 = zf(b) + 0.03;
    cuad([a,R(a,z0)-0.2,z0],[b,R(b,z1)-0.2,z1],[b,R(b,z1)-0.05,z1],[a,R(a,z0)-0.05,z0],'liso',MADERA);
  }

  // ---------- vehicle gate ----------
  const g0 = 6.48, g1 = 8.76;
  pr(g0, g1, 0.06, 2.7, 0.05, 0.06, 'metal', PORTON);
  for (let i = 0; i <= 14; i++) {
    const x = g0 + (g1 - g0 - 0.03) * i / 14;
    pr(x, x + 0.03, 0.06, 2.7, 0.03, 0.03, 'metal', i % 2 ? 0x3d362e : 0x585046);
  }
  for (const y of [0.06, 0.92, 1.8, 2.63]) pr(g0, g1, y, y + 0.07, 0.015, 0.05, 'metal', 0x3b342d);
  pr(7.6, 7.65, 0.06, 2.7, 0.01, 0.05, 'metal', 0x25211d);
  pr(7.7, 7.8, 1.2, 1.34, -0.005, 0.05, 'metal', 0x8a867c);
  // gate graffiti
  for (let i = 0; i < 5; i++) {
    const x = 6.85 + i * 0.12, u = 7.85 + i * 0.13;
    trazo(x, 1.2 + (i % 2) * 0.18, x + 0.12, 1.38 - (i % 2) * 0.18, 0.045, 0.024, 0xc9cbd0);
    trazo(u, 1.15 + (i % 2) * 0.25, u + 0.13, 1.4 - (i % 2) * 0.25, 0.045, 0.024, 0xc9cbd0);
  }
  // bars above the gate
  for (let i = 0; i <= 13; i++) {
    const x = g0 + (g1 - g0 - 0.035) * i / 13;
    pr(x, x + 0.035, 2.68, 3.62, 0.06, 0.035, 'metal', 0x3b3229);
  }
  pr(g0, g1, 3.15, 3.2, 0.055, 0.045, 'metal', 0x3b3229);
  // yellow frame and lattice beam
  pr(6.4, 6.48, 0, 3.85, 0.02, 0.1, 'metal', AMAR);
  pr(8.74, 8.82, 0, 3.85, 0.02, 0.1, 'metal', AMAR);
  pr(6.4, 8.82, 3.58, 3.63, 0.02, 0.1, 'metal', AMAR);
  pr(6.4, 8.82, 3.81, 3.86, 0.02, 0.1, 'metal', AMAR);
  for (let i = 0; i < 12; i++) {
    const a = 6.44 + i * 0.195, b = a + 0.195, s = i % 2;
    trazo(a, s ? 3.79 : 3.61, b, s ? 3.61 : 3.79, 0.035, 0.05, AMAR);
  }

  // ---------- lattice mast with PARQUEADERO banners ----------
  caja(8.68, 8.72, 0, 4.85, -0.1, -0.06, 'metal', 0x6b6558);
  caja(8.94, 8.98, 0, 4.85, -0.1, -0.06, 'metal', 0x6b6558);
  for (let i = 0; i < 16; i++) {
    const y = 0.02 + i * 0.3, s = i % 2;
    cuad([8.7,s?y+0.3:y,-0.08],[8.96,s?y:y+0.3,-0.08],[8.96,(s?y:y+0.3)+0.03,-0.08],[8.7,(s?y+0.3:y)+0.03,-0.08],'metal',0x6b6558);
  }
  caja(8.68, 8.98, 3.6, 3.66, -0.1, 0.12, 'metal', 0x6b6558);
  caja(8.68, 8.98, 0, 0.08, -0.12, 0.12, 'concreto', 0x86827a);
  caja(8.64, 8.99, 2.1, 4.41, -0.14, -0.1, 'liso', 0x9fd0a0);
  caja(8.3, 8.69, 2.0, 3.77, -0.12, -0.08, 'liso', 0xd98f7c);
  const txt = 'PARQUEADERO';
  for (let i = 0; i < 11; i++) {
    const h = 2.27 / 11, y = 4.39 - (i + 1) * h;
    aviso('frente', 8.66, 8.97, y, y + h, -0.15, txt[i], {fondo:0x9fd0a0, tinta:0x18301d});
    const k = 1.73 / 11, w = 3.75 - (i + 1) * k;
    aviso('frente', 8.33, 8.62, w, w + k, -0.13, txt[i], {fondo:0xd98f7c, tinta:0x3a1c18});
  }

  // ---------- driveway yard and boundary walls ----------
  cuad([6.4,0.03,zf(6.4)],[9,0.03,0],[9,0.03,5.7],[6.4,0.03,5.7],'concreto',0x77705f);
  caja(8.85, 9, 0, 2.9, 0.12, 5.7, 'concreto', MURO);
  caja(6.85, 9, 0, 2.9, 5.55, 5.7, 'ladrillo', LADR);
  caja(6.85, 7, 0, 2.9, 5.7, 14.7, 'ladrillo', LADR);
  caja(6.4, 7, 0, 2.9, 14.55, 14.7, 'ladrillo', LADR);
  techo(6.4, 6.85, 5.55, 14.55, 0.03, 'concreto', 0x77705f);
  // steel posts carrying the right edge of the roof
  for (const z of [5.6, 8.6, 11.6, 14.55])
    caja(6.86, 6.94, 0, R(6.94, z) - 0.05, z, z + 0.08, 'metal', 0x4a4038);

  // ---------- low rear annex ----------
  caja(0, 5, 0, 2.7, 14.7, 20.65, 'ladrillo', LADR);
  caja(0, 5, 2.55, 2.75, 14.72, 20.68, 'concreto', 0x8e887c);
  inclinado(0.05, 4.95, 3.05, 14.72, 2.78, 20.66, 'metal', LAM);
  for (const x of [0.05, 4.95])
    cuad([x,2.7,14.72],[x,2.7,20.66],[x,2.78,20.66],[x,3.05,14.72],'ladrillo',LADR);
  pano('fondo', 0.05, 4.95, 2.7, 2.78, 20.66, 'metal', 0x66666a);
  ventana('fondo', 0.9, 2.0, 1.1, 2.1, 20.65, {vidrio:0x39444a, marco:0x6a6a66, nx:2, saliente:0.04});
  ventana('fondo', 3.0, 4.1, 1.1, 2.1, 20.65, {vidrio:0x39444a, marco:0x6a6a66, nx:2, saliente:0.04});
}
