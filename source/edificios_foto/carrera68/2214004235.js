export const medidas = { ancho: 13.2, fondo: 58.1, alto: 12.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x9b9ea6, GRIS2 = 0xaeb1b6, VERDE = 0x4f5d30, VERDE_OSC = 0x303b20;
  const TEJA = 0x35482f, TEJA2 = 0x2a3a27, BLANCO = 0xe6e8e6, POSTIGO = 0x3f6138, VID = 0x39444c;
  const ALERO = 9.1, Y0 = 9.25, Y1 = 12.0;
  const FILAS = [3.2, 5.65, 8.1];

  // Lot outline: front, right side, back, left side
  const P = [[3.8,0],[12.9,1.4],[10.9,14.1],[13.2,22.4],[11.0,25.4],[13.1,40.9],[10.9,44.1],
             [13.0,56.7],[1.5,57.2],[0.3,52.6],[1.5,34.6],[1.5,23.5],[0.1,5.4]];
  const N = P.length;
  const normal = (i) => {
    const a = P[i % N], b = P[(i + 1) % N];
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    return [dz / l, -dx / l];
  };
  const meter = (k) => P.map((p, i) => {
    const a = normal((i + N - 1) % N), b = normal(i);
    const q = k / (1 + a[0] * b[0] + a[1] * b[1]);
    return [p[0] - (a[0] + b[0]) * q, p[1] - (a[1] + b[1]) * q];
  });
  const W = meter(0.3), E = meter(0), T = meter(0.9);

  // Local frame of each wall: u along the wall, o outwards
  const marcoPared = (i) => {
    const a = W[i], b = W[(i + 1) % N], n = normal(i);
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    return { l, p: (u, y, o) => [a[0] + dx / l * u + n[0] * o, y, a[1] + dz / l * u + n[1] * o] };
  };
  const plano = (f, u0, u1, y0, y1, o, m, c) =>
    cuad(f.p(u0, y0, o), f.p(u1, y0, o), f.p(u1, y1, o), f.p(u0, y1, o), m, c);
  const bloque = (f, u0, u1, y0, y1, o0, o1, m, c) => {
    plano(f, u0, u1, y0, y1, o1, m, c);
    cuad(f.p(u0, y0, o0), f.p(u0, y0, o1), f.p(u0, y1, o1), f.p(u0, y1, o0), m, c);
    cuad(f.p(u1, y0, o0), f.p(u1, y0, o1), f.p(u1, y1, o1), f.p(u1, y1, o0), m, c);
    cuad(f.p(u0, y1, o0), f.p(u1, y1, o0), f.p(u1, y1, o1), f.p(u0, y1, o1), m, c);
    cuad(f.p(u0, y0, o0), f.p(u1, y0, o0), f.p(u1, y0, o1), f.p(u0, y0, o1), m, c);
  };
  const vent = (f, u0, u1, y0, y1, o, nx, ny) => {
    const g = 0.06;
    bloque(f, u0, u1, y0, y1, o, o + 0.06, 'liso', BLANCO);
    plano(f, u0 + g, u1 - g, y0 + g, y1 - g, o + 0.09, 'vidrio', VID);
    for (let k = 1; k < nx; k++) {
      const u = u0 + (u1 - u0) * k / nx;
      plano(f, u - 0.025, u + 0.025, y0 + g, y1 - g, o + 0.115, 'liso', BLANCO);
    }
    for (let k = 1; k < ny; k++) {
      const y = y0 + (y1 - y0) * k / ny;
      plano(f, u0 + g, u1 - g, y - 0.03, y + 0.03, o + 0.115, 'liso', BLANCO);
    }
  };
  const buhardilla = (f, uc, w, base, nx, ny) => {
    bloque(f, uc - w / 2 - 0.1, uc + w / 2 + 0.1, 10.0, 11.1, base - 0.5, base + 0.05, 'liso', TEJA2);
    vent(f, uc - w / 2, uc + w / 2, 10.1, 10.98, base + 0.05, nx, ny);
  };

  // Walls, eaves and mansard
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N;
    const a = W[i], b = W[j], c = E[i], d = E[j], e = T[i], g = T[j];
    cuad([a[0],0,a[1]], [b[0],0,b[1]], [b[0],ALERO,b[1]], [a[0],ALERO,a[1]], 'ladrillo', GRIS);
    cuad([a[0],ALERO,a[1]], [b[0],ALERO,b[1]], [d[0],ALERO,d[1]], [c[0],ALERO,c[1]], 'liso', TEJA2);
    cuad([c[0],ALERO,c[1]], [d[0],ALERO,d[1]], [d[0],Y0,d[1]], [c[0],Y0,c[1]], 'liso', TEJA2);
    cuad([c[0],Y0,c[1]], [d[0],Y0,d[1]], [g[0],Y1,g[1]], [e[0],Y1,e[1]], 'ladrillo', TEJA);
  }
  // Flat roof
  const t = (i) => [T[i][0], Y1, T[i][1]];
  const cub = (a, b, c, d) => cuad(a, b, c, d, 'concreto', 0x6c706b);
  cub(t(12), t(0), t(1), t(2));
  cub(t(12), t(2), t(3), t(11));
  cub(t(11), t(3), t(4), t(10));
  cub(t(10), t(4), t(5), t(9));
  cub(t(9), [(T[9][0] + T[5][0]) / 2, Y1, (T[9][1] + T[5][1]) / 2], t(5), t(6));
  cub(t(9), t(6), t(7), t(8));

  // ---------- Main facade ----------
  const f0 = marcoPared(0);
  const V0 = 2.2, V1 = 6.5, VO = 0.9;
  bloque(f0, V0, V1, 1.55, ALERO, 0, VO, 'ladrillo', VERDE);
  bloque(f0, V0 + 0.12, V1 - 0.12, 1.3, 1.55, 0, VO - 0.12, 'liso', VERDE_OSC);
  // Projecting mansard over the green bay
  const R0 = V0 - 0.3, R1 = V1 + 0.3, S0 = R0 + 0.55, S1 = R1 - 0.55, YT = 12.15;
  bloque(f0, R0, R1, ALERO, Y0, 0.2, 1.2, 'liso', TEJA2);
  cuad(f0.p(R0,Y0,1.2), f0.p(R1,Y0,1.2), f0.p(S1,YT,0.3), f0.p(S0,YT,0.3), 'ladrillo', TEJA);
  cuad(f0.p(R0,Y0,1.2), f0.p(S0,YT,0.3), f0.p(S0,YT,-0.6), f0.p(R0,Y0,0.3), 'ladrillo', TEJA);
  cuad(f0.p(R1,Y0,1.2), f0.p(S1,YT,0.3), f0.p(S1,YT,-0.6), f0.p(R1,Y0,0.3), 'ladrillo', TEJA);
  cuad(f0.p(S0,YT,0.3), f0.p(S1,YT,0.3), f0.p(S1,YT,-0.6), f0.p(S0,YT,-0.6), 'concreto', 0x6c706b);
  plano(f0, S0, S1, Y1 - 0.05, YT, -0.6, 'liso', TEJA2);

  for (const y of FILAS) {
    // Large window with white shutters
    vent(f0, 3.1, 3.82, y - 0.68, y + 0.68, VO, 2, 1);
    bloque(f0, 2.72, 3.08, y - 0.7, y + 0.7, VO, VO + 0.07, 'liso', BLANCO);
    bloque(f0, 3.84, 4.2, y - 0.7, y + 0.7, VO, VO + 0.07, 'liso', BLANCO);
    // Small windows
    vent(f0, 5.15, 5.6, y - 0.4, y + 0.4, VO, 1, 2);
    vent(f0, 0.95, 1.4, y - 0.4, y + 0.4, 0, 1, 2);
    vent(f0, 7.0, 7.45, y - 0.4, y + 0.4, 0, 1, 2);
  }
  // Security bars on the lowest window
  for (let k = 1; k < 5; k++) {
    const u = 3.1 + 0.72 * k / 5;
    plano(f0, u - 0.012, u + 0.012, 2.55, 3.85, VO + 0.14, 'metal', 0x2b2d2e);
  }
  buhardilla(f0, 1.15, 0.42, 0, 1, 2);
  buhardilla(f0, 3.45, 0.62, 0.9, 3, 1);
  buhardilla(f0, 5.35, 0.45, 0.9, 1, 2);
  buhardilla(f0, 7.4, 0.42, 0, 1, 2);

  // ---------- Sides and back ----------
  // B: shallow bay with wide window, S: green shutters, s: small window, D: entrance
  const lados = {
    1: [['B',3.6],['S',6.5],['S',8.5],['S',10.8]],
    2: [['S',1.7],['B',4.3],['S',6.8]],
    3: [['s',1.8]],
    4: [['S',1.9],['B',4.6],['S',7.3],['S',9.3],['B',12.0],['S',14.2]],
    5: [['s',1.9]],
    6: [['S',1.8],['B',4.4],['S',7.0],['S',9.0],['B',11.2]],
    7: [['s',1.8],['S',4.2],['S',7.0],['s',9.4]],
    8: [['s',2.2]],
    9: [['S',2.0],['B',4.8],['D',7.6],['B',10.4],['S',13.2],['S',15.6]],
    10: [['S',1.8],['B',4.5],['D',7.1],['S',9.4]],
    11: [['S',2.0],['B',4.8],['D',7.6],['B',10.4],['S',13.2],['S',15.6]],
    12: [['s',2.0],['s',4.2]]
  };
  for (let i = 1; i < N; i++) {
    const f = marcoPared(i);
    for (const [tipo, u] of lados[i]) {
      if (tipo === 'B') bloque(f, u - 1.1, u + 1.1, 1.7, ALERO, 0, 0.27, 'ladrillo', GRIS2);
      for (const y of FILAS) {
        if (tipo === 'B') {
          vent(f, u - 0.85, u + 0.85, y - 0.65, y + 0.65, 0.27, 3, 1);
        } else if (tipo === 'S') {
          vent(f, u - 0.42, u + 0.42, y - 0.62, y + 0.62, 0, 2, 1);
          plano(f, u - 0.8, u - 0.44, y - 0.64, y + 0.64, 0.05, 'liso', POSTIGO);
          plano(f, u + 0.44, u + 0.8, y - 0.64, y + 0.64, 0.05, 'liso', POSTIGO);
        } else if (tipo === 's' || y > 4) {
          vent(f, u - 0.23, u + 0.23, y - 0.4, y + 0.4, 0, 1, 2);
        }
      }
      if (tipo === 'D') {
        bloque(f, u - 0.75, u + 0.75, 0, 2.35, 0, 0.08, 'liso', BLANCO);
        plano(f, u - 0.65, u - 0.03, 0.1, 2.25, 0.12, 'vidrio', VID);
        plano(f, u + 0.03, u + 0.65, 0.1, 2.25, 0.12, 'vidrio', VID);
        bloque(f, u - 1.0, u + 1.0, 2.5, 2.65, 0, 0.3, 'concreto', 0x8a8c8c);
      }
      if (tipo === 'B') buhardilla(f, u, 1.1, 0, 2, 1);
      else if (tipo === 'S') buhardilla(f, u, 0.62, 0, 2, 1);
      else buhardilla(f, u, 0.42, 0, 1, 2);
    }
  }

  // Small roof vents
  caja(7.3, 7.6, Y1 - 0.05, 12.45, 2.4, 2.7, 'metal', 0x777b78);
  caja(5.6, 6.6, Y1 - 0.05, 12.4, 18.0, 19.0, 'concreto', 0x85898a);
  caja(5.6, 6.6, Y1 - 0.05, 12.4, 33.0, 34.0, 'concreto', 0x85898a);
  caja(5.6, 6.6, Y1 - 0.05, 12.4, 48.0, 49.0, 'concreto', 0x85898a);
}
