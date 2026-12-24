export const medidas = { ancho: 32.1, fondo: 20.0, alto: 38.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xae9a80, LAD2 = 0xa28e75, LADO = 0x8f7d68, NEGRO = 0x1d2024, VID = 0x3d4a55;
  const BLANCO = 0xd6d3cb, MADERA = 0x70492f, PANEL = 0x343845, GRIS = 0x85827c;
  const X1 = 32.0, Z1 = 20.0;
  const POD = 5.3, SOF = 7.9, BASE = 9.0, H = 3.5, N = 8, TOP = BASE + H * N;

  // ---------- PODIUM ----------
  const PX = 2.2, PZ = 19.9;
  caja(PX, X1, 0, POD, 0.9, PZ, 'ladrillo', LAD);
  caja(PX, X1, 4.1, POD, 0, 0.9, 'ladrillo', LAD);
  const bay = 3.65, ancho = 2.85, b0 = PX + 0.8;
  let prev = PX;
  for (let i = 0; i < 8; i++) {
    const a = b0 + i * bay, b = a + ancho;
    caja(prev, a, 0, 4.1, 0, 0.9, 'ladrillo', LAD);
    prev = b;
    if (i < 2) {
      // blind brick niches
      caja(a, b, 0, 0.25, 0.1, 0.9, 'ladrillo', LADO);
      pano('frente', a, b, 0.25, 4.1, 0.88, 'ladrillo', LADO);
      continue;
    }
    caja(a, b, 0, 0.2, 0.3, 0.9, 'concreto', 0x55524d);
    caja(a, b, 0.2, 4.1, 0.5, 0.9, 'liso', NEGRO);
    if (i === 2 || i === 6) {
      // entrances: transom and glazed doors
      ventana('frente', a, b, 3.3, 4.1, 0.5, {vidrio: VID, marco: NEGRO, nx: 2});
      ventana('frente', a, a + 0.75, 0.2, 3.3, 0.5, {vidrio: VID, marco: NEGRO});
      ventana('frente', a + 0.75, a + 2.1, 0.2, 3.3, 0.5, {vidrio: 0x4a5860, marco: NEGRO, nx: 2});
      ventana('frente', a + 2.1, b, 0.2, 3.3, 0.5, {vidrio: VID, marco: NEGRO});
      for (const dx of [1.33, 1.5]) {
        caja(a + dx, a + dx + 0.04, 1.0, 2.0, 0.4, 0.5, 'metal', 0xb8babb);
      }
    } else {
      ventana('frente', a, b, 0.2, 4.1, 0.5, {vidrio: i === 7 ? 0x2f5f68 : VID, marco: NEGRO, nx: 2});
      caja(a, b, 3.12, 3.19, 0.42, 0.5, 'metal', NEGRO);
      if (i === 3 || i === 4) {
        const yb = i === 3 ? 3.7 : 3.24;
        pano('frente', a + 0.08, a + ancho / 2 - 0.04, yb, 4.02, 0.47, 'liso', 0xc9ccca);
        pano('frente', a + ancho / 2 + 0.04, b - 0.08, yb, 4.02, 0.47, 'liso', 0xc9ccca);
      }
    }
  }
  caja(prev, X1, 0, 4.1, 0, 0.9, 'ladrillo', LAD);

  // round Starbucks logo
  const octo = (cx, cy, r, z, col) => {
    const k = r * 0.414;
    cuad([cx - k, cy - r, z], [cx + k, cy - r, z], [cx + r, cy - k, z], [cx - r, cy - k, z], 'liso', col);
    cuad([cx - r, cy - k, z], [cx + r, cy - k, z], [cx + r, cy + k, z], [cx - r, cy + k, z], 'liso', col);
    cuad([cx - r, cy + k, z], [cx + r, cy + k, z], [cx + k, cy + r, z], [cx - k, cy + r, z], 'liso', col);
  };
  const lx = b0 + 2 * bay + 2.45;
  octo(lx, 2.75, 0.36, 0.43, 0xe8ece8);
  octo(lx, 2.75, 0.32, 0.415, 0x17694a);
  octo(lx, 2.75, 0.17, 0.40, 0xe8ece8);
  octo(lx, 2.75, 0.10, 0.385, 0x17694a);
  pano('frente', b0 + 2 * bay + 0.14, b0 + 2 * bay + 0.66, 1.1, 1.85, 0.43, 'liso', 0xd5dedb);

  // signs on the brick lintel
  const s3 = b0 + 3 * bay;
  aviso('frente', s3 - 0.7, s3 + 3.5, 4.42, 4.92, -0.03, 'STARBUCKS COFFEE', {fondo: LAD, tinta: 0x24221f});
  const s5 = b0 + 5 * bay;
  aviso('frente', s5 + 1.7, s5 + 4.6, 4.55, 5.1, -0.03, "L'ORÉAL", {fondo: LAD, tinta: 0x2b2825});
  aviso('frente', s5 + 2.4, s5 + 4.2, 4.28, 4.52, -0.03, 'ACADEMIA', {fondo: LAD, tinta: 0x2b2825});
  const s7 = b0 + 7 * bay;
  caja(s7 - 0.05, s7 + 2.3, 4.25, 5.2, -0.05, 0, 'metal', 0x3a3a38);
  aviso('frente', s7 + 0.0, s7 + 2.25, 4.3, 5.15, -0.07, 'CAFAM', {fondo: LAD, tinta: 0x24333a});

  // podium back
  for (let i = 0; i < 8; i++) {
    const a = b0 + i * bay;
    ventana('fondo', a, a + ancho, i % 3 === 1 ? 0.1 : 1.4, 3.6, PZ, {vidrio: VID, marco: NEGRO, nx: 2});
  }

  // side access: steps and raised landing under the overhang
  for (let k = 0; k < 10; k++) {
    caja(0.4, PX, 0, 0.26 * (k + 1), 8 + k * 0.4, 8.4 + k * 0.4, 'concreto', 0x9c968b);
  }
  caja(0.4, PX, 0, 2.6, 12, PZ, 'ladrillo', LAD2);
  caja(0.1, 0.4, 0, 2.9, 7.8, PZ, 'ladrillo', LAD);
  baranda('izq', 12, PZ - 0.1, 2.9, 0.25, {alto: 0.9, color: 0x8a8f90, vidrio: 0xa9bcc0});
  ventana('izq', 13, 15.6, 2.6, 4.9, PX, {vidrio: VID, marco: NEGRO, nx: 2});

  // ---------- OPEN TERRACE ----------
  // tapered white columns
  const columna = (cx, cz) => {
    const wb = 0.42, wt = 0.68, db = 0.5, dt = 0.95;
    const B = [[cx - wb, POD, cz - db], [cx + wb, POD, cz - db], [cx + wb, POD, cz + db], [cx - wb, POD, cz + db]];
    const T = [[cx - wt, SOF, cz - dt], [cx + wt, SOF, cz - dt], [cx + wt, SOF, cz + dt], [cx - wt, SOF, cz + dt]];
    for (let q = 0; q < 4; q++) {
      const n = (q + 1) % 4;
      cuad(B[q], B[n], T[n], T[q], 'concreto', q % 2 ? 0xc2bfb7 : BLANCO);
    }
  };
  for (const i of [0, 1, 3, 5, 7]) {
    const cx = b0 + i * bay - 0.4 + (i === 0 ? 0.25 : 0);
    columna(cx, 1.35);
    columna(cx, 18.3);
  }
  columna(2.85, 9.8);
  // recessed glazed core
  caja(9, 30.5, POD, SOF, 7.5, 16.5, 'liso', 0x3a332d);
  for (let i = 0; i < 6; i++) {
    const a = 9.2 + i * 3.55;
    ventana('frente', a, a + 3.35, POD + 0.05, SOF - 0.1, 7.5, {vidrio: 0x36424a, marco: NEGRO, nx: 2});
  }
  baranda('izq', 2.2, 17.4, POD, 2.4, {alto: 0.95, color: 0x8a8f90, vidrio: 0xa9bcc0});
  baranda('fondo', 3, X1 - 0.3, POD, 19.7, {alto: 0.95, color: 0x8a8f90, vidrio: 0xa9bcc0});

  // ---------- TRANSFER BAND ----------
  caja(0, X1, SOF, BASE, 0, Z1, 'ladrillo', LAD);
  const ys = SOF - 0.02, yw = SOF - 0.04;
  cuad([0.35, ys, 0.35], [X1 - 0.1, ys, 0.35], [X1 - 0.1, ys, 19.65], [0.35, ys, 19.65], 'liso', NEGRO);
  cuad([0.65, yw, 0.65], [X1 - 0.3, yw, 0.65], [X1 - 0.3, yw, 19.35], [0.65, yw, 19.35], 'liso', MADERA);
  for (let i = 0; i < 38; i++) {
    const z = 0.9 + i * 0.49, y = SOF - 0.055;
    cuad([0.65, y, z], [X1 - 0.3, y, z], [X1 - 0.3, y, z + 0.13], [0.65, y, z + 0.13], 'liso', 0x4a2f20);
  }

  // ---------- TOWER ----------
  const D = 1.1, XC = 1.6;
  caja(XC, X1, BASE, TOP, D, Z1 - D, 'ladrillo', LAD);

  // sawtooth cells: oblique brick blade + oblique window, staggered per floor
  const W = 2.42;
  const inicio = [4.4, 3.24, 2.61, 2.22, 3.26, 2.08, 1.8, 1.75];
  const fr = [0.52, 0.66, 0.44, 0.6, 0.55, 0.42, 0.34, 0.5, 0.38];
  const XR = X1 - 0.3;
  const fachada = (atras) => {
    const zz = z => atras ? Z1 - z : z;
    const bloque = (a, b, y0, y1, d, c) =>
      caja(a, b, y0, y1, atras ? Z1 - d : 0, atras ? Z1 : d, 'ladrillo', c);
    for (let r = 0; r < N; r++) {
      const y0 = BASE + r * H, y1 = y0 + H - 0.28, s = inicio[r];
      bloque(0, s, y0, y0 + H, D, LAD);
      bloque(XR, X1, y0, y0 + H, D, LAD);
      bloque(s, XR, y1, y0 + H, D, LAD2);
      for (let j = 0; j < 14; j++) {
        const a = s + j * W;
        if (a >= XR - 0.01) break;
        const b = Math.min(a + W, XR);
        if (b - a < 1.0) { bloque(a, b, y0, y1, D, LAD); break; }
        const f = fr[(j * 2 + r * 5 + (atras ? 3 : 0)) % fr.length];
        const m = a + 0.12 + (b - a - 0.12) * f;
        const dz = 1.02, fz = 0.12;
        bloque(a, a + 0.12, y0, y1, 0.14, LAD);
        cuad([a + 0.12, y0, zz(0.02)], [m, y0, zz(dz)], [m, y1, zz(dz)], [a + 0.12, y1, zz(0.02)], 'ladrillo', LAD2);
        const P = (t, y, o) => [m + (b - m) * t, y, zz(dz + (fz - dz) * t - o)];
        const tira = (t0, t1, ya, yb, o, mat, c) =>
          cuad(P(t0, ya, o), P(t1, ya, o), P(t1, yb, o), P(t0, yb, o), mat, c);
        tira(0, 1, y0, y1, 0, 'vidrio', (j * 3 + r) % 7 === 0 ? 0x75858b : VID);
        const g = 0.08 / Math.hypot(b - m, dz - fz);
        tira(0, g, y0, y1, 0.04, 'metal', NEGRO);
        tira(1 - g, 1, y0, y1, 0.04, 'metal', NEGRO);
        tira(0, 1, y0, y0 + 0.1, 0.04, 'metal', NEGRO);
        tira(0, 1, y1 - 0.08, y1, 0.04, 'metal', NEGRO);
        tira(0, 1, y0 + 0.78, y0 + 0.87, 0.04, 'metal', NEGRO);
      }
    }
  };
  fachada(false);
  fachada(true);

  // ---------- LEFT SIDE: brick frame, glass column, folded stair panels ----------
  const ZG = 14.6, ZE = Z1 - D;
  pano('izq', D, ZG, BASE, TOP, XC - 0.02, 'liso', 0x17191e);
  caja(0.35, XC, BASE, TOP, ZG, ZE, 'liso', NEGRO);
  for (let r = 0; r < N; r++) {
    const y = BASE + r * H;
    ventana('izq', ZG + 0.1, ZE - 0.05, y + 0.3, y + H, 0.35, {vidrio: 0x5c6f7b, marco: 0x2a3038, nx: 2});
    // landing slab
    caja(0.6, XC, y, y + 0.18, D, 5.2, 'concreto', 0x3c3e44);
    // folded dark band: sloping flight, then level landing
    const pts = [[ZG, y + 0.12], [5.6, y + 1.45], [D, y + 1.45]];
    const hb = 1.9, xa = 0.2, xb = 0.42;
    for (let k = 0; k < 2; k++) {
      const [za, ya] = pts[k], [zb, yb] = pts[k + 1];
      const c = k ? 0x3a3e4b : PANEL;
      cuad([xa, ya, za], [xa, yb, zb], [xa, yb + hb, zb], [xa, ya + hb, za], 'liso', c);
      cuad([xb, ya, za], [xb, yb, zb], [xb, yb + hb, zb], [xb, ya + hb, za], 'liso', 0x24272f);
      cuad([xa, ya, za], [xa, yb, zb], [xb, yb, zb], [xb, ya, za], 'liso', 0x24272f);
      cuad([xa, ya + hb, za], [xa, yb + hb, zb], [xb, yb + hb, zb], [xb, ya + hb, za], 'liso', 0x4a4e5a);
    }
  }

  // ---------- RIGHT SIDE: mostly blank brick with a few windows ----------
  for (let r = 0; r < N; r++) {
    const y = BASE + r * H;
    for (const z of [4.2, 9.1, 14]) {
      ventana('der', z, z + 1.8, y + 0.5, y + 2.9, X1, {vidrio: VID, marco: NEGRO});
    }
  }

  // ---------- ROOF ----------
  const R0 = TOP + 0.25, RA = 37.7, PA = 38.1, PB = 37.5, ZS = 8.2;
  caja(0, X1, TOP, R0, 0, Z1, 'ladrillo', LAD);
  // higher front part, stepped down toward the back
  caja(0, X1, R0, RA, 0, ZS, 'ladrillo', LAD);
  caja(0, X1, RA, PA, 0, 0.25, 'ladrillo', LAD);
  caja(0, X1, RA, PA, ZS - 0.25, ZS, 'ladrillo', LAD);
  caja(0, 0.25, RA, PA, 0.25, ZS - 0.25, 'ladrillo', LAD);
  caja(X1 - 0.25, X1, RA, PA, 0.25, ZS - 0.25, 'ladrillo', LAD);
  techo(0.25, X1 - 0.25, 0.25, ZS - 0.25, RA + 0.02, 'concreto', GRIS);
  // lower back part
  caja(0, X1, R0, PB, Z1 - 0.25, Z1, 'ladrillo', LAD);
  caja(0, 0.25, R0, PB, ZS, Z1 - 0.25, 'ladrillo', LAD);
  caja(X1 - 0.25, X1, R0, PB, ZS, Z1 - 0.25, 'ladrillo', LAD);
  techo(0.25, X1 - 0.25, ZS, Z1 - 0.25, R0 + 0.02, 'concreto', GRIS);
  // plant rooms and equipment
  caja(12, 19, R0, 38.6, 10.5, 15.5, 'concreto', 0x9a9388);
  pano('fondo', 14, 15, R0 + 0.03, 38.4, 15.52, 'metal', 0x4a4d50);
  for (let i = 0; i < 4; i++) {
    const x = 21 + i * 2.3;
    caja(x, x + 1.5, R0, 38.3, 11.5, 13, 'metal', 0xa4a7a8);
    techo(x + 0.25, x + 1.25, 11.75, 12.75, 38.32, 'metal', 0x3b3e41);
  }
}
