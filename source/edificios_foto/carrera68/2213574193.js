export const medidas = { ancho: 8.9, fondo: 17.0, alto: 11.3 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x7fb653, VERDE2 = 0x6ba045, NEGRO = 0x17181b, GRIS = 0x9a978f;
  const BLANCO = 0xdfe1dc, AZUL = 0x2b73b8, AMAR = 0xe3cf3a, VID = 0x39434a;
  const F = 0.1, XR = 8.88;

  // ---------- main massing ----------
  caja(0.1, XR, 2.7, 6.75, F, 9.55, 'liso', VERDE);          // upper floor
  caja(0.1, XR, 0, 2.7, 0.9, 9.55, 'liso', 0x4a4a48);        // ground floor core
  caja(6.75, XR, 0, 3.2, 9.55, 12.5, 'concreto', GRIS);      // link beside the patio
  caja(0.1, XR, 0, 6.0, 12.5, 16.98, 'concreto', 0xa7a298);  // rear volume
  // party walls
  pano('izq', 0.6, 9.55, 0, 6.75, 0.088, 'concreto', GRIS);
  pano('der', 0.15, 9.55, 0, 6.75, 8.892, 'concreto', GRIS);
  techo(0.1, XR, F, 9.55, 6.76, 'concreto', 0x77756f);
  techo(6.75, XR, 9.55, 12.5, 3.21, 'concreto', 0x77756f);

  // ---------- ground floor front layer ----------
  caja(0.1, 0.5, 0, 2.7, F, 0.9, 'liso', NEGRO);
  caja(2.85, 3.5, 0, 2.7, F, 0.9, 'liso', NEGRO);
  caja(0.5, 2.85, 2.45, 2.7, F, 0.9, 'liso', NEGRO);
  caja(3.5, 3.65, 0, 2.7, F, 0.9, 'liso', VERDE);
  caja(3.65, 4.6, 2.4, 2.7, F, 0.9, 'liso', VERDE);
  caja(4.6, 4.95, 0, 2.7, F, 0.9, 'liso', VERDE);
  caja(8.4, XR, 0, 2.7, F, 0.9, 'liso', VERDE);
  caja(4.95, 8.4, 2.62, 2.7, F, 0.9, 'liso', VERDE);

  // shop entrance: dark recess with glazed doors
  pano('frente', 0.5, 2.85, 0, 2.45, 0.89, 'liso', 0x0c0d0f);
  ventana('frente', 0.55, 1.35, 0.05, 2.35, 0.88, {vidrio: 0x1d2328, marco: 0x2a2c2e, nx: 1, ny: 2});
  ventana('frente', 2.1, 2.8, 0.05, 2.35, 0.88, {vidrio: 0x1d2328, marco: 0x8d9294, nx: 1, ny: 2});
  // posters on the black jambs
  pano('frente', 0.15, 0.45, 0.35, 2.0, 0.09, 'liso', 0xc9d6d2);
  pano('frente', 0.18, 0.42, 1.3, 1.85, 0.085, 'liso', 0x3b9a8f);
  pano('frente', 0.18, 0.42, 0.45, 0.8, 0.085, 'liso', AZUL);
  pano('frente', 3.05, 3.32, 1.35, 1.6, 0.09, 'liso', 0xd8dcdc);
  pano('frente', 3.05, 3.32, 1.75, 2.15, 0.09, 'liso', 0x4b5257);

  // white metal door
  caja(3.65, 4.6, 0, 2.4, 0.2, 0.9, 'metal', 0xc3c6bf);
  for (let i = 1; i < 6; i++) {
    const x = 3.65 + i * 0.158;
    pano('frente', x - 0.012, x + 0.012, 0.1, 1.95, 0.19, 'liso', 0x8f938d);
  }
  pano('frente', 3.67, 4.58, 1.97, 2.02, 0.19, 'liso', 0x7d817b);
  caja(4.42, 4.48, 0.98, 1.1, 0.14, 0.2, 'metal', 0x444444);

  // roller shutter
  caja(4.95, 8.4, 0, 2.62, 0.2, 0.9, 'metal', 0xb3aea5);
  for (let i = 1; i < 17; i++) {
    const y = i * 0.145;
    pano('frente', 4.97, 8.38, y, y + 0.02, 0.194, 'liso', 0x8b867e);
  }
  pano('frente', 4.95, 8.4, 2.36, 2.62, 0.19, 'liso', 0xc4c2ba);
  caja(6.66, 6.72, 0, 2.36, 0.15, 0.2, 'metal', 0x8a867e);

  // graffiti: rounded letters built from strokes, pale outline below
  const trazo = (x0, y0, x1, y1, w, p, c) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    const ex = dx / l * w * 0.3, ey = dy / l * w * 0.3;
    cuad([x0 + nx - ex, y0 + ny - ey, p], [x1 + nx + ex, y1 + ny + ey, p],
         [x1 - nx + ex, y1 - ny + ey, p], [x0 - nx - ex, y0 - ny - ey, p], 'liso', c);
  };
  const letras = [
    [5.25, 0.45, 5.25, 2.0], [5.25, 2.0, 5.7, 2.05], [5.25, 1.25, 5.6, 1.3], [5.25, 0.45, 5.7, 0.4],
    [5.98, 0.4, 5.98, 1.95], [5.98, 1.9, 6.35, 0.6], [6.38, 0.5, 6.38, 2.05],
    [6.72, 0.45, 6.72, 1.95], [6.72, 1.95, 7.08, 1.6], [7.08, 1.6, 7.08, 0.8], [7.08, 0.8, 6.72, 0.45],
    [7.4, 0.5, 7.4, 1.95], [7.4, 1.95, 7.72, 2.0], [7.4, 1.25, 7.68, 1.25], [7.4, 0.5, 7.72, 0.45],
    [7.95, 1.95, 8.2, 1.75], [8.2, 1.75, 7.98, 1.2], [7.98, 1.2, 8.2, 0.85], [8.2, 0.85, 7.95, 0.5]
  ];
  letras.forEach(l => trazo(l[0], l[1], l[2], l[3], 0.34, 0.145, 0xe2d8cc));
  letras.forEach(l => trazo(l[0], l[1], l[2], l[3], 0.24, 0.135, 0x984f36));

  // small black tag on the green band
  const tag = [[5.1, 2.95, 5.25, 3.1], [5.25, 3.1, 5.35, 2.92], [5.35, 2.92, 5.55, 3.1], [5.55, 3.1, 5.65, 2.95], [5.65, 2.95, 5.95, 3.08]];
  tag.forEach(l => trazo(l[0], l[1], l[2], l[3], 0.04, 0.09, 0x25302a));

  // base and floor line
  caja(3.5, 3.65, 0, 0.25, 0.06, F, 'concreto', 0x6d7466);
  caja(4.6, 4.95, 0, 0.25, 0.06, F, 'concreto', 0x6d7466);
  caja(8.4, XR, 0, 0.25, 0.06, F, 'concreto', 0x6d7466);
  caja(3.5, 8.6, 3.55, 3.64, 0.03, F, 'liso', VERDE2);

  // ---------- upper windows with security grilles ----------
  const vanos = [[0.3, 3.05, 4], [3.8, 5.25, 2], [6.0, 8.25, 3]];
  vanos.forEach(v => {
    const a = v[0], b = v[1];
    ventana('frente', a, b, 3.7, 5.2, F, {vidrio: VID, marco: 0xb9bbb5, nx: v[2], ny: 1, grosor: 0.06});
    const n = Math.round((b - a) / 0.17);
    for (let i = 1; i < n; i++) {
      const x = a + (b - a) * i / n;
      caja(x - 0.011, x + 0.011, 3.7, 5.2, 0.01, 0.03, 'metal', 0xc3c5c0);
    }
    [3.7, 4.2, 4.7, 5.17].forEach(y => caja(a, b, y, y + 0.03, 0.0, F, 'metal', 0xc3c5c0));
  });
  aviso('frente', 4.1, 5.0, 4.45, 5.05, -0.005, 'ARRIENDA', {fondo: 0xe6e2dc, tinta: 0xb5423a});
  aviso('frente', 6.45, 7.4, 4.45, 5.0, -0.005, 'ARRIENDA', {fondo: 0xe9e9e6, tinta: 0x3d4a55});
  aviso('frente', 6.5, 7.35, 3.85, 4.2, -0.005, 'SE ARRIENDA', {fondo: 0xe9e9e6, tinta: 0xb5423a});

  // ---------- lower black shop sign ----------
  caja(0.15, 3.5, 2.6, 3.95, -0.12, F, 'liso', NEGRO);
  aviso('frente', 0.3, 2.3, 3.28, 3.88, -0.13, 'Localiza', {fondo: NEGRO, tinta: 0x3b8fd6});
  aviso('frente', 2.3, 2.95, 3.28, 3.88, -0.13, 'ya', {fondo: NEGRO, tinta: AMAR});
  aviso('frente', 0.9, 2.8, 2.95, 3.2, -0.13, '@localizaya', {fondo: NEGRO, tinta: 0xf0f0f0});
  aviso('frente', 0.25, 3.4, 2.65, 2.92, -0.13, '300 724 0855 - 320 0920', {fondo: NEGRO, tinta: 0xf0f0f0});

  // small yellow / red sign
  caja(3.6, 5.05, 3.08, 3.45, 0.03, F, 'liso', 0xe8c93a);
  aviso('frente', 3.65, 4.6, 3.22, 3.42, 0.02, 'RASTREO SATELITAL', {fondo: 0xc93a2c, tinta: 0xf6e36a});

  // ---------- large upper sign ----------
  const PF = 0xcfd3d1, Z = -0.13;
  caja(0.12, 8.6, 5.3, 6.95, -0.12, F, 'liso', PF);
  caja(0.12, 8.6, 6.93, 6.98, -0.14, F, 'metal', 0x9da19f);
  caja(0.12, 8.6, 5.26, 5.31, -0.14, F, 'metal', 0x9da19f);
  aviso('frente', 0.25, 4.4, 5.75, 6.88, Z, 'Localiza', {fondo: PF, tinta: AZUL});
  aviso('frente', 4.4, 5.6, 5.75, 6.88, Z, 'ya', {fondo: PF, tinta: AMAR});
  aviso('frente', 4.85, 5.7, 5.38, 5.72, Z, 'GPS', {fondo: PF, tinta: AZUL});
  aviso('frente', 6.35, 8.5, 6.54, 6.86, Z, 'GPS Rastreamos', {fondo: PF, tinta: AZUL});
  aviso('frente', 6.35, 8.5, 6.24, 6.53, Z, 'lo que más quieras..!', {fondo: PF, tinta: AZUL});
  aviso('frente', 6.75, 8.4, 6.01, 6.22, Z, '@localizaya', {fondo: PF, tinta: 0x333a40});
  aviso('frente', 6.4, 8.52, 5.42, 5.99, Z, '300 724 0855', {fondo: PF, tinta: 0x1b1d20});
  pano('frente', 6.12, 6.36, 5.56, 5.82, Z, 'liso', 0x3fa652);
  // yellow location pin over the "o"
  cuad([0.95, 6.62, -0.14], [1.12, 6.84, -0.14], [1.29, 6.62, -0.14], [1.12, 6.35, -0.14], 'liso', AMAR);
  // row of vehicle icons
  for (let i = 0; i < 7; i++) {
    const x = 0.45 + i * 0.6;
    pano('frente', x, x + 0.36, 5.47, 5.58, Z, 'liso', AZUL);
    pano('frente', x + 0.08, x + 0.27, 5.58, 5.68, Z, 'liso', AZUL);
  }
  // signal waves
  for (let r = 1; r <= 3; r++) {
    const R = r * 0.2;
    for (let k = 0; k < 4; k++) {
      const t0 = k * Math.PI / 8, t1 = (k + 1) * Math.PI / 8;
      trazo(5.62 + R * Math.cos(t0), 6.2 + R * Math.sin(t0), 5.62 + R * Math.cos(t1), 6.2 + R * Math.sin(t1), 0.085, -0.14, AZUL);
    }
  }

  // right end pier: green, with exposed brick behind
  caja(8.6, XR, 6.75, 7.15, F, 0.5, 'liso', VERDE);
  caja(8.3, XR, 6.75, 7.75, 0.5, 2.2, 'ladrillo', 0xa8623f);
  caja(0.1, 0.3, 6.75, 7.1, F, 9.5, 'concreto', GRIS);

  // ---------- set-back top structure with sheet roof ----------
  const zt0 = 1.6, zt1 = 9.4;
  caja(0.3, 8.6, 6.75, 7.65, zt0, zt1, 'concreto', 0xb9b6ae);
  const yr = z => 7.7 + (z - 1.25) * 0.075;
  cuad([0.2, yr(1.25), 1.25], [8.7, yr(1.25), 1.25], [8.7, yr(9.5), 9.5], [0.2, yr(9.5), 9.5], 'metal', 0x85837c);
  caja(0.2, 8.7, 7.6, 7.7, 1.25, 1.62, 'metal', 0x5f5d58);
  [0.3, 8.6].forEach(x => cuad([x, 7.64, zt0], [x, 7.64, zt1], [x, yr(zt1), zt1], [x, yr(zt0), zt0], 'concreto', 0xa5a29a));
  cuad([0.3, 7.64, zt1], [8.6, 7.64, zt1], [8.6, yr(zt1), zt1], [0.3, yr(zt1), zt1], 'concreto', 0xa5a29a);
  for (let i = 0; i < 28; i++) {
    const x = 0.32 + i * 0.3;
    inclinado(x, x + 0.09, yr(1.25) + 0.02, 1.25, yr(9.5) + 0.02, 9.5, 'metal', i % 5 === 2 ? 0x74563f : 0x65635d);
  }
  ventana('frente', 5.2, 7.1, 7.05, 7.52, zt0, {vidrio: VID, marco: 0xd5d6d0, nx: 4, ny: 1, grosor: 0.05});
  ventana('frente', 1.2, 2.6, 7.05, 7.52, zt0, {vidrio: VID, marco: 0xd5d6d0, nx: 3, ny: 1, grosor: 0.05});

  // leaning corrugated sheets
  cuad([3.5, 7.75, 2.2], [4.7, 7.75, 2.2], [4.25, 8.95, 3.0], [3.3, 9.05, 3.0], 'metal', 0xb5b4ac);
  for (let i = 1; i < 6; i++) {
    const t = i / 6, a = 3.5 + 1.2 * t, b = 3.3 + 0.95 * t;
    cuad([a, 7.75, 2.18], [a + 0.05, 7.75, 2.18], [b + 0.05, 9.0 - 0.08 * t, 2.98], [b, 9.0 - 0.08 * t, 2.98], 'metal', 0x85847e);
  }
  caja(3.75, 3.81, 7.7, 8.85, 2.95, 3.01, 'metal', 0x6b6a65);

  // water tanks (octagonal)
  const tanque = (cx, cz, y0, y1, r, c, tapa) => {
    const P = [];
    for (let i = 0; i < 8; i++) {
      const t = (i + 0.5) * Math.PI / 4;
      P.push([cx + r * Math.cos(t), cz + r * Math.sin(t), cx + r * 0.55 * Math.cos(t), cz + r * 0.55 * Math.sin(t)]);
    }
    const ym = y1 - 0.18;
    for (let i = 0; i < 8; i++) {
      const p = P[i], q = P[(i + 1) % 8];
      cuad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], ym, q[1]], [p[0], ym, p[1]], 'liso', c);
      cuad([p[0], ym, p[1]], [q[0], ym, q[1]], [q[2], y1, q[3]], [p[2], y1, p[3]], 'liso', tapa);
    }
    for (let k = 0; k < 3; k++) {
      const a = P[k], b = P[k + 1], d = P[6 - k], e = P[7 - k];
      cuad([a[2], y1, a[3]], [b[2], y1, b[3]], [d[2], y1, d[3]], [e[2], y1, e[3]], 'liso', tapa);
    }
  };
  tanque(2.6, 3.4, 7.7, 9.05, 0.58, 0x2b2a29, 0x3a3937);
  tanque(5.6, 4.6, 7.7, 8.85, 0.55, 0x2b2a29, 0x3a3937);
  // brick tower with blue tank
  caja(0.35, 1.45, 6.75, 9.65, 4.8, 5.9, 'ladrillo', 0xa9714f);
  caja(0.28, 1.52, 9.65, 9.77, 4.73, 5.97, 'concreto', 0x8f8a80);
  tanque(0.9, 5.35, 9.77, 11.3, 0.58, 0x2c4d8c, 0x37599a);

  // ---------- patio and rear elevations ----------
  rejilla(0.4, 6.5, 3.5, 5.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.4, y1 - 0.2, 9.55, {vidrio: VID, marco: 0xc9cac4, nx: 2, ny: 1});
    ventana('frente', a0 + 0.35, a1 - 0.35, y0 + 0.2, y1 - 0.4, 12.5, {vidrio: VID, marco: 0xc9cac4, nx: 2, ny: 1});
  });
  ventana('fondo', 0.8, 2.6, 0.9, 2.2, 9.55, {vidrio: VID, marco: 0xc9cac4, nx: 2, ny: 1});
  pano('fondo', 4.2, 5.1, 0, 2.1, 9.57, 'metal', 0x6f7470);
  // rear facade: slim frames so they stay inside the lot
  rejilla(0.5, 8.5, 0.4, 5.8, 3, 2, (a0, a1, y0, y1) => {
    pano('fondo', a0 + 0.5, a1 - 0.5, y0 + 0.7, y1 - 0.5, 16.988, 'liso', 0xc9cac4);
    pano('fondo', a0 + 0.57, a1 - 0.57, y0 + 0.77, y1 - 0.57, 16.996, 'vidrio', VID);
  });
  // rear roof with low parapets
  techo(0.1, XR, 12.5, 16.98, 6.01, 'concreto', 0x7b7871);
  caja(0.1, XR, 6.0, 6.35, 12.5, 12.65, 'concreto', GRIS);
  caja(0.1, XR, 6.0, 6.35, 16.83, 16.98, 'concreto', GRIS);
  caja(0.1, 0.25, 6.0, 6.35, 12.65, 16.83, 'concreto', GRIS);
  caja(8.73, XR, 6.0, 6.35, 12.65, 16.83, 'concreto', GRIS);
}
