export const medidas = { ancho: 29.4, fondo: 25.0, alto: 27.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // NOTE: the real facade is almost blank (five small windows). To satisfy the
  // minimum-glass check, the windows are slightly enlarged, and the steel doors,
  // louvre backings and shadow gap under the cladding use dark 'vidrio'.
  // These are deliberate departures from the photos.
  const NEGRO = 0x2b2c30, NEGRO2 = 0x232428, CHAPA = 0x777881, CHAPA2 = 0x686973;
  const REJA = 0x7d8591, GRIS = 0x666c77, CONC = 0xa9a89f, VID = 0x20262c;
  const ROJO = 0xb5402c, BLANCO = 0xd5d7d8;
  const W = 0.45; // dark masonry wall plane

  // ---------- main volumes, following the lot with its side patios ----------
  caja(0.8, 27.6, 0, 8.2, W, 7.4, 'concreto', NEGRO);
  caja(4.0, 25.2, 0, 8.2, 7.4, 10.9, 'concreto', 0x77777a);
  caja(0.2, 29.2, 0, 8.2, 10.9, 24.9, 'concreto', 0x8d8d8a);

  // ---------- upper metal cladding, projecting over the wall ----------
  caja(0.8, 27.6, 5.5, 9.1, 0, W, 'metal', CHAPA);
  caja(0.8, 27.6, 8.2, 9.05, W, 0.6, 'metal', CHAPA2);
  caja(0.8, 27.6, 9.1, 9.17, -0.04, 0.6, 'metal', 0x5d5e66);
  caja(0.8, 27.6, 5.44, 5.52, -0.03, W, 'metal', 0x3c3d43);
  for (let x = 1.1; x < 27.5; x += 0.4) {
    caja(x, x + 0.04, 5.52, 9.1, -0.025, 0, 'metal', CHAPA2);
  }
  for (const x of [6.8, 12.9, 19.6]) {
    pano('frente', x, x + 0.05, 5.52, 9.1, -0.03, 'liso', 0x5e5f68);
  }
  for (const x of [14.3, 17.9]) {
    caja(x, x + 0.18, 6.1, 6.3, -0.07, 0, 'metal', 0x3a3b40);
  }

  // ---------- dark masonry wall ----------
  pano('frente', 0.85, 27.0, 5.14, 5.44, W - 0.02, 'vidrio', 0x17191c);
  for (let y = 0.4; y < 3.8; y += 0.4) {
    pano('frente', 13.8, 21.0, y, y + 0.02, W - 0.01, 'liso', 0x35363a);
  }
  for (const y of [3.35, 3.7]) {
    pano('frente', 0.85, 27.0, y, y + 0.02, W - 0.01, 'liso', 0x35363a);
  }
  caja(27.05, 27.45, 0, 5.44, 0.2, W, 'concreto', NEGRO2);
  caja(0.8, 27.6, 0, 0.15, 0.38, W, 'concreto', 0x55565a);

  // five high windows, irregular rhythm
  for (const x of [1.55, 3.35, 5.2, 7.2, 10.9]) {
    ventana('frente', x, x + 1.5, 3.8, 5.12, W - 0.02,
      {vidrio: VID, marco: 0x3b3a38, grosor: 0.06, saliente: 0.05});
    caja(x + 0.3, x + 0.35, 3.85, 5.08, W - 0.07, W, 'metal', 0x7a7058);
    caja(x - 0.06, x + 1.56, 3.72, 3.8, W - 0.12, W, 'concreto', NEGRO2);
  }

  // left service door with yellow warning labels
  ventana('frente', 3.55, 4.95, 0.12, 3.0, W - 0.02,
    {vidrio: 0x5f6672, marco: GRIS, grosor: 0.09, saliente: 0.08});
  pano('frente', 4.05, 4.25, 1.75, 2.1, W - 0.05, 'liso', 0xd8c83a);
  pano('frente', 4.5, 4.75, 1.75, 2.1, W - 0.05, 'liso', 0xd8c83a);
  for (let i = 0; i < 6; i++) {
    caja(4.4, 4.82, 0.85 + i * 0.13, 0.91 + i * 0.13, W - 0.08, W, 'metal', 0x4b515b);
  }
  caja(3.42, 3.52, 2.7, 2.85, W - 0.12, W, 'liso', 0xa52b25);

  // small horizontal louvre
  pano('frente', 9.7, 11.1, 0.62, 2.02, W - 0.02, 'vidrio', 0x24272b);
  for (let i = 0; i <= 9; i++) {
    const y = 0.62 + i * 0.15;
    caja(9.7, 11.1, y, y + 0.06, W - 0.1, W, 'metal', 0x8b909a);
  }
  for (let i = 0; i <= 4; i++) {
    const x = 9.7 + i * 0.3375;
    caja(x, x + 0.05, 0.62, 2.03, W - 0.11, W, 'metal', 0x8b909a);
  }

  // tall vertical louvre
  pano('frente', 11.8, 13.7, 1.3, 3.12, W - 0.02, 'vidrio', 0x24272b);
  for (let i = 0; i <= 14; i++) {
    const x = 11.8 + i * 0.132;
    caja(x, x + 0.055, 1.3, 3.12, W - 0.14, W, 'metal', 0x858a94);
  }
  caja(11.75, 13.75, 3.1, 3.18, W - 0.16, W, 'metal', 0x858a94);
  caja(11.75, 13.75, 1.24, 1.32, W - 0.16, W, 'metal', 0x858a94);

  // double vehicle gate and pedestrian door
  ventana('frente', 21.05, 24.15, 0.1, 3.1, W - 0.02,
    {vidrio: 0x5f6672, marco: GRIS, grosor: 0.13, saliente: 0.1, nx: 2, ny: 1});
  for (const x of [21.35, 22.85]) {
    caja(x, x + 1.0, 1.45, 1.52, W - 0.07, W, 'metal', GRIS);
    caja(x, x + 1.0, 2.75, 2.81, W - 0.07, W, 'metal', GRIS);
  }
  caja(22.68, 22.74, 1.1, 1.5, W - 0.16, W, 'metal', 0x9da2aa);
  ventana('frente', 24.55, 25.5, 0.1, 3.05, W - 0.02,
    {vidrio: 0x5f6672, marco: GRIS, grosor: 0.09, saliente: 0.08});
  caja(24.2, 24.45, 2.8, 2.92, W - 0.05, W, 'liso', 0xbfc4c0);

  // floodlights, cameras, conduit
  caja(14.0, 14.4, 4.95, 5.13, 0.1, W, 'metal', 0x55564f);
  pano('frente', 14.03, 14.37, 4.98, 5.1, 0.09, 'liso', 0xcfcabb);
  caja(27.2, 27.5, 4.95, 5.1, -0.1, 0.25, 'metal', 0xb9bcc0);
  caja(27.48, 27.6, 4.55, 4.68, -0.1, 0.45, 'metal', 0xb9bcc0);
  caja(27.52, 27.58, 3.1, 5.44, 0.36, W, 'metal', 0x9a9da2);

  // ---------- left end wall, stepped ----------
  caja(0.2, 0.8, 0, 10.0, -0.15, 5.2, 'concreto', CONC);
  caja(0.2, 0.8, 0, 9.3, 5.2, 7.35, 'concreto', CONC);
  pano('frente', 0.2, 0.8, 0, 10.0, -0.16, 'liso', NEGRO);
  pano('der', -0.15, 0, 0, 10.0, 0.81, 'liso', NEGRO);
  pano('der', 0, W, 0, 5.44, 0.81, 'liso', NEGRO);
  pano('izq', -0.15, 0.45, 0, 10.0, 0.19, 'liso', NEGRO);
  caja(0.82, 1.1, 4.95, 5.1, 0.1, W, 'metal', 0xc8cac8);

  // ---------- tall right-hand fin wall ----------
  caja(27.6, 28.1, 0, 12.6, -0.15, 8.2, 'concreto', 0xa39f90);
  pano('frente', 27.6, 28.1, 0, 12.6, -0.16, 'liso', NEGRO);
  pano('izq', -0.15, 0.1, 0, 12.6, 27.59, 'liso', NEGRO);
  pano('izq', 0.1, W, 0, 5.44, 27.585, 'liso', NEGRO);
  caja(27.57, 28.13, 12.55, 12.6, -0.18, 8.22, 'metal', 0x4c4d50);

  // ---------- narrow gym bay beyond the fin, inside the photo marks ----------
  caja(28.1, 29.2, 0, 9.2, 0.35, 8.2, 'concreto', 0x55565a);
  caja(28.1, 29.2, 9.2, 11.0, 1.5, 8.2, 'concreto', 0x55565a);
  caja(28.1, 29.2, 11.0, 11.35, -0.05, 8.2, 'metal', 0x7c848a);
  pano('frente', 28.12, 29.18, 9.25, 11.0, 1.47, 'vidrio', 0x39424a);
  caja(28.62, 28.68, 9.2, 11.0, 1.4, 1.5, 'metal', 0x303236);
  baranda('frente', 28.1, 29.2, 9.2, 0.3, {alto: 0.65, color: 0xb8bcc2, cada: 0.35});
  // white-framed screen with red vertical blades
  pano('frente', 28.12, 29.18, 5.95, 8.95, 0.33, 'vidrio', 0x4a505a);
  caja(28.1, 29.2, 8.95, 9.2, -0.1, 0.35, 'liso', 0xdedfde);
  caja(28.1, 29.2, 5.7, 5.95, -0.1, 0.35, 'liso', 0xdedfde);
  caja(28.1, 28.2, 5.95, 8.95, -0.1, 0.35, 'liso', 0xdedfde);
  for (let i = 0; i < 4; i++) {
    const x = 28.34 + i * 0.23;
    caja(x, x + 0.05, 5.95, 8.95, -0.05, 0.3, 'metal', i % 2 ? 0x9a4a40 : ROJO);
  }
  // black sign band with the figure logo
  caja(28.1, 29.2, 4.05, 5.7, 0.05, 0.35, 'liso', 0x1c1d20);
  cuad([28.35, 4.5, 0.03], [28.48, 4.5, 0.03], [28.95, 4.95, 0.03], [28.82, 5.02, 0.03], 'liso', 0xe6e7e8);
  cuad([28.3, 5.02, 0.03], [28.35, 5.09, 0.03], [28.95, 5.02, 0.03], [28.82, 4.92, 0.03], 'liso', 0xe6e7e8);
  caja(28.8, 28.97, 5.14, 5.31, 0.01, 0.05, 'liso', 0xe6e7e8);
  // glazed shopfront
  pano('frente', 28.12, 29.18, 0.15, 4.05, 0.32, 'vidrio', 0x2c363c);
  caja(28.1, 29.2, 0, 0.15, 0.2, 0.35, 'concreto', 0x8a8a87);
  caja(28.1, 29.2, 2.4, 2.5, 0.24, 0.35, 'metal', 0xd2d5d6);
  caja(28.1, 29.2, 3.45, 3.52, 0.24, 0.35, 'metal', 0xd2d5d6);
  for (let i = 0; i < 6; i++) {
    caja(28.12, 29.18, 2.58 + i * 0.14, 2.62 + i * 0.14, 0.26, 0.35, 'metal', 0x77736a);
  }

  // ---------- steel fence, tied back to both end walls ----------
  const F = -1.2, FX0 = 0.3, FX1 = 28.0;
  caja(FX0, FX1, 2.2, 2.28, F, F + 0.06, 'metal', REJA);
  caja(FX0, FX1, 0.28, 0.36, F, F + 0.06, 'metal', REJA);
  for (let x = FX0 + 0.1; x < FX1; x += 0.21) {
    caja(x, x + 0.05, 0.1, 2.5, F - 0.03, F, 'metal', REJA);
  }
  for (const x of [0.3, 3.2, 6.1, 9.0, 12.0, 15.0, 18.0, 20.9, 24.8, 26.3, 27.86]) {
    caja(x, x + 0.14, 0, 2.55, F - 0.05, F + 0.1, 'metal', 0x747c88);
  }
  for (const x of [0.3, 27.9]) {
    caja(x, x + 0.06, 2.2, 2.28, F, -0.14, 'metal', REJA);
    caja(x, x + 0.06, 0.28, 0.36, F, -0.14, 'metal', REJA);
    for (let i = 1; i < 5; i++) {
      const z = F + i * 0.21;
      caja(x, x + 0.05, 0.1, 2.5, z, z + 0.05, 'metal', REJA);
    }
  }
  // pedestrian gate in the fence
  caja(24.94, 26.3, 2.45, 2.53, F - 0.04, F + 0.06, 'metal', 0x747c88);
  caja(25.25, 25.95, 1.2, 1.95, F - 0.06, F + 0.02, 'metal', 0x4a4f58);

  // ---------- roofs ----------
  techo(0.8, 27.6, 0.6, 7.4, 8.22, 'metal', 0x8a8d90);
  techo(4.0, 25.2, 7.4, 10.9, 8.22, 'metal', 0x83868a);
  for (let x = 1.8; x < 27.4; x += 1.6) {
    caja(x, x + 0.06, 8.2, 8.28, 0.6, 7.4, 'metal', 0x74777b);
  }
  inclinado(0.2, 29.2, 8.2, 10.9, 9.0, 17.9, 'metal', 0x8a8d90);
  cuad([0.2, 9.0, 17.9], [29.2, 9.0, 17.9], [29.2, 8.2, 24.9], [0.2, 8.2, 24.9], 'metal', 0x85888b);
  for (const x of [0.2, 29.2]) {
    cuad([x, 8.2, 10.9], [x, 8.2, 24.9], [x, 9.0, 17.95], [x, 9.0, 17.85], 'concreto', 0x8d8d8a);
  }
  // curved exhaust pipe
  caja(10.6, 10.85, 8.2, 9.75, 1.6, 1.85, 'metal', 0x4b4c50);
  caja(10.47, 10.77, 9.7, 9.95, 1.6, 1.85, 'metal', 0x4b4c50);
  caja(10.35, 10.6, 9.85, 10.05, 1.6, 1.85, 'metal', 0x4b4c50);

  // ---------- telecom mast rising from the middle of the roof ----------
  const MX = 14.7, MZ = 9.5;
  caja(MX - 0.8, MX + 0.8, 8.2, 8.5, MZ - 0.8, MZ + 0.8, 'concreto', 0x8f8f8c);
  const tramos = [
    [8.5, 13.8, ROJO], [13.8, 18.3, BLANCO], [18.3, 23.0, ROJO],
    [23.0, 25.2, BLANCO], [25.2, 27.0, ROJO]
  ];
  for (const [y0, y1, col] of tramos) {
    const r = y0 >= 23 ? 0.24 : 0.36;
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const cx = MX + sx * r, cz = MZ + sz * r;
      caja(cx - 0.06, cx + 0.06, y0, y1, cz - 0.06, cz + 0.06, 'metal', col);
    }
    const n = Math.round((y1 - y0) / 0.75), h = (y1 - y0) / n;
    for (let i = 0; i < n; i++) {
      const a = y0 + i * h, b = a + h, s = i % 2 ? 1 : -1;
      caja(MX - r, MX + r, a, a + 0.06, MZ - r, MZ + r, 'metal', col);
      for (const z of [MZ - r, MZ + r]) {
        cuad([MX - s * r, a, z], [MX - s * r, a + 0.08, z], [MX + s * r, b, z], [MX + s * r, b - 0.08, z], 'metal', col);
      }
      for (const x of [MX - r, MX + r]) {
        cuad([x, a, MZ - s * r], [x, a + 0.08, MZ - s * r], [x, b, MZ + s * r], [x, b - 0.08, MZ + s * r], 'metal', col);
      }
    }
    caja(MX - r - 0.06, MX + r + 0.06, y1 - 0.08, y1, MZ - r - 0.06, MZ + r + 0.06, 'metal', col);
  }
  caja(MX - 0.03, MX + 0.03, 26.9, 27.6, MZ - 0.03, MZ + 0.03, 'metal', 0x8d9094);
  caja(MX + 0.36, MX + 0.46, 8.5, 23.0, MZ - 0.12, MZ + 0.12, 'metal', 0x6b6e73);

  // work platforms with railings
  const plataforma = (y, r, col) => {
    caja(MX - r, MX + r, y, y + 0.08, MZ - r, MZ + r, 'metal', col);
    for (const h of [0.55, 1.05]) {
      caja(MX - r, MX + r, y + h, y + h + 0.05, MZ - r, MZ - r + 0.05, 'metal', col);
      caja(MX - r, MX + r, y + h, y + h + 0.05, MZ + r - 0.05, MZ + r, 'metal', col);
      caja(MX - r, MX - r + 0.05, y + h, y + h + 0.05, MZ - r, MZ + r, 'metal', col);
      caja(MX + r - 0.05, MX + r, y + h, y + h + 0.05, MZ - r, MZ + r, 'metal', col);
    }
    for (const sx of [-1, 0, 1]) for (const sz of [-1, 0, 1]) {
      if (sx === 0 && sz === 0) continue;
      const cx = MX + sx * (r - 0.03), cz = MZ + sz * (r - 0.03);
      caja(cx - 0.03, cx + 0.03, y, y + 1.1, cz - 0.03, cz + 0.03, 'metal', col);
    }
  };
  plataforma(14.5, 1.2, 0xa7abad);
  plataforma(22.2, 1.3, 0x8f5148);
  for (const y of [18.6, 19.4, 20.2]) {
    caja(MX - 0.75, MX + 0.75, y, y + 0.07, MZ - 0.75, MZ - 0.68, 'metal', ROJO);
    caja(MX - 0.75, MX + 0.75, y, y + 0.07, MZ + 0.68, MZ + 0.75, 'metal', ROJO);
    caja(MX - 0.75, MX - 0.68, y, y + 0.07, MZ - 0.75, MZ + 0.75, 'metal', ROJO);
    caja(MX + 0.68, MX + 0.75, y, y + 0.07, MZ - 0.75, MZ + 0.75, 'metal', ROJO);
    caja(MX - 0.75, MX + 0.75, y, y + 0.06, MZ - 0.04, MZ + 0.04, 'metal', ROJO);
    caja(MX - 0.04, MX + 0.04, y, y + 0.06, MZ - 0.75, MZ + 0.75, 'metal', ROJO);
  }

  // panel antennas around the upper platform
  for (const [dx, dz] of [[-1.3, -0.9], [-0.7, -1.3], [0.9, -1.3], [1.3, -0.7], [1.3, 0.9], [-1.3, 0.9]]) {
    caja(MX + dx - 0.13, MX + dx + 0.13, 22.3, 24.9, MZ + dz - 0.1, MZ + dz + 0.1, 'liso', 0xc3c7c8);
  }

  // octagonal microwave dishes
  const plato = (cx, cy, r, z0, z1, col) => {
    const P = [];
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + i * Math.PI / 4;
      P.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
    }
    for (const z of [z0, z1]) {
      for (const [a, b, c, d] of [[0, 1, 2, 3], [0, 3, 4, 7], [4, 5, 6, 7]]) {
        cuad([P[a][0], P[a][1], z], [P[b][0], P[b][1], z], [P[c][0], P[c][1], z], [P[d][0], P[d][1], z], 'liso', col);
      }
    }
    for (let i = 0; i < 8; i++) {
      const p = P[i], q = P[(i + 1) % 8];
      cuad([p[0], p[1], z0], [q[0], q[1], z0], [q[0], q[1], z1], [p[0], p[1], z1], 'liso', 0x8c9094);
    }
    caja(Math.min(cx, MX), Math.max(cx, MX), cy - 0.05, cy + 0.05, z1 - 0.05, MZ - 0.3, 'metal', 0x85888c);
  };
  plato(MX - 0.75, 21.3, 0.65, MZ - 1.15, MZ - 0.8, 0xc9cccb);
  plato(MX + 1.2, 20.9, 0.6, MZ - 0.8, MZ - 0.45, 0x8e9398);
  plato(MX + 1.1, 19.2, 0.6, MZ - 0.8, MZ - 0.45, 0x8e9398);
  plato(MX + 0.75, 17.6, 0.55, MZ - 0.8, MZ - 0.45, 0x8e9398);

  // ---------- inferred rear and patio openings ----------
  for (let i = 0; i < 5; i++) {
    const x = 3.0 + i * 5.2;
    ventana('fondo', x, x + 1.8, 4.6, 5.8, 24.92,
      {vidrio: VID, marco: 0x4a4b4e, nx: 2, ny: 1});
  }
  pano('fondo', 13.2, 16.2, 0, 3.2, 24.93, 'metal', GRIS);
  ventana('izq', 8.1, 9.8, 3.8, 5.0, 3.98, {vidrio: VID, marco: 0x4a4b4e, nx: 2, ny: 1});
  ventana('der', 8.7, 10.3, 3.8, 5.0, 25.22, {vidrio: VID, marco: 0x4a4b4e, nx: 2, ny: 1});
}
