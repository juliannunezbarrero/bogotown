export const medidas = { ancho: 61, fondo: 131.5, alto: 19.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const TORRE = 0xa8653f, CIEGO = 0xb9824f, LAD = 0xa3714c, LISO = 0xb56a45, REMATE = 0x5a4335;
  const VID = 0x4d5a60, OSC = 0x2f2c2b, MARCO = 0x6d675f, AZOTEA = 0x8b857c, BLANCO = 0xe4e2dc;

  // ---- oblique facade frames: s along the wall, y up, o outwards ----
  function marcoDe(A, B){
    const dx = B[0] - A[0], dz = B[1] - A[1], L = Math.sqrt(dx * dx + dz * dz);
    return { x: A[0], z: A[1], dx: dx / L, dz: dz / L, L: L };
  }
  function pt(F, s, y, o){
    return [F.x + F.dx * s + F.dz * o, y, F.z + F.dz * s - F.dx * o];
  }
  function q(F, s0, s1, y0, y1, o, mat, col){
    cuad(pt(F, s0, y0, o), pt(F, s1, y0, o), pt(F, s1, y1, o), pt(F, s0, y1, o), mat, col);
  }
  function b(F, s0, s1, y0, y1, o0, o1, mat, col){
    q(F, s0, s1, y0, y1, o1, mat, col);
    cuad(pt(F, s0, y0, o0), pt(F, s0, y0, o1), pt(F, s0, y1, o1), pt(F, s0, y1, o0), mat, col);
    cuad(pt(F, s1, y0, o1), pt(F, s1, y0, o0), pt(F, s1, y1, o0), pt(F, s1, y1, o1), mat, col);
    cuad(pt(F, s0, y1, o1), pt(F, s1, y1, o1), pt(F, s1, y1, o0), pt(F, s0, y1, o0), mat, col);
    cuad(pt(F, s0, y0, o0), pt(F, s1, y0, o0), pt(F, s1, y0, o1), pt(F, s0, y0, o1), mat, col);
  }
  function tapa(pts, y, col){
    cuad([pts[0][0], y, pts[0][1]], [pts[1][0], y, pts[1][1]], [pts[2][0], y, pts[2][1]], [pts[3][0], y, pts[3][1]], 'concreto', col);
  }

  // ---- stroke lettering for signs on oblique walls ----
  const GL = {
    P: '00 04 44 42 02', A: '00 24 40|12 32', N: '00 04 40 44', M: '00 04 22 44 40',
    R: '00 04 44 42 02|22 40', E: '40 00 04 44|02 32', I: '20 24', U: '04 00 40 44',
    L: '04 00 40', V: '04 20 44', D: '00 04 34 43 41 30 00', O: '00 04 44 40 00',
    S: '00 40 42 02 04 44', C: '40 00 04 44', T: '20 24|04 44'
  };
  function letras(F, txt, s0, s1, y0, h, th, o, col){
    const paso = (s1 - s0) / txt.length, w = paso * 0.74;
    for (let i = 0; i < txt.length; i++){
      const g = GL[txt[i]];
      if (!g) continue;
      const base = s0 + i * paso;
      g.split('|').forEach(function(linea){
        const p = linea.split(' ');
        for (let k = 0; k < p.length - 1; k++){
          const ax = base + Number(p[k][0]) / 4 * w, ay = y0 + Number(p[k][1]) / 4 * h;
          const bx = base + Number(p[k + 1][0]) / 4 * w, by = y0 + Number(p[k + 1][1]) / 4 * h;
          const l = Math.sqrt((bx - ax) * (bx - ax) + (by - ay) * (by - ay));
          const ux = (bx - ax) / l * th / 2, uy = (by - ay) / l * th / 2;
          cuad(pt(F, ax - ux + uy, ay - uy - ux, o), pt(F, bx + ux + uy, by + uy - ux, o),
               pt(F, bx + ux - uy, by + uy + ux, o), pt(F, ax - ux - uy, ay - uy + ux, o), 'liso', col);
        }
      });
    }
  }

  // ---- commercial facade: recessed shops, brick spandrel, ribbon window, blind brick top ----
  function comercial(F, s0, s1, H, colBajo, matBajo, modulo){
    const L = s1 - s0;
    b(F, s0, s1, 6.55, H, -1, 0, 'ladrillo', LAD);
    b(F, s0, s1, 3.1, 5.4, -1, 0, matBajo, colBajo);
    b(F, s0, s1, H, H + 0.14, -0.4, 0.07, 'concreto', REMATE);
    b(F, s0, s1, 5.32, 5.44, -0.3, 0.06, 'concreto', 0x75543f);
    b(F, s0, s1, 6.5, 6.6, -0.3, 0.05, 'concreto', 0x75543f);
    // ribbon window
    q(F, s0, s1, 5.4, 6.55, -0.28, 'vidrio', VID);
    b(F, s0, s1, 5.44, 5.52, -0.28, -0.18, 'metal', MARCO);
    const n = Math.max(2, Math.round(L / 1.9));
    for (let i = 0; i <= n; i++){
      const s = s0 + 0.06 + (L - 0.12) * i / n;
      const g = i % 3 === 0 ? 0.09 : 0.035;
      b(F, s - g, s + g, 5.4, 6.55, -0.28, -0.14, 'metal', i % 3 === 0 ? 0x4b4038 : MARCO);
    }
    // shops
    q(F, s0, s1, 0, 3.1, -0.9, 'vidrio', 0x3a4247);
    b(F, s0, s1, 0, 0.3, -0.9, -0.75, 'concreto', 0x6b5548);
    b(F, s0, s1, 2.55, 3.1, -0.9, -0.7, 'liso', OSC);
    const m = Math.max(1, Math.round(L / modulo));
    for (let i = 0; i <= m; i++){
      const s = s0 + 0.22 + (L - 0.44) * i / m;
      b(F, s - 0.22, s + 0.22, 0, 3.1, -1, -0.15, 'ladrillo', TORRE);
      if (i < m){
        const a = (L - 0.44) / m;
        for (let k = 1; k < 4; k++)
          b(F, s + a * k / 4 - 0.04, s + a * k / 4 + 0.04, 0.3, 2.55, -0.9, -0.8, 'metal', 0x8b8880);
        const tonos = [0x8c2f2a, 0xd8d4c8, 0x35506e, 0xc79a3a];
        q(F, s + a * 0.2, s + a * 0.8, 2.62, 3.02, -0.67, 'liso', tonos[i % 4]);
      }
    }
  }

  // ---- secondary facade: brick wall with regular windows ----
  function lateral(F, H, cada){
    q(F, 0, F.L, 0, H, 0, 'ladrillo', LAD);
    b(F, 0, F.L, H, H + 0.12, -0.35, 0.05, 'concreto', REMATE);
    q(F, 0, F.L, 0, 0.5, 0.03, 'concreto', 0x7a6455);
    const n = Math.max(1, Math.floor(F.L / cada)), a = F.L / n;
    for (let i = 0; i < n; i++){
      const c = (i + 0.5) * a, w = a * 0.37;
      [[1.2, 2.6], [5.4, 6.55]].forEach(function(v){
        b(F, c - w, c + w, v[0], v[1], 0, 0.06, 'metal', MARCO);
        q(F, c - w + 0.08, c - 0.04, v[0] + 0.08, v[1] - 0.08, 0.08, 'vidrio', VID);
        q(F, c + 0.04, c + w - 0.08, v[0] + 0.08, v[1] - 0.08, 0.08, 'vidrio', VID);
      });
    }
  }

  // ================= KEY POINTS =================
  const T0 = [35.916, 8.786], T1 = [45, 0.95], T2 = [48.265, 4.735], T3 = [39.181, 12.571];
  const P0 = [47.66, 5.257], P1 = [55.17, 13.96], P2 = [60.0, 9.79], P3 = [60.65, 10.55];
  const XD = 60.65, H = 11, HT = 14, HC = 12.3, HB = 9.8;

  // ================= CORNER TOWER =================
  const FT = marcoDe(T0, T1), FS = marcoDe(T1, T2), FB = marcoDe(T2, T3), FL = marcoDe(T3, T0);
  [FT, FS, FB, FL].forEach(function(F){
    q(F, 0, F.L, 0, HT, 0, 'ladrillo', TORRE);
    b(F, 0, F.L, HT, HT + 0.14, -0.35, 0.06, 'concreto', REMATE);
    q(F, 0, F.L, HT - 0.4, HT, -0.35, 'ladrillo', TORRE);
  });
  tapa([T0, T1, T2, T3], HT - 0.35, AZOTEA);

  // PREMIUM LEVELLA sign
  b(FS, 0.12, 4.88, 11.95, 13.7, 0, 0.14, 'liso', 0xd3d5d4);
  letras(FS, 'PREMIUM', 0.5, 4.75, 12.7, 0.72, 0.15, 0.17, 0x55585b);
  letras(FS, 'LEVELLA', 2.0, 4.7, 12.15, 0.3, 0.06, 0.17, 0x55585b);
  // tall white banner
  b(FS, 0.45, 3.95, 7.7, 11.75, 0, 0.08, 'liso', BLANCO);
  b(FS, 2.6, 3.4, 8.9, 11.1, 0.08, 0.11, 'liso', 0xc9cac9);
  q(FS, 2.68, 3.32, 8.98, 11.02, 0.13, 'liso', 0xeceae6);
  q(FS, 0.75, 1.1, 10.6, 10.95, 0.1, 'liso', 0x57585a);
  q(FS, 1.35, 1.85, 10.75, 11.25, 0.1, 'liso', 0x3f4042);
  q(FS, 0.75, 1.15, 9.85, 10.2, 0.1, 'liso', 0x6d6e70);
  q(FS, 1.4, 1.8, 9.75, 10.05, 0.1, 'liso', 0x6d6e70);
  q(FS, 1.95, 2.35, 8.1, 8.45, 0.1, 'liso', 0xb8323a);
  // green sign
  b(FS, 0.3, 2.75, 3.15, 4.3, 0, 0.12, 'liso', 0x24583a);
  q(FS, 0.6, 2.45, 3.65, 3.85, 0.14, 'liso', 0xa9c9b0);

  // arched entrance at the left end of the tower
  const ac = 1.3, ar = 1.1, ay = 2.0, na = 10;
  q(FT, ac - ar, ac + ar, 0, ay, 0.04, 'vidrio', 0x2b3033);
  b(FT, ac - ar - 0.08, ac - ar + 0.06, 0, ay, 0, 0.5, 'metal', 0x5b3a30);
  b(FT, ac + ar - 0.06, ac + ar + 0.08, 0, ay, 0, 0.5, 'metal', 0x5b3a30);
  b(FT, ac - ar, ac + ar, ay - 0.05, ay + 0.05, 0, 0.48, 'metal', 0x5b3a30);
  b(FT, ac - 0.04, ac + 0.04, 0, ay, 0.04, 0.12, 'metal', 0x8a7a70);
  b(FT, ac - 0.6, ac - 0.54, 0, ay, 0.04, 0.12, 'metal', 0x8a7a70);
  b(FT, ac + 0.54, ac + 0.6, 0, ay, 0.04, 0.12, 'metal', 0x8a7a70);
  for (let i = 0; i < na; i++){
    const t0 = Math.PI * (1 - i / na), t1 = Math.PI * (1 - (i + 1) / na);
    const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    const R = ar + 0.08, r = ar - 0.05;
    cuad(pt(FT, ac + R * c0, ay + R * s0, 0), pt(FT, ac + R * c1, ay + R * s1, 0),
         pt(FT, ac + R * c1, ay + R * s1, 0.5), pt(FT, ac + R * c0, ay + R * s0, 0.5), 'metal', 0x6e463a);
    cuad(pt(FT, ac + r * c0, ay + r * s0, 0.5), pt(FT, ac + r * c1, ay + r * s1, 0.5),
         pt(FT, ac + R * c1, ay + R * s1, 0.5), pt(FT, ac + R * c0, ay + R * s0, 0.5), 'metal', 0x4a2e27);
    cuad(pt(FT, ac, ay, 0.45), pt(FT, ac + r * c0, ay + r * s0, 0.45),
         pt(FT, ac + r * c1, ay + r * s1, 0.45), pt(FT, ac, ay, 0.45), 'vidrio', 0x54433d);
  }

  // mast and TV aerial on the tower
  caja(43.0, 43.08, HT - 0.4, 19.5, 5.4, 5.48, 'metal', 0x6a6a6a);
  caja(43.0, 43.5, 19.44, 19.5, 5.41, 5.47, 'metal', 0x6a6a6a);
  caja(40.0, 40.06, HT - 0.4, 15.6, 7.6, 7.66, 'metal', 0x777777);
  caja(39.0, 41.1, 15.4, 15.45, 7.61, 7.65, 'metal', 0x777777);
  for (let i = 0; i < 5; i++)
    caja(39.1 + i * 0.45, 39.14 + i * 0.45, 15.41, 15.45, 7.2, 8.06, 'metal', 0x777777);

  // ================= LEFT BLIND BLOCK =================
  const C0 = [11.9, 21.7], C1 = [24, 21.7], C2 = [24, 34], C3 = [10.54, 34];
  [marcoDe(C0, C1), marcoDe(C1, C2), marcoDe(C2, C3), marcoDe(C3, C0)].forEach(function(F, i){
    q(F, 0, F.L, 0, HC, 0, 'ladrillo', i === 1 ? TORRE : CIEGO);
    b(F, 0, F.L, HC, HC + 0.12, -0.3, 0.05, 'concreto', REMATE);
  });
  tapa([C0, C1, C2, C3], HC - 0.05, AZOTEA);

  // ================= SHOP WING BETWEEN BLOCK AND TOWER =================
  const FM = marcoDe([24, 22.4], [36.2, 22.4]);
  comercial(FM, 0, FM.L + 1, H, LAD, 'ladrillo', 4);
  const FR = marcoDe([36.2, 22.4], [36.2, 9.1]);
  comercial(FR, 0, FR.L, H, LAD, 'ladrillo', 4.4);

  // ================= PANAMA WING =================
  const FP = marcoDe(P0, P1);
  comercial(FP, 0, FP.L + 1, H, LISO, 'liso', 3.1);
  b(FP, 0, 1.5, 3.1, 5.32, 0, 0.03, 'ladrillo', LAD);
  // swirl logo
  const lc = 3.3, ly = 9.0, seg = 18;
  const tonosLogo = [0xd9a23c, 0xc9742f, 0x8f2f2c, 0x5a2430, 0x3c2c33, 0x7c6a35];
  for (let i = 0; i < seg; i++){
    const t0 = i / seg * Math.PI * 2, t1 = (i + 1) / seg * Math.PI * 2;
    for (let k = 0; k < 3; k++){
      const r0 = 0.18 + k * 0.3, r1 = r0 + 0.27, g = k * 0.55;
      cuad(pt(FP, lc + r0 * Math.cos(t0 - g), ly + r0 * Math.sin(t0 - g), 0.1),
           pt(FP, lc + r1 * Math.cos(t0 - g - 0.3), ly + r1 * Math.sin(t0 - g - 0.3), 0.14),
           pt(FP, lc + r1 * Math.cos(t1 - g - 0.3), ly + r1 * Math.sin(t1 - g - 0.3), 0.14),
           pt(FP, lc + r0 * Math.cos(t1 - g), ly + r0 * Math.sin(t1 - g), 0.1),
           'liso', tonosLogo[(Math.floor(i / 3) + k) % 6]);
    }
  }
  b(FP, lc - 0.15, lc + 0.15, ly - 0.15, ly + 0.15, 0, 0.12, 'liso', 0xe0d8c8);
  letras(FP, 'PANAMA', 4.75, 10.4, 8.75, 1.2, 0.25, 0.05, 0x8d7a69);
  letras(FP, 'PANAMA', 4.7, 10.35, 8.78, 1.2, 0.23, 0.14, 0xf0eee8);
  cuad(pt(FP, 9.72, 10.12, 0.14), pt(FP, 9.9, 10.12, 0.14), pt(FP, 10.15, 10.42, 0.14), pt(FP, 9.9, 10.42, 0.14), 'liso', 0xf0eee8);
  letras(FP, 'CENTRO COMERCIAL', 4.75, 10.3, 8.15, 0.32, 0.06, 0.1, 0xf0eee8);
  // ARRENDAMOS banner
  b(FP, 5.3, 8.4, 3.2, 5.3, 0, 0.09, 'liso', 0x26231f);
  q(FP, 5.3, 8.4, 3.2, 3.75, 0.11, 'liso', 0xe3c43a);
  q(FP, 6.2, 7.6, 4.85, 5.15, 0.11, 'liso', 0xe3c43a);
  q(FP, 5.45, 6.6, 3.85, 4.05, 0.11, 'liso', 0xb03a3a);
  letras(FP, 'ARRENDAMOS', 5.45, 8.35, 4.15, 0.55, 0.08, 0.12, 0xf2f0ea);
  q(FP, 5.5, 7.0, 3.36, 3.58, 0.13, 'liso', 0x26231f);

  // ================= RIGHT WING, TURNED TOWARDS THE CORNER =================
  const FW = marcoDe(P1, P2);
  comercial(FW, 0, FW.L, H, LAD, 'ladrillo', 3.2);
  const FE = marcoDe(P2, P3);
  q(FE, 0, FE.L, 0, H, 0.02, 'concreto', 0xcac5ba);
  pano('der', P3[1], 17, 0, H, XD, 'concreto', 0xcac5ba);
  caja(XD - 0.3, XD + 0.04, H, H + 0.14, P3[1], 17, 'concreto', REMATE);
  caja(XD - 0.05, XD + 0.1, 7, 10.3, 11.4, 15.4, 'liso', 0x2c3a46);
  aviso('der', 11.5, 15.3, 7.1, 10.2, XD + 0.12, 'PANAMÁ', { fondo: 0x2c3a46, tinta: 0xe8e6e0 });

  // ================= GLASS DRUM =================
  const XR = 56.5, Z0 = 17, Z1 = 25, cx = 56.6, cz = 21;
  pano('der', Z0, Z1, 0, H, XR, 'ladrillo', LAD);
  pano('fondo', XR, XD, 0, H, Z0, 'ladrillo', LAD);
  pano('frente', XR, XD, 0, H, Z1, 'ladrillo', LAD);
  const anillos = [[0, 3.75], [2.7, 3.75], [5.3, 3.75], [7.9, 3.75], [8.8, 3.4], [9.3, 2.6]];
  const nd = 12;
  for (let i = 0; i < nd; i++){
    const t0 = -Math.PI / 2 + Math.PI * i / nd, t1 = -Math.PI / 2 + Math.PI * (i + 1) / nd;
    const p = function(r, t, y){ return [cx + r * Math.cos(t), y, cz + r * Math.sin(t)]; };
    for (let k = 0; k < anillos.length - 1; k++){
      const A = anillos[k], B = anillos[k + 1];
      cuad(p(A[1], t0, A[0]), p(A[1], t1, A[0]), p(B[1], t1, B[0]), p(B[1], t0, B[0]), 'vidrio', 0x6f8288);
      cuad(p(A[1] + 0.04, t0 - 0.012, A[0]), p(A[1] + 0.04, t0 + 0.012, A[0]),
           p(B[1] + 0.04, t0 + 0.012, B[0]), p(B[1] + 0.04, t0 - 0.012, B[0]), 'metal', 0x3c4347);
      if (k > 0)
        cuad(p(A[1] + 0.05, t0, A[0] - 0.06), p(A[1] + 0.05, t1, A[0] - 0.06),
             p(A[1] + 0.05, t1, A[0] + 0.06), p(A[1] + 0.05, t0, A[0] + 0.06), 'metal', 0x3c4347);
    }
    cuad([cx, 9.3, cz], p(2.6, t0, 9.3), p(2.6, t1, 9.3), [cx, 9.3, cz], 'metal', 0x7d8486);
  }
  caja(XR, 58.0, 9.2, 9.9, 20, 22, 'ladrillo', TORRE);

  // ================= SIDES AND BACK =================
  const a = [8.9, 48.8], bb = [26, 51.8], c = [29.2, 63.5], d = [29, 86.5], e = [26.1, 97.9];
  const f = [6, 97.8], g = [0.4, 124.1], h = [28, 126.2], k = [XD, 131.1];
  lateral(marcoDe(a, C3), H, 5);
  lateral(marcoDe(bb, a), H, 5.5);
  lateral(marcoDe([XD, Z1], [XD, 51.8]), H, 5.4);
  lateral(marcoDe([XD, 51.8], k), HB, 6);
  lateral(marcoDe(k, h), HB, 6);
  lateral(marcoDe(h, g), HB, 6);
  lateral(marcoDe(g, f), HB, 6);
  lateral(marcoDe(f, e), HB, 5);
  lateral(marcoDe(e, d), HB, 5.5);
  lateral(marcoDe(d, c), HB, 5.7);
  lateral(marcoDe(c, bb), HB, 6);
  // step between the front block and the lower rear body
  pano('fondo', 26, XD, HB - 0.5, H, 51.8, 'ladrillo', LAD);
  caja(26, XD, H, H + 0.12, 51.5, 51.8, 'concreto', REMATE);

  // ================= ROOFS =================
  const yr = H - 0.3, yb = HB - 0.3;
  tapa([[24, 22.4], [36.2, 22.4], [36.2, 51.8], [24, 51.45]], yr, AZOTEA);
  tapa([C3, C2, [24, 51.45], a], yr, AZOTEA);
  tapa([[36.2, 9.1], P0, P1, [36.2, 13.96]], yr, AZOTEA);
  tapa([P1, P2, P3, [XD, 13.96]], yr, AZOTEA);
  techo(36.2, XD, 13.96, Z0, yr, 'concreto', AZOTEA);
  techo(36.2, XR, Z0, Z1, yr, 'concreto', AZOTEA);
  techo(36.2, XD, Z1, 51.8, yr, 'concreto', AZOTEA);
  tapa([bb, [XD, 51.8], [XD, 63.5], c], yb, AZOTEA);
  tapa([c, [XD, 63.5], [XD, 86.5], d], yb, AZOTEA);
  tapa([d, [XD, 86.5], [XD, 97.9], e], yb, AZOTEA);
  tapa([e, [XD, 97.9], k, h], yb, AZOTEA);
  tapa([f, e, h, g], yb, AZOTEA);

  // pitched skylights along the rear body
  for (let i = 0; i < 5; i++){
    const z = 57 + i * 13.5;
    caja(38, 52, yb - 0.1, yb + 0.5, z, z + 6, 'concreto', 0x9a948a);
    inclinado(38, 52, yb + 0.5, z, yb + 1.7, z + 3, 'vidrio', 0x7f9196);
    inclinado(38, 52, yb + 1.7, z + 3, yb + 0.5, z + 6, 'vidrio', 0x7f9196);
    [38, 52].forEach(function(x){
      cuad([x, yb + 0.5, z], [x, yb + 0.5, z + 6], [x, yb + 1.7, z + 3], [x, yb + 1.7, z + 3], 'metal', 0x7d8486);
    });
  }
  // machine room and rooftop units
  caja(42, 48, yr - 0.1, yr + 2.1, 34, 40, 'ladrillo', LAD);
  caja(41.8, 48.2, yr + 2.1, yr + 2.25, 33.8, 40.2, 'concreto', REMATE);
  for (let i = 0; i < 3; i++)
    caja(28 + i * 3, 29.6 + i * 3, yr - 0.1, yr + 0.9, 38, 39.4, 'metal', 0xa5a8a8);
  for (let i = 0; i < 3; i++)
    caja(10 + i * 5, 11.8 + i * 5, yb - 0.1, yb + 0.9, 108, 109.6, 'metal', 0xa5a8a8);
}
