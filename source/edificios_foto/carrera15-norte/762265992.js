export const medidas = { ancho: 19.9, fondo: 23.9, alto: 19.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5734f, BR2 = 0xa8664a, WH = 0xf0efeb, CR = 0xd8d3c4, FR = 0xf2f3f3;
  const GL = 0x6f8791, BL = 0xc6cfd2, NG = 0x1d1e20, RED = 0x9a4a3a, TEJA = 0x7d4a3a, MET = 0xb9bec2;
  const Z = 0.8, ZG = 1.4, ZB = 22.5, X0 = 3.1, X1 = 17.5;

  // ---------- Ground floor and basement ----------
  caja(X0, 13.0, 0, 4.4, ZG, ZB, 'ladrillo', BR);
  caja(13.0, X1, 0, 4.4, 2.6, ZB, 'ladrillo', BR);
  caja(16.55, X1, 0, 4.4, ZG, 2.6, 'ladrillo', BR);
  caja(13.0, 16.55, 0, 1.9, ZG, 2.6, 'liso', RED);

  // Left one-storey wing
  caja(0, X0, 0, 5.05, ZG, 14, 'ladrillo', BR);
  caja(0, X0, 5.05, 5.15, ZG - 0.05, 14, 'liso', 0x8a5a45);

  // Right wing, set back, over the garage passage
  caja(X1, 19.9, 2.35, 4.95, 4.5, 14, 'ladrillo', BR);
  caja(X1, 19.9, 4.95, 5.05, 4.45, 14, 'liso', 0x8a5a45);
  caja(X1, 19.9, 0, 2.35, 6.5, 14, 'ladrillo', BR2);
  caja(19.65, 19.9, 0, 2.35, 4.5, 6.5, 'ladrillo', BR);
  cuad([X1, 2.35, 4.5], [19.9, 2.35, 4.5], [19.9, 2.35, 6.5], [X1, 2.35, 6.5], 'liso', 0xcfcabd);
  pano('frente', X1, 19.65, 0, 2.35, 6.47, 'metal', 0x25272a);
  for (let i = 0; i < 9; i++) {
    const x = 17.65 + i * 0.23;
    caja(x, x + 0.04, 0, 2.35, 6.42, 6.48, 'metal', 0x45484b);
  }

  // Window made of unequal panes: cuts = positions, cols = glass colours
  function franja(cuts, y0, y1, p, cols) {
    for (let i = 0; i < cuts.length - 1; i++)
      ventana('frente', cuts[i], cuts[i + 1], y0, y1, p, {vidrio: cols[i], marco: FR, grosor: 0.06, saliente: 0.05});
    caja(cuts[0] - 0.04, cuts[cuts.length - 1] + 0.04, y0 - 0.08, y0, p - 0.12, p + 0.02, 'liso', FR);
  }

  const VG = 0xaeb5a8;
  franja([0.55, 0.9, 2.55, 2.9], 2.9, 4.3, ZG, [VG, VG, VG]);
  franja([3.65, 4.35], 3.8, 4.3, ZG, [GL]);
  franja([5.05, 5.45, 6.8], 2.9, 4.33, ZG, [VG, VG]);
  franja([7.15, 8.15], 2.9, 4.33, ZG, [VG]);
  franja([8.7, 9.15, 12.1, 12.55], 2.9, 4.33, ZG, [VG, VG, VG]);
  // white security grille at the base of the long window
  for (let i = 0; i < 20; i++) {
    const x = 9.25 + i * 0.145;
    pano('frente', x, x + 0.025, 2.97, 3.35, ZG - 0.04, 'metal', 0xe4e6e4);
  }
  franja([17.7, 19.2, 19.6], 2.95, 4.3, 4.5, [VG, VG]);

  // Basement vents and white louvre
  ventana('frente', 8.4, 9.6, 1.0, 1.3, ZG, {vidrio: 0x3c464a, marco: FR, nx: 2, grosor: 0.05});
  ventana('frente', 10.3, 11.5, 1.0, 1.3, ZG, {vidrio: 0x3c464a, marco: FR, nx: 2, grosor: 0.05});
  caja(11.55, 12.5, 0.4, 1.3, ZG - 0.04, ZG + 0.02, 'metal', 0xd2d4d2);
  for (let i = 0; i < 8; i++)
    caja(11.58, 12.47, 0.44 + i * 0.108, 0.5 + i * 0.108, ZG - 0.08, ZG - 0.03, 'metal', FR);

  // Gas meter cage on the left wing
  caja(0.15, 1.45, 0.25, 1.45, ZG - 0.22, ZG, 'metal', 0x6d4a3c);
  rejilla(0.2, 1.4, 0.3, 1.4, 4, 3, (a0, a1, y0, y1) =>
    pano('frente', a0, a1, y0, y1, ZG - 0.23, 'liso', 0xb8aca0), {margenX: 0.05, margenY: 0.05});

  // ---------- Entrance ----------
  pano('frente', 13.0, 16.55, 1.9, 4.4, 2.58, 'metal', NG);
  const dop = {vidrio: 0x39444a, marco: NG, grosor: 0.07};
  ventana('frente', 13.1, 13.95, 1.95, 4.0, 2.57, {...dop, nx: 4, ny: 2});
  ventana('frente', 13.95, 14.9, 1.95, 4.0, 2.57, {...dop, nx: 4, ny: 2});
  ventana('frente', 15.0, 15.55, 2.9, 4.0, 2.57, {...dop, nx: 2, ny: 2});
  ventana('frente', 15.65, 16.5, 2.85, 4.0, 2.57, {...dop, nx: 3});
  ventana('frente', 15.65, 16.5, 1.95, 2.85, 2.57, {vidrio: 0xc9cdcc, marco: NG, nx: 4, ny: 2});
  ventana('frente', 13.1, 16.5, 4.05, 4.36, 2.57, {...dop, nx: 10});
  caja(14.88, 14.94, 2.7, 3.2, 2.46, 2.56, 'metal', MET);

  // Stairs
  for (let i = 0; i < 9; i++) {
    const z = -1.03 + i * 0.27, h = 0.19 * (i + 1);
    caja(13.1, 16.55, 0, h, z, z + 0.29, 'liso', i % 2 ? RED : 0xa45342);
    pano('frente', 13.1, 16.55, h - 0.035, h, z - 0.012, 'liso', 0x74382d);
  }
  // Brick pedestals flanking the stairs
  const ped = [[12.55, 13.1], [16.55, 17.5]];
  for (const [a, b] of ped) {
    caja(a, b, 0, 1.2, -0.9, 0.25, 'ladrillo', BR);
    caja(a, b, 0, 1.9, 0.25, ZG, 'ladrillo', BR);
    caja(a - 0.02, b + 0.02, 0, 0.14, -0.93, 0.25, 'liso', 0x4c5259);
    caja(a - 0.02, b + 0.02, 1.2, 1.25, -0.92, 0.25, 'liso', RED);
    caja(a - 0.02, b + 0.02, 1.9, 1.95, 0.23, ZG, 'liso', RED);
    const c = (a + b) / 2;
    for (const [y, z] of [[1.25, -0.3], [1.95, 0.85]]) {
      caja(c - 0.18, c + 0.18, y, y + 0.5, z - 0.18, z + 0.18, 'liso', 0xf1f1ee);
      for (let k = 0; k < 4; k++) {
        const d = (k - 1.5) * 0.09, t = (k - 1.5) * 0.15, h = 0.42 + (k % 2) * 0.18;
        cuad([c + d - 0.04, y + 0.48, z], [c + d + 0.04, y + 0.48, z],
          [c + t + 0.02, y + 0.5 + h, z + (k % 2 ? 0.1 : -0.1)], [c + t - 0.02, y + 0.5 + h, z + (k % 2 ? 0.1 : -0.1)], 'liso', 0x64804a);
      }
    }
  }
  // Black sloping handrails
  for (const x of [13.2, 16.42]) {
    for (const o of [0.35, 0.6, 0.88]) {
      const a = 0.19 + o, b = 1.85 + o;
      cuad([x, a, -0.9], [x, b, 1.4], [x, b + 0.05, 1.4], [x, a + 0.05, -0.9], 'metal', NG);
      cuad([x, a + 0.05, -0.9], [x, b + 0.05, 1.4], [x + 0.05, b + 0.05, 1.4], [x + 0.05, a + 0.05, -0.9], 'metal', NG);
    }
    for (let k = 0; k < 5; k++) {
      const z = -0.9 + k * 0.565, g = 0.19 + (z + 0.9) * 0.7217;
      caja(x, x + 0.04, Math.max(0, g - 0.25), g + 0.9, z, z + 0.04, 'metal', NG);
    }
  }

  // Star plaques beside the entrance
  for (const x of [12.65, 16.85]) {
    caja(x, x + 0.32, 3.7, 3.98, ZG - 0.05, ZG, 'liso', 0x1c1c1a);
    const c = x + 0.16, y = 3.84, z = ZG - 0.06;
    cuad([c - 0.1, y, z], [c, y - 0.04, z], [c + 0.1, y, z], [c, y + 0.04, z], 'liso', 0xf0c21c);
    cuad([c - 0.04, y, z], [c, y - 0.1, z], [c + 0.04, y, z], [c, y + 0.1, z], 'liso', 0xf0c21c);
  }

  // ---------- Upper storeys (cantilevered) ----------
  caja(X0 + 0.1, X1 - 0.1, 4.4, 14.4, Z + 0.1, ZB, 'liso', CR);
  cuad([X0, 4.4, Z], [X1, 4.4, Z], [X1, 4.4, 2.62], [X0, 4.4, 2.62], 'liso', 0xdedbd2);
  const bandas = [[4.4, 6.0], [7.5, 8.8], [10.3, 11.6], [13.1, 14.4]];
  for (const [y0, y1] of bandas) {
    caja(X0, 6.25, y0, y1, Z, 1.95, 'ladrillo', BR);
    caja(9.55, 12.3, y0, y1, Z, 1.95, 'ladrillo', BR);
    caja(13.0, X1, y0, y1, Z, 1.95, 'ladrillo', BR);
  }
  // White vertical strips
  caja(6.25, 9.55, 4.4, 14.4, Z - 0.02, 1.95, 'liso', WH);
  caja(12.3, 13.0, 4.4, 14.4, Z - 0.02, 1.95, 'liso', WH);

  const ZW = Z + 0.08;
  for (let k = 0; k < 3; k++) {
    const y0 = 6.06 + 2.8 * k, y1 = 7.5 + 2.8 * k;
    const c = k === 2 ? BL : GL, d = k === 0 ? GL : BL;
    franja([3.18, 3.6, 5.75, 6.25], y0, y1, ZW, [c, c, c]);
    franja([9.55, 9.95, 11.85, 12.3], y0, y1, ZW, [c, c, c]);
    franja([13.0, 13.4, 15.2, 17.0, 17.42], y0, y1, ZW, [d, d, d, d]);
    // roller blinds drawn part-way on the lower floors
    if (k < 2) {
      for (const [a, b] of [[3.67, 5.68], [10.02, 11.78]])
        pano('frente', a, b, y1 - 0.5, y1 - 0.07, ZW - 0.025, 'liso', 0xd3d9da);
      if (k === 0) for (const [a, b] of [[13.47, 15.13], [15.27, 16.93]])
        pano('frente', a, b, y1 - 0.55, y1 - 0.07, ZW - 0.025, 'liso', 0xd3d9da);
    } else {
      for (const [a, b] of [[3.67, 5.68], [10.02, 11.78], [13.47, 15.13], [15.27, 16.93]])
        for (let j = 1; j < 8; j++)
          pano('frente', a, b, y0 + j * 0.17, y0 + j * 0.17 + 0.025, ZW - 0.025, 'liso', 0x98a3a8);
    }
    // corner windows returning on both sides
    ventana('izq', 0.95, 1.9, y0, y1, X0 + 0.1, {vidrio: c, marco: FR});
    ventana('der', 0.95, 1.9, y0, y1, X1 - 0.1, {vidrio: d, marco: FR});
    // slit windows in the white strip
    ventana('frente', 7.3, 7.72, y0, y1 - 0.02, Z - 0.02, {vidrio: 0x59686f, marco: 0xc4c6c4, grosor: 0.06, saliente: 0.03, ny: 2});
    caja(7.26, 7.76, y0 - 0.07, y0, Z - 0.09, Z, 'liso', 0xa9a59b);
  }
  // Casement left open on the second floor
  cuad([12.27, 6.1, Z], [12.4, 6.1, 0.36], [12.4, 7.46, 0.36], [12.27, 7.46, Z], 'vidrio', GL);
  caja(12.37, 12.43, 6.08, 7.48, 0.33, 0.39, 'metal', FR);
  for (const y of [6.06, 7.43])
    cuad([12.26, y, Z], [12.39, y, 0.36], [12.39, y + 0.07, 0.36], [12.26, y + 0.07, Z], 'metal', FR);

  // Number, plate, green sign, emblem, lamps
  aviso('frente', 14.5, 15.5, 4.75, 5.15, Z - 0.015, '110-71', {fondo: BR, tinta: 0x3a3532});
  pano('frente', 14.85, 15.15, 4.55, 4.68, Z - 0.015, 'liso', 0xb9d3dc);
  aviso('frente', 16.95, 17.42, 4.72, 4.9, Z - 0.015, 'AV. 19', {fondo: 0x1f6b45, tinta: 0xffffff});
  caja(12.63, 12.67, 4.45, 4.85, Z - 0.05, Z, 'metal', 0x6b6248);
  caja(12.52, 12.78, 4.72, 4.76, Z - 0.05, Z, 'metal', 0x6b6248);
  caja(12.56, 12.74, 4.56, 4.6, Z - 0.05, Z, 'metal', 0x6b6248);
  caja(17.3, 17.42, 5.2, 5.5, Z - 0.14, Z, 'metal', NG);
  caja(3.18, 3.3, 5.2, 5.5, Z - 0.14, Z, 'metal', NG);

  // ---------- Sides ----------
  // Brick shafts with dark cap
  caja(X1 - 0.2, 17.9, 0, 15.9, 3.4, 4.5, 'ladrillo', BR2);
  caja(X1 - 0.28, 17.98, 15.9, 16.1, 3.32, 4.58, 'liso', 0x3b3432);
  // Ground floor side openings
  ventana('der', 2.3, 3.2, 2.9, 4.2, X1, {vidrio: 0x47545a, marco: NG, nx: 2});
  ventana('der', 1.9, 3.2, 0.7, 1.9, X1, {vidrio: 0x8b9294, marco: FR, nx: 7});
  for (let k = 0; k < 3; k++) {
    const y = 6.2 + 2.8 * k;
    for (const z of [6.0, 9.6, 13.2, 16.8, 20.0]) {
      const w = z === 9.6 || z === 16.8 ? 1.0 : 1.7;
      ventana('der', z, z + w, y, y + 1.3, X1 - 0.1, {vidrio: GL, marco: FR, nx: 2});
      ventana('izq', z, z + w, y, y + 1.3, X0 + 0.1, {vidrio: GL, marco: FR, nx: 2});
    }
  }
  for (const z of [15.5, 18.8]) {
    ventana('der', z, z + 1.7, 2.8, 4.1, X1, {vidrio: GL, marco: FR, nx: 2});
    ventana('izq', z, z + 1.7, 2.8, 4.1, X0, {vidrio: GL, marco: FR, nx: 2});
  }

  // ---------- Back ----------
  rejilla(X0 + 0.4, X1 - 0.4, 5.6, 14.0, 4, 3, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: GL, marco: FR, nx: 3}), {margenX: 0.5, margenY: 0.7});
  rejilla(X0 + 0.4, X1 - 0.4, 2.1, 4.3, 4, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: GL, marco: FR, nx: 3}), {margenX: 0.5, margenY: 0.3});
  for (const y of [4.4, 7.2, 10.0, 12.8])
    caja(X0 + 0.1, X1 - 0.1, y, y + 0.25, ZB, ZB + 0.06, 'ladrillo', BR);

  // ---------- Terrace and penthouse ----------
  caja(X0 - 0.04, X1 + 0.04, 14.4, 14.5, Z - 0.06, ZB, 'liso', 0x4b4a4a);
  techo(X0 + 0.1, X1 - 0.1, Z + 0.1, ZB - 0.1, 14.515, 'liso', 0x9d8575);
  const vb = {alto: 1.1, vidrio: 0xa9c6cf, color: MET};
  baranda('frente', X0 + 0.05, X1 - 0.05, 14.5, Z + 0.05, vb);
  baranda('izq', Z + 0.05, 3.2, 14.5, X0 + 0.05, vb);
  baranda('der', Z + 0.05, 3.35, 14.5, X1 - 0.05, vb);

  caja(3.5, 17.1, 14.5, 16.9, 3.2, 20.5, 'liso', CR);
  caja(3.4, 17.2, 16.9, 17.02, 3.1, 20.6, 'liso', 0x77706a);
  rejilla(3.6, 17.0, 14.6, 16.8, 7, 1, (a0, a1, y0, y1) =>
    ventana('frente', a0, a1, y0, y1, 3.2, {vidrio: 0x5f7680, marco: MET, nx: 2}), {margenX: 0.04, margenY: 0.04});
  for (const z of [6, 10, 14, 17.5]) {
    ventana('izq', z, z + 1.8, 15.2, 16.5, 3.5, {vidrio: GL, marco: FR, nx: 2});
    ventana('der', z, z + 1.8, 15.2, 16.5, 17.1, {vidrio: GL, marco: FR, nx: 2});
  }
  rejilla(3.9, 16.7, 14.9, 16.7, 4, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 20.5, {vidrio: GL, marco: FR, nx: 3}), {margenX: 0.4, margenY: 0.2});

  // Sloping glass canopy over the left half; open slanted bars on the right
  inclinado(3.2, 10.4, 15.62, 0.87, 16.6, 3.2, 'vidrio', 0x9fbcc6);
  for (let i = 0; i <= 8; i++) {
    const x = 3.2 + i * 1.77;
    cuad([x, 15.56, 0.87], [x, 16.54, 3.2], [x, 16.63, 3.2], [x, 15.65, 0.87], 'metal', MET);
    cuad([x, 15.65, 0.87], [x, 16.63, 3.2], [x + 0.06, 16.63, 3.2], [x + 0.06, 15.65, 0.87], 'metal', MET);
    caja(x, x + 0.05, 14.5, 15.62, 0.85, 0.9, 'metal', MET);
  }
  caja(3.12, 17.45, 15.58, 15.67, 0.81, 0.9, 'metal', 0xcdd1d3);

  function tejado(x0, x1, z0, z1, y, h) {
    caja(x0, x1, y, y + 0.1, z0, z1, 'liso', 0x5e3a30);
    const zm = (z0 + z1) / 2, r = 0.7, b = y + 0.1, t = b + h;
    cuad([x0, b, z0], [x1, b, z0], [x1 - r, t, zm], [x0 + r, t, zm], 'ladrillo', TEJA);
    cuad([x1, b, z1], [x0, b, z1], [x0 + r, t, zm], [x1 - r, t, zm], 'ladrillo', TEJA);
    cuad([x0, b, z1], [x0, b, z0], [x0 + r, t, zm], [x0 + r, t, zm - 0.01], 'ladrillo', TEJA);
    cuad([x1, b, z0], [x1, b, z1], [x1 - r, t, zm], [x1 - r, t, zm - 0.01], 'ladrillo', TEJA);
  }

  // Upper glazed room (left)
  caja(3.6, 6.4, 17.02, 18.75, 4.0, 9.0, 'vidrio', 0x6d8790);
  caja(3.52, 6.4, 18.75, 18.85, 3.92, 9.08, 'metal', 0x8b9092);
  for (const x of [3.58, 4.95, 6.3])
    caja(x, x + 0.07, 17.02, 18.75, 3.95, 4.02, 'metal', MET);
  for (const z of [5.6, 7.3, 8.93])
    caja(3.55, 3.62, 17.02, 18.75, z, z + 0.07, 'metal', MET);

  // Brick room with tiled roof
  caja(6.4, 9.6, 17.02, 19.1, 3.8, 9.0, 'ladrillo', 0xa35540);
  ventana('frente', 6.85, 9.2, 17.35, 18.85, 3.8, {vidrio: BL, marco: FR, nx: 2});
  ventana('der', 5.2, 7.4, 17.5, 18.7, 9.6, {vidrio: GL, marco: FR, nx: 2});
  ventana('fondo', 7.0, 9.0, 17.5, 18.7, 9.0, {vidrio: GL, marco: FR, nx: 2});
  tejado(6.2, 9.85, 3.55, 9.25, 19.1, 0.55);

  // Second, lower tiled roof
  caja(10.4, 13.6, 17.02, 17.75, 4.2, 8.6, 'ladrillo', 0xa35540);
  ventana('frente', 10.8, 13.2, 17.12, 17.65, 4.2, {vidrio: GL, marco: FR, nx: 3, grosor: 0.05});
  tejado(10.2, 13.8, 3.95, 8.85, 17.75, 0.5);

  // Chimney and service block
  caja(15.3, 16.1, 17.02, 18.0, 5.0, 5.8, 'ladrillo', BR2);
  caja(15.2, 16.2, 18.0, 18.15, 4.9, 5.9, 'liso', 0x3b3432);
  caja(8.6, 12.0, 17.02, 18.9, 13.5, 17.0, 'concreto', 0xbdb7aa);
  caja(8.5, 12.1, 18.9, 19.0, 13.4, 17.1, 'liso', 0x77706a);
}
