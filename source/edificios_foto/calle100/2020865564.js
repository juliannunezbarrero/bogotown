export const medidas = { ancho: 15.9, fondo: 39.6, alto: 8.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LONA = 0xe3e4e6, LONA2 = 0xd3d5d6, GRIS = 0x5d646b, NEGRO = 0x17181b;
  const AZUL = 0x1c56c4, AZUL2 = 0x1746a3, TINTA = 0x22398c, OSC = 0x34383c;
  const X0 = 0.2, X1 = 15.65, EAVE = 5.2, RISE = 3.25;
  const ZA = 3.2, ZM = 21.1, ZB = 39.0;

  // ---------- Main volumes ----------
  caja(X0, X1, 0, EAVE, 6.0, ZM, 'liso', LONA);
  caja(X0, X1, 0, EAVE, ZM, ZB, 'liso', LONA);
  // white banner band over the open front
  caja(X0, X1, 3.15, EAVE, ZA, 6.0, 'liso', LONA);

  // ---------- Barrel vault roofs ----------
  const N = 18, T0 = 25 * Math.PI / 180;
  function perfil(z0, z1){
    const c = (z0 + z1) / 2, a = (z1 - z0) / 2, pts = [];
    for (let i = 0; i <= N; i++){
      const t = T0 + (Math.PI - 2 * T0) * i / N;
      const z = c - a * Math.cos(t) / Math.cos(T0);
      const y = EAVE + RISE * (Math.sin(t) - Math.sin(T0)) / (1 - Math.sin(T0));
      pts.push([z, Math.max(EAVE, y)]);
    }
    return pts;
  }
  const BAHIAS = 6;
  const tonos = [0x8d8c86, 0x949389, 0x8f8e88, 0xb0afa9, 0x98978f, 0xa09f98];
  function boveda(z0, z1){
    const p = perfil(z0, z1), w = (X1 - X0) / BAHIAS;
    for (let i = 0; i < N; i++){
      const [za, ya] = p[i], [zb, yb] = p[i + 1];
      for (let b = 0; b < BAHIAS; b++){
        const xa = X0 + b * w, xb = xa + w;
        cuad([xa, ya, za], [xb, ya, za], [xb, yb, zb], [xa, yb, zb], 'liso', tonos[b]);
      }
      // seams over the arches
      for (let b = 0; b <= BAHIAS; b++){
        const xc = Math.min(X1 - 0.06, Math.max(X0 + 0.06, X0 + b * w));
        const col = (b === 0 || b === BAHIAS) ? 0xc9cac8 : 0x77766f;
        cuad([xc - 0.06, ya + 0.04, za], [xc + 0.06, ya + 0.04, za],
             [xc + 0.06, yb + 0.04, zb], [xc - 0.06, yb + 0.04, zb], 'liso', col);
      }
      // arched gable ends
      cuad([X0, EAVE, za], [X0, EAVE, zb], [X0, yb, zb], [X0, ya, za], 'liso', LONA);
      cuad([X1, EAVE, za], [X1, EAVE, zb], [X1, yb, zb], [X1, ya, za], 'liso', LONA2);
      // rim piping of the gable
      cuad([X0 - 0.03, Math.max(EAVE - 0.05, ya - 0.14), za], [X0 - 0.03, Math.max(EAVE - 0.05, yb - 0.14), zb],
           [X0 - 0.03, yb + 0.04, zb], [X0 - 0.03, ya + 0.04, za], 'liso', 0xbfc1c2);
      cuad([X1 + 0.03, Math.max(EAVE - 0.05, ya - 0.14), za], [X1 + 0.03, Math.max(EAVE - 0.05, yb - 0.14), zb],
           [X1 + 0.03, yb + 0.04, zb], [X1 + 0.03, ya + 0.04, za], 'liso', 0xbfc1c2);
    }
  }
  boveda(ZA, ZM);
  boveda(ZM, ZB);

  // eave tubes and valley gutter
  caja(X0 - 0.05, X1 + 0.05, EAVE - 0.1, EAVE + 0.1, ZA - 0.06, ZA + 0.12, 'metal', GRIS);
  caja(X0, X1, EAVE - 0.1, EAVE + 0.12, ZM - 0.15, ZM + 0.15, 'metal', GRIS);
  caja(X0 - 0.05, X1 + 0.05, EAVE - 0.1, EAVE + 0.1, ZB - 0.12, ZB + 0.06, 'metal', GRIS);

  // ---------- Banner on the main facade ----------
  caja(X0, X1, 3.1, 3.2, ZA - 0.03, ZA + 0.1, 'metal', 0x8d9297);
  aviso('frente', 3.5, 8.5, 3.4, 4.9, ZA - 0.04, 'PÁDEL100', {fondo: LONA, tinta: TINTA});
  aviso('frente', 10.0, 12.9, 3.75, 4.4, ZA - 0.04, '@PADELCIEN', {fondo: LONA, tinta: TINTA});
  for (let i = 1; i < 8; i++){
    const x = X0 + i * (X1 - X0) / 8;
    pano('frente', x - 0.025, x + 0.025, 4.85, 5.1, ZA - 0.02, 'metal', GRIS);
  }
  pano('frente', 13.05, 13.11, 3.2, 5.1, ZA - 0.02, 'metal', GRIS);

  // ---------- Open ground floor under the banner ----------
  pano('frente', X0, X1, 0, 3.15, 5.97, 'liso', OSC);
  for (let i = 0; i < 6; i++){
    const a = 3.9 + i * 1.9;
    ventana('frente', a, a + 1.75, 0.25, 2.85, 5.95,
      {vidrio: 0x34444c, marco: i % 2 ? AZUL : 0x2b2f33, grosor: 0.08, nx: 2, ny: 2});
  }
  const postes = [0.2, 3.65, 5.15, 6.7, 8.25, 9.7, 12.6, 15.5];
  for (const x of postes) caja(x, x + 0.13, 0, 3.15, 3.35, 3.48, 'metal', GRIS);
  for (const x of [0.2, 15.5]) caja(x, x + 0.13, 0, 3.15, 5.85, 6.0, 'metal', GRIS);

  // blue container
  caja(0.4, 3.55, 0, 2.75, 3.62, 5.94, 'metal', AZUL);
  for (let i = 0; i < 13; i++){
    const x = 0.5 + i * 0.235;
    caja(x, x + 0.11, 0.15, 2.6, 3.56, 3.62, 'metal', AZUL2);
  }
  for (let i = 0; i < 9; i++){
    const z = 3.75 + i * 0.24;
    caja(0.35, 0.4, 0.15, 2.6, z, z + 0.11, 'metal', AZUL2);
  }
  caja(0.36, 3.58, 2.65, 2.78, 3.54, 3.64, 'metal', 0x2461d2);
  caja(0.36, 3.58, 0, 0.13, 3.54, 3.64, 'metal', 0x123a86);

  // low planter behind the fence, built against the front posts
  caja(5.2, 9.75, 0, 0.55, 3.44, 4.05, 'concreto', 0x8b8375);
  caja(5.25, 9.72, 0.55, 0.95, 3.46, 4.0, 'liso', 0x3c4d2c);

  // black fence with heavier posts
  baranda('frente', 0.25, 9.8, 0, 3.28, {alto: 2.15, color: NEGRO, cada: 0.15});
  for (const x of [0.25, 3.75, 5.2, 6.5, 9.65])
    caja(x, x + 0.1, 0, 2.3, 3.23, 3.34, 'metal', NEGRO);

  // ---------- Black glazed pavilion, front right ----------
  const bx0 = 9.85, bx1 = 15.65, bz = 0.24;
  caja(bx0, bx1, 0, 3.2, bz, 3.2, 'liso', NEGRO);
  caja(bx0, bx1, 3.2, 3.32, bz, bz + 0.12, 'metal', 0x222428);
  caja(bx0, bx1, 3.2, 3.32, 3.02, 3.14, 'metal', 0x222428);
  caja(bx0, bx0 + 0.12, 3.2, 3.32, bz + 0.12, 3.02, 'metal', 0x222428);
  caja(bx1 - 0.12, bx1, 3.2, 3.32, bz + 0.12, 3.02, 'metal', 0x222428);
  techo(bx0 + 0.12, bx1 - 0.12, bz + 0.12, 3.02, 3.215, 'liso', 0x2c2e31);
  rejilla(bx0 + 0.2, bx1 - 0.12, 0.5, 2.8, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, bz, {vidrio: 0x28343b, marco: 0x202226, grosor: 0.05, saliente: 0.05});
  }, {margenX: 0.02, margenY: 0});
  // coloured balls along the bottom of the glass
  const bolas = [0xe5c02e, 0x3f78c4, 0xe9d9a0, 0xe5c02e, 0x7fb0d8];
  for (let i = 0; i < 44; i++){
    const x = bx0 + 0.3 + i * 0.119, h = 0.11 + 0.05 * ((i * 7) % 4) / 2;
    caja(x, x + 0.115, 0.55, 0.55 + h, 0.16, bz, 'liso', bolas[(i * 3 + (i >> 2)) % 5]);
  }
  // glazed right end
  ventana('der', 0.5, 2.95, 0.5, 2.8, bx1, {vidrio: 0x2c3a42, marco: 0x202226, grosor: 0.06, saliente: 0.05, nx: 2});
  // panel joints on the blind left side
  for (const z of [1.2, 2.15]) pano('izq', z, z + 0.03, 0.05, 3.15, bx0 - 0.015, 'metal', 0x35383c);
  // floodlight at the corner
  caja(bx0 + 0.15, bx0 + 0.5, 3.0, 3.12, 0.13, bz, 'metal', 0xb9bcc0);

  // ---------- Left side: gable logo, canvas and lower enclosure ----------
  const c1 = (ZA + ZM) / 2;
  aviso('izq', c1 - 2.3, c1 + 2.3, 6.2, 7.6, X0 - 0.05, 'PÁDEL', {fondo: LONA, tinta: TINTA});
  aviso('izq', c1 - 2.1, c1 + 2.1, 4.7, 6.15, X0 - 0.05, '100', {fondo: LONA, tinta: TINTA});
  aviso('izq', c1 - 1.3, c1 + 1.3, 4.1, 4.6, X0 - 0.05, 'BOGOTÁ', {fondo: LONA, tinta: 0x6b7280});

  function lateral(cara, p, s){
    pano(cara, 6.0, ZB, 0, 2.6, p + s * 0.02, 'metal', 0x6a7075);
    const q0 = Math.min(p, p + s * 0.08), q1 = Math.max(p, p + s * 0.08);
    caja(q0, q1, 2.55, 2.67, 6.0, ZB, 'metal', GRIS);
    for (let i = 0; i <= 11; i++){
      const z = 6.0 + i * (ZB - 6.12) / 11;
      caja(q0, q1, 0, 2.6, z, z + 0.12, 'metal', 0x474d53);
    }
    // canvas seams
    for (let i = 1; i < 8; i++){
      const z = 6.0 + i * (ZB - 6.0) / 8;
      if (cara === 'izq' && Math.abs(z - c1) < 2.5) continue;
      pano(cara, z - 0.02, z + 0.02, 2.67, EAVE, p + s * 0.02, 'liso', 0xc3c6c8);
    }
  }
  lateral('izq', X0, -1);
  lateral('der', X1, 1);
  // corner posts of both tents
  for (const z of [ZM - 0.08, ZB - 0.16]){
    caja(X0 - 0.1, X0, 0, EAVE, z, z + 0.16, 'metal', GRIS);
    caja(X1, X1 + 0.1, 0, EAVE, z, z + 0.16, 'metal', GRIS);
  }

  // ---------- Back ----------
  pano('fondo', X0, X1, 0, 3.0, ZB + 0.02, 'metal', 0x5a6065);
  caja(X0, X1, 2.95, 3.07, ZB, ZB + 0.08, 'metal', GRIS);
  for (let i = 0; i <= 6; i++){
    const x = X0 + i * (X1 - X0 - 0.12) / 6;
    caja(x, x + 0.12, 0, EAVE - 0.1, ZB, ZB + 0.08, 'metal', GRIS);
  }
}
