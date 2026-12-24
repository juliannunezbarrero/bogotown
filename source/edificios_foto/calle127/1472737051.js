export const medidas = { ancho: 13.1, fondo: 27.2, alto: 8.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb4b5b6, GRIS = 0x9b9c9c, FASCIA = 0xa3a29e, OSC = 0x25262a, NEGRO = 0x1b1c20;
  const VID = 0x1c2228, ALU = 0x8f9396, AZUL = 0x2a78b4, W = 13.0;

  // ---------- front volume: upper storey ----------
  caja(0, W, 2.5, 5.85, 0.2, 8.8, 'liso', MURO);
  // ground floor: garage on the left, shutter in the middle, workshop on the right
  caja(0, W, 0, 2.5, 5, 8.8, 'liso', 0x55585c);
  caja(0, 0.3, 0, 2.5, 0, 5, 'liso', MURO);
  caja(4.6, 5.1, 0, 2.5, 0, 5, 'liso', MURO);
  caja(5.1, 7.7, 0, 2.5, 0.2, 5, 'liso', GRIS);
  caja(7.7, 9.1, 0, 2.5, 0.05, 5, 'liso', MURO);
  caja(12.6, W, 0, 2.5, 0, 5, 'liso', 0xc4c5c5);
  // floors
  caja(0.3, 4.6, 0, 0.04, 0, 5, 'liso', 0x3f74b5);
  caja(9.1, 12.6, 0, 0.04, 0, 5, 'concreto', 0xa7a7a3);
  // garage interior
  pano('frente', 0.3, 4.6, 0.04, 2.5, 4.98, 'liso', 0x34373c);
  pano('frente', 2.6, 4.2, 0.04, 2.1, 4.95, 'metal', 0x4b5056);
  caja(0.3, 0.36, 1.1, 2.1, 0.7, 2.3, 'liso', 0x2b2e33);
  // workshop interior
  pano('frente', 9.1, 12.6, 0.04, 2.5, 4.98, 'liso', 0x2b2c30);
  ventana('frente', 9.5, 10.8, 0.9, 2.1, 4.96, {vidrio: 0x3a4249, marco: 0x8b8f92, nx: 2});
  caja(11.3, 12.3, 0.04, 2.1, 4.88, 5, 'liso', 0x8c2338);
  // open folding gate and frame
  caja(9.1, 9.17, 0, 2.5, 0, 0.12, 'metal', OSC);
  caja(12.5, 12.6, 0, 2.5, 0, 0.12, 'metal', OSC);
  caja(12.42, 12.5, 0.04, 2.35, 0.05, 1.1, 'metal', NEGRO);

  // roller shutter
  caja(5.1, 7.7, 2.36, 2.5, 0.05, 0.2, 'metal', 0x777c83);
  for (let i = 0; i < 15; i++) {
    const y = 0.05 + i * 0.153;
    caja(5.18, 6.37, y, y + 0.115, 0.13, 0.2, 'metal', 0x9196a0);
    caja(6.43, 7.62, y, y + 0.115, 0.13, 0.2, 'metal', 0x9196a0);
  }
  caja(6.36, 6.44, 0, 2.36, 0.1, 0.2, 'metal', 0x70757c);
  caja(5.1, 5.18, 0, 2.36, 0.08, 0.2, 'metal', 0x70757c);
  caja(7.62, 7.7, 0, 2.36, 0.08, 0.2, 'metal', 0x70757c);

  // pink poster and small notices
  caja(8.13, 9.05, 0.15, 2.42, 0, 0.05, 'liso', 0xe6e3e6);
  aviso('frente', 8.18, 9.0, 1.98, 2.36, -0.02, 'Mantenimiento', {fondo: 0xc92a68, tinta: 0xffffff});
  pano('frente', 8.18, 9.0, 1.25, 1.93, -0.01, 'liso', 0xe88db0);
  pano('frente', 8.3, 8.75, 1.4, 1.75, -0.02, 'liso', 0xc92a68);
  pano('frente', 7.8, 8.02, 2.12, 2.36, 0.03, 'liso', 0xd9bd3c);
  pano('frente', 12.68, 12.92, 1.2, 2.2, -0.01, 'liso', 0x3a3b40);

  // ---------- facade relief, second storey ----------
  caja(0, W, 2.5, 3.78, 0, 0.2, 'liso', MURO);
  caja(0, W, 5.16, 5.35, 0, 0.2, 'liso', GRIS);
  const pil = [[0, 0.45], [4.75, 5.2], [7.8, 8.2], [12.65, W]];
  for (const [a, b] of pil) caja(a, b, 3.78, 5.16, 0, 0.2, 'liso', MURO);
  const vo = {vidrio: VID, marco: ALU, grosor: 0.07, saliente: 0.07};
  ventana('frente', 0.45, 2.55, 3.8, 5.15, 0.2, vo);
  ventana('frente', 2.65, 4.75, 3.8, 5.15, 0.2, vo);
  caja(2.53, 2.67, 3.78, 5.16, 0.08, 0.2, 'metal', 0xb2b5b7);
  ventana('frente', 5.2, 7.8, 3.8, 5.15, 0.2, vo);
  caja(7.52, 7.58, 3.8, 5.15, 0.1, 0.2, 'metal', ALU);
  ventana('frente', 8.2, 10.78, 3.8, 5.15, 0.2, vo);
  ventana('frente', 10.88, 12.65, 3.8, 5.15, 0.2, vo);
  caja(8.4, 8.46, 3.8, 5.15, 0.1, 0.2, 'metal', ALU);
  caja(10.76, 10.9, 3.78, 5.16, 0.08, 0.2, 'metal', 0xb2b5b7);
  caja(0.35, 4.85, 3.72, 3.8, -0.05, 0.1, 'liso', 0xc1c2c2);

  // concrete eave
  caja(0, W, 5.33, 5.85, -0.5, 0.2, 'concreto', FASCIA);
  caja(0, W, 5.79, 5.87, -0.54, -0.4, 'concreto', 0x8b8984);

  // security cameras, lamp and downpipe
  for (const x of [0.2, 4.95, 12.8]) {
    caja(x - 0.05, x + 0.05, 4.78, 4.88, -0.2, 0, 'liso', 0xe8e8e8);
  }
  caja(4.85, 5.05, 3.85, 3.95, -0.16, 0, 'liso', 0xe0e0e0);
  caja(4.72, 4.8, 4.0, 4.3, -0.03, 0, 'liso', NEGRO);
  caja(12.88, 12.96, 3.8, 5.33, -0.08, 0, 'metal', 0x8c8f90);

  // ---------- Technics Autos sign ----------
  caja(5.0, W, 2.5, 3.78, -0.12, 0, 'liso', OSC);
  const T = {fondo: OSC, tinta: 0xffffff};
  aviso('frente', 7.35, 10.2, 3.12, 3.7, -0.14, 'Technics', T);
  aviso('frente', 8.2, 10.2, 2.58, 3.12, -0.14, 'Autos', T);
  aviso('frente', 11.2, 12.5, 3.48, 3.71, -0.14, 'Polarizado', T);
  aviso('frente', 10.5, 12.5, 3.21, 3.44, -0.14, 'Película de seguridad', T);
  aviso('frente', 10.4, 12.5, 2.91, 3.14, -0.14, 'PPF (Paint Protection Film)', T);
  aviso('frente', 10.5, 12.3, 2.62, 2.85, -0.14, 'Protección de pintura', T);
  pano('frente', 12.5, 12.75, 2.62, 2.87, -0.14, 'liso', 0xd8b83c);

  // filled ellipse facing the street
  const elipse = (cx, cy, rx, ry, z, mat, col) => {
    const n = 32;
    for (let i = 0; i < n; i += 2) {
      const p = k => {
        const t = k * 2 * Math.PI / n;
        return [cx + rx * Math.cos(t), cy + ry * Math.sin(t), z];
      };
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), mat, col);
    }
  };
  const canto = (cx, cy, rx, ry, z0, z1, col) => {
    const n = 32;
    for (let i = 0; i < n; i++) {
      const t = i * 2 * Math.PI / n, u = (i + 1) * 2 * Math.PI / n;
      const xa = cx + rx * Math.cos(t), ya = cy + ry * Math.sin(t);
      const xb = cx + rx * Math.cos(u), yb = cy + ry * Math.sin(u);
      cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'metal', col);
    }
  };
  elipse(6.2, 3.14, 0.47, 0.47, -0.14, 'liso', 0xd98aa9);
  cuad([6.02, 3.46, -0.16], [6.2, 3.46, -0.16], [6.42, 3.14, -0.16], [6.24, 3.14, -0.16], 'liso', 0xffffff);
  cuad([6.24, 3.14, -0.16], [6.42, 3.14, -0.16], [6.2, 2.82, -0.16], [6.02, 2.82, -0.16], 'liso', 0xffffff);

  // small Alistcar oval
  canto(2.2, 3.12, 0.88, 0.36, -0.12, 0, 0xc3c8cc);
  elipse(2.2, 3.12, 0.88, 0.36, -0.12, 'liso', 0xd5dade);
  elipse(2.2, 3.12, 0.82, 0.31, -0.135, 'liso', AZUL);
  aviso('frente', 1.6, 2.8, 2.95, 3.29, -0.15, 'Alistcar', {fondo: AZUL, tinta: 0xffffff});

  // ---------- tiled gable roof ----------
  const ZE = -0.42, ZR = 4.2, YE = 5.85, YR = 8.17, ZB = 8.8;
  const yRoof = z => YE + (YR - YE) * (z - ZE) / (ZR - ZE);
  const tonos = [0x9a6a55, 0x8b5c4b, 0xa4745d, 0x7f5a4d, 0x94705f, 0x86675a];
  const nr = 50, dx = W / nr, filas = 4;
  for (let j = 0; j < filas; j++) {
    const za = ZE + (ZR - ZE) * j / filas, zb = ZE + (ZR - ZE) * (j + 1) / filas;
    const ya = yRoof(za) + 0.03, yb = yRoof(zb);
    for (let i = 0; i < nr; i++) {
      const x0 = i * dx, xm = x0 + dx / 2, x1 = x0 + dx;
      let c = tonos[(i * 7 + j * 5 + ((i * i) % 11)) % tonos.length];
      if (j === 2 && i >= 41 && i <= 45) c = 0xb9b199;
      cuad([x0, ya, za], [xm, ya + 0.07, za], [xm, yb + 0.07, zb], [x0, yb, zb], 'liso', c);
      cuad([xm, ya + 0.07, za], [x1, ya, za], [x1, yb, zb], [xm, yb + 0.07, zb], 'liso', c);
    }
  }
  for (let i = 0; i < 26; i++) {
    inclinado(i * 0.5, (i + 1) * 0.5, YR, ZR, YE, ZB, 'liso', tonos[(i * 5 + (i % 4)) % tonos.length]);
  }
  caja(0, W, 8.08, 8.27, 4.08, 4.32, 'liso', 0x8a6354);
  for (const x of [0.01, W - 0.01]) {
    cuad([x, YE, ZE], [x, YR, ZR], [x, YE, ZB], [x, YE, ZR], 'liso', GRIS);
  }

  // ---------- dormer ----------
  caja(2.2, 10.1, 5.9, 7.52, 1.5, 3.4, 'liso', GRIS);
  caja(1.9, 10.4, 7.5, 8.0, 1.0, 3.8, 'concreto', FASCIA);
  const vd = {vidrio: 0x2a333b, marco: 0x7f8488, grosor: 0.05, nx: 2};
  ventana('frente', 2.45, 4.25, 6.9, 7.48, 1.5, vd);
  ventana('frente', 4.35, 6.1, 6.9, 7.48, 1.5, vd);
  ventana('frente', 6.2, 7.95, 6.9, 7.48, 1.5, vd);
  ventana('frente', 8.05, 9.85, 6.9, 7.48, 1.5, vd);
  // sloping cheeks at both ends
  cuad([1.9, 7.5, 1.02], [2.2, 7.5, 1.02], [2.45, 6.86, 1.48], [2.2, 6.8, 1.48], 'liso', GRIS);
  cuad([10.4, 7.5, 1.02], [10.1, 7.5, 1.02], [9.85, 6.86, 1.48], [10.1, 6.8, 1.48], 'liso', GRIS);

  // large rooftop oval
  canto(6.1, 7.56, 1.9, 0.73, 0.8, 1.02, 0xb9bfc4);
  elipse(6.1, 7.56, 1.9, 0.73, 1.02, 'metal', 0x8f979d);
  elipse(6.1, 7.56, 1.9, 0.73, 0.8, 'liso', 0xd5dade);
  elipse(6.1, 7.56, 1.81, 0.66, 0.78, 'liso', AZUL);
  aviso('frente', 4.75, 7.45, 7.24, 7.88, 0.75, 'Alistcar', {fondo: AZUL, tinta: 0xffffff});
  const gotas = [[-1.45, 0.12], [-1.2, -0.3], [-0.7, -0.47], [-0.1, -0.53], [0.6, -0.47], [1.15, -0.32], [1.5, 0.08], [1.1, 0.41], [0.4, 0.51], [-0.4, 0.5], [-1.0, 0.42]];
  for (const [gx, gy] of gotas) {
    pano('frente', 6.1 + gx - 0.04, 6.1 + gx + 0.04, 7.56 + gy - 0.04, 7.56 + gy + 0.04, 0.76, 'liso', 0x8cc7e6);
  }

  // ---------- rear volumes around the courtyard ----------
  const H = 5.4;
  caja(0, W, 0, H, 8.8, 19.5, 'liso', 0xaaaBaa);
  caja(0, 2.7, 0, H, 19.5, 27.0, 'liso', 0xaaabaa);
  caja(7.6, W, 0, H, 19.5, 27.0, 'liso', 0xaaabaa);
  techo(0.15, W - 0.15, 8.8, 19.4, H + 0.02, 'concreto', 0x80807d);
  techo(0.15, 2.55, 19.4, 26.85, H + 0.02, 'concreto', 0x80807d);
  techo(7.75, W - 0.15, 19.4, 26.85, H + 0.02, 'concreto', 0x80807d);
  // parapets
  const PY = H + 0.35, PC = 0x999a98;
  caja(0, 0.15, H, PY, 8.8, 27.0, 'liso', PC);
  caja(W - 0.15, W, H, PY, 8.8, 27.0, 'liso', PC);
  caja(0.15, 2.55, H, PY, 26.85, 27.0, 'liso', PC);
  caja(7.75, W - 0.15, H, PY, 26.85, 27.0, 'liso', PC);
  caja(2.55, 2.7, H, PY, 19.5, 27.0, 'liso', PC);
  caja(7.6, 7.75, H, PY, 19.5, 27.0, 'liso', PC);
  caja(2.55, 7.75, H, PY, 19.35, 19.5, 'liso', PC);
  // skylights and roof equipment
  for (const z of [11, 14]) {
    caja(3, 5.5, H, H + 0.25, z, z + 1.2, 'metal', ALU);
    techo(3.08, 5.42, z + 0.08, z + 1.12, H + 0.27, 'vidrio', 0x5c7480);
  }
  caja(9.6, 11.2, H, H + 1.2, 15, 16.6, 'liso', 0x8d8f8f);

  // rear and courtyard windows
  const vb = {vidrio: 0x36434c, marco: 0xa5a8aa, nx: 2};
  ventana('fondo', 0.6, 2.1, 3.7, 4.9, 27.0, vb);
  ventana('fondo', 8.2, 10.0, 3.7, 4.9, 27.0, vb);
  ventana('fondo', 10.7, 12.5, 3.7, 4.9, 27.0, vb);
  ventana('fondo', 8.2, 10.0, 1.0, 2.2, 27.0, vb);
  pano('fondo', 11.0, 12.0, 0, 2.2, 27.02, 'metal', 0x5b6065);
  pano('fondo', 0.8, 1.8, 0, 2.2, 27.02, 'metal', 0x5b6065);
  ventana('fondo', 3.2, 4.9, 3.7, 4.9, 19.5, vb);
  ventana('fondo', 5.4, 7.1, 3.7, 4.9, 19.5, vb);
  ventana('fondo', 3.2, 4.9, 1.0, 2.2, 19.5, vb);
  pano('fondo', 5.7, 6.7, 0, 2.2, 19.52, 'metal', 0x5b6065);
  for (const z of [20.6, 23.8]) {
    ventana('der', z, z + 1.7, 3.7, 4.9, 2.7, vb);
    ventana('izq', z, z + 1.7, 3.7, 4.9, 7.6, vb);
    ventana('izq', z, z + 1.7, 1.0, 2.2, 7.6, vb);
  }
}
