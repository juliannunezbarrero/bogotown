export const medidas = { ancho: 155.2, fondo: 98.8, alto: 12.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e4e0, BL2 = 0xd6d6d1, GR = 0x8d8d89, OSC = 0x3b3735, VID = 0x39434a,
        MAR = 0x4a3a34, PIE = 0xa08a66, TEJA = 0x7a5548, OXI = 0x7c3f2c, ZOC = 0xb9bab6;
  const vo = { vidrio: VID, marco: MAR, nx: 3, ny: 3 };
  const vs = { vidrio: VID, marco: MAR, nx: 2, ny: 1 };
  const vl = { vidrio: VID, marco: MAR, nx: 4, ny: 1 };

  // ---- helpers for oblique walls (A to B, outward side on the right of the path) ----
  function muro(A, B){
    const L = Math.sqrt((B[0]-A[0])*(B[0]-A[0]) + (B[1]-A[1])*(B[1]-A[1]));
    const dx = (B[0]-A[0])/L, dz = (B[1]-A[1])/L;
    const p = (s, y, o) => [A[0] + dx*s + dz*o, y, A[1] + dz*s - dx*o];
    const placa = (s0, s1, y0, y1, o, m, c) =>
      cuad(p(s0,y0,o), p(s1,y0,o), p(s1,y1,o), p(s0,y1,o), m, c);
    const barra = (s0, s1, y0, y1, o, m, c) => {
      placa(s0, s1, y0, y1, o, m, c);
      cuad(p(s0,y1,0), p(s1,y1,0), p(s1,y1,o), p(s0,y1,o), m, c);
      cuad(p(s0,y0,0), p(s1,y0,0), p(s1,y0,o), p(s0,y0,o), m, c);
      cuad(p(s0,y0,0), p(s0,y0,o), p(s0,y1,o), p(s0,y1,0), m, c);
      cuad(p(s1,y0,0), p(s1,y0,o), p(s1,y1,o), p(s1,y1,0), m, c);
    };
    const vent = (s0, s1, y0, y1, n, h) => {
      placa(s0, s1, y0, y1, 0.03, 'metal', MAR);
      placa(s0+0.07, s1-0.07, y0+0.07, y1-0.07, 0.06, 'vidrio', VID);
      for (let i = 1; i < n; i++){
        const s = s0 + (s1-s0)*i/n;
        placa(s-0.03, s+0.03, y0+0.05, y1-0.05, 0.08, 'metal', MAR);
      }
      for (let j = 1; j < h; j++){
        const y = y0 + (y1-y0)*j/h;
        placa(s0+0.05, s1-0.05, y-0.025, y+0.025, 0.08, 'metal', MAR);
      }
      barra(s0-0.08, s1+0.08, y0-0.12, y0, 0.14, 'concreto', GR);
    };
    return { L, placa, barra, vent };
  }
  function prisma(pts, h, mat, col){
    const r = [];
    for (let i = 0; i < pts.length; i++){
      const w = muro(pts[i], pts[(i+1) % pts.length]);
      w.placa(0, w.L, 0, h, 0, mat, col);
      r.push(w);
    }
    return r;
  }
  const tapa = (a, b, c, d, y, col) =>
    cuad([a[0],y,a[1]], [b[0],y,b[1]], [c[0],y,c[1]], [d[0],y,d[1]], 'concreto', col);

  // ================= MAIN THREE-STOREY BUILDING =================
  const H = 10.4;
  const filas = [[1.7,3.4],[5.0,6.7],[8.3,10.0]];
  caja(82.4, 104, 0, H, 20, 32, 'liso', BL);
  caja(104, 123.5, 0, H, 17, 31, 'liso', BL);
  // copings and roof surfaces
  caja(82.25, 104, H, H+0.18, 19.8, 32.15, 'concreto', 0x62605c);
  caja(103.85, 123.7, H, H+0.18, 16.8, 31.15, 'concreto', 0x62605c);
  techo(82.7, 103.7, 20.3, 31.7, H+0.2, 'concreto', 0x9b9a95);
  techo(104.3, 123.2, 17.3, 30.7, H+0.2, 'concreto', 0x9b9a95);

  // left wing: four pairs of windows per storey
  for (const f of filas){
    for (let i = 0; i < 4; i++){
      const x = 83.0 + i*4.65;
      ventana('frente', x, x+1.85, f[0], f[1], 20, vo);
      ventana('frente', x+2.03, x+3.88, f[0], f[1], 20, vo);
      caja(x-0.1, x+3.98, f[0]-0.12, f[0], 19.82, 20, 'concreto', GR);
    }
    // long, low windows beside the projecting bay
    ventana('frente', 101.5, 103.6, f[0]+0.6, f[1]-0.2, 20, vl);
    caja(101.4, 103.7, f[0]+0.48, f[0]+0.6, 19.82, 20, 'concreto', GR);
  }
  pano('frente', 82.4, 101.3, 0.02, 1.2, 19.97, 'liso', ZOC);

  // projecting bay: large glazed corner
  ventana('frente', 104.5, 109.1, 8.0, 10.05, 17, { vidrio: VID, marco: MAR, nx: 7, ny: 4 });
  caja(104.4, 109.2, 7.86, 8.0, 16.8, 17, 'concreto', GR);
  ventana('frente', 104.5, 109.1, 6.35, 6.8, 17, { vidrio: VID, marco: MAR, nx: 7, ny: 1 });
  aviso('frente', 104.5, 109.1, 4.3, 6.3, 16.95, 'RIGO', { fondo: 0x86a9bd, tinta: 0x1c1a22 });
  ventana('izq', 17.4, 19.7, 7.9, 10.05, 104, { vidrio: VID, marco: MAR, nx: 4, ny: 4 });
  ventana('izq', 17.4, 19.7, 4.4, 6.8, 104, { vidrio: VID, marco: MAR, nx: 4, ny: 4 });

  // stone-clad pillar
  caja(109.6, 110.9, 0, 10.95, 16.6, 17.6, 'concreto', PIE);
  for (let i = 0; i < 9; i++){
    pano('frente', 109.62 + (i%2)*0.55, 110.3 + (i%2)*0.55, 3.95 + i*0.75, 4.35 + i*0.75, 16.57, 'concreto', i%3 ? 0x8b7450 : 0xb59c74);
  }

  // right of the pillar
  for (const f of filas){
    ventana('frente', 111.35, 112.5, f[0]+0.7, f[1]-0.1, 17, vs);
    ventana('frente', 112.95, 114.1, f[0]+0.7, f[1]-0.1, 17, vs);
    caja(111.25, 114.2, f[0]+0.58, f[0]+0.7, 16.84, 17, 'concreto', GR);
    ventana('frente', 115.3, 117.2, f[0], f[1], 17, vo);
    caja(115.2, 117.3, f[0]-0.12, f[0], 16.82, 17, 'concreto', GR);
    ventana('frente', 118.8, 120.55, f[0], f[1], 17, vo);
    ventana('frente', 120.95, 122.7, f[0], f[1], 17, vo);
    caja(118.7, 122.8, f[0]-0.12, f[0], 16.82, 17, 'concreto', GR);
  }
  caja(114.6, 114.72, 0, H, 16.88, 17, 'metal', 0xb5b5b0);
  caja(123.5, 123.62, 0, H, 17.3, 17.45, 'metal', 0x9a968c);
  aviso('frente', 115.2, 117.4, 0.3, 1.4, 16.95, 'KEOS', { fondo: BL, tinta: 0x1a1a1e });
  aviso('frente', 118.6, 122.9, 0.3, 1.4, 16.95, 'SAEKO', { fondo: BL, tinta: 0x3f62ad });
  aviso('frente', 83, 87.5, 0.2, 1.35, 19.93, 'WOLK', { fondo: ZOC, tinta: 0x4a74ad });
  aviso('frente', 88, 92, 0.2, 1.35, 19.93, 'VEIZ', { fondo: ZOC, tinta: 0xc79a3c });
  aviso('frente', 93, 100.5, 0.2, 1.35, 19.93, 'MUNERA', { fondo: ZOC, tinta: 0x2f5a55 });

  // right end wall
  ventana('der', 27.2, 28.5, 8.7, 9.8, 123.5, vs);
  ventana('der', 27.2, 28.5, 5.4, 6.5, 123.5, vs);
  pano('der', 19, 22, 0.2, 2.7, 123.54, 'liso', 0x8c2f3e);
  // left end wall
  for (const f of filas) ventana('izq', 25, 27, f[0], f[1], 82.4, vo);
  // rear windows
  for (const f of filas){
    for (let i = 0; i < 3; i++) ventana('fondo', 93.2 + i*3.5, 95.9 + i*3.5, f[0], f[1], 32, vs);
    for (let i = 0; i < 5; i++) ventana('fondo', 105 + i*3.7, 107.8 + i*3.7, f[0], f[1], 31, vs);
  }

  // rooftop solar canopies on posts
  function solar(x0, x1, z0, z1, n){
    const y0 = 11.95, y1 = 12.45;
    cuad([x0,y0,z0],[x1,y0,z0],[x1,y1,z1],[x0,y1,z1], 'metal', 0x4b5058);
    caja(x0, x1, y0-0.14, y0, z0, z0+0.1, 'metal', 0x9b9d9e);
    caja(x0, x1, y1-0.14, y1, z1-0.1, z1, 'metal', 0x9b9d9e);
    for (let i = 0; i < n; i++){
      const x = x0 + 0.6 + (x1-x0-1.2)*i/(n-1);
      caja(x-0.05, x+0.05, H+0.1, y0, z0+0.02, z0+0.12, 'metal', 0xc4c6c6);
      caja(x-0.05, x+0.05, H+0.1, y1, z1-0.12, z1-0.02, 'metal', 0xc4c6c6);
      cuad([x-0.03,y0-0.1,z0+0.1],[x+0.03,y0-0.1,z0+0.1],[x+0.03,H+0.2,z1-0.1],[x-0.03,H+0.2,z1-0.1], 'metal', 0xa9abab);
      if (i > 0){
        const xs = x0 + (x1-x0)*i/n;
        cuad([xs-0.03,y0+0.02,z0],[xs+0.03,y0+0.02,z0],[xs+0.03,y1+0.02,z1],[xs-0.03,y1+0.02,z1], 'metal', 0xa9abab);
      }
    }
  }
  solar(82.8, 101.5, 20.4, 24.6, 9);
  solar(104.6, 121.5, 17.5, 21.7, 8);

  // single-storey stone-clad volume in front of the bay
  caja(103, 111, 0, 3.6, 13.75, 17, 'concreto', PIE);
  caja(103, 104, 0, 3.6, 17, 20, 'liso', BL);
  caja(102.4, 111.3, 3.6, 3.85, 13.42, 17, 'concreto', 0x77766f);
  caja(102.4, 104, 3.6, 3.85, 17, 20, 'concreto', 0x77766f);
  for (let j = 0; j < 5; j++){
    for (let i = 0; i < 8; i++){
      if ((i*3 + j*5) % 4 === 0) continue;
      const x = 103.05 + i + (j%2)*0.12;
      pano('frente', x, x+0.78, 0.1 + j*0.7, 0.68 + j*0.7, 13.73, 'concreto', (i+j)%3 ? 0xaa9470 : 0x927c5a);
    }
  }
  aviso('frente', 103.4, 107, 0.4, 2.4, 13.68, 'AWE', { fondo: PIE, tinta: 0x4a7fc4 });
  aviso('frente', 107.3, 110.8, 0.7, 2.2, 13.68, 'GENIO', { fondo: PIE, tinta: 0xe0dccb });
  ventana('izq', 14.3, 19.3, 1.0, 3.2, 103, { vidrio: VID, marco: 0x6b2f29, nx: 7, ny: 3 });
  ventana('der', 14.4, 16.6, 0.9, 3.2, 111, { vidrio: VID, marco: MAR, nx: 3, ny: 3 });

  // ================= REAR WINGS OF THE RIGHT-HAND BLOCK =================
  caja(80, 92, 0, 10, 32, 60, 'liso', BL);
  caja(79.9, 92.1, 10, 10.2, 32.2, 60, 'concreto', GR);
  caja(76, 141, 0, 10, 60, 73, 'liso', BL);
  caja(75.95, 141.1, 10, 10.2, 59.9, 73.1, 'concreto', GR);
  for (let k = 0; k < 3; k++){
    const y = 1.5 + k*3.25;
    for (let i = 0; i < 4; i++){
      ventana('izq', 33.2 + i*6.6, 38.6 + i*6.6, y, y+1.5, 80, vl);
      ventana('der', 33.2 + i*6.6, 38.6 + i*6.6, y, y+1.5, 92, vl);
    }
    for (let i = 0; i < 7; i++) ventana('fondo', 77.5 + i*9, 84.8 + i*9, y, y+1.5, 73, vl);
    for (let i = 0; i < 5; i++){
      if (k === 0 && i === 4) continue;
      ventana('frente', 93.5 + i*9.3, 101 + i*9.3, y, y+1.5, 60, vl);
    }
    ventana('der', 62, 71, y, y+1.5, 141, vl);
  }
  caja(100, 106, 10.2, 12.2, 63, 69, 'liso', BL2);

  // ================= STREET-SIDE LOW BUILDING (oblique) =================
  const A = [124.2,14.45], M = [136.21,9.484], B = [147.9,4.65],
        C = [147.2,12], N = [138.7,15.53], D = [127,20.4];
  const b1 = prisma([A, M, N, D], 3.75, 'liso', BL);
  tapa(A, M, N, D, 3.74, 0x8a8984);
  const f1 = b1[0], L1 = f1.L;
  f1.barra(0, L1, 3.4, 3.85, 0.32, 'concreto', 0xb5b2aa);
  f1.barra(0, L1, 3.12, 3.4, 0.2, 'concreto', OSC);
  f1.vent(0.4, 3.0, 1.65, 3.05, 5, 4);
  f1.vent(4.1, 6.9, 1.65, 3.05, 5, 4);
  f1.vent(7.7, 10.0, 1.65, 3.05, 4, 4);
  f1.vent(10.7, 12.5, 1.65, 3.05, 4, 4);
  f1.placa(0, L1, 0, 0.3, 0.05, 'ladrillo', 0x7d5546);
  f1.placa(3.2, 3.95, 1.6, 2.1, 0.04, 'liso', 0xd98a5a);
  f1.placa(3.3, 3.9, 2.3, 2.55, 0.04, 'liso', 0x4f9a77);
  // black graffiti mural with strokes
  f1.placa(3.0, 6.3, 0.35, 1.45, 0.04, 'liso', 0x241d1c);
  for (let i = 0; i < 9; i++) f1.placa(3.2 + i*0.34, 3.28 + i*0.34, 0.45, 1.1 + (i%3)*0.1, 0.06, 'liso', 0xc98a5c);
  for (let i = 0; i < 14; i++) f1.placa(7.0 + i*0.4, 7.13 + i*0.4, 0.5 + (i%3)*0.1, 1.3 + (i%2)*0.1, 0.04, 'liso', 0x2c2f38);

  const b2 = prisma([M, B, C, N], 3.8, 'liso', BL2);
  tapa(M, B, C, N, 3.79, 0x8a8984);
  const f2 = b2[0], L2 = f2.L;
  f2.barra(0, 8.4, 2.95, 3.12, 0.25, 'concreto', OSC);
  f2.vent(0.5, 1.5, 1.7, 2.75, 2, 3);
  f2.vent(2.1, 3.1, 1.7, 2.75, 2, 3);
  f2.vent(4.6, 6.1, 1.7, 2.75, 4, 3);
  f2.vent(6.8, 8.1, 1.7, 2.75, 3, 3);
  f2.placa(0, L2, 0, 0.3, 0.05, 'ladrillo', 0x7d5546);
  f2.placa(8.5, L2, 2.75, 3.75, 0.04, 'liso', 0xb8402f);
  f2.placa(11.3, L2, 0.3, 2.75, 0.04, 'liso', 0xb8402f);
  for (let i = 0; i < 12; i++) f2.placa(0.9 + i*0.45, 1.1 + i*0.45, 0.45, 1.35 + (i%2)*0.12, 0.04, 'liso', i%3 ? 0x292b30 : 0x5b7042);
  for (let i = 0; i < 14; i++) f2.placa(0.6 + i*0.52, 0.8 + i*0.52, 3.25, 3.6, 0.04, 'liso', 0x55565a);

  // ================= GABLED HALLS BEHIND IT =================
  function nave(x0, x1, z0, z1, e, r){
    const xm = (x0+x1)/2;
    for (const z of [z0, z1]){
      cuad([x0,0,z],[xm,0,z],[xm,r,z],[x0,e,z], 'liso', BL);
      cuad([xm,0,z],[x1,0,z],[x1,e,z],[xm,r,z], 'liso', BL);
    }
    pano('izq', z0, z1, 0, e, x0, 'liso', BL2);
    pano('der', z0, z1, 0, e, x1, 'liso', BL2);
    const k = (r-e)/(xm-x0), v = 0.3, a = z0-0.2, b = z1+0.2;
    const ye = e - k*v + 0.05, yr = r + 0.05;
    cuad([x0-v,ye,a],[xm,yr,a],[xm,yr,b],[x0-v,ye,b], 'concreto', TEJA);
    cuad([xm,yr,a],[x1+v,ye,a],[x1+v,ye,b],[xm,yr,b], 'concreto', TEJA);
    // verge trim on the gable
    cuad([x0-v,ye-0.18,a],[xm,yr-0.18,a],[xm,yr,a],[x0-v,ye,a], 'concreto', GR);
    cuad([xm,yr-0.18,a],[x1+v,ye-0.18,a],[x1+v,ye,a],[xm,yr,a], 'concreto', GR);
  }
  nave(127.5, 135.5, 20.5, 45, 7.0, 9.3);
  nave(135.5, 142.3, 23, 45, 6.3, 8.0);
  aviso('frente', 128.5, 134.2, 4.1, 5.9, 20.45, 'ACAB', { fondo: BL, tinta: 0x17171a });
  aviso('frente', 135.8, 140.8, 4.0, 5.9, 22.95, 'ONE', { fondo: 0xd9808e, tinta: 0x2a1a20 });
  for (const x of [129.7, 130.7]) {
    caja(x, x+0.45, 7.35, 7.75, 20.42, 20.5, 'metal', 0x8b8b88);
  }
  // rust-coloured posts and side windows
  caja(127.38, 127.55, 0, 7.0, 20.4, 20.6, 'metal', OXI);
  for (let i = 0; i < 4; i++){
    const z = 25 + i*5;
    caja(127.4, 127.5, 0, 7.0, z-0.08, z+0.08, 'metal', OXI);
    ventana('izq', z+1, z+4, 4.2, 6.2, 127.5, vo);
    ventana('der', z+1, z+4, 3.8, 5.6, 142.3, vs);
  }
  // low links
  caja(123.5, 127.5, 0, 3.1, 24, 28, 'liso', BL2);
  caja(123.5, 127.5, 3.1, 3.3, 22.8, 28.2, 'metal', 0x5b3a32);
  ventana('frente', 124.2, 126.8, 0.9, 2.6, 24, vs);
  caja(130, 141, 0, 3.6, 45, 60, 'liso', BL2);
  techo(130, 141, 45.2, 59.9, 3.62, 'concreto', 0x8a8984);
  for (let i = 0; i < 3; i++) ventana('izq', 46.5 + i*4.4, 49.5 + i*4.4, 1.3, 2.8, 130, vs);

  // ================= LEFT BAR: THREE STOREYS WITH RIBBON WINDOWS =================
  const P = [[6.9,2.5],[21.5,5.5],[16.1,61],[15.6,65.8],[14.8,98.4],[0.35,95.2]];
  const HB = 10.0;
  const w = prisma(P, HB, 'liso', BL);
  const q1 = [2.77,61], q2 = [2.43,65.8];
  tapa(P[0], P[1], P[2], q1, HB-0.02, 0x9b9a95);
  tapa(q1, P[2], P[3], q2, HB-0.02, 0x9b9a95);
  tapa(q2, P[3], P[4], P[5], HB-0.02, 0x9b9a95);
  const tramos = [2, 8, 0, 5, 2, 13];
  for (let e = 0; e < w.length; e++){
    const m = w[e];
    m.barra(0, m.L, HB-0.25, HB+0.1, 0.12, 'concreto', BL2);
    const n = tramos[e];
    if (!n) continue;
    const paso = (m.L-1)/n;
    for (let k = 0; k < 3; k++){
      const y = 1.3 + k*3.25;
      for (let i = 0; i < n; i++){
        const s = 0.5 + i*paso;
        // the two-storey cross wing meets the bar on edge 2, clear of these ribbons
        m.vent(s+0.2, s+paso-0.2, y, y+1.55, 5, 1);
      }
    }
  }
  w[0].placa(0.2, w[0].L-0.2, 0.05, 1.05, 0.04, 'liso', 0xb98a8c);
  w[1].placa(1, 6, 0.1, 1.1, 0.04, 'liso', 0xb03a30);

  // ================= TWO-STOREY CROSS WING =================
  const Q = [[16.1,61.3],[75.2,59.6],[76,60.2],[76,73],[67.5,76],[15.6,65.5]];
  const c = prisma(Q, 7, 'liso', BL);
  tapa(Q[0], Q[1], Q[4], Q[5], 6.98, 0x9b9a95);
  tapa(Q[1], Q[2], Q[3], Q[4], 6.98, 0x9b9a95);
  for (const e of [0, 4]){
    const m = c[e], n = e === 0 ? 9 : 8, paso = (m.L-1)/n;
    m.barra(0, m.L, 6.8, 7.1, 0.12, 'concreto', BL2);
    for (let k = 0; k < 2; k++){
      for (let i = 0; i < n; i++){
        const s = 0.5 + i*paso;
        m.vent(s+0.3, s+paso-0.3, 1.4+k*3.3, 2.9+k*3.3, 5, 1);
      }
    }
  }
}
