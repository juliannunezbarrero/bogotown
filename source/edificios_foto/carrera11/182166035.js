export const medidas = { ancho: 52.9, fondo: 43.9, alto: 42.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24262a, FIN = 0x2e3135, VIGA = 0x1f2124, GRIS = 0x8c8b87;
  const VID = [0xa3b4bf, 0x93a6b2, 0xafbec7, 0x9aacb6];
  const B = 3.2, H = 3.5, Y0 = 4.6;
  const XL = 0.35, XT = XL + 6 * B, XR = XT + 9 * B; // low wing, tower start, tower end
  const ZT = 6 * B, ZL = 5 * B;
  const YB = Y0 + 3 * H, YT = Y0 + 10 * H, PAR = 0.8;

  // box expressed in facade coordinates
  function bx(cara, a0, a1, y0, y1, p, d, mat, col){
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const q0 = Math.min(p, p + s * d), q1 = Math.max(p, p + s * d);
    if (cara === 'frente' || cara === 'fondo') caja(a0, a1, y0, y1, q0, q1, mat, col);
    else caja(q0, q1, y0, y1, a0, a1, mat, col);
  }

  // deep steel grid with glass cells
  function malla(cara, a0, n, r0, r1, p, par){
    const s = (cara === 'frente' || cara === 'izq') ? -1 : 1;
    const yb = Y0 + r0 * H, yt = Y0 + r1 * H + par, a1 = a0 + n * B;
    for (let i = 0; i <= n; i++) {
      const a = a0 + i * B;
      bx(cara, a - 0.13, a + 0.13, yb, yt, p, 0.35, 'metal', FIN);
    }
    for (let r = r0; r < r1; r++) {
      const y = Y0 + r * H;
      bx(cara, a0, a1, r === r0 ? y : y - 0.2, y + 0.22, p, 0.29, 'metal', VIGA);
    }
    bx(cara, a0, a1, yt - 0.25, yt, p, 0.29, 'metal', VIGA);
    for (let r = r0; r < r1; r++) {
      const ultimo = r === r1 - 1;
      const y0 = Y0 + r * H + 0.24;
      const y1 = ultimo ? yt - 0.27 : Y0 + (r + 1) * H - 0.22;
      for (let i = 0; i < n; i++) {
        const c0 = a0 + i * B + 0.17, c1 = a0 + (i + 1) * B - 0.17;
        const col = VID[(i * 3 + r * 5 + ((i * r) % 3)) % 4];
        if (cara === 'frente') {
          ventana(cara, c0, c1, y0, y1, p, {vidrio: col, marco: NEGRO, grosor: 0.07, saliente: 0.08});
        } else {
          pano(cara, c0, c1, y0, y1, p + s * 0.03, 'vidrio', col);
        }
        const w = (c1 - c0) / 3;
        for (let k = 1; k < 3; k++) {
          pano(cara, c0 + k * w - 0.015, c0 + k * w + 0.015, y0, y1, p + s * 0.07, 'liso', 0x56616a);
        }
      }
      if (ultimo) {
        const yy = Y0 + r1 * H;
        pano(cara, a0, a1, yy - 0.12, yy - 0.04, p + s * 0.09, 'metal', 0x4b5258);
        pano(cara, a0, a1, yy - 0.62, yy - 0.54, p + s * 0.09, 'metal', 0x4b5258);
      }
    }
  }

  function estrella(cx, cy, R, z, col){
    const pt = (k, r) => {
      const t = Math.PI / 2 + k * Math.PI / 5;
      return [cx + Math.cos(t) * r, cy + Math.sin(t) * r, z];
    };
    for (let k = 0; k < 5; k++) {
      cuad([cx, cy, z], pt(2 * k - 1, R * 0.4), pt(2 * k, R), pt(2 * k + 1, R * 0.4), 'liso', col);
    }
  }

  // ---------- volumes ----------
  const G = 0.5;
  caja(0.6, XT, 0, Y0, G, ZL, 'liso', NEGRO);
  caja(XT, XR, 0, Y0, G, ZT, 'liso', NEGRO);
  caja(XR, 52.9, 0, Y0, G, ZL, 'liso', NEGRO);
  caja(12.8, 44, 0, Y0, ZL, 26, 'concreto', GRIS);
  techo(12.8, 44, ZT, 26, Y0 + 0.02, 'concreto', 0x77766f);
  caja(XL, XT, Y0 - 0.5, YB, 0, ZL, 'liso', NEGRO);
  caja(XT, XR, Y0 - 0.5, YT, 0, ZT, 'liso', NEGRO);
  // concrete core behind the tower
  caja(XT - 0.3, XT + 6.4, 0, 21, ZT - 0.1, 23.6, 'concreto', 0x96958f);

  // ---------- low wing: parapet and terrace ----------
  techo(XL, XT, 0, ZL, YB + 0.02, 'concreto', 0x85827a);
  caja(XL, XT, YB, YB + PAR, 0, 0.2, 'liso', NEGRO);
  caja(XL, XL + 0.2, YB, YB + PAR, 0.2, ZL, 'liso', NEGRO);
  caja(XL, XT, YB, YB + PAR, ZL - 0.2, ZL, 'liso', NEGRO);
  for (let i = 0; i < 5; i++) {
    const x = 2 + i * 3.4;
    caja(x, x + 1.8, YB, YB + 0.6, 0.6, 1.2, 'concreto', 0x6d6b66);
    caja(x + 0.1, x + 1.7, YB + 0.6, YB + 1.0 + (i % 2) * 0.2, 0.7, 1.1, 'liso', 0x4d6238);
  }

  // ---------- tower roof ----------
  techo(XT, XR, 0, ZT, YT + 0.02, 'concreto', 0x7d7b75);
  caja(XT, XR, YT, YT + PAR, 0, 0.2, 'liso', NEGRO);
  caja(XT, XR, YT, YT + PAR, ZT - 0.2, ZT, 'liso', NEGRO);
  caja(XT, XT + 0.2, YT, YT + PAR, 0.2, ZT - 0.2, 'liso', NEGRO);
  caja(XR - 0.2, XR, YT, YT + PAR, 0.2, ZT - 0.2, 'liso', NEGRO);
  caja(XT + 9, XT + 19, YT, 42.4, 8, 14.5, 'concreto', 0x8e8d88);
  for (let i = 0; i < 3; i++) {
    caja(XT + 20.5 + i * 2.3, XT + 22.2 + i * 2.3, YT, YT + 1.4, 9, 11.5, 'metal', 0x9a9d9e);
  }
  // slanted maintenance poles on the edge
  [XT + 5.6, XT + 15.2, XT + 24.8].forEach((x) => {
    cuad([x, YT + PAR - 0.1, 0.1], [x + 0.1, YT + PAR - 0.1, 0.1],
         [x + 0.6, 42.3, -0.5], [x + 0.5, 42.3, -0.5], 'metal', 0x6d7072);
  });

  // ---------- upper facades ----------
  malla('frente', XL, 6, 0, 3, 0, PAR);
  malla('frente', XT, 9, 0, 10, 0, PAR);
  malla('izq', 0, 5, 0, 3, XL, PAR);
  malla('izq', 0, 6, 3, 10, XT, PAR);
  malla('der', 0, 6, 0, 10, XR, PAR);
  malla('fondo', XT, 9, 0, 10, ZT, PAR);
  malla('fondo', XL, 5, 0, 3, ZL, PAR);

  // ---------- black band over the ground floor ----------
  caja(XL - 0.1, XR + 0.1, 4.0, Y0 + 0.05, -0.32, 0.55, 'metal', VIGA);
  caja(XL - 0.32, XL + 0.3, 4.0, Y0 + 0.05, 0, ZL, 'metal', VIGA);
  caja(XR, 52.9, 4.0, Y0 + 0.12, 0.15, 0.6, 'metal', VIGA);
  techo(XR, 52.9, 0.6, ZL, Y0 + 0.03, 'concreto', 0x6f6e69);
  caja(XR + 0.4, 52.9, Y0, Y0 + 0.3, ZL - 0.2, ZL, 'liso', NEGRO);

  // ---------- ground floor, main street ----------
  const OSC = 0x5d676b, MK = 0x17181a;
  const vg = (a0, a1, nx, col) => ventana('frente', a0, a1, 0.25, 3.95, G,
    {vidrio: col || OSC, marco: MK, grosor: 0.08, saliente: 0.08, nx: nx || 1, ny: 1});
  caja(0.6, 21, 0, 0.22, 0.35, G, 'concreto', 0x63625f);

  // Spaces
  aviso('frente', 0.75, 3.9, 0.35, 3.9, G - 0.04, '', {fondo: 0xc9cfce, tinta: 0x222222});
  aviso('frente', 0.9, 3.5, 2.9, 3.7, G - 0.07, 'REDEFINIMOS LA FORMA DE TRABAJAR.', {fondo: 0xc9cfce, tinta: 0x222222});
  aviso('frente', 0.9, 2.5, 1.45, 2.0, G - 0.07, 'Coworking, Oficinas', {fondo: 0xc9cfce, tinta: 0x222222});
  aviso('frente', 2.3, 3.8, 0.45, 0.9, G - 0.07, 'SPACES.', {fondo: 0xc9cfce, tinta: 0x111111});
  vg(4.0, 5.9, 1);
  vg(6.0, 9.7, 1);
  pano('frente', 8.3, 9.5, 0.4, 3.85, G - 0.05, 'liso', 0xd5d3cb);
  vg(9.85, 12.0, 2);
  pano('frente', 9.9, 11.95, 3.02, 3.1, G - 0.1, 'metal', MK);
  caja(10.78, 10.83, 0.8, 1.9, G - 0.16, G - 0.05, 'metal', 0xb9bcbd);
  caja(11.02, 11.07, 0.8, 1.9, G - 0.16, G - 0.05, 'metal', 0xb9bcbd);
  vg(12.1, 16.8, 1);
  pano('frente', 15.0, 15.8, 0.4, 3.85, G - 0.05, 'liso', 0xcfc6b0);
  aviso('frente', 12.5, 13.7, 2.0, 2.35, G - 0.1, 'SPACES.', {fondo: 0x3a3e40, tinta: 0xe8e8e8});
  // zigzag vinyl strip as a pale low band
  pano('frente', 6.1, 8.2, 0.4, 0.95, G - 0.05, 'liso', 0x6b6f70);
  pano('frente', 12.2, 14.9, 0.4, 0.75, G - 0.05, 'liso', 0x5c6062);
  // black panels and service door
  pano('frente', 16.9, 18.8, 0.2, 3.95, G - 0.03, 'metal', 0x2a2c30);
  vg(18.9, 19.9, 1, 0x3e474b);
  vg(20.0, 21.0, 1, 0x3e474b);
  caja(20.12, 20.17, 0.8, 1.9, G - 0.16, G - 0.05, 'metal', 0xb9bcbd);

  // lobby entrance with canopy
  vg(21.2, 22.8, 1, 0x7c8583);
  vg(22.9, 26.9, 4, 0x6d665c);
  pano('frente', 22.95, 26.85, 3.0, 3.08, G - 0.1, 'metal', MK);
  vg(27.0, 30.0, 1, 0x7a746b);
  pano('frente', 21.3, 22.7, 1.0, 1.12, G - 0.1, 'liso', 0xc9cfcf);
  pano('frente', 27.1, 29.9, 1.0, 1.12, G - 0.1, 'liso', 0xc9cfcf);
  caja(21.0, 27.0, 3.55, 4.0, -1.35, G, 'metal', 0x1c1d20);
  aviso('frente', 21.3, 24.6, 3.6, 3.95, -1.38, 'Av. Cra. 11 # 79 - 52', {fondo: 0x1c1d20, tinta: 0xf0f0f0});

  // black double service door
  pano('frente', 30.15, 33.2, 0.05, 3.95, G - 0.03, 'metal', 0x25272b);
  pano('frente', 31.65, 31.69, 0.05, 3.1, G - 0.05, 'liso', 0x0f1011);
  pano('frente', 30.15, 33.2, 3.1, 3.14, G - 0.05, 'liso', 0x0f1011);
  caja(31.4, 31.5, 1.1, 1.35, G - 0.12, G, 'metal', 0xc4c6c7);
  caja(32.95, 33.05, 1.1, 1.35, G - 0.12, G, 'metal', 0xc4c6c7);

  // Heineken shopfront
  const VERDE = 0x1f7a35;
  vg(33.4, 36.2, 1, 0x2f6b48);
  vg(36.3, 43.4, 2, 0x9fb0a6);
  aviso('frente', 34.0, 43.2, 0.5, 2.5, G - 0.11, 'Heineken', {fondo: 0xa9b8ae, tinta: 0x12652b});
  estrella(39.6, 2.95, 0.85, G - 0.14, 0xc3261f);
  vg(43.5, 49.7, 1, VERDE);
  pano('frente', 43.6, 49.6, 0.35, 3.85, G - 0.09, 'liso', VERDE);
  pano('frente', 48.9, 49.2, 0.35, 3.85, G - 0.11, 'liso', 0x4da552);
  aviso('frente', 44.3, 48.6, 2.95, 3.65, G - 0.12, 'Sabor único y balanceado para ese primer', {fondo: VERDE, tinta: 0xf2f5ee});
  aviso('frente', 45.9, 48.1, 2.2, 2.85, G - 0.12, '¡ahhh!', {fondo: VERDE, tinta: 0xffffff});
  estrella(47.0, 1.65, 0.28, G - 0.13, 0xd22a22);
  aviso('frente', 46.1, 47.9, 0.95, 1.35, G - 0.12, 'Heineken', {fondo: VERDE, tinta: 0xffffff});
  vg(49.8, 52.8, 1, 0x22272a);
  aviso('frente', 50.0, 52.6, 2.8, 3.3, G - 0.1, 'Sabor único', {fondo: 0x15181a, tinta: 0xffffff});
  pano('frente', 51.2, 52.2, 1.2, 2.5, G - 0.1, 'liso', 0xb39a5a);
  estrella(50.7, 0.9, 0.25, G - 0.12, 0xd22a22);

  // signs on the black band
  aviso('frente', 0.6, 2.6, 4.1, 4.5, -0.35, 'SPACES.', {fondo: VIGA, tinta: 0xf2f2f2});
  aviso('frente', 10.2, 11.7, 4.15, 4.4, -0.35, '79-66', {fondo: VIGA, tinta: 0xe6e6e6});

  // ---------- ground floor, left side ----------
  for (let i = 0; i < 5; i++) {
    const z0 = 0.7 + i * 3.04;
    ventana('izq', z0, z0 + 2.9, 0.25, 3.9, 0.6,
      {vidrio: OSC, marco: MK, grosor: 0.08, saliente: 0.08, nx: 2, ny: 1});
  }
  aviso('izq', 1, 3.2, 4.1, 4.5, 0.01, 'SPACES.', {fondo: VIGA, tinta: 0xf2f2f2});

  // ---------- rear ground floor ----------
  for (let i = 0; i < 7; i++) {
    const x = 14 + i * 4.2;
    ventana('fondo', x, x + 2.8, 1.0, 3.4, 26, {vidrio: 0x77858c, marco: NEGRO, nx: 2, ny: 1});
  }
  // small windows on the concrete core
  for (let r = 0; r < 4; r++) {
    const y = 6 + r * H;
    ventana('fondo', XT + 2, XT + 4, y, y + 1.4, 23.6, {vidrio: 0x77858c, marco: NEGRO, nx: 2, ny: 1});
  }
}
