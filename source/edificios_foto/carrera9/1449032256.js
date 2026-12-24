export const medidas = { ancho: 24.1, fondo: 14.6, alto: 7.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xeeeeea, W2 = 0xe2e2de, SOF = 0xcfcfca, ROOF = 0x9a9a96;
  const GL = 0x76858e, GL2 = 0x8b9189, FR = 0xf2f2ee, DARK = 0x474d55;

  // ---- oblique frame of the corner volume: s along the window face, t inwards
  const P = (s, t, y) => [s * 0.7734 + t * 0.5547, y, 5 - s * 0.6339 + t * 0.8321];
  const obl = (s0, s1, t0, t1, y0, y1, m, c) => {
    cuad(P(s0,t0,y0), P(s1,t0,y0), P(s1,t0,y1), P(s0,t0,y1), m, c);
    cuad(P(s1,t0,y0), P(s1,t1,y0), P(s1,t1,y1), P(s1,t0,y1), m, c);
    cuad(P(s1,t1,y0), P(s0,t1,y0), P(s0,t1,y1), P(s1,t1,y1), m, c);
    cuad(P(s0,t1,y0), P(s0,t0,y0), P(s0,t0,y1), P(s0,t1,y1), m, c);
    cuad(P(s0,t0,y1), P(s1,t0,y1), P(s1,t1,y1), P(s0,t1,y1), m, c);
    cuad(P(s0,t0,y0), P(s0,t1,y0), P(s1,t1,y0), P(s1,t0,y0), m, c);
  };
  // box lying on an oblique wall. face 'T': plane t=p facing -t; 'S': plane s=p, facing dir
  const barra = (face, a0, a1, y0, y1, p, d, dir, m, c) => {
    const q = p + dir * d, lo = Math.min(p, q), hi = Math.max(p, q);
    if (face === 'T') obl(a0, a1, lo, hi, y0, y1, m, c);
    else obl(lo, hi, a0, a1, y0, y1, m, c);
  };
  const vent = (face, a0, a1, y0, y1, p, dir, nx, ny, glass) => {
    const g = 0.07, d = 0.07, q = p + dir * 0.025;
    const pt = (a, y) => face === 'T' ? P(a, q, y) : P(q, a, y);
    cuad(pt(a0,y0), pt(a1,y0), pt(a1,y1), pt(a0,y1), 'vidrio', glass);
    barra(face, a0, a1, y0, y0 + g, p, d, dir, 'liso', FR);
    barra(face, a0, a1, y1 - g, y1, p, d, dir, 'liso', FR);
    for (let i = 0; i <= nx; i++) {
      const a = a0 + (a1 - a0 - g) * i / nx;
      barra(face, a, a + g, y0, y1, p, d, dir, 'liso', FR);
    }
    for (let j = 1; j < ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      barra(face, a0, a1, y - 0.025, y + 0.025, p, d, dir, 'liso', FR);
    }
  };

  // ================= CORNER VOLUME (oblique) =================
  obl(0.6, 7.5, 0.7, 5.04, 0, 3.95, 'liso', W);            // ground floor, recessed
  obl(0.5, 7.6, 0.28, 5.04, 3.9, 7.35, 'liso', W);         // upper floor core
  obl(0.3, 7.85, 0.02, 5.03, 3.85, 5.15, 'liso', W);       // projecting lower band
  obl(0.3, 7.85, 0.02, 5.03, 6.4, 7.32, 'liso', W);        // projecting fascia
  obl(0.3, 0.5, 0.28, 5.03, 5.15, 6.4, 'liso', W);         // blank side flush with bands
  // parapet
  obl(0.3, 7.85, 0.02, 0.24, 7.32, 7.7, 'liso', W);
  obl(0.3, 7.85, 4.82, 5.03, 7.32, 7.7, 'liso', W);
  obl(0.3, 0.52, 0.24, 4.82, 7.32, 7.7, 'liso', W);
  obl(7.63, 7.85, 0.24, 4.82, 7.32, 7.7, 'liso', W);
  cuad(P(0.52,0.24,7.37), P(7.63,0.24,7.37), P(7.63,4.82,7.37), P(0.52,4.82,7.37), 'concreto', ROOF);
  // upper windows, street face
  vent('T', 0.65, 3.85, 5.2, 6.36, 0.28, -1, 3, 1, GL);
  vent('T', 4.45, 7.4, 5.2, 6.36, 0.28, -1, 3, 1, GL2);
  obl(0.3, 7.85, 0.0, 0.3, 5.12, 5.19, 'liso', W2);        // sill
  // ground floor window box
  obl(0.75, 7.4, 0.35, 0.72, 1.35, 2.1, 'liso', W);
  obl(0.7, 7.45, 0.28, 0.72, 2.05, 2.14, 'liso', W2);
  obl(0.75, 7.4, 0.45, 0.72, 2.14, 3.85, 'liso', W);
  vent('T', 0.8, 7.35, 2.16, 3.42, 0.45, -1, 6, 1, 0xa3a492);
  vent('T', 0.8, 7.35, 3.42, 3.82, 0.45, -1, 6, 3, GL2);
  for (let i = 0; i < 30; i++) {                            // vertical blinds
    const a = 0.95 + i * 0.213;
    cuad(P(a,0.415,2.24), P(a+0.07,0.415,2.24), P(a+0.07,0.415,3.35), P(a,0.415,3.35), 'liso', 0xcfcdb8);
  }
  // semi-basement windows
  vent('T', 4.0, 5.2, 0.35, 1.05, 0.7, -1, 3, 1, 0x55606a);
  vent('T', 5.8, 7.1, 0.35, 1.05, 0.7, -1, 3, 1, 0x55606a);
  // plaque and meter boxes on the blank side
  barra('S', 1.5, 2.35, 2.35, 3.3, 0.6, 0.05, -1, 'liso', 0xb9c4c6);
  barra('S', 1.6, 2.25, 2.78, 2.9, 0.55, 0.012, -1, 'liso', 0x5b8290);
  barra('S', 2.6, 3.05, 0.25, 0.85, 0.6, 0.05, -1, 'metal', 0xd5d5d0);
  barra('S', 1.5, 1.7, 0.75, 0.95, 0.6, 0.04, -1, 'metal', 0xb5b5b0);
  // side facing the recess
  vent('S', 0.9, 2.9, 5.2, 6.36, 7.6, 1, 3, 1, GL);
  vent('S', 1.3, 2.9, 2.1, 3.5, 7.5, 1, 3, 3, GL2);

  // ================= STONE CHIMNEY =================
  const ST = [0x8a7a66, 0x75685a, 0x9c8b74, 0x665b50, 0xa59681, 0x7f705c, 0x93836f];
  obl(0.1, 0.95, 3.45, 5.03, 0, 2.6, 'concreto', 0x5d5348);
  obl(0.1, 0.95, 3.6, 5.03, 2.6, 5.2, 'concreto', 0x5d5348);
  obl(0.1, 0.95, 3.75, 5.03, 5.2, 7.85, 'concreto', 0x5d5348);
  for (let j = 0; j < 22; j++) {
    const y0 = j * 0.355, y1 = y0 + 0.32;
    const tA = y1 < 2.65 ? 3.45 : (y1 < 5.3 ? 3.6 : 3.75);
    const w = (5.02 - tA) / 4;
    for (let i = 0; i < 4; i++) {
      const k = (i * 5 + j * 3 + (i * j) % 4) % 7;
      const sh = (j % 2) * 0.09, dy = ((i * 3 + j) % 3) * 0.02;
      const a0 = tA + i * w + (i > 0 ? sh : 0), a1 = tA + (i + 1) * w - 0.035 + (i < 3 ? sh : 0);
      obl(0.02 + (k % 3) * 0.02, 0.2, a0, a1, y0 + dy, y1 + dy, 'concreto', ST[k]);
    }
    for (let i = 0; i < 2; i++) {
      const k = (i * 4 + j * 5 + 2) % 7, m = 0.5 + ((j % 3) - 1) * 0.08;
      const s0 = i ? m + 0.03 : 0.1, s1 = i ? 0.95 : m;
      obl(s0, s1, tA - 0.04 - (k % 2) * 0.03, tA + 0.08, y0, y1, 'concreto', ST[k]);
    }
  }

  // ================= MAIN BODY =================
  caja(11.6, 24.0, 0, 6.9, 2.2, 14.5, 'liso', W);
  caja(8.55, 11.6, 0, 6.9, 4.5, 14.5, 'liso', W);
  caja(3.0, 8.55, 0, 6.9, 9.25, 14.5, 'liso', W);
  // roof surfaces
  techo(11.6, 24.0, 2.2, 14.5, 6.92, 'concreto', ROOF);
  techo(8.55, 11.6, 4.5, 14.5, 6.92, 'concreto', ROOF);
  techo(2.65, 8.55, 9.25, 14.5, 6.92, 'concreto', ROOF);
  cuad([8.9,6.9,9.3], [2.85,6.9,9.3], [5.85,6.9,6.75], [8.9,6.9,4.5], 'concreto', ROOF);
  // front fascia and parapets
  caja(11.52, 24.05, 6.1, 7.2, 1.95, 2.25, 'liso', W);
  caja(11.52, 24.05, 7.12, 7.24, 1.92, 2.3, 'liso', W2);
  caja(11.52, 11.75, 6.1, 7.2, 2.25, 4.6, 'liso', W);
  caja(8.9, 11.75, 6.1, 7.2, 4.3, 4.6, 'liso', W);
  caja(23.8, 24.05, 6.85, 7.2, 2.25, 14.5, 'liso', W);
  caja(2.6, 24.05, 6.85, 7.2, 14.3, 14.55, 'liso', W);
  // main facade, upper windows: narrow barred sides + two central panes
  ventana('frente', 15.9, 16.6, 4.8, 6.05, 2.2, {vidrio: GL, marco: FR, nx: 3, ny: 3});
  ventana('frente', 16.6, 19.6, 4.8, 6.05, 2.2, {vidrio: GL2, marco: FR, nx: 2, ny: 1});
  ventana('frente', 19.6, 20.3, 4.8, 6.05, 2.2, {vidrio: GL, marco: FR, nx: 3, ny: 3});
  caja(15.75, 20.45, 4.66, 4.8, 2.02, 2.2, 'liso', W2);
  ventana('frente', 21.3, 22.9, 4.5, 6.05, 2.2, {vidrio: GL, marco: FR, nx: 4, ny: 3});
  caja(21.2, 23.0, 4.38, 4.5, 2.05, 2.2, 'liso', W2);
  caja(11.6, 24.0, 0, 0.3, 2.12, 2.2, 'concreto', 0xb9b9b4);

  // recess: entrance and window above
  ventana('frente', 9.25, 11.3, 4.75, 6.05, 4.5, {vidrio: GL, marco: FR, nx: 3, ny: 1});
  caja(9.1, 11.6, 0, 0.2, 3.95, 4.5, 'concreto', 0xa9a8a2);
  caja(9.3, 11.6, 0.2, 0.4, 4.22, 4.5, 'concreto', 0xb3b2ac);
  ventana('frente', 9.5, 10.6, 0.4, 2.6, 4.5, {vidrio: 0x5a5f62, marco: 0x7a5a45, nx: 2, ny: 1});
  aviso('frente', 10.75, 11.4, 1.6, 2.1, 4.48, 'RECEPCION', {fondo: 0xd8dcda, tinta: 0x4d6670});
  caja(9.2, 11.6, 2.72, 2.82, 4.24, 4.52, 'liso', W2);
  inclinado(9.2, 11.6, 2.82, 4.24, 3.1, 4.5, 'liso', 0x77604f);
  baranda('der', 3.96, 4.48, 0.2, 11.5, {alto: 0.9, color: 0x3a3d40, cada: 0.15});

  // ================= GARAGE WING (left side) =================
  caja(2.6, 3.1, 3.7, 6.9, 9.25, 14.5, 'liso', W);
  caja(2.4, 3.1, 3.7, 4.85, 9.25, 14.5, 'liso', W);
  caja(2.4, 2.75, 6.05, 7.2, 9.25, 14.5, 'liso', W);
  caja(2.36, 2.62, 4.82, 4.9, 9.25, 14.5, 'liso', W2);
  ventana('izq', 11.95, 14.0, 4.92, 6.0, 2.6, {vidrio: GL, marco: FR});
  ventana('izq', 9.65, 11.55, 4.92, 6.0, 2.6, {vidrio: GL2, marco: FR, nx: 2, ny: 1});
  ventana('izq', 13.3, 13.95, 3.02, 3.62, 3.0, {vidrio: 0x5d676e, marco: FR, nx: 3, ny: 1});
  // garage door with vertical slats
  caja(2.93, 3.02, 0, 2.02, 9.5, 14.1, 'metal', DARK);
  for (let i = 0; i < 24; i++) {
    const z = 9.6 + i * 0.187;
    caja(2.89, 2.94, 0.45, 1.65, z, z + 0.07, 'metal', i % 6 === 0 ? 0x5e656d : 0x30353b);
  }
  for (let i = 0; i <= 4; i++) {
    const z = 9.5 + i * 1.13;
    caja(2.88, 2.94, 0, 2.02, z, z + 0.08, 'metal', 0x5a6169);
  }
  caja(2.88, 2.94, 1.72, 1.8, 9.5, 14.1, 'metal', 0x5a6169);
  // tiled pent roof
  caja(2.12, 3.02, 2.03, 2.15, 9.3, 14.5, 'liso', W);
  const n = 20, z0 = 9.3, dz = 5.2 / n;
  for (let i = 0; i < n; i++) {
    const a = z0 + i * dz, m = a + dz / 2, b = a + dz;
    for (let j = 0; j < 4; j++) {
      const xa = 2.08 + j * 0.235, xb = xa + 0.235;
      const ya = 2.17 + j * 0.19, yb = ya + 0.16;
      const c = (i + j) % 3 === 0 ? 0x66727d : 0x596570;
      cuad([xa,ya,a], [xb,yb,a], [xb,yb+0.06,m], [xa,ya+0.06,m], 'liso', c);
      cuad([xa,ya+0.06,m], [xb,yb+0.06,m], [xb,yb,b], [xa,ya,b], 'liso', 0x4a555f);
    }
  }
  cuad([2.12,2.1,14.49], [3.0,2.1,14.49], [3.0,2.9,14.49], [2.12,2.18,14.49], 'liso', W);
  cuad([2.12,2.1,9.31], [3.0,2.1,9.31], [3.0,2.9,9.31], [2.12,2.18,9.31], 'liso', W);

  // ================= BACK (inferred) =================
  for (let i = 0; i < 5; i++) {
    const x = 4.2 + i * 4.0;
    ventana('fondo', x, x + 2.0, 4.8, 6.0, 14.5, {vidrio: GL, marco: FR, nx: 2, ny: 1, saliente: 0.05});
    if (i !== 2) ventana('fondo', x, x + 2.0, 1.5, 2.8, 14.5, {vidrio: GL2, marco: FR, nx: 2, ny: 1, saliente: 0.05});
  }
  caja(12.5, 13.5, 0, 2.2, 14.45, 14.55, 'metal', 0x6a7076);

  // rooftop access hatch and vent
  caja(15.0, 16.2, 6.9, 7.3, 9.0, 10.2, 'concreto', 0xc4c4be);
  caja(19.0, 19.5, 6.9, 7.45, 11.0, 11.5, 'metal', 0xa8abac);
}
