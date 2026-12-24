export const medidas = { ancho: 36.3, fondo: 39.1, alto: 15.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xdcdee0, BL2 = 0xc9cccf, JUN = 0xaeb2b6, GR = 0x8d9296, GR2 = 0x73787c;
  const NEG = 0x17181a, OSC = 0x2b2e31, MET = 0xa9afb4, VID = 0x31404a, VID2 = 0x7f9cab, AM = 0xd3ad45;

  // ---------- pixel lettering for oblique walls ----------
  const F = {
    P:['111','101','111','100','100'], O:['111','101','101','101','111'], R:['110','101','110','101','101'],
    T:['111','010','010','010','010'], B:['110','101','110','101','110'], E:['111','100','110','100','111'],
    L:['100','100','100','100','111'], H:['101','101','111','101','101'], I:['111','010','010','010','111'],
    D:['110','101','101','101','110'], A:['010','101','111','101','101'], C:['111','100','100','100','111'],
    N:['111','101','101','101','101'], M:['101','111','111','101','101'],
    '1':['010','110','010','010','111'], '8':['111','101','111','101','111'], '4':['101','101','111','001','001'],
    '-':['000','000','111','000','000']
  };
  function letras(txt, ancho, alto, fn, color){
    const cu = ancho / (txt.length * 4 - 1), cv = alto / 5;
    for (let k = 0; k < txt.length; k++){
      const g = F[txt[k]];
      if (!g) continue;
      for (let r = 0; r < 5; r++){
        let c = 0;
        while (c < 3){
          if (g[r][c] === '1'){
            let e = c;
            while (e < 3 && g[r][e] === '1') e++;
            const u0 = (k * 4 + c) * cu, u1 = (k * 4 + e) * cu, v1 = alto - r * cv, v0 = v1 - cv;
            cuad(fn(u0, v0), fn(u1, v0), fn(u1, v1), fn(u0, v1), 'liso', color);
            c = e;
          } else c++;
        }
      }
    }
  }
  function disco(cx, cy, z, r, color){
    const n = 16;
    for (let i = 0; i < n; i += 2){
      const p = k => [cx + r * Math.cos(k * 2 * Math.PI / n), cy + r * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', color);
    }
  }

  // ---------- LEFT WING ----------
  caja(0, 18.9, 0, 4.2, 0.3, 5, 'liso', OSC);
  caja(18.9, 21.2, 0, 4.2, 0, 5, 'liso', BL);
  caja(0, 21.2, 4.2, 11.4, 0, 5, 'liso', BL);
  caja(0, 19.9, 0, 11.4, 5, 33.9, 'liso', BL);
  // joints of the white cladding
  for (let y = 1.2; y < 11.3; y += 1.2){
    pano('frente', 18.9, 21.2, y, y + 0.03, -0.012, 'liso', JUN);
    pano('der', 0, 5, y, y + 0.03, 21.212, 'liso', JUN);
  }
  pano('frente', 0, 18.9, 10.75, 10.78, -0.012, 'liso', JUN);
  for (let x = 2.4; x < 18; x += 2.4) pano('frente', x, x + 0.03, 10.0, 11.4, -0.012, 'liso', JUN);
  pano('frente', 18.9, 21.2, 0, 0.7, -0.02, 'liso', NEG);
  pano('der', 0, 5, 0, 0.7, 21.22, 'liso', NEG);
  // projecting grey metal prism
  caja(1.2, 17.2, 4.5, 9.9, -0.55, 0, 'metal', GR);
  cuad([17.2, 4.5, -0.55], [18.9, 4.5, 0], [18.9, 9.9, 0], [17.2, 9.9, -0.55], 'metal', GR2);
  cuad([17.2, 9.9, -0.55], [18.9, 9.9, 0], [18, 9.9, 0], [17.2, 9.9, 0], 'metal', GR);
  cuad([17.2, 4.5, -0.55], [18.9, 4.5, 0], [18, 4.5, 0], [17.2, 4.5, 0], 'metal', GR2);
  for (let y = 5.8; y < 9.8; y += 1.3) pano('frente', 1.2, 17.2, y, y + 0.03, -0.562, 'liso', GR2);
  ventana('frente', 16.4, 18.7, 10.0, 10.7, 0, {vidrio: VID, marco: GR2, nx: 2});
  // LED screen
  caja(2.4, 15.2, 5.0, 9.6, -0.9, -0.55, 'metal', NEG);
  pano('frente', 2.6, 15.0, 5.5, 9.45, -0.915, 'liso', 0x23a5b5);
  aviso('frente', 4.2, 12.2, 7.7, 9.0, -0.93, '2025 está aquí.', {fondo: 0x23a5b5, tinta: 0xffffff});
  aviso('frente', 3.8, 12.6, 6.75, 7.5, -0.93, '¡ES HORA DE BRILLAR CON', {fondo: 0x178697, tinta: 0xffffff});
  aviso('frente', 3.8, 12.6, 5.95, 6.7, -0.93, 'ENERGÍA Y MUCHOS PROPÓSITOS!', {fondo: 0x178697, tinta: 0xffffff});
  aviso('frente', 13.3, 14.8, 5.7, 6.5, -0.93, 'i-Co', {fondo: 0x23a5b5, tinta: 0xffffff});
  disco(13.9, 7.5, -0.93, 0.6, 0xf0e8df);
  disco(13.9, 7.5, -0.94, 0.38, 0x8a5434);
  disco(14.1, 8.8, -0.93, 0.5, 0xe9b9c4);
  disco(3.2, 8.6, -0.93, 0.45, 0xe9b9c4);
  aviso('frente', 7.7, 9.9, 5.05, 5.42, -0.915, 'i-Co medios', {fondo: NEG, tinta: 0xffffff});

  // restaurant glazing and awning
  rejilla(0.2, 18.7, 0.15, 3.9, 8, 1, (a, b, c, d, i) => {
    ventana('frente', a, b, c, d, 0.3, {vidrio: i % 3 === 1 ? 0x46392d : VID, marco: NEG, nx: 2, ny: 2});
  }, {margenX: 0.06, margenY: 0});
  inclinado(0, 18.9, 3.25, -1.5, 4.25, 0, 'metal', 0x6d7174);
  cuad([0, 3.2, -1.5], [18.9, 3.2, -1.5], [18.9, 4.18, 0], [0, 4.18, 0], 'liso', OSC);
  pano('frente', 0, 18.9, 3.0, 3.27, -1.5, 'liso', 0x55595c);
  for (let i = 0; i <= 8; i++){
    const x = 0.05 + i * 2.34;
    caja(x, x + 0.08, 0, 3.25, -1.48, -1.4, 'metal', NEG);
  }
  caja(0, 14.2, 0, 0.75, -1.45, -1.15, 'liso', OSC);
  baranda('frente', 14.3, 18.8, 0, -1.4, {alto: 1.0, color: MET, cada: 0.5});
  // round restaurant signs
  caja(19.3, 20.3, 1.6, 2.6, -0.14, 0, 'liso', NEG);
  disco(19.8, 2.1, -0.15, 1.05, NEG);
  disco(19.8, 2.1, -0.16, 0.78, 0xe07a2c);
  disco(19.8, 2.0, -0.17, 0.42, 0x2a1d17);
  disco(13.2, 2.3, 0.2, 0.75, NEG);
  disco(13.2, 2.3, 0.19, 0.54, 0xe07a2c);
  disco(13.2, 2.2, 0.18, 0.3, 0x2a1d17);

  // roof terrace: dark screens under a sloping metal roof, high at the street
  const yr = z => 14.6 - (z + 0.4) * 0.2;
  pano('frente', 0.4, 21, 11.4, yr(0.8), 0.8, 'liso', OSC);
  rejilla(0.4, 21, 11.5, 14.2, 9, 1, (a, b, c, d, i) => {
    ventana('frente', a, b, c, d, 0.8, {vidrio: i < 3 ? VID2 : 0x262b30, marco: 0x3a3d40, nx: 2});
  }, {margenX: 0.04, margenY: 0});
  for (const x of [0.4, 21])
    cuad([x, 11.4, 0.8], [x, 11.4, 8], [x, yr(8), 8], [x, yr(0.8), 0.8], 'liso', 0x3b3e41);
  pano('fondo', 0.4, 21, 11.4, yr(8), 8, 'liso', BL2);
  inclinado(0, 21.2, yr(-0.4), -0.4, yr(8.4), 8.4, 'metal', 0x5b6064);
  cuad([0, yr(-0.4) - 0.14, -0.4], [21.2, yr(-0.4) - 0.14, -0.4], [21.2, yr(8.4) - 0.14, 8.4], [0, yr(8.4) - 0.14, 8.4], 'metal', OSC);
  pano('frente', 0, 21.2, yr(-0.4) - 0.14, yr(-0.4), -0.4, 'metal', 0x3a3d40);
  for (const x of [0, 21.2])
    cuad([x, yr(-0.4) - 0.14, -0.4], [x, yr(8.4) - 0.14, 8.4], [x, yr(8.4), 8.4], [x, yr(-0.4), -0.4], 'metal', 0x3a3d40);
  for (let i = 0; i <= 9; i++){
    const x = 0.4 + i * 2.27;
    caja(x, x + 0.1, 11.4, 14.35, 0.62, 0.8, 'metal', 0x3a3d40);
  }
  baranda('frente', 0.1, 18.8, 11.4, 0.12, {alto: 1.0, color: MET, vidrio: 0x9fb6c0});

  // ---------- ENTRANCE: oblique portal with bowed glass ----------
  const L = 7.24;
  const P = (t, o, y) => [21.2 + 0.539 * t + 0.843 * o, y, 5 + 0.843 * t - 0.539 * o];
  const Q = (t0, t1, y0, y1, o, m, c) => cuad(P(t0, o, y0), P(t1, o, y0), P(t1, o, y1), P(t0, o, y1), m, c);
  Q(0, 0.45, 0, 10.4, 0, 'liso', BL);
  Q(L - 0.45, L, 0, 10.4, 0, 'liso', BL);
  for (const t of [0.45, L - 0.45])
    cuad(P(t, 0, 0), P(t, -1.6, 0), P(t, -1.6, 10.4), P(t, 0, 10.4), 'liso', BL2);
  Q(0, L, 10.4, 11.5, 0, 'liso', BL);
  cuad(P(0, 0, 10.4), P(L, 0, 10.4), P(L, -1.6, 10.4), P(0, -1.6, 10.4), 'liso', BL2);
  // bowed curtain wall
  const R = 4.515, FI = 0.778, N = 10;
  const A = (f, r, y) => P(3.62 + r * Math.sin(f), -4.615 + r * Math.cos(f), y);
  for (let i = 0; i < N; i++){
    const f0 = -FI + 2 * FI * i / N, f1 = -FI + 2 * FI * (i + 1) / N;
    cuad(A(f0, R, 0.5), A(f1, R, 0.5), A(f1, R, 10.4), A(f0, R, 10.4), 'vidrio', i % 2 ? VID : 0x3a4a54);
    const e = 0.008;
    cuad(A(f0 - e, R + 0.03, 0.5), A(f0 + e, R + 0.03, 0.5), A(f0 + e, R + 0.03, 10.4), A(f0 - e, R + 0.03, 10.4), 'metal', 0x6f767b);
    for (let k = 0; k < 21; k++){
      const y = 0.95 + k * 0.45;
      cuad(A(f0, R + 0.13, y), A(f1, R + 0.13, y), A(f1, R + 0.13, y + 0.08), A(f0, R + 0.13, y + 0.08), 'metal', MET);
      cuad(A(f0, R, y + 0.04), A(f1, R, y + 0.04), A(f1, R + 0.13, y + 0.04), A(f0, R + 0.13, y + 0.04), 'metal', 0x8b9196);
    }
    cuad(A(f0, R + 0.1, 10.08), A(f1, R + 0.1, 10.08), A(f1, R + 0.1, 10.4), A(f0, R + 0.1, 10.4), 'metal', GR);
  }
  // black door frame
  const t0 = 2.2, t1 = 5.04;
  Q(t0, t0 + 0.32, 0.5, 7.2, 0.07, 'liso', NEG);
  Q(t1 - 0.32, t1, 0.5, 7.2, 0.07, 'liso', NEG);
  Q(t0, t1, 6.85, 7.2, 0.07, 'liso', NEG);
  Q(t0, t1, 3.0, 4.1, 0.07, 'liso', NEG);
  Q(t0 + 0.3, t1 - 0.3, 4.1, 6.85, 0.055, 'vidrio', 0x6f8794);
  Q(t0 + 0.3, t1 - 0.3, 0.5, 3.0, 0.055, 'vidrio', 0x20272c);
  Q(3.58, 3.66, 0.5, 3.0, 0.075, 'metal', MET);
  Q(t0 + 0.3, t1 - 0.3, 5.5, 5.56, 0.075, 'metal', MET);
  for (const t of [t0, t1])
    cuad(P(t, 0.07, 0.5), P(t, -0.45, 0.5), P(t, -0.45, 7.2), P(t, 0.07, 7.2), 'liso', NEG);
  cuad(P(t0, 0.07, 7.2), P(t1, 0.07, 7.2), P(t1, -0.45, 7.2), P(t0, -0.45, 7.2), 'liso', NEG);
  letras('11A-84', 1.3, 0.34, (u, v) => P(2.97 + u, 0.085, 3.35 + v), 0xd8dcdf);
  // PORTOBELO sign standing on a slim bar
  Q(0.1, L - 0.1, 4.2, 4.28, 0.1, 'metal', MET);
  cuad(P(0.1, 0.1, 4.28), P(L - 0.1, 0.1, 4.28), P(L - 0.1, -0.12, 4.28), P(0.1, -0.12, 4.28), 'metal', MET);
  letras('PORTOBELO', 5.6, 0.68, (u, v) => P(0.82 + u, 0.1, 4.28 + v), 0xf2f4f5);
  // black entrance steps
  for (let i = 0; i < 4; i++){
    const y = 0.14 * (i + 1), o = 2.5 - i * 0.36, tp = 1.62;
    const a = P(0, 0, y), b = P(tp, o, y), c = P(L, 0, y);
    const col = i % 2 ? 0x2a2c2f : 0x222427;
    cuad([a[0], 0, a[2]], [b[0], 0, b[2]], b, a, 'liso', col);
    cuad([b[0], 0, b[2]], [c[0], 0, c[2]], c, b, 'liso', col);
    cuad(a, b, c, P(L / 2, 0, y), 'liso', 0x34373a);
  }
  cuad(P(0.4, 0, 0.56), P(L - 0.4, 0, 0.56), P(L - 0.4, -1.6, 0.56), P(0.4, -1.6, 0.56), 'liso', 0x34373a);

  // glazed top level above the portal
  Q(0, L, 11.5, 14.1, -0.05, 'vidrio', 0x35495a);
  Q(0, L, 11.5, 11.62, 0, 'metal', OSC);
  Q(0, L, 12.7, 12.76, 0, 'metal', OSC);
  for (let i = 0; i <= 4; i++) Q(i * (L - 0.1) / 4, i * (L - 0.1) / 4 + 0.1, 11.5, 13.9, 0, 'metal', OSC);
  Q(0, L, 13.85, 14.15, 0.02, 'metal', 0x4a4e52);
  pano('izq', 5, 12.5, 11.4, 14.1, 19.9, 'liso', BL2);
  pano('frente', 19.9, 21.2, 11.4, 14.1, 5, 'liso', OSC);
  cuad([19.9, 14.1, 5], [21.2, 14.1, 5], [25.1, 14.1, 11.1], [19.9, 14.1, 12.5], 'metal', 0x6a6f73);
  cuad([25.1, 14.1, 11.1], [25.1, 14.1, 12.5], [19.9, 14.1, 12.5], [22.5, 14.1, 11.8], 'metal', 0x6a6f73);
  cuad([25.1, 14.1, 11.1], [25.1, 14.1, 12.5], [25.1, 15, 12.5], [25.1, 15, 11.1], 'liso', BL2);

  // ---------- OBLIQUE WHITE WALL between entrance and tower ----------
  const W = (s, o, y) => [25.1 + 0.724 * s - 0.69 * o, y, 11.1 - 0.69 * s - 0.724 * o];
  const WQ = (s0, s1, y0, y1, o, m, c) => cuad(W(s0, o, y0), W(s1, o, y0), W(s1, o, y1), W(s0, o, y1), m, c);
  WQ(0, 8.7, 0, 15, 0, 'liso', BL);
  for (let y = 4.8; y < 15; y += 1.2) WQ(0, 8.7, y, y + 0.03, 0.015, 'liso', JUN);
  WQ(0, 8.7, 0, 0.6, 0.02, 'liso', NEG);
  for (let i = 0; i < 4; i++){
    const s = 3.2 + i * 1.3;
    WQ(s, s + 1.25, 0.56, 3.1, 0.03, 'metal', MET);
    WQ(s + 0.08, s + 1.17, 0.66, 3.0, 0.045, 'vidrio', VID);
  }
  cuad(W(3, 0, 3.75), W(8.6, 0, 3.75), W(8.6, 0.45, 3.2), W(3, 0.45, 3.2), 'liso', NEG);
  WQ(3, 8.6, 3.05, 3.2, 0.45, 'liso', NEG);
  cuad([25.1, 15, 11.1], [31.4, 15, 5.1], [31.4, 15, 12.5], [25.1, 15, 12.5], 'concreto', 0x8f9294);

  // ---------- RIGHT TOWER ----------
  caja(31.9, 33.6, 0, 4.8, 0.9, 5.1, 'liso', BL);
  caja(31.4, 33.6, 0, 4.8, 5.1, 12.5, 'liso', BL);
  caja(32.3, 35.2, 4.8, 15, 0.15, 12.5, 'liso', BL);
  caja(31.4, 32.3, 4.8, 15, 1.7, 12.5, 'liso', BL);
  cuad([31.4, 4.8, 1.7], [32.3, 4.8, 0.15], [32.3, 15, 0.15], [31.4, 15, 1.7], 'liso', BL);
  for (const y of [4.8, 15])
    cuad([31.4, y, 1.7], [32.3, y, 0.15], [32.3, y, 1.7], [31.85, y, 1.7], 'liso', y < 5 ? OSC : GR);
  // stepped soffit over the parking ramp
  caja(33.6, 35.2, 4.2, 4.8, 3.2, 12.5, 'liso', BL2);
  pano('frente', 31.9, 33.6, 0, 0.7, 0.88, 'liso', NEG);
  pano('der', 0.9, 12.5, 0, 1.1, 33.62, 'liso', NEG);
  ventana('der', 1.5, 4.9, 1.15, 4.0, 33.6, {vidrio: 0x55483a, marco: 0xa08a5c, nx: 3});
  pano('frente', 33.6, 35.2, 0, 4.2, 12.4, 'liso', 0x101113);
  // cafe signs on the pillar
  disco(32.75, 3.2, 0.87, 0.5, NEG);
  disco(32.75, 3.2, 0.86, 0.36, 0xf2efec);
  disco(32.75, 3.2, 0.85, 0.24, 0xc8322b);
  aviso('frente', 32.25, 33.25, 2.2, 2.55, 0.87, 'CAFÉ', {fondo: BL, tinta: 0x1a1a1a});

  // giant wrapped advertisement
  caja(32.3, 35.2, 4.75, 5.35, -0.05, 0.15, 'liso', NEG);
  caja(32.3, 35.2, 5.35, 14.4, -0.02, 0.15, 'liso', AM);
  const S = (u, o, y) => [31.4 + 0.502 * u - 0.865 * o, y, 1.7 - 0.865 * u - 0.502 * o];
  const SQ = (u0, u1, y0, y1, o, c) => cuad(S(u0, o, y0), S(u1, o, y0), S(u1, o, y1), S(u0, o, y1), 'liso', c);
  SQ(0, 1.79, 4.75, 5.35, 0.04, NEG);
  SQ(0, 1.79, 5.35, 11.1, 0.04, AM);
  SQ(0, 1.79, 11.1, 12.7, 0.04, 0xb98f63);
  SQ(0, 1.79, 12.7, 14.4, 0.04, 0x6f7f55);
  letras('HIDRATACION', 5.0, 0.58, (u, v) => S(1.0 + v, 0.055, 10.7 - u), 0xfff8e6);
  letras('INMEDIATA', 4.1, 0.58, (u, v) => S(0.25 + v, 0.055, 10.7 - u), 0xfff8e6);
  // photograph: foliage, two people
  const z1 = -0.035, z2 = -0.05, z3 = -0.065;
  pano('frente', 32.3, 35.2, 11.1, 14.4, z1, 'liso', 0x7e8d62);
  pano('frente', 32.3, 35.2, 13.6, 14.4, z2, 'liso', 0x5f7748);
  pano('frente', 32.3, 33.9, 11.1, 12.6, z2, 'liso', 0xd6b88b);
  pano('frente', 33.9, 35.2, 11.1, 12.5, z2, 'liso', 0xb9503a);
  disco(33.2, 12.95, z2, 0.42, 0xb67f5b);
  disco(33.2, 13.25, z3, 0.3, 0x4a3125);
  disco(34.5, 12.85, z2, 0.42, 0xc99a5e);
  disco(34.5, 12.8, z3, 0.27, 0xd9a583);
  // bottle
  pano('frente', 33.15, 34.45, 7.75, 10.1, z1, 'liso', 0xe2bd4c);
  cuad([33.15, 10.1, z1], [34.45, 10.1, z1], [34.15, 10.5, z1], [33.45, 10.5, z1], 'liso', 0xe2bd4c);
  pano('frente', 33.4, 34.2, 10.5, 10.95, z2, 'liso', 0x3b4048);
  pano('frente', 33.15, 34.45, 8.3, 9.75, z2, 'liso', 0xf1efe8);
  aviso('frente', 33.18, 34.42, 8.95, 9.4, z3, 'Electrolit', {fondo: 0xf1efe8, tinta: 0x1d3f86});
  aviso('frente', 32.45, 35.05, 7.0, 7.5, z2, 'Deshidratación por', {fondo: AM, tinta: 0xffffff});
  aviso('frente', 32.6, 33.75, 6.55, 6.85, z2, 'INSOLACIÓN', {fondo: 0xf4e6b8, tinta: 0x8a6a1c});
  aviso('frente', 33.85, 35.0, 6.55, 6.85, z2, 'ENFERMEDAD', {fondo: 0xf4e6b8, tinta: 0x8a6a1c});
  aviso('frente', 32.75, 34.85, 6.15, 6.45, z2, 'ACTIVIDAD FÍSICA INTENSA', {fondo: 0xf4e6b8, tinta: 0x8a6a1c});
  aviso('frente', 32.9, 34.6, 4.85, 5.25, -0.065, 'i-Co medios', {fondo: NEG, tinta: 0xffffff});
  // floodlights
  for (const x of [32.5, 33.7, 34.8]){
    caja(x, x + 0.06, 14.85, 14.91, -1.25, 0.2, 'metal', OSC);
    caja(x - 0.15, x + 0.21, 14.78, 14.93, -1.45, -1.2, 'metal', OSC);
  }

  // ---------- REAR BLOCKS ----------
  caja(25.1, 35.2, 0, 15, 12.5, 33.9, 'liso', BL);
  caja(19.9, 25.1, 0, 14.1, 12.5, 33.9, 'liso', BL);
  // dark metal roof edge and shallow pitched roof of the right block
  caja(31.4, 35.5, 15, 15.15, 0, 12.5, 'metal', 0x4a4e52);
  caja(25.1, 35.5, 15, 15.15, 12.5, 33.9, 'metal', 0x4a4e52);
  cuad([35.5, 15.15, 0], [35.5, 15.15, 33.9], [33.4, 15.65, 33.9], [33.4, 15.65, 0], 'metal', 0x6a6f73);
  cuad([31.4, 15.15, 0], [31.4, 15.15, 33.9], [33.4, 15.65, 33.9], [33.4, 15.65, 0], 'metal', 0x6a6f73);
  for (const z of [0, 33.9])
    cuad([31.4, 15.15, z], [35.5, 15.15, z], [33.4, 15.65, z], [32.4, 15.4, z], 'metal', 0x4a4e52);

  // ---------- RIGHT SIDE ----------
  for (let y = 6; y < 15; y += 1.2) pano('der', 0.15, 33.9, y, y + 0.03, 35.212, 'liso', JUN);
  for (const y of [8.3, 11.7])
    for (const z of [4.6, 7.2, 15.2, 17.8, 21.6, 24.2, 28.0, 30.6]){
      ventana('der', z, z + 1.25, y, y + 2.0, 35.2, {vidrio: 0x3d5468, marco: OSC, ny: 2});
      // open hopper sash
      if (z < 9) cuad([35.24, y + 1.95, z + 0.08], [35.24, y + 1.95, z + 1.17], [35.55, y + 1.1, z + 1.17], [35.55, y + 1.1, z + 0.08], 'vidrio', 0x56707f);
    }
  // curved metal bay and its canopy
  for (let i = 0; i < 6; i++){
    const g = k => [35.2 + 0.65 * Math.sin(Math.PI * k / 6), 12.0 - 1.4 * Math.cos(Math.PI * k / 6)];
    const a = g(i), b = g(i + 1);
    cuad([a[0], 7.2, a[1]], [b[0], 7.2, b[1]], [b[0], 13.9, b[1]], [a[0], 13.9, a[1]], 'metal', i % 2 ? 0x8f969b : 0x9ca3a8);
    cuad([35.2, 7.2, 12], [a[0], 7.2, a[1]], [b[0], 7.2, b[1]], [35.2, 7.2, 12.05], 'metal', GR2);
  }
  cuad([35.2, 14.5, 9.8], [35.2, 14.5, 14.6], [36, 13.9, 14.6], [36, 13.9, 9.8], 'metal', 0x4a5158);
  cuad([35.2, 13.9, 9.8], [36, 13.9, 9.8], [36, 13.9, 14.6], [35.2, 13.9, 14.6], 'metal', OSC);
  for (const z of [9.8, 14.6])
    cuad([35.2, 13.9, z], [36, 13.9, z], [35.6, 14.2, z], [35.2, 14.5, z], 'metal', OSC);

  // low parking wing with roof terrace
  caja(35.2, 36, 0, 5.6, 10, 33.9, 'liso', BL);
  pano('der', 10, 33.9, 0, 1.1, 36.0, 'liso', NEG);
  for (let y = 1.8; y < 5.5; y += 1.2) pano('der', 10, 33.9, y, y + 0.03, 36.0, 'liso', JUN);
  aviso('frente', 35.22, 35.98, 2.6, 4.6, 9.98, 'P', {fondo: 0x1f4f96, tinta: 0xffffff});
  baranda('der', 14.8, 33.8, 5.6, 35.92, {alto: 1.0, color: OSC, cada: 0.6});
  caja(35.2, 36, 7.0, 7.12, 10, 17, 'metal', 0x5b5148);
  for (const z of [10.05, 13.4, 16.85]) caja(35.88, 35.98, 5.6, 7.0, z, z + 0.1, 'metal', OSC);

  // ---------- LEFT SIDE (party wall) ----------
  for (let y = 4.2; y < 11.3; y += 2.4) pano('izq', 0, 33.9, y, y + 0.04, 0, 'liso', JUN);
  for (const y of [5.4, 8.6])
    for (const z of [20, 24, 28]) ventana('izq', z, z + 1.6, y, y + 1.4, 0.07, {vidrio: VID, marco: GR2, nx: 2});

  // ---------- BACK ----------
  // low triangular annex in the rear left corner
  cuad([0, 0, 33.9], [5.95, 0, 38.7], [5.95, 4.2, 38.7], [0, 4.2, 33.9], 'liso', BL2);
  cuad([5.95, 0, 33.9], [5.95, 0, 38.7], [5.95, 4.2, 38.7], [5.95, 4.2, 33.9], 'liso', BL2);
  cuad([0, 4.2, 33.9], [5.95, 4.2, 38.7], [5.95, 4.2, 33.9], [3, 4.2, 33.9], 'concreto', 0x8f9294);
  rejilla(6.6, 19.6, 4.4, 11.0, 5, 2, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 33.9, {vidrio: VID, marco: GR2, nx: 2});
  }, {margenX: 0.45, margenY: 0.75});
  rejilla(20.4, 34.8, 4.6, 14.0, 6, 3, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, 33.9, {vidrio: VID, marco: GR2, nx: 2});
  }, {margenX: 0.45, margenY: 0.7});
  ventana('fondo', 10, 13, 0.1, 2.8, 33.9, {vidrio: OSC, marco: GR2, nx: 2});
  ventana('fondo', 26, 30, 0.1, 3.2, 33.9, {vidrio: OSC, marco: GR2, nx: 4});

  // ---------- FLAT ROOF OF THE LEFT WING ----------
  techo(0.25, 19.8, 8.5, 33.65, 11.42, 'concreto', 0x8c8f90);
  caja(0, 0.25, 11.4, 12.0, 8.4, 33.9, 'liso', BL);
  caja(0.25, 19.9, 11.4, 12.0, 33.65, 33.9, 'liso', BL);
  caja(13.5, 18.5, 11.4, 13.8, 20, 26, 'liso', BL2);
  caja(3.5, 6, 11.4, 12.6, 14, 16.5, 'metal', GR);
  caja(8, 10.5, 11.4, 12.6, 14, 16.5, 'metal', GR);
  caja(4, 9, 11.4, 11.9, 22, 27, 'metal', GR2);
  techo(4.2, 8.8, 22.2, 26.8, 11.93, 'vidrio', VID2);
}
