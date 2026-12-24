export const medidas = { ancho: 28.9, fondo: 23.2, alto: 7.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x17181b, NEGRO2 = 0x222327, PERFIL = 0x101114;
  const VID = 0x5f6b72, VIDOSC = 0x252b30, VIDCLARO = 0x8b979c, VIDMED = 0x3a4247;
  const PAPEL = 0x9c8662, PAPEL2 = 0x8c7755, GRIS = 0x85868a, BLANCO = 0xe9e9e6;
  const X0 = 8.0, X1 = 28.6, NB = 8, B = (X1 - X0) / NB;
  const H = 7.05, HB = 4.6;

  // ---------- Volumes ----------
  caja(X0, 28.5, 0, 6.7, 0.2, 5.3, 'liso', NEGRO2);        // tall glazed showroom
  caja(X0, 28.2, 0, 5.2, 5.3, 14.5, 'liso', NEGRO2);       // recessed glazing on the right side
  caja(X0, 28.5, 5.2, 6.7, 5.3, 14.5, 'liso', NEGRO2);     // sign volume above it
  caja(0.45, X0, 0, HB, 0.2, 14.5, 'metal', NEGRO);        // low black volume on the left
  caja(0.45, 25.9, 0, HB, 14.5, 23.1, 'concreto', 0x77787a); // low rear volume

  // ---------- Roofs and parapets ----------
  techo(X0, 28.5, 0.2, 14.5, 6.72, 'concreto', 0x55575a);
  caja(X0 - 0.05, X1, 6.65, H, 0.04, 0.34, 'metal', NEGRO);
  caja(28.3, X1 + 0.03, 6.65, H, 0.04, 14.55, 'metal', NEGRO);
  caja(X0 - 0.05, X0 + 0.2, 6.65, H, 0.34, 14.55, 'metal', NEGRO);
  caja(X0 + 0.2, 28.3, 6.65, H, 14.3, 14.55, 'metal', NEGRO);
  for (let i = 1; i < NB; i++) caja(X0 + i * B - 0.012, X0 + i * B + 0.012, 6.66, 7.04, 0.03, 0.05, 'liso', 0x33353a);
  caja(12, 13.6, 6.7, 7.05, 9, 10.2, 'metal', 0x8c9092);
  caja(15, 16.6, 6.7, 7.05, 9, 10.2, 'metal', 0x8c9092);

  techo(0.45, X0, 0.2, 14.5, HB + 0.02, 'concreto', 0x505255);
  techo(0.45, 25.9, 14.5, 23.1, HB + 0.02, 'concreto', 0x5b5d60);
  caja(0.45, X0, HB, HB + 0.15, 0.2, 0.4, 'metal', NEGRO);
  caja(0.45, 0.65, HB, HB + 0.15, 0.4, 23.1, 'metal', NEGRO);
  caja(0.65, 25.9, HB, HB + 0.15, 22.9, 23.1, 'concreto', 0x6b6c6e);
  caja(25.7, 25.9, HB, HB + 0.15, 14.55, 22.9, 'concreto', 0x6b6c6e);

  // ---------- Main facade: 8 full-height glazed bays ----------
  const P = 0.18;
  caja(X0, X1, 0, 0.1, 0.05, 0.2, 'concreto', 0x9a9890);
  for (let i = 0; i < NB; i++) {
    const a = X0 + i * B, b = a + B;
    if (i < 2) {
      // dark ground floor with vertical slats
      pano('frente', a, b, 0.1, 2.6, P, 'vidrio', VIDOSC);
      pano('frente', a, b, 2.6, 6.65, P, 'vidrio', VID);
      for (let k = 1; k < 10; k++) {
        const x = a + k * B / 10;
        caja(x - 0.02, x + 0.02, 0.1, 2.6, 0.11, 0.2, 'metal', PERFIL);
      }
      caja(a, b, 2.58, 2.72, 0.08, 0.2, 'metal', PERFIL);
      caja(a, b, 0.1, 0.2, 0.08, 0.2, 'metal', PERFIL);
    } else {
      const door = i === 3;
      const yp = 2.3;
      // brown paper covering the inside of the shopfront
      for (let k = 0; k < 4; k++) {
        const u = a + k * B / 4, v = u + B / 4;
        if (door && k === 3) {
          pano('frente', u, v, 1.15, yp, P, 'liso', PAPEL2);
          pano('frente', u, v, 0.1, 1.15, P, 'vidrio', VIDOSC);
        } else {
          pano('frente', u, v, 0.1, 1.2, P, 'liso', (k + i) % 2 ? PAPEL : PAPEL2);
          pano('frente', u, v, 1.2, yp, P, 'liso', (k + i) % 3 ? PAPEL : 0xa58f6b);
        }
      }
      if (i < 4) {
        pano('frente', a, b, yp, 6.65, P, 'vidrio', VID);
      } else {
        // tones of the mezzanine perceived behind the glass
        pano('frente', a, b, yp, 2.55, P, 'vidrio', VIDOSC);
        pano('frente', a, b, 2.55, 3.65, P, 'vidrio', VIDCLARO);
        pano('frente', a, b, 3.65, 4.35, P, 'vidrio', VIDMED);
        pano('frente', a, b, 4.35, 6.65, P, 'vidrio', VID);
      }
      caja(a, b, 0.1, 0.17, 0.1, 0.2, 'metal', PERFIL);
      if (door) {
        caja(a, b, 2.5, 2.72, 0.05, 0.2, 'metal', PERFIL);
        caja(a + 0.62, a + 0.68, 0.1, 2.5, 0.1, 0.2, 'metal', PERFIL);
        caja(a + B * 0.75 - 0.03, a + B * 0.75 + 0.03, 0.1, 2.5, 0.1, 0.2, 'metal', PERFIL);
        pano('frente', a + 0.68, b - 0.05, 1.28, 1.42, 0.16, 'liso', 0x8f8b83);
      }
    }
    // fine glass joint
    caja(a, b, 4.92, 4.935, 0.165, 0.2, 'metal', 0x4a5054);
  }
  for (let i = 0; i <= NB; i++) {
    const x = X0 + i * B, w = (i === 0 || i === NB) ? 0.08 : 0.045;
    const c = i === 0 ? x + w : i === NB ? x - w : x;
    caja(c - w, c + w, 0, 6.66, 0.07, 0.22, 'metal', PERFIL);
  }
  // sheets of paper stuck on bay 3
  pano('frente', X0 + 3 * B - 0.36, X0 + 3 * B - 0.12, 1.95, 2.2, 0.16, 'liso', BLANCO);
  pano('frente', X0 + 3 * B - 0.34, X0 + 3 * B - 0.14, 1.66, 1.9, 0.16, 'liso', BLANCO);

  // rental sign, bay 5
  {
    const a = X0 + 4 * B + 0.72;
    caja(a, a + 1.15, 1.5, 2.3, 0.14, 0.2, 'liso', BLANCO);
    aviso('frente', a + 0.03, a + 1.12, 1.92, 2.27, 0.13, 'SE ARRIENDA', {fondo: 0xe9e9e6, tinta: 0xc4262c});
    aviso('frente', a + 0.03, a + 1.12, 1.53, 1.92, 0.13, '321 204 40 41', {fondo: 0xe9e9e6, tinta: 0x18181c});
  }

  // faint lettering above the billboard
  aviso('frente', 24.2, 25.85, 5.8, 6.08, 0.16, 'DS STORE', {fondo: 0x5f6b72, tinta: 0x8f999d});

  // ---------- Large black billboard, bays 7 and 8 ----------
  const L0 = X0 + 6 * B + 0.17, L1 = X1, F = 0x1d1e23, ZT = 0.02;
  caja(L0, L1, 1.7, 5.7, 0.04, 0.2, 'liso', F);
  const txt = (a, b, y0, y1, t) => aviso('frente', a, b, y0, y1, ZT, t, {fondo: F, tinta: 0xf4f4f4});
  txt(L0 + 0.9, L1 - 0.9, 5.05, 5.35, '¡Nos movemos para');
  txt(L0 + 0.8, L1 - 0.8, 4.75, 5.05, 'estar mas cerca de Ti!');
  txt(L0 + 0.7, L1 - 0.7, 4.38, 4.65, 'Nos trasladamos a 3.2 km');
  txt(L0 + 1.0, L1 - 1.0, 4.11, 4.38, 'C.C Usaquén Plaza');
  txt(L0 + 0.35, L1 - 0.35, 3.62, 3.94, 'Carrera 7 No. 120-20 - Bogotá');
  txt(L0 + 0.6, L0 + 2.2, 3.05, 3.23, 'Escanea este QR');
  txt(L0 + 0.6, L0 + 2.2, 2.85, 3.03, 'y llega fácil con');
  txt(L0 + 0.15, L0 + 0.85, 5.03, 5.15, 'DS AUTOMOBILES');
  // DS emblem
  {
    const cx = L0 + 0.5, cy = 5.38, z = ZT, W = 0xe6e6e6;
    cuad([cx - 0.17, cy + 0.13, z], [cx - 0.05, cy + 0.08, z], [cx + 0.02, cy, z], [cx - 0.05, cy, z], 'liso', W);
    cuad([cx - 0.17, cy - 0.13, z], [cx - 0.05, cy - 0.08, z], [cx + 0.02, cy, z], [cx - 0.05, cy, z], 'liso', W);
    cuad([cx + 0.17, cy + 0.13, z], [cx + 0.09, cy + 0.02, z], [cx + 0.02, cy, z], [cx + 0.05, cy + 0.07, z], 'liso', W);
    cuad([cx + 0.17, cy - 0.13, z], [cx + 0.09, cy - 0.02, z], [cx + 0.02, cy, z], [cx + 0.05, cy - 0.07, z], 'liso', W);
  }
  // navigation app icon
  {
    const cx = L0 + 1.45, cy = 2.52, n = 12;
    const disco = (r, z, col) => {
      for (let k = 0; k < n; k += 2) {
        const q = (j) => [cx + r * 1.1 * Math.cos(j * 2 * Math.PI / n), cy + r * Math.sin(j * 2 * Math.PI / n), z];
        cuad([cx, cy, z], q(k), q(k + 1), q(k + 2), 'liso', col);
      }
    };
    disco(0.25, 0.025, 0x4f9be8);
    disco(0.2, 0.018, F);
    pano('frente', cx - 0.1, cx - 0.04, cy + 0.02, cy + 0.08, 0.01, 'liso', 0x4f9be8);
    pano('frente', cx + 0.04, cx + 0.1, cy + 0.02, cy + 0.08, 0.01, 'liso', 0x4f9be8);
    pano('frente', cx - 0.09, cx + 0.09, cy - 0.1, cy - 0.06, 0.01, 'liso', 0x4f9be8);
  }
  // QR code
  {
    const q0 = L0 + 2.42, qy = 1.95, S = 1.72, N = 23, m = S / N;
    pano('frente', q0, q0 + S, qy, qy + S * 0.96, 0.025, 'liso', 0xf2f2f2);
    const my = S * 0.96 / N;
    const finder = (c, r) => {
      const d = Math.max(Math.abs(c - 3), Math.abs(r - 3));
      return d === 3 || d <= 1;
    };
    for (let r = 0; r < 21; r++) {
      let ini = -1;
      for (let c = 0; c <= 21; c++) {
        let on = false;
        if (c < 21) {
          if (c < 8 && r < 8) on = c < 7 && r < 7 && finder(c, r);
          else if (c > 12 && r < 8) on = c > 13 && r < 7 && finder(c - 14, r);
          else if (c < 8 && r > 12) on = c < 7 && r > 13 && finder(c, r - 14);
          else on = ((c * 7 + r * 13 + c * r * 3 + ((c * c + r) % 5)) % 7) < 3;
        }
        if (on && ini < 0) ini = c;
        if (!on && ini >= 0) {
          pano('frente', q0 + (ini + 1) * m, q0 + (c + 1) * m, qy + (21 - r) * my, qy + (22 - r) * my, 0.012, 'liso', F);
          ini = -1;
        }
      }
    }
  }

  // ---------- Right side: 2 tall glazed bays ----------
  const PR = 28.52, zs = [0.2, 2.75, 5.3];
  for (let i = 0; i < 2; i++) {
    const a = zs[i], b = zs[i + 1], w = (b - a) / 3;
    for (let k = 0; k < 3; k++) {
      pano('der', a + k * w, a + (k + 1) * w, 0.1, 1.2, PR, 'liso', (k + i) % 2 ? PAPEL : PAPEL2);
      pano('der', a + k * w, a + (k + 1) * w, 1.2, 2.3, PR, 'liso', (k + i) % 2 ? 0xa58f6b : PAPEL);
    }
    pano('der', a, b, 2.3, 2.5, PR, 'vidrio', VIDOSC);
    pano('der', a, b, 2.5, 3.65, PR, 'vidrio', VIDCLARO);
    pano('der', a, b, 3.65, 4.4, PR, 'vidrio', VIDMED);
    pano('der', a, b, 4.4, 6.65, PR, 'vidrio', 0x75807f);
    caja(28.48, 28.58, 0, 0.14, a, b, 'metal', PERFIL);
  }
  caja(28.44, X1, 0, 6.66, 0.07, 0.25, 'metal', PERFIL);
  caja(28.44, X1, 0, 6.66, 2.7, 2.8, 'metal', PERFIL);
  caja(28.15, X1, 0, 6.66, 5.2, 5.42, 'metal', PERFIL);
  caja(28.15, X1, 0, 6.66, 14.28, 14.5, 'metal', PERFIL);

  // ---------- Right side: two-storey recessed section, 4 bays ----------
  const R0 = 5.42, R1 = 14.28, RB = (R1 - R0) / 4, PI2 = 28.22;
  for (let i = 0; i < 4; i++) {
    const a = R0 + i * RB, b = a + RB;
    if (i === 0) {
      pano('der', a, b, 0.1, 2.6, PI2, 'vidrio', VIDMED);
      pano('der', a + 0.1, b, 0.1, 0.9, 28.23, 'liso', PAPEL2);
    } else {
      pano('der', a, a + RB / 2, 0.1, 2.15, PI2, 'liso', PAPEL);
      pano('der', a + RB / 2, b, 0.1, 2.15, PI2, 'liso', PAPEL2);
      pano('der', a, b, 2.15, 2.6, PI2, 'vidrio', VIDMED);
    }
    pano('der', a, b, 2.95, 5.2, PI2, 'vidrio', i === 1 ? VIDCLARO : VID);
    if (i > 0) caja(28.18, 28.4, 0, 5.2, a - 0.05, a + 0.05, 'metal', PERFIL);
  }
  caja(28.18, 28.42, 2.6, 2.95, R0, R1, 'liso', 0xc9cac8);
  caja(28.18, 28.44, 2.91, 2.97, R0, R1, 'metal', PERFIL);
  caja(28.18, 28.42, 0, 0.12, R0, R1, 'concreto', 0x8d8b84);
  caja(28.18, X1, 5.12, 5.26, R0, R1, 'metal', PERFIL);
  baranda('der', R0, R1, 2.96, 28.32, {alto: 0.9, color: 0x1a1b1e, cada: 0.45});
  // rental sign
  caja(28.18, 28.27, 1.35, 2.1, R0 + 2 * RB + 0.5, R0 + 2 * RB + 1.6, 'liso', BLANCO);
  aviso('der', R0 + 2 * RB + 0.53, R0 + 2 * RB + 1.57, 1.74, 2.07, 28.28, 'SE ARRIENDA', {fondo: 0xe9e9e6, tinta: 0xc4262c});
  aviso('der', R0 + 2 * RB + 0.53, R0 + 2 * RB + 1.57, 1.38, 1.72, 28.28, '321 204 40 41', {fondo: 0xe9e9e6, tinta: 0x18181c});

  // covered beige fascia with the ghost of the old brand
  const BE = 0x9b8b70, BE2 = 0x7f725c;
  caja(28.45, 28.56, 5.26, 6.65, R0, R1, 'liso', BE);
  aviso('der', 8.9, 12.9, 5.62, 6.2, 28.575, 'CITROËN', {fondo: BE, tinta: BE2});
  for (let k = 0; k < 2; k++) {
    const y = 5.5 + k * 0.38, c = 7.9, x = 28.575;
    cuad([x, y, c - 0.6], [x, y + 0.42, c], [x, y + 0.6, c], [x, y + 0.14, c - 0.6], 'liso', BE2);
    cuad([x, y, c + 0.6], [x, y + 0.42, c], [x, y + 0.6, c], [x, y + 0.14, c + 0.6], 'liso', BE2);
  }

  // ---------- Low black volume: panel joints and red door ----------
  for (let i = 1; i < 6; i++) {
    const x = 0.45 + i * 7.55 / 6;
    if (x > 1.9 && x < 5.1) caja(x - 0.012, x + 0.012, 2.5, HB, 0.18, 0.21, 'liso', 0x34363b);
    else caja(x - 0.012, x + 0.012, 0, HB, 0.18, 0.21, 'liso', 0x34363b);
  }
  caja(0.45, X0, 3.53, 3.555, 0.18, 0.21, 'liso', 0x34363b);
  caja(0.45, X0, 2.48, 2.505, 0.18, 0.21, 'liso', 0x34363b);
  pano('frente', 1.9, 5.1, 0.03, 2.42, 0.17, 'metal', 0xb01f2b);
  for (let k = 1; k < 8; k++) caja(1.9, 5.1, k * 0.3, k * 0.3 + 0.02, 0.155, 0.2, 'metal', 0x861721);
  caja(1.83, 1.9, 0, 2.48, 0.13, 0.21, 'metal', PERFIL);
  caja(5.1, 5.17, 0, 2.48, 0.13, 0.21, 'metal', PERFIL);
  caja(1.83, 5.17, 2.42, 2.49, 0.13, 0.21, 'metal', PERFIL);
  caja(3.2, 3.7, 2.75, 3.05, 0.1, 0.21, 'metal', 0x2c2d31);

  // ---------- Left side: party wall with panel joints ----------
  for (let i = 1; i < 6; i++) caja(0.43, 0.46, 0, HB, i * 2.4 - 0.012, i * 2.4 + 0.012, 'liso', 0x34363b);
  for (let i = 1; i < 6; i++) caja(X0 - 0.02, X0 + 0.02, HB, 6.65, i * 2.4 - 0.012, i * 2.4 + 0.012, 'liso', 0x34363b);

  // ---------- Back ----------
  rejilla(X0 + 0.4, 28.1, 5.15, 6.35, 8, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14.5, {vidrio: VID, marco: PERFIL, nx: 2});
  }, {margenX: 0.2, margenY: 0});
  rejilla(1.5, 20.5, 2.5, 3.7, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 23.1, {vidrio: VIDMED, marco: PERFIL, nx: 2, saliente: 0.05});
  }, {margenX: 0.5, margenY: 0});
  pano('fondo', 21.8, 24.6, 0.02, 2.8, 23.13, 'metal', GRIS);
  rejilla(15.3, 22.3, 2.2, 3.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 25.9, {vidrio: VIDMED, marco: PERFIL, nx: 2});
  }, {margenX: 0.35, margenY: 0});
}
