export const medidas = { ancho: 15.7, fondo: 14.8, alto: 17.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x8c5540, BR2 = 0x824c39, BRS = 0x94604a, CREMA = 0xb3a78f, BLANCO = 0xd2cfc8;
  const MARCO = 0x2b2623, VID = 0x3c4348, NEGRO = 0x17171a, GRIS = 0x77736c;
  const TOP = 15.1, ROOF = 14.6;
  const sills = [4.1, 6.85, 9.6, 12.35], H = 1.5;

  // ---------- Main volumes ----------
  caja(0.2, 15.4, 0, 2.9, 1.3, 8.6, 'ladrillo', BR2);
  caja(0.2, 15.4, 2.9, ROOF, 0.5, 8.6, 'ladrillo', BRS);
  caja(4.8, 15.2, 0, ROOF, 8.6, 14.8, 'ladrillo', BRS);

  // front layer: left and right bays
  caja(0.2, 5.3, 2.9, TOP, 0, 0.5, 'ladrillo', BR);
  caja(8.35, 15.65, 2.9, TOP, 0, 0.5, 'ladrillo', BR);
  // centre bay: brick spandrels leaving recessed windows
  let yb = 2.9;
  for (let i = 0; i < 4; i++) {
    const s = sills[i] - 0.12;
    caja(5.3, 8.35, yb, s, 0.03, 0.5, 'ladrillo', BR);
    yb = sills[i] + H;
  }
  caja(5.3, 8.35, yb, 14.92, 0.03, 0.5, 'ladrillo', BR);

  // projecting piers
  caja(4.72, 5.3, 3.5, TOP, -0.14, 0, 'ladrillo', BR2);
  caja(8.35, 8.83, 3.65, TOP, -0.14, 0, 'ladrillo', BR2);
  caja(8.42, 8.76, 3.4, 3.65, -0.08, 0, 'ladrillo', BR2);
  caja(14.98, 15.65, 3.1, TOP, -0.14, 0, 'ladrillo', BR2);

  // ---------- Upper windows ----------
  const divs = (a0, a1, y0, y1, p, fr) => {
    for (const f of fr) {
      const x = a0 + (a1 - a0) * f;
      caja(x - 0.03, x + 0.03, y0, y1, p - 0.07, p, 'metal', MARCO);
    }
  };
  for (let i = 0; i < 4; i++) {
    const s = sills[i], h = s + H;
    // left bay
    ventana('frente', 1.0, 4.68, s, h, 0, {vidrio: VID, marco: MARCO});
    divs(1.0, 4.68, s, h, 0, [0.08, 0.54]);
    caja(0.95, 4.72, h, h + 0.08, -0.09, 0, 'concreto', CREMA);
    caja(0.95, 4.72, s - 0.07, s, -0.09, 0, 'concreto', 0x75604f);
    // recessed centre bay
    const cs = s - 0.12, ch = h - 0.24;
    ventana('frente', 5.32, 8.33, cs, ch, 0.5, {vidrio: VID, marco: MARCO});
    divs(5.32, 8.33, cs, ch, 0.5, [0.12, 0.53, 0.93]);
    cuad([5.3, h, 0.03], [8.35, h, 0.03], [8.35, ch, 0.49], [5.3, ch, 0.49], 'concreto', CREMA);
    caja(5.3, 8.35, h, h + 0.07, -0.02, 0.03, 'concreto', CREMA);
    // right bay
    ventana('frente', 8.88, 14.93, s, h, 0, {vidrio: VID, marco: MARCO});
    divs(8.88, 14.93, s, h, 0, [0.39, 0.6, 0.95]);
    caja(8.83, 14.98, h, h + 0.08, -0.09, 0, 'concreto', CREMA);
    caja(8.83, 14.98, s - 0.07, s, -0.09, 0, 'concreto', 0x75604f);
  }
  // small opening sash seen in the third row
  caja(11.24, 12.51, 10.35, 10.4, -0.07, 0, 'metal', MARCO);

  // dark parapet copings
  caja(0.2, 5.3, TOP, TOP + 0.05, -0.16, 0.5, 'metal', 0x3a302c);
  caja(5.3, 8.35, 14.92, 14.97, -0.03, 0.5, 'metal', 0x3a302c);
  caja(8.35, 15.65, TOP, TOP + 0.05, -0.17, 0.5, 'metal', 0x3a302c);

  // ---------- Ground floor ----------
  caja(0.2, 0.6, 0, 2.9, 0, 1.3, 'ladrillo', BR2);
  caja(4.6, 5.6, 0, 2.9, 0, 1.3, 'ladrillo', BR);
  caja(8.0, 9.6, 0, 2.9, 0, 1.3, 'ladrillo', BR);
  caja(14.95, 15.65, 0, 2.9, 0, 1.3, 'ladrillo', BR);
  caja(0.6, 4.6, 0, 2.9, 0.5, 1.3, 'liso', 0x35302d);
  caja(9.6, 14.95, 0, 2.9, 0.5, 1.3, 'liso', 0x242322);
  // soffit
  cuad([0.2, 2.89, 0], [15.65, 2.89, 0], [15.65, 2.89, 1.3], [0.2, 2.89, 1.3], 'liso', 0xaaa69c);
  // white ledge
  caja(0.2, 15.65, 2.93, 3.08, -0.18, 0, 'concreto', BLANCO);

  // left shop
  ventana('frente', 0.65, 3.35, 0.15, 2.85, 0.5, {vidrio: 0x353c42, marco: 0x8a8985, nx: 2});
  ventana('frente', 3.4, 4.55, 0.05, 2.85, 0.5, {vidrio: 0x2a2e33, marco: 0x3a3735});
  // entrance
  caja(5.6, 8.0, 0, 0.12, 0.05, 1.3, 'ladrillo', 0x8a4a38);
  pano('frente', 5.6, 8.0, 0.12, 2.89, 1.28, 'liso', 0xd6d4cc);
  ventana('frente', 5.75, 7.9, 0.14, 2.8, 1.27, {vidrio: 0x7d8881, marco: 0xc9c9c4});
  caja(6.75, 6.8, 0.14, 2.3, 1.19, 1.27, 'metal', 0xc4c6c4);
  caja(5.75, 7.9, 2.27, 2.33, 1.19, 1.27, 'metal', 0xc4c6c4);
  caja(6.62, 6.66, 0.9, 1.6, 1.15, 1.27, 'metal', 0xe0e0e0);
  caja(6.89, 6.93, 0.9, 1.6, 1.15, 1.27, 'metal', 0xe0e0e0);
  // salon shopfront
  ventana('frente', 9.65, 10.75, 0.05, 2.8, 0.5, {vidrio: 0x23282a, marco: 0x1c1c1c});
  caja(10.55, 10.6, 0.9, 1.7, 0.38, 0.5, 'metal', 0xb8b8b8);
  ventana('frente', 10.8, 14.9, 0.25, 2.8, 0.5, {vidrio: 0x2b3230, marco: 0x1c1c1c, nx: 3});
  pano('frente', 9.75, 9.98, 1.1, 2.2, 0.42, 'liso', 0x9fb0bd);
  pano('frente', 10.95, 11.25, 1.0, 2.6, 0.42, 'liso', 0x55585a);

  // ---------- Hairdresser sign ----------
  caja(0.65, 4.2, 3.12, 4.0, -0.14, 0, 'metal', 0x202225);
  aviso('frente', 1.45, 3.1, 3.72, 3.93, -0.15, 'PELUQUERIA', {fondo: 0x202225, tinta: 0xe8e4d8});
  aviso('frente', 1.35, 3.2, 3.38, 3.72, -0.15, 'PABLO CARDENAS', {fondo: 0x202225, tinta: 0xd8c832});
  aviso('frente', 1.2, 3.2, 3.16, 3.36, -0.15, 'EXTENSIONES DE CABELLO', {fondo: 0x202225, tinta: 0xe8e4d8});
  // round yellow emblem
  for (let k = 0; k < 12; k++) {
    const a = k * Math.PI / 6, b = a + Math.PI / 6, cx = 1.02, cy = 3.57;
    const P = (r, t) => [cx + r * Math.cos(t), cy + r * Math.sin(t), -0.155];
    cuad(P(0.17, a), P(0.26, a), P(0.26, b), P(0.17, b), 'liso', 0xc9bb30);
  }
  caja(0.96, 1.08, 3.51, 3.63, -0.155, -0.14, 'liso', 0xc9bb30);
  // portrait
  pano('frente', 3.25, 4.15, 3.16, 3.96, -0.15, 'liso', 0xb5b5b5);
  pano('frente', 3.5, 3.88, 3.28, 3.85, -0.157, 'liso', 0xe6e2de);
  pano('frente', 3.56, 3.66, 3.62, 3.66, -0.163, 'liso', 0x222222);
  pano('frente', 3.73, 3.83, 3.62, 3.66, -0.163, 'liso', 0x222222);
  pano('frente', 3.63, 3.77, 3.38, 3.42, -0.163, 'liso', 0x7a3c3c);
  // barber pole
  caja(4.72, 4.9, 3.55, 4.25, -0.3, -0.14, 'liso', 0xd8d8d8);
  caja(4.71, 4.91, 3.65, 3.78, -0.31, -0.14, 'liso', 0x33507d);
  caja(4.71, 4.91, 3.95, 4.08, -0.31, -0.14, 'liso', 0xa33a36);
  // house number plate
  caja(6.85, 7.2, 3.13, 3.28, -0.01, 0.03, 'metal', 0x2f3b35);

  // ---------- ROCA awning ----------
  const ax0 = 10.2, ax1 = 14.96, yt = 4.02, ym = 3.0, yl = 2.68, zt = -0.1, zf = -0.65;
  cuad([ax0, yt, zt], [ax1, yt, zt], [ax1, ym, zf], [ax0, ym, zf], 'liso', NEGRO);
  caja(ax0, ax1, yt - 0.04, yt, zt, 0, 'liso', NEGRO);
  pano('frente', ax0, ax1, yl, ym, zf, 'liso', NEGRO);
  for (const x of [ax0, ax1])
    cuad([x, yt, 0], [x, ym, zf], [x, yl, zf], [x, yl, 0], 'liso', NEGRO);
  aviso('frente', ax0 + 0.15, ax0 + 1.35, 2.71, 2.97, zf - 0.01, 'Jorge Rojas - Camila Castillo', {fondo: NEGRO, tinta: 0xf0f0f0});
  aviso('frente', ax1 - 1.1, ax1 - 0.1, 2.71, 2.98, zf - 0.01, 'SALÓN', {fondo: NEGRO, tinta: 0xf5f5f5});
  // logo drawn on the slope
  const sl = (u0, u1, v0, v1) => {
    const Z = v => zf + (zt - zf) * (v - ym) / (yt - ym) - 0.012;
    cuad([u0, v0, Z(v0)], [u1, v0, Z(v0)], [u1, v1, Z(v1)], [u0, v1, Z(v1)], 'liso', 0xf2f2f2);
  };
  const lx = 12.3, ly = 3.2, L = 0.62, g = 0.018;
  sl(lx, lx + L, ly, ly + g);
  sl(lx, lx + L, ly + L - g, ly + L);
  sl(lx, lx + g, ly, ly + L);
  sl(lx + L - g, lx + L, ly, ly + L);
  const letras = {
    R: ['110', '101', '110', '101', '101'],
    O: ['111', '101', '101', '101', '111'],
    C: ['111', '100', '100', '100', '111'],
    A: ['010', '101', '111', '101', '101']
  };
  const letra = (c, x, y) => {
    const q = 0.026;
    letras[c].forEach((f, r) => {
      for (let k = 0; k < 3; k++)
        if (f[k] === '1') sl(x + k * q, x + (k + 1) * q, y + (4 - r) * q, y + (5 - r) * q);
    });
  };
  letra('R', lx + 0.07, ly + 0.43);
  letra('O', lx + 0.47, ly + 0.43);
  letra('C', lx + 0.07, ly + 0.07);
  letra('A', lx + 0.47, ly + 0.07);
  // security camera
  caja(15.3, 15.42, 3.75, 3.87, -0.36, -0.14, 'liso', 0xe4e4e4);

  // ---------- Left party wall ----------
  // washed render patch near the top
  pano('izq', 0.35, 3.2, 11.6, 14.9, 0.185, 'ladrillo', 0xa88672);
  pano('izq', 3.2, 4.3, 12.6, 14.5, 0.185, 'ladrillo', 0xa07a66);
  caja(0.16, 0.2, 6.3, 15.0, 1.55, 1.6, 'metal', 0x4a3a33);
  // scar of the demolished neighbouring house
  const VJ = 0xbd8259, HX = 0.17;
  cuad([HX, 0, 0.3], [HX, 0, 5.4], [HX, 7.1, 5.4], [HX, 6.2, 0.3], 'ladrillo', VJ);
  cuad([HX, 0, 5.4], [HX, 0, 8.5], [HX, 6.4, 8.5], [HX, 7.1, 5.4], 'ladrillo', VJ);
  cuad([0.15, 6.1, 0.3], [0.15, 7.0, 5.4], [0.15, 7.15, 5.4], [0.15, 6.25, 0.3], 'concreto', 0x6d625a);
  cuad([0.15, 7.0, 5.4], [0.15, 6.3, 8.5], [0.15, 6.45, 8.5], [0.15, 7.15, 5.4], 'concreto', 0x6d625a);
  caja(0.12, 0.2, 4.95, 5.2, 0.3, 8.5, 'concreto', 0x736a62);
  caja(0.12, 0.2, 0, 6.2, 0.65, 0.95, 'concreto', 0x70665e);
  caja(0.12, 0.2, 0, 7.0, 5.1, 5.4, 'concreto', 0x7b7168);

  // ---------- Roof ----------
  techo(5.0, 15.2, 0.5, 8.6, ROOF + 0.02, 'concreto', GRIS);
  techo(5.0, 15.0, 8.6, 14.6, ROOF + 0.02, 'concreto', GRIS);
  caja(15.2, 15.4, ROOF, TOP, 0.5, 8.6, 'ladrillo', BRS);
  caja(15.0, 15.2, ROOF, TOP, 8.6, 14.8, 'ladrillo', BRS);
  caja(4.8, 15.0, ROOF, TOP, 14.6, 14.8, 'ladrillo', BRS);
  caja(4.8, 5.0, ROOF, TOP, 8.6, 14.6, 'ladrillo', BRS);
  // raised left block with sloping side wall
  const zg = 3.2, yh = 17.05, yr = 16.2;
  caja(0.2, 5.0, ROOF, TOP, 0.5, 8.6, 'ladrillo', BRS);
  for (const x of [0.2, 5.0])
    cuad([x, TOP, zg], [x, TOP, 8.6], [x, yr, 8.6], [x, yh, zg], 'ladrillo', BRS);
  pano('fondo', 0.2, 5.0, TOP, yr, 8.6, 'ladrillo', BRS);
  pano('frente', 0.2, 5.0, TOP, yh, zg, 'ladrillo', BRS);
  inclinado(0.2, 5.0, yh, zg, yr, 8.6, 'concreto', 0x7d6a60);
  // vent pipes
  caja(0.5, 0.6, 16.7, 17.12, 4.0, 4.1, 'metal', 0x9a9a98);
  caja(0.75, 0.85, 16.7, 17.12, 4.0, 4.1, 'metal', 0x9a9a98);

  // glazed rooftop room at the front-left corner
  const gx0 = 0.25, gx1 = 4.95, gz = 0.1, yf = 16.5, yk = 17.0, GL = 0x59646a, FR = 0x2c2e30;
  ventana('frente', gx0, gx1, TOP + 0.05, yf, gz, {vidrio: GL, marco: FR, nx: 4});
  for (const x of [gx0, gx1]) {
    cuad([x, TOP, gz], [x, TOP, zg], [x, yk, zg], [x, yf, gz], 'vidrio', GL);
    const o = x === gx0 ? -0.03 : 0.03;
    cuad([x + o, yf - 0.09, gz], [x + o, yk - 0.09, zg], [x + o, yk, zg], [x + o, yf, gz], 'metal', FR);
    for (let k = 0; k < 4; k++) {
      const z = gz + k * (zg - gz - 0.07) / 3;
      const y = yf + (yk - yf) * (z - gz) / (zg - gz);
      caja(x - 0.035, x + 0.035, TOP, y, z, z + 0.07, 'metal', FR);
    }
  }
  inclinado(gx0, gx1, yf, gz, yk, zg, 'vidrio', 0x66727a);
  for (let k = 0; k < 5; k++) {
    const x = gx0 + k * (gx1 - gx0 - 0.07) / 4;
    inclinado(x, x + 0.07, yf + 0.02, gz, yk + 0.02, zg, 'metal', FR);
  }

  // ---------- Back facades (inferred) ----------
  for (let i = 0; i < 5; i++) {
    const s = i === 0 ? 1.1 : sills[i - 1];
    rejilla(5.4, 14.6, s, s + 1.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 14.8, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.45, margenY: 0});
    if (i > 0) {
      ventana('fondo', 1.4, 3.8, s, s + 1.4, 8.6, {vidrio: VID, marco: MARCO, nx: 2});
      ventana('izq', 10.4, 12.8, s, s + 1.4, 4.8, {vidrio: VID, marco: MARCO, nx: 2});
    }
  }
}
