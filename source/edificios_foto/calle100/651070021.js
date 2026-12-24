export const medidas = { ancho: 69.4, fondo: 66.1, alto: 33 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZ = 0x76828f, AZ2 = 0x7f8b9a, BL = 0xd2d3d3, OL = 0x8f8d7e, NEG = 0x17181b, OSC = 0x34383d;
  const VID = 0x3a4650, VCL = 0x8f999e, B = 20.5;

  // ================= FRONT BUILDING (blue, two storeys) =================
  const H = 10.6;
  caja(B, 44.5, 0, 9.9, 0.7, 30, 'concreto', AZ);
  techo(B + 0.2, 44.3, 0.7, 29.8, 9.93, 'concreto', 0x6d7073);
  // parapets and white coping
  caja(B, B + 0.25, 9.9, H, 0.7, 30, 'concreto', AZ);
  caja(44.25, 44.5, 9.9, H, 0.7, 30, 'concreto', AZ);
  caja(B, 44.5, 9.9, H, 29.75, 30, 'concreto', AZ);
  caja(B, 44.5, H, H + 0.07, 0, 0.75, 'metal', 0xd5d8da);
  // front skin: lintel zone and projecting upper wall
  caja(B, 44.5, 2.9, 7.2, 0.25, 0.7, 'liso', AZ2);
  caja(B, 44.5, 7.15, H, 0, 0.7, 'concreto', AZ);
  // hanging pilasters
  [[0, 0.7], [4.2, 4.6], [8.42, 8.84], [14.4, 14.9], [19.03, 19.57], [23.35, 24]].forEach(q => {
    caja(B + q[0], B + q[1], 4.7, 7.15, 0, 0.25, 'concreto', AZ);
  });
  // upper windows
  [[0.75, 4.15, 4, VID], [4.65, 5.8, 2, VCL], [6.1, 8.38, 4, VID], [8.88, 9.68, 2, VID],
   [9.8, 11.45, 2, VCL], [11.6, 13.45, 3, VCL], [13.5, 14.35, 1, VCL], [14.95, 16.2, 3, VCL],
   [16.22, 17.6, 1, VID], [17.7, 18.98, 3, VCL], [19.62, 23.3, 4, VCL]].forEach(w => {
    ventana('frente', B + w[0], B + w[1], 5.4, 7.1, 0.25, {vidrio: w[3], marco: NEG, nx: w[2], ny: 1});
  });
  // ground floor piers between openings
  [[0, 0.75], [4, 4.7], [8.1, 8.8], [14.6, 15.3], [19.1, 20], [23.4, 24]].forEach(q => {
    caja(B + q[0], B + q[1], 0, 2.9, 0.25, 0.7, 'liso', AZ2);
  });
  // sills
  caja(B + 4.7, B + 8.1, 0, 0.9, 0.25, 0.7, 'liso', AZ2);
  caja(B + 15.3, B + 19.1, 0, 1.25, 0.25, 0.7, 'liso', AZ2);

  // Cobrac's entrance: steps, dark opening, bars
  caja(B + 0.75, B + 4, 0, 0.45, 0, 0.7, 'ladrillo', 0x8a5c4c);
  caja(B + 0.75, B + 4, 0, 0.22, -0.4, 0, 'ladrillo', 0x8a5c4c);
  pano('frente', B + 0.75, B + 4, 0.45, 2.9, 0.68, 'liso', 0x121315);
  ventana('frente', B + 1.7, B + 3.05, 0.45, 2.85, 0.66, {vidrio: 0x22272b, marco: NEG, nx: 2, ny: 1});
  for (let i = 0; i < 6; i++) caja(B + 0.82 + i * 0.15, B + 0.86 + i * 0.15, 0.45, 2.9, 0.36, 0.4, 'metal', 0x2b2c2e);
  for (let i = 0; i < 6; i++) caja(B + 3.13 + i * 0.15, B + 3.17 + i * 0.15, 0.45, 2.9, 0.36, 0.4, 'metal', 0x2b2c2e);
  caja(B + 0.75, B + 3.9, 3.25, 4.7, 0.12, 0.25, 'liso', NEG);
  aviso('frente', B + 0.9, B + 3.75, 3.35, 4.05, 0.1, 'COBRAC´S', {fondo: NEG, tinta: 0xffffff});
  aviso('frente', B + 0.9, B + 2.6, 4.1, 4.5, 0.1, 'INMOBILIARIA', {fondo: NEG, tinta: 0xffffff});

  // MUY
  ventana('frente', B + 4.7, B + 6.35, 0.9, 2.9, 0.68, {vidrio: 0x2a3136, marco: NEG, nx: 2, ny: 1});
  caja(B + 6.35, B + 8.1, 0.9, 2.9, 0.4, 0.7, 'liso', 0xb5302a);
  aviso('frente', B + 6.45, B + 8, 2.2, 2.8, 0.38, 'TE CAE MUY BIEN', {fondo: 0xb5302a, tinta: 0xffffff});
  aviso('frente', B + 6.45, B + 7.4, 1.65, 2.15, 0.38, '$15.900', {fondo: 0xf0e6d8, tinta: 0xc02a24});
  pano('frente', B + 6.45, B + 8, 1, 1.6, 0.38, 'liso', 0xd99a4a);
  const disco = (cx, cy, r, z, col) => {
    const n = 16, P = i => [cx + r * Math.cos(i * 2 * Math.PI / n), cy + r * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], P(i), P(i + 1), P(i + 2), 'liso', col);
  };
  caja(B + 5.9, B + 6.8, 3.55, 4.45, 0.17, 0.25, 'liso', 0xd3262b);
  disco(B + 6.35, 4, 0.77, 0.15, 0xd3262b);
  aviso('frente', B + 5.82, B + 6.88, 3.72, 4.2, 0.12, 'MUY', {fondo: 0xd3262b, tinta: 0xffffff});

  // Dotband shopfront
  ventana('frente', B + 8.8, B + 10.2, 0.05, 2, 0.68, {vidrio: 0x2b3338, marco: 0x9a9fa3, nx: 1, ny: 1});
  ventana('frente', B + 10.2, B + 12.3, 0.05, 2, 0.68, {vidrio: 0x20262a, marco: 0x9a9fa3, nx: 2, ny: 1});
  ventana('frente', B + 12.3, B + 14.6, 0.05, 2, 0.68, {vidrio: 0x37423f, marco: 0x9a9fa3, nx: 2, ny: 1});
  caja(B + 8.8, B + 14.6, 1.98, 2.9, 0.3, 0.7, 'liso', 0xc9cbc6);
  caja(B + 8.85, B + 14.1, 2, 2.8, 0.18, 0.3, 'liso', NEG);
  aviso('frente', B + 10.8, B + 13.6, 2.05, 2.75, 0.16, 'DOTBAND', {fondo: NEG, tinta: 0xe6e04a});
  disco(B + 10.1, 2.4, 0.34, 0.15, 0xe6e04a);
  caja(B + 9.97, B + 10.02, 2.44, 2.55, 0.12, 0.18, 'liso', NEG);
  caja(B + 10.18, B + 10.23, 2.44, 2.55, 0.12, 0.18, 'liso', NEG);
  caja(B + 9.93, B + 10.27, 2.24, 2.29, 0.12, 0.18, 'liso', NEG);
  // Centro Colombo Americano banner
  caja(B + 9.3, B + 14.1, 3.3, 4.75, 0.12, 0.25, 'liso', 0xe9ebf0);
  disco(B + 9.85, 4.25, 0.33, 0.1, 0x25356e);
  disco(B + 9.87, 4.25, 0.18, 0.08, 0xe9ebf0);
  aviso('frente', B + 10.25, B + 11.5, 3.95, 4.5, 0.1, 'Colombo Americano', {fondo: 0xe9ebf0, tinta: 0x25356e});
  cuad([B + 11.45, 4.7, 0.1], [B + 11.55, 4.7, 0.1], [B + 12.15, 3.9, 0.1], [B + 12.05, 3.9, 0.1], 'liso', 0xb8303c);
  aviso('frente', B + 12.2, B + 13.9, 3.95, 4.55, 0.1, 'TESTING CENTER', {fondo: 0xe9ebf0, tinta: 0x25356e});
  aviso('frente', B + 9.3, B + 11, 3.32, 3.65, 0.1, '¡APRENDE INGLÉS!', {fondo: 0x28293a, tinta: 0xffffff});
  pano('frente', B + 11, B + 14.1, 3.32, 3.48, 0.1, 'liso', 0xb8303c);

  // extractor fan and small plaque
  disco(B + 15.1, 3.8, 0.24, 0.22, 0xe4e4e0);
  disco(B + 15.1, 3.8, 0.17, 0.2, 0x202224);
  caja(B + 14.8, B + 15.2, 1.95, 2.25, 0.2, 0.25, 'liso', 0x222522);

  // Vendo local window
  ventana('frente', B + 15.3, B + 19.1, 1.25, 2.9, 0.68, {vidrio: 0x333b40, marco: 0xc9ccce, nx: 8, ny: 3});
  aviso('frente', B + 15.4, B + 19, 2.45, 2.85, 0.58, 'VENDO LOCAL 140 MTS2', {fondo: 0x3a4146, tinta: 0xffffff});
  aviso('frente', B + 17.3, B + 19, 2.05, 2.42, 0.58, '3218743354', {fondo: 0x3a4146, tinta: 0xffffff});
  aviso('frente', B + 16.1, B + 16.9, 1.4, 2.4, 0.57, 'SE VENDE', {fondo: 0xeeeeea, tinta: 0xc02a24});

  // MoonPets entrance
  caja(B + 20, B + 23.4, 0, 0.5, 0, 0.7, 'ladrillo', 0x8a5c4c);
  caja(B + 20, B + 23.9, 0, 0.25, -0.5, 0, 'ladrillo', 0x8a5c4c);
  ventana('frente', B + 20, B + 21.7, 0.5, 2.9, 0.68, {vidrio: 0x2c3337, marco: NEG, nx: 2, ny: 1});
  ventana('frente', B + 21.7, B + 23.4, 0.5, 2.9, 0.68, {vidrio: 0x1d2225, marco: NEG, nx: 1, ny: 1});
  caja(B + 20.3, B + 21.4, 0.5, 1.6, 0.5, 0.6, 'liso', 0xb5432c);
  for (let i = 0; i < 4; i++) caja(B + 22.85 + i * 0.14, B + 22.89 + i * 0.14, 0.5, 2.9, 0.36, 0.4, 'metal', 0x2b2c2e);
  caja(B + 20.9, B + 23.75, 3.3, 4.05, 0.12, 0.25, 'liso', 0xe0562c);
  aviso('frente', B + 21.7, B + 23.7, 3.4, 3.95, 0.1, 'Servicio a Domicilio', {fondo: 0xe0562c, tinta: 0xffffff});
  caja(B + 19.5, B + 21.6, 3.35, 3.95, 0.06, 0.25, 'liso', 0x5fb4d6);
  caja(B + 19.8, B + 21.2, 3.95, 4.2, 0.06, 0.25, 'liso', 0x8ed0e6);
  aviso('frente', B + 19.55, B + 21.55, 3.4, 3.9, 0.04, 'MoonPets', {fondo: 0x5fb4d6, tinta: 0xffffff});

  // raised landings with black railings
  const reja = {alto: 0.95, color: 0x1b1c1f, cada: 0.2};
  caja(B + 4.2, B + 8.5, 0, 0.3, -1.2, 0.25, 'concreto', 0xb9b7b0);
  baranda('frente', B + 4.25, B + 8.45, 0.3, -1.12, reja);
  baranda('izq', -1.12, 0.2, 0.3, B + 4.3, reja);
  baranda('der', -1.12, 0.2, 0.3, B + 8.42, reja);
  caja(B + 15.7, B + 19.95, 0, 0.3, -1.2, 0.25, 'concreto', 0xb9b7b0);
  cuad([B + 19.95, 0.3, -1.2], [B + 22, 0.02, -1.2], [B + 22, 0.02, -0.5], [B + 19.95, 0.3, -0.5], 'concreto', 0xb9b7b0);
  baranda('frente', B + 15.75, B + 19.9, 0.3, -1.12, reja);
  baranda('izq', -1.12, 0.2, 0.3, B + 15.8, reja);
  // small wall floodlights
  [0.35, 4.4, 14.7, 19.3, 23.7].forEach(q => caja(B + q - 0.1, B + q + 0.1, 4.45, 4.62, 0.05, 0.25, 'metal', 0x2a2b2d));
  // rear windows of the front building
  rejilla(B + 1, 43.5, 5.4, 7.1, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 30, {vidrio: VID, marco: NEG, nx: 1, ny: 1});
  }, {margenX: 0.4, margenY: 0});

  // ================= LOW REAR VOLUMES =================
  caja(18.5, 44.5, 0, 3.6, 30, 57.85, 'concreto', 0x9a9a94);
  techo(18.6, 44.4, 30.05, 57.8, 3.63, 'concreto', 0x7c7b76);
  caja(18.5, 69.2, 0, 3.6, 57.85, 64.8, 'concreto', 0x9a9a94);
  techo(18.6, 69.1, 57.9, 64.7, 3.63, 'concreto', 0x7c7b76);
  for (let i = 0; i < 4; i++) {
    ventana('fondo', 22 + i * 12, 28 + i * 12, 1.2, 2.8, 64.8, {vidrio: VID, marco: OSC, nx: 2, ny: 1});
  }
  for (let i = 0; i < 5; i++) {
    ventana('der', 32 + i * 5, 35 + i * 5, 1.2, 2.8, 44.5, {vidrio: VID, marco: OSC, nx: 1, ny: 1});
  }

  // ================= WHITE APARTMENT TOWER =================
  const Y0 = 6.5, FH = 2.5, N = 9, YT = Y0 + FH * N;
  const XR = 18.5;

  // podium: recessed glazed levels, slabs and columns
  caja(3.1, 20.4, 0, 6.1, 18.7, 64.8, 'concreto', 0x77766f);
  [[0.45, 18.7, 38.65], [1.05, 40.95, 64.8]].forEach(v => {
    const x0 = v[0], za = v[1], zb = v[2];
    caja(x0, 3.1, 3, 3.35, za, zb, 'concreto', OL);
    caja(x0, 3.1, 6.05, Y0, za, zb, 'concreto', BL);
    baranda('izq', za + 0.1, zb - 0.1, 3.35, x0 + 0.1, {alto: 0.9, color: 0x55575a, cada: 0.6});
    for (let i = 0; i < 6; i++) {
      const z = za + i * (zb - za - 0.45) / 5;
      caja(x0 + 0.15, x0 + 0.6, 0, 6.05, z, z + 0.45, 'concreto', OL);
    }
    rejilla(za, zb, 0, 6, 5, 1, (a0, a1) => {
      ventana('izq', a0, a1, 0.1, 2.8, 3.1, {vidrio: 0x2b3236, marco: OSC, nx: 3, ny: 1});
      ventana('izq', a0, a1, 3.8, 5.8, 3.1, {vidrio: VID, marco: OSC, nx: 3, ny: 1});
    }, {margenX: 0.3, margenY: 0});
  });
  caja(3.1, 20.4, 6.05, Y0, 18.7, 64.8, 'concreto', BL);
  techo(XR, 20.35, 18.75, 64.7, Y0 + 0.03, 'concreto', 0x8a8983);

  // connecting core set back in the notch
  caja(3.1, 17, Y0, YT + 1.6, 38.5, 41.1, 'concreto', BL);

  const bahias = [[0.03, 0.15], [0.165, 0.295], [0.33, 0.445], [0.46, 0.59], [0.635, 0.855], [0.87, 0.97]];
  const R = 0.6;
  const volumen = (x0, za, zb, esPrimero) => {
    const x1 = XR, L = zb - za;
    caja(x0 + R, x1 - R, Y0, YT, za + 0.4, zb - 0.4, 'concreto', 0xa6a498);
    // white gable walls
    caja(x0, x1, Y0, YT, za, za + 0.4, 'concreto', BL);
    caja(x0, x1, Y0, YT, zb - 0.4, zb, 'concreto', BL);
    // deep vertical piers
    [0.31, 0.61].forEach(f => {
      const z = za + f * L;
      caja(x0, x0 + R, Y0, YT, z - 0.18, z + 0.18, 'concreto', OL);
      caja(x1 - R, x1, Y0, YT, z - 0.18, z + 0.18, 'concreto', OL);
    });
    for (let j = 0; j < N; j++) {
      const y = Y0 + j * FH;
      caja(x0 + 0.04, x0 + R, y, y + 0.75, za + 0.4, zb - 0.4, 'concreto', OL);
      caja(x1 - R, x1 - 0.04, y, y + 0.75, za + 0.4, zb - 0.4, 'concreto', OL);
      bahias.forEach((b, i) => {
        const v = (i * 3 + j * 5) % 4 === 0 ? VCL : VID;
        ventana('izq', za + b[0] * L, za + b[1] * L, y + 0.75, y + 2.4, x0 + R, {vidrio: v, marco: 0x4a4a46, nx: i === 4 ? 3 : 1, ny: 1});
        ventana('der', za + b[0] * L, za + b[1] * L, y + 0.75, y + 2.4, x1 - R, {vidrio: v, marco: 0x4a4a46, nx: i === 4 ? 2 : 1, ny: 1});
      });
    }
    caja(x0, x0 + R, YT - 0.12, YT + 0.1, za, zb, 'concreto', OL);
    caja(x1 - R, x1, YT - 0.12, YT + 0.1, za, zb, 'concreto', OL);
    techo(x0, x1, za, zb, YT + 0.02, 'concreto', 0x85847e);

    // penthouse: dark ribbon glazing under a dark overhanging slab
    const px = x0 + 1.4, pa = za + 0.12, pb = zb - 0.12, px1 = x1 - 0.12;
    caja(px, px1, YT, YT + 2.1, pa, pb, 'liso', OSC);
    caja(px - 0.4, x1, YT + 2.1, YT + 2.45, za, zb, 'liso', 0x3b3e42);
    if (esPrimero) {
      rejilla(px, px1, YT + 0.55, YT + 2, 9, 1, (a0, a1, y0, y1, i) => {
        ventana('frente', a0, a1, y0, y1, pa, {vidrio: i % 3 ? 0x5b6870 : VCL, marco: OSC, nx: 1, ny: 1});
      }, {margenX: 0.04, margenY: 0});
    } else {
      ventana('fondo', px, px1, YT + 0.55, YT + 2, pb, {vidrio: 0x5b6870, marco: OSC, nx: 5, ny: 1});
    }
    ventana('izq', pa + 0.3, pb - 0.3, YT + 0.4, YT + 2, px, {vidrio: 0x5b6870, marco: OSC, nx: 10, ny: 1});
    ventana('der', pa + 0.3, pb - 0.3, YT + 0.4, YT + 2, px1, {vidrio: 0x5b6870, marco: OSC, nx: 6, ny: 1});
    baranda('izq', za + 0.2, zb - 0.2, YT + 0.1, x0 + 0.3, {alto: 0.8, color: 0x55575a, cada: 0.8});
  };
  volumen(0.45, 18.7, 38.65, true);
  volumen(1.05, 40.95, 64.8, false);

  // end facades: olive spandrels, alternating windows and white panels
  const testero = (cara, a, b, p, s, nx) => {
    const q = p + s * 0.09;
    caja(a, b, Y0, YT, Math.min(p, q), Math.max(p, q), 'concreto', OL);
    const wv = 1.62, wb = (b - a - 4 * wv) / 3;
    for (let j = 0; j < N; j++) {
      const y0 = Y0 + j * FH + 0.9, y1 = y0 + 1.4;
      for (let i = 0; i < 4; i++) {
        const x = a + i * (wv + wb);
        ventana(cara, x, x + wv, y0, y1, q, {vidrio: (i + j * 3) % 5 === 0 ? VCL : VID, marco: 0x4a4a46, saliente: 0.04, nx: nx, ny: 1});
        if (i < 3) pano(cara, x + wv, x + wv + wb, y0, y1, q + s * 0.02, 'liso', 0xe2e3e2);
      }
    }
  };
  testero('frente', 4.3, 14, 18.7, -1, 2);
  testero('fondo', 4.6, 14.3, 64.8, 1, 1);

  // rooftop plant rooms
  caja(6, 11, YT + 2.45, 33, 32, 37, 'concreto', BL);
  caja(6, 11, YT + 2.45, 32.8, 43, 47.5, 'concreto', BL);
}
