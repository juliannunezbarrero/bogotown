export const medidas = { ancho: 26.3, fondo: 23.0, alto: 23.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x9a6248, LAD2 = 0x85513b, COP = 0xa86f58, VERDE = 0x2f4a3a, MAR = 0x5a2f22;
  const CORT = 0xaab2b3, OSC = 0x3b464d, CESPED = 0x5f7d35, TEJ = 0x8a7f78;
  const H = 1.8, FZ = 2.2;

  // vertical prism over a convex plan polygon [[x,z],...]
  function prisma(pts, y0, y1, mat, col, base){
    const n = pts.length;
    for (let i = 0; i < n; i++){
      const a = pts[i], b = pts[(i + 1) % n];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
    }
    const ys = base ? [y0, y1] : [y1];
    for (const y of ys) for (let i = 1; i < n - 1; i++){
      const a = pts[0], b = pts[i], c = pts[i + 1];
      cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [(a[0] + c[0]) / 2, y, (a[1] + c[1]) / 2], mat, col);
    }
  }
  // window on an oblique wall going from A to B (left to right seen from outside)
  function oblicua(xa, za, xb, zb, t0, t1, y0, y1, n, vid){
    const dx = xb - xa, dz = zb - za, L = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / L, nz = -dx / L;
    const P = (t, y, o) => [xa + dx * t + nx * o, y, za + dz * t + nz * o];
    const q = (a, b, c, d, o, m, col) => cuad(P(a, c, o), P(b, c, o), P(b, d, o), P(a, d, o), m, col);
    q(t0, t1, y0, y1, 0.02, 'liso', MAR);
    const g = 0.07 / L, w = (t1 - t0) / n;
    for (let i = 0; i < n; i++)
      q(t0 + i * w + g, t0 + (i + 1) * w - g, y0 + 0.08, y1 - 0.08, 0.04, 'vidrio', vid);
  }
  // row of panes with different widths
  function panos(cara, a0, a1, y0, y1, p, fr, cols){
    let a = a0;
    for (let i = 0; i < fr.length; i++){
      const b = a + (a1 - a0) * fr[i];
      ventana(cara, a, b, y0, y1, p, {vidrio: cols[i % cols.length], marco: MAR, grosor: 0.08});
      a = b;
    }
  }
  function reja(a0, a1, y0, y1, z){
    const d = 0.95, h = y1 - y0, e = 0.025;
    for (let s = a0 - d + 0.15; s < a1; s += 0.32){
      const t0 = Math.max(0, (a0 - s) / d), t1 = Math.min(1, (a1 - s) / d);
      if (t1 - t0 < 0.08) continue;
      const xa = s + d * t0, xb = s + d * t1;
      for (let k = 0; k < 2; k++){
        const ya = k ? y1 - h * t0 : y0 + h * t0, yb = k ? y1 - h * t1 : y0 + h * t1;
        cuad([xa, ya, z], [xa + e, ya, z], [xb + e, yb, z], [xb, yb, z], 'metal', 0xd8d6cc);
      }
    }
  }
  // projecting bay: brick spandrels, recessed glazing, green ledges
  function bahia(p, sills, tope, fr, cols, ladoIzq, ladoDer){
    const zf = p[1][1];
    const ins = [[p[0][0] + 0.12, FZ], [p[1][0] + 0.09, zf + 0.14], [p[2][0] - 0.09, zf + 0.14], [p[3][0] - 0.12, FZ]];
    const ext = [[p[0][0] - 0.12, FZ], [p[1][0] - 0.1, zf - 0.13], [p[2][0] + 0.1, zf - 0.13], [p[3][0] + 0.12, FZ]];
    prisma(ext, sills[0] - 1.4, sills[0] - 1.25, 'metal', VERDE, true);
    for (let i = 0; i < sills.length; i++){
      const s = sills[i];
      prisma(p, s - 1.25, s, 'ladrillo', LAD, true);
      prisma(ins, s, s + H, 'ladrillo', LAD2, false);
      const c = cols[i % cols.length];
      panos('frente', ins[1][0] + 0.03, ins[2][0] - 0.03, s + 0.02, s + H - 0.02, ins[1][1], fr, c);
      if (ladoIzq) oblicua(ins[0][0], ins[0][1], ins[1][0], ins[1][1], 0.12, 0.97, s + 0.02, s + H - 0.02, 1, c[0]);
      if (ladoDer) oblicua(ins[2][0], ins[2][1], ins[3][0], ins[3][1], 0.03, 0.88, s + 0.02, s + H - 0.02, 1, OSC);
      prisma(ext, s + H, s + H + 0.15, 'metal', VERDE, true);
    }
    prisma(p, sills[sills.length - 1] + H + 0.15, tope, 'ladrillo', LAD, true);
  }

  // ---------- main body, four storeys, chamfered street corner ----------
  prisma([[0.9, 22], [0.9, 5.6], [4.2, FZ], [22.6, FZ], [22.6, 22]], 0, 14.9, 'ladrillo', LAD, false);

  // ---------- fifth floor ----------
  prisma([[2.2, 13], [2.2, 4.26], [4.2, FZ], [10.2, FZ], [10.2, 13]], 14.9, 18.1, 'ladrillo', LAD, false);
  caja(6, 22.6, 14.9, 17.0, 9, 21.8, 'ladrillo', LAD);
  caja(10.2, 18.3, 14.9, 17.0, 5, 9, 'ladrillo', LAD);
  caja(18.3, 22.6, 14.9, 17.6, FZ, 9, 'ladrillo', LAD);
  caja(18.2, 22.65, 17.6, 17.7, 2.15, 9.05, 'ladrillo', COP);
  caja(10.2, 12.3, 14.9, 17.9, 2.6, 6, 'ladrillo', LAD);
  // central terrace room with its brick surround
  caja(12.3, 16.6, 14.9, 17.1, 3.4, 5, 'ladrillo', LAD2);
  caja(12.3, 16.6, 17.1, 17.7, FZ, 5.2, 'ladrillo', LAD);
  caja(16.25, 16.6, 14.9, 17.1, FZ, 3.4, 'ladrillo', LAD);
  caja(12.3, 16.25, 14.9, 15.4, FZ, 2.4, 'ladrillo', LAD);
  caja(12.3, 16.25, 16.98, 17.1, 2.15, 3.4, 'metal', VERDE);
  ventana('frente', 12.5, 16.15, 15.0, 16.95, 3.4, {vidrio: OSC, marco: VERDE, nx: 3, ny: 2});
  caja(12.4, 13.3, 15.4, 15.65, 2.22, 2.5, 'liso', 0x40582c);
  // small window beside it
  caja(16.6, 18.3, 14.9, 17.15, 2.9, 5, 'ladrillo', LAD);
  ventana('frente', 16.8, 18.15, 15.5, 16.95, 2.9, {vidrio: OSC, marco: MAR, nx: 2});

  // ---------- roof tower, antenna ----------
  caja(10.4, 14.4, 17.0, 20.2, 6, 10.5, 'ladrillo', LAD);
  caja(10.3, 14.5, 20.2, 20.32, 5.9, 10.6, 'ladrillo', COP);
  caja(14.4, 16.2, 17.0, 18.8, 6.4, 10.5, 'ladrillo', LAD);
  ventana('frente', 13.2, 13.9, 19.0, 19.6, 6, {vidrio: OSC, marco: MAR});
  caja(12.38, 12.43, 20.32, 23.6, 7.0, 7.05, 'metal', 0x55585a);
  caja(11.6, 13.4, 23.3, 23.34, 7.0, 7.05, 'metal', 0x55585a);
  caja(11.9, 12.9, 20.9, 20.94, 7.0, 7.05, 'metal', 0x55585a);
  for (let i = 0; i < 6; i++) caja(11.65 + i * 0.32, 11.68 + i * 0.32, 23.3, 23.33, 6.8, 7.25, 'metal', 0x55585a);
  techo(2.3, 10.1, 2.4, 12.9, 18.12, 'concreto', TEJ);
  techo(6.1, 22.5, 10.6, 21.7, 17.02, 'concreto', TEJ);
  techo(18.4, 22.5, 2.4, 8.9, 17.72, 'concreto', TEJ);

  // ---------- projecting bays on the main facade ----------
  const S4 = [5.9, 9.1, 12.3], S5 = [5.9, 9.1, 12.3, 15.5];
  bahia([[4.2, FZ], [4.7, 1.2], [9.2, 1.2], [10.2, FZ]], S5, 18.1,
    [0.36, 0.13, 0.13, 0.38], [[CORT, OSC, OSC, CORT], [OSC, OSC, OSC, CORT], [CORT, OSC, OSC, CORT], [OSC, OSC, OSC, OSC]], false, true);
  bahia([[12.6, FZ], [13.4, 1.2], [15.9, 1.2], [16.6, FZ]], S4, 15.4,
    [0.7, 0.3], [[CORT, CORT], [CORT, OSC], [CORT, OSC]], true, true);
  bahia([[18.3, FZ], [18.35, 1.2], [22.1, 1.2], [22.6, FZ]], S4, 16.2,
    [0.36, 0.14, 0.14, 0.36], [[CORT, OSC, OSC, CORT], [CORT, OSC, OSC, OSC], [CORT, OSC, CORT, CORT]], false, true);

  // toothed brick strips between the bays
  for (const x of [11.2, 17.35])
    for (let y = 1.8; y < 14.7; y += 0.36) caja(x, x + 0.16, y, y + 0.18, FZ - 0.07, FZ + 0.02, 'ladrillo', LAD2);

  // ---------- ground floor ----------
  panos('frente', 12.7, 16.5, 2.5, 4.4, FZ, [0.72, 0.28], [CORT, OSC]);
  reja(12.78, 16.42, 2.56, 4.34, FZ - 0.08);
  panos('frente', 18.5, 22.3, 2.5, 4.4, FZ, [0.36, 0.14, 0.14, 0.36], [CORT, OSC, OSC, CORT]);
  reja(18.58, 22.22, 2.56, 4.34, FZ - 0.08);
  ventana('frente', 4.6, 5.9, 2.3, 4.2, FZ, {vidrio: OSC, marco: MAR, nx: 2});
  // entrance with dark red gate, sheltered by the bay
  caja(6.4, 6.6, 0, 3.4, 1.8, FZ + 0.05, 'ladrillo', LAD2);
  caja(9.0, 9.2, 0, 3.4, 1.8, FZ + 0.05, 'ladrillo', LAD2);
  caja(6.4, 9.2, 3.4, 3.75, 1.6, FZ + 0.05, 'ladrillo', LAD2);
  caja(6.6, 9.0, 0, 0.15, 1.6, FZ + 0.05, 'concreto', 0x9b958a);
  ventana('frente', 6.6, 9.0, 0.15, 3.4, FZ, {vidrio: 0x2a2e30, marco: 0x47201b, nx: 3});
  for (let i = 0; i <= 14; i++) caja(6.68 + i * 0.16, 6.71 + i * 0.16, 0.15, 3.4, FZ - 0.13, FZ - 0.09, 'metal', 0x47201b);
  caja(6.6, 9.0, 1.4, 1.48, FZ - 0.14, FZ - 0.05, 'metal', 0x47201b);

  // ---------- chamfered corner: one window per floor ----------
  for (const s of [2.5, 5.9, 9.1, 12.3]){
    oblicua(0.9, 5.6, 4.2, FZ, 0.34, 0.68, s, s + 1.7, 2, s < 3 ? OSC : CORT);
  }
  oblicua(2.2, 4.26, 4.2, FZ, 0.1, 0.92, 15.5, 17.3, 3, OSC);

  // ---------- left side facade ----------
  for (const b of [[7, 12], [14, 19.5]]){
    caja(0.05, 0.95, 4.5, 4.65, b[0] - 0.1, b[1] + 0.1, 'metal', VERDE);
    for (const s of S4){
      caja(0.15, 0.95, s - 1.25, s, b[0], b[1], 'ladrillo', LAD);
      caja(0.3, 0.95, s, s + H, b[0] + 0.12, b[1] - 0.12, 'ladrillo', LAD2);
      panos('izq', b[0] + 0.2, b[1] - 0.2, s + 0.02, s + H - 0.02, 0.3, [0.36, 0.14, 0.14, 0.36], [CORT, OSC, OSC, CORT]);
      caja(0.05, 0.95, s + H, s + H + 0.15, b[0] - 0.1, b[1] + 0.1, 'metal', VERDE);
    }
    caja(0.15, 0.95, 14.25, 15.5, b[0], b[1], 'ladrillo', LAD);
    panos('izq', b[0] + 0.3, b[1] - 0.3, 2.3, 4.3, 0.9, [0.36, 0.14, 0.14, 0.36], [OSC]);
  }
  // fifth-floor terrace: parapet, glazing, pergola
  caja(0.9, 1.1, 14.9, 15.5, 5.6, 22, 'ladrillo', LAD);
  caja(1.1, 6, 14.9, 15.5, 21.8, 22, 'ladrillo', LAD);
  cuad([0.9, 14.9, 5.6], [2.2, 14.9, 4.26], [2.2, 15.5, 4.26], [0.9, 15.5, 5.6], 'ladrillo', LAD);
  panos('izq', 5.2, 12.4, 15.1, 17.3, 2.2, [0.25, 0.25, 0.25, 0.25], [OSC]);
  panos('izq', 13.8, 21, 15.0, 16.8, 6, [0.25, 0.25, 0.25, 0.25], [OSC]);
  for (const z of [13.3, 17.2, 21.3]) caja(1.3, 1.42, 14.9, 16.9, z, z + 0.12, 'metal', 0x4b3a30);
  caja(1.28, 1.44, 16.8, 16.95, 13.0, 21.5, 'metal', 0x4b3a30);
  for (let z = 13.1; z < 21.5; z += 0.7) caja(1.2, 6.1, 16.95, 17.07, z, z + 0.08, 'metal', 0x4b3a30);

  // ---------- two-storey annex on the right ----------
  caja(22.6, 26.2, 0, 8.4, 2.4, 12, 'ladrillo', LAD);
  for (const s of [2.5, 5.9]){
    panos('frente', 22.85, 26.0, s, s + 1.85, 2.4, [0.16, 0.84], [OSC, CORT]);
    caja(22.7, 26.15, s + 1.87, s + 1.99, 2.24, 2.42, 'metal', s < 3 ? VERDE : MAR);
  }
  reja(22.93, 25.92, 2.56, 4.28, 2.31);
  caja(22.6, 26.2, 8.3, 8.55, 2.2, 2.42, 'metal', 0xb9bcc4);
  inclinado(22.6, 26.25, 8.56, 2.05, 9.3, 12, 'metal', 0x77706c);
  cuad([26.2, 8.4, 2.4], [26.2, 8.4, 12], [26.2, 9.29, 12], [26.2, 8.58, 2.4], 'ladrillo', LAD);
  cuad([22.6, 8.4, 12], [26.2, 8.4, 12], [26.2, 9.29, 12], [22.6, 9.29, 12], 'ladrillo', LAD);
  for (let i = 0; i < 16; i++){
    const x = 22.7 + i * 0.225;
    inclinado(x, x + 0.09, 8.6, 2.05, 9.34, 12, 'metal', 0x5b5552);
  }
  pano('frente', 24.4, 26.0, 1.65, 2.2, 2.37, 'metal', 0x2a2624);
  for (let i = 0; i < 9; i++) caja(24.45 + i * 0.18, 24.48 + i * 0.18, 1.65, 2.2, 2.33, 2.41, 'metal', 0x4a4440);
  ventana('fondo', 23.2, 25.6, 2.5, 4.3, 12, {vidrio: OSC, marco: MAR, nx: 2});
  ventana('fondo', 23.2, 25.6, 5.9, 7.6, 12, {vidrio: OSC, marco: MAR, nx: 2});

  // ---------- right side: party wall with brick piers ----------
  caja(22.55, 23.1, 0, 17.9, 7.4, 8.8, 'ladrillo', LAD);
  caja(22.55, 23.3, 0, 16.6, 13.0, 14.4, 'ladrillo', LAD);
  for (const s of S4){
    if (s > 9) ventana('der', 10, 11.6, s + 0.2, s + 1.6, 22.6, {vidrio: OSC, marco: MAR, nx: 2});
    ventana('der', 15.6, 17.4, s, s + 1.7, 22.6, {vidrio: CORT, marco: MAR, nx: 2});
    ventana('der', 18.8, 20.6, s, s + 1.7, 22.6, {vidrio: OSC, marco: MAR, nx: 2});
  }

  // ---------- back ----------
  for (const s of [2.5, 5.9, 9.1, 12.3])
    for (let i = 0; i < 5; i++){
      const x = 2.2 + i * 4.1;
      ventana('fondo', x, x + 2.8, s, s + 1.7, 22, {vidrio: (i % 2) ? OSC : CORT, marco: MAR, nx: 3});
      caja(x - 0.1, x + 2.9, s + 1.72, s + 1.84, 21.95, 22.15, 'metal', VERDE);
    }
  for (let i = 0; i < 4; i++) ventana('fondo', 7 + i * 4, 9.6 + i * 4, 15.2, 16.7, 21.8, {vidrio: OSC, marco: MAR, nx: 2});

  // ---------- stepped brick planters in front ----------
  prisma([[9.7, 2.4], [10.9, -1.4], [26.2, -1.4], [26.2, 2.4]], 0, 1.0, 'ladrillo', LAD2, false);
  caja(10.9, 26.2, 1.0, 1.1, -1.42, -1.08, 'ladrillo', COP);
  caja(25.88, 26.2, 1.0, 1.1, -1.08, 0.4, 'ladrillo', COP);
  cuad([10.9, 1.08, -1.4], [11.25, 1.08, -1.4], [10.68, 1.08, 0.4], [10.33, 1.08, 0.4], 'ladrillo', COP);
  techo(11.2, 25.88, -1.08, 0.4, 1.03, 'liso', CESPED);
  prisma([[10.2, 2.4], [10.7, 0.4], [26.2, 0.4], [26.2, 2.4]], 1.0, 1.55, 'ladrillo', LAD2, false);
  caja(10.7, 26.2, 1.55, 1.64, 0.38, 0.7, 'ladrillo', COP);
  caja(25.88, 26.2, 1.55, 1.64, 0.7, 2.4, 'ladrillo', COP);
  techo(10.65, 25.88, 0.7, FZ, 1.58, 'liso', CESPED);
}
