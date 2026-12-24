export const medidas = { ancho: 101.8, fondo: 180, alto: 13.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // ---------- colours ----------
  const PIEDRA = 0xb3a78f, PIEDRA2 = 0xa39880, FASCIA = 0x9d9c92, JUNTA = 0x6f675a, OSC = 0x34302c;
  const BLANCO = 0xe4e4e0, BLANCO2 = 0xd2d2cd, NARANJA = 0xc98468, TEJA = 0x7d7c78, BORDE = 0x3c3d3c;
  const VID = 0x4a5557, VIDC = 0x93a5a0, MARCO = 0x4b443b, ALU = 0x9a9d9b;

  // ---------- oblique helpers ----------
  const zf = x => 2.6 - (x - 7.9) * 0.03528;            // line of the main frontage
  const xr = z => 101.2 - (z - 14.1) * 0.13258;         // right side, white block
  const xr2 = z => 97.7 - (z - 40.5) * 0.0285;          // right side, rear shops
  // sheared box along the front: bottoms b0,b1 and tops t0,t1 at x0,x1
  function g(x0, x1, b0, b1, t0, t1, d0, d1, m, c, f = zf){
    const a = f(x0) + d0, b = f(x1) + d0, A = f(x0) + d1, B = f(x1) + d1;
    cuad([x0,b0,a],[x1,b1,b],[x1,t1,b],[x0,t0,a], m, c);
    cuad([x0,t0,a],[x1,t1,b],[x1,t1,B],[x0,t0,A], m, c);
    cuad([x0,b0,a],[x1,b1,b],[x1,b1,B],[x0,b0,A], m, c);
    cuad([x0,b0,a],[x0,t0,a],[x0,t0,A],[x0,b0,A], m, c);
    cuad([x1,b1,b],[x1,t1,b],[x1,t1,B],[x1,b1,B], m, c);
  }
  const ob = (x0, x1, y0, y1, d0, d1, m, c) => g(x0, x1, y0, y0, y1, y1, d0, d1, m, c);
  const fp = (x0, x1, y0, y1, d, m, c) =>
    cuad([x0,y0,zf(x0)+d],[x1,y0,zf(x1)+d],[x1,y1,zf(x1)+d],[x0,y1,zf(x0)+d], m, c);
  // sheared box along the right side
  function r(z0, z1, y0, y1, e0, e1, m, c, f = xr){
    const a = f(z0) - e0, b = f(z1) - e0, A = f(z0) - e1, B = f(z1) - e1;
    cuad([a,y0,z0],[b,y0,z1],[b,y1,z1],[a,y1,z0], m, c);
    cuad([a,y1,z0],[b,y1,z1],[B,y1,z1],[A,y1,z0], m, c);
    cuad([a,y0,z0],[b,y0,z1],[B,y0,z1],[A,y0,z0], m, c);
    cuad([a,y0,z0],[a,y1,z0],[A,y1,z0],[A,y0,z0], m, c);
    cuad([b,y0,z1],[b,y1,z1],[B,y1,z1],[B,y0,z1], m, c);
  }
  const rp = (z0, z1, y0, y1, e, m, c, f = xr) =>
    cuad([f(z0)-e,y0,z0],[f(z1)-e,y0,z1],[f(z1)-e,y1,z1],[f(z0)-e,y1,z0], m, c);

  // ---------- rear industrial naves ----------
  function nave(x0, x1, z0, z1, e, h, c){
    const xm = (x0 + x1) / 2;
    caja(x0, x1, 0, e, z0, z1, 'liso', c);
    cuad([x0,e,z0],[xm,h,z0],[xm,h,z1],[x0,e,z1], 'metal', TEJA);
    cuad([xm,h,z0],[x1,e,z0],[x1,e,z1],[xm,h,z1], 'metal', TEJA);
    for (const z of [z0 - 0.02, z1 + 0.02]){
      cuad([x0,e-0.5,z],[xm,e-0.5,z],[xm,h,z],[x0,e,z], 'liso', c);
      cuad([xm,e-0.5,z],[x1,e-0.5,z],[x1,e,z],[xm,h,z], 'liso', c);
    }
  }
  nave(0.15, 24, 11.2, 111.3, 5.5, 7.2, 0xc9c8c2);
  caja(24, 28.9, 0, 5.5, 40.5, 111.3, 'liso', 0xc9c8c2);
  nave(28.9, 45.7, 40.5, 179.7, 6, 8, 0xbdbab2);
  nave(45.7, 62.5, 40.5, 179.7, 6, 8, 0xbdbab2);
  nave(62.5, 78.8, 40.5, 159.7, 6, 8, 0xbdbab2);
  nave(78.8, 95, 40.5, 159.7, 6, 8, 0xbdbab2);
  for (let i = 0; i < 10; i++)
    ventana('izq', 14 + i * 9.7, 19.5 + i * 9.7, 3.4, 4.7, 0.15, {vidrio: VID, marco: MARCO, nx: 4});
  for (let i = 0; i < 2; i++){
    const x = 28.9 + i * 16.8;
    pano('fondo', x + 5.9, x + 10.9, 0, 4.2, 179.76, 'metal', 0x7f8486);
    ventana('fondo', x + 1.2, x + 5, 3.6, 5, 179.72, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', x + 11.8, x + 15.6, 3.6, 5, 179.72, {vidrio: VID, marco: MARCO, nx: 3});
    const u = 62.5 + i * 16.2;
    pano('fondo', u + 5.6, u + 10.6, 0, 4.2, 159.76, 'metal', 0x7f8486);
    ventana('fondo', u + 1.2, u + 4.8, 3.6, 5, 159.72, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', u + 11.4, u + 15, 3.6, 5, 159.72, {vidrio: VID, marco: MARCO, nx: 3});
  }
  for (let i = 0; i < 5; i++)
    ventana('der', 120 + i * 7.8, 125.5 + i * 7.8, 3.8, 5.2, 95, {vidrio: VID, marco: MARCO, nx: 4});

  // ---------- rear shops on the right street ----------
  r(40.5, 75, 0, 6.3, 0.35, 4, 'liso', 0xcfcdc6, xr2);
  r(75, 117.5, 0, 6.3, 0.35, 4, 'ladrillo', 0x96705d, xr2);
  r(40.5, 117.5, 6.3, 6.6, 0.05, 4, 'metal', 0x6d6c68, xr2);
  for (let i = 0; i < 6; i++){
    const a = 40.5 + i * 5.75, b = a + 5.75, azul = i === 2 || i === 3;
    r(a, a + 0.35, 0, 6.3, 0.15, 0.6, 'liso', azul ? 0x2b4a9a : BLANCO2, xr2);
    r(a + 0.35, b, 2.9, 3.6, 0.2, 0.6, 'liso', azul ? 0x2b4a9a : BLANCO2, xr2);
    rp(a + 0.5, b - 0.15, 3.8, 5.8, 0.31, 'vidrio', VID, xr2);
    for (let k = 1; k < 4; k++) rp(a + 0.5 + k * 1.27, a + 0.57 + k * 1.27, 3.8, 5.8, 0.29, 'metal', MARCO, xr2);
    if (i === 1) rp(a + 0.6, b - 0.3, 4.6, 5.7, 0.27, 'liso', 0xc9b780, xr2);
    rp(a + 0.5, a + 3, 0, 2.8, 0.31, 'metal', 0x84888a, xr2);
    rp(a + 3.2, b - 0.15, 0.4, 2.7, 0.31, 'vidrio', VID, xr2);
  }
  for (let i = 0; i < 8; i++){
    const a = 75 + i * 5.3;
    r(a, a + 0.35, 0, 6.3, 0.2, 0.6, 'concreto', 0xa9a59b, xr2);
    rp(a + 0.6, a + 5, 4.2, 5.7, 0.31, 'vidrio', VID, xr2);
    for (let k = 1; k < 4; k++) rp(a + 0.6 + k * 1.1, a + 0.67 + k * 1.1, 4.2, 5.7, 0.29, 'metal', MARCO, xr2);
    if (i % 3 === 1) rp(a + 0.8, a + 4.6, 0, 3.5, 0.31, 'metal', 0x70757a, xr2);
  }

  // ---------- white workshop (17-28) at the left ----------
  const WD = 0.15, WH = 4.9;
  fp(8.3, 12.6, 0, WH, WD, 'liso', BLANCO);
  fp(12.6, 17.5, 4.75, WH, WD, 'liso', BLANCO);
  fp(17.5, 24, 0, WH, WD, 'liso', BLANCO);
  fp(12.6, 17.5, 0, 3.8, 0.6, 'metal', 0xecece8);
  fp(12.6, 17.5, 3.8, 4.75, 0.75, 'liso', 0x6b655e);
  for (const x of [12.6, 17.5])
    cuad([x,0,zf(x)+WD],[x,WH,zf(x)+WD],[x,WH,zf(x)+0.8],[x,0,zf(x)+0.8], 'liso', BLANCO2);
  ob(12.6, 17.5, 3.72, 3.82, 0.1, 0.8, 'metal', NARANJA);
  for (let k = 1; k < 5; k++) fp(12.6, 17.5, k * 0.74, k * 0.74 + 0.03, 0.58, 'liso', 0xa9a9a5);
  for (let k = 0; k < 5; k++) ob(12.6, 17.5, 3.95 + k * 0.17, 4.01 + k * 0.17, 0.12, 0.2, 'metal', NARANJA);
  for (const x of [12.6, 14.2, 15.8, 17.42]) ob(x, x + 0.08, 3.8, 4.75, 0.14, 0.22, 'metal', NARANJA);
  cuad([8.3,0,zf(8.3)+WD],[20.1,0,10.2],[20.1,WH,10.2],[8.3,WH,zf(8.3)+WD], 'liso', BLANCO2);
  cuad([8.3,WH-0.02,zf(8.3)+WD],[24,WH-0.02,zf(24)+WD],[24,WH-0.02,10.2],[20.1,WH-0.02,10.2], 'concreto', 0x9b9992);
  caja(20.1, 24, 0, WH, 9.6, 11.2, 'liso', BLANCO2);
  for (const [a, b, n] of [[8.35, 12.45, 3], [17.6, 20.5, 2], [21.6, 23.9, 2]]){
    for (let k = 0; k < 11; k++) ob(a, b, 0.2 + k * 0.215, 0.27 + k * 0.215, 0.03, WD, 'metal', NARANJA);
    for (let k = 0; k <= n; k++){
      const x = a + (b - a - 0.09) * k / n;
      ob(x, x + 0.09, 0, 2.45, 0.01, WD, 'metal', 0xb87358);
    }
  }
  fp(20.6, 21.5, 0.05, 2.15, 0.12, 'metal', 0xf0f0ee);
  fp(20.68, 20.75, 1.05, 1.15, 0.1, 'metal', 0x55585a);
  for (const y of [3.0, 3.7, 4.3]) fp(17.6, 24, y, y + 0.02, 0.135, 'liso', 0xbcbcb8);
  aviso('frente', 11.5, 12.2, 3.0, 3.35, zf(12.2) + 0.1, '17-28', {fondo: 0x1c1c1c, tinta: 0xffffff});
  for (let k = 0; k < 3; k++) ob(8.3, 24, 5.05 + k * 0.19, 5.12 + k * 0.19, 0.15, 0.22, 'metal', NARANJA);
  for (let k = 0; k <= 11; k++){
    const x = 8.3 + k * 1.418;
    ob(x, x + 0.1, 4.85, 5.5, 0.14, 0.23, 'metal', 0xb87358);
  }

  // ---------- stone-clad gabled building (centre) ----------
  const S0 = 24, S1 = 80.9, SM = 52.45, SL = 28.45;
  const q = x => 1 - Math.abs(x - SM) / SL;
  const fb = x => 6.6 + 1.3 * q(x), ft = x => 7.9 + 1.8 * q(x);
  caja(S0, S1, 0, 7.8, 3.6, 40.5, 'concreto', 0xa19d94);
  for (const [a, b] of [[S0, SM], [SM, S1]]){
    g(a, b, fb(a), fb(b), ft(a), ft(b), 0.06, 4, 'concreto', FASCIA);
    g(a, b, 6.15, 6.15, fb(a) + 0.1, fb(b) + 0.1, 0.55, 4, 'liso', OSC);
    g(a, b, ft(a) - 0.04, ft(b) - 0.04, ft(a) + 0.08, ft(b) + 0.08, 0.01, 0.7, 'metal', 0x57564f);
    cuad([a,ft(a)+0.02,zf(a)+0.3],[b,ft(b)+0.02,zf(b)+0.3],[b,ft(b)+0.02,40.5],[a,ft(a)+0.02,40.5], 'metal', 0x84827c);
    cuad([a,5.5,40.53],[b,5.5,40.53],[b,ft(b),40.53],[a,ft(a),40.53], 'concreto', 0xa19d94);
  }
  // first floor body, spandrel and ledge
  ob(S0, S1, 4.6, 6.2, 0.6, 4, 'liso', OSC);
  ob(S0, S1, 3.85, 4.68, 0.35, 4, 'concreto', PIEDRA);
  ob(S0, S1, 3.2, 3.85, 0.2, 4, 'concreto', PIEDRA2);
  fp(S0, S1, 3.83, 3.87, 0.19, 'liso', JUNTA);
  ob(S0, S0 + 0.5, 4.68, 6.7, 0.35, 4, 'concreto', PIEDRA);
  ob(S1 - 0.5, S1, 4.68, 6.7, 0.35, 4, 'concreto', PIEDRA);
  // ribbon window: narrow casement with hopper + large fixed pane
  const NP = 19, PW = (S1 - S0 - 1) / NP;
  for (let i = 0; i < NP; i++){
    const x = S0 + 0.5 + i * PW;
    fp(x, x + 0.68, 4.72, 6.18, 0.54, 'vidrio', 0x4f5654);
    fp(x + 0.68, x + PW, 4.72, 6.18, 0.54, 'vidrio', 0x66706e);
    ob(x, x + 0.08, 4.68, 6.2, 0.42, 0.6, 'metal', MARCO);
    ob(x + 0.66, x + 0.76, 4.68, 6.2, 0.42, 0.6, 'metal', MARCO);
    ob(x + 0.08, x + 0.66, 5.08, 5.17, 0.45, 0.6, 'metal', MARCO);
  }
  ob(S0 + 0.5, S1 - 0.5, 4.66, 4.75, 0.31, 0.6, 'metal', MARCO);
  ob(S0 + 0.5, S1 - 0.5, 6.12, 6.22, 0.4, 0.6, 'metal', MARCO);
  // cladding joints
  for (let i = 1; i < 41; i++){
    const x = S0 + i * (S1 - S0) / 41;
    cuad([x,fb(x),zf(x)+0.05],[x+0.03,fb(x),zf(x)+0.05],[x+0.03,ft(x)-0.05,zf(x)+0.05],[x,ft(x)-0.05,zf(x)+0.05], 'liso', JUNTA);
    fp(x, x + 0.025, 3.87, 4.66, 0.34, 'liso', JUNTA);
  }
  // ground floor
  ob(S0, S1, 0, 2.3, 0.9, 4, 'concreto', PIEDRA);
  ob(S0, S1, 2.3, 3.2, 1.15, 4, 'liso', OSC);
  for (let i = 1; i < 60; i++){
    const x = S0 + i * (S1 - S0) / 60;
    fp(x, x + 0.025, 0, 2.28, 0.89, 'liso', JUNTA);
  }
  const NM = 6, MW = (S1 - S0) / NM;
  ob(S0, S0 + 0.5, 2.3, 3.2, 0.9, 4, 'concreto', PIEDRA);
  for (let i = 0; i < NM; i++){
    const a = S0 + i * MW, s0 = a + 0.5, s1 = a + MW - 1.3;
    ob(s1, i === NM - 1 ? S1 : a + MW + 0.5, 2.3, 3.2, 0.9, 4, 'concreto', PIEDRA);
    ob(s0, s1, 2.27, 2.35, 0.84, 1.2, 'metal', MARCO);
    // louvre then glass panes
    for (let k = 0; k < 6; k++) fp(s0, s0 + 1.9, 2.4 + k * 0.13, 2.47 + k * 0.13, 1.11, 'metal', 0x5a5148);
    const w = (s1 - s0 - 1.9) / 6;
    for (let k = 0; k < 6; k++){
      const x = s0 + 1.9 + k * w;
      fp(x + 0.05, x + w, 2.36, 3.18, 1.12, 'vidrio', 0x4d4f49);
      ob(x, x + 0.07, 2.33, 3.2, 1.03, 1.16, 'metal', MARCO);
    }
    if (i === 2){          // glazed entrance
      fp(a + 3, a + 6, 0, 2.2, 0.85, 'vidrio', VID);
      for (const x of [3, 4.46, 5.92]) ob(a + x, a + x + 0.08, 0, 2.25, 0.78, 0.92, 'metal', MARCO);
      ob(a + 3, a + 6, 2.17, 2.27, 0.78, 0.92, 'metal', MARCO);
    } else if (i === 4){   // roller gate
      fp(a + 2.6, a + 6.4, 0, 2.25, 0.86, 'metal', 0x85898a);
      for (let k = 1; k < 7; k++) fp(a + 2.6, a + 6.4, k * 0.32, k * 0.32 + 0.03, 0.85, 'metal', 0x5f6364);
    }
    if (i % 2 === 0){      // louvred service door
      ob(a + 0.55, a + 1.55, 0, 2.15, 0.84, 0.92, 'metal', 0xc3c6c2);
      for (let k = 0; k < 10; k++) fp(a + 0.68, a + 1.42, 0.55 + k * 0.15, 0.61 + k * 0.15, 0.83, 'metal', 0x7e827f);
    }
  }
  // exposed right flank, dark sheet at the top
  pano('der', 3.7, 13.9, 5.6, 7.75, 80.93, 'metal', 0x565a5c);
  // raised concrete tank
  for (const x of [30.4, 35.6]) for (const z of [15.3, 17]) caja(x, x + 0.4, 7.8, 10.3, z, z + 0.4, 'concreto', 0x8f8c84);
  caja(30, 36.4, 10.2, 11.9, 15, 17.7, 'concreto', 0x8f8c84);
  cuad([30,10.2,15],[36.4,10.2,15],[36.4,10.2,17.7],[30,10.2,17.7], 'concreto', 0x7f7c74);

  // ---------- white three-storey corner block ----------
  const F = 14.3, C0 = 14.16;                         // glass plane, spandrel plane
  const XM = 92, wt = x => x <= XM ? 9.3 + 0.8 * (x - 80.9) / 11.1 : 10.1 - 1.5 * (x - XM) / 9.1;
  const lin = () => C0;
  caja(80.9, 95.5, 0, 8.6, F, 40.5, 'liso', BLANCO);
  r(F, 40.5, 0, 8.5, 1.55, 6, 'liso', BLANCO);
  // front frame: bands and columns
  caja(80.95, 95.9, 2.75, 3.6, C0, 14.4, 'liso', BLANCO);
  caja(80.95, 95.9, 5.3, 6.85, C0, 14.4, 'liso', BLANCO);
  caja(80.95, 95.9, 0, 0.3, C0, 14.4, 'liso', BLANCO2);
  for (const [a, b] of [[80.95, 81.4], [91, 91.45]]) caja(a, b, 0, 8.6, C0, 14.4, 'liso', BLANCO);
  caja(95.9, 99.6, 0, 8.6, C0, 14.4, 'liso', BLANCO);
  g(80.95, XM, 8.55, 8.55, wt(80.95), 10.1, 0, 0.3, 'liso', BLANCO, lin);
  g(XM, 99.6, 8.55, 8.55, 10.1, wt(99.6), 0, 0.3, 'liso', BLANCO, lin);
  // dark roof edge
  g(80.95, XM, wt(80.95) - 0.2, 9.9, wt(80.95) + 0.08, 10.18, -0.03, 0.3, 'metal', BORDE, lin);
  g(XM, 101, 9.9, wt(101) - 0.2, 10.18, wt(101) + 0.08, -0.03, 0.3, 'metal', BORDE, lin);
  // third floor windows
  ventana('frente', 81.45, 84, 6.9, 8.5, F, {vidrio: VIDC, marco: ALU, nx: 1, ny: 2});
  caja(84, 84.35, 6.85, 8.55, C0, 14.4, 'liso', BLANCO);
  pano('frente', 84.35, 86.7, 6.9, 8.5, F - 0.03, 'metal', 0xd5d5d0);
  for (let k = 0; k < 10; k++){
    pano('frente', 84.45, 85.45, 6.98 + k * 0.15, 7.04 + k * 0.15, F - 0.05, 'metal', 0x75787a);
    pano('frente', 85.6, 86.6, 6.98 + k * 0.15, 7.04 + k * 0.15, F - 0.05, 'metal', 0x75787a);
  }
  ventana('frente', 86.75, 88.88, 6.9, 8.55, F, {vidrio: VIDC, marco: ALU, ny: 2});
  ventana('frente', 88.88, 90.98, 6.9, 8.55, F, {vidrio: VIDC, marco: ALU, ny: 2});
  ventana('frente', 91.47, 93.55, 6.9, 8.55, F, {vidrio: VIDC, marco: ALU, ny: 2});
  ventana('frente', 93.55, 95.88, 6.9, 8.55, F, {vidrio: VIDC, marco: ALU, ny: 2});
  for (const [a, b] of [[81.4, 84], [86.7, 91], [91.45, 95.9]]) caja(a, b, 6.8, 6.87, 14.11, 14.4, 'concreto', 0x8a8a84);
  // second floor: windows covered with advertising
  ventana('frente', 81.45, 86.7, 3.65, 5.25, F, {vidrio: VID, marco: ALU, nx: 2});
  ventana('frente', 86.75, 90.98, 3.65, 5.25, F, {vidrio: VIDC, marco: ALU, nx: 2});
  ventana('frente', 91.47, 95.88, 3.65, 5.25, F, {vidrio: VIDC, marco: ALU, nx: 2});
  aviso('frente', 81.55, 83.95, 3.72, 5.18, 14.22, 'Seguros y de empresas', {fondo: 0x1f4fa8, tinta: 0xffffff});
  aviso('frente', 84.05, 87.3, 3.72, 5.18, 14.22, 'Cobertura nivel nacional', {fondo: 0x1746a0, tinta: 0xffffff});
  aviso('frente', 87.35, 88.8, 3.72, 5.18, 14.22, 'Unidad de Salud Ocupacional', {fondo: 0xe6ecec, tinta: 0x1f5c86});
  aviso('frente', 88.95, 90.9, 3.72, 5.18, 14.22, 'Líderes en Seguridad y Salud en el Trabajo', {fondo: 0xe9eeee, tinta: 0x1f5c86});
  aviso('frente', 91.55, 93.8, 3.72, 5.18, 14.22, 'Línea Nacional: 310 2000 186', {fondo: 0xe9eeee, tinta: 0x1f5c86});
  pano('frente', 93.9, 95.8, 3.72, 5.18, 14.22, 'liso', 0xe4ebea);
  const rombo = (x, y, s, c) => cuad([x-s,y,14.2],[x,y-s,14.2],[x+s,y,14.2],[x,y+s,14.2], 'liso', c);
  rombo(94.85, 4.82, 0.33, 0x4f9a8c); rombo(94.48, 4.44, 0.33, 0x86b050);
  rombo(95.22, 4.44, 0.33, 0x2f7f9c); rombo(94.85, 4.06, 0.33, 0x1f5f9a);
  rombo(95.52, 4.88, 0.24, 0x9cc36a); rombo(94.18, 4.05, 0.24, 0x2f7f9c);
  // ground floor: glazing whitewashed below, clear strip above
  for (const [a, b, n] of [[81.45, 86.7, 3], [86.75, 90.98, 2], [91.47, 95.88, 2]]){
    ventana('frente', a, b, 0.32, 2.73, F, {vidrio: 0x7f8d89, marco: ALU, nx: n});
    if (a > 82) for (let k = 0; k < n; k++){
      const w = (b - a) / n;
      cuad([a+k*w+0.08,0.4,14.22],[a+(k+1)*w-0.06,0.4,14.22],[a+(k+1)*w-0.06,k%2?2.1:2.3,14.22],[a+k*w+0.08,k%2?2.35:1.95,14.22], 'liso', 0xe6e7e6);
    }
  }
  // blank corner panel: joints, logo, letting sign, graffiti band
  pano('frente', 95.95, 99.58, 0, 2.7, 14.145, 'concreto', 0xb4b4b0);
  for (let k = 1; k < 8; k++) pano('frente', 95.95, 99.58, 1 + k * 0.95, 1.02 + k * 0.95, 14.14, 'liso', 0xb9b9b4);
  aviso('frente', 96.5, 99.3, 4.2, 5.2, 14.13, 'Unidad de Salud Ocupacional', {fondo: 0xd6d6d1, tinta: 0x9b9d9c});
  aviso('frente', 96.05, 98.2, 3.1, 4.05, 14.12, 'ARRIENDA VENDE 3008944923 485-3000', {fondo: 0x2c2f48, tinta: 0xffffff});
  aviso('frente', 97, 99.5, 1.7, 2.6, 14.13, 'KREMS', {fondo: 0xb4b4b0, tinta: 0x26262a});

  // roof: ridge parallel to the oblique right side
  const zb = 40.5, xb = XM - (xr(14.13) - xr(zb));
  cuad([80.95,9.3,14.13],[XM,10.1,14.13],[xb,10.1,zb],[80.95,10.1-0.0721*(xb-80.95),zb], 'metal', TEJA);
  cuad([XM,10.1,14.13],[101.1,8.6,14.13],[101.1-(XM-xb),8.6,zb],[xb,10.1,zb], 'metal', TEJA);
  cuad([80.95,8.5,14.2],[80.95,8.5,zb],[80.95,10.1-0.0721*(xb-80.95),zb],[80.95,9.3,14.2], 'liso', BLANCO2);
  cuad([80.95,7.5,zb+0.03],[xb,7.5,zb+0.03],[xb,10.1,zb+0.03],[80.95,9.55,zb+0.03], 'liso', BLANCO2);
  cuad([xb,6,zb+0.03],[97.6,6,zb+0.03],[97.6,8.6,zb+0.03],[xb,10.1,zb+0.03], 'liso', BLANCO2);
  r(14.16, zb, 8.3, 8.62, 0.08, 2.2, 'liso', BLANCO);
  for (let k = 0; k < 22; k++) r(14.8 + k * 1.18, 14.95 + k * 1.18, 8.6, 8.72, 0.06, 0.8, 'metal', 0x6d6c68);

  // right side: projecting second floor, third floor with balcony
  const B0 = 18.5, BW = (zb - B0) / 5;
  r(B0, zb, 3.0, 3.85, 0.1, 2, 'liso', BLANCO);
  r(B0, zb, 3.85, 5.5, 0.4, 2, 'liso', OSC);
  r(B0, zb, 5.5, 6.15, 0.1, 2, 'liso', BLANCO);
  r(B0, B0 + 0.3, 3.85, 5.5, 0.1, 2, 'liso', BLANCO);
  for (let i = 0; i < 5; i++){
    const a = B0 + i * BW, b = a + BW;
    rp(a + 0.05, b, 3.9, 5.45, 0.36, 'vidrio', 0x46524f);
    for (let k = 0; k < 4; k++) r(a + k * BW / 4, a + k * BW / 4 + 0.07, 3.85, 5.5, 0.28, 0.42, 'metal', MARCO);
    if (i >= 3){
      r(a, a + 0.3, 3.85, 8.4, 0.1, 1.8, 'liso', BLANCO);
      r(a + 0.3, b, 6.15, 6.8, 0.15, 1.8, 'liso', BLANCO);
      r(a + 0.3, b, 6.8, 8.35, 0.4, 1.8, 'liso', OSC);
      rp(a + 0.35, b - 0.05, 6.85, 8.3, 0.36, 'vidrio', 0x66726f);
      for (let k = 1; k < 4; k++) r(a + k * BW / 4, a + k * BW / 4 + 0.07, 6.8, 8.35, 0.28, 0.42, 'metal', ALU);
    } else {
      rp(a + 0.4, b - 0.1, 6.2, 8.2, 1.5, 'vidrio', 0x66726f);
      for (let k = 0; k < 4; k++) r(a + 0.4 + k * 1.25, a + 0.47 + k * 1.25 > b ? b : a + 0.47 + k * 1.25, 6.15, 8.3, 1.42, 1.56, 'metal', ALU);
      for (let k = 0; k < 18; k++) rp(a + k * BW / 18, a + k * BW / 18 + 0.04, 6.12, 7.1, 0.18, 'metal', 0x8d8f8c);
      r(a, b, 7.08, 7.15, 0.14, 0.22, 'metal', 0x8d8f8c);
    }
    // ground floor openings
    if (i % 2 === 0) rp(a + 0.4, b - 0.4, 0, 2.7, 1.5, 'metal', 0x7d8284);
    else rp(a + 0.4, b - 0.4, 0.3, 2.7, 1.5, 'vidrio', VID);
    r(a, a + 0.3, 0, 3.05, 0.3, 1.6, 'liso', BLANCO2);
  }
  r(zb - 0.3, zb, 0, 8.4, 0.1, 1.8, 'liso', BLANCO);
  // yellow letting banners on the balcony
  rp(20.8, 22.8, 6.45, 6.95, 0.12, 'liso', 0xe2b62c);
  rp(25.6, 27.4, 6.45, 6.95, 0.12, 'liso', 0xe2b62c);
  // glazed porch by the corner
  r(14.7, 18.3, 0, 2.6, 0.3, 1.6, 'vidrio', 0xa9b5b3);
  r(14.65, 18.35, 2.6, 2.75, 0.22, 1.6, 'metal', 0xd4d6d4);
  for (let k = 0; k < 4; k++) r(14.67 + k * 1.19, 14.75 + k * 1.19, 0, 2.6, 0.25, 0.35, 'metal', 0xd4d6d4);

  // rooftop platform with three water tanks: legs run up through the soffit to just under the slab top
  caja(86.6, 87.4, 9, 12.17, 25.5, 26.5, 'concreto', 0x7c776d);
  caja(86.6, 87.4, 9, 12.17, 29.5, 30.5, 'concreto', 0x7c776d);
  caja(85.2, 88.8, 11.3, 12.2, 23.8, 32.2, 'concreto', 0x857f74);
  cuad([85.2,11.3,23.8],[88.8,11.3,23.8],[88.8,11.3,32.2],[85.2,11.3,32.2], 'concreto', 0x746f65);
  const tanque = (cx, cz, R, y0, y1) => {
    const P = (i, y) => [cx + R * Math.cos(i * Math.PI / 5), y, cz + R * Math.sin(i * Math.PI / 5)];
    for (let i = 0; i < 10; i++) cuad(P(i, y0), P(i + 1, y0), P(i + 1, y1), P(i, y1), 'liso', 0x35363a);
    for (let i = 0; i < 4; i++) cuad(P(i, y1), P(i + 1, y1), P(8 - i, y1), P(9 - i, y1), 'liso', 0x424347);
  };
  tanque(87, 25.3, 1.25, 12.15, 13.7);
  tanque(87, 28, 1.1, 12.15, 13.4);
  tanque(87, 30.6, 1.1, 12.15, 13.4);
  // TV antenna
  caja(88.6, 88.65, 9.5, 11.8, 15.5, 15.55, 'metal', 0x6a6c6e);
  caja(87.8, 89.5, 11.6, 11.65, 15.5, 15.55, 'metal', 0x6a6c6e);
}
