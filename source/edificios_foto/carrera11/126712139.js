export const medidas = { ancho: 9.9, fondo: 11.4, alto: 8.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZ = 0x79a9d3, AZC = 0x8ab6dc, AZO = 0x5f8fbd, TEJA = 0xa9533f, TEJO = 0x8c3f31;
  const ROSA = 0xc9aeaa, CREMA = 0xd3cdc0, OSC = 0x24282b, NEGRO = 0x17191b;
  const CORT = 0x73777a, MARRON = 0x4d3530, VID = 0x2b3840;

  // ---------- helpers ----------
  // moulded arch: front ring plus its inner and outer edges back to the wall
  function arco(cx, cy, r0, r1, zf, zw, g0, g1, n, mat, col) {
    for (let i = 0; i < n; i++) {
      const a = g0 + (g1 - g0) * i / n, b = g0 + (g1 - g0) * (i + 1) / n;
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + r0 * ca, cy + r0 * sa, zf], [cx + r1 * ca, cy + r1 * sa, zf],
           [cx + r1 * cb, cy + r1 * sb, zf], [cx + r0 * cb, cy + r0 * sb, zf], mat, col);
      if (zw > zf) {
        cuad([cx + r1 * ca, cy + r1 * sa, zf], [cx + r1 * ca, cy + r1 * sa, zw],
             [cx + r1 * cb, cy + r1 * sb, zw], [cx + r1 * cb, cy + r1 * sb, zf], mat, col);
        cuad([cx + r0 * ca, cy + r0 * sa, zf], [cx + r0 * ca, cy + r0 * sa, zw],
             [cx + r0 * cb, cy + r0 * sb, zw], [cx + r0 * cb, cy + r0 * sb, zf], mat, col);
      }
    }
  }
  // filled disc sector made of horizontal slices, from angle g0 to PI/2
  function disco(cx, cy, r, z, g0, n, mat, col) {
    for (let i = 0; i < n; i++) {
      const a = g0 + (Math.PI / 2 - 0.05 - g0) * i / n, b = g0 + (Math.PI / 2 - 0.05 - g0) * (i + 1) / n;
      const xa = Math.max(0.01, r * Math.cos(a)), xb = Math.max(0.01, r * Math.cos(b));
      cuad([cx - xa, cy + r * Math.sin(a), z], [cx + xa, cy + r * Math.sin(a), z],
           [cx + xb, cy + r * Math.sin(b), z], [cx - xb, cy + r * Math.sin(b), z], mat, col);
    }
  }
  function cortina(x0, x1, y0, y1, z) {
    pano('frente', x0, x1, y0, y1, z, 'metal', CORT);
    const n = Math.round((y1 - y0) / 0.13);
    for (let i = 0; i < n; i++) {
      const y = y0 + (y1 - y0) * i / n;
      caja(x0, x1, y, y + 0.025, z - 0.025, z, 'metal', 0x505457);
    }
  }

  // ---------- main volumes ----------
  const X0 = 0.08, ZB = 11.3;
  caja(X0, 2.75, 0, 2.4, 0.15, ZB, 'liso', AZ);
  caja(X0, 2.75, 2.4, 5.5, 0, ZB, 'liso', AZ);
  caja(2.75, 9.9, 0, 5.5, 2.4, ZB, 'liso', AZ);

  // pitched main roof and the side walls that follow it
  const h0 = 6.6, hp = 7.7, hb = 5.7, zp = 7;
  const hz = z => h0 + (hp - h0) * (z - 0.25) / (zp - 0.25);
  inclinado(X0, 2.75, h0, 0.25, hz(2.5), 2.5, 'concreto', 0x8d7f76);
  inclinado(X0, 9.9, hz(2.5), 2.5, hp, zp, 'concreto', 0x8d7f76);
  inclinado(X0, 9.9, hp, zp, hb, ZB, 'concreto', 0x85776e);
  caja(X0, 9.9, hp - 0.08, hp + 0.05, zp - 0.12, zp + 0.12, 'concreto', 0x9b6b5b);
  cuad([X0, 5.5, 0], [X0, 5.5, zp], [X0, hp, zp], [X0, h0, 0.25], 'liso', AZ);
  cuad([X0, 5.5, zp], [X0, 5.5, ZB], [X0, hb, ZB], [X0, hp, zp], 'ladrillo', 0x9a5546);
  cuad([9.9, 5.5, 2.4], [9.9, 5.5, zp], [9.9, hp, zp], [9.9, hz(2.4), 2.4], 'liso', AZ);
  cuad([9.9, 5.5, zp], [9.9, 5.5, ZB], [9.9, hb, ZB], [9.9, hp, zp], 'liso', AZ);
  pano('fondo', X0, 9.9, 5.5, hb, ZB, 'liso', AZ);
  // light coping on the visible side wall
  cuad([0.05, h0 - 0.1, 0.25], [0.05, hp - 0.1, zp], [0.05, hp + 0.04, zp], [0.05, h0 + 0.04, 0.25], 'liso', AZC);
  cuad([0.05, hp - 0.1, zp], [0.05, hb - 0.1, ZB], [0.05, hb + 0.04, ZB], [0.05, hp + 0.04, zp], 'liso', AZC);

  // small vents in the side wall
  for (let k = 0; k < 3; k++) {
    const z = 6.5 - k * 0.65, y = 6.05 + k * 0.17;
    pano('izq', z, z + 0.16, y, y + 0.14, 0.05, 'liso', NEGRO);
    pano('izq', z - 0.2, z - 0.04, y + 0.16, y + 0.3, 0.05, 'liso', NEGRO);
    pano('izq', z - 0.2, z - 0.04, y - 0.12, y + 0.02, 0.05, 'liso', NEGRO);
  }

  // mural on the side wall
  pano('izq', 0.2, 6.6, 0, 4.2, 0.06, 'liso', 0x35586a);
  cuad([0.04, 1.3, 0.5], [0.04, 1.7, 6.5], [0.04, 3.4, 6.5], [0.04, 2.5, 0.5], 'liso', 0xc6513c);
  cuad([0.03, 1.4, 0.5], [0.03, 1.5, 3.2], [0.03, 2.2, 2.5], [0.03, 2.0, 0.5], 'liso', 0x9f3c33);
  const AVE = 0xdcd6c6;
  cuad([0.02, 1.7, 4.6], [0.02, 1.5, 3.2], [0.02, 2.4, 2.9], [0.02, 2.8, 4.1], 'liso', AVE);
  cuad([0.02, 2.4, 4.1], [0.02, 2.8, 4.1], [0.02, 2.6, 5.3], [0.02, 1.2, 5.6], 'liso', AVE);
  cuad([0.02, 1.5, 3.4], [0.02, 2.2, 3.0], [0.02, 1.2, 1.7], [0.02, 0.9, 2.1], 'liso', AVE);
  cuad([0.02, 1.6, 4.2], [0.02, 1.6, 3.8], [0.02, 0.8, 3.3], [0.02, 0.8, 3.6], 'liso', 0xc98a3f);
  cuad([0.01, 2.0, 4.9], [0.01, 2.1, 3.4], [0.01, 2.2, 3.4], [0.01, 2.15, 4.9], 'liso', 0x8b8579);
  caja(0.02, 0.1, 4.2, 4.28, 0.2, 6.6, 'liso', AZO);

  // ---------- LEFT BAY ----------
  caja(X0, 0.45, 0, 2.4, -0.04, 0.15, 'concreto', CREMA);
  caja(2.1, 2.75, 0, 2.4, -0.04, 0.15, 'concreto', 0xc2b8a6);
  caja(X0, 2.75, 2.4, 3.65, -0.04, 0, 'concreto', ROSA);
  caja(0.35, 2.15, 2.38, 2.66, -0.1, 0.02, 'concreto', 0xdedbd3);
  cortina(0.45, 2.1, 0, 2.4, 0.12);
  // graffiti on the shutter
  arco(0.95, 1.15, 0.3, 0.38, 0.08, 0.08, 0.3, 5.4, 12, 'liso', 0xd8dad8);
  arco(1.5, 1.25, 0.32, 0.41, 0.08, 0.08, -2.2, 2.6, 12, 'liso', 0x1d2022);
  arco(1.35, 0.75, 0.4, 0.48, 0.075, 0.075, 3.3, 6.1, 10, 'liso', 0xd8dad8);
  arco(1.0, 1.75, 0.22, 0.29, 0.075, 0.075, 0, 3.6, 8, 'liso', 0x1d2022);
  // exposed masonry where the render has fallen off
  const piedra = [0xa58a68, 0x8f795f, 0xb7a183, 0x9a7f62];
  for (let j = 0; j < 6; j++) for (let i = 0; i < 3; i++) {
    const s = (j % 2) * 0.06;
    caja(2.12 + i * 0.2 + s, 2.3 + i * 0.2 + s, 2.72 + j * 0.14, 2.84 + j * 0.14, -0.075, -0.03,
      'concreto', piedra[(i * 2 + j * 3) % 4]);
  }
  for (let j = 0; j < 5; j++)
    caja(2.2 + (j % 2) * 0.12, 2.5 + (j % 3) * 0.08, 0.2 + j * 0.17, 0.35 + j * 0.17, -0.065, -0.03,
      'concreto', piedra[j % 4]);

  // painted brick upper floor with curved parapet
  caja(X0, 2.75, 3.65, 6.5, -0.04, 0.25, 'ladrillo', AZ);
  const np = 12;
  for (let i = 0; i < np; i++) {
    const a = X0 + (2.75 - X0) * i / np, b = X0 + (2.75 - X0) * (i + 1) / np;
    const t = (i + 0.5) / np, y = 6.72 + 0.32 * t * t * (3 - 2 * t);
    caja(a, b, 6.5, y - 0.1, -0.04, 0.25, 'ladrillo', AZ);
    caja(a, b, y - 0.1, y, -0.13, 0.28, 'liso', AZC);
  }
  // corner buttress
  caja(0, 0.62, 5.15, 6.9, -0.32, 0.3, 'liso', AZ);
  caja(0.04, 0.58, 6.9, 7.0, -0.27, 0.3, 'liso', AZC);
  caja(0.1, 0.52, 7.0, 7.06, -0.18, 0.26, 'liso', AZC);
  cuad([0, 5.15, -0.32], [0.62, 5.15, -0.32], [0.62, 4.85, -0.04], [0, 4.85, -0.04], 'liso', AZO);
  cuad([0, 5.15, -0.32], [0, 5.15, 0], [0, 4.85, 0], [0, 4.85, -0.04], 'liso', AZ);
  // window and its white hood
  ventana('frente', 1.35, 2.3, 3.98, 5.85, -0.04, {vidrio: VID, marco: 0x2f3b42, nx: 2, ny: 2, grosor: 0.05});
  caja(1.05, 2.6, 5.85, 6.3, -0.2, 0, 'concreto', 0xdde0e0);
  caja(1.0, 2.65, 6.3, 6.42, -0.26, 0, 'concreto', 0xe6e8e7);
  caja(1.05, 1.33, 5.5, 5.85, -0.2, 0, 'concreto', 0xdde0e0);
  caja(2.32, 2.6, 5.5, 5.85, -0.2, 0, 'concreto', 0xdde0e0);
  caja(1.25, 2.4, 3.88, 3.98, -0.14, 0, 'liso', AZC);
  // round restaurant sign
  const sx = 1.2, sy = 3.35;
  disco(sx, sy, 0.68, -0.3, -Math.PI / 2 + 0.05, 16, 'liso', 0x2f5a40);
  arco(sx, sy, 0.62, 0.74, -0.33, -0.03, 0, Math.PI * 2, 28, 'metal', 0xc9c8bd);
  arco(sx, sy, 0.42, 0.45, -0.32, -0.32, 0, Math.PI * 2, 24, 'liso', 0xc9c8bd);
  aviso('frente', sx - 0.7, sx + 0.7, sy - 0.17, sy + 0.2, -0.36, 'Saros', {fondo: 0x2f5a40, tinta: 0xf1efe6});
  aviso('frente', sx - 0.28, sx + 0.28, sy + 0.44, sy + 0.58, -0.34, 'SABOR', {fondo: 0x7d3b38, tinta: 0xf1efe6});
  aviso('frente', sx - 0.32, sx + 0.32, sy - 0.57, sy - 0.43, -0.34, 'MEXICANO', {fondo: 0x7d3b38, tinta: 0xf1efe6});

  // ---------- TOWER ----------
  const TF = -0.12, TX = 3.75;
  caja(2.75, 4.75, 0, 2.5, 0.15, 2.5, 'liso', AZ);
  caja(2.75, 4.75, 2.5, 6.9, TF, 2.5, 'liso', AZ);
  caja(2.75, 2.95, 0, 2.5, TF, 0.15, 'concreto', 0xc2b8a6);
  caja(2.95, 3.1, 0, 2.5, TF, 0.15, 'liso', AZ);
  caja(4.1, 4.75, 0, 2.5, TF, 0.15, 'liso', AZ);
  cortina(3.1, 4.1, 0.22, 2.5, 0.12);
  arco(3.42, 1.55, 0.16, 0.22, 0.08, 0.08, 0, Math.PI * 2, 12, 'liso', 0xcfd2d2);
  arco(3.8, 1.55, 0.16, 0.22, 0.08, 0.08, 0, Math.PI * 2, 12, 'liso', 0xcfd2d2);
  arco(3.6, 1.05, 0.3, 0.36, 0.08, 0.08, 2.8, 6.6, 12, 'liso', 0xcfd2d2);
  arco(3.6, 1.6, 0.44, 0.49, 0.075, 0.075, 0.1, 3.04, 12, 'liso', 0x1d2022);
  caja(2.95, 4.12, 0, 0.22, -0.4, 0.15, 'concreto', 0xa95750);
  // narrow window
  ventana('frente', 3.52, 3.95, 5.0, 5.88, TF, {vidrio: 0x6d7d86, marco: 0x8c8375, grosor: 0.05});
  // belfry gable with two real openings
  caja(2.75, 3.32, 6.9, 7.3, TF, 0.5, 'liso', AZ);
  caja(3.64, 3.86, 6.9, 7.3, TF, 0.5, 'liso', AZ);
  caja(4.18, 4.75, 6.9, 7.3, TF, 0.5, 'liso', AZ);
  const alt = x => {
    const t = Math.abs(x - TX);
    if (t < 0.45) return 8.08 - 0.1 * (t / 0.45) * (t / 0.45);
    if (t < 0.75) return 7.92 - (t - 0.45) * 0.6;
    const u = (t - 0.75) / 0.25;
    return 7.72 - 0.2 * u * u;
  };
  const nt = 26;
  for (let i = 0; i < nt; i++) {
    const a = 2.75 + 2 * i / nt, b = 2.75 + 2 * (i + 1) / nt;
    caja(a, b, 7.3, alt((a + b) / 2), TF, 0.5, 'liso', AZ);
  }
  arco(TX, 7.2, 0.5, 0.61, TF - 0.09, TF, 0, Math.PI, 16, 'liso', AZC);
  caja(3.0, 3.25, 7.14, 7.23, TF - 0.09, TF, 'liso', AZC);
  caja(4.25, 4.5, 7.14, 7.23, TF - 0.09, TF, 'liso', AZC);
  caja(3.15, 4.35, 6.74, 6.84, TF - 0.12, TF, 'liso', AZC);

  // drain pipes
  caja(0.3, 4.66, 3.66, 3.75, -0.22, -0.03, 'liso', 0xa9c8e0);
  caja(4.57, 4.66, 3.75, 6.1, -0.22, -0.1, 'liso', AZC);
  caja(4.54, 4.69, 4.9, 4.98, -0.24, -0.1, 'liso', AZO);
  caja(4.54, 4.69, 5.9, 5.98, -0.24, -0.1, 'liso', AZO);

  // ---------- RIGHT GABLED BAY ----------
  caja(4.75, 9.9, 0, 2.7, 0.9, 2.4, 'liso', AZ);
  caja(4.75, 8.5, 0, 2.7, 0.35, 0.9, 'liso', AZ);
  caja(4.75, 9.9, 2.7, 3.6, 0, 2.4, 'liso', AZ);
  caja(4.75, 9.9, 3.6, 4.87, 0, 2.4, 'ladrillo', AZ);
  caja(4.75, 5.3, 0, 2.7, 0, 0.35, 'liso', AZ);
  caja(7.65, 8.5, 0, 2.7, 0, 0.35, 'liso', AZ);
  caja(9.75, 9.9, 0, 2.7, 0, 0.9, 'liso', AZ);

  const CX = 7.35, S = 0.88;
  const rf = x => 7.2 - Math.abs(x - CX) * S;
  const nivel = [4.87, 5.6, 6.4, 7.08];
  for (let i = 0; i < 3; i++) {
    const y0 = nivel[i], y1 = nivel[i + 1];
    const w0 = Math.min(2.55, (7.12 - y0) / S), w1 = (7.12 - y1) / S;
    cuad([CX - w0, y0, 0], [CX + w0, y0, 0], [CX + w1, y1, 0], [CX - w1, y1, 0], 'ladrillo', AZ);
  }
  // tiled roof, blue soffit, fascia, rafters
  const lados = [4.76, 9.9];
  for (let s = 0; s < 2; s++) {
    const xe = lados[s], ye = rf(xe), ya = 7.2, zf = -0.45;
    cuad([xe, ye, zf], [CX, ya, zf], [CX, ya, 2.4], [xe, ye, 2.4], 'concreto', TEJA);
    cuad([xe, ye - 0.06, zf], [CX, ya - 0.06, zf], [CX, ya - 0.06, 0], [xe, ye - 0.06, 0], 'liso', AZO);
    cuad([xe, ye - 0.24, zf + 0.02], [CX, ya - 0.24, zf + 0.02], [CX, ya, zf + 0.02], [xe, ye, zf + 0.02], 'liso', AZ);
    cuad([xe, ye - 0.42, -0.04], [CX, ya - 0.42, -0.04], [CX, ya - 0.1, -0.04], [xe, ye - 0.1, -0.04], 'liso', AZC);
    const n = 13;
    for (let i = 0; i < n; i++) {
      const a = xe + (CX - xe) * i / n, b = xe + (CX - xe) * (i + 1) / n;
      const ya0 = rf(a), yb0 = rf(b), c = i % 2 ? TEJA : TEJO;
      cuad([a, ya0 - 0.03, zf - 0.03], [b, yb0 - 0.03, zf - 0.03], [b, yb0 + 0.05, zf - 0.03], [a, ya0 + 0.09, zf - 0.03], 'concreto', c);
      cuad([a, ya0 + 0.09, zf - 0.03], [b, yb0 + 0.05, zf - 0.03], [b, yb0 + 0.05, -0.15], [a, ya0 + 0.09, -0.15], 'concreto', c);
      cuad([a, ya0, -0.15], [b, yb0, -0.15], [b, yb0 + 0.05, -0.15], [a, ya0 + 0.09, -0.15], 'concreto', c);
    }
    for (let i = 1; i < 6; i++) {
      const x = xe + (CX - xe) * i / 6, y = rf(x);
      caja(x - 0.05, x + 0.05, y - 0.34, y - 0.12, -0.38, 0, 'liso', AZC);
    }
  }
  caja(CX - 0.09, CX + 0.09, 7.18, 7.31, -0.48, 2.4, 'concreto', TEJA);

  // three arched windows
  const arcos = [[6.62, 0.2, 5.15], [7.35, 0.32, 5.25], [8.08, 0.2, 5.15]];
  for (let i = 0; i < 3; i++) {
    const c = arcos[i][0], r = arcos[i][1], y = arcos[i][2];
    ventana('frente', c - r, c + r, 4.02, y, 0, {vidrio: VID, marco: 0x43525c, grosor: 0.04, saliente: 0.05, ny: 2});
    disco(c, y, r, -0.03, 0, 7, 'vidrio', VID);
    arco(c, y, r, r + 0.17, -0.14, 0, 0, Math.PI, 12, 'liso', AZC);
  }
  // paired columns with capitals and bases
  for (let s = -1; s <= 1; s += 2) {
    const c = CX + s * 0.425;
    caja(c - 0.09, c + 0.09, 4.3, 5.0, -0.17, 0, 'liso', AZC);
    caja(c - 0.11, c + 0.11, 4.02, 4.3, -0.21, 0, 'liso', AZ);
    caja(c - 0.11, c + 0.11, 5.0, 5.17, -0.21, 0, 'liso', AZC);
    const e = CX + s * 1.04;
    caja(e - 0.11, e + 0.11, 5.05, 5.17, -0.14, 0, 'liso', AZC);
  }
  caja(6.3, 8.4, 3.93, 4.02, -0.15, 0, 'liso', AZC);
  // restaurant banner
  caja(6.68, 8.02, 5.6, 6.2, -0.2, 0, 'liso', 0x2c2622);
  aviso('frente', 6.7, 8.0, 5.86, 6.18, -0.22, 'Mi Cafelatino', {fondo: 0x2c2622, tinta: 0xe9a08c});
  aviso('frente', 6.7, 8.0, 5.62, 5.86, -0.22, 'Almuerzo Ejecutivo 2do piso', {fondo: 0x2c2622, tinta: 0xf4f1ea});

  // set-back parapet wall behind the gable
  caja(4.75, 9.9, 4.8, 6.7, 2.4, 2.65, 'ladrillo', AZ);
  caja(4.75, 9.9, 6.7, 7.12, 2.38, 2.65, 'liso', AZ);
  caja(4.75, 9.9, 7.12, 7.2, 2.3, 2.72, 'liso', AZC);

  // clay-tile canopy between floors
  const nT = 25, tx0 = 4.75, tw = (9.9 - 4.75) / nT;
  for (let i = 0; i < nT; i++) {
    const a = tx0 + i * tw, m = a + tw / 2, b = a + tw, c = i % 3 === 1 ? 0xb86450 : TEJA;
    cuad([a, 3.48, -0.75], [m, 3.58, -0.75], [m, 4.0, 0], [a, 3.9, 0], 'concreto', c);
    cuad([m, 3.58, -0.75], [b, 3.48, -0.75], [b, 3.9, 0], [m, 4.0, 0], 'concreto', TEJO);
    cuad([a, 3.46, -0.75], [b, 3.46, -0.75], [b, 3.48, -0.75], [m, 3.58, -0.75], 'concreto', TEJO);
  }
  cuad([4.75, 3.45, -0.72], [9.9, 3.45, -0.72], [9.9, 3.84, 0], [4.75, 3.84, 0], 'liso', AZO);
  for (let i = 0; i < 9; i++) {
    const x = 4.85 + i * 0.61;
    caja(x, x + 0.08, 3.38, 3.48, -0.66, 0, 'liso', AZO);
  }

  // bakery shopfront
  pano('frente', 5.3, 7.65, 0, 2.7, 0.33, 'liso', OSC);
  ventana('frente', 5.35, 6.2, 0.9, 2.55, 0.32, {vidrio: 0x46525a, marco: 0xb9bcbc, nx: 2, grosor: 0.05});
  ventana('frente', 6.2, 7.55, 0.05, 2.55, 0.32, {vidrio: 0x33393d, marco: 0xb9bcbc, nx: 2, ny: 2, grosor: 0.05});
  caja(5.35, 6.2, 0, 0.9, 0.12, 0.35, 'metal', 0xa3a5a4);
  pano('frente', 5.42, 6.13, 0.5, 0.82, 0.1, 'vidrio', 0x3a3431);
  pano('frente', 5.42, 6.13, 0.1, 0.42, 0.1, 'vidrio', 0x3a3431);
  caja(7.55, 7.65, 0, 2.7, -0.03, 0.33, 'liso', 0xd9dad6);
  aviso('frente', 5.5, 5.9, 2.0, 2.3, 0.22, 'PAN', {fondo: 0xe8e4dc, tinta: 0xb53a30});
  // dark tiled pier and vertical lunch board
  pano('frente', 4.76, 5.12, 0.1, 1.9, -0.02, 'liso', NEGRO);
  caja(5.1, 5.34, 0.05, 1.6, -0.08, 0, 'liso', 0x6e3529);
  for (let i = 0; i < 8; i++) {
    const y = 1.4 - i * 0.18;
    pano('frente', 5.16, 5.19, y, y + 0.12, -0.1, 'liso', 0xeadfc8);
    pano('frente', 5.19, 5.28, y + (i % 2) * 0.09, y + 0.03 + (i % 2) * 0.09, -0.1, 'liso', 0xeadfc8);
  }

  // brown awning
  inclinado(4.6, 8.0, 2.62, -1.15, 3.12, -0.02, 'liso', 0x65463f);
  inclinado(4.6, 8.0, 2.59, -1.13, 3.08, -0.02, 'liso', MARRON);
  caja(4.6, 8.0, 2.34, 2.63, -1.17, -1.13, 'liso', MARRON);
  cuad([4.6, 2.36, -1.15], [4.6, 2.62, -1.15], [4.6, 3.12, -0.02], [4.6, 2.85, -0.02], 'liso', MARRON);
  cuad([8.0, 2.36, -1.15], [8.0, 2.62, -1.15], [8.0, 3.12, -0.02], [8.0, 2.85, -0.02], 'liso', MARRON);
  caja(4.6, 8.0, 3.07, 3.17, -0.14, 0, 'metal', 0x4a3a36);
  aviso('frente', 5.4, 7.4, 2.36, 2.61, -1.19, 'Pandebono de la 11', {fondo: MARRON, tinta: 0xf3ece2});

  // graffiti on the blue pier
  const G = 0x20262c;
  pano('frente', 7.9, 7.94, 1.75, 2.15, -0.02, 'liso', G);
  pano('frente', 7.94, 8.12, 2.11, 2.15, -0.02, 'liso', G);
  pano('frente', 7.94, 8.07, 1.93, 1.97, -0.02, 'liso', G);
  pano('frente', 7.94, 8.12, 1.75, 1.79, -0.02, 'liso', G);
  for (let i = 0; i < 5; i++) {
    const x = 7.74 + i * 0.14;
    cuad([x, 0.6, -0.02], [x + 0.03, 0.6, -0.02], [x + 0.11, 1.05, -0.02], [x + 0.08, 1.05, -0.02], 'liso', G);
    arco(x + 0.05, 0.75, 0.05, 0.08, -0.025, -0.025, 0, 4.5, 6, 'liso', G);
  }

  // deep entrance passage on the right
  pano('frente', 8.5, 9.75, 0, 2.7, 0.88, 'liso', 0x4b3a34);
  ventana('frente', 8.75, 9.55, 0.12, 2.3, 0.88, {vidrio: 0x2a2523, marco: 0x6b4a40, nx: 2});
  pano('der', 0.02, 0.88, 0, 2.7, 8.52, 'liso', 0xc3a596);
  pano('izq', 0.02, 0.88, 0, 2.7, 9.73, 'liso', 0xc3a596);
  caja(8.5, 9.75, 0, 0.1, -0.05, 0.9, 'concreto', 0xd6d2c9);
  // copy-shop sign
  caja(8.08, 9.88, 2.62, 3.36, -0.14, 0, 'liso', 0xd9dde0);
  aviso('frente', 8.1, 9.86, 2.98, 3.34, -0.16, 'Copiado PUNTO 71', {fondo: 0xd8dccb, tinta: 0x2a4f97});
  aviso('frente', 8.1, 9.86, 2.78, 2.98, -0.16, 'PAPELERIA - MISCELANEA - INTERNET', {fondo: 0x2f6fb4, tinta: 0xffffff});
  aviso('frente', 8.1, 9.86, 2.64, 2.78, -0.16, 'Cra. 11 No. 71-69 Int. 101', {fondo: 0xe6e6e0, tinta: 0x222222});

  // ---------- BACK (inferred) ----------
  rejilla(0.6, 9.4, 3.5, 5.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x3a4a54, marco: 0xc8d3da, nx: 2, saliente: 0.05});
  }, {margenX: 0.5, margenY: 0.2});
  ventana('fondo', 1.2, 2.8, 1.0, 2.3, ZB, {vidrio: 0x3a4a54, marco: 0xc8d3da, nx: 2, saliente: 0.05});
  ventana('fondo', 6.8, 8.4, 1.0, 2.3, ZB, {vidrio: 0x3a4a54, marco: 0xc8d3da, nx: 2, saliente: 0.05});
  caja(4.4, 5.4, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x5b6870);
  caja(X0, 9.9, 3.1, 3.2, ZB, ZB + 0.06, 'liso', AZO);
}
