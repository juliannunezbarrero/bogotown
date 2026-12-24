export const medidas = { ancho: 11.5, fondo: 19.4, alto: 9.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.5, D = 19.4, S = 3.0, XR = 5.7;
  const NEGRO = 0x1d1d20, OCRE = 0x94866c, BLANCO = 0xd2d1ca, GRIS = 0x85827b;
  const OSCURO = 0x2b2b2e, CHAPA = 0x55575a, REJA = 0xc9c6bb;

  // ---------- Main volumes ----------
  caja(0, W, 0, 5.8, S, D, 'concreto', OCRE);
  caja(0, XR, 0, 2.95, 0, S, 'liso', NEGRO);          // projecting ground floor, shutters
  caja(XR, W, 0, 2.95, 0.7, S, 'liso', 0x19191b);     // recessed restaurant front
  caja(XR, W, 2.6, 2.95, 0, 0.7, 'liso', NEGRO);      // restaurant lintel
  caja(XR, XR + 0.15, 0, 2.6, 0, 0.7, 'liso', NEGRO);
  caja(W - 0.25, W, 0, 2.6, 0, 0.7, 'liso', NEGRO);
  caja(XR, W, 0, 0.08, 0, 0.7, 'concreto', 0x77726a);

  // ---------- Lean-to roof above the shutters ----------
  inclinado(0, XR, 3.0, -0.5, 3.95, S, 'metal', CHAPA);
  cuad([0, 2.93, -0.5], [XR, 2.93, -0.5], [XR, 2.93, 0.02], [0, 2.93, 0.02], 'metal', 0x37383a);
  pano('frente', 0, XR, 2.88, 3.03, -0.5, 'metal', 0x3e3f42);
  cuad([0, 2.93, -0.5], [0, 3.0, -0.5], [0, 3.95, S], [0, 2.93, S], 'liso', 0x4a4844);
  for (let i = 1; i < 12; i++) {
    const x = i * XR / 12;
    cuad([x - 0.03, 3.03, -0.5], [x + 0.03, 3.03, -0.5], [x + 0.03, 3.98, S], [x - 0.03, 3.98, S], 'metal', 0x6a6c6e);
  }

  // ---------- Black restaurant awning ----------
  const AZ = -1.2;
  inclinado(XR, W, 3.0, AZ, 4.2, S, 'liso', 0x17171a);
  cuad([XR, 2.94, AZ], [W, 2.94, AZ], [W, 2.94, 0.02], [XR, 2.94, 0.02], 'liso', 0x111113);
  pano('frente', XR, W, 2.68, 3.02, AZ, 'liso', 0x141416);
  for (const x of [XR, W]) {
    cuad([x, 2.94, AZ], [x, 3.0, AZ], [x, 4.2, S], [x, 2.94, S], 'liso', 0x151518);
  }
  for (let i = 1; i < 5; i++) {
    const x = XR + i * (W - XR) / 5;
    cuad([x - 0.02, 3.02, AZ], [x + 0.02, 3.02, AZ], [x + 0.02, 4.22, S], [x - 0.02, 4.22, S], 'liso', 0x2c2c30);
  }
  aviso('frente', 7.3, 9.7, 2.72, 2.98, AZ - 0.02, 'EL RESTAURANTE', {fondo: 0x141416, tinta: 0xe9e6dc});

  // ---------- Roller shutters ----------
  const cortina = (a0, a1) => {
    pano('frente', a0, a1, 0.08, 2.7, -0.02, 'metal', 0x29292c);
    for (let i = 0; i < 15; i++) {
      const y = 0.15 + i * 0.17;
      pano('frente', a0, a1, y, y + 0.025, -0.03, 'metal', 0x454549);
    }
    caja(a0 - 0.06, a0, 0, 2.75, -0.06, 0.02, 'metal', 0x38383b);
    caja(a1, a1 + 0.06, 0, 2.75, -0.06, 0.02, 'metal', 0x38383b);
    caja(a0 - 0.06, a1 + 0.06, 2.7, 2.85, -0.08, 0.02, 'metal', 0x303033);
  };
  cortina(0.2, 3.2);
  cortina(3.4, 5.5);

  // Graffiti: rounded silver letters with black strokes
  const letra = (cx, cy, rx, ry, k) => {
    const forma = (e, z, col) => {
      const p = [];
      for (let i = 0; i < 8; i++) {
        const t = (i + 0.5) * Math.PI / 4;
        const r = 1 + 0.13 * Math.sin(i * 2.4 + k * 1.7);
        p.push([cx + (rx + e) * r * Math.cos(t), cy + (ry + e) * r * Math.sin(t), z]);
      }
      cuad(p[0], p[1], p[2], p[3], 'liso', col);
      cuad(p[0], p[3], p[4], p[7], 'liso', col);
      cuad(p[4], p[5], p[6], p[7], 'liso', col);
    };
    forma(0.06, -0.04 - k * 0.003, 0x0c0c0e);
    forma(0, -0.0415 - k * 0.003, 0xc6c8ca);
    const z = -0.043 - k * 0.003, s = k % 2 ? 1 : -1;
    cuad([cx - rx * 0.4, cy + s * ry * 0.45, z], [cx - rx * 0.25, cy + s * ry * 0.5, z],
         [cx + rx * 0.35, cy - s * ry * 0.4, z], [cx + rx * 0.2, cy - s * ry * 0.45, z], 'liso', 0x17171a);
    cuad([cx - rx * 0.1, cy + ry * 0.55, z], [cx + rx * 0.45, cy + ry * 0.5, z],
         [cx + rx * 0.45, cy + ry * 0.4, z], [cx - rx * 0.1, cy + ry * 0.45, z], 'liso', 0x17171a);
  };
  for (let i = 0; i < 5; i++) letra(0.62 + i * 0.54, 1.75 + (i % 2 ? 0.1 : -0.06), 0.31, 0.62, i);
  for (let i = 0; i < 4; i++) letra(3.82 + i * 0.42, 1.35 + (i % 2 ? 0.1 : -0.05), 0.27, 0.65, i);

  // ---------- Restaurant front ----------
  ventana('frente', 5.95, 7.15, 0.15, 2.45, 0.7, {vidrio: 0x39434a, marco: 0x2a2a2d, nx: 2, ny: 2});
  ventana('frente', 7.35, 9.15, 0.1, 2.5, 0.7, {vidrio: 0x1c2226, marco: 0x111113, nx: 2, ny: 1});
  ventana('frente', 9.4, 11.15, 0.75, 2.5, 0.7, {vidrio: 0x343d42, marco: 0x111113, nx: 4, ny: 3});
  pano('frente', 9.4, 11.15, 0.1, 0.7, 0.68, 'liso', 0x2c2927);
  caja(9.2, 9.35, 0, 2.6, 0.1, 0.7, 'liso', NEGRO);
  // drinks cabinet by the left jamb
  caja(6.0, 6.65, 0.08, 1.95, 0.2, 0.7, 'liso', 0x8f2c26);
  pano('frente', 6.06, 6.59, 0.3, 1.6, 0.18, 'vidrio', 0x7d8c90);
  for (let i = 1; i < 4; i++) pano('frente', 6.06, 6.59, 0.3 + i * 0.32, 0.33 + i * 0.32, 0.17, 'liso', 0xd8d5cc);
  aviso('frente', 5.95, 7.15, 2.25, 2.55, 0.62, 'Restaurante', {fondo: 0x1b1b1d, tinta: 0xe0ddd4});

  // ---------- Second floor, set back ----------
  // left half: ochre piers and tall barred windows
  caja(0, 0.35, 3.9, 5.8, S - 0.12, S, 'ladrillo', 0x9a8056);
  caja(2.95, 3.2, 3.9, 5.8, S - 0.12, S, 'concreto', 0x9b8d72);
  caja(5.55, 5.85, 3.9, 5.8, S - 0.12, S, 'concreto', 0x9b8d72);
  const reja = (a0, a1) => {
    ventana('frente', a0, a1, 4.15, 5.7, S, {vidrio: 0x777b78, marco: 0x4b4640, nx: 4, ny: 1});
    const n = 12;
    for (let i = 1; i < n; i++) {
      const x = a0 + i * (a1 - a0) / n;
      caja(x - 0.018, x + 0.018, 4.15, 5.7, S - 0.09, S + 0.01, 'metal', i % 3 === 0 ? 0x5c554b : REJA);
    }
    caja(a0, a1, 4.85, 4.89, S - 0.1, S + 0.01, 'metal', 0x6b645a);
  };
  reja(0.45, 2.88);
  reja(3.28, 5.48);
  // right half: dark wall with a high window strip
  pano('frente', 5.85, W, 4.1, 5.8, S - 0.02, 'liso', OSCURO);
  rejilla(6.05, 11.2, 4.85, 5.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, S - 0.02, {vidrio: 0x59636a, marco: 0x171719, nx: 3, ny: 1});
  }, {margenX: 0.06, margenY: 0});
  caja(5.85, W, 4.7, 4.8, S - 0.14, S, 'concreto', 0x55524d);
  caja(W - 0.2, W, 4.1, 5.8, S - 0.12, S, 'concreto', 0x8a867d);

  // ---------- Terrace slab and white balustrade ----------
  caja(0, W, 5.75, 6.08, 2.35, D, 'concreto', 0xbdbbb3);
  caja(0, W, 6.08, 6.18, 2.42, 2.66, 'liso', BLANCO);
  caja(0, W, 6.86, 7.0, 2.4, 2.68, 'liso', BLANCO);
  for (let i = 0; i <= 5; i++) {
    const x = i * (W - 0.24) / 5;
    caja(x, x + 0.24, 6.08, 7.04, 2.38, 2.7, 'liso', 0xc8c7c0);
  }
  for (let b = 0; b < 5; b++) {
    const paso = (W - 0.24) / 5, x0 = b * paso + 0.24, w = paso - 0.24;
    for (let i = 0; i < 9; i++) {
      const x = x0 + (i + 0.5) * w / 9;
      caja(x - 0.055, x + 0.055, 6.18, 6.86, 2.48, 2.6, 'liso', BLANCO);
    }
  }
  techo(0.15, W - 0.15, 2.7, D - 0.15, 6.09, 'concreto', 0x8b8780);
  // side and rear parapets
  caja(W - 0.15, W, 6.08, 7.0, 2.68, D, 'concreto', GRIS);
  caja(0, 0.15, 6.08, 7.4, 2.68, 9.5, 'ladrillo', 0x8f6a50);
  caja(6.9, W, 6.08, 7.0, D - 0.15, D, 'concreto', GRIS);

  // ---------- Terrace room and sloping shed roof ----------
  const XT = 6.9, ZF = 2.9;
  const hy = x => 9.28 - 0.8 * x / XT;
  caja(0, 6.6, 6.08, 8.42, 9.0, D, 'concreto', 0x7d7469);
  cuad([0, 8.42, 9.0], [6.6, 8.42, 9.0], [6.6, hy(6.6), 9.0], [0, hy(0), 9.0], 'liso', 0x4b4540);
  cuad([0, 8.42, D], [6.6, 8.42, D], [6.6, hy(6.6), D], [0, hy(0), D], 'concreto', 0x7d7469);
  cuad([0, 8.42, 9.0], [0, hy(0), 9.0], [0, hy(0), D], [0, 8.42, D], 'concreto', 0x7d7469);
  // roof: top, underside and edges
  const t = 0.12;
  cuad([0, hy(0) + t, ZF], [XT, hy(XT) + t, ZF], [XT, hy(XT) + t, D], [0, hy(0) + t, D], 'metal', 0x4b4d50);
  cuad([0, hy(0), ZF], [XT, hy(XT), ZF], [XT, hy(XT), D], [0, hy(0), D], 'metal', 0x2f3032);
  for (const z of [ZF, D]) {
    cuad([0, hy(0), z], [XT, hy(XT), z], [XT, hy(XT) + t, z], [0, hy(0) + t, z], 'metal', 0x2a2b2e);
  }
  for (const x of [0, XT]) {
    cuad([x, hy(x), ZF], [x, hy(x), D], [x, hy(x) + t, D], [x, hy(x) + t, ZF], 'metal', 0x2a2b2e);
  }
  // purlins under the roof
  for (let i = 1; i < 6; i++) {
    const z = ZF + i * 1.0;
    cuad([0, hy(0) + 0.01, z], [XT, hy(XT) + 0.01, z], [XT, hy(XT) - 0.12, z], [0, hy(0) - 0.12, z], 'metal', 0x56585a);
  }
  // posts
  for (const x of [0.15, 3.3, 6.45]) {
    for (const z of [3.2, 6.2]) {
      caja(x, x + 0.1, 6.08, hy(x + 0.1) + 0.02, z, z + 0.1, 'metal', 0x5a5b5c);
    }
  }
  // partly enclosed left side and room front
  caja(0, 0.12, 7.4, 8.6, 5.5, 9.0, 'liso', 0x6d6459);
  ventana('frente', 0.6, 2.6, 6.95, 8.1, 9.0, {vidrio: 0x4d565a, marco: 0x6b6258, nx: 3});
  ventana('frente', 4.9, 6.2, 6.95, 8.1, 9.0, {vidrio: 0x4d565a, marco: 0x6b6258, nx: 2});
  pano('frente', 3.2, 4.2, 6.09, 8.1, 8.97, 'metal', 0x4a3a30);
  // furniture stored on the terrace
  caja(1.0, 2.7, 6.08, 7.15, 4.4, 5.3, 'liso', 0x6b4335);
  caja(3.8, 5.6, 6.08, 6.95, 4.6, 5.5, 'liso', 0x4d4a45);

  // ---------- Rear right service block and water tank ----------
  caja(8.3, W, 6.08, 7.9, 13.0, D, 'concreto', 0x77756f);
  techo(8.3, W, 13.0, D, 7.91, 'concreto', 0x68665f);
  ventana('frente', 9.7, 11.0, 6.9, 7.6, 13.0, {vidrio: 0x525c61, marco: 0x3b3b3c, nx: 2});
  pano('frente', 8.55, 9.4, 6.09, 7.65, 12.98, 'metal', 0x46484a);
  caja(9.3, 10.4, 7.9, 8.75, 14.0, 15.1, 'liso', 0x1c1d1f);
  caja(9.5, 10.2, 8.75, 8.88, 14.2, 14.9, 'liso', 0x232427);
  baranda('frente', 8.3, W, 7.9, 13.1, {alto: 0.8, color: 0x55585a, cada: 0.3});

  // ---------- Rear facade ----------
  rejilla(0.5, 11.0, 0.9, 5.4, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D, {vidrio: 0x5c666a, marco: 0x5b5750, nx: 2});
  }, {margenX: 0.5, margenY: 0.45});
  ventana('fondo', 1.2, 2.8, 6.95, 8.0, D, {vidrio: 0x5c666a, marco: 0x5b5750, nx: 2});
  ventana('fondo', 4.0, 5.6, 6.95, 8.0, D, {vidrio: 0x5c666a, marco: 0x5b5750, nx: 2});

  // ---------- Party walls: exposed slab lines ----------
  pano('izq', S, D, 2.9, 3.1, -0.005 + 0.005, 'concreto', 0x7e776b);
  pano('der', S, D, 2.9, 3.1, W, 'concreto', 0x7e776b);
}
