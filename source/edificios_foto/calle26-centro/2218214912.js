export const medidas = { ancho: 99.4, fondo: 126.5, alto: 80 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xaaa395, CON2 = 0x9c9587, JUNTA = 0x7d776b, BEIGE = 0xbdb7a7, LAD = 0x6d4a40,
        VID = 0x2b343a, OSC = 0x24221f, ALETA = 0x99917f, PALIDO = 0xc4c8c6, METAL = 0x6c6c6c, TECHO = 0x837e74;

  // ---------- PODIUM (71 x 71 m) ----------
  const X0 = 0.05, X1 = 70.95, Z0 = 0, Z1 = 70.8, H = 16;
  caja(X0 + 1.1, X1 - 1.1, 0, 15.4, Z0 + 1.1, Z1 - 1.1, 'concreto', TECHO);

  const plano = (c, d) => c === 'frente' ? Z0 + d : c === 'fondo' ? Z1 - d : c === 'izq' ? X0 + d : X1 - d;
  const bx = (c, a0, a1, y0, y1, d0, d1, m, col) => {
    if (c === 'frente') caja(a0, a1, y0, y1, Z0 + d0, Z0 + d1, m, col);
    else if (c === 'fondo') caja(a0, a1, y0, y1, Z1 - d1, Z1 - d0, m, col);
    else if (c === 'izq') caja(X0 + d0, X0 + d1, y0, y1, a0, a1, m, col);
    else caja(X1 - d1, X1 - d0, y0, y1, a0, a1, m, col);
  };

  const fachada = (c, ini, fin, vanos) => {
    // continuous bands
    bx(c, ini, fin, 14.9, H, 0, 1.15, 'concreto', CON);
    bx(c, ini, fin, 10.1, 13.2, 0, 1.15, 'concreto', CON);
    bx(c, ini, fin, 1.0, 3.9, 0, 1.15, 'concreto', CON);
    pano(c, ini, fin, 11.68, 11.73, plano(c, -0.015), 'liso', JUNTA);
    pano(c, ini, fin, 2.5, 2.54, plano(c, -0.015), 'liso', JUNTA);
    // piers down to the ground
    let a = ini;
    const pilar = (p0, p1) => {
      if (p1 - p0 < 0.1) return;
      bx(c, p0, p1, 0, 1.0, 0, 1.15, 'concreto', CON);
      bx(c, p0, p1, 3.9, 10.1, 0, 1.15, 'concreto', CON);
      bx(c, p0, p1, 13.2, 14.9, 0, 1.15, 'concreto', CON);
      pano(c, p0, p1, 5.9, 5.94, plano(c, -0.015), 'liso', JUNTA);
      pano(c, p0, p1, 8.1, 8.14, plano(c, -0.015), 'liso', JUNTA);
    };
    for (const v of vanos) {
      pilar(a, v[0]);
      a = v[1];
      const w = v[1] - v[0];
      // semi-basement opening
      pano(c, v[0], v[1], 0, 1.0, plano(c, 1.07), 'liso', OSC);
      // tall window with vertical concrete fins
      pano(c, v[0], v[1], 3.9, 10.1, plano(c, 1.05), 'vidrio', VID);
      const n = Math.max(2, Math.round(w / 1.1));
      const paso = w / n;
      for (let i = 1; i < n; i++) {
        const x = v[0] + i * paso;
        bx(c, x - 0.1, x + 0.1, 3.9, 10.1, 0.3, 1.1, 'concreto', ALETA);
      }
      bx(c, v[0], v[1], 5.2, 5.35, 0.85, 1.1, 'metal', 0x4b4843);
      for (let i = 0; i < n; i++) {
        if ((i * 3 + Math.round(v[0])) % 4 === 0)
          pano(c, v[0] + i * paso + 0.15, v[0] + (i + 1) * paso - 0.15, 4.0, 5.15, plano(c, 1.0), 'vidrio', PALIDO);
      }
      // upper strip window
      ventana(c, v[0], v[1], 13.2, 14.9, plano(c, 1.05),
        { vidrio: VID, marco: 0x55514a, nx: Math.max(1, Math.round(w / 2.4)), ny: 1 });
      // panel joints
      pano(c, v[0] - 0.03, v[0] + 0.03, 10.1, 13.2, plano(c, -0.015), 'liso', JUNTA);
      pano(c, v[1] - 0.03, v[1] + 0.03, 10.1, 13.2, plano(c, -0.015), 'liso', JUNTA);
    }
    pilar(a, fin);
  };

  const lados = [[1.3, 3.5], [6, 12.6], [16, 26], [29.5, 34], [37.5, 44], [47.5, 51.6], [54.8, 61.2], [64.2, 68.4]];
  fachada('frente', X0, X1, [[3.5, 10.1], [13.6, 23.6], [27.3, 37.4], [41, 51.4], [54.8, 62.8], [65.8, 69]]);
  fachada('izq', Z0, Z1, lados);
  fachada('der', Z0, Z1, lados);
  fachada('fondo', X0, X1, [[4, 14], [28, 38], [42, 52], [56, 66]]);

  // SuperCADE sign
  caja(53, 62.2, 10.7, 12.9, -0.15, 0.05, 'metal', 0xd8d8d6);
  aviso('frente', 53, 55.6, 10.7, 12.9, -0.17, 'BOGOTÁ', { fondo: 0xf0f0ee, tinta: 0xc0262c });
  aviso('frente', 55.6, 62.2, 10.7, 12.9, -0.17, 'SUPERCADE CAD', { fondo: 0xc63a35, tinta: 0xffffff });

  // side stair and door on the main facade
  for (let i = 0; i < 8; i++)
    caja(10.4 + i * 0.4, 10.8 + i * 0.4, 0, 0.2 * (i + 1), -1.4, 0.02, 'concreto', CON2);
  caja(13.6, 16.4, 0, 1.6, -1.4, 0.02, 'concreto', CON2);
  baranda('frente', 13.6, 16.4, 1.6, -1.35, { alto: 1, color: 0x3a3a3a, cada: 0.4 });
  ventana('frente', 14, 15.9, 1.6, 3.85, -0.02, { vidrio: VID, marco: 0x3a3a3a, nx: 2, ny: 1 });

  // podium roof
  caja(14, 24, 15.3, 17.2, 40, 50, 'concreto', CON2);
  caja(44, 58, 15.3, 17, 38, 48, 'concreto', CON2);
  for (let i = 0; i < 4; i++)
    caja(28 + i * 4, 30.6 + i * 4, 15.3, 15.9, 24, 34, 'vidrio', 0x55646b);

  // connector podium - tower
  caja(17.6, 24.3, 0, 9, 69.8, 82, 'concreto', CON);
  for (const y of [1.2, 5.3]) {
    ventana('izq', 71.6, 80.4, y, y + 2.4, 17.6, { vidrio: VID, marco: 0x55514a, nx: 5, ny: 1 });
    ventana('der', 71.6, 80.4, y, y + 2.4, 24.3, { vidrio: VID, marco: 0x55514a, nx: 5, ny: 1 });
  }

  // ---------- CURVED TOWER ----------
  const T = 60, PB = 4.6, NP = 17, hp = (T - PB) / NP;
  const w = (a, b, y0, y1, m, c) =>
    cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], m, c);
  const plana = (a, b, c, d, y, m, col) =>
    cuad([a[0], y, a[1]], [b[0], y, b[1]], [c[0], y, c[1]], [d[0], y, d[1]], m, col);

  // front path: straight, arc, oblique straight
  const D = [0.8604, 0.5096], TH = 0.5347, R = 65.7, L1 = 14.48, LA = R * TH;
  const pt = (s, off) => {
    let x, z, dx, dz;
    if (s <= L1) { x = 18.7 + s; z = 81.7; dx = 1; dz = 0; }
    else if (s <= L1 + LA) {
      const t = (s - L1) / R;
      x = 33.18 + R * Math.sin(t); z = 81.7 + R * (1 - Math.cos(t));
      dx = Math.cos(t); dz = Math.sin(t);
    } else {
      const t = s - L1 - LA + 18;
      x = 51.18 + t * D[0]; z = 81.7 + t * D[1]; dx = D[0]; dz = D[1];
    }
    return [x + dz * off, z - dx * off, dx, dz];
  };
  const NB = 26, PASO = 84.05 / NB;
  const nodo = i => pt(i * PASO, 0);
  // shift a segment along its outward normal
  const desp = (a, b, o) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.sqrt(dx * dx + dz * dz);
    const nx = dz / l * o, nz = -dx / l * o;
    return [[a[0] + nx, a[1] + nz], [b[0] + nx, b[1] + nz]];
  };
  const tramo = (a, b) => {
    w(a, b, 0, T, 'ladrillo', LAD);
    const g = desp(a, b, 0.05), e = desp(a, b, 0.3);
    w(g[0], g[1], 0.5, 4.0, 'vidrio', VID);
    w(e[0], e[1], 4.2, PB, 'concreto', CON);
    for (let j = 0; j < NP; j++) {
      const y = PB + j * hp;
      w(g[0], g[1], y + 1.25, y + hp - 0.32, 'vidrio', VID);
      w(e[0], e[1], y + hp - 0.32, y + hp, 'concreto', CON);
      plana(a, b, e[1], e[0], y + hp - 0.32, 'concreto', CON2);
    }
    // parapet
    plana(a, b, e[1], e[0], T, 'concreto', CON);
    w(a, b, T, T + 0.5, 'concreto', CON);
  };
  const aleta = (p, dx, dz) => {
    const h = 0.17, o = 0.45, nx = dz * o, nz = -dx * o;
    const a = [p[0] - dx * h, p[1] - dz * h], b = [p[0] + dx * h, p[1] + dz * h];
    const a2 = [a[0] + nx, a[1] + nz], b2 = [b[0] + nx, b[1] + nz];
    w(a, a2, 0, T + 0.2, 'concreto', CON2);
    w(a2, b2, 0, T + 0.2, 'concreto', BEIGE);
    w(b2, b, 0, T + 0.2, 'concreto', CON2);
    plana(a, a2, b2, b, T + 0.2, 'concreto', CON);
  };

  const cortes = [0, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 26];
  // matching points on the back line
  const BX = 48.46, BZ = 95.47, FX = 96.5, FZ = 124.29;
  const atras = i => i <= 10
    ? [18.7 + (BX - 18.7) * i / 10, BZ]
    : [BX + (FX - BX) * (i - 10) / 16, BZ + (FZ - BZ) * (i - 10) / 16];

  for (let k = 0; k < cortes.length - 1; k++) {
    const a = nodo(cortes[k]), b = nodo(cortes[k + 1]);
    tramo(a, b);
    plana(a, b, atras(cortes[k + 1]), atras(cortes[k]), T, 'concreto', TECHO);
    // roof handrail
    w(a, b, T + 1.1, T + 1.18, 'metal', 0xb9bbb8);
  }
  for (let i = 0; i <= NB; i++) {
    const p = nodo(i);
    aleta(p, p[2], p[3]);
    w([p[0] - 0.04, p[1]], [p[0] + 0.04, p[1]], T, T + 1.18, 'metal', 0xb9bbb8);
  }
  for (let i = 0; i < NB; i++) {
    const a = nodo(i), b = nodo(i + 1);
    const g = desp(a, b, 0.09);
    // central window mullion
    const mx = (g[0][0] + g[1][0]) / 2, mz = (g[0][1] + g[1][1]) / 2;
    const ux = (b[0] - a[0]) / PASO * 0.05, uz = (b[1] - a[1]) / PASO * 0.05;
    w([mx - ux, mz - uz], [mx + ux, mz + uz], PB, T, 'metal', 0x4a3a35);
    // light blinds in some windows
    for (let j = 3; j < NP; j++) {
      if ((i * 7 + j * 3 + ((i * j) % 4)) % 5 === 0) {
        const y = PB + j * hp;
        const q = desp(a, b, 0.07);
        w(q[0], q[1], y + 1.28, y + 1.95, 'vidrio', PALIDO);
      }
    }
  }

  // back facade (traversed right to left)
  tramo([FX, FZ], [BX, BZ]);
  tramo([BX, BZ], [18.7, BZ]);
  {
    const lx = BX - FX, lz = BZ - FZ, l = Math.sqrt(lx * lx + lz * lz);
    for (let i = 0; i < 17; i++)
      aleta([FX + lx * i / 17, FZ + lz * i / 17], lx / l, lz / l);
    for (let i = 0; i <= 9; i++)
      aleta([BX - (BX - 18.9) * i / 9, BZ], -1, 0);
  }

  // left end: beige blank block and brick strip
  caja(6.4, 15.5, 0, 61, 81.2, 95.6, 'liso', BEIGE);
  caja(15.5, 18.7, 0, T + 0.5, 81.7, BZ, 'ladrillo', LAD);
  for (let j = 1; j < NP; j += 2) {
    const y = PB + j * hp;
    pano('frente', 6.4, 15.5, y, y + 0.05, 81.18, 'liso', 0x99937f);
    pano('izq', 81.2, 95.6, y, y + 0.05, 6.38, 'liso', 0x99937f);
    pano('fondo', 6.4, 15.5, y, y + 0.05, 95.62, 'liso', 0x99937f);
  }
  for (let i = 1; i < 5; i++) {
    const x = 6.4 + 9.1 * i / 5;
    pano('frente', x, x + 0.05, 0, 61, 81.18, 'liso', 0x99937f);
    pano('fondo', x, x + 0.05, 0, 61, 95.62, 'liso', 0x99937f);
  }
  for (let i = 1; i < 8; i++) {
    const z = 81.2 + 14.4 * i / 8;
    pano('izq', z, z + 0.05, 0, 61, 6.38, 'liso', 0x99937f);
  }
  for (let j = 0; j < NP; j++) {
    const y = PB + j * hp + hp - 0.32;
    pano('frente', 15.5, 18.7, y, y + 0.1, 81.68, 'liso', 0x55382f);
  }

  // right end: beige end wall
  {
    const f = pt(84.05, 0), f0 = pt(84.05, 0.4), f1 = pt(86.25, 0.4);
    const b1 = [98.6, 125.55], b0 = [FX, FZ];
    w(f, f0, 0, 61, 'liso', BEIGE);
    w(f0, f1, 0, 61, 'liso', BEIGE);
    w(f1, b1, 0, 61, 'liso', BEIGE);
    w(b1, b0, 0, 61, 'liso', BEIGE);
    w(b0, f, T, 61, 'liso', BEIGE);
    plana(f0, f1, b1, b0, 61, 'concreto', BEIGE);
    for (let j = 1; j < NP; j += 2) {
      const y = PB + j * hp;
      w([f1[0] + 0.03, f1[1]], [b1[0] + 0.03, b1[1]], y, y + 0.05, 'liso', 0x99937f);
    }
  }

  // left brick penthouse with chamfered corners
  {
    const y0 = T - 0.1, y1 = 64;
    caja(10, 30, y0, y1, 83.6, 92.4, 'ladrillo', LAD);
    w([10, 83.6], [11.6, 82], y0, y1, 'ladrillo', LAD);
    w([11.6, 82], [28.4, 82], y0, y1, 'ladrillo', LAD);
    w([28.4, 82], [30, 83.6], y0, y1, 'ladrillo', LAD);
    w([10, 92.4], [11.6, 94], y0, y1, 'ladrillo', LAD);
    w([11.6, 94], [28.4, 94], y0, y1, 'ladrillo', LAD);
    w([28.4, 94], [30, 92.4], y0, y1, 'ladrillo', LAD);
    plana([10, 83.6], [11.6, 82], [28.4, 82], [30, 83.6], y1, 'concreto', 0x6b5a52);
    plana([10, 92.4], [11.6, 94], [28.4, 94], [30, 92.4], y1, 'concreto', 0x6b5a52);
  }
  // right brick penthouse, aligned with the oblique wing
  {
    const a = pt(66, -1.2), b = pt(81, -1.2), c = pt(81, -12), d = pt(66, -12);
    const y0 = T - 0.1, y1 = 63.8;
    w(a, b, y0, y1, 'ladrillo', LAD);
    w(b, c, y0, y1, 'ladrillo', LAD);
    w(c, d, y0, y1, 'ladrillo', LAD);
    w(d, a, y0, y1, 'ladrillo', LAD);
    plana(a, b, c, d, y1, 'concreto', 0x6b5a52);
  }

  // lattice antennas
  const antena = (x, z, alto, r) => {
    const y0 = 63.9, y1 = 63.9 + alto;
    for (const sx of [-r, r]) for (const sz of [-r, r])
      caja(x + sx - 0.04, x + sx + 0.04, y0, y1, z + sz - 0.04, z + sz + 0.04, 'metal', METAL);
    const n = Math.round(alto / 1.2);
    for (let i = 1; i <= n; i++) {
      const y = y0 + alto * i / n;
      caja(x - r, x + r, y - 0.06, y, z - r, z + r, 'metal', METAL);
    }
    caja(x - 0.03, x + 0.03, y1 - 0.1, y1 + 1, z - 0.03, z + 0.03, 'metal', METAL);
  };
  antena(16, 86, 9.5, 0.3);
  antena(26.7, 86, 14.8, 0.35);
  caja(20.45, 20.55, 63.9, 71, 85.95, 86.05, 'metal', METAL);
  caja(11.95, 12.05, 63.9, 66, 84.95, 85.05, 'metal', METAL);
  caja(11.4, 12.6, 65.2, 65.3, 84.96, 85.04, 'metal', METAL);
}
