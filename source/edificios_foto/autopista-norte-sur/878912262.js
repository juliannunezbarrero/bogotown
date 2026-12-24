export const medidas = { ancho: 10.2, fondo: 30.6, alto: 8.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0x858a91, GRIS_OSC = 0x686d75, GRIS_CLARO = 0x999da2;
  const LAMA = 0x3b4048, FONDO = 0x1d2025, NEGRO = 0x24262a;
  const VIDRIO = 0x2f5a5c, MARCO = 0x8b9094, BLANCO = 0xe9eaec;
  const X0 = 0.1, X1 = 10.15;
  const ZB = 7.65;  // recessed wall with the windows
  const ZU = 7.25;  // projecting upper wall
  const ZT = 7.05;  // lower slatted body
  const ZS = 6.8;   // upper slatted body

  // underside of a projecting volume
  const sofito = (x0, x1, y, z0, z1, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Massing ----------
  caja(X0, X1, 0, 7.2, ZB, 21, 'concreto', GRIS);
  caja(X0, X1, 0, 6.2, 21, 30.5, 'concreto', GRIS);

  // blank upper front wall, projecting over the window band
  caja(X0, X1, 5.15, 7.7, ZU, ZB + 0.1, 'concreto', GRIS);
  sofito(X0, X1, 5.15, ZU, ZB, GRIS_OSC);
  caja(X0, X1, 7.7, 7.78, ZU - 0.03, ZB + 0.13, 'metal', GRIS_OSC);
  // panel joints
  for (const x of [1.75, 8.45]) caja(x - 0.012, x + 0.012, 5.15, 7.7, ZU - 0.01, ZU + 0.02, 'liso', GRIS_OSC);

  // side and rear parapets
  caja(X0, X0 + 0.18, 7.2, 7.7, ZB + 0.1, 21, 'concreto', GRIS);
  caja(X1 - 0.18, X1, 7.2, 7.7, ZB + 0.1, 21, 'concreto', GRIS);
  caja(X0, X1, 7.2, 7.7, 20.82, 21, 'concreto', GRIS);
  caja(X0, X0 + 0.18, 6.2, 6.6, 21, 30.5, 'concreto', GRIS);
  caja(X1 - 0.18, X1, 6.2, 6.6, 21, 30.5, 'concreto', GRIS);
  caja(X0, X1, 6.2, 6.6, 30.32, 30.5, 'concreto', GRIS);

  // ---------- Roof ----------
  techo(X0 + 0.18, X1 - 0.18, ZB + 0.1, 20.82, 7.22, 'concreto', 0x77787a);
  techo(X0 + 0.18, X1 - 0.18, 21, 30.32, 6.22, 'concreto', 0x77787a);
  caja(6.6, 8.4, 7.2, 7.65, 12, 14.4, 'metal', 0x9a9da0);
  techo(6.75, 8.25, 12.15, 14.25, 7.67, 'vidrio', 0x7e969c);
  caja(2, 3.1, 7.2, 7.95, 16, 17.1, 'metal', 0xa9abab);
  caja(4, 5.4, 6.2, 6.6, 25, 27, 'metal', 0x9a9da0);
  techo(4.12, 5.28, 25.12, 26.88, 6.62, 'vidrio', 0x7e969c);

  // ---------- Second-floor window band ----------
  ventana('frente', 0.35, 2.95, 3.3, 4.85, ZB, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1, grosor: 0.06});
  ventana('frente', 7.2, 9.95, 3.3, 4.85, ZB, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1, grosor: 0.06});
  for (const [a, b] of [[0.35, 2.95], [7.2, 9.95]]) {
    caja(a, b, 4.87, 5.05, ZB - 0.12, ZB + 0.02, 'metal', 0xa7a196);
    caja(a - 0.05, b + 0.05, 3.18, 3.28, ZB - 0.14, ZB + 0.02, 'concreto', GRIS_CLARO);
  }
  // slab line between storeys
  caja(X0, 3.2, 2.62, 2.72, ZB - 0.05, ZB + 0.02, 'concreto', GRIS_OSC);
  caja(7, X1, 2.62, 2.72, ZB - 0.05, ZB + 0.02, 'concreto', GRIS_OSC);

  // air-conditioning unit under the left window
  caja(0.45, 1.3, 2.72, 3.16, ZB - 0.36, ZB + 0.02, 'metal', 0xc9cac6);
  sofito(0.45, 1.3, 2.72, ZB - 0.36, ZB, 0x8f908e);
  pano('frente', 0.53, 0.97, 2.78, 3.1, ZB - 0.37, 'liso', 0x55585a);

  // ---------- Ground floor ----------
  // left bay
  ventana('frente', 0.6, 2.7, 0.9, 2.4, ZB, {vidrio: VIDRIO, marco: NEGRO, nx: 3, ny: 1});
  // glazed entrance between the slatted piers
  caja(4.05, 6, 0, 0.1, ZB - 0.45, ZB + 0.02, 'concreto', GRIS_CLARO);
  ventana('frente', 4.08, 5.97, 0.1, 2.6, ZB - 0.1, {vidrio: 0x4b6a70, marco: MARCO, nx: 2, ny: 1, grosor: 0.06, saliente: 0.05});
  caja(4.05, 6, 0.1, 2.65, ZB - 0.09, ZB + 0.02, 'metal', FONDO);
  caja(4.94, 4.97, 0.9, 1.7, ZB - 0.22, ZB - 0.09, 'metal', 0xc5c8ca);
  caja(5.08, 5.11, 0.9, 1.7, ZB - 0.22, ZB - 0.09, 'metal', 0xc5c8ca);
  // right bay
  ventana('frente', 7.25, 9.6, 0.12, 2.5, ZB, {vidrio: 0x3d6669, marco: MARCO, nx: 3, ny: 1});
  pano('frente', 7.36, 7.66, 1.95, 2.25, ZB - 0.03, 'liso', 0xe2c23a);

  // ---------- Dark slatted tower ----------
  const lamas = (a0, a1, y0, y1, z, paso) => {
    const n = Math.round((a1 - a0) / paso);
    const d = (a1 - a0 - 0.06) / n;
    for (let i = 0; i <= n; i++) {
      const x = a0 + i * d;
      caja(x, x + 0.06, y0, y1, z - 0.08, z + 0.01, 'metal', LAMA);
    }
  };
  // ground-floor piers
  caja(3.2, 4.05, 0, 2.7, ZT + 0.1, ZB + 0.05, 'metal', FONDO);
  caja(6, 7, 0, 2.7, ZT + 0.1, ZB + 0.05, 'metal', FONDO);
  lamas(3.2, 4.05, 0, 2.7, ZT + 0.1, 0.14);
  lamas(6, 7, 0, 2.7, ZT + 0.1, 0.14);
  // middle body
  caja(3.2, 7, 2.65, 5.2, ZT, ZB + 0.05, 'metal', FONDO);
  sofito(3.2, 7, 2.65, ZT - 0.08, ZB, FONDO);
  lamas(3.2, 7, 2.65, 5.2, ZT, 0.14);
  caja(3.17, 7.03, 2.62, 2.72, ZT - 0.11, ZT + 0.03, 'metal', NEGRO);
  // upper body, projecting further and rising above the parapet
  caja(3.3, 6.9, 5.2, 8.05, ZS, ZB + 0.35, 'metal', FONDO);
  sofito(3.3, 6.9, 5.2, ZS - 0.08, ZT, FONDO);
  lamas(3.3, 6.9, 5.2, 8.05, ZS, 0.14);
  caja(3.27, 6.93, 5.15, 5.25, ZS - 0.11, ZS + 0.03, 'metal', NEGRO);
  caja(3.27, 6.93, 8.03, 8.12, ZS - 0.11, ZB + 0.38, 'metal', NEGRO);
  // slats on the returns
  for (let i = 0; i < 6; i++) {
    const z = ZS + 0.03 + i * 0.14;
    caja(3.26, 3.31, 5.2, 8.05, z, z + 0.06, 'metal', LAMA);
    caja(6.89, 6.94, 5.2, 8.05, z, z + 0.06, 'metal', LAMA);
  }
  for (let i = 0; i < 4; i++) {
    const z = ZT + 0.03 + i * 0.14;
    caja(3.16, 3.21, 2.65, 5.2, z, z + 0.06, 'metal', LAMA);
    caja(6.99, 7.04, 2.65, 5.2, z, z + 0.06, 'metal', LAMA);
  }

  // ---------- Sign with logo ----------
  const zs = ZS - 0.22;
  caja(3.4, 6.55, 5.72, 7.5, zs, ZS - 0.05, 'liso', BLANCO);
  sofito(3.4, 6.55, 5.72, zs, ZS - 0.05, 0xa9abae);
  aviso('frente', 3.65, 6.3, 6.08, 6.4, zs - 0.012, 'Clínica Colombiana', {fondo: BLANCO, tinta: 0x2c4f9a});
  aviso('frente', 4.25, 6.4, 5.82, 6.06, zs - 0.012, 'de cirugía plástica', {fondo: BLANCO, tinta: 0x7b8088});
  // crescent: area between a circle and a smaller, shifted one
  const luna = (cx, cy, r, dx, dy, r2, g0, g1, z, color) => {
    const n = 20, k = Math.PI / 180;
    for (let i = 0; i < n; i++) {
      const a = (g0 + (g1 - g0) * i / n) * k, b = (g0 + (g1 - g0) * (i + 1) / n) * k;
      cuad(
        [cx + r * Math.cos(a), cy + r * Math.sin(a), z],
        [cx + r * Math.cos(b), cy + r * Math.sin(b), z],
        [cx + dx + r2 * Math.cos(b), cy + dy + r2 * Math.sin(b), z],
        [cx + dx + r2 * Math.cos(a), cy + dy + r2 * Math.sin(a), z],
        'liso', color);
    }
  };
  luna(4.98, 6.93, 0.5, 0.07, -0.01, 0.4, 35, 325, zs - 0.015, 0x233f8f);
  luna(5.06, 6.91, 0.36, 0.05, 0, 0.28, 30, 330, zs - 0.018, 0x3f67b5);
  luna(5.13, 6.9, 0.24, 0.02, 0, 0.16, 0, 315, zs - 0.021, 0x8f979f);
  cuad([4.96, 6.87, zs - 0.024], [5.36, 6.87, zs - 0.024], [5.36, 6.94, zs - 0.024], [4.96, 6.94, zs - 0.024], 'liso', 0x8f979f);

  // ---------- Forecourt side wall (left boundary) ----------
  caja(0.12, 0.3, 0, 2.6, 0.15, ZB + 0.05, 'concreto', GRIS);
  pano('izq', 0.4, ZB, 0, 2.55, 0.11, 'liso', NEGRO);
  caja(0.1, 0.34, 2.6, 2.68, 0.13, ZB, 'metal', NEGRO);
  // front pier with its grille
  caja(0.12, 1.45, 0, 2.6, 0.15, 0.4, 'concreto', 0xb9bbbc);
  caja(0.1, 1.47, 2.6, 2.68, 0.13, 0.42, 'metal', NEGRO);
  pano('frente', 0.4, 1.2, 1.3, 2.2, 0.14, 'liso', 0x4a4e52);
  for (let i = 0; i <= 5; i++) {
    const x = 0.4 + i * 0.152;
    caja(x, x + 0.04, 1.3, 2.2, 0.11, 0.16, 'metal', 0xdedfde);
  }
  for (let j = 0; j <= 4; j++) {
    const y = 1.3 + j * 0.215;
    caja(0.4, 1.2, y, y + 0.04, 0.11, 0.16, 'metal', 0xdedfde);
  }

  // ---------- Rear facade (inferred) ----------
  rejilla(0.5, 9.7, 0.3, 6, 3, 2, (a0, a1, y0, y1, i, j) => {
    if (i === 1 && y0 < 2) {
      ventana('fondo', a0 + 0.8, a1 - 0.8, 0.05, 2.3, 30.5, {vidrio: 0x3a4a50, marco: NEGRO, nx: 2, ny: 1});
    } else {
      ventana('fondo', a0 + 0.3, a1 - 0.3, y0 + 0.75, y1 - 0.4, 30.5, {vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1});
    }
  }, {margenX: 0.1, margenY: 0.1});
  caja(X0, X1, 3.05, 3.17, 30.45, 30.55, 'concreto', GRIS_OSC);
}
