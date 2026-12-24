export const medidas = { ancho: 18, fondo: 32.9, alto: 9.16 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x25272a, JUNTA = 0x121315, PANEL = 0x2b2d31, COL = 0x1d1f22;
  const Y1 = 2.45, Y2 = 4.7, Y3 = 6.95, Y4 = 9.1;

  // ---------- Massing: front block with parapet and rear warehouse ----------
  caja(0, 18, 0, Y4, 0.3, 0.9, 'liso', JUNTA);
  caja(0.05, 17.95, 0, 7.4, 0.9, 32.8, 'concreto', 0x6b6a67);

  // low gabled roof, ridge running front to back
  const R = 0x77736b;
  cuad([0.05, 7.4, 0.9], [0.05, 7.4, 32.8], [8.9, 8.7, 32.8], [8.9, 8.7, 0.9], 'metal', R);
  cuad([17.95, 7.4, 0.9], [17.95, 7.4, 32.8], [9.1, 8.7, 32.8], [9.1, 8.7, 0.9], 'metal', R);
  techo(8.9, 9.1, 0.9, 32.8, 8.7, 'metal', 0x65625c);
  cuad([0.05, 7.4, 32.8], [17.95, 7.4, 32.8], [9.1, 8.7, 32.8], [8.9, 8.7, 32.8], 'concreto', 0x6b6a67);

  // ---------- Front skin, 0.3 m thick, leaving the real recesses open ----------
  caja(0, 16.15, Y1, Y2, 0, 0.3, 'liso', JUNTA);
  caja(0, 14.05, Y2, Y3, 0, 0.3, 'liso', JUNTA);
  caja(16.05, 18, Y2, Y3, 0, 0.3, 'liso', JUNTA);
  caja(0, 18, Y3, Y4, 0, 0.3, 'liso', JUNTA);

  // ---------- Cladding panels with visible joints ----------
  const J = [0, 0.75, 2.65, 4.55, 6.5, 8.35, 10.2, 12.07, 14.08, 16.12, 18];
  const g = 0.012;
  const tono = [0x2b2d31, 0x292b2f, 0x2d2f32, 0x2a2c30];
  for (let i = 0; i < 10; i++) {
    const a = J[i] + g, b = J[i + 1] - g;
    if (i < 9) caja(a, b, Y1 + g, Y2 - g, -0.03, 0, 'liso', tono[i % 4]);
    if (i !== 8) caja(a, b, Y2 + g, Y3 - g, -0.03, 0, 'liso', tono[(i + 1) % 4]);
    caja(a, b, Y3 + g, Y4, -0.03, 0, 'liso', tono[(i + 2) % 4]);
  }

  // worn vertical strips and speckle left by the old printed graphics
  const tiras = [0x34303a, 0x2b2f34, 0x3a3238, 0x30363d, 0x282b2f, 0x383139];
  const motas = [0x474049, 0x434b54, 0x4a4148, 0x3e454d];
  for (let i = 0; i < 10; i++) {
    const a = J[i] + 0.04, b = J[i + 1] - 0.04, n = i === 0 ? 2 : 4, w = (b - a) / n;
    for (let k = 0; k < n; k++) {
      const q = i >= 8 ? 0x30363d : tiras[(i * 5 + k * 7) % 6];
      pano('frente', a + k * w + 0.01, a + (k + 1) * w - 0.01, Y3 + 0.04, Y4 - 0.05, -0.034, 'liso', q);
      if ((i * 3 + k) % 4 !== 1) {
        for (let m = 0; m < 14; m++) {
          const h1 = (i * 37 + k * 53 + m * 29) % 101 / 101;
          const h2 = (i * 17 + k * 71 + m * 43) % 97 / 97;
          const x = a + k * w + 0.03 + h1 * (w - 0.1);
          const y = Y3 + 0.1 + h2 * 1.65;
          pano('frente', x, x + 0.025, y, y + 0.12 + 0.2 * h1, -0.038, 'liso', i >= 8 ? 0x4b5660 : motas[(i + k) % 4]);
        }
      }
    }
  }
  // faded strips on the second panel row, above the canopy
  for (let k = 0; k < 9; k++) {
    if (k === 3) continue;
    const x = 8.4 + k * 0.6;
    pano('frente', x, x + 0.54, 5.95, Y3 - 0.05, -0.034, 'liso', k % 2 ? 0x2f2d33 : 0x37313a);
  }
  // circuit-like drawing on the right panel
  pano('frente', 16.16, 17.94, Y2 + 0.05, Y3 - 0.05, -0.034, 'liso', 0x2d3237);
  for (let k = 0; k < 26; k++) {
    const x = 16.25 + k * 0.064, h = (k * 37 % 23) / 23;
    pano('frente', x, x + 0.014, 5.0 + h * 0.5, 5.7 + h * 1.0, -0.038, 'liso', 0x56616a);
    pano('frente', x, x + 0.12, 5.0 + h * 0.5, 5.015 + h * 0.5, -0.038, 'liso', 0x56616a);
  }
  // fixing bolts at panel corners
  for (let i = 1; i < 10; i++) {
    for (const y of [Y1 + 0.15, Y2 - 0.15, Y2 + 0.15, Y3 + 0.15, Y4 - 0.2]) {
      if ((i === 8 || i === 9) && y < Y3) continue;
      pano('frente', J[i] - 0.09, J[i] - 0.06, y, y + 0.03, -0.042, 'metal', 0x73767a);
      pano('frente', J[i] + 0.06, J[i] + 0.09, y, y + 0.03, -0.042, 'metal', 0x73767a);
    }
  }
  // thin metal coping
  caja(0, 18, Y4, 9.16, -0.07, 0.95, 'metal', 0x50545a);

  // ---------- Uncovered opening: blackened brick with a concrete beam ----------
  pano('frente', 14.05, 16.05, Y2, Y3, 0.29, 'ladrillo', 0x34332f);
  caja(14.05, 16.05, 5.5, 5.72, 0.2, 0.3, 'concreto', 0x85847d);
  for (let k = 0; k < 14; k++) {
    const y = k < 5 ? 4.88 + k * 0.12 : 5.82 + (k - 5) * 0.12;
    const s = (k * 31 % 17) / 17;
    pano('frente', 14.15 + s * 0.4, 15.3 + s * 0.6, y, y + 0.018, 0.28, 'liso', 0x55534d);
  }
  caja(14.05, 14.12, Y2, Y3, -0.03, 0.3, 'concreto', 0xa5a49c);
  caja(15.96, 16.05, Y2, Y3, -0.03, 0.3, 'concreto', 0x96958e);
  caja(14.05, 16.05, Y2, 4.77, -0.02, 0.3, 'concreto', 0x9a9991);

  // ---------- Right bay: black boards over a rolled shutter ----------
  for (let k = 0; k < 6; k++) {
    const y = 2.98 + k * 0.287;
    caja(16.15, 17.85, y, y + 0.265, k % 2 ? 0.13 : 0.16, 0.3, 'liso', k % 2 ? 0x292a2c : 0x222426);
  }
  pano('frente', 16.4, 17.3, 3.83, 3.845, 0.12, 'liso', 0x77766f);
  caja(16.15, 17.85, 2.72, 2.96, 0.08, 0.3, 'liso', 0x303236);
  for (let k = 0; k < 4; k++) caja(16.15, 17.85, 2.45 + k * 0.066, 2.49 + k * 0.066, 0.12, 0.3, 'metal', 0x54565a);
  caja(17.85, 18, 0, Y2, 0, 0.3, 'liso', COL);

  // ---------- Long projecting concrete canopy ----------
  caja(6.45, 14.1, 5.55, 5.77, -0.9, -0.03, 'concreto', 0xa6a7a2);
  caja(6.5, 14.05, 5.5, 5.55, -0.84, -0.03, 'concreto', 0x55554f);
  for (const x of [8.1, 11.1, 13.2]) pano('frente', x, x + 0.02, 5.55, 5.77, -0.905, 'liso', 0x64645f);

  // ---------- Ground floor ----------
  caja(0, 0.3, 0, Y1, 0, 0.3, 'liso', COL);
  caja(6.15, 6.38, 0, Y1, 0.06, 0.3, 'liso', 0x18191b);
  caja(6.38, 6.65, 0, Y1, -0.03, 0.3, 'liso', 0x2a2c2f);
  caja(11.88, 12.02, 0, Y1, 0.06, 0.3, 'liso', 0x18191b);
  caja(12.02, 12.18, 0, Y1, -0.03, 0.3, 'liso', 0x2d2f32);
  caja(12.18, 14.25, 0, Y1, 0.08, 0.3, 'liso', 0x292a2d);
  caja(14.14, 14.25, 0, Y1, 0.03, 0.3, 'liso', COL);

  // shopfront glazing covered with green mesh, behind wire grilles
  const VERDE = 0x5ba08e;
  const bahia = (a, b, base, n) => {
    caja(a, b, 0, base, 0.17, 0.3, 'concreto', 0x7d776b);
    ventana('frente', a, b, base, Y1, 0.3, { vidrio: VERDE, marco: 0x26282a, grosor: 0.05, saliente: 0.05, nx: n, ny: 1 });
    // folds in the mesh
    const paso = (b - a) / 9;
    for (let k = 0; k < 9; k++) {
      const x = a + 0.1 + k * paso, d = (k * 5 % 4) * 0.07;
      cuad([x, 2.2 - d, 0.235], [x + paso, 2.12 - d * 0.6, 0.235], [x + paso, 2.09 - d * 0.6, 0.235], [x, 2.16 - d, 0.235], 'liso', 0x3d7467);
      pano('frente', x, x + paso * 0.6, base + 0.12 + d, Y1 - 0.45 - d, 0.24, 'liso', k % 2 ? 0x64aa96 : 0x569786);
    }
    caja(a, b, 2.36, Y1, 0.05, 0.3, 'metal', 0x3c3028);
    for (let y = 0.08; y < 2.35; y += 0.105) caja(a, b, y, y + 0.014, 0.1, 0.115, 'metal', 0x9a9a90);
    const nv = Math.round((b - a) / 0.24);
    for (let k = 1; k < nv; k++) {
      const x = a + (b - a) * k / nv;
      caja(x - 0.006, x + 0.006, 0, 2.37, 0.115, 0.127, 'metal', 0x4b5450);
    }
  };
  bahia(0.3, 6.15, 0.3, 4);
  bahia(6.65, 11.88, 0.36, 4);
  pano('frente', 7.72, 7.76, 1.35, 2.0, 0.09, 'liso', 0xc39a35);

  // right bay: timber hoarding with hanging torn mesh
  ventana('frente', 14.25, 17.85, 1.15, Y1, 0.3, { vidrio: VERDE, marco: 0x26282a, grosor: 0.05, saliente: 0.05, nx: 3, ny: 1 });
  for (let k = 0; k < 4; k++) {
    caja(14.25, 17.85, k * 0.29, k * 0.29 + 0.27, k % 2 ? 0.19 : 0.21, 0.3, 'concreto', k % 2 ? 0x8b8779 : 0x787466);
  }
  for (const x of [14.35, 15.35, 16.65, 17.6]) caja(x, x + 0.09, 0, 1.3, 0.14, 0.3, 'concreto', 0x99927f);
  for (let k = 0; k < 12; k++) {
    const x = 14.45 + k * 0.275, c = 0.3 + (k * 7 % 5) * 0.14;
    cuad([x, 1.75, 0.13], [x + 0.275, 1.75, 0.13], [x + 0.275, 1.1, 0.13], [x, 1.1, 0.13], 'liso', k % 3 ? 0x5fa592 : 0x559683);
    cuad([x, 1.1, 0.13], [x + 0.26, 1.1, 0.13], [x + 0.17, 1.1 - c, 0.13], [x + 0.1, 1.1 - c, 0.13], 'liso', 0x4f8d7b);
  }
  for (let k = 0; k < 9; k++) caja(14.25, 17.85, 1.6 + k * 0.095, 1.613 + k * 0.095, 0.1, 0.115, 'metal', 0x9a9a90);
  for (let k = 0; k <= 14; k++) {
    const x = 14.26 + k * 0.255;
    caja(x, x + 0.012, 1.55, Y1, 0.1, 0.127, 'metal', 0x4b5450);
  }
  caja(14.25, 17.85, 2.37, Y1, 0.05, 0.3, 'metal', 0x4a4540);

  // graffiti on the blind panel
  aviso('frente', 12.4, 13.0, 1.9, 2.25, 0.075, 'SAIR', { fondo: 0x292a2d, tinta: 0xc9c9cc });
  aviso('frente', 12.45, 12.9, 1.5, 1.75, 0.075, 'EPA', { fondo: 0x292a2d, tinta: 0xb5b5b8 });
  aviso('frente', 13.15, 13.85, 1.55, 1.75, 0.075, 'Lustros', { fondo: 0x292a2d, tinta: 0x9fb4b8 });
  aviso('frente', 13.6, 14.0, 1.8, 1.98, 0.075, 'RAINS', { fondo: 0x292a2d, tinta: 0xb98a4e });
  for (let k = 0; k < 10; k++) {
    const t = k * Math.PI / 5, u = (k + 1) * Math.PI / 5;
    const px = (r, q) => [13.4 + r * Math.cos(q), 1.2 + r * Math.sin(q), 0.072];
    cuad(px(0.22, t), px(0.22, u), px(0.245, u), px(0.245, t), 'liso', 0x9a4a32);
  }

  // ---------- Billboard at the left end ----------
  const zb = -0.105;
  caja(0.03, 4.15, 2.9, 7.9, -0.1, -0.03, 'liso', 0xe4e5e6);
  pano('frente', 0.13, 4.03, 4.3, 7.75, zb, 'liso', 0xc9483a);
  aviso('frente', 0.2, 2.2, 6.25, 7.65, zb - 0.005, 'SALE', { fondo: 0xc9483a, tinta: 0xffffff });
  aviso('frente', 2.3, 3.95, 7.22, 7.6, zb - 0.005, 'ENTREGA RÁPIDA', { fondo: 0xc9483a, tinta: 0xffffff });
  aviso('frente', 2.3, 3.95, 6.86, 7.18, zb - 0.005, 'COMIENZA A PAGAR EN JULIO', { fondo: 0xc9483a, tinta: 0xffffff });
  aviso('frente', 2.3, 3.95, 6.58, 6.82, zb - 0.005, 'REMATE DE BODEGA', { fondo: 0xc9483a, tinta: 0xffffff });
  pano('frente', 0.13, 4.03, 4.3, 4.85, zb - 0.004, 'liso', 0x77715f);
  // sofas, cushions, table, vase and seated figure
  pano('frente', 0.13, 1.35, 4.75, 5.75, zb - 0.008, 'liso', 0x2d2926);
  pano('frente', 0.13, 0.75, 5.75, 6.15, zb - 0.008, 'liso', 0x35302c);
  pano('frente', 1.9, 3.6, 4.7, 5.5, zb - 0.008, 'liso', 0x2a2624);
  pano('frente', 2.3, 3.5, 5.5, 5.95, zb - 0.008, 'liso', 0x332e2a);
  pano('frente', 3.5, 4.03, 4.6, 5.45, zb - 0.01, 'liso', 0x7d7a62);
  cuad([0.65, 5.45, zb - 0.012], [1.05, 5.38, zb - 0.012], [1.12, 5.8, zb - 0.012], [0.72, 5.88, zb - 0.012], 'liso', 0xcdb596);
  cuad([2.95, 5.3, zb - 0.012], [3.2, 5.35, zb - 0.012], [3.3, 5.82, zb - 0.012], [3.05, 5.75, zb - 0.012], 'liso', 0xc7a679);
  cuad([1.8, 5.1, zb - 0.012], [2.55, 5.2, zb - 0.012], [2.35, 5.85, zb - 0.012], [2.1, 5.85, zb - 0.012], 'liso', 0xd9cdbf);
  pano('frente', 2.13, 2.32, 5.85, 6.15, zb - 0.012, 'liso', 0x8a5c43);
  cuad([1.0, 4.45, zb - 0.014], [2.2, 4.45, zb - 0.014], [2.45, 4.75, zb - 0.014], [0.8, 4.75, zb - 0.014], 'liso', 0x98a7a4);
  cuad([1.75, 4.6, zb - 0.017], [2.05, 4.6, zb - 0.017], [2.12, 5.0, zb - 0.017], [1.68, 5.0, zb - 0.017], 'liso', 0xe6e0d2);
  // dark horse silhouette
  cuad([3.55, 5.95, zb - 0.01], [3.95, 6.1, zb - 0.01], [4.0, 6.5, zb - 0.01], [3.65, 6.25, zb - 0.01], 'liso', 0x3b2725);
  // lower white band
  aviso('frente', 0.18, 0.6, 3.4, 4.1, zb - 0.005, 'B', { fondo: 0x1e2a3c, tinta: 0xffffff });
  aviso('frente', 0.65, 1.8, 3.4, 4.1, zb - 0.005, 'BRUNATI', { fondo: 0x1e2a3c, tinta: 0xffffff });
  aviso('frente', 1.88, 2.98, 3.75, 4.1, zb - 0.005, 'Bogotá', { fondo: 0xe4e5e6, tinta: 0x30343a });
  aviso('frente', 1.88, 2.98, 3.45, 3.7, zb - 0.005, 'Tel (1) 6318556', { fondo: 0xe4e5e6, tinta: 0x30343a });
  aviso('frente', 1.5, 2.98, 3.02, 3.25, zb - 0.005, 'Cali', { fondo: 0xe4e5e6, tinta: 0x30343a });
  // round discount badge
  const disco = (r, z, c) => {
    for (let k = 0; k < 8; k++) {
      const t = -Math.PI / 2 + k * Math.PI / 8, u = t + Math.PI / 8;
      const w0 = Math.max(0.01, r * Math.cos(t)), w1 = Math.max(0.01, r * Math.cos(u));
      const h0 = 3.85 + r * Math.sin(t), h1 = 3.85 + r * Math.sin(u);
      cuad([3.52 - w0, h0, z], [3.52 + w0, h0, z], [3.52 + w1, h1, z], [3.52 - w1, h1, z], 'liso', c);
    }
  };
  disco(0.55, zb - 0.016, 0xb9c0c9);
  disco(0.5, zb - 0.02, 0x20345c);
  aviso('frente', 3.14, 3.9, 3.72, 4.12, zb - 0.024, '55%', { fondo: 0x20345c, tinta: 0xffffff });
  aviso('frente', 3.28, 3.76, 3.5, 3.7, zb - 0.024, 'DTO', { fondo: 0x20345c, tinta: 0xffffff });

  // ---------- Party walls: blank, with concrete frame ----------
  for (let k = 0; k <= 6; k++) {
    const z = 0.9 + k * 5.25;
    caja(0, 0.05, 0, 7.4, z, z + 0.35, 'concreto', 0x85837d);
    caja(17.95, 18, 0, 7.4, z, z + 0.35, 'concreto', 0x85837d);
  }
  for (const y of [3.4, 7.15]) {
    caja(0, 0.05, y, y + 0.25, 0.9, 32.8, 'concreto', 0x85837d);
    caja(17.95, 18, y, y + 0.25, 0.9, 32.8, 'concreto', 0x85837d);
  }

  // ---------- Rear facade: loading door and high windows ----------
  for (const x of [0.05, 4.45, 8.85, 13.25, 17.6]) caja(x, x + 0.35, 0, 7.4, 32.8, 32.88, 'concreto', 0x85837d);
  for (let k = 0; k < 4; k++) {
    const a = 0.9 + k * 4.4;
    ventana('fondo', a, a + 3.0, 5.0, 6.3, 32.8, { vidrio: 0x4a565c, marco: 0x3a3c3f, nx: 4, ny: 2 });
  }
  caja(5.3, 8.4, 0, 3.4, 32.8, 32.86, 'metal', 0x4a4d50);
  for (let k = 1; k < 12; k++) caja(5.3, 8.4, k * 0.28, k * 0.28 + 0.03, 32.86, 32.88, 'metal', 0x35373a);
  caja(10.2, 11.2, 0, 2.2, 32.8, 32.86, 'metal', 0x303235);
}
