export const medidas = { ancho: 12, fondo: 28.2, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2c2b, VERDE = 0x1f3d33, VERDE2 = 0x294a3e, GRIS = 0xa7abab;
  const BLANCO = 0xc3bfb4, LADR = 0x8a6f5c, VID = 0x1f5a4b, VIDL = 0x347a66, MARCO = 0x1d2422;
  const XB = 9.2, ZF = 2.6, ZM = 13;

  // ---------- main volume and rear shed ----------
  caja(0, 12, 0, 0.04, 0, 28.1, 'concreto', 0x8d8b86);
  caja(0.05, XB, 0, 4.9, ZF, ZM, 'concreto', 0x8f8a80);
  caja(0.05, 11.8, 0, 3.4, ZM, 28.1, 'concreto', 0xaaa69b);
  // sloping metal roof of the shed
  inclinado(0.05, 11.8, 4.7, ZM, 3.4, 28.1, 'metal', 0x9a9d9c);
  cuad([0.05, 3.4, ZM], [0.05, 4.7, ZM], [0.05, 3.4, 28.1], [0.05, 3.4, 27.9], 'liso', 0xcfcdc6);
  cuad([11.8, 3.4, ZM], [11.8, 4.7, ZM], [11.8, 3.4, 28.1], [11.8, 3.4, 27.9], 'liso', 0xcfcdc6);
  cuad([XB, 3.4, ZM], [11.8, 3.4, ZM], [11.8, 4.7, ZM], [XB, 4.7, ZM], 'liso', 0xb9b6ac);
  for (let i = 1; i < 12; i++) {
    const x = 0.05 + i * 11.75 / 12;
    cuad([x - 0.03, 4.73, ZM], [x + 0.03, 4.73, ZM], [x + 0.03, 3.43, 28.1], [x - 0.03, 3.43, 28.1], 'metal', 0x808483);
  }

  // ---------- left party wall: worn white paint, exposed brick above ----------
  caja(0, 0.05, 0, 3.7, 1.6, 9.5, 'concreto', BLANCO);
  caja(0, 0.05, 3.7, 4.9, 1.6, 9.5, 'ladrillo', LADR);
  caja(0.05, 0.25, 0, 4.9, 1.6, ZF, 'ladrillo', LADR);
  caja(0, 0.05, 0, 3.1, 9.5, 28.1, 'concreto', 0xb7b1a4);
  caja(0, 0.05, 3.1, 3.4, 9.5, 28.1, 'ladrillo', LADR);
  // peeled paint patches
  for (let i = 0; i < 9; i++) {
    const z = 2 + i * 2.7, h = 0.35 + ((i * 7) % 5) * 0.12;
    const top = z < 8.4 ? 3.7 : 3.1;
    pano('izq', z, z + 0.9 + (i % 3) * 0.3, top - h, top, -0.0 + 0.0, 'ladrillo', 0x9b8068);
    pano('izq', z + 0.4, z + 1.5, 0, 0.25 + (i % 2) * 0.15, 0, 'concreto', 0x7d786e);
  }
  // graffiti strokes, two lines
  for (let r = 0; r < 2; r++) {
    for (let i = 0; i < 12; i++) {
      const z = 2.6 + i * 0.36, y = 1.75 - r * 0.55, d = ((i * 5 + r * 3) % 4) * 0.05;
      cuad([0, y, z], [0, y, z + 0.06], [0, y + 0.36, z + 0.1 + d], [0, y + 0.36, z + 0.04 + d], 'liso', 0x34353a);
      const yb = y + (i % 3) * 0.14;
      cuad([0, yb, z], [0, yb, z + 0.24], [0, yb + 0.05, z + 0.24], [0, yb + 0.05, z], 'liso', 0x34353a);
    }
  }

  // ---------- main roof ----------
  techo(0.05, XB, ZF, ZM, 4.92, 'concreto', 0x6d6e6b);
  caja(0.05, 0.25, 4.9, 5.1, ZF, ZM, 'concreto', 0x77736b);
  caja(XB - 0.2, XB, 4.9, 5.1, ZF, ZM, 'concreto', 0x77736b);
  caja(0.25, XB - 0.2, 4.9, 5.1, ZM - 0.2, ZM, 'concreto', 0x77736b);
  caja(5.6, 7, 4.9, 5.35, 8, 9.4, 'metal', 0x8b8f8e);
  // thin antenna
  caja(4.2, 4.5, 4.9, 5.05, 5, 5.3, 'metal', 0x555856);
  caja(4.33, 4.37, 5, 8.2, 5.13, 5.17, 'metal', 0x6c6f70);

  // ---------- dark canopy with deep fascia across the full width ----------
  caja(0, 12, 4.5, 5.6, 0, 0.3, 'concreto', NEGRO);
  caja(0, 0.25, 4.5, 5.6, 0.3, 3, 'concreto', NEGRO);
  caja(11.75, 12, 4.5, 5.6, 0.3, 3, 'concreto', NEGRO);
  caja(0.25, 11.75, 4.6, 4.95, 0.3, 3, 'concreto', 0x343635);
  caja(0.25, 11.75, 4.95, 5.6, 2.8, 3, 'concreto', NEGRO);
  caja(0, 12, 5.6, 5.65, 0, 0.32, 'metal', 0x3d3f3e);
  // weathering streaks
  for (let i = 0; i < 34; i++) {
    const x = 1.6 + i * 0.3, h = 0.25 + ((i * 7) % 6) * 0.11;
    pano('frente', x, x + 0.1 + (i % 3) * 0.05, 5.58 - h, 5.58, -0.008, 'concreto', i % 2 ? 0x454644 : 0x3a3b3a);
  }
  // small green plates at the left end
  caja(0.35, 1.0, 5.12, 5.38, -0.03, 0, 'liso', 0x3f7763);
  pano('frente', 0.42, 0.93, 5.22, 5.27, -0.035, 'liso', 0xb9cec4);
  caja(0.3, 0.68, 4.72, 4.96, -0.03, 0, 'liso', 0x4b8570);
  pano('frente', 0.36, 0.62, 4.82, 4.86, -0.035, 'liso', 0xb9cec4);

  // ---------- green pier on the left, slim post on the right ----------
  caja(0, 0.75, 0, 4.5, 0.03, 1.6, 'liso', VERDE);
  pano('frente', 0.06, 0.69, 0.1, 4.45, 0.02, 'metal', VERDE2);
  for (let i = 0; i < 5; i++) {
    const x = 0.12 + i * 0.1, y = 0.95 + (i % 2) * 0.14;
    cuad([x, y, 0.012], [x + 0.05, y, 0.012], [x + 0.13, y + 0.42, 0.012], [x + 0.08, y + 0.42, 0.012], 'liso', 0xc5cfca);
  }
  caja(11.78, 11.98, 0, 4.5, 0.04, 0.26, 'liso', 0xc9c8c2);
  caja(11.8, 12, 0, 2.5, 0.26, 28.1, 'concreto', 0xb9b4a8);

  // ---------- recessed front ----------
  // opaque bay on the left
  caja(0.25, 2.4, 0, 4.6, ZF - 0.08, ZF, 'liso', 0x6d655b);
  rejilla(0.8, 2.35, 3.2, 4.5, 2, 1, (a0, a1, y0, y1) => {
    caja(a0, a1, y0, y1, ZF - 0.12, ZF - 0.08, 'liso', 0x554f49);
  }, {margenX: 0.04, margenY: 0.04});
  caja(0.75, 2.4, 3.05, 3.17, ZF - 0.14, ZF - 0.08, 'metal', MARCO);
  // green glazing: lower band, transom and upper band
  const ejes = [2.4, 4.0, 5.65, 7.3, 9.0];
  for (let i = 0; i < 4; i++) {
    const a = ejes[i] + 0.09, b = ejes[i + 1] - 0.09;
    if (i !== 2) ventana('frente', a, b, 0.12, 2.65, ZF, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('frente', a, b, 2.75, 3.75, ZF, {vidrio: VID, marco: MARCO, nx: 1, ny: 1});
    ventana('frente', a, b, 3.8, 4.55, ZF, {vidrio: VIDL, marco: MARCO, nx: 2, ny: 1});
  }
  // double glass door
  ventana('frente', 5.74, 6.46, 0.05, 2.65, ZF, {vidrio: 0x276353, marco: MARCO});
  ventana('frente', 6.48, 7.21, 0.05, 2.65, ZF, {vidrio: 0x276353, marco: MARCO});
  caja(6.36, 6.4, 0.9, 1.6, ZF - 0.11, ZF, 'metal', 0xb5b9b8);
  caja(6.54, 6.58, 0.9, 1.6, ZF - 0.11, ZF, 'metal', 0xb5b9b8);
  // black columns
  for (const x of ejes) {
    const w = (x === 4.0 || x === 9.0) ? 0.14 : 0.07;
    caja(x - w, x + w, 0, 4.6, ZF - 0.18, ZF, 'metal', 0x202322);
  }
  caja(2.4, 9.0, 2.65, 2.75, ZF - 0.1, ZF, 'metal', MARCO);

  // ---------- right side, facing the open passage ----------
  ventana('der', ZF + 0.1, 4.3, 0.12, 4.5, XB, {vidrio: VID, marco: MARCO, nx: 1, ny: 3});
  ventana('der', 4.4, 6.1, 0.12, 4.5, XB, {vidrio: VID, marco: MARCO, nx: 1, ny: 3});
  ventana('der', 7.4, 9.2, 1.5, 2.9, XB, {vidrio: 0x35514a, marco: MARCO, nx: 2});
  ventana('der', 10.2, 12, 1.5, 2.9, XB, {vidrio: 0x35514a, marco: MARCO, nx: 2});
  // shed door at the end of the passage
  caja(9.5, 11.5, 0, 2.7, ZM - 0.06, ZM, 'metal', 0x737876);

  // ---------- back ----------
  for (let i = 0; i < 3; i++) {
    const x = 1.2 + i * 3.7;
    ventana('fondo', x, x + 2, 1.2, 2.6, 28.1, {vidrio: 0x3c4e4c, marco: 0x5a5e5d, nx: 2});
  }

  // ---------- steel fence and gates on the street line ----------
  const post = [0.82, 3.65, 6.45, 9.15, 11.72];
  for (const x of post) caja(x - 0.06, x + 0.06, 0, 2.75, 0.04, 0.16, 'metal', 0x979c9c);
  caja(6.57, 6.67, 0, 2.75, 0.04, 0.16, 'metal', 0x979c9c);
  for (let i = 0; i < 4; i++) {
    const a = post[i], b = post[i + 1];
    caja(a, b, 0.16, 0.26, 0.06, 0.13, 'metal', GRIS);
    caja(a, b, 2.1, 2.19, 0.06, 0.13, 'metal', GRIS);
    const n = 15;
    for (let k = 1; k < n; k++) {
      const x = a + (b - a) * k / n;
      caja(x - 0.026, x + 0.026, 0.1, 2.85, 0.07, 0.11, 'metal', GRIS);
    }
    // diagonal braces
    const ya = i < 2 ? 1.8 : 0.3, yb = i < 2 ? 0.3 : 1.8;
    cuad([a, ya, 0.055], [b, yb, 0.055], [b, yb + 0.1, 0.055], [a, ya + 0.1, 0.055], 'metal', 0xb4b8b8);
  }

  // round cream sign with the P
  const cx = 5.05, cy = 1.7, R = 0.38, N = 16;
  caja(cx - 0.22, cx + 0.22, cy - 0.22, cy + 0.22, 0.035, 0.08, 'liso', 0xd8d3b4);
  for (let k = 0; k < N; k += 2) {
    const p = j => [cx + R * Math.cos(j * 2 * Math.PI / N), cy + R * Math.sin(j * 2 * Math.PI / N), 0.03];
    cuad([cx, cy, 0.03], p(k), p(k + 1), p(k + 2), 'liso', 0xd8d3b4);
  }
  aviso('frente', cx - 0.2, cx + 0.2, cy - 0.24, cy + 0.24, 0.02, 'P', {fondo: 0xd8d3b4, tinta: 0x2d3029});
}
