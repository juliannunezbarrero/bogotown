export const medidas = { ancho: 13.9, fondo: 18.6, alto: 9.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x3f7de0, AZUL2 = 0x6f9fe4, AZULOSC = 0x24489c, MURO = 0x7484b4;
  const ROSA = 0xc93a78, TINTA = 0x2a2350, CREMA = 0xd8d2c2, GRIS = 0x8b8d90;
  const VID = 0x3a4a58, MARCO = 0xd5dade;

  // The street front is oblique to the lot: d = metres in front of that plane
  const zf = x => 4.6 - (x - 0.2) * 0.30657;
  const P = (x, y, d) => [x, y, zf(x) - d];

  function obox(x0, x1, y0, y1, d0, d1, mat, col){
    cuad(P(x0,y0,d1), P(x1,y0,d1), P(x1,y1,d1), P(x0,y1,d1), mat, col);
    cuad(P(x0,y0,d0), P(x1,y0,d0), P(x1,y1,d0), P(x0,y1,d0), mat, col);
    cuad(P(x0,y1,d0), P(x1,y1,d0), P(x1,y1,d1), P(x0,y1,d1), mat, col);
    cuad(P(x0,y0,d0), P(x1,y0,d0), P(x1,y0,d1), P(x0,y0,d1), mat, col);
    cuad(P(x0,y0,d0), P(x0,y0,d1), P(x0,y1,d1), P(x0,y1,d0), mat, col);
    cuad(P(x1,y0,d0), P(x1,y0,d1), P(x1,y1,d1), P(x1,y1,d0), mat, col);
  }
  function trazo(xa, ya, xb, yb, w, d0, d1, col){
    const l = Math.hypot(xb - xa, yb - ya), nx = -(yb - ya) / l * w / 2, ny = (xb - xa) / l * w / 2;
    const q = [[xa + nx, ya + ny], [xb + nx, yb + ny], [xb - nx, yb - ny], [xa - nx, ya - ny]];
    cuad(P(q[0][0],q[0][1],d1), P(q[1][0],q[1][1],d1), P(q[2][0],q[2][1],d1), P(q[3][0],q[3][1],d1), 'liso', col);
    for (let i = 0; i < 4; i++){
      const a = q[i], b = q[(i + 1) % 4];
      cuad(P(a[0],a[1],d0), P(b[0],b[1],d0), P(b[0],b[1],d1), P(a[0],a[1],d1), 'liso', col);
    }
  }
  function disco(cx, cy, rx, ry, d0, d1, col){
    const n = 20, pt = i => [cx + rx * Math.cos(i * 2 * Math.PI / n), cy + ry * Math.sin(i * 2 * Math.PI / n)];
    for (let i = 0; i < n; i += 2){
      const a = pt(i), b = pt(i + 1), c = pt(i + 2);
      cuad(P(cx,cy,d1), P(a[0],a[1],d1), P(b[0],b[1],d1), P(c[0],c[1],d1), 'liso', col);
      cuad(P(cx,cy,d0), P(a[0],a[1],d0), P(b[0],b[1],d0), P(c[0],c[1],d0), 'liso', col);
      cuad(P(a[0],a[1],d0), P(b[0],b[1],d0), P(b[0],b[1],d1), P(a[0],a[1],d1), 'liso', col);
      cuad(P(b[0],b[1],d0), P(c[0],c[1],d0), P(c[0],c[1],d1), P(b[0],b[1],d1), 'liso', col);
    }
  }
  function linea(pts, w, d0, d1, col){
    for (let i = 0; i < pts.length - 1; i++)
      trazo(pts[i][0], pts[i][1], pts[i+1][0], pts[i+1][1], w, d0, d1, col);
  }

  // ---------- Main volume ----------
  caja(0.3, 11.8, 0, 6.2, 5.05, 8.65, 'ladrillo', MURO);
  const tiras = [[0.3,3.2],[3.2,6.1],[6.1,9.0],[9.0,11.8]];
  tiras.forEach((t, i) => {
    const z = zf(t[0]) + 0.5;
    caja(t[0], t[1], 0, 6.2, z, 5.2, 'liso', i === 2 ? 0xe2e5e8 : AZUL2);
    if (i === 2){
      ventana('frente', t[0] + 0.2, t[0] + 1.25, 0.05, 2.5, z, {vidrio: VID, marco: AZULOSC});
      ventana('frente', t[0] + 1.4, t[1] - 0.15, 0.7, 2.5, z, {vidrio: VID, marco: AZULOSC, nx: 2});
    } else {
      ventana('frente', t[0] + 0.2, t[1] - 0.2, 0.05, 2.9, z, {vidrio: VID, marco: MARCO, nx: 4, ny: 3});
    }
  });

  // Oblique blue fascia and parapet
  obox(0.26, 11.84, 3.2, 6.25, -1.6, 0, 'liso', AZUL);
  obox(0.26, 11.84, 6.2, 7.0, -0.25, 0, 'liso', AZUL);
  obox(0.26, 11.84, 6.93, 7.05, -0.3, 0.05, 'liso', AZUL2);
  obox(0.26, 11.84, 3.12, 3.3, -0.3, 0.05, 'liso', AZULOSC);
  for (const x of [0.3, 4.0, 7.8, 11.4]) obox(x, x + 0.36, 0, 3.2, -0.42, -0.04, 'concreto', AZUL2);

  // Raised rectangular panels at the right of the sign
  for (const x of [8.65, 10.15]){
    obox(x, x + 1.15, 5.65, 6.6, 0, 0.05, 'liso', AZULOSC);
    obox(x + 0.05, x + 1.1, 5.7, 6.55, 0.02, 0.08, 'liso', 0x4b89e8);
  }

  // Side and rear parapets, with light blue coping
  caja(0.3, 0.52, 6.2, 6.85, 4.8, 8.65, 'liso', AZUL2);
  caja(11.58, 11.8, 6.2, 6.85, 1.3, 8.65, 'liso', AZUL2);
  caja(0.3, 11.8, 6.2, 6.85, 8.43, 8.65, 'liso', AZUL2);
  techo(0.52, 11.58, 5.25, 8.43, 6.23, 'concreto', 0x9a978e);
  caja(2.0, 3.4, 6.2, 7.0, 6.4, 7.6, 'metal', 0xa9adb0);
  caja(9.2, 10.4, 6.2, 7.3, 6.6, 7.8, 'liso', 0x34393f);

  // ---------- LAVAFANTE lettering ----------
  const L = {
    L: [[0,1,0,0],[0,0,1,0]],
    A: [[0,0,.5,1],[.5,1,1,0],[.2,.35,.8,.35]],
    V: [[0,1,.5,0],[.5,0,1,1]],
    F: [[0,0,0,1],[0,1,1,1],[0,.52,.8,.52]],
    N: [[0,0,0,1],[0,1,1,0],[1,0,1,1]],
    T: [[.5,0,.5,1],[0,1,1,1]],
    E: [[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]]
  };
  const texto = 'LAVAFANTE', lx = 4.45, paso = 0.43, lw = 0.29, ly = 5.85, lh = 0.6;
  for (let i = 0; i < texto.length; i++){
    for (const s of L[texto[i]]){
      const xa = lx + i * paso + s[0] * lw, xb = lx + i * paso + s[2] * lw;
      const ya = ly + s[1] * lh, yb = ly + s[3] * lh;
      trazo(xa, ya, xb, yb, 0.17, 0, 0.08, TINTA);
      trazo(xa, ya, xb, yb, 0.1, 0.05, 0.14, 0xe0457f);
    }
  }

  // ---------- Pink elephant panel above the parapet ----------
  obox(5.2, 8.1, 6.75, 9.7, -0.2, 0.02, 'liso', 0x3672d6);
  caja(5.5, 5.62, 6.2, 9.2, 3.08, 3.32, 'metal', GRIS);
  caja(7.68, 7.8, 6.2, 9.2, 2.4, 2.64, 'metal', GRIS);
  const trompa = [[5.95,8.8],[5.68,8.4],[5.62,8.0],[5.8,7.65],[6.12,7.55],[6.32,7.78]];
  // dark outline
  disco(6.7, 8.8, 1.02, 0.78, 0.02, 0.07, TINTA);
  disco(7.15, 8.0, 0.8, 0.75, 0.02, 0.07, TINTA);
  linea(trompa, 0.46, 0.02, 0.07, TINTA);
  obox(6.48, 7.0, 7.0, 7.9, 0.02, 0.07, 'liso', TINTA);
  obox(7.3, 7.88, 7.0, 7.9, 0.02, 0.07, 'liso', TINTA);
  // pink body
  disco(6.7, 8.8, 0.94, 0.7, 0.05, 0.13, ROSA);
  disco(7.15, 8.0, 0.72, 0.67, 0.05, 0.12, ROSA);
  linea(trompa, 0.32, 0.05, 0.14, ROSA);
  obox(6.55, 6.93, 7.07, 7.9, 0.05, 0.12, 'liso', ROSA);
  obox(7.37, 7.81, 7.07, 7.9, 0.05, 0.12, 'liso', ROSA);
  // ear, eye and tail
  disco(7.05, 8.65, 0.5, 0.52, 0.1, 0.16, TINTA);
  disco(7.07, 8.67, 0.42, 0.44, 0.13, 0.2, 0xd94c88);
  disco(6.3, 8.85, 0.1, 0.13, 0.1, 0.17, TINTA);
  linea([[7.75,8.2],[7.95,8.0],[7.92,7.75]], 0.08, 0.02, 0.1, TINTA);

  // ---------- Lower right annex ----------
  const za = zf(11.8) + 0.5;
  caja(11.8, 13.7, 0, 4.6, za, 8.65, 'liso', 0xb9c3d2);
  caja(11.8, 13.78, 4.5, 4.66, za - 0.1, 8.65, 'liso', AZUL);
  ventana('frente', 12.0, 13.5, 0.05, 2.5, za, {vidrio: VID, marco: AZULOSC, nx: 2});
  ventana('frente', 12.0, 13.5, 3.0, 4.1, za, {vidrio: VID, marco: MARCO, nx: 2});
  caja(11.85, 13.7, 2.65, 2.8, za - 0.65, za, 'metal', 0xa33a35);

  // Blue elephant figure on the annex roof
  obox(12.15, 12.5, 4.6, 5.3, -2.0, -1.45, 'liso', 0x2f6fdc);
  obox(13.0, 13.4, 4.6, 5.3, -2.0, -1.45, 'liso', 0x2f6fdc);
  disco(12.85, 5.5, 0.72, 0.6, -2.0, -1.4, 0x2f6fdc);
  disco(12.55, 5.95, 0.5, 0.48, -1.95, -1.3, 0x3b80ea);
  disco(12.72, 5.95, 0.29, 0.33, -1.35, -1.24, AZULOSC);
  disco(12.72, 5.95, 0.22, 0.26, -1.3, -1.2, 0x5b98f0);
  linea([[12.22,5.9],[12.05,5.5],[12.05,5.1],[12.22,4.95]], 0.2, -1.8, -1.35, 0x3b80ea);

  // ---------- Rear wing with a corrugated gable roof ----------
  const zr0 = 8.65, zr1 = 18.2, zc = (zr0 + zr1) / 2, yb = 4.0, yc = 5.3;
  caja(8.1, 13.7, 0, yb, zr0, zr1, 'liso', CREMA);
  for (const x of [8.1, 13.7])
    cuad([x,yb,zr0], [x,yb,zr1], [x,yc,zc], [x,yc,zc], 'liso', CREMA);
  const n = 20, x0 = 8.05, x1 = 13.78;
  for (let i = 0; i < n; i++){
    const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n;
    const c = i % 2 ? 0xa39d8d : 0x8f8a7c;
    inclinado(a, b, yb + 0.03, zr0, yc + 0.03, zc, 'metal', c);
    inclinado(a, b, yc + 0.03, zc, yb + 0.03, zr1 + 0.1, 'metal', c);
  }
  caja(x0, x1, yc - 0.04, yc + 0.1, zc - 0.12, zc + 0.12, 'metal', 0x77736a);

  // ---------- Side and rear openings ----------
  for (let i = 0; i < 4; i++){
    const z = 9.3 + i * 2.2;
    ventana('der', z, z + 1.5, 2.2, 3.4, 13.7, {vidrio: VID, marco: 0xf0f0ea, nx: 3});
    ventana('der', z, z + 1.5, 0.6, 1.7, 13.7, {vidrio: VID, marco: 0xf0f0ea, nx: 3});
  }
  for (const z of [3.0, 5.6])
    ventana('der', z, z + 1.6, 2.9, 4.0, 13.7, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('izq', 6.4, 8.1, 3.9, 5.2, 0.3, {vidrio: VID, marco: AZULOSC, nx: 3});
  pano('izq', 6.5, 7.6, 0, 2.3, 0.27, 'metal', AZULOSC);
  for (const z of [10.2, 12.8, 15.4])
    ventana('izq', z, z + 1.5, 1.8, 3.1, 8.1, {vidrio: VID, marco: MARCO, nx: 2});
  for (const x of [1.2, 3.6, 6.0])
    ventana('fondo', x, x + 1.4, 3.8, 5.0, 8.65, {vidrio: VID, marco: MARCO, nx: 2});
  pano('fondo', 1.2, 2.2, 0, 2.2, 8.68, 'metal', AZULOSC);
  ventana('fondo', 8.8, 10.4, 1.6, 3.0, zr1, {vidrio: VID, marco: MARCO, nx: 2});
  pano('fondo', 11.2, 13.0, 0, 2.7, zr1 + 0.03, 'metal', 0x7d858c);
}
