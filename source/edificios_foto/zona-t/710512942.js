export const medidas = { ancho: 9.7, fondo: 25.3, alto: 8.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x25262b, NEGRO2 = 0x17181b, BLANCO = 0xd2d3d3, MURO = 0xd9d9d5;
  const CREMA = 0xcfc4a8, CREMA2 = 0xb5aa8e, GRIS = 0xa4a6a8, AMAR = 0xe0a526;
  const BRONCE = 0x81714c, ORO = 0xa88f52, VID = 0x2b3439, TECHO = 0x85868a;

  // ---------- Main body, following the slanted left boundary ----------
  caja(0.8, 9.6, 0, 7.2, 2.0, 15, 'concreto', MURO);
  cuad([0.13,0,2.0],[0.79,0,15],[0.79,7.2,15],[0.13,7.2,2.0], 'concreto', 0xb9b9b5);
  cuad([0.13,7.2,2.0],[0.8,7.2,2.0],[0.8,7.2,15],[0.79,7.2,15], 'concreto', TECHO);
  techo(0.8, 9.4, 2.2, 14.8, 7.22, 'concreto', TECHO);
  // Lower rear volume
  caja(1.32, 9.6, 0, 5.2, 15, 25, 'concreto', 0xcfcfca);
  cuad([0.79,0,15],[1.31,0,25],[1.31,5.2,25],[0.79,5.2,15], 'concreto', 0xb9b9b5);
  cuad([0.79,5.2,15],[1.32,5.2,15],[1.32,5.2,25],[1.31,5.2,25], 'concreto', TECHO);
  techo(1.32, 9.4, 15, 24.8, 5.22, 'concreto', TECHO);
  // Parapets and dark copings
  caja(9.4, 9.6, 7.2, 7.7, 2.0, 9, 'concreto', MURO);
  caja(9.4, 9.6, 7.2, 7.5, 9, 15, 'concreto', MURO);
  caja(9.37, 9.63, 7.7, 7.76, 2.0, 9, 'liso', 0x55565a);
  caja(9.37, 9.63, 7.5, 7.56, 9, 15, 'liso', 0x55565a);
  caja(0.8, 9.4, 7.2, 7.5, 14.8, 15, 'concreto', MURO);
  caja(9.4, 9.6, 5.2, 5.5, 17.5, 25, 'concreto', MURO);
  caja(9.4, 9.6, 5.2, 5.75, 15, 17.5, 'ladrillo', 0xa8623f);
  caja(1.32, 9.4, 5.2, 5.5, 24.8, 25, 'concreto', MURO);
  // Rooftop skylights
  caja(3.6, 5.4, 7.2, 7.5, 6, 8.4, 'metal', 0x8c8f92);
  techo(3.7, 5.3, 6.1, 8.3, 7.52, 'vidrio', 0x71828a);
  caja(4.2, 6, 5.2, 5.5, 18, 20.4, 'metal', 0x8c8f92);
  techo(4.3, 5.9, 18.1, 20.3, 5.52, 'vidrio', 0x71828a);

  // ---------- Black pylons with a rounded front top edge ----------
  function remate(x0, x1, yb, yt, z0, z1){
    const r = 0.5, ym = yt - r - 0.1, n = 6;
    caja(x0, x1, yb, ym, z0, z1, 'liso', NEGRO);
    caja(x0, x1, ym, yt, z0 + r, z1, 'liso', NEGRO);
    cuad([x0,ym,z0],[x1,ym,z0],[x1,yt-r,z0],[x0,yt-r,z0], 'liso', NEGRO);
    for (let i = 0; i < n; i++){
      const a = i / n * Math.PI / 2, b = (i + 1) / n * Math.PI / 2;
      const za = z0 + r - r * Math.cos(a), ya = yt - r + r * Math.sin(a);
      const zb = z0 + r - r * Math.cos(b), y2 = yt - r + r * Math.sin(b);
      cuad([x0,ya,za],[x1,ya,za],[x1,y2,zb],[x0,y2,zb], 'liso', i > 3 ? 0x303137 : NEGRO);
      for (const x of [x0, x1])
        cuad([x,ym,za],[x,ym,zb],[x,y2,zb],[x,ya,za], 'liso', NEGRO);
    }
  }
  remate(0.12, 1.5, 0, 8.4, 0.08, 2.2);
  remate(3.5, 6.3, 3.6, 8.8, 0.2, 2.2);
  remate(8.8, 9.66, 0, 8.6, 0.32, 2.2);
  // Base of the central pylon around the entrance
  caja(3.5, 3.85, 0, 3.6, 0.2, 2.2, 'liso', NEGRO);
  caja(5.95, 6.3, 0, 3.6, 0.2, 2.2, 'liso', NEGRO);
  caja(3.85, 5.95, 0, 1.0, 0.2, 2.2, 'concreto', 0x55565a);
  // Ground-floor opening in the left pylon
  ventana('frente', 0.4, 1.3, 1.1, 3.2, 0.08, {vidrio: 0x35423c, marco: NEGRO2, ny: 2});

  // ---------- Entrance: bronze portal, recessed glazed doors ----------
  caja(3.82, 4.04, 1.0, 3.55, 0.08, 0.9, 'metal', BRONCE);
  caja(5.76, 5.98, 1.0, 3.55, 0.08, 0.9, 'metal', BRONCE);
  caja(3.82, 5.98, 3.33, 3.6, 0.08, 0.9, 'metal', BRONCE);
  cuad([4.04,3.05,0.1],[4.32,3.33,0.1],[4.04,3.33,0.1],[4.04,3.2,0.1], 'metal', BRONCE);
  cuad([5.76,3.05,0.1],[5.48,3.33,0.1],[5.76,3.33,0.1],[5.76,3.2,0.1], 'metal', BRONCE);
  caja(4.04, 5.76, 1.0, 3.33, 0.95, 1.2, 'liso', NEGRO2);
  ventana('frente', 4.06, 4.9, 1.02, 2.85, 0.95, {vidrio: VID, marco: 0x4a4334});
  ventana('frente', 4.9, 5.74, 1.02, 2.85, 0.95, {vidrio: 0x44544d, marco: 0x4a4334});
  ventana('frente', 4.06, 5.74, 2.85, 3.32, 0.95, {vidrio: VID, marco: 0x4a4334, nx: 2});
  aviso('frente', 4.98, 5.62, 2.2, 2.5, 0.87, 'EN VENTA', {fondo: 0xc6453c, tinta: 0xffffff});
  aviso('frente', 4.98, 5.62, 1.75, 2.2, 0.87, '310 3031317', {fondo: 0x2f479b, tinta: 0xffffff});

  // Steps, dark side walls and yellow handrails
  for (let i = 0; i < 5; i++)
    caja(3.9, 5.9, 0, 0.2 * (i + 1), -1.4 + i * 0.3, 0.2, 'concreto', i % 2 ? 0x77777a : 0x828285);
  for (const x of [3.72, 5.9]){
    for (let i = 0; i < 5; i++)
      caja(x, x + 0.18, 0, 0.3 + 0.2 * i, -1.4 + i * 0.32, i === 4 ? 0.2 : -1.08 + i * 0.32, 'liso', NEGRO2);
    const xm = x + 0.09;
    caja(xm - 0.03, xm + 0.03, 0.25, 1.15, -1.38, -1.32, 'metal', AMAR);
    caja(xm - 0.03, xm + 0.03, 0.6, 1.62, -0.7, -0.64, 'metal', AMAR);
    caja(xm - 0.03, xm + 0.03, 1.0, 2.08, 0.0, 0.06, 'metal', AMAR);
    for (const d of [0, -0.38]){
      inclinado(xm - 0.04, xm + 0.04, 1.15 + d, -1.38, 2.08 + d, 0.06, 'metal', AMAR);
      cuad([xm+0.04,1.07+d,-1.38],[xm+0.04,2.0+d,0.06],[xm+0.04,2.08+d,0.06],[xm+0.04,1.15+d,-1.38], 'metal', AMAR);
      cuad([xm-0.04,1.07+d,-1.38],[xm-0.04,2.0+d,0.06],[xm-0.04,2.08+d,0.06],[xm-0.04,1.15+d,-1.38], 'metal', AMAR);
    }
  }

  // ---------- Bays between pylons ----------
  function acanalado(x0, x1){
    caja(x0, x1, 0, 1.0, 1.05, 2.0, 'concreto', 0x4b4c50);
    caja(x0, x1, 1.0, 3.9, 1.15, 2.0, 'liso', CREMA);
    const n = Math.round((x1 - x0) / 0.25), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++){
      caja(x0 + i * w + 0.05, x0 + (i + 1) * w - 0.04, 1.0, 3.88, 1.09, 1.15, 'liso', CREMA);
      pano('frente', x0 + i * w, x0 + i * w + 0.04, 1.0, 3.88, 1.14, 'liso', CREMA2);
    }
    caja(x0, x1, 3.9, 4.15, 0.95, 2.0, 'liso', NEGRO2);
    caja(x0, x1, 6.5, 7.7, 0.95, 2.2, 'liso', BLANCO);
    caja(x0, x1, 6.42, 6.5, 0.98, 2.0, 'liso', NEGRO2);
  }
  acanalado(1.5, 3.5);
  acanalado(6.3, 8.8);
  // Left bay: recessed balcony
  pano('frente', 1.5, 3.5, 4.15, 6.42, 1.98, 'liso', NEGRO2);
  ventana('frente', 1.55, 3.45, 4.2, 6.38, 1.96, {vidrio: VID, marco: NEGRO2, nx: 3});
  baranda('frente', 1.52, 3.48, 4.15, 1.05, {alto: 1.0, color: 0x6e7175, cada: 0.22});
  // Right bay: barred window behind the sale banner
  caja(6.3, 8.8, 4.15, 6.42, 1.45, 2.0, 'liso', NEGRO2);
  ventana('frente', 6.35, 8.75, 4.2, 6.4, 1.45, {vidrio: VID, marco: NEGRO2, nx: 4});
  for (let i = 0; i <= 10; i++)
    caja(6.36 + i * 0.236, 6.385 + i * 0.236, 4.15, 6.42, 1.12, 1.145, 'metal', 0x33353a);
  for (const y of [4.4, 5.3, 6.25])
    caja(6.3, 8.8, y, y + 0.03, 1.12, 1.15, 'metal', 0x33353a);
  caja(6.55, 8.7, 4.3, 6.3, 1.07, 1.13, 'liso', 0xe9e9e9);
  aviso('frente', 6.58, 8.67, 5.98, 6.28, 1.05, 'EN VENTA', {fondo: 0xcb5147, tinta: 0xffffff});
  aviso('frente', 6.58, 8.67, 5.68, 5.98, 1.05, 'EN ARRIENDO', {fondo: 0xcb5147, tinta: 0xffffff});
  aviso('frente', 6.58, 8.67, 5.23, 5.68, 1.05, '310 3031317', {fondo: 0x30479f, tinta: 0xffffff});
  aviso('frente', 6.58, 8.67, 4.78, 5.23, 1.05, '321 2174646', {fondo: 0x30479f, tinta: 0xffffff});
  aviso('frente', 6.58, 8.67, 4.33, 4.78, 1.05, 'Cita Previa', {fondo: 0xe9e9e9, tinta: 0xc6453c});

  // ---------- Geometric rabbit logo in gold line work ----------
  function linea(xa, ya, xb, yb, g){
    const L = Math.hypot(xb - xa, yb - ya), nx = -(yb - ya) / L * g / 2, ny = (xb - xa) / L * g / 2;
    cuad([xa+nx,ya+ny,0.18],[xb+nx,yb+ny,0.18],[xb-nx,yb-ny,0.18],[xa-nx,ya-ny,0.18], 'metal', ORO);
  }
  function trazo(pts){
    for (let i = 0; i < pts.length - 1; i++)
      linea(pts[i][0], pts[i][1], pts[i+1][0], pts[i+1][1], 0.035);
  }
  trazo([[4.6,6.15],[4.3,6.55],[4.22,7.05],[4.5,6.85],[4.78,6.2]]);
  trazo([[5.02,6.2],[5.25,6.75],[5.68,7.0],[5.6,6.55],[5.2,6.15]]);
  trazo([[4.6,6.15],[4.9,6.25],[5.2,6.15],[5.42,5.75],[5.25,5.4],[4.9,5.2],[4.55,5.4],[4.38,5.75],[4.6,6.15]]);
  trazo([[4.6,6.15],[4.75,5.7],[4.9,5.5],[5.05,5.7],[5.2,6.15]]);
  trazo([[4.38,5.75],[4.75,5.7],[4.55,5.4]]);
  trazo([[5.42,5.75],[5.05,5.7],[5.25,5.4]]);
  trazo([[4.9,5.5],[4.9,5.2]]);
  // Surviving letters below the logo
  linea(4.85, 4.85, 5.15, 4.85, 0.06);
  linea(5.0, 4.85, 5.0, 4.42, 0.06);
  linea(5.28, 4.85, 5.56, 4.85, 0.06);
  linea(5.28, 4.42, 5.56, 4.42, 0.06);
  linea(5.28, 4.87, 5.28, 4.4, 0.06);
  linea(5.56, 4.87, 5.56, 4.4, 0.06);

  // ---------- Right side: grey plinth, yellow stripe, steel frames ----------
  caja(9.5, 9.65, 0, 2.5, 2.2, 25, 'concreto', GRIS);
  pano('der', 2.2, 25, 1.45, 1.85, 9.665, 'liso', AMAR);
  pano('der', 2.2, 25, 0, 0.25, 9.665, 'liso', 0x55565a);
  function bastidor(z0, z1, y0, y1, nz, ny){
    const t = 0.05;
    for (let i = 0; i <= nz; i++){
      const z = z0 + (z1 - z0 - t) * i / nz;
      caja(9.58, 9.67, y0, y1, z, z + t, 'metal', NEGRO2);
    }
    for (let j = 0; j <= ny; j++){
      const y = y0 + (y1 - y0 - t) * j / ny;
      caja(9.58, 9.66, y, y + t, z0, z1, 'metal', NEGRO2);
    }
  }
  bastidor(2.8, 5.4, 3.4, 6.1, 3, 2);
  bastidor(6.3, 8.6, 3.4, 6.1, 2, 2);
  bastidor(9.0, 11.3, 3.4, 6.1, 2, 2);
  bastidor(11.7, 14.2, 3.4, 6.1, 3, 2);
  bastidor(15.6, 19.8, 2.7, 4.8, 5, 2);
  bastidor(20.2, 24.4, 2.7, 4.8, 5, 2);
  // Yellow notices
  aviso('der', 3.7, 4.5, 3.75, 4.4, 9.68, 'PARQUEADERO', {fondo: 0xd9cf45, tinta: 0x333333});
  aviso('der', 3.2, 4.3, 1.75, 2.45, 9.68, 'PARQUEADERO', {fondo: 0xd8c23c, tinta: 0x222222});
  pano('der', 2.7, 3.15, 1.75, 2.4, 9.68, 'liso', 0xb5303a);
  // Floodlight and weathering below the coping
  caja(9.58, 9.69, 6.3, 6.5, 3.4, 3.8, 'metal', 0x4b4d50);
  pano('der', 2.2, 9, 7.45, 7.7, 9.61, 'concreto', 0xaaa9a3);
  pano('der', 9, 15, 7.3, 7.5, 9.61, 'concreto', 0xaaa9a3);
  // Camera/lamp and downpipe on the right pylon
  caja(8.86, 9.06, 7.55, 7.75, 0.12, 0.33, 'metal', 0xc9cac9);
  caja(9.5, 9.55, 0, 7.4, 0.28, 0.33, 'metal', 0x7d7e80);

  // ---------- Back facade (inferred) ----------
  rejilla(2.0, 9.0, 3.0, 4.6, 3, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 25, {vidrio: VID, marco: 0x3a3c40, nx: 2});
  }, {margenX: 0.35, margenY: 0.1});
  ventana('fondo', 2.4, 4.2, 1.0, 2.2, 25, {vidrio: VID, marco: 0x3a3c40, nx: 2});
  caja(6.6, 7.6, 0, 2.2, 24.98, 25.05, 'metal', 0x4b4d50);
  rejilla(2.0, 9.0, 5.75, 6.85, 3, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 15, {vidrio: VID, marco: 0x3a3c40, nx: 2});
  }, {margenX: 0.4, margenY: 0.05});
}
