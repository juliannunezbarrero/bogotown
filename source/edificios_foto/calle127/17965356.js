export const medidas = { ancho: 66.7, fondo: 100.9, alto: 14 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x26272a, NEGRO2 = 0x1b1c1e, BLANCO = 0xe4e5e6, GRIS = 0xb4b3b3, AZUL = 0x4a4fa3;
  const VID = 0x2a3238, VERDE = 0x5fb232, LIMA = 0xd3dc3a, CONC = 0x9b968c, TECHO = 0x55585b;

  // ---- oblique facade line: the lot front plus a 2.4 m forecourt ----
  const zF = x => 2.5 + 0.13865 * (x - 9);
  const zB = x => 15.8 + 0.14286 * (x - 17.3);
  const P = (x, y, o) => [x, y, zF(x) + o];
  const ob = (x0, x1, y0, y1, o, m, c) => cuad(P(x0,y0,o), P(x1,y0,o), P(x1,y1,o), P(x0,y1,o), m, c);
  const obox = (x0, x1, y0, y1, o0, o1, m, c) => {
    ob(x0, x1, y0, y1, o0, m, c);
    cuad(P(x0,y1,o0), P(x1,y1,o0), P(x1,y1,o1), P(x0,y1,o1), m, c);
    cuad(P(x0,y0,o0), P(x1,y0,o0), P(x1,y0,o1), P(x0,y0,o1), m, c);
    cuad(P(x0,y0,o0), P(x0,y0,o1), P(x0,y1,o1), P(x0,y1,o0), m, c);
    cuad(P(x1,y0,o0), P(x1,y0,o1), P(x1,y1,o1), P(x1,y1,o0), m, c);
  };
  const vent = (x0, x1, y0, y1, o, nx, ny, marco, vid) => {
    ob(x0, x1, y0, y1, o, 'vidrio', vid === undefined ? VID : vid);
    const g = 0.04, f = o - 0.04;
    for (let i = 0; i <= nx; i++) {
      const x = x0 + g + (x1 - x0 - 2 * g) * i / nx;
      ob(x - g, x + g, y0, y1, f, 'metal', marco);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + g + (y1 - y0 - 2 * g) * j / ny;
      ob(x0, x1, y - g, y + g, f - 0.005, 'metal', marco);
    }
  };
  // piers between openings
  const muro = (xa, xb, y0, y1, bays, d, m, c) => {
    let x = xa;
    for (const b of bays) {
      if (b[0] - x > 0.02) obox(x, b[0], y0, y1, 0, d, m, c);
      x = b[1];
    }
    if (xb - x > 0.02) obox(x, xb, y0, y1, 0, d, m, c);
  };
  // vertical prism over a plan polygon, roof fanned from its first point
  const prisma = (pts, y0, y1, yr, m, c, mr, cr) => {
    const n = pts.length;
    for (let i = 0; i < n; i++) {
      const a = pts[i], b = pts[(i + 1) % n];
      cuad([a[0],y0,a[1]], [b[0],y0,b[1]], [b[0],y1,b[1]], [a[0],y1,a[1]], m, c);
    }
    for (let i = 1; i < n - 1; i++) {
      const a = pts[0], b = pts[i], d = pts[i + 1];
      cuad([a[0],yr,a[1]], [b[0],yr,b[1]], [(b[0]+d[0])/2,yr,(b[1]+d[1])/2], [d[0],yr,d[1]], mr, cr);
    }
  };
  const letrero = (x0, x1, y0, y1, texto, fondo, tinta, o) => {
    const e = o || 0, p = zF(x0) - 0.06 + e;
    caja(x0, x1, y0, y1, p, zF(x1) + 0.03 + e, 'liso', fondo);
    aviso('frente', x0, x1, y0, y1, p - 0.02, texto, { fondo: fondo, tinta: tinta });
  };

  // ================= MAIN VOLUMES =================
  prisma([[0.15, zF(0.15)+0.35], [29, zF(29)+0.35], [29, zB(29)], [17.3, 15.8], [6, 16.25], [0.15, 16.25]],
    0, 5.65, 5.3, 'liso', BLANCO, 'concreto', 0x8a8a88);
  prisma([[29, zF(29)+0.35], [42, zF(42)+0.35], [42, zB(42)], [29, zB(29)]],
    0, 5.75, 5.4, 'liso', NEGRO, 'concreto', TECHO);
  prisma([[42, zF(42)+0.85], [59.7, zF(59.7)+0.85], [59.7, 16.45], [55.7, 21.2], [42, zB(42)]],
    0, 5.95, 5.6, 'liso', NEGRO, 'concreto', TECHO);

  // ================= ELF / CALLE 127 (white) =================
  const elf = [[0.9,4.3],[5.4,8.8],[9.9,13.2],[14.2,17.4],[18.1,21.8],[22.7,25.2],[26.1,28.7]];
  muro(0.15, 29, 0.3, 4.0, elf, 0.36, 'liso', BLANCO);
  obox(0.15, 29, 4.0, 5.7, -0.05, 0.36, 'liso', GRIS);
  ob(0.15, 29, 4.0, 4.3, -0.07, 'liso', BLANCO);
  ob(0.15, 29, 4.3, 4.85, -0.08, 'liso', AZUL);
  obox(0.15, 29, 5.64, 5.72, -0.1, 0.36, 'metal', 0x8f9092);
  // motorcycle / car display posters
  const poster = (b, c1, c2) => {
    const w = b[1] - b[0], x = b[0];
    obox(b[0], b[1], 0.9, 1.15, 0.05, 0.36, 'liso', BLANCO);
    vent(b[0], b[1], 1.15, 4.0, 0.2, 1, 1, 0x17181b, 0x1a2026);
    ob(x + w*0.1, x + w*0.9, 1.35, 1.75, 0.17, 'liso', 0x3a1416);
    ob(x + w*0.22, x + w*0.78, 1.95, 2.5, 0.17, 'liso', c1);
    ob(x + w*0.36, x + w*0.64, 2.5, 2.95, 0.165, 'liso', c2);
    ob(x + w*0.18, x + w*0.34, 1.65, 2.15, 0.16, 'liso', 0x0c0c0e);
    ob(x + w*0.66, x + w*0.82, 1.65, 2.15, 0.16, 'liso', 0x0c0c0e);
    ob(x + w*0.72, x + w*0.94, 1.25, 1.5, 0.155, 'liso', 0xd8d8dc);
  };
  poster(elf[0], 0x2f8f3c, 0xb7352f);
  poster(elf[2], 0x35509c, 0xc9ccd4);
  poster(elf[3], 0x2f6fb0, 0xb02a35);
  // garage door
  ob(5.4, 8.8, 0.9, 4.0, 0.3, 'metal', 0x2b2c2f);
  for (let i = 1; i < 10; i++) ob(5.4, 8.8, 0.9 + i*0.31, 0.93 + i*0.31, 0.28, 'metal', 0x45464a);
  // glazed entrance and windows
  vent(18.1, 21.8, 0.9, 4.0, 0.2, 4, 1, 0x1b1c1f);
  ob(18.1, 21.8, 3.15, 3.23, 0.14, 'metal', 0x1b1c1f);
  vent(22.7, 25.2, 1.2, 4.0, 0.2, 2, 1, 0x1b1c1f);
  obox(22.7, 25.2, 0.9, 1.2, 0.05, 0.36, 'liso', BLANCO);
  vent(26.1, 28.7, 1.5, 4.0, 0.2, 2, 1, 0x1b1c1f);
  obox(26.1, 28.7, 0.9, 1.5, 0.05, 0.36, 'liso', BLANCO);
  // signs
  letrero(8.8, 11.3, 4.98, 5.68, 'elf', 0xe9e9ee, 0x2b3a9a, -0.05);
  letrero(8.8, 11.3, 4.3, 4.98, 'EXPERT', 0x3b3568, 0xffffff, -0.05);
  letrero(19.0, 21.8, 4.98, 5.58, 'Calle 127', GRIS, 0x1e1e22, -0.03);
  letrero(16.4, 18.2, 4.36, 4.8, 'Mecánica', AZUL, 0xffffff, -0.05);
  letrero(19.2, 21.2, 4.36, 4.8, 'Lubricación', AZUL, 0xffffff, -0.05);
  letrero(22.3, 24.6, 4.36, 4.8, 'Refrigerantes', AZUL, 0xffffff, -0.05);
  letrero(4.4, 5.2, 3.5, 3.85, '70-61', 0xd8cfae, 0x333333, 0);
  // left side
  pano('izq', zF(0)+0.4, 16.2, 4.3, 4.85, 0.12, 'liso', AZUL);
  pano('izq', zF(0)+0.4, 16.2, 4.85, 5.65, 0.12, 'liso', GRIS);
  for (let i = 0; i < 3; i++) ventana('izq', 3.6 + i*4.2, 6.2 + i*4.2, 2.0, 3.7, 0.15, { vidrio: VID, marco: 0x1b1c1f, nx: 2 });

  // sloping concrete forecourt
  cuad([0.12,0.02,0.1], [9,0.02,0.2], P(9,0.9,0.05), P(0.12,0.9,0.05), 'concreto', CONC);
  cuad(P(9,0.02,-2.3), P(22,0.02,-2.3), P(22,0.9,0.05), P(9,0.9,0.05), 'concreto', CONC);
  cuad([0.12,0,0.1], [0.12,0,0.7], [0.12,0,zF(0.12)+0.05], [0.12,0.9,zF(0.12)+0.05], 'concreto', CONC);

  // raised terrace with graffiti wall
  obox(22, 30, 0, 0.9, -2.3, 0.36, 'concreto', 0x8f8a80);
  const graf = (x0, n, y0, h, c) => {
    for (let i = 0; i < n; i++) {
      const x = x0 + i * 0.62, s = i % 2 ? 0.08 : 0;
      ob(x, x + 0.5, y0 + s, y0 + h + s, -2.33, 'liso', c);
      ob(x + 0.18, x + 0.32, y0 + s + h*0.3, y0 + h*0.7 + s, -2.345, 'liso', 0x55565c);
    }
  };
  graf(25, 4, 0.12, 0.6, 0xe6e8ea);
  for (let i = 0; i < 6; i++) {
    const x = i < 3 ? 22.4 + i*0.8 : 25.7 + i*0.7;
    ob(x, x + 0.45, 0.25, 0.32, -2.33, 'liso', 0x222222);
    ob(x + 0.15, x + 0.22, 0.15, 0.72, -2.335, 'liso', 0x222222);
  }
  ob(26, 29.9, 0.9, 1.85, -2.15, 'vidrio', 0x7f929a);
  obox(26, 29.9, 1.85, 1.91, -2.18, -2.12, 'metal', 0x9a9da0);
  for (let i = 0; i <= 4; i++) obox(26 + i*0.96, 26.05 + i*0.96, 0.9, 1.87, -2.19, -2.12, 'metal', 0x9a9da0);

  // ================= KAWASAKI (black, green line) =================
  const kaw = [[29.5,32.8],[34.0,37.2],[38.3,41.4]];
  muro(29, 42, 0.5, 4.2, kaw, 0.36, 'liso', NEGRO);
  obox(29, 42, 4.2, 5.8, -0.15, 0.36, 'liso', NEGRO);
  obox(29, 42, 4.28, 4.42, -0.22, -0.14, 'liso', VERDE);
  obox(29, 42, 4.5, 4.62, -0.22, -0.14, 'liso', VERDE);
  vent(29.5, 32.8, 1.4, 4.2, 0.22, 3, 2, 0x101113);
  vent(34.0, 37.2, 1.4, 4.2, 0.22, 4, 1, 0x101113);
  vent(38.3, 41.4, 1.4, 4.2, 0.22, 3, 2, 0x101113);
  letrero(29.4, 32.2, 4.85, 5.55, 'Kawasaki', NEGRO, 0xffffff, -0.12);

  // ================= NITRO BIKES / SCOTT =================
  const nit = [[42.3,44.2],[44.4,46.4],[46.9,49.5],[51.9,59.45]];
  muro(42, 59.7, 0.5, 4.3, nit, 0.86, 'liso', NEGRO);
  obox(42, 59.7, 4.3, 6.0, 0, 0.86, 'liso', NEGRO);
  obox(42, 59.7, 5.95, 6.03, -0.04, 0.86, 'metal', 0x3a3b3e);
  for (const x of [43.0, 46.6, 50.3, 51.6, 53.6, 55.6, 57.6])
    ob(x, x + 0.03, x > 51.8 || x < 46.7 ? 4.32 : 1.4, 5.94, -0.015, 'liso', 0x0f1011);
  ob(49.8, 49.83, 1.4, 5.94, -0.015, 'liso', 0x0f1011);
  // window, entrance, cyclist poster
  obox(42.3, 44.2, 1.4, 1.7, 0.02, 0.86, 'liso', NEGRO2);
  vent(42.3, 44.2, 1.7, 4.3, 0.2, 2, 2, 0x121315, 0x4c575c);
  vent(44.4, 46.4, 1.4, 4.3, 0.55, 2, 1, 0x121315);
  ob(44.4, 46.4, 3.6, 3.7, 0.49, 'metal', 0x121315);
  obox(46.9, 49.5, 1.4, 1.65, 0.02, 0.86, 'liso', NEGRO2);
  vent(46.9, 49.5, 1.65, 4.3, 0.12, 1, 1, 0x121315, 0x9fb0ba);
  ob(47.0, 49.4, 1.75, 2.25, 0.1, 'liso', 0x7d868b);
  for (let i = 0; i < 2; i++) {
    const x = 47.65 + i * 0.85;
    ob(x, x + 0.42, 2.75, 3.45, 0.09, 'liso', i ? 0x3d4650 : 0x9a9d45);
    ob(x + 0.12, x + 0.3, 3.45, 3.72, 0.09, 'liso', 0x23262a);
    ob(x + 0.08, x + 0.34, 2.2, 2.75, 0.09, 'liso', 0x1c1e22);
    ob(x + 0.17, x + 0.25, 1.85, 2.4, 0.08, 'liso', 0x0d0d0f);
  }
  // wide recessed shopfront with white blinds
  vent(52.1, 56.0, 1.65, 4.3, 0.7, 3, 1, 0x101113);
  obox(51.9, 56.0, 1.4, 1.65, 0.5, 0.86, 'liso', NEGRO2);
  vent(56.0, 58.8, 1.4, 4.3, 0.7, 3, 1, 0x101113);
  vent(58.8, 59.45, 1.4, 4.3, 0.7, 1, 1, 0x101113);
  for (let k = 0; k < 11; k++) {
    const y = 1.78 + k * 0.155;
    ob(52.25, 55.85, y, y + 0.125, 0.68, 'liso', 0xc9cdd0);
    if (k < 10) {
      ob(56.95, 57.8, y, y + 0.125, 0.68, 'liso', 0xb9bec2);
      ob(57.95, 58.7, y, y + 0.125, 0.68, 'liso', 0xb9bec2);
    }
  }
  obox(51.75, 52.1, 1.4, 1.75, -0.2, 0.1, 'liso', 0xb04a50);
  obox(55.6, 55.95, 1.4, 1.75, -0.2, 0.1, 'liso', 0x33427e);
  obox(59.3, 59.65, 1.4, 1.75, -0.2, 0.1, 'liso', 0xb04a50);
  // logos
  letrero(44.0, 45.9, 5.1, 5.75, 'NITRO', NEGRO, 0xf0a21e, 0);
  letrero(43.5, 45.9, 4.4, 5.1, 'BIKES', NEGRO, 0xe9e9e9, 0);
  letrero(47.2, 49.8, 5.08, 5.6, 'SCOTT', 0xf2b21c, 0x111111, 0);
  letrero(48.0, 49.8, 4.66, 5.08, 'SRAM', 0xc9252c, 0xffffff, 0);

  // ================= FRONT TERRACE, STAIRS, PLANTERS =================
  const T = 1.4;
  const terr = (a, b, o) => {
    obox(a, b, 0, T, o, 0.86, 'concreto', 0x2e2f31);
    cuad(P(a,T+0.01,o), P(b,T+0.01,o), P(b,T+0.01,0.05), P(a,T+0.01,0.05), 'concreto', 0x7d7a74);
  };
  const escal = (a, b, cols) => {
    const n = 8;
    for (let i = 0; i < n; i++)
      obox(a, b, 0, T * (i + 1) / n, -2.32 + i * 0.29, i === n - 1 ? 0.3 : -2.03 + i * 0.29, 'concreto', cols[i % cols.length]);
  };
  terr(30, 35.3, -0.9);
  cuad(P(30,0.1,-2.3), P(35.3,0.1,-2.3), P(35.3,T,-0.88), P(30,T,-0.88), 'liso', 0x5d7a35);
  ob(30, 35.3, 0, 0.1, -2.3, 'concreto', 0x6b6a55);
  obox(33.6, 35.1, 0.6, 1.35, -1.8, -0.9, 'liso', 0xa9a02f);
  escal(35.3, 36.7, [0x77746d]);
  terr(36.7, 43.8, -2.3);
  escal(43.8, 46.0, [0x9a9284]);
  // dark side ramp of the stairs
  obox(46.0, 46.6, 0, 0.12, -2.32, 0.3, 'concreto', 0x3c3e42);
  cuad(P(46,0.12,-2.32), P(46.6,0.12,-2.32), P(46.6,T,0), P(46,T,0), 'concreto', 0x4b4e53);
  terr(46.6, 56.0, -2.3);
  escal(56.0, 58.7, [0x9c4048, 0x2f3d72]);
  graf(39, 5, 0.35, 0.75, 0xdcd8e6);
  for (let i = 0; i < 8; i++) {
    const x = i < 4 ? 37 + i*0.45 : 40.6 + i*0.4;
    ob(x, x + 0.28, 0.45 + (i % 3)*0.22, 0.52 + (i % 3)*0.22, -2.33, 'liso', 0xd5d5d5);
    ob(x + 0.1, x + 0.15, 0.35, 0.95, -2.335, 'liso', 0xd5d5d5);
  }
  obox(46.6, 56, 1.3, 1.45, -2.33, -2.15, 'concreto', 0x3a3b3d);
  ob(46.8, 52.5, 0.05, 0.55, -2.32, 'concreto', 0x4d5038);
  for (const x of [38.0, 39.6, 41.2, 42.5, 47.0, 48.7]) {
    obox(x, x + 1.1, T, T + 0.3, -1.6, -1.2, 'concreto', 0x8c8778);
    obox(x + 0.1, x + 1.0, T + 0.3, T + 0.65, -1.55, -1.25, 'liso', 0x54703a);
  }

  // ================= GLASS PAVILION (right end) =================
  prisma([[58.7, zF(58.7)-2.3], [66.45, zF(66.45)-2.3], [59.7, 16.5], [58.7, 16.5]], 0, T, T, 'concreto', 0x2e2f31, 'concreto', 0x7d7a74);
  const pA = [59.72, zF(59.72)-0.9], pB = [65.35, zF(65.35)-0.9], pC = [59.72, 16.35];
  prisma([pA, pB, pC], T, 4.55, 4.5, 'vidrio', 0x3a4448, 'metal', 0x4a4d50);
  const marcoLinea = (a, b, n, ox, oz) => {
    const q = (t0, t1, y0, y1, k) => {
      const f = t => [a[0] + (b[0]-a[0])*t + ox*k, a[1] + (b[1]-a[1])*t + oz*k];
      const u = f(t0), v = f(t1);
      cuad([u[0],y0,u[1]], [v[0],y0,v[1]], [v[0],y1,v[1]], [u[0],y1,u[1]], 'metal', 0x17181a);
    };
    const L = Math.sqrt((b[0]-a[0])*(b[0]-a[0]) + (b[1]-a[1])*(b[1]-a[1])), h = 0.05 / L;
    for (let i = 0; i <= n; i++) {
      const t = h + (1 - 2*h) * i / n;
      q(t - h, t + h, T, 4.55, 1);
    }
    q(0, 1, T, 1.65, 1.1);
    q(0, 1, 3.55, 3.63, 1.1);
    q(0, 1, 4.3, 4.65, 1.2);
  };
  marcoLinea(pA, pB, 5, 0, -0.04);
  marcoLinea(pB, pC, 7, 0.031, 0.025);
  // orange/grey mural behind the glass
  ob(61.0, 63.4, 2.0, 3.0, -0.93, 'liso', 0x6f6a64);
  ob(61.3, 63.0, 2.45, 2.75, -0.94, 'liso', 0xc9862f);

  // ================= ARCHED HALLS AND "LA PALA" =================
  const boveda = (x0, x1, ys, h, z0, z1, muroC, gable, cub) => {
    caja(x0, x1, 5.2, ys, z0, z1, 'metal', muroC);
    const n = 18, xc = (x0+x1)/2, r = (x1-x0)/2;
    const f = i => { const t = -1 + 2*i/n; return [xc + r*t, ys + h*(1 - t*t)]; };
    for (let i = 0; i < n; i++) {
      const a = f(i), b = f(i+1);
      cuad([a[0],a[1],z0-0.25], [b[0],b[1],z0-0.25], [b[0],b[1],z1], [a[0],a[1],z1], 'metal', cub);
      cuad([a[0],a[1]-0.16,z0-0.25], [b[0],b[1]-0.16,z0-0.25], [b[0],b[1],z0-0.25], [a[0],a[1],z0-0.25], 'metal', 0x5a5d60);
      for (const z of [z0 - 0.02, z1])
        cuad([a[0],ys-0.3,z], [b[0],ys-0.3,z], [b[0],b[1],z], [a[0],a[1],z], 'metal', gable);
      if (i > 0) cuad([a[0]-0.03,ys,z0-0.05], [a[0]+0.03,ys,z0-0.05], [a[0]+0.03,a[1]-0.1,z0-0.05], [a[0]-0.03,a[1]-0.1,z0-0.05], 'metal', 0x34373a);
    }
    for (let x = x0 + 0.5; x < x1; x += 0.6) pano('frente', x, x + 0.06, 5.3, ys - 0.3, z0 - 0.02, 'metal', 0x2c4c3d);
  };
  boveda(7, 19, 7.3, 3.1, 8, 15.7, 0x1f3a2e, 0x232527, 0x4b4e51);
  boveda(22, 36, 6.2, 3.1, 12.9, 16.35, 0x26282a, 0x232527, 0x4b4e51);

  // La Pala: dark box, sloping ribbed front and long sign
  caja(19.5, 31, 5.2, 9.9, 8.4, 13, 'metal', 0x2a2d30);
  inclinado(19.5, 31, 5.25, 7.2, 9.1, 8.35, 'metal', 0x33373b);
  for (const x of [19.5, 31])
    cuad([x,5.25,7.2], [x,5.25,8.45], [x,9.1,8.45], [x,9.1,8.35], 'metal', 0x2a2d30);
  for (let i = 0; i < 24; i++) {
    const x = 19.7 + i * 0.48;
    cuad([x,5.3,7.17], [x+0.07,5.3,7.17], [x+0.07,9.1,8.31], [x,9.1,8.31], 'metal', 0x4a4f54);
  }
  caja(19.4, 31.1, 9.05, 10.25, 7.95, 8.6, 'liso', 0x25282a);
  aviso('frente', 26.4, 30.0, 9.2, 10.1, 7.92, 'LA PALA', { fondo: 0x25282a, tinta: LIMA });
  aviso('frente', 22.9, 26.2, 9.3, 9.85, 7.92, 'CLUB DE PADEL', { fondo: 0x25282a, tinta: 0x9aa04a });
  // ball logo
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * i / 6, b = Math.PI * (i + 1) / 6, cx = 30.5, cy = 9.65, r = 0.4;
    cuad([cx+r*Math.cos(a),cy+r*Math.sin(a),7.91], [cx+r*Math.cos(b),cy+r*Math.sin(b),7.91],
      [cx-r*Math.cos(a),cy-r*Math.sin(a),7.91], [cx-r*Math.cos(b),cy-r*Math.sin(b),7.91], 'liso', LIMA);
  }
  cuad([30.2,9.5,7.89], [30.25,9.42,7.89], [30.8,9.8,7.89], [30.75,9.88,7.89], 'liso', 0x25282a);

  // tall pale chimney
  const tubo = (cx, cz, r, y0, y1, c) => {
    const n = 12;
    for (let i = 0; i < n; i++) {
      const a = 2*Math.PI*i/n, b = 2*Math.PI*(i+1)/n;
      const u = [cx+r*Math.cos(a), cz+r*Math.sin(a)], v = [cx+r*Math.cos(b), cz+r*Math.sin(b)];
      cuad([u[0],y0,u[1]], [v[0],y0,v[1]], [v[0],y1,v[1]], [u[0],y1,u[1]], 'metal', c);
    }
  };
  tubo(17, 6.6, 0.42, 5.2, 13.9, 0xc6c9cc);
  tubo(17, 6.6, 0.47, 13.6, 14, 0xb2b5b8);
  techo(16.7, 17.3, 6.3, 6.9, 13.85, 'metal', 0x3a3a3a);
  caja(16.4, 17.6, 5.2, 5.6, 6.0, 7.2, 'concreto', 0x9a9a98);

  // small roof equipment
  caja(46, 47.4, 5.5, 6.5, 14, 15.2, 'metal', 0x9a9c9e);
  caja(49, 50.4, 5.5, 6.5, 14.5, 15.7, 'metal', 0x9a9c9e);
  caja(38, 39.2, 5.3, 6.3, 13.5, 14.7, 'metal', 0x9a9c9e);

  // high windows on the rear wall of the front bar
  for (let i = 0; i < 9; i++) {
    const x = 19.5 + i * 4, w = 2.2;
    const q = (a, b, y0, y1, d, m, c) => cuad([a,y0,zB(a)+d], [b,y0,zB(b)+d], [b,y1,zB(b)+d], [a,y1,zB(a)+d], m, c);
    q(x - 0.08, x + w + 0.08, 3.12, 4.48, 0.025, 'metal', 0x1b1c1f);
    q(x, x + w, 3.2, 4.4, 0.045, 'vidrio', VID);
  }

  // ================= REAR WING ALONG THE LEFT BOUNDARY =================
  caja(0.15, 5.3, 0, 3.9, 16.2, 73.1, 'concreto', 0xb5b2aa);
  inclinado(0.15, 5.3, 3.92, 16.3, 3.92, 73, 'metal', 0x74787b);
  for (let i = 0; i < 7; i++)
    ventana('der', 19 + i*7, 22 + i*7, 1.2, 2.9, 5.3, { vidrio: VID, marco: 0x2a2b2e, nx: 3 });
  prisma([[0.15, 73], [23.9, 73], [1.65, 100.7], [0.15, 100.7]], 0, 5, 4.7, 'concreto', 0xb0ada5, 'metal', 0x74787b);
  prisma([[13.35, 67], [18.6, 62.15], [26.45, 69.95], [23.95, 73], [19.1, 73]], 0, 4.4, 4.1, 'concreto', 0xa9a69e, 'metal', 0x74787b);
  for (let i = 0; i < 4; i++)
    ventana('frente', 6.2 + i*1.6, 7.3 + i*1.6, 1.6, 3.2, 73, { vidrio: VID, marco: 0x2a2b2e });
}
