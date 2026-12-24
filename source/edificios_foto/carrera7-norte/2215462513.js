export const medidas = { ancho: 37.6, fondo: 33.9, alto: 6.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xa32630, BLANCO = 0xd9dad8, NEGRO = 0x292a2d, NEGRO2 = 0x1c1d20;
  const GRIS = 0x8d8e8c, LETRA = 0xe0452b, VID = 0x35424a, VIDC = 0x5d7480, LAM = 0xa3a8aa;

  // ================= D1 STORE (left, deep volume) =================
  const L = 0.15, R = 15.05, B = 33.6;
  caja(L, R, 0, 5.2, 1.75, B, 'liso', BLANCO);
  // parapets
  caja(L, R, 4.05, 5.9, 1.5, 1.8, 'liso', ROJO);
  caja(L, L + 0.2, 5.1, 5.9, 1.8, B, 'liso', ROJO);
  caja(R - 0.2, R, 5.1, 5.9, 1.8, B, 'liso', ROJO);
  caja(L + 0.2, R - 0.2, 5.1, 5.9, B - 0.2, B, 'liso', ROJO);
  // low pitched metal roof hidden behind the parapet
  const xm = (L + R) / 2;
  cuad([L + 0.2, 5.25, 1.8], [xm, 5.75, 1.8], [xm, 5.75, B - 0.2], [L + 0.2, 5.25, B - 0.2], 'metal', LAM);
  cuad([xm, 5.75, 1.8], [R - 0.2, 5.25, 1.8], [R - 0.2, 5.25, B - 0.2], [xm, 5.75, B - 0.2], 'metal', LAM);
  // front: white lintel, columns, red portal at the right
  caja(L, 14.0, 3.3, 4.05, 1.57, 1.8, 'liso', BLANCO);
  caja(14.0, R, 0, 4.05, 1.5, 1.8, 'liso', ROJO);
  caja(L, 0.6, 0, 3.3, 1.57, 1.8, 'liso', BLANCO);
  const cols = [0.6, 3.25, 5.9, 8.6, 11.3, 14.0];
  for (let i = 0; i < 5; i++) {
    const a = cols[i] + (i ? 0.15 : 0), b = cols[i + 1] - (i < 4 ? 0.15 : 0);
    if (i < 4) caja(b, b + 0.3, 0, 3.3, 1.57, 1.8, 'liso', BLANCO);
    if (i === 1) {
      // entrance
      ventana('frente', a, b, 0.05, 2.4, 1.75, {vidrio: VID, marco: 0xe6e7e5, nx: 2, ny: 1});
      ventana('frente', a, b, 2.4, 3.3, 1.75, {vidrio: VID, marco: 0xe6e7e5, nx: 2, ny: 1});
      aviso('frente', a + 0.5, b - 0.5, 2.6, 3.0, 1.66, 'ABIERTO', {fondo: 0x1d2b22, tinta: 0x67e05a});
    } else {
      caja(a, b, 0, 0.4, 1.62, 1.8, 'concreto', GRIS);
      ventana('frente', a, b, 0.4, 3.3, 1.75, {vidrio: VIDC, marco: 0xe6e7e5, nx: 2, ny: 3});
    }
  }
  // D1 logo box
  caja(7.45, 9.85, 3.85, 6.15, 1.36, 1.6, 'liso', 0xf0f0ee);
  aviso('frente', 7.55, 9.75, 3.95, 6.05, 1.34, 'D1', {fondo: 0xd3202c, tinta: 0xffffff});

  // left side: red upper cladding, white wall, high windows
  caja(0.07, 0.2, 4.05, 5.9, 1.55, B, 'liso', ROJO);
  caja(0.09, 0.2, 0, 0.7, 1.8, B, 'concreto', GRIS);
  const nb = 7, paso = (B - 1.8) / nb;
  for (let i = 0; i < nb; i++) {
    const z0 = 1.8 + i * paso;
    if (i) caja(0.06, 0.2, 0, 4.05, z0 - 0.17, z0 + 0.17, 'liso', ROJO);
    ventana('izq', z0 + 0.6, z0 + paso - 0.6, 2.65, 3.65, L, {vidrio: VIDC, marco: 0xe6e7e5, nx: 4, ny: 1});
  }
  // right side, behind Miamarket
  for (let i = 0; i < 6; i++) {
    const z0 = 6.8 + i * 4.4;
    ventana('der', z0 + 0.9, z0 + 3.5, 3.0, 3.8, R, {vidrio: VIDC, marco: 0xd0d2d1, nx: 3, ny: 1});
  }
  pano('der', 6.7, B, 0, 0.6, R + 0.02, 'concreto', GRIS);
  // back
  pano('fondo', L, R, 0, 0.6, B + 0.02, 'concreto', GRIS);
  pano('fondo', L, R, 4.05, 5.9, B + 0.02, 'liso', ROJO);
  pano('fondo', 5.6, 9.6, 0.02, 3.4, B + 0.04, 'metal', 0x8b9093);
  for (let k = 1; k < 8; k++) pano('fondo', 5.6, 9.6, k * 0.42, k * 0.42 + 0.04, B + 0.06, 'metal', 0x5f6467);
  ventana('fondo', 1.5, 4.0, 2.6, 3.6, B, {vidrio: VIDC, marco: 0xd0d2d1, nx: 3});
  ventana('fondo', 11.2, 13.7, 2.6, 3.6, B, {vidrio: VIDC, marco: 0xd0d2d1, nx: 3});

  // ================= MIAMARKET (black volume) =================
  const M0 = R, M1 = 30.0, F = 1.5, G = 2.05, MB = 6.45;
  caja(M0, M1, 0, 5.0, G, MB, 'liso', NEGRO);
  caja(M0, M1, 3.35, 5.45, F, G + 0.05, 'liso', NEGRO);
  caja(M0, M1, 5.0, 5.45, MB - 0.2, MB, 'liso', NEGRO);
  techo(M0, M1, G + 0.05, MB - 0.2, 5.02, 'concreto', 0x77787a);
  pano('frente', M0, M1, 5.37, 5.45, F - 0.02, 'metal', 0x3b3c40);
  for (const x of [18.5, 22.2, 25.9]) pano('frente', x, x + 0.03, 3.35, 5.37, F - 0.01, 'liso', NEGRO2);
  // recessed shopfront
  const bays = [15.05, 18.35, 21.55, 24.95, 28.85];
  for (let i = 0; i < 5; i++) caja(bays[i], bays[i] + 0.28, 0, 3.35, F + 0.08, G + 0.05, 'liso', NEGRO2);
  for (let i = 0; i < 4; i++) {
    const a = bays[i] + 0.28, b = bays[i + 1], m = (a + b) / 2;
    if (i === 0 || i === 2) {
      // sliding doors in the middle
      ventana('frente', a, m - 0.8, 0.25, 2.55, G, {vidrio: VID, marco: NEGRO2, nx: 1, ny: 2});
      ventana('frente', m - 0.8, m + 0.8, 0.04, 2.55, G, {vidrio: 0x46545b, marco: 0x47494c, nx: 2, ny: 1});
      ventana('frente', m + 0.8, b, 0.25, 2.55, G, {vidrio: VID, marco: NEGRO2, nx: 1, ny: 2});
    } else {
      ventana('frente', a, b, 0.25, 2.55, G, {vidrio: VID, marco: NEGRO2, nx: 4, ny: 2});
    }
    ventana('frente', a, b, 2.55, 3.35, G, {vidrio: VID, marco: NEGRO2, nx: 4, ny: 1});
  }
  // light side entrance next to the restaurant
  pano('frente', 29.13, 30.0, 0, 3.35, G - 0.02, 'liso', 0xb9b8ae);
  ventana('frente', 29.25, 29.9, 0.04, 2.3, G - 0.02, {vidrio: 0x59666a, marco: 0x55575a});
  pano('frente', 29.4, 29.75, 2.55, 2.9, G - 0.05, 'liso', 0xe2b92e);
  // hanging department signs
  const letrero = (a, b, t) => {
    caja(a, b, 2.65, 3.36, F + 0.06, F + 0.2, 'liso', NEGRO2);
    aviso('frente', a + 0.03, b - 0.03, 2.68, 3.33, F + 0.04, t, {fondo: NEGRO2, tinta: 0xf4f4f2});
  };
  letrero(15.7, 18.2, 'LICORERA');
  letrero(21.85, 24.3, 'CARNES');
  letrero(25.6, 28.7, 'PANADERÍA');
  // main sign and M emblem
  aviso('frente', 20.0, 27.4, 3.75, 5.05, F - 0.03, 'MIAMARKET', {fondo: NEGRO, tinta: LETRA});
  const e = F - 0.03, t = 0.27;
  cuad([18.45, 3.9, e], [18.45 + t, 4.08, e], [18.45 + t, 4.9, e], [18.45, 4.9, e], 'liso', LETRA);
  cuad([19.65 - t, 4.08, e], [19.65, 3.9, e], [19.65, 4.9, e], [19.65 - t, 4.9, e], 'liso', LETRA);
  cuad([18.45, 4.9, e - 0.01], [19.05, 4.36, e - 0.01], [19.05, 4.7, e - 0.01], [18.76, 4.95, e - 0.01], 'liso', LETRA);
  cuad([19.05, 4.36, e - 0.01], [19.65, 4.9, e - 0.01], [19.34, 4.95, e - 0.01], [19.05, 4.7, e - 0.01], 'liso', LETRA);
  cuad([18.8, 3.98, e], [19.05, 3.78, e], [19.05, 4.12, e], [18.8, 4.32, e], 'liso', LETRA);
  cuad([19.05, 3.78, e], [19.3, 3.98, e], [19.3, 4.32, e], [19.05, 4.12, e], 'liso', LETRA);

  // ================= RESTAURANT (projecting, slightly taller) =================
  const P = 1.05, Q = 1.3, X1 = 36.75, XF = 37.5, RB = 6.6, H = 5.8;
  caja(M1, X1, 0, 5.35, Q, RB, 'liso', NEGRO);
  caja(M1, X1, 3.55, H, P, Q + 0.05, 'liso', NEGRO);
  caja(M1, M1 + 0.2, 5.3, H, Q + 0.05, RB, 'liso', NEGRO);
  caja(M1 + 0.2, X1, 5.3, H, RB - 0.2, RB, 'liso', NEGRO);
  techo(M1 + 0.2, X1, Q + 0.05, RB - 0.2, 5.37, 'concreto', 0x77787a);
  // oblique right end following the lot line
  pano('frente', X1, XF, 3.55, H, P, 'liso', NEGRO);
  pano('frente', X1, XF, 0, 3.55, P, 'liso', NEGRO2);
  cuad([XF, 0, P], [X1 + 0.02, 0, RB], [X1 + 0.02, H, RB], [XF, H, P], 'liso', 0x47494d);
  cuad([X1, H, P], [XF, H, P], [X1 + 0.02, H, RB], [X1, H, RB], 'metal', 0x3b3c40);
  // panel joints on the oblique side
  const lado = (s) => XF + (X1 + 0.02 - XF) * s + 0.012;
  for (let i = 1; i < 5; i++) {
    const s = i / 5, s2 = s + 0.008, za = P + (RB - P) * s, zb = P + (RB - P) * s2;
    cuad([lado(s), 0, za], [lado(s2), 0, zb], [lado(s2), H, zb], [lado(s), H, za], 'liso', 0x303236);
  }
  pano('frente', M1, XF, H - 0.08, H, P - 0.02, 'metal', 0x3b3c40);
  pano('frente', 33.75, 33.78, 3.55, 3.85, P - 0.01, 'liso', NEGRO2);
  // glass front
  const rb = [30.0, 32.2, 34.5, 36.6];
  for (let i = 0; i < 4; i++) caja(rb[i], rb[i] + 0.2, 0, 3.55, P + 0.02, Q + 0.05, 'liso', NEGRO2);
  for (let i = 0; i < 3; i++) {
    const a = rb[i] + 0.2, b = rb[i + 1], y = i === 1 ? 0.04 : 0.3;
    ventana('frente', a, b, y, 2.5, Q, {vidrio: VID, marco: i === 1 ? 0x55575a : NEGRO2, nx: 2, ny: i === 1 ? 1 : 2});
    ventana('frente', a, b, 2.5, 3.55, Q, {vidrio: VID, marco: NEGRO2, nx: 2, ny: 1});
  }
  // sign: red over white lettering
  aviso('frente', 31.0, 35.0, 4.7, 5.3, P - 0.03, 'RESTAURANTE', {fondo: NEGRO, tinta: LETRA});
  aviso('frente', 31.0, 35.0, 4.0, 4.65, P - 0.03, 'PARRILLA', {fondo: NEGRO, tinta: 0xf4f4f2});

  // ================= back of the black volume =================
  pano('fondo', M0, M1, 0, 0.5, MB + 0.02, 'concreto', GRIS);
  pano('fondo', M1, X1, 0, 0.5, RB + 0.02, 'concreto', GRIS);
  for (let i = 0; i < 4; i++) {
    const a = 16.3 + i * 3.4;
    ventana('fondo', a, a + 1.8, 2.5, 3.3, MB, {vidrio: VID, marco: 0x55575a, nx: 2});
  }
  pano('fondo', 32.6, 33.7, 0.02, 2.2, RB + 0.04, 'metal', 0x5f6467);
  // rooftop equipment, below or near the parapet line
  caja(26.5, 27.7, 5.0, 5.4, 3.4, 4.5, 'metal', 0xa9acad);
  caja(33.0, 34.2, 5.35, 5.75, 3.6, 4.7, 'metal', 0xa9acad);
}
