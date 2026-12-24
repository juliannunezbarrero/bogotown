export const medidas = { ancho: 12.0, fondo: 29.4, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe9e8e4, ZOCALO = 0xd6d4ce, MOLD = 0xdcdad4;
  const VERDE = 0x17382c, VERDE2 = 0x21493a, VERDE3 = 0x102a21;
  const MADERA = 0x3a2a20, VID = 0x2a3438, OSC = 0x1c211f;
  const TEJAS = [0xa9765c, 0xb58670, 0x9c6a52, 0xb07a5e, 0xa58270];
  const X0 = 0.45, X1 = 11.1, ZB = 21.5;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 5.85, 0, ZB, 'liso', BLANCO);
  caja(3.4, 8.6, 0, 4.4, ZB, 28.9, 'liso', BLANCO);
  // plinth
  caja(X0 - 0.04, X1 + 0.04, 0, 0.45, -0.04, ZB + 0.04, 'liso', ZOCALO);
  caja(3.36, 8.64, 0, 0.45, ZB, 28.94, 'liso', ZOCALO);
  // moulding between storeys
  caja(X0 - 0.05, 8.4, 2.98, 3.08, -0.06, 0, 'liso', MOLD);

  // ---------- hipped tile roofs ----------
  function tejado(x0, x1, z0, z1, y0, y1, paso){
    const h = (x1 - x0) / 2, xm = (x0 + x1) / 2, za = z0 + h, zb = z1 - h;
    const base = 0x8d5f4a;
    caja(x0, x1, y0 - 0.12, y0, z0, z1, 'liso', 0xcfc8bc);
    cuad([x0, y0, z0], [x0, y0, z1], [xm, y1, zb], [xm, y1, za], 'liso', base);
    cuad([x1, y0, z0], [x1, y0, z1], [xm, y1, zb], [xm, y1, za], 'liso', base);
    cuad([x0, y0, z0], [xm, y0, z0], [x1, y0, z0], [xm, y1, za], 'liso', base);
    cuad([x0, y0, z1], [xm, y0, z1], [x1, y0, z1], [xm, y1, zb], 'liso', base);
    const w = paso * 0.36, r = 0.09;
    const nz = Math.floor((z1 - z0) / paso);
    for (let i = 1; i < nz; i++){
      const t = z0 + (z1 - z0) * i / nz;
      const d = Math.min(h, t - z0, z1 - t), yt = y0 + (y1 - y0) * d / h;
      for (let s = 0; s < 2; s++){
        const xe = s ? x1 : x0, xt = s ? x1 - d : x0 + d;
        const c = TEJAS[(i * 3 + s * 2 + (i % 4)) % 5];
        cuad([xe, y0, t - w], [xe, y0 + r, t], [xt, yt + r, t], [xt, yt, t - w], 'liso', c);
        cuad([xe, y0, t + w], [xe, y0 + r, t], [xt, yt + r, t], [xt, yt, t + w], 'liso', c);
      }
    }
    const nx = Math.floor((x1 - x0) / paso);
    for (let i = 1; i < nx; i++){
      const t = x0 + (x1 - x0) * i / nx;
      const d = Math.min(t - x0, x1 - t), yt = y0 + (y1 - y0) * d / h;
      for (let s = 0; s < 2; s++){
        const ze = s ? z1 : z0, zt = s ? z1 - d : z0 + d;
        const c = TEJAS[(i * 2 + s + (i % 3)) % 5];
        cuad([t - w, y0, ze], [t, y0 + r, ze], [t, yt + r, zt], [t - w, yt, zt], 'liso', c);
        cuad([t + w, y0, ze], [t, y0 + r, ze], [t, yt + r, zt], [t + w, yt, zt], 'liso', c);
      }
    }
    // hip and ridge caps
    const esquinas = [[x0, z0, za, 1], [x1, z0, za, -1], [x0, z1, zb, 1], [x1, z1, zb, -1]];
    for (const [ex, ez, rz, sx] of esquinas){
      const sz = rz > ez ? 1 : -1, k = 0.14;
      cuad([ex + sx * k, y0 + 0.02, ez], [ex, y0 + 0.13, ez], [xm, y1 + 0.12, rz], [xm, y1, rz - sz * k], 'liso', 0xb98a72);
      cuad([ex, y0 + 0.02, ez + sz * k], [ex, y0 + 0.13, ez], [xm, y1 + 0.12, rz], [xm - sx * k, y1, rz], 'liso', 0xa97860);
    }
    caja(xm - 0.13, xm + 0.13, y1 - 0.08, y1 + 0.12, za, zb, 'liso', 0xb17f67);
  }
  tejado(0.02, 11.95, -0.7, 21.95, 5.95, 8.35, 0.36);
  tejado(3.03, 8.97, 18.6, 29.35, 4.5, 5.7, 0.36);

  // rafter tails under the eaves
  for (let i = 0; i < 15; i++){
    const x = 0.55 + i * 0.54;
    caja(x, x + 0.1, 5.68, 5.83, -0.55, 0, 'liso', MADERA);
  }
  for (let i = 0; i < 27; i++){
    const z = 2.7 + i * 0.7;
    caja(X1, 11.75, 5.68, 5.83, z, z + 0.1, 'liso', MADERA);
    caja(0.12, X0, 5.68, 5.83, z, z + 0.1, 'liso', MADERA);
  }

  // ---------- chimney ----------
  caja(1.0, 1.65, 6.0, 7.75, 2.8, 3.45, 'liso', 0xd9d4ca);
  caja(0.9, 1.75, 7.45, 7.57, 2.7, 3.55, 'liso', 0xb9a998);
  for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++)
    caja(1.0 + i * 0.5, 1.15 + i * 0.5, 7.75, 8.05, 2.8 + j * 0.5, 2.95 + j * 0.5, 'liso', 0xcfc6b8);
  caja(1.15, 1.5, 7.75, 8.05, 2.95, 3.3, 'liso', 0x3b332d);
  caja(0.88, 1.77, 8.05, 8.15, 2.68, 3.57, 'liso', 0xa77b64);
  caja(1.08, 1.57, 8.15, 8.27, 2.88, 3.37, 'liso', 0xb58670);

  // ---------- helpers ----------
  function vent(cara, a0, a1, y0, y1, p, marco, nx, ny){
    const m = 0.14, e = 0.04;
    if (cara === 'frente'){
      caja(a0 - m, a1 + m, y0 - m, y1 + m, p - e, p, 'liso', MOLD);
      caja(a0 - 0.2, a1 + 0.2, y0 - 0.2, y0 - 0.1, p - 0.12, p, 'liso', BLANCO);
      ventana(cara, a0, a1, y0, y1, p - e, {vidrio: VID, marco, nx, ny});
    } else if (cara === 'fondo'){
      caja(a0 - m, a1 + m, y0 - m, y1 + m, p, p + e, 'liso', MOLD);
      ventana(cara, a0, a1, y0, y1, p + e, {vidrio: VID, marco, nx, ny});
    } else if (cara === 'der'){
      caja(p, p + e, y0 - m, y1 + m, a0 - m, a1 + m, 'liso', MOLD);
      ventana(cara, a0, a1, y0, y1, p + e, {vidrio: VID, marco, nx, ny});
    } else {
      caja(p - e, p, y0 - m, y1 + m, a0 - m, a1 + m, 'liso', MOLD);
      ventana(cara, a0, a1, y0, y1, p - e, {vidrio: VID, marco, nx, ny});
    }
  }
  function arco(cara, a0, a1, y0, yTop, p, material, color){
    const n = 10, r = (a1 - a0) / 2, c = (a0 + a1) / 2, ys = yTop - r;
    const P = (a, y) => cara === 'frente' ? [a, y, p] : [p, y, a];
    for (let i = 0; i < n; i++){
      const u = -Math.cos(Math.PI * i / n), v = -Math.cos(Math.PI * (i + 1) / n);
      const hu = ys + r * Math.sqrt(Math.max(0, 1 - u * u)), hv = ys + r * Math.sqrt(Math.max(0, 1 - v * v));
      cuad(P(c + r * u, y0), P(c + r * v, y0), P(c + r * v, hv), P(c + r * u, hu), material, color);
    }
  }

  // ---------- main facade, upper floor: three windows ----------
  for (const [a, b] of [[1.45, 2.5], [3.6, 4.65], [6.3, 7.35]])
    vent('frente', a, b, 3.85, 5.2, 0, 0x2b2320, 2, 2);
  // small plaque
  caja(3.8, 4.5, 3.28, 3.56, -0.04, 0, 'liso', 0xb98a45);
  // downpipe
  caja(0.62, 0.7, 0, 5.83, -0.09, 0, 'metal', 0xd8d6d0);

  // ---------- main facade, ground floor ----------
  // garage door with timber lintel and corbels
  caja(1.3, 4.8, 2.32, 2.5, -0.14, 0, 'liso', MADERA);
  for (let i = 0; i < 9; i++){
    const x = 1.36 + i * 0.41;
    caja(x, x + 0.12, 2.5, 2.7, -0.28, 0, 'liso', MADERA);
  }
  caja(1.25, 4.85, 2.7, 2.78, -0.32, 0, 'liso', MOLD);
  caja(1.42, 4.68, 0, 2.32, -0.05, 0, 'liso', VERDE);
  for (let i = 0; i < 9; i++)
    caja(1.44 + i * 0.4, 1.47 + i * 0.4, 0, 2.32, -0.08, -0.05, 'liso', VERDE3);
  // entrance arch
  arco('frente', 6.4, 7.9, 0, 2.62, -0.05, 'liso', MOLD);
  arco('frente', 6.55, 7.75, 0, 2.47, -0.07, 'liso', VERDE3);
  caja(7.13, 7.17, 0, 2.4, -0.1, 0, 'liso', VERDE2);
  caja(6.3, 8.0, 0, 0.15, -0.4, 0, 'concreto', 0xa9a49a);
  // arched window below the balcony
  arco('frente', 9.55, 10.75, 0.8, 2.5, -0.02, 'liso', MOLD);
  arco('frente', 9.67, 10.63, 0.9, 2.38, -0.04, 'vidrio', VID);
  for (let i = 0; i < 4; i++)
    caja(9.8 + i * 0.22, 9.83 + i * 0.22, 0.9, 2.25, -0.07, 0, 'metal', OSC);
  // wall lantern
  caja(8.35, 8.5, 2.1, 2.4, -0.18, 0, 'metal', OSC);

  // ---------- green enclosed timber balcony on the right corner ----------
  const bx0 = 8.4, bx1 = 11.8, bz0 = -0.6, bz1 = 2.3;
  caja(bx0, bx1, 3.0, 5.83, bz0, bz1, 'liso', VERDE);
  caja(bx0 - 0.05, bx1 + 0.06, 2.95, 3.1, bz0 - 0.06, bz1 + 0.05, 'liso', VERDE3);
  caja(bx0 - 0.05, bx1 + 0.06, 4.05, 4.17, bz0 - 0.06, bz1 + 0.05, 'liso', VERDE2);
  caja(bx0 - 0.03, bx1 + 0.04, 5.65, 5.83, bz0 - 0.04, bz1 + 0.03, 'liso', VERDE3);
  // corbels
  for (let i = 0; i < 7; i++){
    const x = bx0 + 0.05 + i * 0.52;
    caja(x, x + 0.14, 2.8, 2.96, bz0 + 0.02, 0, 'liso', VERDE3);
    caja(x, x + 0.14, 2.6, 2.8, bz0 + 0.27, 0, 'liso', VERDE3);
  }
  for (let i = 0; i < 5; i++){
    const z = 0.1 + i * 0.5;
    caja(X1, bx1 - 0.02, 2.8, 2.96, z, z + 0.14, 'liso', VERDE3);
    caja(X1, bx1 - 0.27, 2.6, 2.8, z, z + 0.14, 'liso', VERDE3);
  }
  // front: four lights in two pairs, panels below
  for (const a of [8.58, 9.3, 10.24, 10.96])
    ventana('frente', a, a + 0.66, 4.25, 5.6, bz0, {vidrio: 0x59666a, marco: VERDE2, grosor: 0.06, nx: 2, ny: 3});
  for (const x of [bx0, 10.02, bx1 - 0.12])
    caja(x, x + 0.14, 3.1, 5.7, bz0 - 0.05, bz0, 'liso', VERDE3);
  for (let i = 0; i < 16; i++){
    const x = bx0 + 0.18 + i * 0.2;
    caja(x, x + 0.07, 3.1, 4.05, bz0 - 0.035, bz0, 'liso', VERDE2);
  }
  // right return
  for (let i = 0; i < 3; i++){
    const z = bz0 + 0.17 + i * 0.92;
    ventana('der', z, z + 0.76, 4.25, 5.6, bx1, {vidrio: 0x59666a, marco: VERDE2, grosor: 0.06, nx: 2, ny: 3});
  }
  for (let i = 0; i < 14; i++){
    const z = bz0 + 0.1 + i * 0.2;
    caja(bx1, bx1 + 0.035, 3.1, 4.05, z, z + 0.07, 'liso', VERDE2);
  }
  // narrow left return
  ventana('izq', bz0 + 0.08, -0.06, 4.25, 5.6, bx0, {vidrio: 0x59666a, marco: VERDE2, grosor: 0.05, ny: 3});

  // ---------- right side: paired green windows ----------
  for (const z of [4.6, 9.0, 10.6, 14.8, 16.4])
    vent('der', z, z + 1.1, 3.8, 5.15, X1, VERDE2, 2, 2);
  vent('der', 19.4, 20.3, 3.8, 5.15, X1, VERDE2, 2, 2);
  for (const z of [0.6, 2.4]){
    arco('der', z, z + 1.0, 0.8, 2.4, X1 + 0.02, 'liso', MOLD);
    arco('der', z + 0.1, z + 0.9, 0.9, 2.3, X1 + 0.04, 'vidrio', VID);
  }
  // side door under a small tiled canopy
  caja(X1, X1 + 0.05, 0, 2.2, 6.3, 7.4, 'liso', VERDE);
  caja(X1, 11.85, 2.42, 2.5, 5.8, 7.9, 'liso', MADERA);
  cuad([11.88, 2.5, 5.75], [11.88, 2.5, 7.95], [X1, 2.95, 7.95], [X1, 2.95, 5.75], 'liso', 0xa9765c);
  for (let i = 0; i < 7; i++){
    const z = 5.8 + i * 0.34;
    cuad([11.88, 2.5, z], [11.88, 2.58, z + 0.07], [X1, 3.03, z + 0.07], [X1, 2.95, z], 'liso', TEJAS[i % 5]);
    cuad([11.88, 2.5, z + 0.14], [11.88, 2.58, z + 0.07], [X1, 3.03, z + 0.07], [X1, 2.95, z + 0.14], 'liso', TEJAS[i % 5]);
  }
  for (const z of [9.0, 10.6, 14.8, 16.4])
    vent('der', z, z + 1.1, 1.0, 2.3, X1, VERDE2, 2, 2);

  // ---------- left side ----------
  for (const z of [3.5, 8.5, 13.5, 18.0]){
    vent('izq', z, z + 1.05, 3.85, 5.15, X0, 0x2b2320, 2, 2);
    vent('izq', z, z + 1.05, 1.0, 2.3, X0, 0x2b2320, 2, 2);
  }

  // ---------- lower rear wing and back ----------
  for (const z of [23.2, 24.8, 27.0]){
    vent('der', z, z + 0.95, 2.75, 3.85, 8.6, VERDE2, 2, 2);
    vent('izq', z, z + 0.95, 2.75, 3.85, 3.4, VERDE2, 2, 2);
  }
  vent('der', 24.8, 25.75, 0.9, 2.0, 8.6, VERDE2, 2, 2);
  vent('fondo', 4.2, 5.3, 2.75, 3.85, 28.9, VERDE2, 2, 2);
  vent('fondo', 6.7, 7.8, 2.75, 3.85, 28.9, VERDE2, 2, 2);
  vent('fondo', 6.7, 7.8, 0.9, 2.0, 28.9, VERDE2, 2, 2);
  caja(4.2, 5.2, 0, 2.1, 28.9, 28.96, 'liso', VERDE);
  vent('fondo', 1.3, 2.3, 3.85, 5.1, ZB, VERDE2, 2, 2);
  vent('fondo', 9.4, 10.4, 3.85, 5.1, ZB, VERDE2, 2, 2);
}
