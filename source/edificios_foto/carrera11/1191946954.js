export const medidas = { ancho: 25.5, fondo: 50.1, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9623f, LAD2 = 0x98573a, COBRE = 0xa8703f, ROJO = 0xd3202b, BLANCO = 0xe4e2da;
  const ACERO = 0x34373b, OSC = 0x25282b, VID = 0x4a5a61, BEIGE = 0xbdb3a2, GRIS = 0x8d8c88;
  const VERDES = [0x3f5f2a, 0x4f7331, 0x34502a, 0x64833c, 0x7f9650, 0x2c4524, 0x587a35];
  const H = 22.3, TOP = 23.4, F0 = 5.8, P = 3.3;
  const azar = (n) => { const s = Math.sin(n * 127.1 + 11.7) * 43758.5453; return s - Math.floor(s); };
  const verde = (n) => VERDES[Math.floor(azar(n) * VERDES.length) % VERDES.length];

  // ---------- main volumes ----------
  caja(0.8, 20.7, 0, H, 1.5, 49.85, 'liso', LAD2);
  caja(0.1, 0.8, 0, H, 1.5, 15.4, 'liso', LAD2);
  caja(0.1, 0.8, 0, H, 17.95, 49.85, 'liso', LAD2);
  caja(0, 16.8, 0, 5.1, 0, 1.5, 'liso', BEIGE);
  caja(19.3, 25.0, 0, 5.1, 0, 5.9, 'liso', GRIS);
  caja(19.3, 25.2, 5.1, H, 0, 5.9, 'liso', LAD2);

  // ---------- left section: brick terraces ----------
  caja(0, 0.5, 0, TOP, -0.3, 1.5, 'liso', LAD);
  caja(5.7, 7.5, 0, TOP, -0.35, 1.5, 'liso', LAD);
  for (let k = 0; k <= 5; k++) {
    const f = F0 + P * k;
    caja(0.5, 5.7, f - 0.4, f, -0.3, 1.5, 'liso', LAD2);
    caja(0, 3.0, f - 0.45, f + 0.8, -0.55, -0.3, 'liso', LAD);
    caja(3.0, 5.7, f - 0.45, f + 0.8, -0.95, -0.3, 'liso', LAD);
    if (k < 5) {
      ventana('frente', 0.6, 3.05, f + 0.1, f + 2.8, 1.5, {vidrio: VID, marco: ACERO, nx: 2});
      ventana('frente', 3.15, 5.6, f + 0.1, f + 2.8, 1.5, {vidrio: VID, marco: ACERO, nx: 2});
      for (let i = 0; i < 6; i++) {
        const s = k * 17 + i, x = 0.35 + i * 0.88, fr = x + 0.6 > 3.0 ? -0.95 : -0.55;
        const h = 0.2 + azar(s) * 0.45;
        caja(x, x + 0.6, f + 0.75, f + 0.8 + h, fr + 0.05, -0.2, 'liso', verde(s));
        if (i % 2 === 0) caja(x, x + 0.18, f - 0.5 + azar(s + 5) * 0.6, f + 0.85, fr - 0.06, fr + 0.06, 'liso', verde(s + 3));
      }
    }
  }
  ventana('frente', 0.8, 2.8, 0.1, 3.9, 0, {vidrio: VID, marco: ACERO, nx: 2, ny: 2});
  ventana('frente', 3.4, 5.4, 0.1, 3.9, 0, {vidrio: VID, marco: ACERO, nx: 2, ny: 2});
  caja(2.85, 3.35, 0, 5.4, -0.45, 0, 'concreto', BEIGE);

  // climbing vines on the brick pier
  for (let j = 0; j < 20; j++) for (let i = 0; i < 3; i++) {
    const s = 300 + j * 3 + i;
    if (i === 0 && azar(s + 40) < 0.35) continue;
    const y = 5.3 + j * 0.91, d = 0.12 + azar(s) * 0.4;
    caja(6.0 + i * 0.5, 6.5 + i * 0.5, y, y + 0.95, -0.35 - d, -0.33, 'liso', verde(s + 9));
  }

  // ---------- central section: white panels, louvres, planted galleries ----------
  const X0 = 7.5, X1 = 16.8, B = (X1 - X0) / 4;
  for (let k = 0; k <= 5; k++) {
    const f = F0 + P * k;
    caja(X0, X1, f - 0.3, f, 0, 1.5, 'liso', 0x55534f);
    if (k > 0) {
      for (let q = 0; q < 4; q++) {
        const y = f - 0.92 + q * 0.23;
        caja(X0, X1, y, y + 0.1, -0.16, 0.02, 'metal', ACERO);
      }
      for (let b = 0; b < 4; b++)
        caja(X0 + b * B + 0.06, X0 + (b + 1) * B - 0.06, f, f + 1.1, -0.13, 0.03, 'concreto', BLANCO);
    }
    if (k < 5) for (let b = 0; b < 4; b++)
      ventana('frente', X0 + b * B + 0.08, X0 + (b + 1) * B - 0.08, f + 0.1, f + 2.85, 1.5, {vidrio: VID, marco: ACERO, nx: 2});
  }
  for (let b = 0; b <= 4; b++) {
    const x = Math.min(Math.max(X0 + b * B, X0 + 0.05), X1 - 0.05);
    caja(x - 0.05, x + 0.05, 5.8, TOP, -0.2, 0.1, 'metal', ACERO);
  }
  // plants over the panels and hanging strands
  for (let k = 1; k <= 5; k++) for (let b = 0; b < 4; b++) {
    const f = F0 + P * k, s = 500 + k * 13 + b * 3, x = X0 + b * B;
    const w = 0.6 + azar(s) * 0.9, a = x + 0.1 + azar(s + 1) * 0.6;
    caja(a, a + w, f + 1.05, f + 1.3 + azar(s + 2) * 0.4, -0.2, 0.25, 'liso', verde(s));
    const v = a + w * 0.5;
    caja(v, v + 0.14, f + 1.1 - 0.7 - azar(s + 4) * 1.4, f + 1.15, -0.24, -0.12, 'liso', verde(s + 6));
    if (b % 2 === k % 2) caja(a + 0.05, a + 0.4, f + 0.3, f + 1.12, -0.26, -0.12, 'liso', verde(s + 7));
  }

  // ---------- shopfront ----------
  caja(7.5, 25.0, 0, 3.75, -0.1, 0, 'liso', OSC);
  caja(7.5, 25.0, 0, 0.12, -0.22, -0.1, 'liso', 0x4b4c4e);
  const NB = 10, SB = 17.4 / NB;
  for (let i = 0; i < NB; i++)
    ventana('frente', 7.55 + i * SB, 7.55 + (i + 1) * SB, 0.12, 3.7, -0.1, {vidrio: 0x66777b, marco: OSC, ny: 2, grosor: 0.06});
  for (let i = 0; i < 3; i++)
    ventana('der', 0.1 + i * 1.92, 2.0 + i * 1.92, 0.12, 3.7, 25.0, {vidrio: 0x66777b, marco: OSC, ny: 2, grosor: 0.06});
  // small D1 decals on the doors
  aviso('frente', 9.85, 10.35, 1.45, 1.95, -0.18, 'D1', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 11.6, 12.1, 1.45, 1.95, -0.18, 'D1', {fondo: ROJO, tinta: 0xffffff});
  // red fascia, white strip, copper band
  caja(7.3, 25.5, 3.7, 4.95, -0.6, 0, 'liso', ROJO);
  caja(25.0, 25.5, 3.7, 4.95, 0, 5.95, 'liso', ROJO);
  caja(7.3, 25.5, 4.95, 5.1, -0.8, 0, 'liso', 0xe9e8e4);
  caja(25.0, 25.5, 4.95, 5.1, 0, 5.95, 'liso', 0xe9e8e4);
  caja(7.3, 16.8, 5.1, 6.3, -0.95, 0, 'metal', COBRE);
  caja(16.8, 25.5, 5.1, 5.75, -0.95, 0, 'metal', COBRE);
  caja(25.0, 25.5, 5.1, 5.75, 0, 5.95, 'metal', COBRE);
  for (let i = 1; i < 5; i++)
    caja(7.3 + i * 1.9 - 0.03, 7.3 + i * 1.9 + 0.03, 5.1, 6.34, -0.98, -0.9, 'metal', OSC);
  for (let i = 0; i < 11; i++) {
    const s = 700 + i, x = 7.6 + i * 0.82;
    caja(x, x + 0.7, 6.25, 6.5 + azar(s) * 0.7, -0.85, -0.25, 'liso', verde(s));
    for (let q = 0; q < 2; q++) {
      const a = x + q * 0.35, h = 0.6 + azar(s * 3 + q) * 0.7;
      cuad([a, 6.3, -0.6], [a + 0.15, 6.3, -0.6], [a + 0.45, 6.3 + h, -1.05], [a + 0.05, 6.3 + h, -1.0], 'liso', verde(s + q + 20));
    }
    if (i % 4 === 1) caja(x, x + 0.25, 5.5, 6.32, -1.03, -0.9, 'liso', verde(s + 4));
  }

  // D1 logo sign near the corner
  caja(21.1, 23.1, 3.45, 5.4, -1.12, -0.6, 'liso', 0xf4f4f2);
  pano('frente', 21.2, 23.0, 3.55, 5.3, -1.135, 'liso', ROJO);
  const zl = -1.155;
  cuad([21.4, 4.35, zl], [22.6, 4.35, zl], [22.6, 5.1, zl], [21.4, 5.1, zl], 'liso', 0xffffff);
  cuad([21.4, 4.35, zl], [22.6, 4.35, zl], [22.12, 3.7, zl], [21.88, 3.7, zl], 'liso', 0xffffff);
  aviso('frente', 21.5, 22.3, 4.2, 5.0, -1.17, 'D', {fondo: 0xffffff, tinta: ROJO});
  const cx = 22.55, cy = 4.85, r = 0.36;
  for (let i = 0; i < 4; i++) {
    const pt = (n) => [cx + r * Math.cos(n * Math.PI / 4), cy + r * Math.sin(n * Math.PI / 4), -1.185];
    cuad([cx, cy, -1.185], pt(i * 2), pt(i * 2 + 1), pt(i * 2 + 2), 'liso', 0xf3b51f);
  }
  aviso('frente', cx - 0.19, cx + 0.19, cy - 0.25, cy + 0.25, -1.2, '1', {fondo: 0xf3b51f, tinta: 0x24489b});

  // ---------- green wall wrapping the right corner ----------
  const GY0 = 5.75, GY1 = 23.5;
  caja(16.8, 25.25, GY0, GY1, -0.35, 0, 'liso', 0x2c4524);
  caja(25.0, 25.3, GY0, GY1, 0, 5.9, 'liso', 0x2c4524);
  caja(16.8, 25.45, GY0, GY0 + 0.15, -0.8, -0.3, 'metal', ACERO);
  caja(16.72, 16.84, GY0, GY1, -0.6, 0, 'metal', ACERO);
  rejilla(16.85, 25.3, GY0 + 0.15, GY1, 10, 20, (a0, a1, y0, y1, i, j) => {
    const s = 1000 + j * 10 + i, d = 0.08 + azar(s) * 0.32;
    let c = verde(s + 31);
    if (i < 2 && j > 5 && j < 10) c = azar(s) > 0.4 ? 0x6b4a63 : 0x59405a;
    else if (Math.sin(i * 0.9 + j * 0.55) > 0.6) c = 0x8a9c55;
    caja(a0, a1, y0, y1, -0.35 - d, -0.33, 'liso', c);
    const x = a0 + azar(s + 2) * 0.4, h = 0.35 + azar(s + 3) * 0.35;
    cuad([x, y0 + 0.5, -0.35], [x + 0.3, y0 + 0.5, -0.35], [x + 0.4, y0 + 0.5 - h, -0.5 - d], [x - 0.05, y0 + 0.45 - h, -0.48 - d], 'liso', verde(s + 57));
  }, {margenX: 0, margenY: 0});
  rejilla(-0.3, 5.9, GY0, GY1, 7, 18, (a0, a1, y0, y1, i, j) => {
    const s = 2000 + j * 7 + i;
    caja(25.2, 25.32 + azar(s) * 0.17, y0, y1, a0, a1, 'liso', Math.sin(i + j * 0.6) > 0.65 ? 0x8a9c55 : verde(s));
  }, {margenX: 0, margenY: 0});

  // ---------- inferred right, rear and left sides ----------
  for (let k = 0; k < 5; k++) {
    const f = F0 + P * k;
    for (let i = 0; i < 8; i++)
      ventana('der', 8 + i * 5.2, 11.4 + i * 5.2, f + 0.9, f + 2.6, 20.7, {vidrio: VID, marco: ACERO});
    for (let i = 0; i < 5; i++)
      ventana('fondo', 1.6 + i * 3.8, 4.4 + i * 3.8, f + 0.9, f + 2.6, 49.85, {vidrio: VID, marco: ACERO});
    for (let i = 0; i < 4; i++)
      ventana('izq', 21 + i * 7, 23.6 + i * 7, f + 0.9, f + 2.6, 0.1, {vidrio: VID, marco: ACERO});
    pano('der', 6, 49.85, f - 0.3, f, 20.72, 'concreto', BEIGE);
    pano('fondo', 0.1, 20.7, f - 0.3, f, 49.87, 'concreto', BEIGE);
  }
  caja(8, 11, 0, 3, 49.8, 49.95, 'metal', 0x5c5f61);

  // ---------- roof ----------
  techo(0.8, 20.7, 1.5, 49.85, H + 0.02, 'concreto', 0x85837e);
  techo(19.3, 25.0, 0, 5.9, H + 0.03, 'concreto', 0x85837e);
  caja(0.1, 0.35, H, TOP, 1.5, 15.4, 'liso', LAD);
  caja(0.8, 1.05, H, TOP, 15.2, 18.1, 'liso', LAD);
  caja(0.1, 1.05, H, TOP, 15.15, 15.4, 'liso', LAD);
  caja(0.1, 1.05, H, TOP, 17.95, 18.2, 'liso', LAD);
  caja(0.1, 0.35, H, TOP, 18.2, 49.85, 'liso', LAD);
  caja(0.1, 20.7, H, TOP, 49.6, 49.85, 'liso', LAD);
  caja(20.45, 20.7, H, TOP, 5.9, 49.6, 'liso', LAD);
  caja(20.45, 25.2, H, TOP, 5.65, 5.9, 'liso', LAD);
  caja(7.5, 13.5, H, 25.5, 19, 25, 'concreto', 0xa7a298);
  caja(7.35, 13.65, 25.4, 25.6, 18.85, 25.15, 'concreto', GRIS);
  ventana('frente', 8.2, 9.2, H + 0.1, H + 2.3, 19, {vidrio: VID, marco: ACERO});
  for (let i = 0; i < 4; i++) {
    caja(4 + i * 3.4, 6.2 + i * 3.4, H, H + 1.3, 33, 35, 'metal', 0xa9adae);
    caja(4.3 + i * 3.4, 5.9 + i * 3.4, H + 1.3, H + 1.45, 33.3, 34.7, 'metal', 0x5c5f61);
  }
}
