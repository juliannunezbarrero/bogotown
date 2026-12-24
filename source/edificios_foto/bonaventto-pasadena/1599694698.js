export const medidas = { ancho: 9.2, fondo: 19.1, alto: 6.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xe9e0cf, ZOCALO = 0xcfc5b2, VERDE = 0x1f5a41, VERDE2 = 0x174833;
  const TEJA = 0xb5694a, TEJA2 = 0xc77f5c, TEJA3 = 0x9f573c, VID = 0x2c3a3e, MADERA = 0x6b4a33;
  const X0 = 0.3, X1 = 9.15, ZF = 1.2, ZB = 16.7;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 2.85, 1.5, ZB, 'liso', MURO);
  caja(X0, X1, 2.85, 5.2, 2.0, ZB, 'liso', MURO);
  caja(X0, 4.6, 2.85, 5.2, ZF, 2.0, 'liso', MURO);
  // low rear wing
  caja(5.4, X1, 0, 2.9, ZB, 18.9, 'liso', MURO);
  caja(5.4, X1, 2.9, 3.0, ZB, 18.95, 'liso', TEJA3);

  // ---------- ground floor front wall with arched openings ----------
  caja(X0, 2.0, 0, 2.85, ZF, 1.5, 'liso', MURO);
  caja(3.2, 5.1, 0, 2.85, ZF, 1.5, 'liso', MURO);
  caja(8.1, X1, 0, 2.85, ZF, 1.5, 'liso', MURO);
  const arco = (cx, r, ys, alto, n) => {
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (1 - i / n), b = Math.PI * (1 - (i + 1) / n);
      const xa = cx + r * Math.cos(a), xb = cx + r * Math.cos(b);
      const ya = ys + alto * Math.sin(a), yb = ys + alto * Math.sin(b);
      cuad([xa, ya, ZF], [xb, yb, ZF], [xb, 2.85, ZF], [xa, 2.85, ZF], 'liso', MURO);
      cuad([xa, ya, ZF], [xb, yb, ZF], [xb, yb, 1.5], [xa, ya, 1.5], 'liso', ZOCALO);
    }
  };
  arco(2.6, 0.6, 1.65, 0.6, 12);
  arco(6.6, 1.5, 1.1, 1.45, 20);
  // plinth
  caja(X0, 2.0, 0, 0.3, 1.16, ZF, 'liso', ZOCALO);
  caja(3.2, 5.1, 0, 0.3, 1.16, ZF, 'liso', ZOCALO);
  caja(8.1, X1, 0, 0.3, 1.16, ZF, 'liso', ZOCALO);

  // green arched garage door, vertical planks
  pano('frente', 5.1, 8.1, 0, 2.7, 1.48, 'liso', VERDE2);
  for (let i = 0; i < 15; i++) {
    const x = 5.1 + i * 0.2;
    caja(x + 0.015, x + 0.185, 0.04, 2.7, 1.44, 1.5, 'liso', VERDE);
  }
  caja(6.57, 6.63, 0, 2.6, 1.41, 1.5, 'liso', VERDE2);
  caja(5.1, 8.1, 1.05, 1.15, 1.42, 1.5, 'liso', VERDE2);
  aviso('frente', 5.75, 6.75, 1.5, 1.95, 1.39, 'SE VENDE', {fondo: 0xf3f0ea, tinta: 0xc22a2a});
  caja(5.75, 6.75, 1.5, 1.95, 1.4, 1.5, 'liso', 0xf3f0ea);

  // arched entrance
  pano('frente', 2.0, 3.2, 0, 2.4, 1.48, 'liso', VERDE);
  ventana('frente', 2.12, 3.08, 1.1, 2.2, 1.47, {vidrio: VID, marco: VERDE2, nx: 3, ny: 3, saliente: 0.04});
  caja(2.15, 2.55, 0.15, 0.95, 1.44, 1.5, 'liso', VERDE2);
  caja(2.65, 3.05, 0.15, 0.95, 1.44, 1.5, 'liso', VERDE2);

  // ---------- clay tile slopes ----------
  const tejas = (x0, x1, y0, z0, y1, z1) => {
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y1, z1], [x0, y1, z1], 'liso', TEJA3);
    const n = Math.round((x1 - x0) / 0.25), w = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const a = x0 + i * w + 0.03, b = x0 + (i + 1) * w - 0.03, m = (a + b) / 2, h = 0.08;
      const c = i % 3 === 1 ? TEJA2 : TEJA;
      cuad([a, y0, z0], [m, y0 + h, z0], [m, y1 + h, z1], [a, y1, z1], 'liso', c);
      cuad([m, y0 + h, z0], [b, y0, z0], [b, y1, z1], [m, y1 + h, z1], 'liso', c);
      cuad([a, y0, z0], [b, y0, z0], [m, y0 + h, z0], [m, y0 + h, z0 + 0.001], 'liso', TEJA3);
    }
  };

  // pent roof over the ground floor
  tejas(X0, X1, 2.78, 0.48, 3.15, ZF);
  caja(X0, X1, 2.68, 2.78, 0.5, 0.6, 'liso', VERDE);
  for (let i = 0; i < 15; i++) {
    const x = X0 + 0.1 + i * 0.61;
    caja(x, x + 0.1, 2.66, 2.78, 0.5, ZF, 'liso', VERDE);
  }
  cuad([X0, 2.78, 0.48], [X0, 2.78, ZF], [X0, 3.15, ZF], [X0, 2.79, 0.48], 'liso', MURO);
  cuad([X1, 2.78, 0.48], [X1, 2.78, ZF], [X1, 3.15, ZF], [X1, 2.79, 0.48], 'liso', MURO);

  // ---------- green timber balcony ----------
  caja(4.6, X1, 2.85, 3.2, 0.72, 2.0, 'liso', VERDE2);
  baranda('frente', 4.65, 9.05, 3.2, 0.8, {alto: 0.95, color: VERDE, cada: 0.15});
  baranda('izq', 0.8, 1.2, 3.2, 4.7, {alto: 0.95, color: VERDE, cada: 0.15});
  baranda('der', 0.8, 2.0, 3.2, 9.05, {alto: 0.95, color: VERDE, cada: 0.15});
  caja(4.63, 9.1, 4.1, 4.2, 0.74, 0.86, 'liso', VERDE);
  for (const x of [4.63, 6.79, 8.96]) {
    caja(x, x + 0.14, 3.2, 5.12, 0.73, 0.87, 'liso', VERDE);
    caja(x - 0.0, x + 0.14, 4.85, 5.12, 0.87, 1.2, 'liso', VERDE);
  }
  // post brackets
  for (const [x, s] of [[4.77, 1], [6.79, -1], [6.93, 1], [8.96, -1]]) {
    cuad([x, 4.7, 0.8], [x, 4.95, 0.8], [x + s * 0.22, 5.0, 0.8], [x + s * 0.4, 5.0, 0.8], 'liso', VERDE);
  }
  caja(4.6, X1, 4.98, 5.15, 0.72, 0.88, 'liso', VERDE);
  caja(4.6, X1, 5.12, 5.2, 0.6, 2.0, 'liso', MADERA);
  // glazed balcony doors
  rejilla(5.0, 8.8, 3.22, 4.95, 2, 1, (a0, a1, y0, y1) => {
    const m = (a0 + a1) / 2;
    ventana('frente', a0, m, y0, y1, 2.0, {vidrio: VID, marco: VERDE, grosor: 0.09, nx: 2, ny: 4});
    ventana('frente', m, a1, y0, y1, 2.0, {vidrio: VID, marco: VERDE, grosor: 0.09, nx: 2, ny: 4});
  }, {margenX: 0.15, margenY: 0});

  // ---------- main roof ----------
  const RZ = 4.5, RY = 6.45;
  tejas(X0, X1, 5.26, 0.48, RY, RZ);
  tejas(X0, X1, 5.45, ZB + 0.05, RY, RZ);
  caja(X0, X1, RY - 0.05, RY + 0.15, RZ - 0.12, RZ + 0.12, 'liso', TEJA2);
  caja(X0, X1, 5.16, 5.26, 0.5, 0.6, 'liso', VERDE);
  for (let i = 0; i < 15; i++) {
    const x = X0 + 0.1 + i * 0.61;
    caja(x, x + 0.1, 5.12, 5.25, 0.5, 1.25, 'liso', VERDE);
  }
  // side walls under the slopes
  for (const x of [X0, X1]) {
    cuad([x, 5.2, 0.5], [x, 5.2, RZ], [x, RY, RZ], [x, 5.27, 0.5], 'liso', MURO);
    cuad([x, 5.2, RZ], [x, 5.2, ZB], [x, 5.45, ZB], [x, RY, RZ], 'liso', MURO);
  }
  cuad([X0, 5.2, ZB], [X1, 5.2, ZB], [X1, 5.45, ZB], [X0, 5.45, ZB], 'liso', MURO);

  // ---------- left side: small arched windows ----------
  const ventArco = (zc, r, y0, ys) => {
    const capa = (x, rr, yb, mat, col) => {
      cuad([x, yb, zc - rr], [x, yb, zc + rr], [x, ys, zc + rr], [x, ys, zc - rr], mat, col);
      const n = 8;
      for (let i = 0; i < n; i++) {
        const a = Math.PI * i / n, b = Math.PI * (i + 1) / n;
        const za = zc + rr * Math.cos(a), zb = zc + rr * Math.cos(b);
        cuad([x, ys, za], [x, ys, zb], [x, ys + rr * Math.sin(b), zb], [x, ys + rr * Math.sin(a), za], mat, col);
      }
    };
    capa(X0 - 0.015, r + 0.07, y0 - 0.07, 'liso', VERDE2);
    capa(X0 - 0.03, r, y0, 'vidrio', VID);
    caja(X0 - 0.05, X0, y0, ys + r, zc - 0.02, zc + 0.02, 'liso', VERDE2);
    caja(X0 - 0.05, X0, ys - 0.02, ys + 0.02, zc - r, zc + r, 'liso', VERDE2);
    caja(X0 - 0.07, X0, y0 - 0.13, y0 - 0.05, zc - r - 0.1, zc + r + 0.1, 'liso', ZOCALO);
  };
  ventArco(3.5, 0.34, 3.85, 4.5);
  ventArco(5.4, 0.34, 3.85, 4.5);
  ventArco(10.5, 0.34, 3.85, 4.5);

  // ---------- right side, inferred ----------
  for (const z of [5.0, 9.0, 13.0]) {
    ventana('der', z, z + 1.2, 3.7, 4.8, X1, {vidrio: VID, marco: VERDE, nx: 2, ny: 2, saliente: 0.04});
  }

  // ---------- rear, inferred ----------
  ventana('fondo', 1.2, 2.8, 3.7, 4.8, ZB, {vidrio: VID, marco: VERDE, nx: 2, ny: 2});
  ventana('fondo', 6.2, 7.8, 3.7, 4.8, ZB, {vidrio: VID, marco: VERDE, nx: 2, ny: 2});
  ventana('fondo', 1.2, 3.6, 0.1, 2.3, ZB, {vidrio: VID, marco: VERDE, nx: 3, ny: 2});
  ventana('fondo', 6.4, 8.0, 1.0, 2.2, 18.9, {vidrio: VID, marco: VERDE, nx: 2, ny: 2});
}
