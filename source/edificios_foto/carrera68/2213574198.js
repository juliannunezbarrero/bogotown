export const medidas = { ancho: 8.5, fondo: 14.2, alto: 11.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x74473b, LAD2 = 0x6a4036, BLOQUE = 0xb8694a, BLANCO = 0xd9d8d2, CEM = 0xa39c92;
  const NAVY = 0x171d33, AZUL = 0x24355f, NEGRO = 0x15161a, NARANJA = 0xe58a45, CLARO = 0xf0f0ee;
  const XI = 0.4, XD = 8.5, ZB = 14.1;

  // ribbon stroke on a front-facing plane
  const trazo = (pts, z, g, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b[0] - a[0], dy = b[1] - a[1];
      const l = Math.sqrt(dx * dx + dy * dy) || 1;
      const nx = -dy / l * g / 2, ny = dx / l * g / 2;
      cuad([a[0] - nx, a[1] - ny, z], [b[0] - nx, b[1] - ny, z], [b[0] + nx, b[1] + ny, z], [a[0] + nx, a[1] + ny, z], 'liso', color);
    }
  };
  const ovalo = (cx, cy, rx, ry, z, g, color) => {
    const pts = [];
    for (let i = 0; i <= 12; i++) {
      const t = i / 12 * Math.PI * 2;
      pts.push([cx + Math.cos(t) * rx, cy + Math.sin(t) * ry]);
    }
    trazo(pts, z, g, color);
  };

  // ---------- MASSING ----------
  caja(XI, 5.25, 0, 2.5, 0.7, ZB, 'ladrillo', LAD2);
  caja(5.25, 8.1, 0, 2.5, 1.0, ZB, 'ladrillo', LAD2);
  caja(8.1, XD, 0, 2.5, 0.7, ZB, 'ladrillo', LAD2);
  caja(XI, XD, 2.5, 8.55, 0, ZB, 'ladrillo', LAD);
  // white band under the overhanging storeys
  caja(XI - 0.05, XD, 2.42, 2.68, -0.05, 0.75, 'liso', BLANCO);
  caja(XI - 0.05, XI + 0.05, 2.42, 2.68, 0.75, ZB, 'liso', BLANCO);
  // cap of the brick body
  caja(XI - 0.04, XD, 8.53, 8.64, -0.05, ZB, 'concreto', 0x8b7a6e);

  // ---------- GROUND FLOOR ----------
  caja(XI, 0.83, 0, 2.45, 0.6, 1.1, 'liso', BLANCO);
  caja(4.93, 5.25, 0, 2.45, 0.6, 1.05, 'liso', BLANCO);
  caja(8.08, XD, 0, 2.45, 0.6, 1.05, 'liso', BLANCO);

  const persiana = (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, 0.66, 0.72, 'metal', 0xb9bab8);
    caja(a0, a1, y1, y1 + 0.12, 0.6, 0.72, 'metal', 0x8f908e);
    for (let y = y0 + 0.12; y < y1 - 0.03; y += 0.12) pano('frente', a0, a1, y, y + 0.018, 0.652, 'liso', 0x85878a);
    caja(a0 - 0.04, a0, y0, y1 + 0.12, 0.63, 0.72, 'metal', 0x77797a);
    caja(a1, a1 + 0.04, y0, y1 + 0.12, 0.63, 0.72, 'metal', 0x77797a);
  };
  persiana(0.88, 2.48, 0, 2.12);
  persiana(3.15, 4.7, 0.45, 2.12);
  // graffiti
  const ZG = 0.642;
  ovalo(1.68, 1.55, 0.5, 0.27, ZG, 0.075, NEGRO);
  ovalo(1.5, 1.58, 0.13, 0.13, ZG, 0.05, NEGRO);
  ovalo(1.88, 1.58, 0.13, 0.13, ZG, 0.05, NEGRO);
  ovalo(1.25, 0.86, 0.27, 0.3, ZG, 0.08, NEGRO);
  ovalo(2.1, 0.86, 0.27, 0.3, ZG, 0.08, NEGRO);
  trazo([[1.3, 1.12], [2.05, 1.12]], ZG, 0.08, NEGRO);
  trazo([[1.45, 0.72], [1.9, 0.72]], ZG, 0.08, NEGRO);
  trazo([[1.2, 1.95], [1.4, 1.85], [1.55, 1.98], [1.75, 1.86], [2.0, 1.97]], ZG, 0.04, NEGRO);
  trazo([[1.3, 0.32], [1.5, 0.45], [1.65, 0.28], [1.85, 0.45], [2.05, 0.3]], ZG, 0.045, 0x4c9a78);
  trazo([[3.3, 0.95], [3.5, 1.4], [3.8, 1.25], [4.0, 1.6], [4.25, 1.3], [4.55, 1.35], [4.4, 0.9], [4.0, 0.8], [3.7, 0.95], [3.3, 0.95]], ZG, 0.075, NEGRO);
  trazo([[3.5, 1.4], [3.45, 1.75], [3.8, 1.8], [4.0, 1.6]], ZG, 0.06, NEGRO);
  trazo([[3.75, 1.2], [4.0, 1.05], [4.3, 1.15]], ZG, 0.05, NEGRO);
  trazo([[2.6, 1.5], [2.75, 1.25], [2.88, 1.5], [3.03, 1.25]], 0.69, 0.035, 0xcfc8c0);
  trazo([[2.6, 1.0], [2.8, 1.15], [3.03, 0.95], [2.8, 0.8], [2.6, 1.0]], 0.69, 0.035, 0xcfc8c0);
  trazo([[2.6, 0.55], [2.8, 0.68], [3.03, 0.5]], 0.69, 0.035, 0xcfc8c0);

  // glazed shopfront, recessed
  caja(5.25, 8.08, 0, 0.1, 0.8, 1.02, 'concreto', 0x77736d);
  ventana('frente', 5.27, 6.15, 0.1, 2.3, 1.0, { vidrio: 0x26343a, marco: 0x3b3e42, grosor: 0.06 });
  ventana('frente', 6.15, 7.05, 0.1, 2.3, 1.0, { vidrio: 0x2a383d, marco: 0x3b3e42, grosor: 0.06 });
  ventana('frente', 7.05, 8.06, 0.1, 2.3, 1.0, { vidrio: 0x26343a, marco: 0x3b3e42, grosor: 0.06 });
  caja(6.92, 6.96, 0.9, 1.4, 0.88, 1.0, 'metal', 0xc0c2c4);
  pano('frente', 5.85, 6.03, 1.2, 1.5, 0.925, 'liso', 0xdfe6ee);
  pano('frente', 5.88, 6.0, 1.27, 1.42, 0.915, 'liso', 0x2d6fb5);

  // ---------- BLACK SHOP SIGN ----------
  caja(4.8, 8.46, 2.9, 3.4, -0.4, 0, 'liso', NEGRO);
  caja(4.76, 8.48, 3.4, 3.45, -0.43, 0, 'liso', CLARO);
  aviso('frente', 5.3, 5.95, 3.0, 3.3, -0.41, 'CARPAS SOLAIRE', { fondo: NEGRO, tinta: CLARO });
  aviso('frente', 6.0, 7.65, 3.0, 3.3, -0.41, 'TODO EN CUBRIMIENTOS', { fondo: NEGRO, tinta: CLARO });
  aviso('frente', 7.72, 8.4, 3.0, 3.3, -0.41, 'TODO CARPAS', { fondo: NEGRO, tinta: CLARO });
  cuad([4.92, 3.27, -0.415], [5.25, 3.27, -0.415], [5.15, 3.03, -0.415], [5.06, 3.17, -0.415], 'liso', NARANJA);

  // street plate
  caja(0.5, 1.05, 2.83, 3.05, -0.03, 0, 'liso', 0x2f7a5b);
  aviso('frente', 0.52, 1.03, 2.85, 3.03, -0.04, 'Calle', { fondo: 0x2f7a5b, tinta: CLARO });

  // ---------- PRODUCT BANNER (2nd storey) ----------
  caja(0.45, 8.15, 3.55, 5.22, -0.08, 0, 'liso', 0x1d1d20);
  pano('frente', 0.45, 8.15, 5.18, 5.22, -0.09, 'liso', CLARO);
  pano('frente', 8.1, 8.15, 3.55, 5.22, -0.092, 'liso', CLARO);
  const nombres = ['SALONES DE EVENTOS', 'TOLDOS RETRÁCTILES', 'DOMOS GLAMPING', 'PARASOLES', 'MEMBRANAS ARQUIT.'];
  const cielos = [0x9fa9b5, 0x8b9285, 0x8fa3b0, 0xa3afb8, 0x8d8f9a];
  const suelos = [0x5f7a45, 0x6f6a50, 0x5d7341, 0x6b6a58, 0x5a5560];
  const FA = 0.52, FW = 7.52 / 5;
  for (let i = 0; i < 5; i++) {
    const a = FA + i * FW, b = a + FW - 0.03, m = (a + b) / 2;
    aviso('frente', a + 0.06, b - 0.06, 4.99, 5.16, -0.09, nombres[i], { fondo: 0x1d1d20, tinta: CLARO });
    pano('frente', a, b, 4.25, 4.96, -0.09, 'liso', cielos[i]);
    pano('frente', a, b, 3.9, 4.25, -0.09, 'liso', suelos[i]);
    pano('frente', a, b, 4.25, 4.5, -0.093, 'liso', 0x4d5a48);
    const z = -0.1, z2 = -0.106;
    if (i === 0) {
      pano('frente', a + 0.12, b - 0.1, 4.08, 4.48, z, 'liso', 0xd8d8dc);
      cuad([a + 0.05, 4.46, z2], [b - 0.05, 4.46, z2], [b - 0.35, 4.78, z2], [a + 0.35, 4.78, z2], 'liso', 0xf2f2f2);
      for (let k = 0; k < 4; k++) pano('frente', a + 0.22 + k * 0.29, a + 0.37 + k * 0.29, 4.12, 4.4, z2, 'liso', 0x7d8794);
    } else if (i === 1) {
      cuad([a + 0.05, 4.45, z], [b - 0.25, 4.3, z], [b - 0.08, 4.75, z], [a + 0.4, 4.86, z], 'liso', 0xe6cf52);
      trazo([[a + 0.12, 4.45], [a + 0.12, 3.95]], z2, 0.035, 0xe5e5e0);
      trazo([[b - 0.27, 4.32], [b - 0.27, 3.95]], z2, 0.035, 0xe5e5e0);
    } else if (i === 2) {
      let prev = null;
      for (let k = 0; k <= 8; k++) {
        const t = Math.PI * k / 8;
        const q = [m + Math.cos(t) * 0.58, 4.05 + Math.sin(t) * 0.72, z];
        if (prev) cuad([m, 4.05, z], prev, q, [m, 4.05, z], 'liso', k % 2 ? 0xe4e4e0 : 0xcfd2d0);
        prev = q;
      }
      pano('frente', m - 0.18, m + 0.18, 4.05, 4.45, z2, 'liso', 0x6b7468);
    } else if (i === 3) {
      cuad([a + 0.08, 4.5, z], [m, 4.45, z], [b - 0.08, 4.5, z], [m, 4.8, z], 'liso', 0xe2ddd0);
      trazo([[m, 4.5], [m, 3.95]], z2, 0.035, 0x3a3a3a);
      pano('frente', m - 0.35, m + 0.35, 4.02, 4.12, z2, 'liso', 0x8a6b4c);
    } else {
      cuad([a + 0.05, 4.3, z], [m, 4.5, z], [m + 0.1, 4.88, z], [a + 0.3, 4.6, z], 'liso', 0xe6e4e8);
      cuad([m, 4.5, z], [b - 0.05, 4.2, z], [b - 0.15, 4.75, z], [m + 0.1, 4.88, z], 'liso', 0xc9c6cf);
      trazo([[m, 4.6], [m - 0.1, 3.95]], z2, 0.035, 0xdddddd);
    }
  }
  aviso('frente', 1.7, 7.0, 3.6, 3.85, -0.09, 'Somos especialistas en diseños y cubrimientos de espacios exteriores.', { fondo: 0x1d1d20, tinta: CLARO });

  // ---------- MAIN SIGN (3rd storey) ----------
  caja(0.44, 8.42, 6.0, 7.7, -0.1, 0, 'liso', NAVY);
  const ZS = -0.115;
  // sail logo
  cuad([0.88, 7.45, ZS], [1.36, 7.27, ZS], [1.92, 7.48, ZS], [1.35, 7.36, ZS], 'liso', CLARO);
  cuad([1.36, 7.27, ZS], [1.92, 7.48, ZS], [1.72, 7.12, ZS], [1.6, 6.68, ZS], 'liso', NARANJA);
  cuad([0.88, 7.45, ZS], [1.36, 7.27, ZS], [1.6, 6.68, ZS], [1.28, 7.02, ZS], 'liso', 0xf3c7a0);
  aviso('frente', 2.08, 4.7, 7.08, 7.6, -0.11, 'CARPAS', { fondo: NAVY, tinta: CLARO });
  aviso('frente', 2.08, 4.7, 6.56, 7.08, -0.11, 'SOLAIRE', { fondo: NAVY, tinta: CLARO });
  aviso('frente', 5.4, 7.8, 7.0, 7.28, -0.11, 'LÍDERES EN CUBRIMIENTOS', { fondo: NAVY, tinta: CLARO });
  trazo([[0.6, 6.51], [7.95, 6.51], [8.3, 6.2]], ZS, 0.025, 0xc8ccd6);
  [0xc9437e, 0x3a64b0, 0xd23a35].forEach((c, i) => {
    pano('frente', 0.62 + i * 0.3, 0.84 + i * 0.3, 6.16, 6.38, ZS, 'liso', c);
    pano('frente', 0.69 + i * 0.3, 0.77 + i * 0.3, 6.22, 6.32, -0.12, 'liso', CLARO);
  });
  aviso('frente', 1.6, 3.2, 6.1, 6.44, -0.11, 'PBX: 660 0517', { fondo: NAVY, tinta: CLARO });
  pano('frente', 3.36, 3.58, 6.16, 6.38, ZS, 'liso', 0x3fae5a);
  aviso('frente', 3.62, 5.05, 6.1, 6.44, -0.11, '322 2507779', { fondo: NAVY, tinta: CLARO });
  aviso('frente', 5.35, 7.9, 6.1, 6.44, -0.11, 'www.carpassolaire.com', { fondo: NAVY, tinta: CLARO });

  // ---------- COVERED TERRACE ----------
  // structure behind the banners
  [0.5, 2.92, 5.32, 8.12].forEach(x => caja(x, x + 0.08, 8.6, 10.25, 0.2, 0.28, 'metal', 0x3c4149));
  caja(0.5, 8.2, 10.12, 10.2, 0.2, 0.28, 'metal', 0x3c4149);
  const lona = (a0, a1) => {
    caja(a0, a1, 8.66, 10.14, 0.12, 0.2, 'liso', 0x1b2b45);
    const w = a1 - a0;
    aviso('frente', a0 + w * 0.2, a1 - w * 0.1, 9.82, 10.1, 0.11, 'CARPAS SOLAIRE S.A.S', { fondo: 0x1b2b45, tinta: CLARO });
    cuad([a0 + 0.12, 10.08, 0.105], [a0 + 0.45, 10.0, 0.105], [a0 + 0.36, 9.82, 0.105], [a0 + 0.28, 9.97, 0.105], 'liso', 0xb9d060);
    rejilla(a0 + 0.06, a1 - 0.06, 9.25, 9.78, 3, 1, (x0, x1, y0, y1, i) => {
      pano('frente', x0, x1, y0, y1, 0.11, 'liso', 0xdce5e2);
      pano('frente', x0 + 0.03, x1 - 0.03, y0 + 0.03, y1 - 0.03, 0.105, 'liso', [0x55918b, 0x5c8f6a, 0x7fa99b][i]);
      cuad([x0 + 0.1, y0 + 0.25, 0.1], [x1 - 0.1, y0 + 0.25, 0.1], [x1 - 0.22, y1 - 0.09, 0.1], [x0 + 0.22, y1 - 0.09, 0.1], 'liso', 0xe9efec);
    }, { margenX: 0.03, margenY: 0 });
    pano('frente', a0, a1, 9.19, 9.23, 0.11, 'liso', 0x62ab5d);
    aviso('frente', a0 + 0.05, a0 + w * 0.48, 8.95, 9.16, 0.11, '6600517 - 2254828', { fondo: 0x1b2b45, tinta: CLARO });
    aviso('frente', a0 + w * 0.52, a1 - 0.05, 8.95, 9.16, 0.11, 'CEL: 322 2507779', { fondo: 0x1b2b45, tinta: CLARO });
    aviso('frente', a0 + 0.05, a0 + w * 0.5, 8.72, 8.92, 0.11, 'carpassolaire.com.co', { fondo: 0x1b2b45, tinta: CLARO });
    [0x3a64b0, 0x4aa3d8, 0xd0d4da].forEach((c, i) => pano('frente', a1 - 0.55 + i * 0.17, a1 - 0.42 + i * 0.17, 8.75, 8.88, 0.11, 'liso', c));
  };
  lona(0.55, 2.95);
  lona(5.35, 8.15);
  // translucent mesh in the middle
  caja(2.95, 5.35, 8.62, 10.16, 0.17, 0.22, 'liso', 0x807b73);
  cuad([3.0, 9.65, 0.16], [5.3, 9.3, 0.16], [5.3, 9.55, 0.16], [3.0, 9.95, 0.16], 'liso', 0x9a8e7b);
  for (let i = 1; i < 4; i++) pano('frente', 2.95 + i * 0.6, 2.98 + i * 0.6, 8.64, 10.14, 0.155, 'liso', 0x6b675f);

  // party wall (right) and back wall
  caja(8.3, XD, 8.6, 10.12, 0.45, ZB, 'ladrillo', BLOQUE);
  caja(XI, 8.3, 8.6, 10.1, 13.9, ZB, 'ladrillo', BLOQUE);
  // left side open: low kerb, railing, posts
  caja(XI, XI + 0.15, 8.6, 8.85, 0.28, 13.9, 'concreto', CEM);
  baranda('izq', 0.3, 13.9, 8.85, XI + 0.08, { alto: 0.75, color: 0xd5d5d0, cada: 0.6 });
  for (let i = 1; i <= 4; i++) {
    const z = 0.2 + i * 2.75;
    caja(XI + 0.04, XI + 0.12, 8.6, 10.3, z, z + 0.08, 'metal', 0x3c4149);
    caja(XI + 0.04, 8.4, 10.12, 10.2, z, z + 0.08, 'metal', 0x3c4149);
    caja(3.96, 4.04, 10.15, 11.3, z, z + 0.08, 'metal', 0x3c4149);
  }

  // ---------- GABLED METAL ROOF, ridge front to back ----------
  const RX = 4.0, RY = 11.36, YI = 10.2, YD = 10.32, Z0 = -0.2, Z1 = 14.18;
  cuad([0.02, YI, Z0], [RX, RY, Z0], [RX, RY, Z1], [0.02, YI, Z1], 'metal', 0x4a4a5c);
  cuad([RX, RY, Z0], [8.48, YD, Z0], [8.48, YD, Z1], [RX, RY, Z1], 'metal', 0x4a4a5c);
  const yI = x => YI + (RY - YI) * (x - 0.02) / (RX - 0.02);
  const yD = x => RY + (YD - RY) * (x - RX) / (8.48 - RX);
  // corrugation ribs and translucent sheets
  for (let z = 0.5; z < 14; z += 0.9) {
    cuad([0.03, yI(0.03) + 0.02, z], [RX, RY + 0.02, z], [RX, RY + 0.02, z + 0.06], [0.03, yI(0.03) + 0.02, z + 0.06], 'metal', 0x6d4a48);
    cuad([RX, RY + 0.02, z], [8.47, YD + 0.02, z], [8.47, YD + 0.02, z + 0.06], [RX, RY + 0.02, z + 0.06], 'metal', 0x6d4a48);
  }
  [3.3, 6.9, 10.5].forEach(z => {
    [0.015, -0.015].forEach(d => {
      cuad([0.9, yI(0.9) + d, z], [3.1, yI(3.1) + d, z], [3.1, yI(3.1) + d, z + 0.75], [0.9, yI(0.9) + d, z + 0.75], 'liso', 0xd8cfae);
      cuad([5.0, yD(5.0) + d, z], [7.4, yD(7.4) + d, z], [7.4, yD(7.4) + d, z + 0.75], [5.0, yD(5.0) + d, z + 0.75], 'liso', 0xd8cfae);
    });
  });
  // blue gable, front and back
  [-0.18, 14.12].forEach(z => cuad([0.03, 10.08, z], [4.1, 10.08, z], [8.47, 10.12, z], [RX, RY - 0.01, z], 'liso', AZUL));
  cuad([0.03, 10.08, 0.12], [8.47, 10.08, 0.12], [8.47, 10.08, -0.18], [0.03, 10.08, -0.18], 'liso', 0x1c2848);
  // edge trims
  cuad([0.02, YI - 0.12, Z0], [RX, RY - 0.12, Z0], [RX, RY + 0.02, Z0], [0.02, YI + 0.02, Z0], 'metal', 0x1c2a50);
  cuad([RX, RY - 0.12, Z0], [8.48, YD - 0.12, Z0], [8.48, YD + 0.02, Z0], [RX, RY + 0.02, Z0], 'metal', 0x1c2a50);
  cuad([0.02, YI - 0.14, Z0], [0.02, YI - 0.14, Z1], [0.02, YI + 0.01, Z1], [0.02, YI + 0.01, Z0], 'metal', 0x1c2a50);
  cuad([8.48, YD - 0.2, Z0], [8.48, YD - 0.2, Z1], [8.48, YD + 0.01, Z1], [8.48, YD + 0.01, Z0], 'metal', 0x2a2d38);

  // ---------- LEFT SIDE ----------
  caja(XI - 0.04, XI + 0.02, 5.42, 5.65, 0, ZB, 'liso', 0xc9c4ba);
  [[3.65, 5.0], [6.5, 7.95]].forEach(([y0, y1]) => {
    ventana('izq', 2.6, 6.8, y0, y1, XI, { vidrio: 0x46535a, marco: 0xd4d3cd, nx: 4 });
    ventana('izq', 8.2, 11.8, y0, y1, XI, { vidrio: 0x46535a, marco: 0xd4d3cd, nx: 4 });
    caja(XI - 0.1, XI, y0 - 0.1, y0, 2.5, 6.9, 'concreto', CEM);
    caja(XI - 0.1, XI, y0 - 0.1, y0, 8.1, 11.9, 'concreto', CEM);
  });
  pano('izq', 1.1, ZB, 0, 0.5, XI - 0.012, 'liso', 0x8f8a82);
  [4.4, 9.0, 13.7].forEach(z => caja(XI - 0.05, XI, 0, 2.42, z, z + 0.35, 'liso', BLANCO));
  ventana('izq', 5.4, 8.2, 0.95, 2.15, XI, { vidrio: 0x3b464b, marco: 0xc9c8c2, nx: 3 });
  for (let i = 1; i < 14; i++) caja(XI - 0.1, XI - 0.08, 0.95, 2.15, 5.4 + i * 0.2, 5.42 + i * 0.2, 'metal', 0x55585a);
  caja(XI - 0.1, XI, 0.95, 0.99, 5.4, 8.2, 'metal', 0x55585a);
  caja(XI - 0.1, XI, 2.11, 2.15, 5.4, 8.2, 'metal', 0x55585a);
  caja(XI - 0.04, XI, 0, 2.15, 10.3, 11.25, 'metal', 0x4b4038);

  // ---------- BACK ----------
  caja(XI, XD, 5.42, 5.65, ZB, ZB + 0.04, 'concreto', CEM);
  caja(XI, XD, 2.42, 2.68, ZB, ZB + 0.04, 'concreto', CEM);
  [3.65, 6.5].forEach(y0 => {
    ventana('fondo', 1.3, 3.7, y0, y0 + 1.4, ZB, { vidrio: 0x46535a, marco: 0xc9c8c2, nx: 3 });
    ventana('fondo', 5.2, 7.6, y0, y0 + 1.4, ZB, { vidrio: 0x46535a, marco: 0xc9c8c2, nx: 3 });
  });
  ventana('fondo', 5.2, 7.6, 1.0, 2.15, ZB, { vidrio: 0x3b464b, marco: 0xc9c8c2, nx: 3 });
  caja(2.0, 2.95, 0, 2.15, ZB, ZB + 0.04, 'metal', 0x4b4038);
}
