export const medidas = { ancho: 30.1, fondo: 27.7, alto: 19.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdcdcd7, BL2 = 0xcfcfca, PAN = 0xa1968a, MET = 0x474c50, NEG = 0x1b1d1f;
  const VID = 0x6d6860, VOS = 0x2b2a28, AZUL = 0x7f9db0, TEJ = 0x6b544a, GRAD = 0x8a6a45, VER = 0x4c6535, GRIS = 0x8d8d89;
  const P = 1.5;               // main wall plane
  const Y2 = 5.7, H = 2.55;    // second floor level, storey height
  const YT = 16.6;             // main roof
  const X0 = 4.4, X1 = 25.55;  // tower ends

  // vertical oblique panel, offset outwards (towards the street)
  function obl(xa, za, xb, zb, y0, y1, mat, col, off){
    if (xa > xb) { let t = xa; xa = xb; xb = t; t = za; za = zb; zb = t; }
    const dx = xb - xa, dz = zb - za, L = Math.sqrt(dx*dx + dz*dz);
    const ox = dz / L * off, oz = -dx / L * off;
    cuad([xa+ox, y0, za+oz], [xb+ox, y0, zb+oz], [xb+ox, y1, zb+oz], [xa+ox, y1, za+oz], mat, col);
  }
  // oblique glazed panel: glass with metal frame
  function oblVent(xa, za, xb, zb, y0, y1, vid){
    obl(xa, za, xb, zb, y0, y1, 'vidrio', vid, 0.015);
    obl(xa, za, xb, zb, y0, y0+0.07, 'metal', MET, 0.03);
    obl(xa, za, xb, zb, y1-0.07, y1, 'metal', MET, 0.03);
    const f = 0.09;
    obl(xa, za, xa+(xb-xa)*f, za+(zb-za)*f, y0, y1, 'metal', MET, 0.035);
    obl(xb-(xb-xa)*f, zb-(zb-za)*f, xb, zb, y0, y1, 'metal', MET, 0.035);
  }
  // horizontal trapezoid between plane zb (xa..xd) and plane zf (xb..xc)
  function trap(xa, xb, xc, xd, zb, zf, y, mat, col){
    cuad([xa, y, zb], [xb, y, zf], [xc, y, zf], [xd, y, zb], mat, col);
  }

  // ---------- MASSING ----------
  caja(0, 12, 0, Y2, P, 11, 'liso', BL);
  caja(16.6, 30, 0, Y2, P, 11, 'liso', BL);
  caja(12, 16.6, 0, Y2, 2.8, 11, 'liso', BL);
  caja(X0, X1, Y2, YT, 2.4, 11, 'liso', BL);
  caja(5.3, 24.65, Y2, YT, P, 2.4, 'liso', BL);
  caja(4.45, 25.35, 0, YT, 11, 17.7, 'liso', BL);
  caja(3.45, 26.35, 0, YT, 17.7, 27.6, 'liso', BL);
  techo(5.3, 24.6, 1.8, 17.7, YT+0.02, 'concreto', GRIS);
  techo(3.7, 26.1, 17.7, 27.4, YT+0.02, 'concreto', GRIS);

  // parapets
  caja(5.3, 22.1, YT, 16.95, P, P+0.25, 'concreto', BL2);
  caja(X0, X0+0.22, YT, 16.95, 2.4, 17.7, 'concreto', BL2);
  caja(X1-0.4, X1-0.2, YT, 16.95, 11, 17.7, 'concreto', BL2);
  caja(3.45, 3.7, YT, 16.95, 17.7, 27.6, 'concreto', BL2);
  caja(26.1, 26.35, YT, 16.95, 17.7, 27.6, 'concreto', BL2);
  caja(3.7, 26.1, YT, 16.95, 27.35, 27.6, 'concreto', BL2);
  caja(3.7, 4.4, YT, 16.95, 17.7, 17.95, 'concreto', BL2);
  caja(25.35, 26.1, YT, 16.95, 17.7, 17.95, 'concreto', BL2);

  // attic storey at the right end
  caja(22.1, 24.65, YT, 19.3, P, 2.4, 'liso', BL);
  caja(22.1, X1, YT, 19.3, 2.4, 11, 'liso', BL);
  caja(22.1, 24.65, 19.3, 19.45, P-0.08, 2.4, 'metal', 0xb4b6b6);
  caja(22.1, X1, 19.3, 19.45, 2.4, 11, 'metal', 0xb4b6b6);
  ventana('frente', 22.3, 24.6, 17.1, 18.95, P, {vidrio: AZUL, marco: MET, nx: 3, ny: 1});
  ventana('izq', 4, 6.5, 17.3, 18.7, 22.1, {vidrio: AZUL, marco: MET, nx: 2, ny: 1});

  // stair and lift core on the roof
  caja(12.6, 17, YT, 18.9, 8.5, 12.5, 'concreto', BL2);
  pano('frente', 13.2, 14.1, YT, 18.6, 8.48, 'metal', 0x6a6d6e);

  // ---------- BOTH SYMMETRICAL HALVES ----------
  for (let s = 0; s < 2; s++) {
    const M = x => s ? 29.95 - x : x;
    const R = (a, b) => s ? [29.95 - b, 29.95 - a] : [a, b];
    const xe = M(4.4), xi = M(5.3);
    const topCh = s ? 19.45 : 16.95;

    // chamfered corner
    obl(xe, 2.4, xi, P, Y2, topCh, 'liso', BL, 0);
    const yc = s ? 19.45 : YT + 0.02;
    cuad([xe, yc, 2.4], [xi, yc, P], [xi, yc, 2.4], [(xe+xi)/2, yc, 2.4], 'concreto', s ? 0xb4b6b6 : GRIS);

    const st = R(5.3, 7.0), bf = R(8.2, 10.9);
    // bay core and its oblique sides
    caja(bf[0], bf[1], Y2, 16, 0.9, P, 'liso', PAN);
    obl(M(7.5), P, M(8.2), 0.9, Y2, 16, 'liso', PAN, 0);
    obl(M(10.9), 0.9, M(11.6), P, Y2, 16, 'liso', PAN, 0);
    trap(M(7.5), M(8.2), M(10.9), M(11.6), P, 0.9, Y2, 'liso', 0x77736c);

    for (let i = 0; i < 4; i++) {
      const f = Y2 + i*H, w0 = f + 0.95, w1 = f + H - 0.08;
      // corner stack
      obl(xe, 2.4, xi, P, f, w0, 'liso', 0x857a6d, 0.012);
      oblVent(xe, 2.4, xi, P, w0, w1, 0x91887a);
      // projecting white spandrel and window
      caja(st[0], st[1], f - 0.08, w0, P - 0.25, P, 'concreto', BL2);
      cuad([st[0], f-0.08, P-0.25], [st[1], f-0.08, P-0.25], [st[1], f-0.08, P], [st[0], f-0.08, P], 'concreto', 0x9b9b97);
      ventana('frente', st[0], st[1], w0, w1, P, {vidrio: VID, marco: MET, nx: 2, ny: 1});
      // bay
      ventana('frente', bf[0], bf[1], w0, w1 + 0.08, 0.9, {vidrio: VID, marco: MET, nx: 3, ny: 1});
      oblVent(M(7.5), P, M(8.2), 0.9, w0, w1 + 0.08, VID);
      oblVent(M(10.9), 0.9, M(11.6), P, w0, w1 + 0.08, VID);
      for (let k = 0; k < 4; k++) {
        const c = bf[0] + 0.04 + k*(bf[1] - bf[0] - 0.08)/3;
        caja(c - 0.04, c + 0.04, f, w0, 0.84, 0.9, 'metal', MET);
      }
      pano('frente', bf[0], bf[1], f, f + 0.06, 0.88, 'metal', MET);
    }
    // parapet box over the end windows
    caja(st[0], st[1], 15.82, 17.0, P - 0.25, P, 'concreto', BL2);
    cuad([st[0], 15.82, P-0.25], [st[1], 15.82, P-0.25], [st[1], 15.82, P], [st[0], 15.82, P], 'concreto', 0x9b9b97);

    // chamfered white crown of the bay
    const cr = R(8.1, 11.0);
    caja(cr[0], cr[1], 15.9, 17.4, 0.7, P + 0.25, 'concreto', BL2);
    obl(M(7.3), P, M(8.1), 0.7, 15.9, 17.4, 'concreto', BL2, 0);
    obl(M(11.0), 0.7, M(11.8), P, 15.9, 17.4, 'concreto', BL2, 0);
    trap(M(7.3), M(8.1), M(11.0), M(11.8), P, 0.7, 17.41, 'concreto', BL2);
    trap(M(7.3), M(8.1), M(11.0), M(11.8), P, 0.7, 15.9, 'concreto', 0x8f8f8b);
    const c1 = R(7.3, 8.1), c2 = R(11.0, 11.8);
    caja(c1[0], c1[1], YT, 17.4, P, P + 0.25, 'concreto', BL2);
    caja(c2[0], c2[1], YT, 17.4, P, P + 0.25, 'concreto', BL2);

    // low side wing: terrace with parapet and railing
    const wa = s ? X1 : 0, wb = s ? 30 : X0;
    caja(wa, wb, Y2, 6.7, P, P + 0.22, 'liso', BL);
    const ox = s ? 29.78 : 0;
    caja(ox, ox + 0.22, Y2, 6.7, P + 0.22, 11, 'liso', BL);
    caja(wa, wb, Y2, 6.7, 10.78, 11, 'liso', BL);
    techo(wa, wb, P + 0.2, 10.8, Y2 + 0.02, 'concreto', 0x9a8c7e);
    baranda('frente', wa + 0.05, wb - 0.05, 6.7, P + 0.1, {alto: 0.8, color: 0xc9cbca, cada: 0.2});
    ventana(s ? 'der' : 'izq', 4.5, 6.9, Y2 + 0.1, 7.9, s ? X1 : X0, {vidrio: VID, marco: MET, nx: 2, ny: 1});

    // side windows of the central and rear volumes
    for (let i = 0; i < 5; i++) {
      const f = 3.15 + i*H, lado = s ? 'der' : 'izq';
      ventana(lado, 12.4, 13.9, f + 1, f + 2.25, s ? 25.35 : 4.45, {vidrio: VID, marco: MET, nx: 2, ny: 1});
      ventana(lado, 15, 16.5, f + 1, f + 2.25, s ? 25.35 : 4.45, {vidrio: VID, marco: MET, nx: 2, ny: 1});
    }
  }
  // attic corner window
  oblVent(24.65, P, X1, 2.4, 17.1, 18.95, AZUL);

  // ---------- CENTRE, ABOVE THE ENTRANCE ----------
  for (let i = 0; i < 4; i++) {
    const f = Y2 + i*H;
    if (i > 0) {
      caja(12.1, 17.85, f - 0.08, f + 0.95, P - 0.2, P, 'concreto', BL2);
      cuad([12.1, f-0.08, P-0.2], [17.85, f-0.08, P-0.2], [17.85, f-0.08, P], [12.1, f-0.08, P], 'concreto', 0x9b9b97);
    }
    ventana('frente', 12.3, 17.6, f + 0.97, f + H - 0.1, P, {vidrio: i ? VID : 0x26334d, marco: i ? MET : 0x8c9093, nx: 4, ny: 1});
  }
  caja(11.8, 18.15, 15.85, 17.0, P - 0.2, P, 'concreto', BL2);
  cuad([11.8, 15.85, P-0.2], [18.15, 15.85, P-0.2], [18.15, 15.85, P], [11.8, 15.85, P], 'concreto', 0x9b9b97);

  // canopy with the building name
  const ZC = -0.3;
  caja(12.3, 17.7, 5.85, 6.65, ZC, P, 'liso', BL2);
  obl(11.6, P, 12.3, ZC, 5.85, 6.65, 'liso', BL2, 0);
  obl(17.7, ZC, 18.35, P, 5.85, 6.65, 'liso', BL2, 0);
  trap(11.6, 12.3, 17.7, 18.35, P, ZC, 6.66, 'concreto', 0xb5b5b0);
  // canopy underside slopes back to a smaller soffit
  cuad([12.3, 5.85, ZC], [17.7, 5.85, ZC], [17.4, 5.62, 0.25], [12.6, 5.62, 0.25], 'liso', 0xb3b2ad);
  cuad([11.6, 5.85, P], [12.3, 5.85, ZC], [12.6, 5.62, 0.25], [12.0, 5.62, P], 'liso', 0xb3b2ad);
  cuad([18.35, 5.85, P], [17.7, 5.85, ZC], [17.4, 5.62, 0.25], [17.9, 5.62, P], 'liso', 0xb3b2ad);
  trap(12.0, 12.6, 17.4, 17.9, P, 0.25, 5.62, 'liso', 0xa5a49f);
  aviso('frente', 14.0, 16.1, 6.02, 6.5, ZC - 0.02, 'ALPADI 22', {fondo: BL2, tinta: 0x17181a});

  // ---------- RECESSED ENTRANCE ----------
  caja(12, 16.6, 0, 3.1, P, 2.8, 'ladrillo', TEJ);
  techo(12, 16.6, P, 2.8, 3.115, 'liso', GRAD);
  cuad([12, 5.68, P], [16.6, 5.68, P], [16.6, 5.68, 2.8], [12, 5.68, 2.8], 'liso', 0x55534f);
  pano('frente', 12, 14.1, 3.1, 5.68, 2.785, 'liso', NEG);
  ventana('frente', 12.1, 14, 3.12, 5.5, 2.78, {vidrio: 0x22211f, marco: NEG, nx: 3, ny: 1});
  caja(14.6, 16.6, 3.1, 5.68, 1.95, 2.8, 'liso', NEG);
  ventana('frente', 14.6, 16.58, 3.4, 5.5, 1.95, {vidrio: 0x2d2825, marco: NEG, nx: 1, ny: 1});
  obl(14.05, 2.8, 14.6, 1.95, 3.1, 5.68, 'vidrio', 0x2d2825, 0);
  obl(14.05, 2.8, 14.6, 1.95, 3.1, 3.4, 'liso', NEG, 0.02);

  // stairs
  const N = 11, t = 2.9/N, r = 3.1/N;
  for (let i = 0; i < N; i++) {
    const z = -1.4 + i*t;
    caja(12.6, 15.3, 0, (i+1)*r, z, z + t, 'liso', i % 2 ? GRAD : 0x927149);
    pano('frente', 12.6, 15.3, (i+1)*r - 0.05, (i+1)*r, z - 0.008, 'liso', 0x6a4f33);
  }
  for (const x of [12.68, 15.2]) {
    cuad([x, 1.12, -1.3], [x, 3.98, 1.4], [x, 4.05, 1.4], [x, 1.19, -1.3], 'metal', 0xc4c7c8);
    cuad([x, 1.19, -1.3], [x+0.06, 1.19, -1.3], [x+0.06, 4.05, 1.4], [x, 4.05, 1.4], 'metal', 0xc4c7c8);
    for (let k = 0; k < 4; k++) {
      const z = -1.3 + k*0.88;
      caja(x, x + 0.04, 0.1, 1.15 + (z + 1.3)*1.06, z, z + 0.04, 'metal', 0xc4c7c8);
    }
  }

  // ---------- TILED PLANTERS AND RETAINING WALL ----------
  function jardinera(a, b, y, z0, z1){
    caja(a, b, 0, y, z0, z1, 'ladrillo', TEJ);
    caja(a + 0.12, b - 0.12, y, y + 0.16, z0 + 0.12, z1, 'liso', VER);
  }
  jardinera(10.15, 12.6, 1.35, -1.0, 0.3);
  jardinera(10.15, 12.6, 2.3, 0.3, P);
  jardinera(15.3, 16.9, 2.3, -0.4, P);
  jardinera(16.9, 29.95, 1.6, -0.9, P);
  jardinera(0.1, 6.75, 0.6, -0.9, P);
  for (const x of [18.3, 20.2, 24.2, 26.2, 28.2]) {
    pano('frente', x, x + 1.0, 0.55, 1.15, -0.915, 'liso', NEG);
    for (let k = 0; k < 6; k++) pano('frente', x + 0.08 + k*0.16, x + 0.11 + k*0.16, 0.55, 1.15, -0.93, 'metal', 0x4b4d4e);
  }

  // ---------- GROUND FLOOR ----------
  const vb = (a, b, n) => ventana('frente', a, b, 3.95, 5.5, P, {vidrio: VOS, marco: 0x2a2825, nx: n, ny: 1});
  vb(0.5, 3.85, 3);
  vb(4.4, 11.6, 6);
  vb(16.9, 18.2, 2);
  vb(18.75, 25.3, 6);
  vb(25.95, 29.45, 3);
  baranda('frente', 8.4, 11.5, 3.97, P - 0.05, {alto: 1.45, color: 0x6b6255, cada: 0.26});
  // joint between base and ground floor, and slab line
  pano('frente', 0, 12, 3.08, 3.13, P - 0.012, 'liso', 0x85857f);
  pano('frente', 16.6, 30, 3.08, 3.13, P - 0.012, 'liso', 0x85857f);
  caja(0, 11.6, 5.58, 5.7, P - 0.06, P, 'liso', BL2);
  caja(18.35, 30, 5.58, 5.7, P - 0.06, P, 'liso', BL2);
  // downpipes
  caja(4.05, 4.17, 0.7, 6.7, P - 0.1, P, 'liso', 0xe4e4df);
  caja(18.4, 18.52, 1.7, 5.6, P - 0.1, P, 'liso', 0xe4e4df);
  caja(0.08, 0.2, 0.7, 6.6, P - 0.1, P, 'liso', 0xe4e4df);

  // semi-basement windows
  ventana('frente', 0.35, 3.75, 1.85, 2.62, P, {vidrio: 0x1d1e1f, marco: NEG, nx: 8, ny: 1});
  ventana('frente', 4.35, 6.5, 1.85, 2.62, P, {vidrio: 0x1d1e1f, marco: NEG, nx: 5, ny: 1});

  // garage door
  pano('frente', 6.9, 10.0, 0, 2.62, P - 0.015, 'metal', NEG);
  for (let i = 0; i < 9; i++) caja(6.95, 9.95, 0.06 + i*0.285, 0.27 + i*0.285, P - 0.06, P, 'metal', 0x26282a);
  for (const x of [6.88, 8.42, 9.94]) caja(x, x + 0.08, 0, 2.62, P - 0.09, P, 'metal', NEG);
  aviso('frente', 8.2, 8.68, 1.6, 1.84, P - 0.1, 'NO PARQUEAR', {fondo: 0xd8d4d0, tinta: 0xa02824});
  pano('frente', 6.6, 6.82, 2.0, 2.4, P - 0.015, 'liso', 0xb9bbb8);

  // ---------- BACK AND REAR SIDES ----------
  rejilla(4.2, 25.6, 3.15, 3.15 + 5*H, 6, 5, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.95, y1 - 0.25, 27.6, {vidrio: VID, marco: MET, nx: 3, ny: 1});
  }, {margenX: 0.5, margenY: 0});
  for (let i = 0; i < 5; i++) {
    const f = 3.15 + i*H;
    pano('fondo', 3.45, 26.35, f - 0.05, f + 0.05, 27.615, 'concreto', 0xb4b4af);
    for (const z of [19.5, 23.8]) {
      ventana('izq', z, z + 1.8, f + 1, f + 2.25, 3.45, {vidrio: VID, marco: MET, nx: 2, ny: 1});
      ventana('der', z, z + 1.8, f + 1, f + 2.25, 26.35, {vidrio: VID, marco: MET, nx: 2, ny: 1});
    }
  }
  pano('fondo', 14, 15.1, 0, 2.2, 27.615, 'metal', 0x54585a);
  ventana('fondo', 6, 9, 1.4, 2.4, 27.6, {vidrio: VOS, marco: MET, nx: 3, ny: 1});
  ventana('fondo', 20, 23, 1.4, 2.4, 27.6, {vidrio: VOS, marco: MET, nx: 3, ny: 1});
}
