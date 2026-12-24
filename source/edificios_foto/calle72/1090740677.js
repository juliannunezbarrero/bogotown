export const medidas = { ancho: 16, fondo: 27.4, alto: 8.15 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d6cc, SUCIO = 0xb9b5aa, TEJA = 0xa8694c, TEJA2 = 0x8a4f38, TEJA3 = 0xbb7f60;
  const GRIS = 0x74736e, OSC = 0x3f3b37, MARRON = 0x65564a, TINTA = 0x24242a, VID = 0x2f3a40;

  // ---------- Ground floor: long street gallery and stepped rear volumes ----------
  caja(0.5, 3.8, 0, 3.1, 0.25, 8.75, 'liso', MARRON);
  caja(0.5, 6.1, 0, 3.1, 8.75, 18.0, 'liso', MARRON);
  caja(0.5, 7.9, 0, 3.1, 18.0, 19.65, 'liso', MARRON);
  caja(0.5, 12.3, 0, 3.1, 19.65, 22.65, 'liso', MARRON);
  caja(0.5, 15.9, 0, 3.1, 22.65, 27.3, 'liso', MARRON);
  // light rendered skins on the hidden sides
  pano('der', 0.3, 8.7, 0, 3.1, 3.82, 'concreto', SUCIO);
  pano('der', 8.8, 17.9, 0, 3.1, 6.12, 'concreto', SUCIO);
  pano('der', 22.7, 27.25, 0, 3.1, 15.92, 'concreto', SUCIO);
  pano('fondo', 0.55, 15.85, 0, 3.1, 27.32, 'concreto', SUCIO);

  // gallery roof sheets
  caja(0.32, 3.8, 3.1, 3.22, 0.2, 8.75, 'metal', 0x85847e);
  caja(0.32, 6.1, 3.1, 3.22, 8.75, 18.0, 'metal', 0x85847e);
  caja(0.32, 7.9, 3.1, 3.22, 18.0, 19.65, 'metal', 0x85847e);
  caja(0.32, 12.3, 3.1, 3.22, 19.65, 22.65, 'metal', 0x85847e);
  caja(0.32, 15.9, 3.1, 3.22, 22.65, 27.3, 'metal', 0x85847e);
  // low rear parapets
  caja(7.0, 15.9, 3.22, 3.55, 27.1, 27.3, 'concreto', SUCIO);
  caja(15.7, 15.9, 3.22, 3.55, 22.65, 27.1, 'concreto', SUCIO);

  // projecting weathered fascia along the street side
  caja(0.32, 0.52, 2.5, 3.1, 0.2, 27.3, 'metal', GRIS);
  caja(0.29, 0.34, 3.08, 3.2, 0.2, 27.3, 'metal', 0x4c4b48);
  caja(0.31, 0.34, 2.46, 2.54, 0.2, 27.3, 'metal', OSC);
  for (let k = 0; k < 18; k++) {
    const z = 0.7 + k * 1.5;
    caja(0.3, 0.34, 2.54, 3.08, z, z + 0.05, 'metal', 0x5c5a55);
  }

  // concrete plinth
  caja(0.42, 0.52, 0, 0.3, 3.3, 27.3, 'concreto', 0x6e6a63);

  // street side bays: posts, timber/metal panels and faded posters
  const z0 = 3.4, n = 16, paso = (27.25 - z0) / n;
  const tonos = [0x6f5c4b, 0x7c6551, 0x5a4d43, 0x84705c, 0x66523f];
  for (let i = 0; i <= n; i++) {
    const z = Math.min(z0 + i * paso, 27.18);
    caja(0.38, 0.52, 0, 2.5, z, z + 0.1, 'metal', OSC);
  }
  for (let i = 0; i < n; i++) {
    const a = z0 + i * paso + 0.14, b = a + paso - 0.18;
    if (i === 5 || i === 11) {
      // roller shutters
      pano('izq', a, b, 0.3, 2.45, 0.48, 'metal', 0x5b5d5c);
      for (let k = 0; k < 10; k++) {
        pano('izq', a, b, 0.42 + k * 0.2, 0.46 + k * 0.2, 0.465, 'metal', 0x3d3f3f);
      }
    } else {
      rejilla(a, b, 0.35, 2.42, 2, 2, (a0, a1, y0, y1, c, d) => {
        pano('izq', a0, a1, y0, y1, 0.48, 'liso', tonos[(i * 3 + c * 2 + d) % 5]);
        if ((i + c + d) % 3 === 0) {
          pano('izq', a0 + 0.1, a1 - 0.1, y0 + 0.15, y1 - 0.15, 0.465, 'liso', 0x9a8973);
        }
      }, { margenX: 0.03, margenY: 0.03 });
    }
  }

  // corner stall on the street side: dark opening with pink posters
  pano('izq', 1.0, 3.3, 0, 2.48, 0.48, 'liso', 0x36322f);
  ventana('izq', 2.35, 3.2, 0.9, 2.3, 0.48, { vidrio: VID, marco: OSC, nx: 2 });
  rejilla(1.05, 2.25, 0.35, 2.35, 2, 3, (a0, a1, y0, y1, c, d) => {
    pano('izq', a0, a1, y0, y1, 0.46, 'liso', (c + d) % 2 ? 0xb9657c : 0xc98593);
    pano('izq', a0 + 0.08, a1 - 0.08, y0 + 0.3, y0 + 0.38, 0.445, 'liso', 0xe8dcd8);
  }, { margenX: 0.03, margenY: 0.04 });
  caja(0.4, 0.75, 0, 2.5, 0.2, 0.95, 'concreto', 0x80827f);

  // ---------- Main (narrow) front: ground floor ----------
  caja(0.35, 3.8, 2.5, 3.1, 0.14, 0.27, 'metal', 0x687068);
  aviso('frente', 0.5, 1.65, 2.6, 3.0, 0.12, 'Calle 72', { fondo: 0x2f5a48, tinta: 0xffffff });
  pano('frente', 0.75, 3.78, 0, 2.5, 0.235, 'liso', 0x85847f);
  rejilla(0.55, 1.75, 0.3, 2.4, 2, 3, (a0, a1, y0, y1, c, d) => {
    const col = [0xc9d4d6, 0xd0763a, 0x6f8f9b, 0xd9c9b5, 0xb75f4e, 0x3b3a3d];
    pano('frente', a0, a1, y0, y1, 0.185, 'liso', col[(c * 2 + d) % 6]);
    pano('frente', a0 + 0.08, a1 - 0.08, y0 + 0.12, y0 + 0.2, 0.17, 'liso', 0xf0ebe0);
  }, { margenX: 0.02, margenY: 0.03 });
  caja(0.5, 1.8, 0, 2.5, 0.2, 0.27, 'liso', 0x85847f);
  aviso('frente', 1.9, 2.55, 1.65, 2.4, 0.2, '50 Mts', { fondo: 0xe8c21f, tinta: 0xb3221c });
  ventana('frente', 1.88, 2.58, 0.45, 1.58, 0.235, { vidrio: VID, marco: OSC });
  // entrance
  ventana('frente', 2.7, 3.65, 0.05, 2.4, 0.235, { vidrio: VID, marco: 0x2e2c2a, nx: 2, ny: 2 });

  // ---------- White upper storey, set back behind the gallery ----------
  const ZF = 22.0;
  caja(1.4, 3.8, 3.2, 5.9, 4.2, 8.75, 'liso', BLANCO);
  caja(1.4, 6.1, 3.2, 5.9, 8.75, ZF, 'liso', BLANCO);
  // high party wall behind the narrow part
  caja(3.68, 3.8, 5.85, 7.0, 4.2, 8.8, 'liso', SUCIO);
  // gable ends
  cuad([3.7, 5.88, 8.76], [6.1, 5.88, 8.76], [3.8, 7.0, 8.76], [3.7, 7.0, 8.76], 'liso', SUCIO);
  cuad([1.4, 5.88, ZF], [6.1, 5.88, ZF], [3.8, 7.02, ZF], [3.7, 7.02, ZF], 'liso', BLANCO);
  // damp stain and base band
  pano('izq', 4.2, ZF, 3.22, 3.5, 1.385, 'liso', 0xa7a398);
  pano('izq', 4.2, ZF, 5.62, 5.85, 1.385, 'liso', 0xc3beb1);

  // street side upper windows
  const vent = [[18.0, 19.7], [12.2, 13.7], [8.5, 9.5], [4.9, 6.5]];
  for (let i = 0; i < vent.length; i++) {
    const a = vent[i][0], b = vent[i][1];
    ventana('izq', a, b, 3.95, 5.4, 1.4, { vidrio: 0x3c4649, marco: 0x57524c, nx: 2, ny: i === 2 ? 1 : 2, grosor: 0.08 });
    caja(1.28, 1.42, 3.85, 3.94, a - 0.08, b + 0.08, 'concreto', 0xa5a197);
    for (let k = 1; k < 6; k++) {
      const z = a + (b - a) * k / 6;
      caja(1.32, 1.35, 3.93, 5.42, z - 0.012, z + 0.012, 'metal', 0x3b3936);
    }
    caja(1.32, 1.4, 5.4, 5.45, a, b, 'metal', 0x3b3936);
  }

  // graffiti lettering
  aviso('izq', 14.2, 17.6, 3.65, 5.35, 1.375, 'CEES', { fondo: 0xd9d6cc, tinta: TINTA });
  aviso('izq', 9.9, 11.8, 3.7, 5.2, 1.375, 'ORO', { fondo: 0xd9d6cc, tinta: 0x3a3b45 });
  aviso('izq', 6.8, 8.2, 3.8, 5.0, 1.375, 'MR', { fondo: 0xd9d6cc, tinta: TINTA });
  aviso('izq', 20.0, 21.7, 3.8, 5.1, 1.375, 'SKE', { fondo: 0xd9d6cc, tinta: 0x4a4a50 });

  // ---------- Clay tile roof ----------
  const xe = 0.95, ye = 5.75, xr = 3.75, yr = 7.05, zi = 4.2, zf = 22.3;
  cuad([xe, ye, zi], [xe, ye, zf], [xr, yr, zf], [xr, yr, zi], 'liso', TEJA);
  cuad([xr, yr, 8.72], [xr, yr, zf], [6.1, 5.93, zf], [6.1, 5.93, 8.72], 'liso', TEJA);
  // raised tile courses
  for (let i = 0; i < 60; i++) {
    const z = zi + 0.05 + i * 0.3;
    if (z + 0.16 > zf) break;
    const col = i % 4 === 1 ? TEJA3 : TEJA2;
    cuad([xe, ye + 0.01, z], [xr, yr + 0.01, z], [xr, yr + 0.07, z + 0.08], [xe, ye + 0.07, z + 0.08], 'liso', col);
    cuad([xe, ye + 0.07, z + 0.08], [xr, yr + 0.07, z + 0.08], [xr, yr + 0.01, z + 0.16], [xe, ye + 0.01, z + 0.16], 'liso', TEJA3);
    if (z > 8.8) {
      cuad([xr, yr + 0.02, z], [6.1, 5.95, z], [6.1, 5.95, z + 0.14], [xr, yr + 0.02, z + 0.14], 'liso', TEJA2);
    }
  }
  // ridge and eave
  caja(xr - 0.1, xr + 0.05, yr - 0.06, yr + 0.1, zi, zf, 'liso', TEJA2);
  caja(xe, xe + 0.05, ye - 0.1, ye + 0.01, zi, zf, 'liso', 0x5b4236);
  caja(xe, 1.42, ye - 0.1, ye - 0.05, zi, zf, 'liso', 0x7b6a5b);
  for (let i = 0; i < 24; i++) {
    const z = zi + 0.2 + i * 0.75;
    caja(xe + 0.04, 1.42, ye - 0.18, ye - 0.09, z, z + 0.08, 'liso', 0x54402f);
  }

  // ---------- Corner tower with its own hipped roof ----------
  caja(1.3, 3.8, 3.2, 7.0, 0.25, 4.25, 'liso', BLANCO);
  pano('izq', 0.25, 4.2, 3.22, 3.5, 1.285, 'liso', 0xa7a398);
  pano('frente', 1.3, 3.8, 3.22, 3.5, 0.235, 'liso', 0xa7a398);
  // front windows of the upper storey
  ventana('frente', 1.55, 2.45, 3.95, 5.5, 0.25, { vidrio: VID, marco: 0x57524c, nx: 2, ny: 2 });
  ventana('frente', 2.7, 3.6, 3.95, 5.5, 0.25, { vidrio: VID, marco: 0x57524c, nx: 2, ny: 2 });
  caja(1.45, 3.7, 3.84, 3.94, 0.14, 0.27, 'concreto', 0xa5a197);
  // moulding under the turret
  caja(1.24, 3.8, 5.85, 5.97, 0.19, 4.25, 'liso', 0xc3beb1);
  // small graffiti text on the turret
  aviso('izq', 1.0, 3.6, 4.8, 5.4, 1.27, 'MIL MAS', { fondo: 0xd9d6cc, tinta: TINTA });
  aviso('izq', 1.3, 3.3, 4.0, 4.6, 1.27, 'POETAS', { fondo: 0xd9d6cc, tinta: 0x44444a });

  const tx0 = 0.92, tx1 = 4.0, tz0 = -0.12, tz1 = 4.6, ty = 7.0, tp = 8.02, cx = 2.46, ca = 1.7, cb = 2.8;
  caja(tx0, tx1, 6.9, 7.0, tz0, tz1, 'liso', 0x6a5243);
  cuad([tx0, ty, tz0], [tx0, ty, tz1], [cx, tp, cb], [cx, tp, ca], 'liso', TEJA);
  cuad([tx1, ty, tz0], [tx1, ty, tz1], [cx, tp, cb], [cx, tp, ca], 'liso', TEJA);
  cuad([tx0, ty, tz0], [tx1, ty, tz0], [cx + 0.02, tp, ca], [cx - 0.02, tp, ca], 'liso', TEJA3);
  cuad([tx0, ty, tz1], [tx1, ty, tz1], [cx + 0.02, tp, cb], [cx - 0.02, tp, cb], 'liso', TEJA);
  // tile courses, clipped to the hips
  for (let i = 0; i < 15; i++) {
    const z = tz0 + 0.1 + i * 0.31;
    let t = 1;
    if (z < ca) t = (z - tz0) / (ca - tz0);
    if (z > cb) t = (tz1 - z) / (tz1 - cb);
    t = Math.max(0.03, Math.min(1, t));
    const y = ty + (tp - ty) * t;
    const xl = tx0 + (cx - tx0) * t, xd = tx1 + (cx - tx1) * t;
    cuad([tx0, ty + 0.03, z], [xl, y + 0.03, z], [xl, y + 0.03, z + 0.12], [tx0, ty + 0.03, z + 0.12], 'liso', TEJA2);
    cuad([tx1, ty + 0.03, z], [xd, y + 0.03, z], [xd, y + 0.03, z + 0.12], [tx1, ty + 0.03, z + 0.12], 'liso', TEJA2);
  }
  for (let i = 0; i < 10; i++) {
    const x = tx0 + 0.1 + i * 0.3;
    let t = x < cx ? (x - tx0) / (cx - tx0) : (tx1 - x) / (tx1 - cx);
    t = Math.max(0.03, Math.min(1, t));
    const y = ty + (tp - ty) * t, zq = tz0 + (ca - tz0) * t;
    cuad([x, ty + 0.03, tz0], [x + 0.12, ty + 0.03, tz0], [x + 0.12, y + 0.03, zq], [x, y + 0.03, zq], 'liso', TEJA2);
  }
  caja(cx - 0.08, cx + 0.08, tp - 0.08, tp + 0.08, ca - 0.05, cb + 0.05, 'liso', TEJA2);

  // ---------- Inferred right side and back ----------
  for (let i = 0; i < 3; i++) {
    const z = 10.2 + i * 3.8;
    ventana('der', z, z + 1.3, 4.0, 5.3, 6.1, { vidrio: VID, marco: 0x57524c, nx: 2 });
  }
  ventana('fondo', 2.1, 3.3, 4.0, 5.3, ZF, { vidrio: VID, marco: 0x57524c, nx: 2 });
  ventana('fondo', 4.2, 5.4, 4.0, 5.3, ZF, { vidrio: VID, marco: 0x57524c, nx: 2 });
  for (let i = 0; i < 4; i++) {
    const x = 1.8 + i * 3.6;
    ventana('fondo', x, x + 1.5, 1.1, 2.4, 27.3, { vidrio: VID, marco: 0x57524c, nx: 2 });
  }
}
