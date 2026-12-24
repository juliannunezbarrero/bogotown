export const medidas = { ancho: 8.0, fondo: 10.4, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe4e4e0, BL2 = 0xd2d2cd, NEG = 0x25272a, NEG2 = 0x17191b;
  const MAD = 0x7b4a2c, MAD2 = 0x935d39, OSC = 0x2c1a11, MET = 0xaeb2b3, VID = 0x46535a;

  // ---------- Main volume and front wall with recessed gates ----------
  caja(0, 8, 0, 6.2, 0.28, 10.4, 'liso', BL);
  caja(0, 8, 2.65, 6.2, 0, 0.28, 'liso', BL);
  caja(0, 0.55, 0, 2.65, 0, 0.28, 'liso', BL);
  caja(3.75, 5.05, 0, 2.65, 0, 0.28, 'liso', BL);
  caja(7.5, 8, 0, 2.65, 0, 0.28, 'liso', BL);

  // brick thresholds and plinths
  caja(0.55, 3.75, 0, 0.16, -0.12, 0.28, 'ladrillo', 0x7d4a3a);
  caja(5.05, 7.5, 0, 0.16, -0.12, 0.28, 'ladrillo', 0x7d4a3a);
  caja(3.75, 5.05, 0, 0.2, -0.04, 0, 'concreto', 0x8f8a83);
  caja(7.5, 8, 0, 0.2, -0.04, 0, 'concreto', 0x8f8a83);

  // ---------- Slatted wooden gates ----------
  const porton = (x0, x1, hojas) => {
    pano('frente', x0, x1, 0.16, 2.65, 0.27, 'liso', OSC);
    const w = (x1 - x0) / hojas;
    for (let i = 0; i < hojas; i++) {
      const a = x0 + i * w, b = a + w;
      caja(a + 0.01, a + 0.09, 0.16, 2.65, 0.14, 0.28, 'liso', MAD);
      caja(b - 0.09, b - 0.01, 0.16, 2.65, 0.14, 0.28, 'liso', MAD);
      const n = 12, h = 2.49 / n;
      for (let j = 0; j < n; j++) {
        const y = 0.16 + j * h;
        caja(a + 0.09, b - 0.09, y + 0.02, y + h - 0.055, 0.18, 0.28, 'liso', (i + j) % 3 === 0 ? MAD2 : MAD);
      }
    }
    caja(x0, x1, 2.57, 2.65, 0.1, 0.28, 'liso', MAD);
  };
  porton(0.55, 3.75, 4);
  porton(5.05, 7.5, 3);

  // white ventilation grille at the left foot of the facade
  caja(0.03, 0.52, 0.25, 0.95, -0.12, 0, 'metal', 0xdededa);
  pano('frente', 0.08, 0.47, 0.31, 0.89, -0.125, 'liso', 0x55595a);
  for (let i = 0; i < 4; i++) {
    caja(0.13 + i * 0.09, 0.155 + i * 0.09, 0.31, 0.89, -0.145, -0.12, 'metal', 0xdededa);
    caja(0.08, 0.47, 0.4 + i * 0.12, 0.425 + i * 0.12, -0.145, -0.12, 'metal', 0xdededa);
  }
  // meter box
  caja(0.14, 0.4, 1.55, 1.85, -0.04, 0, 'liso', 0xcfc8a8);

  // wall lettering between the gates
  aviso('frente', 3.85, 4.95, 1.95, 2.35, -0.015, 'Oveja', {fondo: BL, tinta: 0x77787a});
  aviso('frente', 3.95, 4.85, 1.72, 1.93, -0.015, 'café bar', {fondo: BL, tinta: 0x77787a});

  // ---------- Black canvas awning ----------
  inclinado(0.05, 7.95, 3.02, -1.3, 3.68, 0, 'liso', NEG);
  caja(0.05, 7.95, 2.72, 3.04, -1.34, -1.27, 'liso', NEG2);
  caja(0.05, 7.95, 3.62, 3.72, -0.08, 0, 'metal', 0x3a3c3e);
  caja(0.05, 7.95, 2.72, 2.79, -0.07, 0, 'metal', 0x3a3c3e);
  for (let i = 0; i < 6; i++) {
    const x = 0.05 + i * 1.568;
    caja(x, x + 0.06, 2.74, 2.8, -1.3, 0, 'metal', 0x4b4038);
    cuad([x + 0.03, 2.98, -1.28], [x + 0.03, 3.05, -1.28], [x + 0.03, 3.66, 0], [x + 0.03, 3.56, 0], 'metal', 0x4b4038);
  }
  aviso('frente', 3.35, 4.75, 2.76, 3.0, -1.355, 'Heineken', {fondo: NEG2, tinta: 0xf2f2f2});
  cuad([4.05, 3.11, -1.16], [4.15, 3.16, -1.06], [4.05, 3.21, -0.96], [3.95, 3.16, -1.06], 'liso', 0xc02a22);
  // lamps under the awning
  caja(1.2, 1.42, 2.5, 2.72, -0.22, 0, 'metal', 0xc9c8c2);
  caja(4.3, 4.52, 2.5, 2.72, -0.22, 0, 'metal', 0xc9c8c2);

  // ---------- Upper floor windows with security bars ----------
  const ventanal = (a, b) => {
    const y0 = 3.98, y1 = 5.55;
    ventana('frente', a, b, y0, y1, 0, {vidrio: VID, marco: 0x6d706f, grosor: 0.07, saliente: 0.06, nx: 4, ny: 1});
    caja(a, b, 5.08, 5.14, -0.07, 0, 'metal', 0xc8cac6);
    const w = (b - a) / 4;
    for (let i = 0; i < 4; i++) {
      for (let k = 1; k < 4; k++) {
        const x = a + i * w + k * w / 4;
        caja(x - 0.011, x + 0.011, y0 + 0.05, y1 - 0.05, -0.05, 0, 'metal', 0xc8cac6);
        const y = y0 + (k % 2 ? 0.38 : 0.72);
        caja(x - w / 4, x, y, y + 0.022, -0.05, 0, 'metal', 0xc8cac6);
      }
    }
    caja(a - 0.1, b + 0.1, y0 - 0.1, y0, -0.12, 0, 'liso', BL2);
  };
  ventanal(0.45, 3.35);
  ventanal(4.85, 7.55);

  // ---------- Blue arched niche with figure ----------
  caja(3.89, 4.31, 4.36, 4.42, -0.12, 0, 'liso', BL2);
  pano('frente', 3.92, 4.28, 4.42, 4.86, -0.012, 'liso', 0x22315f);
  cuad([3.92, 4.86, -0.012], [4.28, 4.86, -0.012], [4.23, 4.99, -0.012], [3.97, 4.99, -0.012], 'liso', 0x22315f);
  cuad([3.97, 4.99, -0.012], [4.23, 4.99, -0.012], [4.14, 5.06, -0.012], [4.06, 5.06, -0.012], 'liso', 0x22315f);
  caja(4.03, 4.17, 4.42, 4.72, -0.08, 0, 'liso', 0xd8c9a4);
  caja(4.06, 4.14, 4.72, 4.83, -0.07, 0, 'liso', 0xb98d68);

  // ---------- Cornice, gutter and downpipe ----------
  caja(0, 8, 5.86, 5.95, -0.12, 0, 'liso', BL2);
  caja(0, 8, 5.95, 6.14, -0.28, 0, 'liso', 0xdadad5);
  caja(0, 8, 6.14, 6.24, -0.32, 0.3, 'concreto', 0x9c9c97);
  caja(7.82, 7.93, 0.2, 5.95, -0.1, 0, 'metal', 0x4a4d4f);

  // ---------- Roof ----------
  techo(0, 8, 0.3, 10.4, 6.215, 'concreto', 0x6c6d6c);
  caja(0, 0.15, 6.2, 6.45, 0.3, 10.4, 'liso', BL2);
  caja(0.15, 8, 6.2, 6.4, 10.25, 10.4, 'liso', BL2);

  // black raised volume with its slope rising to the right
  const zf = 2.4, zb = 10.2, yb = 6.2, yt = 7.9;
  cuad([1.2, yb, zf], [8, yb, zf], [8, yt, zf], [5.2, yt, zf], 'liso', NEG);
  cuad([1.2, yb, zb], [8, yb, zb], [8, yt, zb], [5.2, yt, zb], 'liso', NEG);
  cuad([1.2, yb, zf], [5.2, yt, zf], [5.2, yt, zb], [1.2, yb, zb], 'metal', 0x34373a);
  techo(5.2, 8, zf, zb, yt, 'metal', 0x34373a);
  pano('der', zf, zb, yb, yt, 8, 'liso', NEG);
  // pale flashing along the edge
  cuad([1.2, yb, zf - 0.02], [5.2, yt - 0.03, zf - 0.02], [5.2, yt + 0.05, zf - 0.02], [1.2, yb + 0.08, zf - 0.02], 'metal', 0xc4c7c7);
  cuad([1.2, yb + 0.08, zf - 0.02], [5.2, yt + 0.05, zf - 0.02], [5.2, yt + 0.05, zf + 0.12], [1.2, yb + 0.08, zf + 0.12], 'metal', 0xc4c7c7);
  caja(5.2, 8, yt - 0.03, yt + 0.05, zf - 0.02, zf + 0.12, 'metal', 0xc4c7c7);

  // black screen wall behind, on the left
  caja(0.15, 3.0, 6.2, 7.3, 5.2, 5.4, 'liso', 0x2b2d30);
  caja(0.5, 1.6, 6.2, 6.65, 4.9, 5.2, 'metal', 0x6f7375);

  // polygonal cylinders for the tank and the ducts
  const cilindro = (cx, cz, r, y0, y1, n, mat, col) => {
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb2 = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb2], [xb, y1, zb2], [xa, y1, za], mat, col);
      if (i % 2 === 0) {
        const c = (i + 2) / n * Math.PI * 2;
        cuad([cx, y1, cz], [xa, y1, za], [xb, y1, zb2], [cx + r * Math.cos(c), y1, cz + r * Math.sin(c)], mat, col);
      }
    }
  };
  // galvanised chimney
  cilindro(2.2, 3.7, 0.19, 6.2, 7.6, 10, 'metal', MET);
  cilindro(2.2, 3.7, 0.27, 7.35, 7.5, 10, 'metal', 0xc3c6c6);
  cilindro(2.2, 3.7, 0.27, 7.6, 7.75, 10, 'metal', 0xc3c6c6);
  // dark extractor ducts
  cilindro(0.5, 3.4, 0.2, 6.2, 7.1, 8, 'metal', 0x35383b);
  cilindro(0.5, 3.4, 0.29, 7.1, 7.32, 8, 'metal', 0x2a2d30);
  cilindro(1.1, 3.6, 0.2, 6.2, 7.1, 8, 'metal', 0x35383b);
  cilindro(1.1, 3.6, 0.29, 7.1, 7.32, 8, 'metal', 0x2a2d30);

  // water tank on a black platform
  caja(5.75, 5.9, 7.9, 8.1, 3.5, 5.1, 'metal', NEG2);
  caja(7.2, 7.35, 7.9, 8.1, 3.5, 5.1, 'metal', NEG2);
  caja(5.6, 7.5, 8.1, 8.22, 3.35, 5.25, 'metal', NEG2);
  cilindro(6.55, 4.3, 0.76, 8.22, 9.0, 14, 'concreto', 0x99968d);
  cilindro(6.55, 4.3, 0.82, 9.0, 9.1, 14, 'concreto', 0xaaa79e);

  // ---------- Back facade (inferred) ----------
  ventana('fondo', 0.9, 2.9, 3.9, 5.3, 10.4, {vidrio: VID, marco: 0x6d706f, nx: 3, ny: 2});
  ventana('fondo', 5.0, 7.0, 3.9, 5.3, 10.4, {vidrio: VID, marco: 0x6d706f, nx: 3, ny: 2});
  ventana('fondo', 5.0, 7.0, 1.0, 2.3, 10.4, {vidrio: VID, marco: 0x6d706f, nx: 3, ny: 1});
  pano('fondo', 1.4, 2.4, 0, 2.15, 10.4 - 0.001 + 0.001, 'metal', 0x4a4d4f);
}
