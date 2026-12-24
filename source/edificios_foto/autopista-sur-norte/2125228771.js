export const medidas = { ancho: 22.0, fondo: 29.3, alto: 18.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xa5654a, BRICK2 = 0x8c523c, DARK = 0x34353b, STEEL = 0x2b2c33;
  const TAN = 0xa08b6e, BLUE = 0x3f70b4, WHITE = 0xd9dadb, BAND = 0x585b5e;
  const GLASS = 0x46545e, FRAME = 0xa9a596, POLE = 0xc3c8d0, CONC = 0x8f8d88;

  // oblique box along a plan segment, offset towards the inside of the lot
  function obl(ax, az, bx, bz, o0, o1, y0, y1, mat, col){
    const L = Math.hypot(bx - ax, bz - az);
    const nx = -(bz - az) / L, nz = (bx - ax) / L;
    const P = (x, z, o, y) => [x + nx * o, y, z + nz * o];
    cuad(P(ax,az,o0,y0), P(bx,bz,o0,y0), P(bx,bz,o0,y1), P(ax,az,o0,y1), mat, col);
    cuad(P(bx,bz,o1,y0), P(ax,az,o1,y0), P(ax,az,o1,y1), P(bx,bz,o1,y1), mat, col);
    cuad(P(ax,az,o0,y1), P(bx,bz,o0,y1), P(bx,bz,o1,y1), P(ax,az,o1,y1), mat, col);
    cuad(P(ax,az,o1,y0), P(ax,az,o0,y0), P(ax,az,o0,y1), P(ax,az,o1,y1), mat, col);
    cuad(P(bx,bz,o0,y0), P(bx,bz,o1,y0), P(bx,bz,o1,y1), P(bx,bz,o0,y1), mat, col);
  }

  // ---------- parking yard floor ----------
  const G = 0x6b6b6c;
  caja(0.1, 6.5, 0, 0.06, 0.1, 20.6, 'concreto', G);
  caja(0.1, 4.0, 0, 0.06, 20.6, 23.8, 'concreto', G);
  caja(6.5, 11.4, 0, 0.06, 4.1, 20.5, 'concreto', G);
  caja(11.4, 16.1, 0, 0.06, 6.0, 20.3, 'concreto', G);
  cuad([6.5,0.06,0.1], [11.4,0.06,4.1], [6.5,0.06,4.1], [6.5,0.06,2.0], 'concreto', G);
  cuad([11.4,0.06,4.15], [16.1,0.06,6.0], [11.4,0.06,6.0], [11.4,0.06,5.0], 'concreto', G);

  // ---------- perimeter walls of the yard ----------
  function muroX(x0, x1, z0, z1){
    caja(x0, x1, 0, 2.3, z0, z1, 'liso', WHITE);
    caja(x0, x1, 2.3, 3.2, z0, z1, 'liso', BLUE);
  }
  muroX(0.1, 0.28, 0.2, 23.8);
  muroX(0.28, 4.0, 23.6, 23.8);
  muroX(3.85, 4.03, 20.6, 23.6);
  muroX(4.03, 16.1, 20.1, 20.3);
  // street-facing windows at the back of the yard (inferred, hidden by the fence in the photos)
  for (let i = 0; i < 4; i++){
    const a = 4.6 + i * 2.8;
    ventana('frente', a, a + 2.3, 0.6, 2.2, 20.1, {vidrio: GLASS, marco: FRAME, nx: 2});
  }

  // ---------- steel fence, following the lot line ----------
  const segs = [[0.05, 0, 6.5, 0], [6.5, 0, 11.4, 4.1], [11.4, 4.1, 16.1, 6.0]];
  segs.forEach((s, k) => {
    const [ax, az, bx, bz] = s;
    const L = Math.hypot(bx - ax, bz - az);
    const ux = (bx - ax) / L, uz = (bz - az) / L, nx = -uz, nz = ux;
    const at = (t, o, y) => [ax + ux * t + nx * o, y, az + uz * t + nz * o];
    obl(ax, az, bx, bz, 0.12, 0.17, 0.05, 3.15, 'metal', TAN);
    obl(ax, az, bx, bz, 0.05, 0.13, 0, 0.95, 'metal', 0x35343a);
    [0.95, 2.0, 3.12].forEach(y => obl(ax, az, bx, bz, 0.04, 0.13, y, y + 0.09, 'metal', STEEL));
    // bars
    const n = Math.round(L / 0.16);
    for (let i = 0; i < n; i++){
      const t = (i + 0.5) * L / n;
      cuad(at(t - 0.032, 0.03, 0.95), at(t + 0.032, 0.03, 0.95),
           at(t + 0.032, 0.03, 3.3), at(t - 0.032, 0.03, 3.3), 'metal', STEEL);
    }
    // posts
    const m = Math.max(2, Math.round(L / 2.2));
    for (let i = 0; i <= m; i++){
      const t = Math.min(L - 0.06, Math.max(0.06, i * L / m));
      const a = at(t - 0.05, 0, 0), b = at(t + 0.05, 0, 0);
      obl(a[0], a[2], b[0], b[2], 0.02, 0.18, 0, 3.35, 'metal', STEEL);
    }
    // folded relief of the lower panels
    for (let i = 0; i < m; i++){
      const t0 = i * L / m + 0.12, t1 = (i + 1) * L / m - 0.12, tm = (t0 + t1) / 2;
      cuad(at(t0, 0.045, 0.15), at(t1, 0.045, 0.15), at(tm + 0.05, 0.045, 0.8), at(tm - 0.05, 0.045, 0.8), 'metal', 0x45434a);
    }
    // razor wire
    const w = Math.round(L / 0.3);
    for (let i = 0; i < w; i++){
      const t = i * L / w, d = L / w;
      cuad(at(t, 0.09, 3.18), at(t + 0.03, 0.09, 3.18), at(t + d * 0.6, 0.09, 3.68), at(t + d * 0.6 - 0.03, 0.09, 3.68), 'metal', 0x8d9096);
      cuad(at(t + d * 0.6 - 0.03, 0.09, 3.68), at(t + d * 0.6, 0.09, 3.68), at(t + d, 0.09, 3.18), at(t + d - 0.03, 0.09, 3.18), 'metal', 0x8d9096);
    }
    // dark square plates on the fence
    if (k < 2){
      const c = k === 0 ? 2.6 : 2.4;
      cuad(at(c, 0.02, 2.2), at(c + 0.75, 0.02, 2.2), at(c + 0.75, 0.02, 3.1), at(c, 0.02, 3.1), 'metal', 0x26262c);
    }
  });

  // ---------- two-storey brick building (right wing) ----------
  const X0 = 16.1, X1 = 22, F = 0.66;
  caja(X0, X1, 0, 6.75, F, 20.3, 'ladrillo', BRICK);
  caja(16.95, X1, 0, 6.75, 20.3, 24.7, 'ladrillo', BRICK);
  caja(14.05, 21.95, 0, 3.6, 24.95, 28.75, 'ladrillo', BRICK2);
  caja(16.95, 21.95, 0, 3.6, 24.7, 24.95, 'ladrillo', BRICK2);
  techo(X0 + 0.2, X1 - 0.2, F + 0.2, 20.1, 6.77, 'concreto', CONC);
  techo(17.1, X1 - 0.2, 20.1, 24.5, 6.77, 'concreto', CONC);
  techo(14.05, 21.95, 24.95, 28.75, 3.62, 'concreto', CONC);
  // parapets
  caja(X0, X1, 6.75, 7.05, F, F + 0.2, 'ladrillo', BRICK2);
  caja(X0, X0 + 0.2, 6.75, 7.05, F + 0.2, 20.3, 'liso', DARK);
  caja(X1 - 0.2, X1, 6.75, 7.05, F + 0.2, 24.7, 'ladrillo', BRICK2);
  caja(16.95, X1 - 0.2, 6.75, 7.05, 24.5, 24.7, 'ladrillo', BRICK2);
  caja(X0 + 0.2, 17.1, 6.75, 7.05, 20.1, 20.3, 'liso', DARK);
  // soldier courses and grey concrete band
  caja(X0, X1, 6.32, 6.42, F - 0.025, F, 'ladrillo', BRICK2);
  caja(X0, X1, 3.05, 3.38, F - 0.02, F, 'ladrillo', BRICK2);
  caja(X0, X1, 3.38, 3.8, F - 0.07, F, 'concreto', BAND);
  // black party wall over the yard, with blue lower strip
  pano('izq', F, 20.3, 0, 7.05, X0 - 0.012, 'liso', DARK);
  pano('izq', 6.2, 20.1, 2.5, 3.6, X0 - 0.025, 'liso', BLUE);
  caja(X0 - 0.06, X0 + 0.1, 0, 3.4, F - 0.03, F + 0.12, 'metal', 0x2d3c63);

  // ground floor openings
  ventana('frente', 16.95, 17.95, 0.85, 2.9, F, {vidrio: GLASS, marco: FRAME, grosor: 0.08});
  caja(16.9, 18.0, 0.77, 0.85, F - 0.06, F, 'concreto', FRAME);
  ventana('frente', 18.5, 20.75, 0.85, 2.9, F, {vidrio: GLASS, marco: FRAME, grosor: 0.08, nx: 2});
  caja(18.5, 20.75, 0.08, 0.85, F - 0.05, F, 'liso', 0xb3b2a4);
  for (let i = 0; i < 6; i++){ // graffiti strokes
    const a = 18.85 + i * 0.22;
    cuad([a, 0.3, F - 0.06], [a + 0.04, 0.3, F - 0.06], [a + 0.18, 0.62 - (i % 2) * 0.12, F - 0.06], [a + 0.14, 0.62 - (i % 2) * 0.12, F - 0.06], 'liso', 0x2c2c30);
  }
  ventana('frente', 20.98, 21.88, 0.85, 2.9, F, {vidrio: GLASS, marco: 0xd0d2d2, grosor: 0.07});
  for (let i = 0; i < 5; i++){
    const a = 21.11 + i * 0.15;
    caja(a, a + 0.025, 0.87, 2.88, F - 0.08, F, 'metal', 0xdadcdc);
  }

  // upper floor openings
  ventana('frente', 18.3, 19.05, 4.65, 5.4, F, {vidrio: 0x39434c, marco: 0x4a3a33, grosor: 0.08, nx: 3});
  ventana('frente', 19.6, 20.85, 4.55, 6.1, F, {vidrio: 0x5b6d7a, marco: 0x33302f, grosor: 0.08, nx: 2});
  ventana('frente', 21.1, 21.88, 4.55, 6.1, F, {vidrio: 0x5b6d7a, marco: 0x33302f, grosor: 0.08});
  [[18.25, 19.1, 4.57], [19.55, 20.9, 4.47], [21.05, 21.93, 4.47]].forEach(s =>
    caja(s[0], s[1], s[2], s[2] + 0.08, F - 0.05, F, 'ladrillo', BRICK2));

  // back elevation (inferred)
  rejilla(17.2, 21.8, 4.2, 6.3, 3, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 24.7, {vidrio: GLASS, marco: 0x4a3a33, nx: 2}), {margenX: 0.3, margenY: 0.3});
  rejilla(14.5, 21.5, 0.8, 3.0, 3, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 28.75, {vidrio: GLASS, marco: 0x4a3a33, nx: 2}), {margenX: 0.5, margenY: 0.3});

  // roof: blue water tanks and stair housing
  [[18.6, 3.2], [20.1, 3.4]].forEach(t => {
    caja(t[0] - 0.55, t[0] + 0.55, 6.75, 6.9, t[1] - 0.55, t[1] + 0.55, 'concreto', CONC);
    const r = 0.5;
    for (let i = 0; i < 8; i++){
      const a = i * Math.PI / 4, b = (i + 1) * Math.PI / 4;
      const c0 = Math.cos(a), s0 = Math.sin(a), c1 = Math.cos(b), s1 = Math.sin(b);
      cuad([t[0] + r*c0, 6.9, t[1] + r*s0], [t[0] + r*c1, 6.9, t[1] + r*s1],
           [t[0] + r*c1, 7.7, t[1] + r*s1], [t[0] + r*c0, 7.7, t[1] + r*s0], 'liso', 0x2f6fc4);
      cuad([t[0] + r*c0, 7.7, t[1] + r*s0], [t[0] + r*c1, 7.7, t[1] + r*s1],
           [t[0] + 0.2*c1, 7.9, t[1] + 0.2*s1], [t[0] + 0.2*c0, 7.9, t[1] + 0.2*s0], 'liso', 0x2a62ae);
    }
    techo(t[0] - 0.2, t[0] + 0.2, t[1] - 0.2, t[1] + 0.2, 7.9, 'liso', 0x2a62ae);
  });
  caja(18.5, 21.5, 6.75, 8.7, 13, 17, 'ladrillo', BRICK2);
  techo(18.4, 21.6, 12.9, 17.1, 8.72, 'concreto', CONC);
  // clerestory of the stair housing (inferred)
  ventana('frente', 18.7, 21.3, 7.2, 8.45, 13, {vidrio: GLASS, marco: 0x4a3a33, nx: 3});

  // ---------- billboard on its steel pole ----------
  const px = 12.9, pz = 16.3, R = 0.36, B0 = 14.5, B1 = 18.5, Z0 = 5.3, Z1 = 16.9;
  function tubo(r, y0, y1, col){
    for (let i = 0; i < 10; i++){
      const a = i * Math.PI / 5, b = (i + 1) * Math.PI / 5;
      cuad([px + r*Math.cos(a), y0, pz + r*Math.sin(a)], [px + r*Math.cos(b), y0, pz + r*Math.sin(b)],
           [px + r*Math.cos(b), y1, pz + r*Math.sin(b)], [px + r*Math.cos(a), y1, pz + r*Math.sin(a)], 'metal', col);
    }
  }
  tubo(R, 0, B0 - 0.2, POLE);
  tubo(R + 0.06, 0, 0.35, 0x9aa0a8);
  tubo(R + 0.05, 9.0, 9.2, 0xa8aeb6);
  // ladder on the pole
  caja(px - 0.22, px - 0.18, 2.8, B0, pz + 0.3, pz + 0.55, 'metal', 0x7c828b);
  caja(px + 0.18, px + 0.22, 2.8, B0, pz + 0.3, pz + 0.55, 'metal', 0x7c828b);
  for (let y = 3; y < B0; y += 0.45) caja(px - 0.2, px + 0.2, y, y + 0.04, pz + 0.48, pz + 0.53, 'metal', 0x7c828b);
  // main beam and panel
  caja(px - 0.3, px + 0.3, B0 - 0.45, B0, Z0, Z1, 'metal', 0x3a3e48);
  caja(px + 0.1, px + 0.3, B0, B1, Z0, Z1, 'metal', 0x23252c);
  // printed face looking right (+x)
  const S = px + 0.3;
  pano('der', Z0 + 0.1, Z1 - 0.1, B0 + 0.1, B1 - 0.1, S + 0.012, 'liso', 0x1d1a1f);
  pano('der', 8.4, 11.6, B0 + 0.1, B1 - 0.1, S + 0.02, 'liso', 0x6b3518);
  pano('der', 11.6, 13.4, B0 + 0.1, B1 - 0.1, S + 0.02, 'liso', 0xc06a22);
  pano('der', 12.1, 13.0, B0 + 0.5, B1 - 1.0, S + 0.028, 'liso', 0xe9a040);
  [[9.0, 9.9], [10.3, 11.1]].forEach(f => {
    pano('der', f[0], f[1], B0 + 0.1, B0 + 2.5, S + 0.036, 'liso', 0x24242b);
    pano('der', f[0] + 0.25, f[1] - 0.25, B0 + 2.5, B0 + 3.1, S + 0.036, 'liso', 0x9a6a4e);
  });
  aviso('der', 5.6, 8.9, B0 + 2.15, B0 + 3.0, S + 0.045, 'PARIS', {fondo: 0x1d1a1f, tinta: 0xf2f2f2});
  aviso('der', 5.6, 8.9, B0 + 1.6, B0 + 2.1, S + 0.045, 'BAJO FUEGO', {fondo: 0x1d1a1f, tinta: 0xf2f2f2});
  aviso('der', 13.7, 16.6, B0 + 1.7, B0 + 2.4, S + 0.045, 'UNIVERSAL', {fondo: 0x1d1a1f, tinta: 0xffffff});
  aviso('der', 13.7, 16.6, B0 + 3.1, B0 + 3.5, S + 0.045, '#UnNuevoAtaque', {fondo: 0x1d1a1f, tinta: 0xf0a030});
  aviso('der', 13.7, 16.6, B0 + 0.4, B0 + 0.8, S + 0.045, 'DIRECTV GO', {fondo: 0x1d1a1f, tinta: 0xe8e8e8});
  aviso('der', 10.6, 12.8, B0 - 0.42, B0 - 0.05, S + 0.02, 'OUTDOOR', {fondo: 0x8a9298, tinta: 0x3a3e48});
  // steel lattice behind the panel (seen from the left)
  const XB = px - 0.95, LAT = 0x555a64;
  const nb = 9;
  for (let i = 0; i <= nb; i++){
    const z = Z0 + 0.04 + i * (Z1 - Z0 - 0.14) / nb;
    caja(XB, XB + 0.07, B0 - 0.4, B1 + 0.1, z, z + 0.07, 'metal', LAT);
    for (let j = 0; j < 5; j++){
      const y = B0 - 0.3 + j * 1.05;
      caja(XB, px + 0.12, y, y + 0.06, z, z + 0.06, 'metal', LAT);
      if (j < 4) cuad([XB + 0.03, y, z + 0.03], [XB + 0.1, y, z + 0.03],
                      [px + 0.12, y + 1.05, z + 0.03], [px + 0.05, y + 1.05, z + 0.03], 'metal', LAT);
    }
  }
  for (let j = 0; j < 5; j++){
    const y = B0 - 0.3 + j * 1.05;
    caja(XB, XB + 0.06, y, y + 0.07, Z0, Z1, 'metal', LAT);
  }
  // catwalks
  caja(XB, px - 0.3, B0 - 0.36, B0 - 0.3, Z0, Z1, 'metal', 0x4a4e57);
  caja(px + 0.3, px + 0.95, B0 - 0.45, B0 - 0.39, Z0, Z1, 'metal', 0x4a4e57);
  // diagonal brace from pole to beam
  const h = 0.09;
  [-h, h].forEach(d => {
    cuad([px + d, 10.4, pz - 0.3], [px + d, 10.65, pz - 0.3], [px + d, B0 - 0.4, 11.4], [px + d, B0 - 0.4, 11.15], 'metal', POLE);
  });
  cuad([px - h, 10.4, pz - 0.3], [px + h, 10.4, pz - 0.3], [px + h, B0 - 0.4, 11.15], [px - h, B0 - 0.4, 11.15], 'metal', POLE);
  cuad([px - h, 10.65, pz - 0.3], [px + h, 10.65, pz - 0.3], [px + h, B0 - 0.4, 11.4], [px - h, B0 - 0.4, 11.4], 'metal', POLE);
}
