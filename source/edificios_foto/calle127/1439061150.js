export const medidas = { ancho: 13.1, fondo: 26.5, alto: 11.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BL = 0xe6e6e2, BL2 = 0xd9dad7, JUNTA = 0x9c9e9c, GRIS = 0x8b8f91;
  const VID = 0x7f959b, VID2 = 0x5f747a, MARCO = 0x9aa3a6, AZUL = 0x1f56a8, OLA = 0x2f86dc;
  const H = 10.8, HV = 7.9, HR = 10.55;

  // ---------- Massing ----------
  caja(0.1, 9.5, 0, 10.1, 0.25, 9, 'liso', BL2);
  caja(9.5, 12.8, 0, 10.1, 1.85, 9, 'liso', BL2);
  caja(0.1, 12.8, 0, 9.3, 9, 26.4, 'concreto', 0xcfcfc9);

  // ---------- White portal frame of the main volume ----------
  caja(0, 0.6, 0, H, 0, 0.6, 'liso', BL);
  caja(9.0, 9.6, 0, H, 0, 0.6, 'liso', BL);
  caja(0.6, 9.0, HV, 8.35, 0, 0.3, 'liso', BL);
  caja(0.6, 9.0, 10.15, H, 0, 0.3, 'liso', BL);
  caja(0.6, 9.0, 8.35, 10.15, 0.14, 0.3, 'liso', 0xdfe0dd);
  caja(0.6, 9.0, 0, 0.15, 0.05, 0.3, 'concreto', 0x85867f);
  // upper side returns
  caja(9.4, 9.6, HV, H, 0.6, 1.9, 'liso', BL);
  caja(0, 0.2, 8.3, H, 0.6, 3.2, 'liso', BL);
  // parapet cap
  caja(0, 9.6, H, H + 0.06, 0, 0.6, 'metal', 0xb9bbb9);

  // panel joints of the columns
  for (let i = 1; i <= 7; i++) {
    const y = i * 1.12;
    pano('frente', 0, 0.6, y, y + 0.03, -0.01, 'liso', JUNTA);
    pano('frente', 9.0, 9.6, y, y + 0.03, -0.01, 'liso', JUNTA);
    pano('der', 0, 0.6, y, y + 0.03, 9.61, 'liso', JUNTA);
  }

  // ---------- Main curtain wall ----------
  const filas = [[0.15, 3.5], [3.5, 5.7], [5.7, HV]];
  filas.forEach(([y0, y1], k) => {
    ventana('frente', 0.6, 9.0, y0, y1, 0.25, {
      vidrio: k === 0 ? VID2 : VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 6, ny: 1
    });
  });
  // slab line behind the glass
  pano('frente', 0.65, 8.95, 3.5, 3.72, 0.215, 'liso', 0x59676b);

  // glazed entrance door
  ventana('frente', 4.85, 6.15, 0.15, 2.5, 0.2, {
    vidrio: 0x526970, marco: 0x6d7678, grosor: 0.06, saliente: 0.06, nx: 2, ny: 1
  });
  caja(5.42, 5.45, 0.9, 1.6, 0.1, 0.2, 'metal', 0xc4c8c9);
  caja(5.55, 5.58, 0.9, 1.6, 0.1, 0.2, 'metal', 0xc4c8c9);
  // shop poster
  pano('frente', 1.0, 1.85, 0.95, 2.45, 0.205, 'liso', 0x9fd0e6);
  pano('frente', 1.1, 1.75, 1.85, 2.3, 0.195, 'liso', 0xe9f3f6);

  // ---------- Blue and white wave decals ----------
  const ola = (x0, x1, z, base, amp, fase, gr, col, n) => {
    const f = x => base + amp * Math.sin(x * 1.25 + fase);
    const g = x => 0.05 + gr * (0.5 + 0.5 * Math.sin(x * 0.9 + fase));
    for (let i = 0; i < n; i++) {
      const a = x0 + (x1 - x0) * i / n, b = x0 + (x1 - x0) * (i + 1) / n;
      cuad([a, f(a), z], [b, f(b), z], [b, f(b) + g(b), z], [a, f(a) + g(a), z], 'liso', col);
    }
  };
  ola(0.65, 8.95, 0.185, 1.0, 0.3, 4.9, 0.28, OLA, 28);
  ola(0.65, 8.95, 0.19, 0.85, 0.25, 3.7, 0.12, 0xc3d3da, 24);

  // ---------- Sign ----------
  aviso('frente', 3.0, 7.6, 8.62, 9.78, 0.11, 'Sheló NABEL', { fondo: 0xdfe0dd, tinta: AZUL });
  // round logo: ring plus an S-shaped stroke
  const cx = 2.5, cy = 9.2, zl = 0.11, N = 16;
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
    const r0 = 0.32, r1 = 0.42;
    cuad([cx + r0 * Math.cos(a), cy + r0 * Math.sin(a), zl],
         [cx + r1 * Math.cos(a), cy + r1 * Math.sin(a), zl],
         [cx + r1 * Math.cos(b), cy + r1 * Math.sin(b), zl],
         [cx + r0 * Math.cos(b), cy + r0 * Math.sin(b), zl], 'liso', AZUL);
  }
  const s = [[0.17, 0.17], [0.0, 0.23], [-0.15, 0.12], [0.0, 0.0], [0.15, -0.12], [0.0, -0.23], [-0.17, -0.17]];
  for (let i = 0; i < s.length - 1; i++) {
    const p = s[i], q = s[i + 1];
    const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * 0.04, ny = dx / l * 0.04;
    cuad([cx + p[0] - nx, cy + p[1] - ny, zl], [cx + q[0] - nx, cy + q[1] - ny, zl],
         [cx + q[0] + nx, cy + q[1] + ny, zl], [cx + p[0] + nx, cy + p[1] + ny, zl], 'liso', AZUL);
  }

  // ---------- Glazed return, right side of the main volume ----------
  filas.forEach(([y0, y1], k) => {
    ventana('der', 0.6, 1.78, y0, y1, 9.5, {
      vidrio: k === 0 ? VID2 : VID, marco: MARCO, grosor: 0.05, saliente: 0.05
    });
  });

  // ---------- Recessed right wing ----------
  caja(12.4, 12.8, 0, HR, 1.62, 2.2, 'liso', BL);
  caja(9.5, 12.4, HV, HR, 1.62, 1.9, 'liso', BL);
  caja(9.5, 12.4, 0, 0.15, 1.65, 1.9, 'concreto', 0x85867f);
  caja(9.6, 12.8, HR, HR + 0.05, 1.62, 2.0, 'metal', 0xb9bbb9);
  for (let i = 1; i <= 7; i++) {
    pano('frente', 12.4, 12.8, i * 1.12, i * 1.12 + 0.03, 1.61, 'liso', JUNTA);
  }
  filas.forEach(([y0, y1], k) => {
    ventana('frente', 9.58, 12.4, y0, y1, 1.85, {
      vidrio: k === 0 ? VID2 : VID, marco: MARCO, grosor: 0.05, saliente: 0.05, nx: 2, ny: 1
    });
  });
  pano('frente', 9.65, 12.35, 3.5, 3.72, 1.815, 'liso', 0x59676b);
  ventana('frente', 9.75, 10.95, 0.15, 2.5, 1.8, {
    vidrio: 0x526970, marco: 0x6d7678, grosor: 0.06, saliente: 0.05
  });
  ola(9.65, 12.35, 1.785, 1.05, 0.28, 4.4, 0.28, OLA, 10);

  // ---------- Left side: windows behind the front column ----------
  ventana('izq', 0.75, 2.4, 5.2, 7.9, 0.1, { vidrio: 0x4b555a, marco: 0x777d80, saliente: 0.05 });
  ventana('izq', 0.75, 2.4, 1.0, 4.4, 0.1, { vidrio: 0x4b555a, marco: 0x777d80, saliente: 0.05, nx: 1, ny: 2 });
  for (let i = 0; i < 5; i++) {
    pano('izq', 5.5 + i * 4, 5.54 + i * 4, 0, 9.2, 0.09, 'liso', 0xb4b5b0);
    pano('der', 5.5 + i * 4, 5.54 + i * 4, 0, 9.2, 12.81, 'liso', 0xb4b5b0);
  }

  // ---------- Back facade ----------
  rejilla(0.9, 12.0, 4.6, 8.2, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.6, y1 - 0.6, 26.4, {
      vidrio: 0x66777c, marco: GRIS, nx: 2, ny: 1
    });
  }, { margenX: 0, margenY: 0 });
  ventana('fondo', 1.3, 4.3, 1.2, 3.0, 26.4, { vidrio: 0x66777c, marco: GRIS, nx: 3, ny: 1 });
  ventana('fondo', 8.6, 11.6, 1.2, 3.0, 26.4, { vidrio: 0x66777c, marco: GRIS, nx: 3, ny: 1 });
  caja(5.8, 7.0, 0, 2.3, 26.36, 26.45, 'metal', 0x6e7376);
  pano('fondo', 0.1, 12.8, 3.9, 3.96, 26.41, 'liso', 0xa9aaa5);

  // ---------- Roof ----------
  techo(0.3, 12.6, 2.0, 8.8, 10.12, 'concreto', 0x8f918e);
  techo(0.3, 12.6, 9.2, 26.2, 9.32, 'concreto', 0x868885);
  // front block parapets
  caja(0.1, 0.3, 10.1, 10.55, 3.2, 9, 'liso', BL2);
  caja(12.6, 12.8, 10.1, 10.55, 2.0, 9, 'liso', BL2);
  caja(0.1, 12.8, 10.1, 10.45, 8.8, 9, 'liso', BL2);
  // rear block parapets
  caja(0.1, 0.3, 9.3, 9.75, 9, 26.4, 'concreto', 0xc6c6c0);
  caja(12.6, 12.8, 9.3, 9.75, 9, 26.4, 'concreto', 0xc6c6c0);
  caja(0.3, 12.6, 9.3, 9.75, 26.2, 26.4, 'concreto', 0xc6c6c0);
  // skylights and mechanical units, set back out of street view
  for (let i = 0; i < 3; i++) {
    const z = 11.5 + i * 3.2;
    caja(3.0, 5.4, 9.3, 9.6, z, z + 1.6, 'metal', 0xa5a9aa);
    techo(3.1, 5.3, z + 0.1, z + 1.5, 9.62, 'vidrio', 0x8fa6ad);
  }
  caja(8.6, 10.2, 9.3, 10.4, 13, 14.2, 'metal', 0xb3b6b5);
  caja(8.6, 10.2, 9.3, 10.4, 15, 16.2, 'metal', 0xb3b6b5);
  caja(8.0, 11.4, 9.3, 11.2, 20.5, 23.8, 'concreto', 0xc9c9c3);
  pano('frente', 9.2, 10.1, 9.35, 11.0, 20.48, 'metal', 0x6e7376);
}
