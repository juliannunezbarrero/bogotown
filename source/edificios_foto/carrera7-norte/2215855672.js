export const medidas = { ancho: 25.0, fondo: 18.5, alto: 7.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xb8a282, PIEDRA2 = 0xa08a6b, PIEDRA3 = 0xcbb999, BLANCO = 0xdedbd3, CREMA = 0xd6cbb4;
  const TEJA = 0x625e5a, TEJA_OSC = 0x4b4846, TEJA_CLARA = 0x77726c, OXIDO = 0x74554a;
  const ROJO = 0x7b332d, MADERA = 0x3a2a22, VIDRIO = 0x4a5558, MARCO = 0x8d8a80;
  const mid = (a, b) => [(a[0]+b[0])/2, (a[1]+b[1])/2, (a[2]+b[2])/2];
  const tri = (a, b, c, m, col) => cuad(a, b, mid(b, c), c, m, col);

  // ---------- main volumes ----------
  const E = 3.2, H = 4.1, R = E + H, ZR = 6.3, XL = 6.5, XR = 18.6;
  const X0 = 0.2, X1 = 24.85, ZF = 1.65, ZB = 10.85, ZW = 0.1;
  caja(0.5, 6.4, 0, 3.1, 0.45, 7.4, 'concreto', PIEDRA);
  caja(1.65, 24.5, 0, 3.1, 4.0, 10.5, 'concreto', PIEDRA);
  caja(19.8, 24.5, 0, 3.1, 2.0, 4.1, 'concreto', PIEDRA);
  pano('der', 2.0, 10.5, 0, 3.1, 24.52, 'liso', BLANCO);
  pano('fondo', 8.5, 24.5, 0, 3.1, 10.52, 'liso', BLANCO);
  pano('der', 2.0, 10.5, 0, 0.35, 24.54, 'liso', 0xa9a59b);

  // eaves (soffit and fascia)
  caja(XL, X1, 3.05, E, ZF, ZB, 'liso', 0xc9c2b4);
  caja(X0, XL, 3.05, E, ZW, 7.55, 'liso', 0xc9c2b4);
  caja(1.35, XL, 3.05, E, 7.5, ZB, 'liso', 0xc9c2b4);
  pano('frente', X0, XL, 3.1, 3.22, ZW - 0.02, 'liso', ROJO);
  pano('frente', 19.8, X1, 3.1, 3.22, ZF - 0.02, 'liso', ROJO);
  pano('der', ZF, ZB, 3.1, 3.22, X1 + 0.02, 'liso', ROJO);
  pano('izq', ZW, 7.55, 3.1, 3.22, X0 - 0.02, 'liso', ROJO);

  // ---------- main hipped roof ----------
  const r1 = [XL, R, ZR], r2 = [XR, R, ZR];
  cuad([XL, E, ZF], [X1, E, ZF], r2, r1, 'concreto', TEJA);
  tri([X0, E, ZW], [XL, E, ZW], r1, 'concreto', TEJA);
  tri([XL, E, ZW], [XL, E, ZF], r1, 'liso', CREMA);
  tri([X1, E, ZF], [X1, E, ZB], r2, 'concreto', TEJA);
  const tn = (1.35 - X0) / (XL - X0), yn = E + H * tn, zn = ZB - (ZB - ZR) * tn;
  const C = [1.35, yn, 7.55], D = [1.35, yn, zn];
  cuad([X0, E, ZW], [X0, E, 7.55], C, r1, 'concreto', TEJA);
  tri(C, D, r1, 'concreto', TEJA);
  cuad([X1, E, ZB], [XL, E, ZB], r1, r2, 'concreto', TEJA);
  cuad([XL, E, ZB], [1.35, E, ZB], D, r1, 'concreto', TEJA);
  cuad([1.38, E, 7.55], [1.38, E, ZB], [1.38, yn, zn], [1.38, yn, 7.55], 'liso', BLANCO);
  tri([X0, E, 7.54], [1.38, E, 7.54], [1.38, yn, 7.54], 'liso', BLANCO);

  // corrugation ribs, following each slope
  const o = 0.03;
  const colorOnda = (i) => i % 7 === 3 ? TEJA_CLARA : (i % 11 === 5 ? OXIDO : TEJA_OSC);
  const ribX = (x, w, z0, t, col) => cuad(
    [x, E + o, z0], [x + w, E + o, z0],
    [x + w, E + H*t + o, z0 + (ZR - z0)*t], [x, E + H*t + o, z0 + (ZR - z0)*t], 'concreto', col);
  let k = 0;
  for (let x = 0.55; x < 24.6; x += 0.34) {
    const t = x < XL ? (x - X0)/(XL - X0) : (x > XR ? (X1 - x - 0.12)/(X1 - XR) : 1);
    const zf = x < XL - 0.12 ? ZW : ZF;
    if (t > 0.03) {
      ribX(x, 0.12, zf, t, colorOnda(k));
      if (x > 1.5) ribX(x, 0.12, ZB, t, colorOnda(k + 2));
    }
    k++;
  }
  for (let z = ZF + 0.3; z < ZB - 0.3; z += 0.34) {
    const t = z < ZR ? (z - ZF)/(ZR - ZF) : (ZB - z - 0.12)/(ZB - ZR);
    const x = X1 + (XR - X1)*t, y = E + H*t + o;
    cuad([X1, E + o, z], [X1, E + o, z + 0.12], [x, y, z + 0.12], [x, y, z], 'concreto', colorOnda(k++));
  }
  for (let z = ZW + 0.3; z < 7.4; z += 0.34) {
    const t = z < ZR ? (z - ZW)/(ZR - ZW) : (ZB - z - 0.12)/(ZB - ZR);
    const x = X0 + (XL - X0)*t, y = E + H*t + o;
    cuad([X0, E + o, z], [X0, E + o, z + 0.12], [x, y, z + 0.12], [x, y, z], 'concreto', colorOnda(k++));
  }
  // sheet overlaps on the front and right slopes
  for (const t of [0.36, 0.58, 0.8]) {
    const z = ZF + (ZR - ZF)*t, y = E + H*t + 0.045;
    inclinado(XL, X1 + (XR - X1)*t, y, z, y + 0.05, z + 0.057, 'concreto', 0x403e3c);
    const x = X1 + (XR - X1)*t, zb = ZB + (ZR - ZB)*t;
    cuad([x, y, z], [x, y, zb], [x - 0.07, y + 0.05, zb], [x - 0.07, y + 0.05, z], 'concreto', 0x403e3c);
  }
  // ridge and hip caps
  caja(XL - 0.1, XR + 0.1, R - 0.08, R + 0.08, ZR - 0.13, ZR + 0.13, 'concreto', TEJA_CLARA);
  const lima = (a, b) => {
    cuad([a[0]-0.14, a[1]+0.07, a[2]], [a[0]+0.14, a[1]+0.07, a[2]],
         [b[0]+0.14, b[1]+0.07, b[2]], [b[0]-0.14, b[1]+0.07, b[2]], 'concreto', 0x8a857b);
  };
  lima([X1 - 0.14, E, ZF], r2);
  lima([X1 - 0.14, E, ZB], r2);
  lima([X0 + 0.14, E, ZW], r1);
  lima([1.5, yn, zn], r1);

  // ---------- porch ----------
  caja(6.4, 19.8, 0, 0.18, 1.95, 4.0, 'concreto', 0x8f887c);
  caja(6.4, 19.8, 2.72, 3.08, 2.0, 2.3, 'concreto', 0x9c8a70);
  for (const x of [6.7, 10.95, 15.05, 19.25]) {
    caja(x, x + 0.6, 0, 2.75, 1.95, 2.5, 'concreto', PIEDRA3);
    caja(x - 0.06, x + 0.66, 0, 0.35, 1.89, 2.56, 'concreto', PIEDRA2);
  }
  // patched, flatter sheets over the porch with a worn edge
  const cols = [0x7b756d, 0x6a5f58, 0x857e74, 0x74554a, 0x625d58, 0x8b8478];
  for (let i = 0; i < 19; i++) {
    const a = 6.55 + i*0.7, t = 0.24 + ((i*5) % 4)*0.02;
    inclinado(a, a + 0.72, 3.27 + (i % 3)*0.02, ZF - 0.03, E + H*t + 0.08, ZF + (ZR - ZF)*t, 'concreto', cols[(i*7) % 6]);
    inclinado(a + 0.3, a + 0.4, 3.32 + (i % 3)*0.02, ZF - 0.03, E + H*t + 0.12, ZF + (ZR - ZF)*t, 'concreto', TEJA_OSC);
    pano('frente', a, a + 0.7, 2.86 + ((i*3) % 5)*0.05, 3.3, ZF - 0.03, 'liso', i % 3 ? 0x4c3c32 : 0x6b5545);
  }

  // ---------- main facade openings ----------
  const op = { vidrio: VIDRIO, marco: MARCO, nx: 4, ny: 3 };
  const vano = (a0, a1, y0, y1, p) => {
    ventana('frente', a0, a1, y0, y1, p, op);
    caja(a0 - 0.12, a1 + 0.12, y0 - 0.14, y0 - 0.02, p - 0.1, p + 0.02, 'concreto', PIEDRA3);
  };
  vano(2.6, 3.7, 1.15, 2.45, 0.45);
  vano(4.45, 6.0, 1.0, 2.45, 0.45);
  vano(8.7, 10.7, 1.0, 2.5, 4.0);
  vano(16.0, 17.9, 1.0, 2.5, 4.0);
  vano(21.3, 23.0, 1.0, 2.5, 2.0);
  // entrance door
  pano('frente', 12.4, 14.1, 0.18, 2.6, 3.97, 'liso', MADERA);
  caja(12.28, 12.42, 0.18, 2.7, 3.9, 4.02, 'liso', 0x5b4030);
  caja(14.08, 14.22, 0.18, 2.7, 3.9, 4.02, 'liso', 0x5b4030);
  caja(12.28, 14.22, 2.58, 2.72, 3.9, 4.02, 'liso', 0x5b4030);
  caja(13.22, 13.28, 0.18, 2.6, 3.92, 4.0, 'liso', 0x5b4030);

  // stonework patches, kept clear of the windows
  const manchas = [
    [0.55, 1.1, 0.2, 0.9, 0.45], [2.35, 3.2, 0.1, 0.7, 0.45], [3.85, 4.25, 1.3, 2.2, 0.45],
    [4.4, 5.4, 0.15, 0.65, 0.45], [5.5, 6.3, 0.3, 0.8, 0.45], [3.8, 4.3, 2.5, 2.95, 0.45],
    [20.1, 20.9, 0.3, 1.0, 2.0], [20.4, 21.05, 1.5, 2.3, 2.0], [21.4, 22.4, 0.15, 0.7, 2.0],
    [23.25, 24.1, 0.5, 1.3, 2.0], [23.5, 24.4, 1.8, 2.6, 2.0],
    [7.4, 8.4, 0.4, 1.3, 4.0], [11.0, 12.0, 0.9, 1.9, 4.0], [14.5, 15.6, 0.5, 1.6, 4.0], [18.3, 19.4, 1.1, 2.3, 4.0]
  ];
  manchas.forEach((m, i) => {
    pano('frente', m[0], m[1], m[2], m[3], m[4] - 0.015, 'concreto', i % 2 ? PIEDRA3 : PIEDRA2);
  });
  // red downpipes
  caja(6.2, 6.3, 0, 3.1, 0.35, 0.46, 'metal', ROJO);
  caja(4.12, 4.2, 0, 3.1, 0.36, 0.46, 'metal', ROJO);
  caja(20.0, 20.1, 0, 3.1, 1.9, 2.01, 'metal', ROJO);
  caja(24.36, 24.46, 0, 3.1, 1.9, 2.01, 'metal', ROJO);

  // ---------- stone chimney ----------
  caja(1.15, 2.25, 0, 3.4, 0.16, 1.1, 'concreto', PIEDRA2);
  caja(1.25, 2.15, 3.3, 5.75, 0.22, 1.05, 'concreto', PIEDRA);
  caja(1.17, 2.23, 5.7, 5.9, 0.15, 1.12, 'concreto', PIEDRA3);
  caja(1.4, 2.0, 5.88, 6.1, 0.35, 0.9, 'concreto', 0x6e6252);
  pano('frente', 1.35, 1.75, 4.0, 4.4, 0.205, 'concreto', PIEDRA3);
  pano('frente', 1.6, 2.05, 4.8, 5.2, 0.205, 'concreto', PIEDRA2);

  // ---------- two gabled dormers ----------
  for (const cx of [11.2, 16.4]) {
    const w = 0.95, zf = 3.05, yb = 4.3, ye = 5.65, ya = 6.5;
    const zAt = (y) => ZF + (y - E)/H*(ZR - ZF);
    cuad([cx - w, yb, zf], [cx, yb, zf], [cx, ya, zf], [cx - w, ye, zf], 'liso', CREMA);
    cuad([cx, yb, zf], [cx + w, yb, zf], [cx + w, ye, zf], [cx, ya, zf], 'liso', CREMA);
    for (const s of [-1, 1]) {
      const x = cx + s*w;
      tri([x, yb, zf], [x, ye, zf], [x, ye, zAt(ye) + 0.05], 'liso', 0xc4b9a3);
      const xe = cx + s*(w + 0.2), yo = ye - 0.17;
      cuad([xe, yo, zf - 0.2], [cx, ya + 0.03, zf - 0.2], [cx, ya + 0.03, zAt(ya) + 0.1], [xe, yo, zAt(yo) + 0.1], 'concreto', TEJA);
      // red barge boards
      cuad([xe, yo - 0.13, zf - 0.21], [cx, ya - 0.1, zf - 0.21], [cx, ya + 0.05, zf - 0.21], [xe, yo + 0.03, zf - 0.21], 'liso', ROJO);
      for (let j = 1; j < 4; j++) {
        const z = zf - 0.2 + j*0.38;
        cuad([xe, yo + 0.03, z], [cx, ya + 0.06, z], [cx, ya + 0.06, z + 0.1], [xe, yo + 0.03, z + 0.1], 'concreto', TEJA_OSC);
      }
    }
    ventana('frente', cx - 0.62, cx + 0.62, 4.55, 5.6, zf, { vidrio: cx > 14 ? 0x40536b : VIDRIO, marco: 0xa79f90, nx: 2, ny: 2 });
    caja(cx - 0.75, cx + 0.75, 4.42, 4.53, zf - 0.1, zf + 0.03, 'liso', 0xb5a68e);
  }

  // ---------- right, left and rear openings ----------
  const vieja = { vidrio: 0x7a6c58, marco: 0x9b8b72, nx: 3, ny: 4 };
  ventana('der', 3.7, 5.2, 0.95, 2.45, 24.52, vieja);
  ventana('der', 7.8, 9.2, 0.95, 2.45, 24.52, { vidrio: VIDRIO, marco: MARCO, nx: 3, ny: 4 });
  caja(24.45, 24.62, 0.82, 0.93, 3.6, 5.3, 'concreto', 0xb7b2a6);
  caja(24.45, 24.62, 0.82, 0.93, 7.7, 9.3, 'concreto', 0xb7b2a6);
  ventana('izq', 2.4, 3.8, 1.0, 2.4, 0.5, op);
  ventana('izq', 5.0, 6.4, 1.0, 2.4, 0.5, op);
  for (const x of [10.2, 13.4, 19.0, 22.0]) ventana('fondo', x, x + 1.5, 1.0, 2.4, 10.52, op);
  pano('fondo', 16.4, 17.4, 0, 2.3, 10.55, 'liso', MADERA);

  // ---------- white rear-left wing ----------
  const wx0 = 1.38, wx1 = 8.62, wz = 18.3, cx = 5, wy = 3.15, wr = 4.8, wzr = 15.0;
  caja(1.65, 8.35, 0, 3.05, 10.4, 18.0, 'liso', BLANCO);
  caja(wx0, wx1, 3.0, wy, 10.7, wz, 'liso', ROJO);
  cuad([wx0, wy, 10.8], [cx, wr, 9.0], [cx, wr, wzr], [wx0, wy, wz], 'concreto', TEJA);
  cuad([wx1, wy, 10.8], [cx, wr, 9.0], [cx, wr, wzr], [wx1, wy, wz], 'concreto', TEJA);
  tri([wx0, wy, wz], [wx1, wy, wz], [cx, wr, wzr], 'concreto', TEJA);
  for (let z = 11.0; z < 17.9; z += 0.4) {
    const t = z > wzr ? (wz - z - 0.12)/(wz - wzr) : 1;
    const y = wy + (wr - wy)*t + o;
    for (const e of [wx0, wx1]) {
      const x = e + (cx - e)*t;
      cuad([e, wy + o, z], [e, wy + o, z + 0.12], [x, y, z + 0.12], [x, y, z], 'concreto', colorOnda(k++));
    }
  }
  caja(cx - 0.12, cx + 0.12, wr - 0.08, wr + 0.07, 9.1, wzr + 0.1, 'concreto', TEJA_CLARA);
  for (const z of [11.8, 15.2]) {
    ventana('izq', z, z + 1.3, 1.1, 2.3, 1.65, op);
    ventana('der', z, z + 1.3, 1.1, 2.3, 8.35, op);
  }
  ventana('fondo', 2.6, 4.0, 1.1, 2.3, 18.0, op);
  pano('fondo', 5.6, 6.6, 0, 2.2, 18.02, 'liso', MADERA);

  // black water tanks on the rear wing
  caja(3.7, 6.3, 4.0, 4.95, 11.5, 12.7, 'concreto', 0x9a958b);
  for (const x of [4.35, 5.65]) {
    caja(x - 0.55, x + 0.55, 4.9, 5.95, 11.8, 12.4, 'liso', 0x202224);
    caja(x - 0.3, x + 0.3, 4.9, 5.95, 11.55, 12.65, 'liso', 0x202224);
    caja(x - 0.43, x + 0.43, 4.9, 5.95, 11.67, 12.53, 'liso', 0x26282a);
    caja(x - 0.25, x + 0.25, 5.93, 6.1, 11.85, 12.35, 'liso', 0x303234);
  }
}
