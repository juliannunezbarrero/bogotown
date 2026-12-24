export const medidas = { ancho: 50.0, fondo: 87.8, alto: 9.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8a5a48, LAD2 = 0x74483a, TEJA = 0xa5533f, TEJA2 = 0x934735, CUMB = 0x7f3d2e;
  const MAD = 0x5e4030, MAD2 = 0x3e2a20, VID = 0x8b9898, BLANCO = 0xd8d4c8, PUERTA = 0x4a201a;

  // oblique local frames: origin + two unit axes in plan
  const marco = (ox, oz, ux, uz, vx, vz) => ({ ox, oz, ux, uz, vx, vz });
  const giro = f => ({ ox: f.ox, oz: f.oz, ux: f.vx, uz: f.vz, vx: f.ux, vz: f.uz });
  const P = (f, u, y, v) => [f.ox + f.ux * u + f.vx * v, y, f.oz + f.uz * u + f.vz * v];

  function prisma(f, u0, u1, y0, y1, v0, v1, mat, col, colTop) {
    cuad(P(f,u0,y0,v0), P(f,u1,y0,v0), P(f,u1,y1,v0), P(f,u0,y1,v0), mat, col);
    cuad(P(f,u0,y0,v1), P(f,u1,y0,v1), P(f,u1,y1,v1), P(f,u0,y1,v1), mat, col);
    cuad(P(f,u0,y0,v0), P(f,u0,y0,v1), P(f,u0,y1,v1), P(f,u0,y1,v0), mat, col);
    cuad(P(f,u1,y0,v0), P(f,u1,y0,v1), P(f,u1,y1,v1), P(f,u1,y1,v0), mat, col);
    cuad(P(f,u0,y1,v0), P(f,u1,y1,v0), P(f,u1,y1,v1), P(f,u0,y1,v1), mat, colTop === undefined ? col : colTop);
  }
  // vertical rectangle on plane v = p
  function placa(f, p, a0, a1, y0, y1, mat, col) {
    cuad(P(f,a0,y0,p), P(f,a1,y0,p), P(f,a1,y1,p), P(f,a0,y1,p), mat, col);
  }
  function vent(f, p, dir, a0, a1, y0, y1, nx) {
    placa(f, p + dir * 0.05, a0 - 0.1, a1 + 0.1, y0 - 0.1, y1 + 0.1, 'liso', MAD2);
    placa(f, p + dir * 0.08, a0, a1, y0, y1, 'vidrio', VID);
    for (let i = 1; i < nx; i++) {
      const a = a0 + (a1 - a0) * i / nx;
      placa(f, p + dir * 0.11, a - 0.035, a + 0.035, y0, y1, 'liso', MAD2);
    }
  }
  // gable end: tipo 0 = hidden, 1 = brick, 2 = timber + upper window, 3 = timber + windows on both floors
  function hastial(f, p, dir, v0, v1, h, r, tipo) {
    const g = giro(f), vm = (v0 + v1) / 2, w = (v1 - v0) / 2;
    const madera = tipo >= 2;
    cuad(P(g,v0,h,p), P(g,v1,h,p), P(g,vm,r,p), P(g,(v0+vm)/2,(h+r)/2,p), madera ? 'liso' : 'ladrillo', madera ? MAD : LAD);
    if (!madera) return;
    const n = Math.floor(2 * w / 0.4);
    for (let i = 1; i < n; i++) {
      const a = v0 + 2 * w * i / n;
      const top = h + (r - h) * (1 - Math.abs(a - vm) / w);
      placa(g, p + dir * 0.025, a - 0.025, a + 0.025, h, top, 'liso', MAD2);
    }
    const yt = h + 0.47 * (r - h), hw = 0.53 * w - 0.25;
    vent(g, p, dir, vm - hw, vm + hw, h + 0.15, yt - 0.1, 3);
    placa(g, p + dir * 0.12, vm - hw, vm + hw, yt - 0.42, yt - 0.1, 'liso', BLANCO);
    placa(g, p + dir * 0.14, vm - 0.53 * w, vm + 0.53 * w, yt, yt + 0.2, 'liso', MAD2);
    placa(g, p + dir * 0.09, v0, v1, h - 0.16, h + 0.04, 'liso', MAD2);
    if (tipo === 3) vent(g, p, dir, vm - hw - 0.1, vm + hw + 0.1, 0.4, h - 0.45, 4);
  }
  // gabled house, ridge along u
  function casa(f, u0, u1, v0, v1, h, r, g0, g1) {
    prisma(f, u0, u1, 0, h, v0, v1, 'ladrillo', LAD);
    const vm = (v0 + v1) / 2, w = (v1 - v0) / 2, m = (r - h) / w, ov = 0.45;
    const U0 = u0 - (g0 ? 0.5 : 0), U1 = u1 + (g1 ? 0.5 : 0);
    const ye = h - ov * m + 0.12, yr = r + 0.12, W = w + ov;
    const n = Math.ceil(Math.sqrt(W * W + (yr - ye) * (yr - ye)) / 0.55);
    for (const s of [-1, 1]) {
      for (let i = 0; i < n; i++) {
        const t0 = i / n, t1 = (i + 1) / n;
        const va = vm + s * W * (1 - t0), vb = vm + s * W * (1 - t1);
        const ya = ye + (yr - ye) * t0 + 0.05, yb = ye + (yr - ye) * t1;
        cuad(P(f,U0,ya,va), P(f,U1,ya,va), P(f,U1,yb,vb), P(f,U0,yb,vb), 'liso', i % 2 ? TEJA2 : TEJA);
      }
      const vE = vm + s * W;
      placa(f, vE, U0, U1, ye - 0.16, ye + 0.05, 'liso', MAD2);
      cuad(P(f,U0,yr+0.08,vm), P(f,U1,yr+0.08,vm), P(f,U1,yr-0.08,vm+s*0.2), P(f,U0,yr-0.08,vm+s*0.2), 'liso', CUMB);
      const bordes = [];
      if (g0) bordes.push(U0);
      if (g1) bordes.push(U1);
      for (const U of bordes) {
        cuad(P(f,U,ye+0.04,vE), P(f,U,yr+0.04,vm), P(f,U,yr-0.3,vm), P(f,U,ye-0.28,vE), 'liso', MAD2);
      }
    }
    if (g0) hastial(f, u0, -1, v0, v1, h, r, g0);
    if (g1) hastial(f, u1, 1, v0, v1, h, r, g1);
  }
  function chimenea(f, u, v, top) {
    prisma(f, u - 0.5, u + 0.5, 0, top - 0.2, v - 0.4, v + 0.4, 'ladrillo', LAD2);
    prisma(f, u - 0.6, u + 0.6, top - 0.35, top, v - 0.5, v + 0.5, 'concreto', 0x4c3a33);
  }
  // flat-topped dormer looking at the street
  function buhardilla(f, u, v, y0, y1, fondo) {
    const c = P(f, u, 0, v), x = c[0], z = c[2];
    caja(x - 0.85, x + 0.85, y0, y1, z, z + fondo, 'liso', MAD);
    caja(x - 1.05, x + 1.05, y1, y1 + 0.12, z - 0.25, z + fondo, 'liso', MAD2);
    ventana('frente', x - 0.65, x + 0.65, y0 + 0.4, y1 - 0.1, z, { vidrio: VID, marco: MAD2, nx: 2 });
  }

  // ---------- 1. Street wing: long eave, entrance, projecting gable, garage ----------
  const A = marco(21.5, 9.2, 0.9906, -0.1369, 0.1369, 0.9906);
  const At = giro(A);
  casa(A, -0.9, 19.4, 1.9, 8.4, 3.3, 7.0, 1, 2);
  prisma(A, -0.8, 8.4, 0, 2.75, 1.55, 2.0, 'ladrillo', LAD);
  casa(At, 0.35, 5.1, 11.8, 17.8, 3.1, 6.7, 2, 0);
  // recessed entrance
  placa(A, 1.86, 8.7, 11.6, 0.6, 2.75, 'liso', MAD2);
  placa(A, 1.82, 9.1, 11.2, 0.6, 2.6, 'liso', PUERTA);
  for (let i = 1; i < 6; i++) placa(A, 1.79, 9.1 + i * 0.35 - 0.02, 9.1 + i * 0.35 + 0.02, 0.6, 2.6, 'liso', 0x2c1410);
  for (let i = 0; i < 4; i++) {
    prisma(A, 8.45, 11.75, i * 0.15, (i + 1) * 0.15, 0.4 + i * 0.3, 1.95, 'ladrillo', i % 2 ? LAD2 : LAD);
  }
  // planter
  prisma(A, 0.3, 8.35, 0, 0.65, 0.4, 1.6, 'ladrillo', LAD2, 0x4a4030);
  buhardilla(A, 4.2, 2.95, 4.0, 5.75, 1.7);
  chimenea(A, 18.6, 6.4, 8.3);
  // garage and its street wall
  const gar = [[17.8, 0.4], [24.1, 0.4], [20.2, 7.2], [17.8, 7.2]];
  for (let i = 0; i < 4; i++) {
    const a = gar[i], b = gar[(i + 1) % 4];
    cuad(P(A,a[0],0,a[1]), P(A,b[0],0,b[1]), P(A,b[0],2.9,b[1]), P(A,a[0],2.9,a[1]), 'ladrillo', LAD);
  }
  cuad(P(A,17.8,2.9,0.4), P(A,24.1,2.9,0.4), P(A,20.2,2.9,7.2), P(A,17.8,2.9,7.2), 'liso', TEJA2);
  placa(A, 0.35, 18.1, 22.5, 0, 2.35, 'liso', PUERTA);
  placa(A, 0.32, 18.0, 22.6, 2.35, 2.48, 'liso', BLANCO);
  for (let i = 1; i < 16; i++) {
    const a = 18.1 + i * 0.275;
    placa(A, 0.32, a - 0.02, a + 0.02, 0.05, 1.95, 'liso', 0x30140f);
  }
  for (let i = 0; i < 8; i++) placa(A, 0.32, 18.2 + i * 0.54, 18.58 + i * 0.54, 2.02, 2.25, 'vidrio', 0x39393a);
  cuad(P(A,17.8,3.08,0.6), P(A,23.9,3.08,0.6), P(A,24.1,2.86,0.2), P(A,17.8,2.86,0.2), 'liso', TEJA);
  cuad(P(A,17.8,3.08,0.6), P(A,23.9,3.08,0.6), P(A,23.7,2.88,0.95), P(A,17.8,2.88,0.95), 'liso', TEJA2);
  // rear windows of this wing
  for (let i = 0; i < 4; i++) vent(A, 8.4, 1, 0.8 + i * 3.4, 2.6 + i * 3.4, 0.9, 2.4, 2);

  // ---------- 2. Diagonal wing behind the street wing ----------
  const B = marco(35.7, 17.0, -0.768, 0.641, 0.641, 0.768);
  const Bt = giro(B);
  casa(B, -4.5, 4.2, 0.3, 3.6, 2.7, 4.6, 0, 0);
  casa(B, 3.9, 19.5, 0.3, 7.8, 3.1, 7.4, 2, 1);
  casa(Bt, 0.2, 4.0, 8.2, 14.2, 3.1, 6.8, 3, 0);
  casa(Bt, 4.0, 7.95, 5.6, 11.0, 3.1, 6.5, 0, 3);
  casa(Bt, 4.0, 7.95, 13.0, 18.4, 3.1, 6.5, 0, 3);
  vent(B, 0.3, -1, 5.2, 7.2, 0.8, 2.3, 2);
  vent(B, 0.3, -1, 15.4, 17.4, 0.8, 2.3, 2);
  chimenea(B, 12.0, 5.2, 8.5);

  // ---------- 3. Left wing, large glazed gable looking at the street ----------
  const C = marco(4.6, 28.7, 0.978, 0.2085, -0.2085, 0.978);
  const Ct = giro(C);
  casa(C, 6.2, 22, 0.3, 7.5, 3.1, 7.3, 2, 1);
  casa(Ct, 0.2, 3.9, 6.6, 13.0, 3.1, 6.8, 3, 0);
  casa(Ct, 4, 13.5, 15, 23, 3.1, 7.2, 0, 0);
  buhardilla(C, 14.7, 1.5, 3.9, 5.7, 1.9);
  buhardilla(C, 17.7, 1.5, 3.9, 5.7, 1.9);
  vent(C, 7.5, 1, 7.2, 9.4, 0.8, 2.3, 2);
  vent(C, 7.5, 1, 11.2, 13.4, 0.8, 2.3, 2);
  chimenea(C, 13.7, 4.6, 8.4);

  // ---------- 4. Central, tallest house ----------
  const D = marco(40.2, 41.3, -0.7225, 0.6914, -0.6914, -0.7225);
  const Dt = giro(D);
  casa(D, 5.5, 29, 0.3, 10.3, 3.4, 8.4, 2, 1);
  casa(Dt, 0.2, 5.2, 7.6, 13.8, 3.2, 7.2, 3, 0);
  casa(Dt, 0.2, 5.2, 15.8, 22.0, 3.2, 7.2, 3, 0);
  casa(Dt, 5.4, 10.45, 21.6, 27.8, 3.2, 7.2, 0, 3);
  vent(D, 0.3, -1, 14.2, 15.4, 0.8, 2.4, 2);
  vent(D, 0.3, -1, 23.2, 25.4, 0.8, 2.4, 2);
  vent(D, 10.3, 1, 6.6, 8.8, 0.8, 2.4, 2);
  chimenea(D, 14.8, 4.4, 9.2);

  // ---------- 5. Rear houses ----------
  const E = marco(3.8, 86.2, 0.9937, 0.112, 0.112, -0.9937);
  const Et = giro(E);
  casa(E, 0.3, 14, 0.3, 9, 3.2, 7.6, 3, 2);
  casa(Et, 0.2, 4.6, 4.0, 10.2, 3.1, 7.0, 3, 0);
  casa(Et, 4.65, 29, 3, 11, 3.1, 7.3, 0, 0);
  vent(E, 0.3, -1, 1.2, 3.0, 0.8, 2.4, 2);
  vent(E, 0.3, -1, 11.0, 12.8, 0.8, 2.4, 2);
  for (let i = 0; i < 4; i++) {
    vent(Et, 3, -1, 10.6 + i * 4.2, 12.8 + i * 4.2, 0.8, 2.3, 2);
  }
  vent(Et, 11, 1, 10.0, 11.8, 0.8, 2.3, 2);
  vent(Et, 11, 1, 22.6, 24.8, 0.8, 2.3, 2);
  chimenea(E, 11.6, 5.8, 8.6);

  const F = marco(29.7, 68.9, 0.953, -0.303, -0.303, -0.953);
  const Ft = giro(F);
  casa(F, -15.5, 5.2, 0.3, 6, 3.0, 6.6, 0, 3);
  casa(Ft, 3.1, 6.15, -7.4, -2.2, 3.0, 6.1, 0, 3);
  for (let i = 0; i < 4; i++) vent(F, 0.3, -1, -10.6 + i * 3.9, -8.6 + i * 3.9, 0.8, 2.3, 2);
  vent(F, 6, 1, -0.8, 1.4, 0.8, 2.3, 2);
}
