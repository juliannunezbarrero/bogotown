export const medidas = { ancho: 10.2, fondo: 20.5, alto: 13.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x858a90, GRISCLARO = 0xa3a7aa, AMAR = 0xe3cf45, AMARV = 0xb9a950;
  const NEGRO = 0x24262a, OSC = 0x2e3135, CONC = 0x8b8a84;
  const XR = 10.17, ZF = -0.9, ZW = 0.7, ZB = 20.35;
  const Y0 = 2.7, YT = 11.55;

  // ---------- Volumes ----------
  caja(0.2, XR, 0, Y0, ZW, ZB, 'concreto', 0x3a4442);          // recessed ground floor
  caja(0.2, XR, Y0, 10.7, ZW - 0.05, ZB, 'concreto', CONC);    // main body
  caja(0.02, XR, Y0, YT, ZF, ZW, 'liso', GRIS);                // projecting billboard box
  caja(0.02, XR, YT, YT + 0.06, ZF, ZW, 'liso', AMAR);         // coping
  caja(0.5, XR, 10.7, 13.0, 5.5, 15, 'concreto', AMARV);       // rear raised volume

  // ---------- Box front: yellow L-shaped band ----------
  pano('frente', 0.02, XR, 10.75, YT, ZF - 0.02, 'liso', AMAR);
  pano('frente', 9.2, XR, Y0, 10.75, ZF - 0.02, 'liso', AMAR);
  // Side returns
  pano('izq', ZF, ZW - 0.06, Y0, 10.75, 0.005, 'liso', GRISCLARO);
  pano('izq', ZF, ZW - 0.06, 10.75, YT, 0.005, 'liso', AMAR);
  pano('der', 0.38, ZW, Y0, YT, 10.185, 'liso', AMAR);
  // Dark shadow line at the underside
  caja(0.1, 10.1, Y0 - 0.05, Y0, ZF + 0.08, ZW, 'liso', 0x4b4f52);

  // ---------- Logo ----------
  const zl = ZF - 0.025, zd = ZF - 0.045, zt = ZF - 0.065;
  const xl = 2.4, xr = 6.6, xp = 3.95;
  pano('frente', xl, xr, 8.62, 9.6, zl, 'liso', AMAR);
  cuad([xl, 9.6, zl], [xr, 9.6, zl], [xp + 0.3, 10.1, zl], [xp - 0.2, 10.1, zl], 'liso', AMAR);
  cuad([xl - 0.03, 9.52, zd], [xl - 0.03, 9.76, zd], [xp, 10.28, zd], [xp, 10.02, zd], 'liso', NEGRO);
  cuad([xp, 10.02, zd], [xp, 10.28, zd], [xr + 0.03, 9.76, zd], [xr + 0.03, 9.52, zd], 'liso', NEGRO);
  aviso('frente', 4.65, 6.5, 9.2, 9.58, zt, 'OIKOS', {fondo: AMAR, tinta: NEGRO});
  aviso('frente', 2.45, 6.55, 8.66, 9.2, zt, 'storage', {fondo: AMAR, tinta: NEGRO});
  pano('frente', xl, xr, 8.56, 8.63, zd, 'liso', NEGRO);
  aviso('frente', 2.5, 6.7, 8.05, 8.49, zd, 'MINIBODEGAS', {fondo: 0x303338, tinta: 0xf0f0ee});
  aviso('frente', 2.85, 6.9, 7.36, 8.0, zd, '333 600 4000', {fondo: GRIS, tinta: NEGRO});
  aviso('frente', 2.7, 6.95, 7.04, 7.32, zd, 'WWW.OIKOS-STORAGE.COM', {fondo: GRIS, tinta: NEGRO});
  aviso('frente', 6.1, 6.4, 10.08, 10.36, zd, '®', {fondo: GRIS, tinta: NEGRO});
  // Phone icon: ring made of short segments, plus handset
  const cx = 2.5, cy = 7.68;
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6;
    cuad([cx + 0.2 * Math.cos(a), cy + 0.2 * Math.sin(a), zd],
         [cx + 0.25 * Math.cos(a), cy + 0.25 * Math.sin(a), zd],
         [cx + 0.25 * Math.cos(b), cy + 0.25 * Math.sin(b), zd],
         [cx + 0.2 * Math.cos(b), cy + 0.2 * Math.sin(b), zd], 'liso', NEGRO);
  }
  cuad([cx - 0.12, cy + 0.08, zd], [cx - 0.05, cy + 0.12, zd],
       [cx + 0.12, cy - 0.06, zd], [cx + 0.06, cy - 0.12, zd], 'liso', NEGRO);
  cuad([cx - 0.25, cy - 0.25, zd], [cx - 0.2, cy - 0.1, zd],
       [cx - 0.12, cy - 0.17, zd], [cx - 0.12, cy - 0.21, zd], 'liso', NEGRO);

  // ---------- Two floodlights on arms ----------
  for (const x of [4.25, 6.75]) {
    caja(x - 0.32, x - 0.14, 6.28, 6.46, ZF - 0.06, ZF, 'metal', NEGRO);
    caja(x - 0.26, x - 0.19, 6.35, 6.42, -1.36, ZF, 'metal', NEGRO);
    caja(x - 0.26, x - 0.19, 6.35, 6.65, -1.38, -1.3, 'metal', NEGRO);
    caja(x - 0.34, x + 0.34, 6.6, 6.76, -1.47, -1.17, 'metal', 0x202225);
    caja(x - 0.38, x + 0.38, 6.76, 6.8, -1.49, -1.14, 'metal', 0x3a3d40);
  }

  // ---------- Ground floor: jungle mural ----------
  pano('frente', 0.2, XR, 0, Y0 - 0.05, ZW - 0.015, 'liso', 0x18302d);
  const verdes = [0x2f5d4c, 0x3f7350, 0x24504a, 0x5b8450, 0x1f4540, 0x4a7f6a];
  const lim = (v, a, b) => Math.max(a, Math.min(b, v));
  for (let j = 0; j < 4; j++) {
    for (let i = 0; i < 20; i++) {
      const k = i * 7 + j * 11;
      const x = 0.45 + i * 0.49 + (j % 2) * 0.22;
      const y = 0.25 + j * 0.56 + (k % 5) * 0.05;
      const a = 0.35 + (k % 9) * 0.3;
      const L = 0.34 + (k % 4) * 0.09, W = 0.1 + (k % 3) * 0.045;
      const c = Math.cos(a), s = Math.sin(a);
      const P = (u, v, z) => [lim(x + u * c - v * s, 0.22, 10.15), lim(y + u * s + v * c, 0.04, 2.62), z];
      cuad(P(-L, 0, 0.665), P(-0.05, -W, 0.665), P(L, 0, 0.665), P(-0.05, W, 0.665), 'liso', verdes[k % 6]);
      cuad(P(-L, 0, 0.65), P(0, -0.014, 0.65), P(L, 0, 0.65), P(0, 0.014, 0.65), 'liso', 0x8dac72);
    }
  }
  // Large banana leaves with ribs
  for (const [x, y, d] of [[1.0, 0.95, 1], [4.0, 0.7, -1], [5.4, 0.85, 1], [7.0, 0.95, -1], [8.8, 0.9, 1]]) {
    cuad([x - 0.65 * d, y - 0.55, 0.645], [x + 0.25 * d, y - 0.4, 0.645],
         [x + 0.65 * d, y + 0.5, 0.645], [x - 0.3 * d, y + 0.3, 0.645], 'liso', 0x47784c);
    for (let q = 0; q < 6; q++) {
      const t = -0.42 + q * 0.16;
      cuad([x + t * d, y + t * 0.8, 0.63], [x + (t + 0.035) * d, y + t * 0.8, 0.63],
           [x + (t + 0.2) * d, y + t * 0.8 - 0.14, 0.63], [x + (t + 0.17) * d, y + t * 0.8 - 0.14, 0.63],
           'liso', 0x9bb865);
    }
  }
  // Orange panel with graffiti
  caja(2.05, 4.9, 1.2, 2.65, 0.625, ZW, 'liso', 0xc98a26);
  for (let i = 0; i < 7; i++) {
    const x = 2.6 + i * 0.2, h = 0.14 + (i % 3) * 0.09;
    cuad([x, 1.85 - h, 0.61], [x + 0.035, 1.85 - h, 0.61],
         [x + 0.2, 1.88 + h, 0.61], [x + 0.165, 1.88 + h, 0.61], 'liso', 0x4d3a20);
    cuad([x, 1.86 + h, 0.6], [x + 0.03, 1.88 + h, 0.6],
         [x + 0.23, 1.8, 0.6], [x + 0.2, 1.78, 0.6], 'liso', 0x4d3a20);
  }
  // Inferred (not visible in the photos): dark clerestory glazing in the shadow of the overhang
  ventana('frente', 0.35, 1.9, 1.75, 2.63, 0.64, {vidrio: 0x1c2b2b, marco: 0x1b2624, grosor: 0.04, saliente: 0.03, nx: 2});
  ventana('frente', 5.1, 10.0, 1.75, 2.63, 0.64, {vidrio: 0x1c2b2b, marco: 0x1b2624, grosor: 0.04, saliente: 0.03, nx: 6});

  // ---------- Party walls ----------
  pano('der', ZW, ZB, 9.9, 10.7, 10.185, 'liso', AMARV);
  pano('izq', ZW, ZB, 9.9, 10.7, 0.185, 'liso', AMARV);
  // Parapets of the main body
  for (const [z0, z1] of [[ZW, 5.5], [15, ZB]]) {
    caja(0.2, 0.38, 10.7, 11.15, z0, z1, 'concreto', AMARV);
    caja(9.99, XR, 10.7, 11.15, z0, z1, 'concreto', AMARV);
    techo(0.38, 9.99, z0, z1, 10.72, 'concreto', 0x6f6f6b);
  }
  caja(0.2, XR, 10.7, 11.15, ZB - 0.18, ZB, 'concreto', AMARV);

  // ---------- Raised rear volume and roof ----------
  // Inferred (not visible in the photos): street-facing strip window, set back behind the
  // billboard so the blank grey facade stays as photographed
  ventana('frente', 1.0, 9.7, 11.2, 12.7, 5.5, {vidrio: 0x39464d, marco: OSC, nx: 8});
  caja(0.5, XR, 13.0, 13.25, 5.5, 5.68, 'concreto', AMAR);
  caja(0.5, XR, 13.0, 13.25, 14.82, 15, 'concreto', AMARV);
  caja(0.5, 0.68, 13.0, 13.25, 5.68, 14.82, 'concreto', AMARV);
  caja(9.99, XR, 13.0, 13.25, 5.68, 14.82, 'concreto', AMARV);
  techo(0.68, 9.99, 5.68, 14.82, 13.02, 'metal', 0x7b7f80);
  for (let i = 0; i < 4; i++) {
    caja(1.5 + i * 2.1, 2.5 + i * 2.1, 13.0, 13.14, 7, 13.5, 'liso', 0xb5bcbc);
  }
  // Dark rooftop equipment behind the billboard
  caja(8.6, 9.7, 10.7, 11.85, 1.3, 2.4, 'metal', OSC);
  caja(2, 3.4, 10.7, 11.4, 16.5, 17.8, 'metal', 0x8c9092);

  // ---------- Back (inferred) ----------
  rejilla(0.6, 9.8, 3.2, 10.2, 4, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.45, a1 - 0.45, y0 + 0.75, y1 - 0.45, ZB,
      {vidrio: 0x39464d, marco: OSC, nx: 2});
  });
  caja(3.6, 6.8, 0, 2.6, ZB, ZB + 0.06, 'metal', 0x565b5e);
  for (let i = 1; i < 8; i++) {
    caja(3.6, 6.8, i * 0.32, i * 0.32 + 0.03, ZB + 0.06, ZB + 0.08, 'metal', 0x3e4244);
  }
  ventana('fondo', 7.6, 8.7, 0.9, 2.1, ZB, {vidrio: 0x39464d, marco: OSC, nx: 2});
}
