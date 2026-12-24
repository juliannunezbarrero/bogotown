export const medidas = { ancho: 8.0, fondo: 24.6, alto: 6.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdedfde, BLANCO2 = 0xcfd0cd, NEGRO = 0x17181d, VERDE = 0x7cc242, GRIS = 0xa9adb0;
  const REJA = 0xc9c8c1, LADR = 0x9a5f4c, OSC = 0x33312f, TEJA = 0x7d5b48;
  const W = 7.98, F = 24.6;
  const xa = 0.85, xb = 7.13;      // opening between the pilasters
  const yR = 3.45, yS = 6.1;       // top of grille, top of sign
  const zG = 1.2;                  // recessed shopfront plane

  // ---------- Massing ----------
  caja(0, xa, 0, 6.28, 0, 0.95, 'liso', BLANCO);
  caja(xb, W, 0, 6.28, 0, 0.95, 'liso', BLANCO);
  caja(0, xa + 0.04, 6.28, 6.4, -0.05, 1.0, 'ladrillo', TEJA);
  caja(xb - 0.04, W, 6.28, 6.4, -0.05, 1.0, 'ladrillo', TEJA);
  // side party walls, rising as low parapets
  caja(0, 0.2, 0, 5.65, 0.95, F, 'concreto', BLANCO2);
  caja(W - 0.2, W, 0, 5.65, 0.95, F, 'concreto', BLANCO2);
  // main hall
  caja(0.2, W - 0.2, 0, 4.85, zG, F, 'concreto', BLANCO2);
  // wall above the recess, behind the sign
  caja(xa, xb, yR, 5.95, 0.4, zG + 0.25, 'liso', 0x4a4a4c);
  caja(0.2, W - 0.2, 4.85, 5.65, zG, zG + 0.25, 'concreto', BLANCO2);
  // recess floor
  caja(xa, xb, 0, 0.08, 0, zG, 'ladrillo', LADR);

  // ---------- Roof: metal sheet sloping to the back ----------
  const z0 = zG + 0.25, y0 = 5.5, y1 = 4.88;
  inclinado(0.2, W - 0.2, y0, z0, y1, F, 'metal', 0x8b8f90);
  for (let i = 1; i < 13; i++) {
    const x = 0.2 + i * (W - 0.4) / 13;
    inclinado(x - 0.04, x + 0.04, y0 + 0.02, z0, y1 + 0.02, F, 'metal', 0x73787a);
  }
  const yEn = z => y0 + (y1 - y0) * (z - z0) / (F - z0) + 0.035;
  for (const z of [5, 11, 17]) {
    inclinado(1.7, 2.5, yEn(z), z, yEn(z + 3), z + 3, 'liso', 0xc3cbc8);
    inclinado(5.4, 6.2, yEn(z), z, yEn(z + 3), z + 3, 'liso', 0xc3cbc8);
  }

  // ---------- Recessed shopfront ----------
  const n = 5, pasoV = (xb - xa) / n;
  for (let i = 0; i < n; i++) {
    const a = xa + i * pasoV;
    ventana('frente', a + 0.05, a + pasoV - 0.05, 0.3, 2.65, zG, {vidrio: 0x34414a, marco: 0x77736c, grosor: 0.06, nx: 1, ny: 2});
  }
  pano('frente', xa, xb, 0.08, 0.3, zG - 0.01, 'liso', 0x6d6a66);
  pano('frente', xa, xb, 2.65, yR, zG - 0.01, 'liso', OSC);
  for (let k = 0; k < 6; k++) {
    const y = 2.74 + k * 0.115;
    caja(xa, xb, y, y + 0.045, zG - 0.06, zG, 'metal', 0x6b6863);
  }
  for (let i = 1; i < n; i++) {
    const x = xa + i * pasoV;
    caja(x - 0.05, x + 0.05, 0.08, yR, zG - 0.12, zG, 'metal', 0x625a50);
  }

  // ---------- Security grille ----------
  const gz = 0.24;
  caja(xa, xb, yR - 0.08, yR, gz - 0.03, gz + 0.05, 'metal', REJA);
  caja(xa, xb, 0.08, 0.17, gz - 0.02, gz + 0.04, 'metal', REJA);
  const nb = 38, pb = (xb - xa) / nb;
  for (let i = 0; i <= nb; i++) {
    const poste = i === 0 || i === nb || i === 10 || i === 19 || i === 28;
    const g = poste ? 0.034 : 0.014;
    const x = Math.min(xb - g, Math.max(xa + g, xa + i * pb));
    caja(x - g, x + g, 0.08, yR - 0.04, gz - (poste ? 0.025 : 0.01), gz + 0.03, 'metal', REJA);
  }
  // short staggered crossbars
  for (let i = 0; i < nb; i++) {
    const des = i % 2 === 0 ? 0.42 : 0.7;
    for (let k = 0; k < 6; k++) {
      const y = des + k * 0.54;
      if (y > yR - 0.15) continue;
      pano('frente', xa + i * pb, xa + (i + 1) * pb, y, y + 0.032, gz, 'metal', REJA);
    }
  }
  caja(xa + 19 * pb - 0.12, xa + 19 * pb + 0.12, 1.1, 1.32, gz - 0.04, gz + 0.03, 'metal', 0x9b9a94);

  // ---------- Sign ----------
  caja(xa, xb, yR, yS, 0.1, 0.4, 'liso', NEGRO);
  caja(xa, xb, yR, yR + 0.04, 0.08, 0.1, 'metal', 0x3a3b40);
  caja(xa, xb, yS - 0.04, yS, 0.08, 0.1, 'metal', 0x3a3b40);
  const zs = 0.085;
  aviso('frente', 3.95, 5.4, 5.3, 5.63, zs, 'Colchones', {fondo: NEGRO, tinta: GRIS});
  aviso('frente', 3.15, 4.6, 4.62, 5.28, zs, 'Sleep', {fondo: NEGRO, tinta: 0xb9bdbf});
  aviso('frente', 4.62, 6.17, 4.62, 5.28, zs, 'Green', {fondo: NEGRO, tinta: VERDE});
  aviso('frente', 3.1, 6.25, 4.15, 4.55, zs, 'fabricando sueños', {fondo: NEGRO, tinta: VERDE});

  const disco = (cx, cy, rx, ry, z, color, m) => {
    for (let i = 0; i < m; i++) {
      const t0 = -1.45 + 2.9 * i / m, t1 = -1.45 + 2.9 * (i + 1) / m;
      const w0 = rx * Math.cos(t0), w1 = rx * Math.cos(t1);
      const h0 = cy + ry * Math.sin(t0), h1 = cy + ry * Math.sin(t1);
      cuad([cx - w0, h0, z], [cx + w0, h0, z], [cx + w1, h1, z], [cx - w1, h1, z], 'liso', color);
    }
  };
  disco(6.38, 5.27, 0.15, 0.15, zs, 0xa6d67c, 6);
  aviso('frente', 6.31, 6.45, 5.19, 5.35, zs - 0.01, 'R', {fondo: 0xa6d67c, tinta: 0x2e5a22});

  // green crescent
  const cx = 2.2, cy = 4.76, R = 0.8, ns = 20;
  const ang = i => (65 + 215 * i / ns) * Math.PI / 180;
  const gr = i => 0.015 + 0.15 * Math.sin(Math.PI * i / ns);
  for (let i = 0; i < ns; i++) {
    const a = ang(i), b = ang(i + 1), ra = R - gr(i), rb = R - gr(i + 1);
    cuad([cx + R * Math.cos(a), cy + R * Math.sin(a), zs], [cx + R * Math.cos(b), cy + R * Math.sin(b), zs],
         [cx + rb * Math.cos(b), cy + rb * Math.sin(b), zs], [cx + ra * Math.cos(a), cy + ra * Math.sin(a), zs], 'liso', VERDE);
  }
  // koalas
  disco(2.02, 5.17, 0.13, 0.13, zs, GRIS, 6);
  disco(2.52, 5.17, 0.13, 0.13, zs, GRIS, 6);
  disco(2.27, 5.02, 0.27, 0.25, zs - 0.005, GRIS, 8);
  disco(2.2, 4.45, 0.31, 0.36, zs, GRIS, 8);
  disco(2.25, 4.45, 0.21, 0.26, zs - 0.005, NEGRO, 8);
  disco(2.33, 4.55, 0.16, 0.15, zs - 0.01, GRIS, 6);
  disco(2.27, 4.96, 0.05, 0.08, zs - 0.01, NEGRO, 5);
  disco(2.16, 5.06, 0.03, 0.03, zs - 0.01, NEGRO, 4);
  disco(2.38, 5.06, 0.03, 0.03, zs - 0.01, NEGRO, 4);
  // leaves
  cuad([2.42, 4.1, zs], [2.62, 4.16, zs], [2.95, 4.55, zs], [2.58, 4.4, zs], 'liso', VERDE);
  cuad([2.42, 4.1, zs], [2.68, 4.02, zs], [2.92, 4.14, zs], [2.66, 4.2, zs], 'liso', 0x5fa535);

  // floodlights above the sign
  for (const x of [2.5, 4.75]) {
    caja(x - 0.02, x + 0.02, yS, 6.3, 0.2, 0.24, 'metal', 0x3c3d40);
    caja(x - 0.02, x + 0.02, 6.26, 6.3, -0.4, 0.24, 'metal', 0x3c3d40);
    caja(x - 0.15, x + 0.15, 6.2, 6.32, -0.55, -0.38, 'metal', 0x2b2c2f);
  }

  // ---------- Right pilaster details ----------
  caja(7.33, 7.75, 1.22, 1.92, -0.05, 0, 'metal', 0xc4c6c5);
  pano('frente', 7.38, 7.7, 1.28, 1.52, -0.055, 'liso', 0xd8d9d7);
  pano('frente', 7.44, 7.64, 1.62, 1.84, -0.055, 'liso', 0x55595b);
  caja(7.48, 7.64, 4.55, 4.68, -0.14, 0, 'metal', 0xb4b6b5);
  // vertical COLCHONES lettering on the side of the pilaster
  const letras = 'COLCHONES';
  for (let i = 0; i < letras.length; i++) {
    const y = 5.1 - i * 0.39;
    aviso('der', 0.2, 0.72, y - 0.38, y, W + 0.01, letras[i], {fondo: BLANCO, tinta: 0x7fae62});
  }
  // weathered plinths
  caja(0, xa, 0, 0.22, -0.015, 0, 'concreto', 0xaaa9a4);
  caja(xb, W, 0, 0.22, -0.015, 0, 'concreto', 0xaaa9a4);

  // ---------- Back facade (inferred) ----------
  rejilla(0.7, 7.3, 3.0, 4.1, 4, 1, (a, b, c, d) => {
    ventana('fondo', a, b, c, d, F - 0.08, {vidrio: 0x46545c, marco: 0x8a8c8b, saliente: 0.06, nx: 3, ny: 1});
    pano('fondo', a, b, c, d, F, 'vidrio', 0x46545c);
  }, {margenX: 0.2, margenY: 0.05});
  pano('fondo', 1.0, 2.0, 0, 2.2, F, 'metal', 0x72777a);
}
