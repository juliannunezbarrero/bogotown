export const medidas = { ancho: 56, fondo: 117, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x7a4232, FAS = 0x6a372b, NAR = 0xa5644a, ROOF = 0x77736c;
  const COP = 0x8d8a84, MARCO = 0x34322f, VID = 0x3a474c, CREMA = 0xcfc8b6, GRIS = 0xb9b6ae;

  // Local frame of an oblique wall: s along it, t inward from it
  const marco = (a, b) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.sqrt(dx * dx + dz * dz);
    return { a, L, ux: dx / L, uz: dz / L };
  };
  const P = (F, s, t, y) => [F.a[0] + F.ux * s - F.uz * t, y, F.a[1] + F.uz * s + F.ux * t];

  // Solid box aligned with an oblique wall
  const obl = (F, s0, s1, t0, t1, y0, y1, mat, col, top) => {
    const q = (s, t, y) => P(F, s, t, y);
    cuad(q(s0,t0,y0), q(s1,t0,y0), q(s1,t0,y1), q(s0,t0,y1), mat, col);
    cuad(q(s1,t1,y0), q(s0,t1,y0), q(s0,t1,y1), q(s1,t1,y1), mat, col);
    cuad(q(s0,t1,y0), q(s0,t0,y0), q(s0,t0,y1), q(s0,t1,y1), mat, col);
    cuad(q(s1,t0,y0), q(s1,t1,y0), q(s1,t1,y1), q(s1,t0,y1), mat, col);
    cuad(q(s0,t0,y1), q(s1,t0,y1), q(s1,t1,y1), q(s0,t1,y1), top === undefined ? mat : 'concreto', top === undefined ? col : top);
    if (y0 > 0.01) cuad(q(s0,t1,y0), q(s1,t1,y0), q(s1,t0,y0), q(s0,t0,y0), mat, col);
  };

  // Framed glazing on an oblique wall whose plane is t:
  // glass, four frame returns to the wall, and single-quad frame/mullion faces
  const vent = (F, s0, s1, y0, y1, t, nx, ny, col) => {
    const g = 0.07, c = col === undefined ? MARCO : col, f = t - 0.08;
    cuad(P(F,s0,t-0.03,y0), P(F,s1,t-0.03,y0), P(F,s1,t-0.03,y1), P(F,s0,t-0.03,y1), 'vidrio', VID);
    cuad(P(F,s0,t,y0), P(F,s0,f,y0), P(F,s0,f,y1), P(F,s0,t,y1), 'metal', c);
    cuad(P(F,s1,f,y0), P(F,s1,t,y0), P(F,s1,t,y1), P(F,s1,f,y1), 'metal', c);
    cuad(P(F,s0,f,y1), P(F,s1,f,y1), P(F,s1,t,y1), P(F,s0,t,y1), 'metal', c);
    cuad(P(F,s0,t,y0), P(F,s1,t,y0), P(F,s1,f,y0), P(F,s0,f,y0), 'metal', c);
    for (let i = 0; i <= nx; i++) {
      const s = s0 + (s1 - s0 - g) * i / nx;
      cuad(P(F,s,f,y0), P(F,s+g,f,y0), P(F,s+g,f,y1), P(F,s,f,y1), 'metal', c);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0 - g) * j / ny;
      cuad(P(F,s0,f,y), P(F,s1,f,y), P(F,s1,f,y+g), P(F,s0,f,y+g), 'metal', c);
    }
  };

  // Convex prism with roof and parapet
  const prisma = (pts, h, mat, col) => {
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n], F = marco(a, b);
      cuad([a[0],0,a[1]], [b[0],0,b[1]], [b[0],h,b[1]], [a[0],h,a[1]], mat, col);
      obl(F, 0, F.L, 0, 0.3, h - 0.05, h + 0.3, mat, col);
      obl(F, 0, F.L, 0, 0.34, h + 0.3, h + 0.4, 'concreto', COP);
    }
    for (let i = 1; i < n - 1; i++) {
      const a = pts[0], b = pts[i], c = pts[i + 1];
      cuad([a[0],h,a[1]], [b[0],h,b[1]], [(b[0]+c[0])/2,h,(b[1]+c[1])/2], [c[0],h,c[1]], 'concreto', ROOF);
    }
  };

  // Brick facade: piers, large windows and high clerestory strips
  const fachada = (a, b, h, paso) => {
    const F = marco(a, b), n = Math.max(1, Math.round((F.L - 1) / paso)), w = (F.L - 1) / n;
    for (let i = 0; i < n; i++) {
      const s = 0.5 + i * w;
      if (i % 4 !== 3) {
        vent(F, s + 0.7, s + w - 0.7, 1.1, 3.3, 0, 3, 2);
        obl(F, s + 0.6, s + w - 0.6, -0.12, 0, 0.98, 1.1, 'concreto', GRIS);
      }
      vent(F, s + 0.7, s + w - 0.7, h - 2.0, h - 0.9, 0, 3, 1, 0xd8d5cc);
    }
    for (let i = 0; i <= n; i++) {
      const s = 0.3 + i * w;
      obl(F, s, s + 0.4, -0.13, 0, 0, h, 'ladrillo', 0x96573f);
    }
  };

  // ---------- FRONT PAVILION (oblique, single raised storey) ----------
  const F = marco([6.8, 0], [49.6, 22.9]);
  const E0 = 19.5, E1 = 28.5, S0 = 0.4, S1 = 48.1, W = 2.0, TB = 13.0;
  obl(F, S0, E0, W, TB, 0, 4.15, 'ladrillo', LAD);
  obl(F, E1, S1, W, TB, 0, 4.15, 'ladrillo', LAD);
  obl(F, E0, E1, 4.5, TB, 0, 4.15, 'ladrillo', LAD);

  // Deep brick fascia and roof slab, with metal coping
  obl(F, 0.2, 48.3, 0.7, 13.3, 4.1, 6.0, 'ladrillo', FAS, ROOF);
  obl(F, 0.2, 48.3, 0.65, 1.0, 6.0, 6.12, 'metal', 0x4a4441);
  obl(F, 0.2, 48.3, 12.95, 13.3, 6.0, 6.12, 'metal', 0x4a4441);
  obl(F, 0.2, 0.55, 1.0, 12.95, 6.0, 6.12, 'metal', 0x4a4441);
  obl(F, 47.95, 48.3, 1.0, 12.95, 6.0, 6.12, 'metal', 0x4a4441);

  // Continuous glazing over a low brick sill
  const ala = (s0, s1, n) => {
    const w = (s1 - s0) / n;
    for (let i = 0; i < n; i++) {
      vent(F, s0 + i * w + 0.12, s0 + (i + 1) * w - 0.12, 1.75, 4.1, W, 2, 1);
    }
    for (let i = 0; i <= n; i++) {
      const s = s0 + i * w;
      obl(F, s - 0.12, s + 0.12, W - 0.2, W, 0, 4.12, 'metal', 0x3b3532);
    }
    obl(F, s0, s1, W - 0.25, W, 1.6, 1.75, 'concreto', 0x9a8d80);
  };
  ala(S0 + 0.3, E0 - 0.3, 7);
  ala(E1 + 0.3, S1 - 0.3, 7);

  // Entrance: raised platform, pale steps, recessed glass
  obl(F, E0, E1, 2.0, 4.5, 0, 1.0, 'concreto', GRIS);
  for (let i = 0; i < 5; i++) {
    obl(F, E0 + 0.6, E1 - 0.6, 0.25 + i * 0.35, 2.02, i * 0.2, (i + 1) * 0.2, 'concreto', i % 2 ? 0xc9c6be : 0xbdbab2);
  }
  obl(F, E0 + 0.05, E0 + 2.3, 4.3, 4.5, 1.0, 4.12, 'liso', CREMA);
  vent(F, E0 + 2.4, E1 - 0.15, 1.02, 4.1, 4.5, 6, 1, 0x57544f);
  obl(F, E0 + 4.45, E0 + 4.5, 4.3, 4.42, 1.8, 2.7, 'metal', 0xc8c8c8);
  obl(F, E0 + 4.7, E0 + 4.75, 4.3, 4.42, 1.8, 2.7, 'metal', 0xc8c8c8);
  obl(F, E0 + 1.0, E0 + 1.35, 2.1, 2.45, 1.0, 4.12, 'liso', CREMA);
  obl(F, E1 - 1.35, E1 - 1.0, 2.1, 2.45, 1.0, 4.12, 'liso', CREMA);

  // Projecting taller brick box over the entrance
  obl(F, 19.2, 28.8, 0.1, 9.0, 4.0, 6.7, 'ladrillo', 0x74392c, ROOF);
  obl(F, 19.2, 28.8, 0.06, 0.35, 6.7, 6.78, 'metal', 0x2f2b29);
  for (let i = 1; i < 6; i++) {
    obl(F, 19.2, 28.8, 0.07, 0.1, 4.0 + i * 0.45, 4.025 + i * 0.45, 'liso', 0x54281f);
  }

  // Weathered green rooftop sign with cross and faded letters
  obl(F, 19.6, 28.4, 0.5, 0.8, 6.7, 7.85, 'metal', 0x5d7563);
  obl(F, 19.55, 28.45, 0.45, 0.85, 7.85, 7.92, 'metal', 0x3f4d44);
  const letra = (s0, s1, y0, y1, c) => obl(F, s0, s1, 0.46, 0.5, y0, y1, 'liso', c);
  letra(20.05, 20.3, 6.9, 7.65, 0x2f7d49);
  letra(19.8, 20.05, 7.15, 7.4, 0x2f7d49);
  letra(20.3, 20.55, 7.15, 7.4, 0x2f7d49);
  const T = 0x34483c;
  letra(21.1, 21.25, 6.9, 7.4, T);
  letra(21.1, 21.25, 7.5, 7.65, T);
  letra(21.55, 21.7, 6.9, 7.65, T);
  letra(21.7, 22.0, 7.5, 7.65, T);
  letra(21.7, 21.9, 7.2, 7.32, T);
  letra(22.2, 22.35, 6.9, 7.65, T);
  letra(22.65, 22.8, 6.9, 7.65, T);
  letra(22.35, 22.65, 7.5, 7.65, T);
  letra(22.35, 22.65, 7.15, 7.27, T);

  // Pavilion rear facade and left end
  const R = marco(P(F, S1, TB, 0).filter((v, i) => i !== 1), P(F, S0, TB, 0).filter((v, i) => i !== 1));
  for (let i = 0; i < 9; i++) {
    const s = 13 + i * 3.8;
    vent(R, s, s + 2.6, 1.7, 3.8, 0, 2, 1);
  }
  const Z = marco(P(F, S0, TB, 0).filter((v, i) => i !== 1), P(F, S0, W, 0).filter((v, i) => i !== 1));
  for (let i = 0; i < 3; i++) {
    vent(Z, 1 + i * 3.4, 3.4 + i * 3.4, 1.7, 3.8, 0, 2, 1);
  }

  // Low roof skylights and equipment
  for (let i = 0; i < 6; i++) {
    const s = i < 3 ? 3.5 + i * 5 : 31 + (i - 3) * 5;
    obl(F, s, s + 2, 6, 8, 5.98, 6.3, 'metal', 0xa7a9a8);
    cuad(P(F,s+0.15,6.15,6.32), P(F,s+1.85,6.15,6.32), P(F,s+1.85,7.85,6.32), P(F,s+0.15,7.85,6.32), 'vidrio', 0x7f9296);
  }

  // ---------- CONNECTING RIGHT WING ----------
  const link = [[49.2, 23.2], [55.4, 30.8], [55.6, 53.5], [44.9, 45.6], [45.4, 35.8]];
  prisma(link, 5.3, 'ladrillo', LAD);
  const ventanasLink = (a, b, n) => {
    const G = marco(a, b), w = (G.L - 0.8) / n;
    for (let i = 0; i < n; i++) {
      vent(G, 0.4 + i * w + 0.35, 0.4 + (i + 1) * w - 0.35, 1.5, 3.9, 0, 2, 1);
    }
  };
  ventanasLink(link[0], link[1], 3);
  ventanasLink(link[1], link[2], 7);
  ventanasLink(link[3], link[4], 3);

  // ---------- REAR BRICK BLOCKS ----------
  const b1 = [[24.1, 49.1], [44.6, 45.4], [55.5, 53.8], [54.3, 73.9], [22.9, 72.4]];
  prisma(b1, 6.8, 'ladrillo', NAR);
  fachada(b1[0], b1[1], 6.8, 4.1);
  fachada(b1[2], b1[3], 6.8, 4.0);
  fachada(b1[4], b1[0], 6.8, 4.2);

  const b2 = [[17.7, 72.65], [54.3, 73.9], [51.6, 116.6], [19.6, 114.3], [15.8, 105.4]];
  prisma(b2, 7.6, 'ladrillo', NAR);
  fachada(b2[1], b2[2], 7.6, 4.2);
  fachada(b2[2], b2[3], 7.6, 4.2);
  fachada(b2[4], b2[0], 7.6, 4.2);

  // Rooflights over the rear blocks
  for (let i = 0; i < 3; i++) {
    const z = 54.5 + i * 5.5;
    caja(29, 49, 6.75, 7.2, z, z + 1.8, 'metal', 0x9c9e9c);
    techo(29.2, 48.8, z + 0.2, z + 1.6, 7.22, 'vidrio', 0x7f9296);
  }
  for (let i = 0; i < 5; i++) {
    const z = 79 + i * 6.5;
    caja(23, 47, 7.55, 8.05, z, z + 1.8, 'metal', 0x9c9e9c);
    techo(23.2, 46.8, z + 0.2, z + 1.6, 8.07, 'vidrio', 0x7f9296);
  }
}
