export const medidas = { ancho: 33.9, fondo: 25.0, alto: 24.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c8263, BR2 = 0x86705a, GRIS = 0x99968e, NEGRO = 0x1d1e21, OSC = 0x2a2b2f;
  const PIEDRA = 0xa98f68, VID = 0x55646f, VIDOSC = 0x27313a, FASCIA = 0x42474e;
  const SOF = 3.2, TOP = 19.5, TB = 23.5;
  const PISOS = [4.4, 7.4, 10.4, 13.4, 16.4];
  const GZ = 1.5;            // glass line behind the front balconies
  const GX = 32.3;           // glass line behind the side balconies

  // horizontal soffit seen from below
  const sofito = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // railing with horizontal bars, parallel to x (front) or to z (side)
  const barandaX = (x0, x1, y, z) => {
    const n = Math.max(2, Math.round((x1 - x0) / 1.45));
    for (let i = 0; i <= n; i++) {
      const c = x0 + 0.03 + (x1 - x0 - 0.06) * i / n;
      caja(c - 0.025, c + 0.025, y - 0.02, y + 0.95, z, z + 0.05, 'metal', NEGRO);
    }
    for (let k = 0; k < 5; k++) {
      const h = y + 0.17 + k * 0.19;
      caja(x0, x1, h, h + (k === 4 ? 0.05 : 0.025), z + 0.01, z + 0.04, 'metal', NEGRO);
    }
  };
  const barandaZ = (z0, z1, y, x) => {
    const n = Math.max(2, Math.round((z1 - z0) / 1.45));
    for (let i = 0; i <= n; i++) {
      const c = z0 + 0.03 + (z1 - z0 - 0.06) * i / n;
      caja(x - 0.05, x, y - 0.02, y + 0.95, c - 0.025, c + 0.025, 'metal', NEGRO);
    }
    for (let k = 0; k < 5; k++) {
      const h = y + 0.17 + k * 0.19;
      caja(x - 0.04, x - 0.01, h, h + (k === 4 ? 0.05 : 0.025), z0, z1, 'metal', NEGRO);
    }
  };

  // ---------- MAIN VOLUMES ----------
  caja(0.1, 33.8, 0, SOF, 4.5, 24.9, 'concreto', PIEDRA);
  caja(0.06, GX, SOF, TOP, GZ, 24.94, 'ladrillo', BR);
  // left blade wall
  caja(0, 0.9, SOF, TB, 0, 11, 'ladrillo', BR);
  caja(0.02, 0.88, 0, SOF, 0.6, 4.6, 'concreto', PIEDRA);
  // wide central pier
  caja(12.2, 18.8, SOF, TOP, 0, GZ + 0.1, 'ladrillo', BR);
  // right pier and corner
  caja(31.7, 33.9, SOF, TOP, 0, GZ + 0.1, 'ladrillo', BR);
  caja(GX - 0.1, 33.88, SOF, TOP, 1.5, 7, 'ladrillo', BR);
  // tall blade on the right side, set slightly behind the front frame
  caja(33.0, 33.9, TOP - 0.1, TB, 0.55, 7, 'ladrillo', BR);
  // lower brick band
  caja(0.9, 12.2, SOF, 4.0, 0, GZ + 0.1, 'ladrillo', BR);
  caja(18.8, 31.7, SOF, 4.4, 0, GZ + 0.1, 'ladrillo', BR);
  caja(18.8, 31.7, 4.4, 5.3, 0, 0.4, 'ladrillo', BR);
  // top beam of the right frame
  caja(18.8, 31.7, 18.55, TOP, 0, GZ + 0.1, 'ladrillo', BR);
  sofito(18.8, 31.7, 0, GZ, 18.54, 'liso', 0x6d523d);
  // soldier courses
  caja(0, 33.9, SOF, SOF + 0.24, -0.04, 0.02, 'ladrillo', BR2);
  caja(18.8, 31.7, 5.08, 5.33, -0.04, 0.42, 'ladrillo', BR2);
  caja(12.2, 33.9, TOP - 0.24, TOP + 0.02, -0.04, 0.1, 'ladrillo', BR2);

  // right side facade: base, piers and beam
  caja(GX - 0.1, 33.87, SOF - 0.05, 4.4, 7, 25, 'ladrillo', BR);
  caja(GX - 0.1, 33.9, 4.3, 23.1, 14.5, 17, 'ladrillo', BR);
  caja(GX - 0.1, 33.9, 4.3, 23.1, 22.6, 25, 'ladrillo', BR);
  caja(GX - 0.1, 33.88, 18.55, TOP, 7, 14.5, 'ladrillo', BR);
  sofito(GX, 33.88, 7, 14.5, 18.54, 'liso', 0x6d523d);

  // ---------- OVERHANG AND GROUND FLOOR ----------
  sofito(0, 33.9, 0, 4.5, SOF - 0.01, 'liso', 0x4a4038);
  [[7.0, 7.9], [13.1, 14.2], [18.0, 19.2], [25.6, 26.5], [31.6, 32.8]].forEach(c =>
    caja(c[0], c[1], 0, SOF, 0.7, 1.9, 'metal', 0x232326));
  // travertine entrance platform
  caja(14.4, 25.6, 0, 0.16, 0.2, 4.55, 'concreto', 0xc2ac8a);
  caja(14.4, 25.6, 0.16, 0.32, 0.7, 4.55, 'concreto', 0xc9b493);
  // stone garden wall on the left
  caja(0.3, 13.6, 0, 1.15, -0.5, 0.8, 'concreto', PIEDRA);
  caja(0.25, 13.65, 1.15, 1.23, -0.55, 0.85, 'concreto', 0xb7a27d);
  caja(0.6, 13.3, 1.2, 1.5, -0.35, 0.65, 'liso', 0x40552f);
  // stone cladding panels
  const tonos = [0xa98f68, 0x94744f, 0xb59d78, 0x9d8663, 0x80634a];
  rejilla(19.6, 26.6, 0.32, SOF - 0.02, 9, 7, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 4.46, 'concreto', tonos[(i * 3 + j * 7 + i * j) % 5]);
  }, {margenX: 0.012, margenY: 0.012});
  rejilla(0.95, 3.6, 0, SOF - 0.02, 4, 8, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 4.46, 'concreto', tonos[(i * 2 + j * 3 + i * j) % 5]);
  }, {margenX: 0.012, margenY: 0.012});
  // garage door
  caja(27.0, 32.8, 0, 2.95, 4.38, 4.55, 'metal', 0x17181a);
  rejilla(27.1, 32.7, 0.05, 2.88, 5, 5, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 4.34, 4.4, 'metal', 0x26272a);
  }, {margenX: 0.03, margenY: 0.03});
  // lobby and left-hand openings
  caja(3.7, 19.5, 0, SOF, 4.4, 4.55, 'ladrillo', 0x7a6350);
  ventana('frente', 4.0, 5.2, 0.05, 2.7, 4.4, {vidrio: 0x1a1e22, marco: NEGRO});
  ventana('frente', 6.0, 7.2, 0.05, 2.5, 4.4, {vidrio: 0x1a1e22, marco: NEGRO});
  ventana('frente', 8.2, 13.2, 0.9, 2.9, 4.4, {vidrio: VIDOSC, marco: NEGRO, nx: 4});
  ventana('frente', 14.5, 19.2, 0.32, 2.95, 4.4, {vidrio: VIDOSC, marco: NEGRO, nx: 4});

  // ---------- WINDOW WALLS ----------
  // five equal modules, the first one split in two
  const cristalera = (x0, x1, y0, y1, z) => {
    const w = (x1 - x0) / 5;
    for (let i = 0; i < 5; i++) {
      ventana('frente', x0 + i * w, x0 + (i + 1) * w, y0, y1, z,
        {vidrio: i % 2 ? VID : 0x4b5a66, marco: NEGRO, grosor: 0.08, nx: i === 0 ? 2 : 1});
    }
  };

  // front balconies: grey slab, black channel, railing
  PISOS.forEach((f, k) => {
    // left bay: slabs run slightly past the blade wall
    caja(0.15, 12.2, f - 0.58, f - 0.14, -0.2, GZ + 0.05, 'liso', GRIS);
    caja(0.1, 12.2, f - 0.14, f + 0.06, -0.3, GZ + 0.05, 'metal', NEGRO);
    sofito(0.15, 12.2, -0.2, GZ, f - 0.59, 'liso', 0xa8a59d);
    barandaX(0.12, 12.2, f + 0.06, -0.27);
    cristalera(1.0, 12.1, f + 0.08, f + 2.36, GZ);
    // right bay
    if (k > 0) {
      caja(18.8, 31.7, f - 0.58, f - 0.14, 0.04, GZ + 0.05, 'liso', GRIS);
      caja(18.8, 31.7, f - 0.14, f + 0.06, -0.08, GZ + 0.05, 'metal', NEGRO);
      sofito(18.8, 31.7, 0.04, GZ, f - 0.59, 'liso', 0xa8a59d);
      barandaX(18.8, 31.7, f + 0.06, -0.05);
      cristalera(19.0, 31.6, f + 0.08, k === 4 ? 18.5 : f + 2.36, GZ);
    } else {
      cristalera(19.0, 31.6, 4.9, f + 2.36, GZ);
    }
  });

  // planters with vegetation on the front balconies
  const jardinera = (x, y, z, w, h, col) => {
    caja(x, x + w, y, y + 0.36, z, z + 0.36, 'liso', 0xa58a6c);
    caja(x + 0.06, x + w * 0.55, y + 0.34, y + 0.36 + h, z + 0.05, z + 0.32, 'liso', col);
    caja(x + w * 0.5, x + w - 0.05, y + 0.34, y + 0.36 + h * 0.7, z + 0.03, z + 0.34, 'liso', 0x4c6136);
  };
  [19.2, 20.2, 21.2, 25.1, 26.15, 27.2, 28.25, 29.3, 30.5].forEach((x, i) =>
    jardinera(x, 7.45, 0.1, 0.95, 0.35 + (i % 3) * 0.1, i % 4 === 1 ? 0x8a4048 : 0x3e5530));
  [22.0, 24.6, 25.8, 27.0, 28.2].forEach((x, i) =>
    jardinera(x, 10.45, 0.1, 1.05, 0.4 + (i % 2) * 0.12, 0x52683a));
  [1.6, 3.0, 4.4, 5.8, 7.2, 8.6, 10.0].forEach((x, i) => {
    jardinera(x, 7.45, 0.05, 1.1, 0.3 + (i % 3) * 0.08, 0x465c33);
    if (i < 5) jardinera(x, 16.45, 0.05, 1.1, 0.6 + (i % 3) * 0.2, 0x5d7638);
  });

  // ---------- RIGHT SIDE BALCONIES ----------
  PISOS.forEach((f, k) => {
    [[7, 14.5, 3], [17, 22.6, 2]].forEach((b, m) => {
      const x1 = m ? 33.86 : 33.8;
      caja(GX - 0.05, x1 - 0.06, f - 0.58, f - 0.14, b[0], b[1], 'liso', GRIS);
      caja(GX - 0.05, x1, f - 0.14, f + 0.06, b[0], b[1], 'metal', NEGRO);
      sofito(GX, x1 - 0.06, b[0], b[1], f - 0.59, 'liso', 0xa8a59d);
      barandaZ(b[0], b[1], f + 0.06, x1 - 0.02);
      const w = (b[1] - b[0] - 0.2) / b[2];
      for (let i = 0; i < b[2]; i++) {
        ventana('der', b[0] + 0.1 + i * w, b[0] + 0.1 + (i + 1) * w, f + 0.08, f + 2.12, GX,
          {vidrio: VID, marco: NEGRO, grosor: 0.08, nx: 2});
      }
      // greenery on the side balconies
      if (m === 1 || k === 2) {
        const n = m ? 3 : 5, s = (b[1] - b[0] - 0.6) / n;
        for (let i = 0; i < n; i++) {
          const z = b[0] + 0.3 + i * s;
          caja(33.3, 33.65, f + 0.05, f + 0.4, z, z + s - 0.15, 'liso', 0xa58a6c);
          caja(33.32, 33.63, f + 0.38, f + 0.8 + (i % 2) * 0.2, z + 0.08, z + s - 0.25,
            'liso', m ? 0x5d7638 : 0x8a6a40);
        }
      }
    });
  });
  // slab closing the rear side bay
  caja(GX - 0.05, 33.8, 18.9, TOP, 17, 22.6, 'liso', GRIS);
  sofito(GX, 33.8, 17, 22.6, 18.89, 'liso', 0xa8a59d);

  // ---------- PENTHOUSE ----------
  // terrace slab
  caja(0.9, 33.0, TOP - 0.02, 19.75, 0.2, 24.8, 'liso', GRIS);
  caja(0.15, 12.2, 18.85, 19.3, -0.2, GZ + 0.05, 'liso', GRIS);
  caja(0.1, 12.2, 19.3, 19.52, -0.3, GZ + 0.05, 'metal', NEGRO);
  sofito(0.15, 12.2, -0.2, GZ, 18.84, 'liso', 0xa8a59d);
  caja(GX, 33.8, TOP - 0.02, 19.75, 7, 14.5, 'liso', GRIS);
  caja(GX, 33.8, TOP - 0.02, 19.75, 17, 22.6, 'liso', GRIS);
  barandaX(0.9, 33.0, 19.75, 0.25);
  barandaZ(7, 14.5, 19.75, 33.75);
  barandaZ(17, 22.6, 19.75, 33.75);
  // set-back body and dark metal crown
  caja(0.85, 32.3, 19.7, 22.2, 1.9, 24.0, 'liso', OSC);
  caja(0.88, 33.02, 22.1, 22.9, 0.65, 24.4, 'metal', FASCIA);
  sofito(0.9, 33.0, 0.65, 24.4, 22.09, 'liso', 0x35383d);
  caja(0.9, 33.0, 22.44, 22.49, 0.61, 0.7, 'metal', 0x2c3036);
  rejilla(1.0, 32.2, 19.8, 22.08, 13, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 1.9,
      {vidrio: i % 3 ? VID : 0x46545f, marco: NEGRO, grosor: 0.07});
  });
  // side crown
  caja(32.9, 33.6, 22.1, 22.88, 7, 14.5, 'metal', 0x6a7078);
  caja(32.9, 33.6, 22.1, 22.88, 17, 22.6, 'metal', 0x6a7078);
  sofito(32.9, 33.6, 7, 14.5, 22.09, 'liso', 0x35383d);
  sofito(32.9, 33.6, 17, 22.6, 22.09, 'liso', 0x35383d);
  rejilla(7.1, 14.4, 19.8, 22.05, 4, 1, (a0, a1, y0, y1) =>
    ventana('der', a0, a1, y0, y1, 32.3, {vidrio: VID, marco: NEGRO}));
  rejilla(17.1, 22.5, 19.8, 22.05, 3, 1, (a0, a1, y0, y1) =>
    ventana('der', a0, a1, y0, y1, 32.3, {vidrio: VID, marco: NEGRO}));

  // ---------- BLADE COPINGS ----------
  for (let i = 0; i < 16; i++) {
    const z = 0.8 + i * 0.38;
    caja(33.86, 33.9, TB - 0.32, TB - 0.04, z, z + 0.14, 'ladrillo', BR2);
  }
  techo(0, 0.9, 0, 11, TB + 0.01, 'concreto', 0x8d7b64);
  techo(33.0, 33.9, 0.55, 7, TB + 0.01, 'concreto', 0x8d7b64);

  // ---------- ROOF ----------
  techo(1.2, 32.7, 1.0, 24.1, 22.92, 'concreto', 0x85827b);
  caja(13.5, 19.0, 22.88, 24.1, 10.5, 15.5, 'ladrillo', BR);
  techo(13.7, 18.8, 10.7, 15.3, 24.1, 'concreto', 0x7d7a73);
  caja(22.0, 25.0, 22.88, 23.3, 11, 14, 'metal', 0x8a8d90);
  caja(6.0, 9.0, 22.88, 23.2, 11, 13.5, 'metal', 0x6f7478);
  techo(6.15, 8.85, 11.15, 13.35, 23.22, 'vidrio', 0x6d7f8a);
  caja(27.0, 28.4, 22.88, 23.6, 16, 17.2, 'metal', 0x9a9c9e);

  // ---------- LEFT SIDE (blank blade, small openings to the rear) ----------
  PISOS.forEach(f => {
    ventana('izq', 12.4, 14.0, f + 0.9, f + 2.3, 0.06, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('izq', 16.6, 18.2, f + 0.9, f + 2.3, 0.06, {vidrio: VID, marco: NEGRO, nx: 2});
    ventana('izq', 20.8, 23.4, f + 0.5, f + 2.3, 0.06, {vidrio: VID, marco: NEGRO, nx: 3});
  });
  rejilla(11.4, 23.8, 19.9, 22.0, 5, 1, (a0, a1, y0, y1) =>
    ventana('izq', a0, a1, y0, y1, 0.85, {vidrio: VID, marco: NEGRO}), {margenX: 0.1});

  // ---------- BACK ----------
  PISOS.forEach(f => {
    caja(0.1, 32.2, f - 0.45, f - 0.15, 24.9, 24.98, 'liso', GRIS);
    rejilla(1.2, 31.6, f + 0.5, f + 2.3, 8, 1, (a0, a1, y0, y1) =>
      ventana('fondo', a0, a1, y0, y1, 24.94, {vidrio: VID, marco: NEGRO, saliente: 0.05, nx: 2}),
      {margenX: 0.5});
  });
  rejilla(1.2, 31.6, 19.9, 22.0, 8, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 24.0, {vidrio: VID, marco: NEGRO, nx: 2}), {margenX: 0.2});
  rejilla(2.0, 31.0, 0.9, 2.6, 6, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, 24.9, {vidrio: VIDOSC, marco: NEGRO, nx: 2}), {margenX: 1.0});
}
