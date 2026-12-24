export const medidas = { ancho: 9.0, fondo: 23.6, alto: 9.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIEDRA = 0xcbb68f, JUNTA = 0xa8946f, CLARA = 0xd6c5a2, REVOQUE = 0xc2b59b;
  const BLANCO = 0xe9e9ea, NEGRO = 0x24262a, ALERO = 0xb09c7c, BORDE = 0x6b5d4c;
  const VID = 0x4a5a5c, VERDE = 0x8fa89c, LAD = 0x9a5a45;
  const ZF = 18, XM = 4.9, ZR = 5;

  // ---------- Main volumes ----------
  caja(0, XM, 0, 6.28, 0, ZF, 'liso', PIEDRA);
  caja(XM, 9, 0, 4.3, 1.0, ZF, 'liso', PIEDRA);
  caja(XM, 9, 4.3, 7.3, -0.7, ZF, 'liso', PIEDRA);

  // Rendered party walls and back
  pano('izq', 0.05, ZF, 0, 6.28, -0 + 0.0, 'concreto', REVOQUE);
  pano('fondo', 0, XM, 0, 6.28, ZF + 0.01, 'concreto', REVOQUE);
  pano('fondo', XM, 9, 0, 7.3, ZF + 0.01, 'concreto', REVOQUE);

  // ---------- Stone coursing ----------
  function sillares(a0, a1, y0, y1, p, h, w) {
    const filas = Math.max(1, Math.round((y1 - y0) / h));
    const dh = (y1 - y0) / filas;
    for (let r = 0; r < filas; r++) {
      const yb = y0 + r * dh;
      if (r > 0) pano('frente', a0, a1, yb - 0.009, yb + 0.009, p - 0.008, 'liso', JUNTA);
      const des = (r % 2) * w * 0.5;
      let k = 0;
      for (let x = a0 + des; x < a1 - 0.08; x += w) {
        if (x > a0 + 0.08) pano('frente', x - 0.007, x + 0.007, yb, yb + dh, p - 0.008, 'liso', JUNTA);
        const fin = Math.min(x + w, a1);
        if ((k + r * 2) % 3 === 0 && fin - x > 0.2) {
          pano('frente', x + 0.01, fin - 0.01, yb + 0.012, yb + dh - 0.012, p - 0.005, 'liso', CLARA);
        }
        k++;
      }
    }
  }
  sillares(0, 2.2, 2.95, 5.75, 0, 0.4, 1.1);
  sillares(2.2, 4.5, 2.95, 4.08, 0, 0.38, 1.1);
  sillares(4.5, XM, 0, 5.75, 0, 0.4, 0.8);
  sillares(XM, 9, 4.5, 5.52, -0.7, 0.34, 0.85);
  sillares(XM, 5.35, 5.52, 6.85, -0.7, 0.44, 0.8);
  sillares(8.2, 9, 5.52, 6.85, -0.7, 0.44, 0.8);
  sillares(XM, 9, 6.85, 7.4, -0.7, 0.28, 1.2);

  // ---------- Left wing: eave and corrugated roof ----------
  caja(0, XM, 5.75, 6.28, -0.55, 0, 'liso', ALERO);
  caja(0, XM, 6.2, 6.32, -0.62, 0, 'metal', 0x817a70);
  const yRoof = 7.7;
  inclinado(0, XM, 6.32, -0.62, yRoof, ZR, 'metal', 0x9da0a0);
  inclinado(0, XM, yRoof, ZR, 6.28, ZF, 'metal', 0x92958f);
  for (let i = 0; i < 20; i++) {
    const x = 0.06 + i * 0.245;
    inclinado(x, x + 0.09, 6.335, -0.62, yRoof + 0.015, ZR, 'metal', i % 4 === 0 ? 0x74787a : 0xb9bcba);
    inclinado(x, x + 0.09, yRoof + 0.015, ZR, 6.295, ZF, 'metal', 0x7f8382);
  }
  caja(0, XM, yRoof - 0.06, yRoof + 0.06, ZR - 0.12, ZR + 0.12, 'metal', 0x888b8a);
  // gable ends
  for (const x of [0.01, XM - 0.01]) {
    cuad([x, 6.28, -0.6], [x, 6.28, ZR], [x, yRoof, ZR], [x, 6.32, -0.6], 'concreto', REVOQUE);
    cuad([x, 6.28, ZR], [x, 6.28, ZF], [x, 6.29, ZF], [x, yRoof, ZR], 'concreto', REVOQUE);
  }

  // Dark green water tank on a small plinth
  const tx = 3.4, tz = 6.2, tr = 0.58, tb = 7.65, tt = 8.95, N = 12;
  caja(tx - 0.65, tx + 0.65, 7.1, tb, tz - 0.65, tz + 0.65, 'concreto', 0x8d8a82);
  for (let i = 0; i < N; i++) {
    const a = i * 2 * Math.PI / N, b = (i + 1) * 2 * Math.PI / N;
    const ax = Math.cos(a), az = Math.sin(a), bx = Math.cos(b), bz = Math.sin(b);
    cuad([tx + tr * ax, tb, tz + tr * az], [tx + tr * bx, tb, tz + tr * bz],
         [tx + tr * bx, tt - 0.15, tz + tr * bz], [tx + tr * ax, tt - 0.15, tz + tr * az],
         'liso', i % 2 ? 0x2f4a3c : 0x365445);
    cuad([tx + tr * ax, tt - 0.15, tz + tr * az], [tx + tr * bx, tt - 0.15, tz + tr * bz],
         [tx + 0.2 * bx, tt, tz + 0.2 * bz], [tx + 0.2 * ax, tt, tz + 0.2 * az], 'liso', 0x2b4337);
  }
  caja(tx - 0.2, tx + 0.2, tt - 0.1, tt + 0.05, tz - 0.2, tz + 0.2, 'liso', 0x26392f);

  // ---------- Right wing: parapet, flat roof ----------
  techo(XM, 9, -0.7, ZF, 7.31, 'concreto', 0x8f8b83);
  caja(XM, 9, 7.3, 7.5, -0.7, -0.5, 'liso', PIEDRA);
  caja(XM, XM + 0.15, 7.3, 7.5, -0.5, ZF, 'concreto', REVOQUE);
  caja(8.85, 9, 7.3, 7.5, -0.5, ZF, 'concreto', REVOQUE);
  caja(XM, 9, 7.3, 7.5, ZF - 0.15, ZF, 'concreto', REVOQUE);
  caja(XM - 0.05, 9, 7.5, 7.58, -0.76, -0.46, 'concreto', BORDE);
  caja(XM - 0.04, XM + 0.18, 7.5, 7.56, -0.46, ZF, 'concreto', BORDE);
  caja(8.82, 9, 7.5, 7.56, -0.46, ZF, 'concreto', BORDE);

  // Raised stone bands below the upper window
  caja(XM, 9, 5.08, 5.13, -0.735, -0.7, 'liso', CLARA);
  caja(XM, 9, 4.68, 4.73, -0.735, -0.7, 'liso', CLARA);
  // Canopy slab over the entrance
  caja(4.5, 9, 4.24, 4.42, -1.15, 0, 'concreto', 0x8b8172);
  caja(4.5, 9, 4.38, 4.46, -1.2, -0.7, 'metal', 0x6f675c);
  caja(XM, 9, 4.2, 4.3, 0, 1.0, 'liso', 0xd8d2c4);

  // ---------- Windows, upper floors ----------
  function reja(a0, a1, y0, y1, p, n) {
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      caja(x - 0.012, x + 0.012, y0, y1, p - 0.05, p, 'metal', NEGRO);
    }
    for (const f of [0.3, 0.7]) {
      const y = y0 + (y1 - y0) * f;
      caja(a0, a1, y - 0.012, y + 0.012, p - 0.045, p, 'metal', NEGRO);
    }
    for (let i = 1; i < n; i += 2) {
      const x = a0 + (a1 - a0) * i / n, y = y0 + (y1 - y0) * (i % 4 === 1 ? 0.62 : 0.4);
      const d = Math.min(0.08, (a1 - a0) / n * 0.8);
      cuad([x - d, y, p - 0.055], [x, y - 0.13, p - 0.055], [x + d, y, p - 0.055], [x, y + 0.13, p - 0.055], 'metal', NEGRO);
    }
  }
  const o = { vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.08 };
  // left window: narrow + wide + narrow, transoms on the narrow lights
  ventana('frente', 2.2, 2.72, 4.15, 5.25, 0, o);
  ventana('frente', 2.2, 2.72, 5.25, 5.66, 0, { vidrio: 0xaab4b2, marco: BLANCO, grosor: 0.06, saliente: 0.08 });
  ventana('frente', 2.72, 4.03, 4.15, 5.66, 0, { vidrio: VID, marco: BLANCO, grosor: 0.06, saliente: 0.08, nx: 2 });
  ventana('frente', 4.03, 4.5, 4.15, 5.25, 0, o);
  ventana('frente', 4.03, 4.5, 5.25, 5.66, 0, { vidrio: 0xaab4b2, marco: BLANCO, grosor: 0.06, saliente: 0.08 });
  reja(2.27, 2.65, 4.21, 5.19, 0, 4);
  reja(2.79, 3.96, 4.21, 5.42, 0, 10);
  reja(4.1, 4.43, 4.21, 5.19, 0, 4);
  caja(2.12, 4.58, 4.07, 4.15, -0.12, 0, 'liso', CLARA);

  // right window: casement + two wide panes + narrow light
  const q = { vidrio: VERDE, marco: BLANCO, grosor: 0.05, saliente: 0.07 };
  ventana('frente', 5.35, 5.77, 5.6, 6.4, -0.7, { vidrio: VID, marco: BLANCO, grosor: 0.075, saliente: 0.13 });
  ventana('frente', 5.35, 5.77, 6.4, 6.77, -0.7, q);
  ventana('frente', 5.77, 6.75, 5.6, 6.77, -0.7, q);
  ventana('frente', 6.75, 7.72, 5.6, 6.77, -0.7, q);
  ventana('frente', 7.72, 8.2, 5.6, 6.4, -0.7, q);
  ventana('frente', 7.72, 8.2, 6.4, 6.77, -0.7, q);
  caja(5.28, 8.27, 5.53, 5.6, -0.8, -0.7, 'liso', CLARA);

  // ---------- Garage: white folding metal door with dark slots ----------
  const g0 = 0.3, g1 = 4.5;
  caja(g0, g1, 0, 2.9, -0.05, 0, 'metal', BLANCO);
  caja(g0 - 0.05, g1 + 0.05, 2.82, 2.92, -0.1, 0, 'metal', 0xd9dadc);
  const hoja = (g1 - g0) / 4;
  for (let i = 0; i < 4; i++) {
    const a = g0 + i * hoja;
    caja(a, a + 0.05, 0, 2.82, -0.085, -0.05, 'metal', 0xd2d4d7);
    caja(a + hoja - 0.05, a + hoja, 0, 2.82, -0.085, -0.05, 'metal', 0xd2d4d7);
    pano('frente', a + 0.12, a + hoja - 0.12, 0.96, 0.99, -0.056, 'metal', 0xb9bcc0);
    for (let j = 0; j < 3; j++) {
      const c = a + 0.12 + (hoja - 0.24) * (j + 0.5) / 3;
      ventana('frente', c - 0.1, c + 0.1, 1.15, 2.6, -0.05, { vidrio: 0x2c3438, marco: BLANCO, grosor: 0.025, saliente: 0.03 });
      for (let k = 0; k < 3; k++) {
        const y = 1.45 + k * 0.4;
        caja(c - 0.05, c + 0.05, y, y + 0.05, -0.085, -0.05, 'metal', BLANCO);
      }
    }
  }
  caja(3.85, 3.9, 1.05, 1.2, -0.12, -0.05, 'metal', 0x777777);

  // ---------- Recessed raised entrance ----------
  for (let i = 0; i < 6; i++) {
    caja(XM, 6.65, i * 0.2, (i + 1) * 0.2, -0.85 + i * 0.24, 1.0, 'concreto', i % 2 ? 0xaaa294 : 0xb5ad9f);
  }
  caja(6.65, 9, 0, 1.2, -0.45, 1.0, 'ladrillo', LAD);
  caja(6.6, 9, 1.2, 1.27, -0.5, 1.0, 'concreto', 0xb5ad9f);
  sillares(6.7, 9, 1.27, 2.4, 1.0, 0.38, 0.8);
  // door and grilled side light
  caja(5.15, 6.02, 1.2, 3.75, 0.93, 1.0, 'metal', BLANCO);
  for (let k = 0; k < 3; k++) {
    caja(5.27, 5.9, 1.4 + k * 0.75, 2.0 + k * 0.75, 0.91, 0.93, 'metal', 0xdadbde);
  }
  caja(5.88, 5.93, 2.1, 2.35, 0.86, 0.93, 'metal', 0x8a7a4c);
  ventana('frente', 6.02, 6.6, 1.2, 3.75, 1.0, { vidrio: 0x3b4648, marco: BLANCO, grosor: 0.07, saliente: 0.07, ny: 2 });
  reja(6.09, 6.53, 1.3, 3.68, 1.0, 4);
  ventana('frente', 5.15, 6.6, 3.75, 4.2, 1.0, { vidrio: 0x9aa6a4, marco: BLANCO, nx: 3 });
  // grilled window on the right
  ventana('frente', 6.95, 8.2, 2.45, 4.1, 1.0, { vidrio: 0x9c9a86, marco: BLANCO, nx: 2 });
  reja(7.02, 8.13, 2.52, 4.03, 1.0, 9);
  ventana('frente', 8.2, 8.8, 2.45, 4.1, 1.0, { vidrio: VERDE, marco: BLANCO, ny: 2 });
  // right party wall enclosing the porch
  caja(8.88, 9, 0, 4.3, -0.45, 1.0, 'liso', PIEDRA);
  // house number and lamp
  caja(4.62, 4.8, 3.55, 3.7, -0.03, 0, 'metal', 0x2f5a48);
  caja(6.55, 6.8, 4.12, 4.2, 0.2, 0.45, 'liso', 0xf3efdf);

  // Downpipes and wall cable
  caja(0.04, 0.12, 0, 5.75, -0.09, 0, 'metal', 0x6f6759);
  caja(5.02, 5.05, 4.42, 7.5, -0.73, -0.7, 'liso', 0x3a3733);

  // ---------- White front fence, on the paved forecourt ----------
  const zf = -1.42;
  caja(0, 9, 0, 0.06, -1.48, 0, 'ladrillo', 0xa8695a);
  caja(0, 9, 0.06, 0.2, zf - 0.05, zf + 0.05, 'concreto', 0xa39c90);
  for (const y of [0.28, 0.82, 1.02, 2.2]) {
    caja(0, 9, y, y + 0.05, zf - 0.025, zf + 0.025, 'metal', BLANCO);
  }
  const nb = 60, db = 9 / nb;
  for (let i = 0; i < nb; i++) {
    const x = (i + 0.5) * db;
    caja(x - 0.012, x + 0.012, 0.18, 2.4, zf - 0.012, zf + 0.012, 'metal', BLANCO);
    cuad([x - 0.022, 2.38, zf], [x + 0.022, 2.38, zf], [x + 0.003, 2.52, zf], [x - 0.003, 2.52, zf], 'metal', BLANCO);
    if (i < nb - 1) {
      // scallops below the rails
      for (const y of [2.2, 0.82]) {
        for (let s = 0; s < 3; s++) {
          const a = Math.PI * s / 3, b = Math.PI * (s + 1) / 3, cx = x + db / 2, r = db / 2;
          const x1 = cx - r * Math.cos(a), x2 = cx - r * Math.cos(b);
          const y1 = y - 0.11 * Math.sin(a), y2 = y - 0.11 * Math.sin(b);
          cuad([x1, y1 - 0.012, zf - 0.013], [x2, y2 - 0.012, zf - 0.013],
               [x2, y2 + 0.012, zf - 0.013], [x1, y1 + 0.012, zf - 0.013], 'metal', BLANCO);
        }
      }
    }
  }
  for (const x of [0.05, 3.2, 4.0, 5.6, 8.95]) {
    caja(x - 0.05, x + 0.05, 0.05, 2.58, zf - 0.05, zf + 0.05, 'metal', BLANCO);
    caja(x - 0.03, x + 0.03, 2.58, 2.68, zf - 0.03, zf + 0.03, 'metal', BLANCO);
  }
  // mailbox on the gate
  caja(3.4, 3.85, 1.2, 1.48, zf - 0.03, zf + 0.2, 'metal', 0xf2f2f0);
  pano('frente', 3.47, 3.78, 1.38, 1.41, zf - 0.035, 'liso', 0x44464a);
  // side returns of the fence
  for (const x of [0.03, 8.97]) {
    for (const y of [0.28, 1.02, 2.2]) {
      caja(x - 0.02, x + 0.02, y, y + 0.05, zf, 0, 'metal', BLANCO);
    }
    for (let i = 1; i < 9; i++) {
      const z = zf + i * 0.155;
      caja(x - 0.012, x + 0.012, 0.05, 2.45, z - 0.012, z + 0.012, 'metal', BLANCO);
    }
  }

  // ---------- Back facade (inferred) ----------
  const pb = ZF + 0.01;
  const bo = { vidrio: VID, marco: BLANCO, nx: 3 };
  ventana('fondo', 0.8, 3.0, 3.9, 5.3, pb, bo);
  ventana('fondo', 5.7, 8.1, 5.2, 6.6, pb, bo);
  ventana('fondo', 0.8, 3.6, 0.1, 2.4, pb, { vidrio: VID, marco: BLANCO, nx: 4 });
  ventana('fondo', 6.6, 8.2, 1.2, 2.5, pb, { vidrio: VID, marco: BLANCO, nx: 2 });
  caja(5.2, 6.1, 0, 2.3, ZF, ZF + 0.06, 'metal', BLANCO);
  caja(0, XM, 6.15, 6.29, ZF, ZF + 0.15, 'metal', 0x817a70);
}
