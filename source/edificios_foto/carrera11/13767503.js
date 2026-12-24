export const medidas = { ancho: 35.8, fondo: 17.1, alto: 34.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PANEL = 0x3b3e44, PANEL2 = 0x44484f, OSC = 0x24272c, AZUL = 0x343e4c;
  const PIEDRA = 0xb9a58c, JUNTA = 0x202226, MARCO = 0x1d2024;
  const VID = [0x8b98a6, 0x94a1ae, 0x83909e, 0x8f9ba8];
  const VPB = 0x35424a;

  // box projecting s metres outwards from wall plane p
  function bar(cara, a0, a1, y0, y1, p, s, mat, col){
    const e = 0.02;
    if (cara === 'frente') caja(a0, a1, y0, y1, p - s, p + e, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - e, p + s, mat, col);
    else if (cara === 'izq') caja(p - s, p + e, y0, y1, a0, a1, mat, col);
    else caja(p - e, p + s, y0, y1, a0, a1, mat, col);
  }
  const fuera = (cara, p, d) => (cara === 'frente' || cara === 'izq') ? p - d : p + d;

  // irregular mullion rhythm, scaled to fill the run exactly
  function cortes(a0, a1, pat){
    const w = [];
    let s = 0, i = 0;
    while (s < a1 - a0 - 0.5){ const v = pat[i % pat.length]; w.push(v); s += v; i++; }
    const k = (a1 - a0) / s, r = [a1];
    let x = a1;
    for (let j = 0; j < w.length; j++){ x -= w[j] * k; r.push(j === w.length - 1 ? a0 : x); }
    return r.reverse();
  }
  const RITMO = [1.75, 1.75, 1.05, 1.05, 1.05, 1.75, 1.75, 1.4];

  function cinta(cara, a0, a1, y0, y1, p, pat, n){
    const c = cortes(a0, a1, pat);
    for (let i = 0; i < c.length - 1; i++){
      pano(cara, c[i], c[i + 1], y0, y1, fuera(cara, p, 0.03), 'vidrio', VID[(i * 3 + n) % 4]);
      if (i > 0) bar(cara, c[i] - 0.02, c[i] + 0.02, y0, y1, p, 0.06, 'metal', MARCO);
    }
  }
  function antepecho(cara, a0, a1, y0, y1, p){
    pano(cara, a0, a1, y0, y1, fuera(cara, p, 0.03), 'liso', AZUL);
    bar(cara, a0, a1, y0, y0 + 0.13, p, 0.12, 'metal', OSC);
    bar(cara, a0, a1, y0 + 0.46, y0 + 0.56, p, 0.1, 'metal', OSC);
    bar(cara, a0, a1, y1 - 0.12, y1, p, 0.12, 'metal', OSC);
  }

  // ---------- MASSING ----------
  const GX0 = 0.8, GX1 = 33.6, GZ = 1.0;
  const MX0 = 0.3, MX1 = 34.4, MZ1 = 16.8;
  const UX0 = 0.15, UX1 = 35.2, UZ = -1.35;
  const ZT = 7.0, ZD = 12.6;
  const YB = 6.7, Y0 = 8.4, HV = 2.5, HA = 1.0, P = 3.5, YU = 24.9, YR = 32.6;

  caja(GX0, GX1, 0, YB, GZ, MZ1, 'liso', PANEL);
  caja(GX0 - 0.05, GX1 + 0.05, 0, 0.45, GZ - 0.1, MZ1, 'concreto', 0x55575a);
  caja(MX0, MX1, YB, YU, 0, MZ1, 'liso', PANEL);
  caja(0, 34.8, YB, 7.9, -0.4, ZT, 'liso', PANEL2);
  caja(UX0, UX1, YU, YR, UZ, ZT, 'liso', PANEL);
  caja(UX0, MX1, YU, YR, ZT, MZ1, 'liso', PANEL);
  // stone-clad tower and dark rear volume
  caja(29, 35.8, 0, 33.7, ZT, ZD, 'ladrillo', PIEDRA);
  caja(29, 35.5, 0, 32.9, ZD, 17.1, 'liso', 0x3a3e45);

  // ---------- PROJECTING BAND ABOVE GROUND FLOOR ----------
  for (let x = 1.7; x < 34.5; x += 1.7){
    pano('frente', x - 0.015, x + 0.015, YB, 7.9, -0.415, 'liso', JUNTA);
  }
  pano('frente', 0, 34.8, 7.28, 7.31, -0.418, 'liso', JUNTA);
  for (let z = 1.2; z < 6.9; z += 1.6){
    pano('der', z - 0.015, z + 0.015, YB, 7.9, 34.815, 'liso', JUNTA);
  }
  pano('der', -0.4, ZT, 7.28, 7.31, 34.818, 'liso', JUNTA);
  pano('frente', MX0, MX1, 7.9, Y0, -0.03, 'vidrio', 0x3d4b5c);
  pano('der', 0, ZT, 7.9, Y0, MX1 + 0.03, 'vidrio', 0x3d4b5c);
  pano('izq', 0, ZT, 7.9, Y0, MX0 - 0.03, 'vidrio', 0x3d4b5c);
  bar('frente', MX0, MX1, Y0 - 0.06, Y0 + 0.03, 0, 0.12, 'metal', OSC);
  bar('der', 0, ZT, Y0 - 0.06, Y0 + 0.03, MX1, 0.12, 'metal', OSC);
  bar('frente', MX0, MX1, Y0 + 0.3, Y0 + 0.34, 0, 0.1, 'metal', OSC);

  // ---------- FIVE MIDDLE OFFICE FLOORS ----------
  const RLAT = [1.75, 1.75, 1.05, 1.05, 1.4];
  for (let f = 0; f < 5; f++){
    const a = Y0 + f * P, b = a + HV;
    cinta('frente', MX0, MX1, a, b, 0, RITMO, f);
    cinta('der', 0, ZT, a, b, MX1, RLAT, f + 1);
    cinta('izq', 0, ZT, a, b, MX0, RLAT, f + 2);
    cinta('fondo', 1.2, 28.2, a + 0.5, b, MZ1, [2.25], f);
    if (f < 4){
      antepecho('frente', MX0, MX1, b, b + HA, 0);
      antepecho('der', 0, ZT, b, b + HA, MX1);
      antepecho('izq', 0, ZT, b, b + HA, MX0);
      bar('fondo', MX0, 29, b, b + 0.13, MZ1, 0.1, 'metal', OSC);
    }
  }
  // dark corner posts
  caja(MX1 - 0.05, MX1 + 0.06, 7.9, YU, -0.06, 0.05, 'metal', MARCO);
  caja(MX0 - 0.06, MX0 + 0.05, 7.9, YU, -0.06, 0.05, 'metal', MARCO);
  // operable sashes, slightly open
  const abiertas = [[9.2, 0], [17.4, 1], [12.3, 2], [22.6, 3]];
  for (const [x, f] of abiertas){
    const y = Y0 + f * P + HV;
    inclinado(x, x + 1.6, y - 0.65, -0.3, y - 0.05, -0.03, 'vidrio', 0x4a5663);
    bar('frente', x, x + 1.6, y - 0.68, y - 0.62, 0, 0.3, 'metal', MARCO);
  }
  for (let f = 0; f < 4; f++){
    const y = Y0 + f * P + HV;
    bar('der', 3.2, 6.8, y - 0.16, y, MX1, 0.2, 'metal', MARCO);
  }

  // ---------- PROJECTING TWO-STOREY TOP VOLUME ----------
  const U1 = 26.2, U2 = 29.7;
  for (let x = UX0 + 1.75; x < UX1 - 0.5; x += 1.75){
    pano('frente', x - 0.015, x + 0.015, YU, U1, UZ - 0.015, 'liso', JUNTA);
  }
  for (let z = 0.4; z < 6.8; z += 1.75){
    pano('der', z - 0.015, z + 0.015, YU, U1, UX1 + 0.015, 'liso', JUNTA);
  }
  for (let f = 0; f < 2; f++){
    const a = f ? U2 : U1, b = a + HV;
    cinta('frente', UX0, UX1, a, b, UZ, RITMO, f + 1);
    cinta('der', UZ, ZT, a, b, UX1, RLAT, f);
    cinta('izq', UZ, ZT, a, b, UX0, RLAT, f + 3);
    cinta('fondo', 1.2, 28.2, a + 0.5, b, MZ1, [2.25], f + 1);
    bar('frente', UX0, UX1, a - 0.1, a, UZ, 0.1, 'metal', OSC);
    bar('der', UZ, ZT, a - 0.1, a, UX1, 0.1, 'metal', OSC);
    bar('izq', UZ, ZT, a - 0.1, a, UX0, 0.1, 'metal', OSC);
  }
  antepecho('frente', UX0, UX1, U1 + HV, U2, UZ);
  antepecho('der', UZ, ZT, U1 + HV, U2, UX1);
  antepecho('izq', UZ, ZT, U1 + HV, U2, UX0);
  bar('frente', UX0, UX1, YR - 0.4, YR, UZ, 0.12, 'metal', PANEL2);
  bar('der', UZ, ZT, YR - 0.4, YR, UX1, 0.12, 'metal', PANEL2);
  bar('izq', UZ, MZ1, YR - 0.4, YR, UX0, 0.12, 'metal', PANEL2);

  // ---------- GROUND FLOOR, FRONT ----------
  const GT = 5.2, TR = 3.3;
  const cg = cortes(GX0, GX1, [1.0, 1.05, 1.25, 1.25, 1.25, 1.4]);
  for (let i = 0; i < cg.length - 1; i++){
    pano('frente', cg[i], cg[i + 1], 0.45, TR, GZ - 0.03, 'vidrio', i % 3 ? VPB : 0x3e4a4e);
    pano('frente', cg[i], cg[i + 1], TR, GT, GZ - 0.03, 'vidrio', i % 2 ? 0x3a4851 : 0x32404a);
    bar('frente', cg[i] - 0.03, cg[i] + 0.03, 0.45, GT, GZ, 0.07, 'metal', MARCO);
  }
  bar('frente', GX1 - 0.06, GX1, 0.45, GT, GZ, 0.07, 'metal', MARCO);
  bar('frente', GX0, GX1, TR - 0.04, TR + 0.04, GZ, 0.08, 'metal', MARCO);
  // panelled fascia
  caja(GX0 - 0.1, GX1 + 0.12, GT, YB, GZ - 0.15, ZT, 'liso', PANEL);
  for (let x = 2.2; x < 33.4; x += 1.55){
    pano('frente', x - 0.015, x + 0.015, GT, YB, GZ - 0.165, 'liso', JUNTA);
  }
  for (let z = 2.2; z < 6.9; z += 1.55){
    pano('der', z - 0.015, z + 0.015, GT, YB, GX1 + 0.135, 'liso', JUNTA);
  }
  // white back-painted panes
  const blancos = [[31.35, 32.25], [32.35, 33.0], [33.08, 33.5], [17.0, 18.4], [9.4, 10.6]];
  for (const [a, b] of blancos) pano('frente', a, b, 0.5, TR - 0.08, GZ - 0.09, 'liso', 0xbfc8c6);

  // entrances framed by dark louvres
  function portal(x0, x1, d0, d1, tono){
    const zf = GZ - 0.2;
    caja(x0, x1, 2.95, 3.6, zf, GZ, 'metal', 0x34373c);
    caja(x0, d0, 0.45, 2.95, zf, GZ, 'metal', 0x34373c);
    caja(d1, x1, 0.45, 2.95, zf, GZ, 'metal', 0x34373c);
    for (let y = 3.03; y < 3.58; y += 0.11)
      pano('frente', x0, x1, y, y + 0.04, zf - 0.012, 'liso', 0x17191c);
    for (let y = 0.55; y < 2.95; y += 0.13)
      pano('frente', d1 + 0.04, x1 - 0.03, y, y + 0.045, zf - 0.012, 'liso', 0x17191c);
    ventana('frente', d0, d1, 0.45, 2.95, GZ - 0.09, {vidrio: tono, marco: MARCO, nx: 2, ny: 1});
  }
  portal(26.2, 28.85, 26.32, 28.12, 0x4a3a2c);
  portal(18.65, 21.3, 18.95, 20.5, 0x59645f);
  portal(5.2, 7.8, 5.35, 7.1, 0x3b464b);

  // Carulla oval logo + lettering
  const cx = 22.8, cy = 5.95;
  function ovalo(rx, ry, z, col){
    const n = 10;
    for (let i = 0; i < n; i++){
      const t0 = Math.PI * i / n, t1 = Math.PI * (i + 1) / n;
      const xa = rx * Math.cos(t0), ya = ry * Math.sin(t0);
      const xb = rx * Math.cos(t1), yb = ry * Math.sin(t1);
      cuad([cx + xa, cy - ya, z], [cx + xa, cy + ya, z], [cx + xb, cy + yb, z], [cx + xb, cy - yb, z], 'liso', col);
    }
  }
  ovalo(1.0, 0.54, 0.83, 0xc4c7c0);
  ovalo(0.93, 0.48, 0.815, 0x747b62);
  aviso('frente', cx - 0.72, cx + 0.72, cy - 0.26, cy + 0.26, 0.8, 'Carulla', {fondo: 0x747b62, tinta: 0xf0f1ec});
  aviso('frente', 23.95, 27.35, 5.62, 6.28, 0.82, 'Smart Market', {fondo: PANEL, tinta: 0xc9cbc8});
  aviso('frente', 23.25, 24.4, 2.3, 2.8, GZ - 0.1, '24/7', {fondo: 0x2a3238, tinta: 0xf4f4f4});

  // ---------- GROUND FLOOR, RIGHT SIDE ----------
  const cs = [GZ, 1.95, 2.9, 3.95, 5.0, 6.0, ZT];
  for (let i = 0; i < cs.length - 1; i++){
    pano('der', cs[i], cs[i + 1], 0.45, TR, GX1 + 0.03, 'vidrio', 0x46535a);
    pano('der', cs[i], cs[i + 1], TR, GT, GX1 + 0.03, 'vidrio', 0x55636a);
    bar('der', cs[i], cs[i] + 0.07, 0.45, GT, GX1, 0.08, 'metal', MARCO);
    // frosted lower strip with chevrons
    pano('der', cs[i] + 0.09, cs[i + 1] - 0.03, 0.5, 1.55, GX1 + 0.05, 'liso', 0x87928f);
    const m = (cs[i] + cs[i + 1]) / 2, q = GX1 + 0.065;
    cuad([q, 0.5, m - 0.35], [q, 0.5, m - 0.2], [q, 1.5, m + 0.3], [q, 1.5, m + 0.15], 'liso', 0x3c4649);
    cuad([q, 0.5, m + 0.2], [q, 0.5, m + 0.35], [q, 1.5, m - 0.15], [q, 1.5, m - 0.3], 'liso', 0x3c4649);
  }
  bar('der', GZ, ZT, TR - 0.04, TR + 0.04, GX1, 0.09, 'metal', MARCO);
  // light steel canopy on the side terrace
  caja(GX1, 35.1, 2.92, 3.0, 2.0, 6.7, 'metal', 0x3a3d42);
  for (let k = 0; k < 4; k++){
    const z = 2.15 + k * 1.45;
    caja(34.5, 34.58, 0, 2.92, z, z + 0.08, 'metal', MARCO);
    caja(GX1, 35.1, 2.82, 2.92, z, z + 0.08, 'metal', MARCO);
  }

  // ---------- STONE TOWER AND REAR VOLUME ----------
  for (let y = 5.2; y < 33; y += 3.5){
    pano('der', ZT, ZD, y, y + 0.025, 35.81 - 0.012, 'liso', 0x9c8a74);
  }
  caja(28.95, 35.8, 33.55, 33.7, ZT - 0.05, ZD, 'concreto', 0xa8967f);
  for (let y = 1.75; y < 32.5; y += 1.75){
    pano('der', ZD, 17.1, y, y + 0.03, 35.515, 'liso', JUNTA);
    pano('fondo', 29, 35.5, y, y + 0.03, 17.098, 'liso', JUNTA);
  }
  pano('der', 14.85, 14.88, 0, 32.9, 35.517, 'liso', JUNTA);

  // ---------- LEFT SIDE (blank rear part) AND BACK ----------
  for (let y = 7.9; y < 32; y += 1.75){
    pano('izq', ZT, MZ1, y, y + 0.03, y < YU ? MX0 - 0.015 : UX0 - 0.015, 'liso', JUNTA);
  }
  for (let z = 8.8; z < 16; z += 1.8){
    pano('izq', z, z + 0.03, YB, YU, MX0 - 0.017, 'liso', JUNTA);
    pano('izq', z, z + 0.03, YU, YR - 0.4, UX0 - 0.017, 'liso', JUNTA);
  }
  for (let z = 1.3; z < 6.5; z += 1.9){
    ventana('izq', z, z + 1.7, 0.6, GT - 0.1, GX0, {vidrio: VPB, marco: MARCO, ny: 2});
  }
  rejilla(2, 27, 1.2, 5.0, 8, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, MZ1, {vidrio: VPB, marco: MARCO, ny: 2});
  }, {margenX: 0.3, margenY: 0.2});

  // ---------- ROOF ----------
  techo(UX0 + 0.1, UX1 - 0.1, UZ + 0.1, ZT, YR + 0.02, 'concreto', 0x8b8c8b);
  techo(UX0 + 0.1, 29, ZT, MZ1 - 0.1, YR + 0.02, 'concreto', 0x8b8c8b);
  const BV = {alto: 1.05, color: 0x9aa0a6, vidrio: 0xa9b8c2};
  baranda('frente', UX0 + 0.1, UX1 - 0.1, YR, UZ + 0.1, BV);
  baranda('der', UZ + 0.1, ZT, YR, UX1 - 0.1, BV);
  baranda('izq', UZ + 0.1, MZ1 - 0.1, YR, UX0 + 0.1, BV);
  baranda('fondo', UX0 + 0.1, 29, YR, MZ1 - 0.1, BV);
  // plant room and equipment, set back from the street
  caja(19, 29, YR, 34.8, 9, 15, 'liso', 0x6d7074);
  caja(18.9, 29, 34.75, 34.9, 8.9, 15.1, 'concreto', 0x7d7f80);
  for (let y = 33.0; y < 34.6; y += 0.2)
    pano('frente', 20, 24, y, y + 0.09, 8.98, 'metal', 0x3d4044);
  for (let k = 0; k < 3; k++){
    caja(6 + k * 3.4, 8.2 + k * 3.4, YR, 33.8, 10.5, 12.6, 'metal', 0x9a9ea1);
    techo(6.3 + k * 3.4, 7.9 + k * 3.4, 10.8, 12.3, 33.82, 'metal', 0x4a4d50);
  }
}
