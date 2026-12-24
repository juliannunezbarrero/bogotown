export const medidas = { ancho: 13.9, fondo: 7.2, alto: 7.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x1d1f24, NEGRO2 = 0x282b31, MADERA = 0x4e2620, MADERA2 = 0x5a2d25;
  const BLANCO = 0xe9e8e4, ROJO = 0xc93a35, VID = 0x2b343b, METAL = 0xa9adb0;
  const XS = 2.1, XE = 9.8, Z0 = 0.35, ZB = 7.2;

  // ---------- Low corner volume with terrace ----------
  caja(1.0, XS, 0, 3.7, Z0, ZB, 'liso', NEGRO);
  caja(0.1, 1.0, 2.75, 3.7, Z0, ZB, 'liso', NEGRO);
  caja(0.1, 1.0, 0, 2.75, Z0, 0.85, 'liso', NEGRO);
  caja(0.1, 1.0, 0, 2.75, 2.95, ZB, 'liso', NEGRO);
  // recessed entrance
  ventana('izq', 0.95, 2.85, 0.05, 2.65, 1.0, {vidrio: VID, marco: 0x111214, nx: 2});
  // side street shopfront
  ventana('izq', 3.3, 4.5, 0.3, 2.55, 0.1, {vidrio: 0x3a444b, marco: 0x111214});
  pano('izq', 3.5, 4.3, 0.6, 2.35, 0.04, 'liso', 0xb98a3c);
  pano('izq', 3.6, 4.2, 1.0, 1.6, 0.03, 'liso', 0x7c3a20);
  pano('izq', 3.6, 4.2, 1.8, 2.2, 0.03, 'liso', 0xe6d9b4);
  ventana('izq', 4.8, 5.5, 0.05, 2.55, 0.1, {vidrio: VID, marco: 0x111214});
  caja(0.05, 0.1, 0.3, 2.3, 5.8, 6.8, 'liso', 0xb3202a);
  aviso('izq', 5.85, 6.75, 1.65, 2.15, 0.04, 'Broaster', {fondo: 0xb3202a, tinta: 0xffffff});
  pano('izq', 5.95, 6.65, 0.95, 1.5, 0.04, 'liso', 0xc98a3a);
  aviso('izq', 5.85, 6.75, 0.4, 0.8, 0.04, '20%', {fondo: 0xb3202a, tinta: 0xf2c53a});
  // fascia
  caja(0.05, XS, 3.62, 3.72, Z0 - 0.05, ZB, 'liso', NEGRO2);
  caja(0.05, 0.1, 2.75, 2.82, Z0, ZB, 'liso', NEGRO2);
  aviso('izq', 4.1, 6.9, 2.95, 3.45, 0.07, 'www.akikiriki.com', {fondo: NEGRO, tinta: 0xf2f2f2});
  // front of the low volume
  ventana('frente', 0.65, 1.8, 0.35, 2.5, Z0, {vidrio: VID, marco: 0x111214, nx: 2});
  // terrace
  techo(0.1, XS, Z0, ZB, 3.73, 'concreto', 0x6d6a66);
  baranda('izq', Z0 + 0.05, ZB - 0.05, 3.72, 0.14, {alto: 0.95, color: 0xc4c8ca, vidrio: 0xaebbc0});
  baranda('frente', 0.14, XS - 0.2, 3.72, Z0 + 0.05, {alto: 0.95, color: 0xc4c8ca, vidrio: 0xaebbc0});
  baranda('fondo', 0.14, XS - 0.2, 3.72, ZB - 0.05, {alto: 0.95, color: 0xc4c8ca, vidrio: 0xaebbc0});
  // dark umbrellas
  for (const cz of [2.0, 4.6]) {
    const cx = 1.0, r = 0.82, rz = 1.15, yb = 5.3, yt = 5.8;
    caja(cx - 0.03, cx + 0.03, 3.72, yt, cz - 0.03, cz + 0.03, 'metal', 0x33353a);
    caja(cx - 0.25, cx + 0.25, 3.72, 3.8, cz - 0.25, cz + 0.25, 'concreto', 0x3a3a3c);
    const c = [[cx - r, yb, cz - rz], [cx + r, yb, cz - rz], [cx + r, yb, cz + rz], [cx - r, yb, cz + rz]];
    const t = [[cx - 0.03, yt, cz - 0.03], [cx + 0.03, yt, cz - 0.03], [cx + 0.03, yt, cz + 0.03], [cx - 0.03, yt, cz + 0.03]];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      cuad(c[i], c[j], t[j], t[i], 'liso', i % 2 ? 0x1c1c20 : 0x26262b);
    }
  }

  // ---------- Main volume clad in timber slats ----------
  caja(XS, XE, 0, 6.45, 0, ZB, 'liso', 0x17171b);
  techo(XS + 0.05, XE - 0.05, 0.05, ZB - 0.05, 6.47, 'concreto', 0x74726e);
  // glazing behind the slats
  ventana('frente', 2.5, 4.3, 0.5, 2.7, 0, {vidrio: VID, marco: 0x141418, nx: 2});
  ventana('frente', 4.5, 5.8, 0.5, 2.7, 0, {vidrio: 0x66717a, marco: 0x9a9c9c, nx: 2, ny: 2});
  ventana('frente', 6.0, 8.1, 0.5, 2.7, 0, {vidrio: VID, marco: 0x141418, nx: 2});
  ventana('frente', 8.35, 9.6, 0.5, 2.7, 0, {vidrio: 0x7d8990, marco: 0xb0b2b2, nx: 2, ny: 3});
  // front slats
  const N = 18, W = 0.21;
  for (let i = 0; i < N; i++) {
    const x = XS - 0.16 + i * (XE - XS + 0.16 - W) / (N - 1);
    caja(x, x + W, 0.05, 6.9, -0.22, 0.02, 'liso', i % 3 === 1 ? MADERA2 : MADERA);
  }
  // concealed rails that hold the slats and lettering
  for (const y of [0.15, 2.95, 3.27, 3.75, 4.2, 4.85, 5.3, 6.35]) {
    caja(XS, XE, y, y + 0.07, -0.2, 0, 'metal', 0x201a1b);
  }
  // slats wrapping round over the terrace
  for (let i = 0; i < 15; i++) {
    const z = 0.28 + i * (ZB - 0.28 - W) / 14;
    caja(XS - 0.16, XS + 0.02, 3.7, 6.9, z, z + W, 'liso', i % 3 === 1 ? MADERA2 : MADERA);
  }
  caja(XS - 0.12, XS, 6.35, 6.42, 0, ZB, 'metal', 0x201a1b);

  // ---------- Lettering made of strokes ----------
  const zl = -0.24;
  const trazo = (x0, y0, x1, y1, g, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * g / 2, ny = dx / l * g / 2;
    cuad([x0 + nx, y0 + ny, zl], [x1 + nx, y1 + ny, zl], [x1 - nx, y1 - ny, zl], [x0 - nx, y0 - ny, zl], 'liso', col);
  };
  const L = {
    A: [0.62, [[0.08, 0, 0.31, 1], [0.54, 0, 0.31, 1], [0.16, 0.3, 0.46, 0.3]]],
    K: [0.62, [[0.09, 0, 0.09, 1], [0.12, 0.42, 0.52, 1], [0.24, 0.55, 0.54, 0]]],
    I: [0.2, [[0.1, 0, 0.1, 1]]],
    R: [0.6, [[0.09, 0, 0.09, 1], [0.09, 0.92, 0.46, 0.92], [0.46, 0.98, 0.46, 0.44], [0.09, 0.48, 0.46, 0.48], [0.27, 0.46, 0.5, 0]]],
    P: [0.58, [[0.09, 0, 0.09, 1], [0.09, 0.92, 0.46, 0.92], [0.46, 0.98, 0.46, 0.44], [0.09, 0.48, 0.46, 0.48]]],
    T: [0.6, [[0.3, 0, 0.3, 1], [0.02, 0.92, 0.58, 0.92]]]
  };
  const escribir = (txt, cx, y, alto, esc, g, gap) => {
    let w = -gap;
    for (const ch of txt) w += (ch === ' ' ? 0.3 : L[ch][0]) * esc + gap;
    let x = cx - w / 2;
    for (const ch of txt) {
      if (ch !== ' ') {
        for (const s of L[ch][1]) trazo(x + s[0] * esc, y + s[1] * alto, x + s[2] * esc, y + s[3] * alto, g, BLANCO);
      }
      x += (ch === ' ' ? 0.3 : L[ch][0]) * esc + gap;
    }
  };
  const CX = 5.85;
  escribir('AKIKIRIKI', CX, 3.62, 0.76, 1, 0.15, 0.07);
  trazo(CX - 0.75, 3.49, CX + 0.75, 3.49, 0.03, BLANCO);
  escribir('PARA TI', CX, 3.15, 0.25, 0.36, 0.05, 0.04);

  // red hen logo
  const q = (a, b, c, d, col) => cuad(
    [CX + a[0], 4.55 + a[1], zl], [CX + b[0], 4.55 + b[1], zl],
    [CX + c[0], 4.55 + c[1], zl], [CX + d[0], 4.55 + d[1], zl], 'liso', col);
  q([-0.5, 0.62], [-0.3, 0.3], [0.3, 0.3], [0.46, 0.62], ROJO);
  q([-0.3, 0.3], [-0.12, 0.2], [0.14, 0.2], [0.3, 0.3], ROJO);
  q([-0.5, 0.62], [-0.2, 0.62], [-0.42, 0.85], [-0.6, 0.95], ROJO);
  q([0.08, 0.62], [0.46, 0.62], [0.42, 1.0], [0.2, 1.0], ROJO);
  q([0.42, 0.92], [0.58, 0.84], [0.42, 0.8], [0.4, 0.84], ROJO);
  q([0.2, 1.0], [0.42, 1.0], [0.44, 1.15], [0.16, 1.13], ROJO);
  trazo(-0.08 + CX, 4.78, -0.08 + CX, 4.53, 0.04, ROJO);
  trazo(0.1 + CX, 4.78, 0.1 + CX, 4.53, 0.04, ROJO);
  trazo(-0.16 + CX, 4.53, 0.18 + CX, 4.53, 0.04, ROJO);

  // ---------- Black wing on the right ----------
  caja(XE, 13.9, 0, 6.25, 0.3, ZB, 'liso', NEGRO);
  for (let i = 1; i < 21; i++) {
    caja(XE, 13.9, i * 0.295, i * 0.295 + 0.035, 0.27, 0.3, 'liso', NEGRO2);
  }
  caja(XE, 13.9, 6.2, 6.32, 0.24, 0.5, 'metal', 0x2e3137);
  techo(XE, 13.9, 0.5, 3.0, 6.27, 'concreto', 0x74726e);
  // flush service door
  caja(12.0, 13.1, 0.05, 2.25, 0.24, 0.3, 'liso', 0x15161a);
  caja(12.08, 13.02, 0.1, 2.17, 0.22, 0.24, 'metal', 0x23262b);
  caja(12.88, 12.94, 1.0, 1.2, 0.18, 0.22, 'metal', METAL);
  // wall spotlights
  caja(11.2, 11.42, 5.4, 5.6, 0.1, 0.3, 'metal', 0x0f1012);
  caja(10.0, 10.12, 4.1, 4.2, 0.18, 0.3, 'metal', 0xb8babb);

  // white set-back rooftop block
  caja(XE, 12.9, 6.25, 7.1, 3.0, ZB, 'liso', 0xc9cac7);
  caja(XE, 12.9, 7.05, 7.15, 2.95, ZB, 'concreto', 0xa9aaa7);
  // kitchen exhaust duct
  caja(13.05, 13.6, 6.25, 6.9, 2.2, 2.8, 'metal', METAL);
  caja(13.15, 13.5, 6.9, 7.35, 2.3, 2.7, 'metal', 0xb9bdbf);
  caja(13.02, 13.63, 7.35, 7.5, 2.15, 2.85, 'metal', METAL);
  caja(13.17, 13.48, 7.5, 7.65, 2.3, 2.7, 'metal', 0x8f9396);
  caja(12.85, 13.2, 6.4, 6.75, 2.3, 3.1, 'metal', METAL);

  // ---------- Roof edges, back and party wall ----------
  caja(XS, XE, 6.4, 6.65, 7.0, ZB, 'liso', NEGRO2);
  caja(XE - 0.15, XE, 6.4, 6.65, 0.02, ZB, 'liso', NEGRO2);
  caja(4.2, 5.4, 6.45, 7.05, 4.2, 5.2, 'metal', 0x9da1a3);
  caja(7.0, 7.8, 6.45, 6.85, 4.8, 5.6, 'metal', 0x8d9193);
  pano('fondo', XS, 13.9, 0, 6.2, 7.2, 'concreto', 0x4a4b4e);
}
