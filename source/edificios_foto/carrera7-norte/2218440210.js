export const medidas = { ancho: 10, fondo: 14.7, alto: 4.75 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1b1c20, AZUL = 0x3d5b82, JUNTA = 0x10151e, MALVA = 0x8d7480;
  const MURO = 0x8f8a82, LADR = 0x7a4a38, MENTA = 0x86d8bb, OSC = 0x17181b, ZINC = 0x8b8f91;
  const H = 3.75;

  // ---------- volumes: two front wings and the rear body ----------
  caja(0.1, 4.0, 0, H, 0.1, 11.15, 'concreto', MURO);
  caja(6.45, 9.72, 0, H, 0.1, 11.15, 'ladrillo', LADR);
  caja(0.06, 9.92, 0, H, 11.12, 14.65, 'ladrillo', LADR);

  // parapets
  const P = H + 0.35;
  function pretil(x0, x1, z0, z1, mat, col){
    caja(x0, x1, H, P, z0, z1, mat, col);
    caja(x0, x1, P, P + 0.05, z0, z1, 'concreto', 0x9c978e);
  }
  pretil(0.1, 0.25, 0.1, 11.15, 'concreto', MURO);
  pretil(3.85, 4.0, 0.1, 11.15, 'concreto', MURO);
  pretil(6.45, 6.6, 0.1, 11.15, 'ladrillo', LADR);
  pretil(9.57, 9.72, 0.1, 11.15, 'ladrillo', LADR);
  pretil(0.06, 9.92, 14.5, 14.65, 'ladrillo', LADR);
  pretil(0.06, 0.21, 11.15, 14.5, 'ladrillo', LADR);
  pretil(9.77, 9.92, 11.15, 14.5, 'ladrillo', LADR);
  pretil(4.0, 6.45, 11.12, 11.27, 'ladrillo', LADR);

  // corrugated metal roofs behind the parapets
  function cubierta(x0, x1, z0, z1, y0, y1){
    inclinado(x0, x1, y0, z0, y1, z1, 'metal', ZINC);
    const n = Math.round((x1 - x0) / 0.4);
    for (let i = 1; i < n; i++) {
      const x = x0 + (x1 - x0) * i / n;
      inclinado(x - 0.04, x + 0.04, y0 + 0.02, z0, y1 + 0.02, z1, 'metal', 0x6f7375);
    }
  }
  cubierta(0.25, 3.85, 0.25, 11.2, H + 0.28, H + 0.05);
  cubierta(6.6, 9.57, 0.25, 11.2, H + 0.28, H + 0.05);
  cubierta(0.21, 9.77, 11.2, 14.5, H + 0.05, H + 0.25);

  // ---------- large black sign boxes, forming the high front ----------
  function valla(x0, x1){
    caja(x0, x1, 2.95, 4.7, -0.14, 0.25, 'liso', NEGRO);
    caja(x0, x1, 4.7, 4.75, -0.16, 0.27, 'metal', 0x2b2c30);
    caja(x0, x1, 2.9, 2.96, -0.17, 0.1, 'metal', 0x0f1012);
    // rear bracing down to the roof
    for (let i = 0; i < 3; i++) {
      const x = x0 + 0.3 + (x1 - x0 - 0.6) * i / 2;
      cuad([x, 4.5, 0.25], [x + 0.06, 4.5, 0.25], [x + 0.06, H, 1.1], [x, H, 1.1], 'metal', 0x4a4c50);
    }
  }
  valla(0.1, 4.0);
  valla(6.45, 9.72);
  aviso('frente', 6.6, 9.6, 3.3, 4.5, -0.155, 'Uulala!', {fondo: NEGRO, tinta: MENTA});
  aviso('frente', 6.65, 7.75, 3.04, 3.26, -0.155, 'Uñas', {fondo: NEGRO, tinta: 0xe8e8e8});

  // ---------- mauve awnings ----------
  function toldo(x0, x1){
    const zf = -0.85;
    inclinado(x0, x1, 2.68, zf, 2.92, 0.1, 'liso', MALVA);
    cuad([x0, 2.62, zf], [x1, 2.62, zf], [x1, 2.62, 0.1], [x0, 2.62, 0.1], 'liso', 0x3a3036);
    caja(x0, x1, 2.55, 2.69, zf - 0.03, zf + 0.02, 'liso', 0x3b2d35);
    cuad([x0, 2.62, zf], [x0, 2.68, zf], [x0, 2.92, 0.1], [x0, 2.62, 0.1], 'liso', 0x65525c);
    cuad([x1, 2.62, zf], [x1, 2.68, zf], [x1, 2.92, 0.1], [x1, 2.62, 0.1], 'liso', 0x65525c);
  }
  toldo(0.1, 4.0);
  toldo(6.45, 9.72);

  // ---------- blue tiled cladding, tall staggered tiles with dark joints ----------
  function azulejo(x0, x1, y0, y1){
    pano('frente', x0, x1, y0, y1, 0.085, 'liso', JUNTA);
    const n = Math.max(1, Math.round((x1 - x0) / 0.24));
    const w = (x1 - x0) / n, h = 0.72, g = 0.012;
    const tonos = [AZUL, 0x385579, 0x436289];
    for (let i = 0; i < n; i++) {
      let y = y0 - (i % 2) * h * 0.5;
      let j = 0;
      while (y < y1 - 0.03) {
        const a = Math.max(y, y0) + g, b = Math.min(y + h, y1) - g;
        if (b - a > 0.03)
          pano('frente', x0 + i * w + g, x0 + (i + 1) * w - g, a, b, 0.07, 'liso', tonos[(i * 2 + j) % 3]);
        y += h;
        j++;
      }
    }
  }

  // right wing: glass entrance on the left, blue wall on the right
  caja(6.45, 7.8, 2.42, 2.62, 0.0, 0.1, 'metal', OSC);
  caja(6.45, 6.55, 0, 2.42, 0.0, 0.1, 'metal', OSC);
  caja(7.7, 7.8, 0, 2.62, -0.02, 0.1, 'liso', 0x2d4568);
  caja(6.45, 7.8, 0, 0.08, -0.04, 0.1, 'concreto', 0x77736c);
  ventana('frente', 6.55, 7.7, 0.08, 2.1, 0.08, {vidrio: 0x2b353b, marco: OSC, grosor: 0.09, saliente: 0.05});
  ventana('frente', 6.55, 7.7, 2.1, 2.42, 0.08, {vidrio: 0x2b2a2a, marco: OSC, grosor: 0.05, saliente: 0.05});
  // door handle and contact stickers
  caja(7.5, 7.55, 0.75, 1.35, -0.03, 0.06, 'metal', 0xc9cccd);
  aviso('frente', 6.75, 7.4, 0.94, 1.05, 0.015, 'NAILS.UUULALA', {fondo: 0x2b353b, tinta: 0xffffff});
  aviso('frente', 6.75, 7.4, 0.79, 0.9, 0.015, '316-635-9037', {fondo: 0x2b353b, tinta: 0xffffff});
  pano('frente', 6.68, 6.82, 1.18, 1.33, 0.015, 'liso', 0xc93a3a);
  pano('frente', 6.68, 6.82, 1.4, 1.5, 0.015, 'liso', 0xd8dde0);

  azulejo(7.8, 9.72, 0.0, 2.62);
  // low ventilation grille
  caja(8.0, 8.75, 0.25, 0.53, 0.04, 0.1, 'metal', 0x1a2028);
  for (let i = 0; i < 4; i++)
    pano('frente', 8.03, 8.72, 0.285 + i * 0.06, 0.31 + i * 0.06, 0.03, 'metal', 0x3b4653);
  // painted marks on the tiles
  ['S', 'C', 'H'].forEach((t, i) =>
    aviso('frente', 8.8, 8.96, 1.75 - i * 0.18, 1.92 - i * 0.18, 0.055, t, {fondo: AZUL, tinta: 0xdfe5ea}));
  pano('frente', 8.32, 8.52, 1.52, 1.74, 0.055, 'liso', 0x1c2638);

  // left wing: matching shopfront
  azulejo(0.1, 0.58, 0.0, 2.62);
  azulejo(3.52, 4.0, 0.0, 2.62);
  caja(0.58, 3.52, 2.42, 2.62, 0.0, 0.1, 'metal', OSC);
  caja(0.58, 2.35, 0, 0.45, 0.0, 0.1, 'liso', 0x2d4568);
  caja(2.35, 3.52, 0, 0.08, -0.04, 0.1, 'concreto', 0x77736c);
  ventana('frente', 0.58, 2.35, 0.45, 2.42, 0.08, {vidrio: 0x2b353b, marco: OSC, grosor: 0.08, nx: 2});
  ventana('frente', 2.35, 3.52, 0.08, 2.1, 0.08, {vidrio: 0x2b353b, marco: OSC, grosor: 0.09});
  ventana('frente', 2.35, 3.52, 2.1, 2.42, 0.08, {vidrio: 0x2b2a2a, marco: OSC, grosor: 0.05});
  caja(3.31, 3.36, 0.75, 1.35, -0.03, 0.06, 'metal', 0xc9cccd);

  // ---------- right side: brick party wall with the white sign ----------
  caja(9.7, 9.775, 2.75, 4.5, 0.3, 3.7, 'metal', 0x77736d);
  aviso('der', 0.36, 3.64, 2.81, 4.44, 9.785, 'Flora Bogotá', {fondo: 0xd9d5cc, tinta: 0xa5453f});
  // green painted front edge
  pano('der', 0.1, 0.3, 0, 2.7, 9.73, 'liso', 0x2c5a48);
  // concrete columns and tie beam
  for (const z of [3.8, 7.4, 10.8])
    caja(9.7, 9.76, 0, H, z, z + 0.25, 'concreto', 0x8d8980);
  caja(9.7, 9.75, 2.5, 2.7, 0.3, 11.12, 'concreto', 0x8d8980);
  ventana('der', 5.2, 6.4, 1.5, 2.3, 9.72, {vidrio: 0x34414a, marco: OSC, nx: 2, saliente: 0.05});
  ventana('der', 8.6, 9.8, 1.5, 2.3, 9.72, {vidrio: 0x34414a, marco: OSC, nx: 2, saliente: 0.05});

  // ---------- inner passage between the wings ----------
  for (const z of [3.0, 6.0, 9.0]) {
    ventana('der', z - 0.6, z + 0.6, 1.0, 2.2, 4.0, {vidrio: 0x34414a, marco: OSC, nx: 2, saliente: 0.04});
    ventana('izq', z - 0.6, z + 0.6, 1.0, 2.2, 6.45, {vidrio: 0x34414a, marco: OSC, nx: 2, saliente: 0.04});
  }
  ventana('frente', 4.7, 5.7, 0.05, 2.2, 11.12, {vidrio: 0x2f3a40, marco: OSC, grosor: 0.09});

  // ---------- back ----------
  rejilla(0.8, 9.2, 1.1, 2.3, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 14.65, {vidrio: 0x34414a, marco: OSC, nx: 2, saliente: 0.04});
  }, {margenX: 0.45, margenY: 0});
  pano('fondo', 0.06, 9.92, 2.6, 2.8, 14.66, 'concreto', 0x8d8980);
}
