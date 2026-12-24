export const medidas = { ancho: 7.6, fondo: 7.5, alto: 4.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // The photos only show a low clay-tile roof behind the street wall and trees.
  // The walls and openings are inferred from the eight-sided cadastral outline.
  const L = [[7.3,2.0],[5.2,0.0],[2.2,0.0],[0.2,1.9],[0.0,5.4],[2.2,7.5],[5.4,7.5],[7.6,5.0]];
  const cx = 3.75, cz = 3.7, S = 0.93;
  const BRICK = 0xa5694c, BRICK2 = 0x8a4e38, CONC = 0xa39b8e, WOOD = 0x4d3526;
  const GLASS = 0x53636a, TILE = 0xa2603f, TILE2 = 0x92543a, RIDGE = 0x7f4631;
  const H = 2.6;
  const esc = (i, s) => {
    const p = L[(i + 8) % 8];
    return [cx + (p[0] - cx) * s, cz + (p[1] - cz) * s];
  };

  // Solid interior core
  caja(2.32, 5.08, 0, H, 0.27, 7.22, 'ladrillo', BRICK);
  caja(0.5, 7.0, 0, H, 2.2, 4.9, 'ladrillo', BRICK);

  // Point on wall i: u metres along it, height y, o metres outwards
  const muro = (i) => {
    const a = esc(i, S), b = esc(i + 1, S);
    const dx = b[0] - a[0], dz = b[1] - a[1], len = Math.hypot(dx, dz);
    const ux = dx / len, uz = dz / len;
    let nx = -uz, nz = ux;
    if (nx * (a[0] - cx) + nz * (a[1] - cz) < 0) { nx = -nx; nz = -nz; }
    const P = (u, y, o) => [a[0] + ux * u + nx * o, y, a[1] + uz * u + nz * o];
    return { len, P };
  };
  const relieve = (m, u0, u1, y0, y1, o, mat, col) => {
    const P = m.P;
    cuad(P(u0,y0,o), P(u1,y0,o), P(u1,y1,o), P(u0,y1,o), mat, col);
    cuad(P(u0,y1,0), P(u1,y1,0), P(u1,y1,o), P(u0,y1,o), mat, col);
    cuad(P(u0,y0,0), P(u1,y0,0), P(u1,y0,o), P(u0,y0,o), mat, col);
    cuad(P(u0,y0,0), P(u0,y1,0), P(u0,y1,o), P(u0,y0,o), mat, col);
    cuad(P(u1,y0,0), P(u1,y1,0), P(u1,y1,o), P(u1,y0,o), mat, col);
  };
  const ventanaOblicua = (m, u0, u1, y0, y1, n) => {
    const P = m.P, g = 0.07;
    cuad(P(u0,y0,0.025), P(u1,y0,0.025), P(u1,y1,0.025), P(u0,y1,0.025), 'vidrio', GLASS);
    relieve(m, u0, u1, y0, y0 + g, 0.06, 'liso', WOOD);
    relieve(m, u0, u1, y1 - g, y1, 0.06, 'liso', WOOD);
    for (let k = 0; k <= n; k++) {
      const u = u0 + (u1 - u0 - g) * k / n;
      relieve(m, u, u + g, y0 + g, y1 - g, 0.06, 'liso', WOOD);
    }
    relieve(m, u0 - 0.08, u1 + 0.08, y0 - 0.1, y0, 0.09, 'concreto', CONC);
    relieve(m, u0 - 0.08, u1 + 0.08, y1, y1 + 0.14, 0.04, 'ladrillo', BRICK2);
  };

  for (let i = 0; i < 8; i++) {
    const m = muro(i), P = m.P;
    cuad(P(0,0,0), P(m.len,0,0), P(m.len,H,0), P(0,H,0), 'ladrillo', BRICK);
    // Brick piers at the corners and a ring beam under the eaves
    relieve(m, 0, 0.16, 0, H, 0.035, 'ladrillo', BRICK2);
    relieve(m, m.len - 0.16, m.len, 0, H, 0.035, 'ladrillo', BRICK2);
    relieve(m, 0.16, m.len - 0.16, H - 0.18, H, 0.035, 'concreto', CONC);
    if (i !== 1) relieve(m, 0.16, m.len - 0.16, 0, 0.25, 0.035, 'concreto', CONC);
    // Side and oblique windows
    if (i !== 1 && i !== 5) {
      const w = Math.min(1.7, m.len - 0.9), c = m.len / 2;
      ventanaOblicua(m, c - w / 2, c + w / 2, 0.95, 2.15, 2);
    }
  }

  // Front: central door flanked by windows
  const zf = cz + (0 - cz) * S;
  ventana('frente', 2.53, 3.13, 0.75, 2.2, zf, {vidrio: GLASS, marco: WOOD, ny: 2});
  ventana('frente', 4.27, 4.87, 0.75, 2.2, zf, {vidrio: GLASS, marco: WOOD, ny: 2});
  caja(2.48, 3.17, 0.65, 0.75, zf - 0.09, zf + 0.02, 'concreto', CONC);
  caja(4.23, 4.92, 0.65, 0.75, zf - 0.09, zf + 0.02, 'concreto', CONC);
  caja(3.22, 4.18, 0.12, 2.28, zf - 0.05, zf + 0.02, 'liso', WOOD);
  pano('frente', 3.30, 3.67, 0.2, 0.95, zf - 0.06, 'liso', 0x66452f);
  pano('frente', 3.73, 4.10, 0.2, 0.95, zf - 0.06, 'liso', 0x66452f);
  pano('frente', 3.30, 3.67, 1.05, 2.18, zf - 0.06, 'vidrio', GLASS);
  pano('frente', 3.73, 4.10, 1.05, 2.18, zf - 0.06, 'vidrio', GLASS);
  caja(3.63, 3.66, 0.96, 1.04, zf - 0.09, zf - 0.04, 'metal', 0xb0aaa0);
  caja(3.05, 4.35, 0, 0.12, 0.01, zf + 0.02, 'concreto', CONC);

  // Back: small high window
  const zb = cz + (7.5 - cz) * S;
  ventana('fondo', 3.2, 4.4, 1.4, 2.1, zb, {vidrio: GLASS, marco: WOOD, nx: 2});

  // Eaves: soffit and fascia
  const E0 = H - 0.02, E1 = H + 0.13;
  const v = (i, s, y) => { const p = esc(i, s); return [p[0], y, p[1]]; };
  for (let i = 0; i < 8; i++) {
    cuad(v(i,0.9,E0), v(i+1,0.9,E0), v(i+1,0.995,E0), v(i,0.995,E0), 'liso', 0x7a5a42);
    cuad(v(i,0.995,E0), v(i+1,0.995,E0), v(i+1,0.995,E1), v(i,0.995,E1), 'liso', WOOD);
  }

  // Eight-sided hipped roof in stepped clay-tile courses
  const N = 11, TOP = 4.3, sMin = 0.05, lip = 0.035;
  const sc = (k) => 0.995 + (sMin - 0.995) * k / N;
  const yc = (k) => E1 + (TOP - E1) * k / N;
  for (let k = 0; k < N; k++) {
    const s0 = sc(k), s1 = sc(k + 1), y0 = yc(k), y1 = yc(k + 1);
    for (let i = 0; i < 8; i++) {
      cuad(v(i,s0,y0), v(i+1,s0,y0), v(i+1,s0,y0+lip), v(i,s0,y0+lip), 'liso', RIDGE);
      cuad(v(i,s0,y0+lip), v(i+1,s0,y0+lip), v(i+1,s1,y1), v(i,s1,y1), 'liso', (k + i) % 2 ? TILE : TILE2);
    }
  }

  // Ridge tiles along the eight hips
  for (let i = 0; i < 8; i++) {
    const a = esc(i, 0.98), b = esc(i, sMin);
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz);
    const px = -dz / l * 0.09, pz = dx / l * 0.09;
    const ya = E1 + 0.03, yb = TOP;
    for (const q of [-1, 1]) {
      cuad([a[0] + px*q, ya, a[1] + pz*q], [a[0], ya + 0.1, a[1]],
           [b[0], yb + 0.1, b[1]], [b[0] + px*q, yb, b[1] + pz*q], 'liso', RIDGE);
    }
  }

  // Cap at the apex
  caja(cx - 0.22, cx + 0.22, TOP - 0.15, TOP + 0.14, cz - 0.22, cz + 0.22, 'liso', RIDGE);
  caja(cx - 0.1, cx + 0.1, TOP + 0.14, 4.6, cz - 0.1, cz + 0.1, 'liso', TILE2);
}
