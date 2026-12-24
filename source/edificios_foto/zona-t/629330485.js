export const medidas = { ancho: 12, fondo: 18.2, alto: 11.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2c31, HUECO = 0x111216, OSC = 0x1c1d21, ROJO = 0xc92f38, ROJO2 = 0xa8252e;
  const BLANCO = 0xf0ebe6, ROSA = 0xe9a9a6, VID = 0x35404a, GRIS = 0x55575c, ORO = 0xd9a23a;

  // flat disc on the front, made of quads
  const disco = (cx, cy, r, z, col, ry) => {
    const n = 16, R = ry || r;
    const P = i => [cx + r * Math.cos(i * 2 * Math.PI / n), cy + R * Math.sin(i * 2 * Math.PI / n), z];
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], P(i), P(i + 1), P(i + 2), 'liso', col);
  };
  const linea = (pts, z, w, col) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.sqrt(dx * dx + dy * dy);
      const nx = -dy / L * w / 2, ny = dx / L * w / 2;
      cuad([a[0] + nx, a[1] + ny, z], [b[0] + nx, b[1] + ny, z], [b[0] - nx, b[1] - ny, z], [a[0] - nx, a[1] - ny, z], 'liso', col);
    }
  };
  const medalla = (cx, cy, r, z) => {
    caja(cx - r * 0.6, cx + r * 0.6, cy - r * 0.6, cy + r * 0.6, z, z + 0.12, 'liso', ROJO2);
    disco(cx, cy, r, z - 0.01, BLANCO);
    disco(cx, cy, r * 0.84, z - 0.025, ROJO);
    disco(cx, cy - r * 0.08, r * 0.5, z - 0.04, BLANCO, r * 0.36);
    linea([[cx - r * 0.5, cy + r * 0.12], [cx, cy - r * 0.12], [cx + r * 0.5, cy + r * 0.12]], z - 0.055, r * 0.13, OSC);
  };

  // ---------- Massing ----------
  caja(0, 12, 0, 10.5, 0.8, 13, 'liso', NEGRO);
  caja(0, 12, 0, 7.2, 13, 18.2, 'concreto', 0x6a6b6d);
  caja(0, 2.2, 3.0, 11, 0, 0.8, 'liso', NEGRO);
  caja(2.2, 12, 5.65, 11, 0, 0.8, 'liso', NEGRO);
  caja(11.8, 12, 3.6, 5.65, 0, 0.8, 'liso', NEGRO);
  caja(2.2, 12, 3.0, 3.6, 0, 0.8, 'liso', OSC);
  caja(0, 0.25, 0, 3.0, 0, 0.8, 'liso', NEGRO);
  caja(11.75, 12, 0, 3.0, 0, 0.8, 'liso', NEGRO);

  // ---------- Roof ----------
  techo(0.15, 11.85, 0.8, 12.85, 10.52, 'concreto', 0x77787a);
  caja(0, 0.15, 10.5, 10.9, 0.8, 13, 'liso', NEGRO);
  caja(11.85, 12, 10.5, 10.9, 0.8, 13, 'liso', NEGRO);
  caja(0.15, 11.85, 10.5, 10.9, 12.85, 13, 'liso', NEGRO);
  techo(0.15, 11.85, 13, 18.05, 7.22, 'concreto', 0x808080);
  caja(0, 0.15, 7.2, 7.6, 13, 18.2, 'concreto', 0x6a6b6d);
  caja(11.85, 12, 7.2, 7.6, 13, 18.2, 'concreto', 0x6a6b6d);
  caja(0.15, 11.85, 7.2, 7.6, 18.05, 18.2, 'concreto', 0x6a6b6d);
  caja(7.8, 9.4, 10.5, 11.3, 8, 9.8, 'metal', 0x8b8e90);
  caja(2, 3.2, 10.5, 11.1, 6.5, 7.7, 'metal', 0x8b8e90);
  // pipe along the front parapet
  caja(2.2, 12, 11.16, 11.24, 0.2, 0.28, 'metal', 0x3a3b3e);
  for (let i = 0; i < 8; i++) {
    const x = 2.3 + i * 1.36;
    caja(x, x + 0.1, 10.95, 11.34, 0.17, 0.31, 'metal', 0x3a3b3e);
  }

  // ---------- Perforated black cladding ----------
  const perfora = (a0, a1, y0, y1) => {
    const nx = Math.round((a1 - a0) / 0.24), ny = Math.round((y1 - y0) / 0.2);
    rejilla(a0, a1, y0, y1, nx, ny, (b0, b1, c0, c1, i, j) => {
      const k = (i * 7 + j * 11 + i * j * 3) % 5;
      if (k === 0) return;
      const w = k > 2 ? 0.15 : 0.09;
      pano('frente', b0 + 0.03, b0 + 0.03 + w, c0 + 0.05, c0 + 0.13, -0.012, 'liso', k === 4 ? 0x44464c : HUECO);
    });
  };
  perfora(2.05, 11.95, 10.2, 10.95);
  perfora(2.05, 11.95, 8.95, 9.25);
  perfora(2.05, 3.35, 5.7, 8.95);
  perfora(2.05, 2.2, 3.7, 5.7);
  // panel joints on cladding
  for (const x of [4.4, 6.8, 9.2]) pano('frente', x, x + 0.03, 8.95, 11, -0.016, 'liso', HUECO);

  // ---------- Red vertical strip with medallions ----------
  caja(0.2, 2.0, 3.0, 11.1, -0.16, 0, 'liso', ROJO);
  medalla(1.1, 10.45, 0.56, -0.24);
  medalla(1.5, 8.35, 0.42, -0.24);
  medalla(0.8, 7.35, 0.42, -0.24);
  medalla(1.5, 6.3, 0.42, -0.24);
  medalla(0.85, 5.25, 0.42, -0.24);
  medalla(1.5, 4.25, 0.42, -0.24);

  // ---------- Main sign ----------
  caja(2.35, 11.85, 9.3, 10.12, -0.14, 0, 'liso', ROJO2);
  aviso('frente', 2.35, 11.85, 9.3, 10.12, -0.16, 'ICHIRAKU RAMEN CO', { fondo: ROJO, tinta: 0xfbeeea });
  medalla(1.85, 9.6, 0.5, -0.3);
  caja(1.6, 2.1, 9.35, 9.85, -0.2, 0, 'liso', ROJO2);

  // ---------- Rooftop sign ----------
  caja(5.0, 5.1, 10.9, 11.3, 0.1, 0.2, 'metal', OSC);
  caja(6.8, 6.9, 10.9, 11.3, 0.1, 0.2, 'metal', OSC);
  caja(4.7, 6.3, 11.1, 11.8, 0.05, 0.2, 'liso', OSC);
  aviso('frente', 4.7, 6.3, 11.1, 11.8, 0.03, 'Super Chivo', { fondo: 0x25221d, tinta: ORO });
  caja(6.2, 7.0, 11.2, 11.65, 0.06, 0.2, 'liso', 0x9a6a24);
  disco(6.6, 11.48, 0.62, 0.02, ORO, 0.44);
  disco(6.6, 11.42, 0.46, 0.005, 0x8a5a20, 0.1);

  // ---------- Third floor: projecting red frame ----------
  const fz = -0.65;
  caja(3.4, 9.0, 8.4, 8.95, fz, 0, 'liso', ROJO);
  caja(3.4, 9.0, 5.6, 6.25, fz, 0, 'liso', ROJO);
  caja(3.4, 4.0, 6.25, 8.4, fz, 0, 'liso', ROJO);
  caja(8.4, 9.0, 6.25, 8.4, fz, 0, 'liso', ROJO);
  ventana('frente', 4.0, 8.4, 6.25, 8.4, -0.02, { vidrio: 0x4a434f, marco: OSC, grosor: 0.09, nx: 3 });
  for (let i = 0; i < 6; i++) caja(4.0, 8.4, 6.3 + i * 0.11, 6.35 + i * 0.11, -0.2, -0.15, 'metal', OSC);
  for (const x of [4.0, 5.45, 6.9, 8.34]) caja(x, x + 0.06, 6.25, 6.95, -0.2, 0, 'metal', OSC);
  medalla(6.2, 7.3, 0.66, -0.26);
  caja(6.0, 6.4, 7.0, 7.6, -0.2, 0, 'liso', ROJO2);

  // Third floor right: slatted window
  ventana('frente', 9.15, 11.85, 5.8, 8.75, -0.01, { vidrio: VID, marco: OSC, grosor: 0.1, nx: 3, ny: 2 });
  for (let i = 0; i < 15; i++) caja(9.15, 11.85, 5.9 + i * 0.19, 5.95 + i * 0.19, -0.13, -0.08, 'metal', 0x25262a);
  for (const x of [9.15, 10.48, 11.79]) caja(x, x + 0.06, 5.8, 8.75, -0.13, 0, 'metal', 0x25262a);

  // ---------- Second floor: recessed glazing and balcony ----------
  rejilla(2.3, 11.75, 3.62, 5.6, 6, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.78, { vidrio: i % 2 ? 0x3d4a52 : VID, marco: OSC, grosor: 0.09, nx: 2 });
  });
  for (const x of [5.4, 8.55]) caja(x, x + 0.14, 3.6, 5.65, 0.05, 0.2, 'metal', OSC);
  for (let i = 0; i < 8; i++) caja(2.2, 11.8, 3.7 + i * 0.13, 3.735 + i * 0.13, 0.02, 0.06, 'metal', 0x17181b);
  for (let i = 0; i <= 8; i++) {
    const x = 2.2 + i * 1.194;
    caja(x, x + 0.05, 3.6, 4.7, 0.02, 0.07, 'metal', 0x17181b);
  }
  caja(2.2, 11.8, 4.66, 4.72, 0, 0.09, 'metal', 0x17181b);

  // ---------- Striped awning ----------
  const N = 30, w = 12 / N;
  for (let i = 0; i < N; i++) {
    const c = i % 2 ? BLANCO : 0xd23a3c, a = i * w, b = a + w;
    cuad([a, 2.7, -1.42], [b, 2.7, -1.42], [b, 3.55, -0.01], [a, 3.55, -0.01], 'liso', c);
    cuad([a, 2.27, -1.42], [b, 2.27, -1.42], [b, 2.7, -1.42], [a, 2.7, -1.42], 'liso', c);
  }
  for (const x of [0.005, 11.995])
    cuad([x, 2.27, -1.42], [x, 2.7, -1.42], [x, 3.55, 0], [x, 3.05, 0], 'liso', 0xd23a3c);
  caja(0.02, 11.98, 2.6, 2.67, -1.4, -1.33, 'metal', OSC);
  for (const x of [0.05, 3.2, 6.6, 9.55]) {
    caja(x, x + 0.07, 0, 2.65, -1.39, -1.32, 'metal', OSC);
    cuad([x, 2.6, -1.36], [x + 0.06, 2.6, -1.36], [x + 0.06, 3.45, -0.01], [x, 3.45, -0.01], 'metal', OSC);
  }

  // ---------- Ground floor: recessed shopfront ----------
  rejilla(0.3, 9.6, 0.5, 2.9, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.78, { vidrio: 0x2c2f33, marco: OSC, grosor: 0.1, nx: 2 });
  });
  ventana('frente', 9.85, 11.65, 0.05, 2.75, 0.78, { vidrio: 0x4a3a33, marco: 0x5c2a24, grosor: 0.12, nx: 2 });

  // Terrace enclosure: dark panels, hedge and glass posts
  caja(0.05, 9.65, 0, 0.62, -1.32, -1.22, 'metal', 0x4b5052);
  caja(0.08, 9.6, 0, 1.68, -1.2, -0.9, 'liso', 0x4c5f3b);
  rejilla(0.12, 9.58, 0.62, 1.68, 48, 6, (a0, a1, y0, y1, i, j) => {
    const k = (i * 5 + j * 7 + i * j) % 6;
    if (k < 1) return;
    const c = [0x3c4e30, 0x3c4e30, 0x5f7548, 0x708557, 0x465a36, 0x82936a][k];
    pano('frente', a0 + 0.02, a1 - 0.03, y0 + 0.02, y1 - 0.03, -1.215, 'liso', c);
  });
  // uneven foliage over the panels
  for (let i = 0; i < 32; i++) {
    const x = 0.12 + i * 0.295, h = 0.08 + ((i * 7) % 5) * 0.05;
    caja(x, x + 0.23, 1.66, 1.7 + h, -1.17, -0.95, 'liso', i % 3 ? 0x54693f : 0x6b8050);
    const d = 0.1 + ((i * 11) % 6) * 0.05;
    pano('frente', x, x + 0.17, 0.62 - d, 0.63, -1.33, 'liso', i % 2 ? 0x54693f : 0x435636);
  }
  for (let i = 0; i <= 8; i++) {
    const x = 0.05 + i * 1.194;
    caja(x, x + 0.045, 0, 1.85, -1.35, -1.2, 'metal', 0x2a2d2f);
  }
  caja(0.05, 9.65, 1.83, 1.87, -1.33, -1.28, 'metal', 0x2a2d2f);
  // terrace sides
  caja(0, 0.06, 0, 2.1, -1.32, 0.0, 'metal', 0x393c40);
  caja(9.6, 9.66, 0, 1.7, -1.32, 0.8, 'metal', 0x393c40);
  // white line-art animal logo on the enclosure
  linea([[7.3, 0.95], [7.35, 1.3], [7.65, 1.55], [8.05, 1.6], [8.4, 1.42], [8.6, 1.15], [8.5, 0.95],
    [8.3, 0.95], [8.2, 1.12], [7.85, 1.1], [7.75, 0.92], [7.55, 0.92], [7.5, 1.08], [7.3, 0.95]], -1.36, 0.035, BLANCO);
  linea([[8.2, 1.52], [8.3, 1.7], [8.4, 1.42]], -1.36, 0.035, BLANCO);

  // ---------- Torii entrance ----------
  for (const x of [9.95, 11.5]) {
    caja(x, x + 0.17, 0, 2.95, -1.5, -1.33, 'liso', 0xb5473a);
    caja(x - 0.06, x + 0.23, 0, 0.62, -1.5, -1.24, 'liso', 0x1b1b1d);
  }
  caja(9.75, 11.9, 2.42, 2.55, -1.49, -1.35, 'liso', 0xb5473a);
  caja(9.6, 12, 2.88, 3.02, -1.5, -1.3, 'liso', 0xb5473a);
  caja(9.55, 12, 3.02, 3.08, -1.5, -1.26, 'liso', 0x3a2422);
  caja(10.5, 11.12, 2.3, 2.9, -1.45, -1.35, 'liso', ROJO2);
  disco(10.81, 2.62, 0.38, -1.46, BLANCO);
  disco(10.81, 2.62, 0.32, -1.475, ROJO);
  disco(10.81, 2.6, 0.19, -1.49, BLANCO, 0.13);

  // ---------- Side party walls ----------
  for (const s of [['izq', -0], ['der', 12]]) {
    const p = s[0] === 'izq' ? 0.0 : 12.0;
    for (let i = 1; i < 6; i++) pano(s[0], 0.8 + i * 2, 0.84 + i * 2, 0.1, 10.8, p, 'liso', HUECO);
    for (const y of [3.3, 5.65, 8.95]) pano(s[0], 0.8, 13, y, y + 0.05, p, 'liso', 0x3c3d42);
  }

  // ---------- Back ----------
  for (let f = 0; f < 2; f++) {
    rejilla(0.8, 11.2, 0.9 + f * 3.4, 2.7 + f * 3.4, 4, 1, (a0, a1, y0, y1, i) => {
      if (f === 0 && i === 1) {
        caja(a0 + 0.5, a1 - 0.5, 0, 2.3, 18.12, 18.2, 'metal', GRIS);
        pano('fondo', a0 + 0.55, a1 - 0.55, 0.05, 2.25, 18.2, 'metal', 0x3d4044);
      } else {
        ventana('fondo', a0 + 0.35, a1 - 0.35, y0, y1, 18.13, { vidrio: VID, marco: OSC, nx: 2 });
      }
    });
  }
  rejilla(0.8, 11.2, 8.1, 9.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0, y1, 13.01, { vidrio: VID, marco: OSC, nx: 2 });
  });
}
