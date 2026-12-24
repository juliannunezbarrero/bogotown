export const medidas = { ancho: 10.8, fondo: 11.5, alto: 14 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d9d8, NAVY = 0x252d3f, NEGRO = 0x1c1d20, TOLDO = 0x2b2c30, ROJO = 0xb8202c;
  const MADERA = 0x6e3524, VID = 0x2a2f35, MARCO = 0x1d1d1f, METAL = 0xaab0b5;
  const XL = 1.2, XC = 1.45, ZC = 0.25, ZF = 11.5, XR = 10.8, TOP = 12.2, ROOF = 11.7;

  // Wall skin with real openings; holes = [a0, a1, y0, y1]
  function muro(cara, a0, a1, y0, y1, d0, d1, holes, mat, color){
    const e = [a0, a1];
    holes.forEach(h => { [h[0], h[1]].forEach(v => { if (v > a0 && v < a1) e.push(v); }); });
    e.sort((m, n) => m - n);
    const bloque = (u0, u1, v0, v1) => {
      if (u1 - u0 < 0.001 || v1 - v0 < 0.001) return;
      if (cara === 'frente') caja(u0, u1, v0, v1, d0, d1, mat, color);
      else caja(d0, d1, v0, v1, u0, u1, mat, color);
    };
    for (let i = 0; i < e.length - 1; i++) {
      const u0 = e[i], u1 = e[i + 1];
      if (u1 - u0 < 0.001) continue;
      const m = (u0 + u1) / 2;
      const hs = holes.filter(h => h[0] < m && h[1] > m).sort((p, q) => p[2] - q[2]);
      let y = y0;
      hs.forEach(h => { bloque(u0, u1, y, h[2]); y = h[3]; });
      bloque(u0, u1, y, y1);
    }
  }

  // Window with narrow side panes and a wide centre pane
  function vent3(cara, a0, a1, y0, y1, p, vidrio){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: vidrio, marco: MARCO, grosor: 0.06});
    const w = a1 - a0;
    [a0 + w * 0.15, a1 - w * 0.15].forEach(c => {
      if (cara === 'frente') caja(c - 0.03, c + 0.03, y0, y1, p - 0.07, p, 'liso', MARCO);
      else caja(p - 0.07, p, y0, y1, c - 0.03, c + 0.03, 'liso', MARCO);
    });
  }

  // ---------- MAIN VOLUME ----------
  caja(XC, XR, 0, ROOF, ZC, ZF, 'concreto', BLANCO);
  techo(XC, XR, ZC, ZF, ROOF + 0.02, 'concreto', 0x77777a);

  // ---------- MAIN FACADE ----------
  const hIzq = [
    [4.5, 6.8, 3.85, 5.5], [4.5, 6.8, 6.75, 8.3],
    [4.7, 5.08, 9.75, 11.05], [6.6, 6.94, 9.85, 11.1],
    [7.06, 7.34, 3.75, 5.5], [7.06, 7.34, 6.15, 8.35], [7.06, 7.34, 9.3, 11.15]
  ];
  const hDer = [
    [7.85, 10.25, 3.85, 5.5], [7.85, 10.25, 6.75, 8.3], [7.85, 10.25, 9.6, 11.1]
  ];
  muro('frente', XL, 7.6, 0, TOP, 0, ZC, hIzq, 'concreto', BLANCO);
  muro('frente', 7.6, XR, 0, TOP - 0.05, 0.1, ZC, hDer, 'concreto', BLANCO);
  vent3('frente', 4.5, 6.8, 3.85, 5.5, ZC, VID);
  vent3('frente', 4.5, 6.8, 6.75, 8.3, ZC, 0x77736a);
  for (let i = 2; i < hIzq.length; i++) {
    const h = hIzq[i];
    ventana('frente', h[0], h[1], h[2], h[3], ZC, {vidrio: VID, marco: MARCO, grosor: 0.04});
  }
  hDer.forEach(h => vent3('frente', h[0], h[1], h[2], h[3], ZC, VID));
  // window sills
  caja(4.42, 6.88, 6.67, 6.75, -0.05, 0.1, 'concreto', 0xb9b8b5);
  caja(4.42, 6.88, 3.77, 3.85, -0.05, 0.1, 'concreto', 0xc4c3c0);

  // ---------- CORNER GLASS BAY ----------
  const bx0 = 1.27, bx1 = 2.75, bz = -0.65;
  caja(bx0, bx1, 3.3, 11.0, bz, 0, 'liso', NEGRO);
  caja(1.2, 2.83, 3.3, 3.55, -0.73, 0, 'concreto', 0xb5b5b3);
  caja(1.2, 2.83, 8.2, 8.75, -0.76, 0, 'concreto', BLANCO);
  caja(1.2, 2.83, 11.0, 11.12, -0.75, 0, 'liso', 0x3a3b3f);
  [[3.57, 5.85, 0x20252b, 1, 1], [5.9, 8.18, 0x8a7251, 2, 2], [8.77, 10.98, 0x24292f, 1, 1]].forEach(b => {
    const o = {vidrio: b[2], marco: b[2] === 0x8a7251 ? 0x4c4133 : MARCO, grosor: 0.05, saliente: 0.04};
    ventana('frente', bx0, bx1, b[0], b[1], bz, {...o, nx: b[3], ny: b[4]});
    ventana('der', bz, 0, b[0], b[1], bx1, {...o, nx: 1, ny: b[4]});
    ventana('izq', bz, 0, b[0], b[1], bx0, {...o, nx: 1, ny: b[4]});
  });

  // ---------- LEFT STREET FACADE ----------
  const hLado = [];
  [[3.85, 5.5], [6.75, 8.3], [9.6, 11.1]].forEach(f => {
    hLado.push([1.3, 4.2, f[0], f[1]]);
    hLado.push([7.9, 10.95, f[0], f[1]]);
  });
  muro('izq', ZC, ZF, 3.6, TOP, XL, XC, hLado, 'concreto', BLANCO);
  hLado.forEach((h, i) => vent3('izq', h[0], h[1], h[2], h[3], XC, i === 3 ? 0x7d776b : VID));
  // proud, slightly taller central panel and projecting top band
  caja(1.12, XL, 3.6, 12.42, 4.5, 7.25, 'concreto', 0xdededd);
  caja(XL, XC, TOP, 12.42, 4.5, 7.25, 'concreto', 0xdededd);
  caja(1.04, XL, 11.2, 12.25, 7.15, ZF, 'concreto', BLANCO);
  // downpipe
  caja(1.1, XL, 3.6, 11.2, 11.28, 11.38, 'liso', 0xc6c6c4);

  // Ground floor, navy
  const hBajo = [[5.0, 6.8, 0.1, 2.75], [7.6, 9.55, 0.85, 2.6], [9.65, 10.25, 0.05, 2.6], [10.35, 11.1, 0.05, 2.6]];
  muro('izq', ZC, ZF, 0, 3.6, XL, XC, hBajo, 'liso', NAVY);
  caja(1.1, XL, 3.5, 3.62, 4.6, ZF, 'liso', 0x1d2435);
  // Entrance with iron gate
  ventana('izq', 5.0, 6.8, 0.1, 2.75, XC, {vidrio: 0x1b1d21, marco: NEGRO, nx: 2, ny: 1});
  for (let i = 0; i <= 14; i++) {
    const z = 5.03 + i * (1.74 / 14);
    caja(1.23, 1.26, 0.1, 2.75, z - 0.013, z + 0.013, 'metal', 0x18191b);
  }
  [0.12, 0.95, 1.85, 2.3, 2.7].forEach(y => caja(1.22, 1.27, y, y + 0.05, 5.0, 6.8, 'metal', 0x18191b));
  aviso('izq', 6.88, 7.3, 2.45, 2.65, 1.18, '12-55', {fondo: NAVY, tinta: 0xe8e8e8});
  // Babbka Bar shopfront
  ventana('izq', 7.6, 9.55, 0.85, 2.6, XC, {vidrio: 0x3a3632, marco: NEGRO, nx: 2});
  pano('izq', 9.65, 10.25, 0.05, 2.6, XC - 0.02, 'vidrio', 0x2b2420);
  ventana('izq', 10.35, 11.1, 0.05, 2.6, XC, {vidrio: 0x26313a, marco: NEGRO, grosor: 0.1});
  // Row of little white houses painted on the shop window
  for (let i = 0; i < 8; i++) {
    const z = 7.75 + i * 0.21, h = 0.16 + (i % 3) * 0.05;
    caja(1.36, 1.4, 1.2, 1.2 + h, z, z + 0.16, 'liso', 0xe6e6e2);
  }
  caja(1.36, XC, 1.14, 1.2, 7.6, 9.55, 'liso', 0xe6e6e2);
  // Babbka awning
  const t0 = 7.4, t1 = 11.35;
  cuad([0.35, 2.7, t0], [0.35, 2.7, t1], [XL, 3.5, t1], [XL, 3.5, t0], 'liso', TOLDO);
  [t0, t1].forEach(z => cuad([0.35, 2.7, z], [XL, 3.5, z], [XL, 2.7, z], [0.7, 2.7, z], 'liso', TOLDO));
  caja(0.33, XL, 2.65, 2.71, t0, t1, 'liso', NEGRO);
  caja(0.33, 0.39, 2.38, 2.71, t0, t1, 'liso', NEGRO);
  aviso('izq', 7.6, 9.0, 2.42, 2.66, 0.315, 'BABBKA BAR', {fondo: NEGRO, tinta: 0xf0f0f0});

  // ---------- MANHATTAN GLAZED TERRACE ----------
  const ZT = -1.25, XT = 0.15, ZE = 4.6;
  caja(XT, 10.7, 0, 2.85, ZT, 0.05, 'liso', 0x2a2422);
  caja(XT, 1.25, 0, 2.85, 0.05, ZE, 'liso', 0x2a2422);
  caja(0.05, 10.75, 0, 0.13, -1.37, 0, 'concreto', 0x8c877f);
  caja(0.05, 1.2, 0, 0.13, 0, ZE + 0.05, 'concreto', 0x8c877f);
  const px = [0.2, 2.75, 5.05, 7.4, 9.75];
  for (let i = 0; i < px.length - 1; i++) {
    ventana('frente', px[i] + 0.06, px[i + 1] - 0.06, 0.42, 2.4, ZT, {vidrio: 0x4a5250, marco: 0x2a2523, grosor: 0.04, saliente: 0.04});
    caja(px[i], px[i + 1], 0.13, 0.42, ZT - 0.05, ZT, 'metal', 0x25272b);
  }
  px.forEach(x => caja(x - 0.07, x + 0.07, 0.1, 2.5, -1.37, ZT, 'liso', MADERA));
  // Dark slatted menu panel at the right end
  for (let i = 0; i < 13; i++) {
    const y = 0.2 + i * 0.165;
    caja(9.85, 10.7, y, y + 0.115, -1.32, ZT, 'liso', 0x35292a);
  }
  // Terrace side facing the left street
  const pz = [-1.2, 0.8, 2.7, 4.5];
  for (let i = 0; i < pz.length - 1; i++) {
    ventana('izq', pz[i] + 0.06, pz[i + 1] - 0.06, 0.42, 2.4, XT, {vidrio: 0x4a5250, marco: 0x2a2523, grosor: 0.04, saliente: 0.04});
    caja(XT - 0.05, XT, 0.13, 0.42, pz[i], pz[i + 1], 'metal', 0x25272b);
  }
  pz.forEach(z => caja(0.04, XT, 0.1, 2.5, z - 0.07, z + 0.07, 'liso', MADERA));
  ventana('fondo', 0.25, 1.1, 0.42, 2.4, ZE, {vidrio: 0x4a5250, marco: MADERA, saliente: 0.04});
  ventana('der', -1.15, -0.05, 0.42, 2.4, 10.7, {vidrio: 0x4a5250, marco: MADERA, saliente: 0.04});

  // Hipped dark awning wrapping the corner
  const ya = 2.88, yb = 3.62, zv = -1.48, xv = 0.02, ze = 4.75;
  cuad([xv, ya, zv], [10.78, ya, zv], [10.78, yb, 0.1], [XL, yb, 0], 'liso', TOLDO);
  cuad([xv, ya, ze], [xv, ya, zv], [XL, yb, 0], [XL, yb, ze], 'liso', TOLDO);
  cuad([10.78, ya, zv], [10.78, yb, 0.1], [10.78, ya, 0.1], [10.78, ya, -0.7], 'liso', TOLDO);
  cuad([xv, ya, ze], [XL, yb, ze], [XL, ya, ze], [0.6, ya, ze], 'liso', TOLDO);
  // awning seams
  for (let i = 1; i < 9; i++) {
    const x = 1.2 + i * 1.12;
    cuad([x, ya + 0.012, zv], [x + 0.03, ya + 0.012, zv], [x + 0.03, yb + 0.012, 0], [x, yb + 0.012, 0], 'liso', 0x3b3c41);
  }
  // soffit and red valance
  caja(0.03, 10.77, 2.8, 2.87, -1.46, 0, 'liso', 0x3a2a28);
  caja(0.03, XL, 2.8, 2.87, 0, ze, 'liso', 0x3a2a28);
  caja(0.02, 10.78, 2.33, 2.89, -1.48, -1.42, 'liso', ROJO);
  caja(0.02, 0.08, 2.33, 2.89, -1.42, ze, 'liso', ROJO);
  caja(10.72, 10.78, 2.33, 2.89, -1.42, 0, 'liso', ROJO);
  caja(0.08, XL, 2.33, 2.89, ze - 0.06, ze, 'liso', ROJO);
  const R = {fondo: ROJO, tinta: 0xf6f0ee};
  aviso('frente', 0.1, 1.45, 2.44, 2.8, -1.495, 'MANHATTAN', R);
  aviso('frente', 1.75, 3.2, 2.52, 2.72, -1.495, 'DELICATESSEN', R);
  aviso('frente', 4.4, 7.4, 2.36, 2.87, -1.495, 'MANHATTAN', R);
  aviso('frente', 8.95, 10.55, 2.52, 2.72, -1.495, 'DELICATESSEN', R);
  aviso('izq', 2.75, 4.35, 2.52, 2.72, 0.005, 'DELICATESSEN', R);
  aviso('izq', -0.9, 2.0, 2.36, 2.87, 0.005, 'MANHATTAN', R);

  // ---------- METAL EXHAUST DUCT ----------
  caja(10.42, 10.76, 3.3, 13.0, -0.24, 0.12, 'metal', METAL);
  for (let i = 0; i < 9; i++) {
    const y = 4.1 + i * 1.02;
    caja(10.4, 10.78, y, y + 0.05, -0.26, 0.12, 'metal', 0x5d6368);
  }
  caja(10.42, 10.76, 12.65, 13.0, 0.12, 1.5, 'metal', METAL);
  caja(10.42, 10.76, ROOF, 12.65, 1.15, 1.5, 'metal', METAL);
  caja(10.31, 10.38, 3.5, 12.1, 0.02, 0.1, 'liso', 0x55585a);

  // ---------- PARAPETS AND ROOF ----------
  caja(XC, XR, ROOF, TOP - 0.05, ZF - 0.18, ZF, 'concreto', 0xcfcfcd);
  caja(XR - 0.18, XR, ROOF, TOP - 0.05, ZC, ZF - 0.18, 'concreto', 0xcfcfcd);
  caja(XL, 7.6, TOP, TOP + 0.04, -0.03, ZC, 'liso', 0x6c6e72);
  caja(7.6, 10.42, TOP - 0.05, TOP - 0.01, 0.07, ZC, 'liso', 0x6c6e72);
  caja(XL - 0.03, XC, TOP, TOP + 0.04, ZC, 4.5, 'liso', 0x6c6e72);
  // roof hatch
  caja(4.8, 6.4, ROOF, 12.05, 6, 7.6, 'concreto', 0xb8b8b5);
  techo(4.9, 6.3, 6.1, 7.5, 12.07, 'vidrio', 0x59656c);

  // Water tank on its steel stand
  const cx = 9.55, cz = 1.35, r = 0.52, ty0 = 12.75, ty1 = 13.65;
  [-0.42, 0.42].forEach(dx => [-0.42, 0.42].forEach(dz =>
    caja(cx + dx - 0.035, cx + dx + 0.035, ROOF, ty0, cz + dz - 0.035, cz + dz + 0.035, 'metal', 0x3c3f42)));
  caja(cx - 0.5, cx + 0.5, ty0 - 0.08, ty0, cz - 0.5, cz + 0.5, 'metal', 0x3c3f42);
  caja(cx - 0.46, cx + 0.46, 12.25, 12.3, cz - 0.46, cz - 0.4, 'metal', 0x3c3f42);
  const N = 14;
  const pt = (i, rad, y) => {
    const t = i * 2 * Math.PI / N;
    return [cx + rad * Math.cos(t), y, cz + rad * Math.sin(t)];
  };
  for (let i = 0; i < N; i++) {
    cuad(pt(i, r, ty0), pt(i + 1, r, ty0), pt(i + 1, r, ty1), pt(i, r, ty1), 'metal', 0xc9cccd);
    cuad(pt(i, r, ty1), pt(i + 1, r, ty1), pt(i + 1, 0.2, 13.88), pt(i, 0.2, 13.88), 'metal', 0xdadcdc);
  }
  caja(cx - 0.2, cx + 0.2, 13.8, 13.95, cz - 0.2, cz + 0.2, 'metal', 0xc9cccd);

  // ---------- BACK (inferred) ----------
  [[3.95, 5.3], [6.8, 8.15], [9.65, 11.0]].forEach(f => {
    ventana('fondo', 2.6, 4.4, f[0], f[1], ZF - 0.07, {vidrio: VID, marco: MARCO, saliente: 0.07, nx: 2});
    ventana('fondo', 7.4, 9.2, f[0], f[1], ZF - 0.07, {vidrio: VID, marco: MARCO, saliente: 0.07, nx: 2});
    pano('fondo', 2.67, 4.33, f[0] + 0.07, f[1] - 0.07, ZF - 0.002, 'vidrio', VID);
    pano('fondo', 7.47, 9.13, f[0] + 0.07, f[1] - 0.07, ZF - 0.002, 'vidrio', VID);
  });
}
