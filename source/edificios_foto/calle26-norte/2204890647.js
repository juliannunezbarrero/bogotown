export const medidas = { ancho: 91.2, fondo: 44.5, alto: 26.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x5d606a, GRISOSC = 0x3b3d44, JUNTA = 0x43454d, MURO = 0xb7b3ab, BEIGE = 0xc6bdac;
  const COSTILLA = 0xa7a39b, TEAL = 0x5a9a9d, MARCO = 0x353b40, BLANCO = 0xf2f2f2;
  const Y1 = 3.8, Y2 = 5.6, Y3 = 22.2, Y4 = 24.6;

  // Oblique wall frame: u along the wall, d inwards from it
  function F(P, Q){
    const dx = Q[0] - P[0], dz = Q[1] - P[1], L = Math.hypot(dx, dz);
    const tx = dx / L, tz = dz / L;
    const pt = (u, y, d) => [P[0] + tx * u - tz * d, y, P[1] + tz * u + tx * d];
    const q = (u0, u1, y0, y1, d, m, c) =>
      cuad(pt(u0, y0, d), pt(u1, y0, d), pt(u1, y1, d), pt(u0, y1, d), m, c);
    const ret = (u, y0, y1, d0, d1, m, c) =>
      cuad(pt(u, y0, d0), pt(u, y0, d1), pt(u, y1, d1), pt(u, y1, d0), m, c);
    const b = (u0, u1, y0, y1, d0, d1, m, c) => {
      q(u0, u1, y0, y1, d0, m, c);
      q(u0, u1, y0, y1, d1, m, c);
      ret(u0, y0, y1, d0, d1, m, c);
      ret(u1, y0, y1, d0, d1, m, c);
      cuad(pt(u0, y1, d0), pt(u1, y1, d0), pt(u1, y1, d1), pt(u0, y1, d1), m, c);
    };
    return { L, tx, tz, pt, q, ret, b };
  }

  const P = [[2.75, 6.4], [82.1, 0.35], [87.3, 43.4], [0.5, 44.1]];
  const S = [0, 1, 2, 3].map(i => F(P[i], P[(i + 1) % 4]));
  const [fr, de, fo, iz] = S;

  // Footprint inset by a distance per side
  function poly(ds){
    return P.map((p, i) => {
      const k = (i + 3) % 4, s = S[i], r = S[k];
      const ax = p[0] - s.tz * ds[i], az = p[1] + s.tx * ds[i];
      const cx = p[0] - r.tz * ds[k], cz = p[1] + r.tx * ds[k];
      const w = ((cx - ax) * r.tz - (cz - az) * r.tx) / (s.tx * r.tz - s.tz * r.tx);
      return [ax + s.tx * w, az + s.tz * w];
    });
  }
  const p0 = poly([0, 0, 0, 0]), p1 = poly([1, 1, 1, 1]), pr = poly([0.4, 0.4, 0.4, 0.4]);
  const pb = poly([6, 2.5, 1, 2.5]);
  const v = (p, y) => [p[0], y, p[1]];
  const anillo = (p, y0, y1, m, c) => {
    for (let i = 0; i < 4; i++){
      const a = p[i], b = p[(i + 1) % 4];
      cuad(v(a, y0), v(b, y0), v(b, y1), v(a, y1), m, c);
    }
  };
  const tapa = (p, y, m, c) => cuad(v(p[0], y), v(p[1], y), v(p[2], y), v(p[3], y), m, c);

  // ---------- Massing ----------
  anillo(p0, 0, 0.15, 'concreto', 0xa8986a);
  tapa(p0, 0.15, 'concreto', 0x5e5d5b);
  anillo(pb, 0.15, Y1, 'liso', 0x393838);
  tapa(p0, Y1, 'liso', 0x47433f);
  anillo(p0, Y1, Y2, 'liso', GRIS);
  tapa(p0, Y2, 'liso', GRISOSC);
  anillo(p1, Y2, Y3, 'concreto', MURO);
  tapa(p0, Y3, 'liso', GRISOSC);
  anillo(p0, Y3, Y4, 'liso', GRIS);
  anillo(pr, 23.8, Y4, 'liso', 0x8a8a88);
  tapa(pr, 23.8, 'concreto', 0x8f8d88);
  for (let i = 0; i < 4; i++){
    const j = (i + 1) % 4;
    cuad(v(p0[i], Y4), v(p0[j], Y4), v(pr[j], Y4), v(pr[i], Y4), 'metal', 0x6d7078);
  }

  // Rooftop plant
  caja(18, 27, 23.8, 26.2, 20, 28, 'concreto', 0xa9a59d);
  caja(52, 64, 23.8, 26.6, 18, 26, 'concreto', 0xa9a59d);
  caja(70, 74, 23.8, 25.4, 24, 30, 'metal', 0x8d9194);
  caja(36, 41, 23.8, 25.2, 26, 31, 'metal', 0x8d9194);

  // ---------- Full-height grey corner legs ----------
  const J = 30.4;
  const pata = (f, u0, u1, interior) => {
    f.q(u0, u1, Y2, Y3, 0, 'liso', GRIS);
    f.ret(interior, Y2, Y3, 0, 1, 'liso', GRIS);
    for (let k = 1; k < 5; k++)
      f.q(u0, u1, Y2 + k * 3.32 - 0.02, Y2 + k * 3.32 + 0.02, -0.03, 'liso', JUNTA);
    const n = Math.max(1, Math.round((u1 - u0) / 1.5));
    for (let k = 1; k < n; k++){
      const u = u0 + (u1 - u0) * k / n;
      f.q(u - 0.02, u + 0.02, Y2, Y3, -0.03, 'liso', JUNTA);
    }
  };
  pata(fr, 0, 2.6, 2.6);
  pata(fr, J + 43.5, fr.L, J + 43.5);
  pata(de, 0, 1.86, 1.86);
  pata(de, 41.3, de.L, 41.3);
  pata(fo, 0, 2, 2);
  pata(fo, fo.L - 2, fo.L, fo.L - 2);
  pata(iz, 0, 2, 2);
  pata(iz, iz.L - 2, iz.L, iz.L - 2);

  // Vertical joints of the grey cladding bands
  const juntas = (f, paso) => {
    const n = Math.round(f.L / paso);
    for (let k = 1; k < n; k++){
      const u = f.L * k / n;
      f.q(u - 0.02, u + 0.02, Y3, Y4, -0.03, 'liso', JUNTA);
      f.q(u - 0.02, u + 0.02, Y1, Y2, -0.03, 'liso', JUNTA);
    }
  };
  juntas(fr, 1.5);
  juntas(de, 1.5);
  juntas(fo, 4);
  juntas(iz, 3);

  // ---------- Five upper storeys: window rows ----------
  const filas = [7.2, 10.55, 13.9, 17.25, 20.6];
  const ALTO = 1.6;

  // Office wing: continuous ribbon glazing
  function cintas(f, u0, u1, d, paso){
    const n = Math.round((u1 - u0) / paso);
    for (const y of filas){
      f.q(u0, u1, y - 0.12, y + ALTO, d - 0.04, 'metal', 0x9aa3a4);
      f.q(u0, u1, y, y + ALTO - 0.06, d - 0.08, 'vidrio', TEAL);
      for (let k = 0; k <= n; k++){
        const u = Math.min(u1 - 0.04, Math.max(u0 + 0.04, u0 + (u1 - u0) * k / n));
        f.q(u - 0.035, u + 0.035, y, y + ALTO, d - 0.1, 'metal', 0xaeb6b6);
      }
    }
  }
  const D = 0.15;
  fr.q(2.6, J, Y2, Y3, D, 'concreto', 0xb5aea2);
  fr.ret(J, Y2, Y3, D, 1, 'concreto', 0xa69f94);
  cintas(fr, 2.6, J, D, 1.5);
  for (const y of filas) fr.ret(J + 0.04, y, y + ALTO, D, 1, 'vidrio', 0x35595c);
  for (const u of [11.9, 21.1]){
    for (let k = 0; k < 5; k++)
      fr.q(u - 0.02, u + 0.02, k ? filas[k - 1] + ALTO : Y2, filas[k] - 0.12, D - 0.03, 'liso', 0x918b81);
  }
  iz.q(2, iz.L - 2, Y2, Y3, D, 'concreto', 0xb5aea2);
  cintas(iz, 2, iz.L - 2, D, 2.4);
  const JB = fo.L - 32;
  fo.q(JB, fo.L - 2, Y2, Y3, D, 'concreto', 0xb5aea2);
  fo.ret(JB, Y2, Y3, D, 1, 'concreto', 0xa69f94);
  cintas(fo, JB, fo.L - 2, D, 2.5);

  // Hotel wing: irregular vertical window columns with slim ribs
  function columnas(f, lista, off, costillas){
    for (const [a, b] of lista){
      const u0 = off + a, u1 = off + b;
      f.q(u0, u1, Y2, Y3, 0.96, 'concreto', BEIGE);
      for (const y of filas){
        f.q(u0, u1, y - 0.06, y + ALTO, 0.92, 'metal', MARCO);
        f.q(u0 + 0.04, u1 - 0.04, y, y + ALTO - 0.05, 0.88, 'vidrio', TEAL);
      }
      if (costillas){
        for (const r of [u0 - 0.12, u1]){
          f.q(r, r + 0.12, Y2, Y3, 0.78, 'concreto', COSTILLA);
          f.ret(r, Y2, Y3, 0.78, 1, 'concreto', COSTILLA);
          f.ret(r + 0.12, Y2, Y3, 0.78, 1, 'concreto', COSTILLA);
        }
      }
    }
  }
  const frente = [
    [1.4, 2.3], [3.6, 3.9], [5.0, 5.35], [5.9, 6.5], [8.0, 8.6], [9.4, 10.0], [11.2, 12.2], [13.0, 13.3],
    [16.0, 17.35], [18.6, 19.7], [20.4, 20.75], [22.6, 22.9], [23.35, 23.65], [24.1, 24.8],
    [26.2, 26.85], [27.6, 28.2], [29.6, 30.2], [30.9, 31.45], [33.3, 34.45], [36.0, 36.25],
    [36.6, 36.85], [37.15, 37.7], [38.6, 39.4], [40.0, 40.25]
  ];
  columnas(fr, frente, J, true);
  const lado = [
    [2.05, 2.7], [3.3, 4.0], [5.3, 5.6], [6.0, 6.25], [7.0, 7.7], [8.6, 9.7], [10.6, 10.9],
    [13.4, 14.7], [16.0, 16.8], [17.7, 18.1], [19.4, 19.7], [20.2, 20.5], [21.2, 21.9], [22.8, 23.5],
    [24.8, 25.4], [26.6, 27.7], [29.0, 29.3], [30.4, 31.5], [33.0, 33.3], [34.2, 35.3],
    [36.4, 36.7], [37.6, 38.3], [39.5, 40.2]
  ];
  columnas(de, lado, 0, true);
  const atras = [];
  for (let k = 0; k < 9; k++){
    const u = 4 + k * 5.6;
    atras.push([u, u + 1.1], [u + 2.2, u + 2.55], [u + 3.5, u + 4.2]);
  }
  columnas(fo, atras, 0, false);

  // ---------- Ground floor: recessed glazing behind a colonnade ----------
  const B = [0, 1, 2, 3].map(i => F(pb[i], pb[(i + 1) % 4]));
  function planta(f, n, div, saltar){
    const w = f.L / n;
    for (let i = 0; i < n; i++){
      if (saltar.includes(i)) continue;
      const u0 = i * w + 0.5, u1 = (i + 1) * w - 0.5;
      f.q(u0, u1, 0.2, 3.5, -0.05, 'metal', 0x6f7375);
      f.q(u0 + 0.08, u1 - 0.08, 0.3, 3.42, -0.1, 'vidrio', 0x38474b);
      for (let k = 1; k < div; k++){
        const u = u0 + (u1 - u0) * k / div;
        f.q(u - 0.04, u + 0.04, 0.3, 3.42, -0.14, 'metal', 0xa9adae);
      }
      f.q(u0, u1, 2.5, 2.6, -0.14, 'metal', 0xa9adae);
    }
  }
  planta(B[0], 10, 5, [4]);
  planta(B[1], 6, 5, []);
  planta(B[2], 9, 3, [2, 5, 8]);
  planta(B[3], 5, 4, [1]);

  // Entrance portals
  for (const u of [15.5, 53]){
    const f = B[0];
    f.b(u - 2.2, u + 2.2, 2.75, 3.05, -1.2, 0, 'metal', 0xb9bcbd);
    f.b(u - 2.2, u - 2.0, 0.15, 2.75, -1.2, 0, 'metal', 0x8f9394);
    f.b(u + 2.0, u + 2.2, 0.15, 2.75, -1.2, 0, 'metal', 0x8f9394);
    f.q(u - 1.9, u + 1.9, 0.2, 2.7, -0.2, 'vidrio', 0x5d7a7e);
    for (const k of [-0.95, 0, 0.95])
      f.q(u + k - 0.04, u + k + 0.04, 0.2, 2.7, -0.24, 'metal', 0xc5c8c9);
  }

  // Columns
  for (let k = 0; k < 10; k++){
    const u = 1.2 + k * (fr.L - 3.2) / 9;
    fr.b(u, u + 0.8, 0.1, Y1, 0.7, 1.7, 'concreto', 0x9d968a);
  }
  for (let k = 1; k < 6; k++){
    const u = k * de.L / 6;
    de.b(u - 0.4, u + 0.4, 0.1, Y1, 0.6, 1.4, 'concreto', 0x9d968a);
  }
  for (let k = 1; k < 5; k++){
    const u = k * iz.L / 5;
    iz.b(u - 0.4, u + 0.4, 0.1, Y1, 0.6, 1.4, 'concreto', 0x9d968a);
  }

  // ---------- Signs, drawn with strokes so they follow the oblique walls ----------
  const G = {
    A: '00 03 14 23 20|02 22', B: '00 04 14 23 12 02|12 21 10 00', C: '24 04 00 20',
    D: '00 04 14 23 21 10 00', E: '24 04 00 20|02 12', F: '00 04 24|02 12',
    H: '00 04|20 24|02 22', I: '10 14', L: '04 00 20', M: '00 04 12 24 20', N: '00 04 20 24',
    O: '00 04 24 20 00', P: '00 04 24 22 02', S: '24 04 02 22 20 00', T: '04 24|14 10',
    V: '04 10 24', '0': '00 04 24 20 00', '1': '03 14 10', '2': '04 24 22 02 00 20',
    '3': '04 24 20 00|02 22', '4': '04 02 22|24 20', '5': '24 04 02 22 20 00',
    '6': '24 04 00 20 22 02', '7': '04 24 10', '#': '01 21|03 23|00 04|20 24', '-': '02 22'
  };
  function trazo(f, a, b, w, d, c){
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
    const ex = dx / l * w / 2, ey = dy / l * w / 2;
    cuad(f.pt(a[0] - ex - ey, a[1] - ey + ex, d), f.pt(b[0] + ex - ey, b[1] + ey + ex, d),
         f.pt(b[0] + ex + ey, b[1] + ey - ex, d), f.pt(a[0] - ex + ey, a[1] - ey - ex, d), 'liso', c);
  }
  function texto(f, s, u, y, h, ancho, paso, w, d, c){
    for (let i = 0; i < s.length; i++){
      const g = G[s[i]];
      if (!g) continue;
      for (const linea of g.split('|')){
        const pts = linea.split(' ').map(t => [u + i * paso + (+t[0]) * ancho / 2, y + (+t[1]) * h / 4]);
        for (let k = 1; k < pts.length; k++) trazo(f, pts[k - 1], pts[k], w, d, c);
      }
    }
  }
  function movich(f, u){
    trazo(f, [u, 22.6], [u + 0.35, 24.3], 0.2, -0.08, BLANCO);
    trazo(f, [u + 0.35, 24.3], [u + 1.0, 22.75], 0.2, -0.08, BLANCO);
    trazo(f, [u + 1.0, 22.75], [u + 1.65, 24.3], 0.2, -0.08, BLANCO);
    trazo(f, [u + 1.65, 24.3], [u + 2.0, 22.6], 0.2, -0.08, BLANCO);
    trazo(f, [u + 0.65, 22.85], [u + 1.0, 22.45], 0.12, -0.08, 0xb39b74);
    trazo(f, [u + 1.0, 22.45], [u + 1.35, 22.85], 0.12, -0.08, 0xb39b74);
    texto(f, 'MOVICH', u + 2.7, 23.05, 0.8, 0.55, 0.78, 0.13, -0.08, BLANCO);
    texto(f, 'HOTELS', u + 5.3, 22.55, 0.26, 0.17, 0.29, 0.05, -0.08, BLANCO);
  }
  movich(fr, J + 39.2);
  movich(de, 2.1);

  // Leasing banner over the office wing
  fr.q(6.6, J - 0.1, 22.25, 24.58, -0.06, 'liso', 0xe4e6ec);
  fr.q(6.6, J - 1.9, 22.25, 23.1, -0.09, 'liso', 0x47477c);
  texto(fr, 'OFICINAS DISPONIBLES', 7.0, 23.42, 0.8, 0.46, 0.68, 0.13, -0.1, 0x4a4b78);
  texto(fr, '250M2 A 2700M2', 20.8, 23.42, 0.7, 0.4, 0.58, 0.12, -0.1, 0x7fa3dc);
  texto(fr, 'CONTACTENOS #710 - 310 204 5050', 8.2, 22.43, 0.48, 0.32, 0.56, 0.09, -0.12, BLANCO);
  texto(fr, 'NATIVAS', 2.0, 23.1, 0.65, 0.4, 0.6, 0.1, -0.08, 0x25262c);

  // Street address on the podium band
  texto(fr, 'AV CALLE 26 #102-20', J + 4.6, 4.45, 0.45, 0.24, 0.35, 0.07, -0.08, BLANCO);
}
