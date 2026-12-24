export const medidas = { ancho: 28.2, fondo: 16.6, alto: 25.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c7f6b, BR2 = 0xa98c76, BRD = 0x7d6455, CON = 0xb5a898;
  const WH = 0xd9d6cf, DK = 0x2a2725, GL = 0x35424a, MR = 0x2e2b29, GR = 0x4a5f35;
  const G = 3.1, H = 2.85, N = 6, T = G + H * N; // T = 20.2
  const XL = 0.7, XR = 27.8, ZB = 15.2;

  // ---------- Main volumes ----------
  caja(XL, 3.6, 0, T, 2.6, ZB, 'ladrillo', BRD);          // recessed left strip
  caja(3.6, 8.5, 0, T + 1.0, 0.7, 6, 'ladrillo', BR);     // tall blank brick wall
  caja(3.6, 8.5, 0, T, 6, ZB, 'ladrillo', BR);
  caja(8.5, 17.2, 0, T, 2.3, ZB, 'ladrillo', BR);         // balcony bay 1
  caja(17.2, 26.6, 0, T, 3.1, ZB, 'ladrillo', BR);        // balcony bay 2
  caja(26.6, XR, 0, T + 0.75, 1.75, ZB - 0.2, 'ladrillo', BR); // right end pier
  caja(26.6, XR, 0, T + 0.75, ZB - 0.2, ZB, 'ladrillo', BR);
  caja(16.9, 17.2, 0, T + 0.75, 0.6, 2.3, 'ladrillo', BR2);    // fin between bays
  caja(3.55, 8.55, T + 1.0, T + 1.12, 0.66, 6.05, 'concreto', CON);

  // ---------- Balconies ----------
  const bays = [
    { a: 8.5, b: 16.9, z: 0.45, w: 2.3 },
    { a: 17.2, b: 26.6, z: 1.55, w: 3.1 }
  ];
  for (let i = 0; i <= N; i++) {
    const f = G + H * i;
    for (const q of bays) {
      caja(q.a, q.b, f - 0.25, f, q.z + 0.2, q.w, 'concreto', CON);
      caja(q.a, q.b, f - 0.3, f + 0.75, q.z, q.z + 0.2, 'ladrillo', BR2);
      caja(q.a, q.b, f + 0.75, f + 0.81, q.z - 0.03, q.z + 0.23, 'concreto', CON);
      if (i === N) continue;
      baranda('frente', q.a + 0.05, q.b - 0.05, f + 0.81, q.z + 0.1, { alto: 0.32, color: MR, cada: 0.6 });
      const m = (q.a + q.b) / 2;
      // sliding doors, two apartments' rooms per bay
      ventana('frente', q.a + 0.3, m - 0.35, f + 0.05, f + 2.4, q.w, { vidrio: GL, marco: MR, nx: 3, ny: 1 });
      ventana('frente', m + 0.35, q.b - 0.3, f + 0.05, f + 2.4, q.w, { vidrio: GL, marco: MR, nx: 3, ny: 1 });
      // planting behind the parapets
      const s = (i % 2) ? q.a + 0.6 : m + 0.5;
      caja(s, s + 2.6, f, f + 1.0, q.z + 0.2, q.z + 0.5, 'liso', GR);
    }
    if (i < N) {
      // left recessed strip
      ventana('frente', 1.05, 3.25, f + 0.75, f + 2.3, 2.6, { vidrio: GL, marco: MR, nx: 2, ny: 1 });
      caja(XL, 3.6, f - 0.25, f, 2.45, 2.6, 'concreto', CON);
      // narrow openings in the end pier
      ventana('frente', 26.95, 27.45, f + 0.8, f + 2.2, 1.75, { vidrio: GL, marco: MR, nx: 1, ny: 1 });
    }
  }

  // ---------- Ground floor ----------
  ventana('frente', 1.05, 3.25, 0.9, 2.5, 2.6, { vidrio: GL, marco: MR, nx: 2, ny: 1 });
  // dark service door in the brick wall
  caja(4.1, 5.5, 0, 2.45, 0.66, 0.7, 'metal', DK);
  caja(4.0, 5.6, 2.45, 2.6, 0.64, 0.7, 'concreto', CON);
  // lobby entrance in bay 1
  ventana('frente', 8.9, 11.3, 0.5, 2.5, 2.3, { vidrio: GL, marco: MR, nx: 3, ny: 1 });
  ventana('frente', 11.8, 14.2, 0.05, 2.6, 2.3, { vidrio: 0x46565e, marco: MR, nx: 2, ny: 1, grosor: 0.1 });
  caja(11.6, 14.4, 2.6, 2.75, 1.2, 2.3, 'metal', MR);
  caja(11.6, 14.4, 0, 0.05, 1.0, 2.3, 'concreto', CON);
  ventana('frente', 14.7, 16.6, 0.5, 2.5, 2.3, { vidrio: GL, marco: MR, nx: 2, ny: 1 });
  // garage gates in bay 2
  for (const g of [[17.7, 21.3], [21.9, 25.3]]) {
    caja(g[0], g[1], 0, 2.5, 3.04, 3.1, 'metal', DK);
    for (let k = 1; k < 8; k++) {
      const y = k * 0.31;
      caja(g[0], g[1], y, y + 0.04, 3.01, 3.04, 'metal', 0x47413d);
    }
  }
  // columns under the balconies
  caja(8.5, 8.9, 0, G - 0.3, 0.6, 1.0, 'ladrillo', BR);
  caja(21.4, 21.8, 0, G - 0.25, 1.75, 2.15, 'ladrillo', BR);
  caja(26.2, 26.6, 0, G - 0.25, 1.75, 2.15, 'ladrillo', BR);
  // front planters
  for (const p of [[9.0, 11.3], [14.7, 16.8]]) {
    caja(p[0], p[1], 0, 0.5, 0.8, 1.5, 'ladrillo', BRD);
    caja(p[0] + 0.08, p[1] - 0.08, 0.5, 0.9, 0.88, 1.42, 'liso', GR);
  }

  // ---------- Right side ----------
  for (let i = 0; i < N; i++) {
    const f = G + H * i;
    for (const w of [[3.4, 5.4], [7.0, 8.2], [9.6, 10.8], [12.2, 14.2]]) {
      ventana('der', w[0], w[1], f + 0.8, f + 2.3, XR, { vidrio: GL, marco: MR, nx: w[1] - w[0] > 1.5 ? 2 : 1, ny: 1 });
    }
    pano('der', 1.75, ZB, f - 0.25, f, XR + 0.015, 'concreto', CON);
  }
  ventana('der', 3.4, 5.4, 0.9, 2.4, XR, { vidrio: GL, marco: MR, nx: 2, ny: 1 });
  ventana('der', 12.2, 14.2, 0.9, 2.4, XR, { vidrio: GL, marco: MR, nx: 2, ny: 1 });

  // ---------- Left side: mostly blank party wall ----------
  for (let i = 0; i < N; i++) {
    const f = G + H * i;
    ventana('izq', 7.2, 8.4, f + 0.9, f + 2.2, XL, { vidrio: GL, marco: MR, nx: 1, ny: 1 });
  }

  // ---------- Back ----------
  rejilla(1.2, 27.3, G, T, 8, N, (a0, a1, y0, y1, i, j) => {
    const small = i % 4 === 1 || i % 4 === 2;
    const c = (a0 + a1) / 2, h = small ? 0.6 : 1.1;
    ventana('fondo', c - h, c + h, y0 + (small ? 1.1 : 0.7), y0 + 2.3, ZB, { vidrio: GL, marco: MR, nx: small ? 1 : 2, ny: 1 });
  }, { margenX: 0, margenY: 0 });
  for (let i = 0; i <= N; i++) {
    const f = G + H * i;
    pano('fondo', XL, XR, f - 0.25, f, ZB + 0.015, 'concreto', CON);
  }
  caja(13.4, 14.8, 0, 2.3, ZB, ZB + 0.05, 'metal', DK);
  ventana('fondo', 4, 6.2, 0.9, 2.3, ZB, { vidrio: GL, marco: MR, nx: 2, ny: 1 });
  ventana('fondo', 21, 23.2, 0.9, 2.3, ZB, { vidrio: GL, marco: MR, nx: 2, ny: 1 });

  // ---------- Roof ----------
  techo(XL, 3.6, 2.6, ZB, T + 0.01, 'concreto', 0x8f8a82);
  techo(3.6, 8.5, 6, ZB, T + 0.01, 'concreto', 0x8f8a82);
  techo(8.5, 17.2, 2.3, ZB, T + 0.01, 'concreto', 0x8f8a82);
  techo(17.2, 26.6, 3.1, ZB, T + 0.01, 'concreto', 0x8f8a82);
  caja(XL, 26.6, T, T + 0.75, ZB - 0.2, ZB, 'ladrillo', BR);
  caja(XL, XL + 0.2, T, T + 0.75, 2.8, ZB - 0.2, 'ladrillo', BRD);
  caja(XL, 3.6, T, T + 0.75, 2.6, 2.8, 'ladrillo', BRD);

  // set-back penthouse
  caja(9.5, 19.5, T, 23.2, 5, 12.5, 'liso', WH);
  caja(9.3, 19.5, 23.2, 23.4, 4.6, 12.7, 'concreto', CON);
  ventana('frente', 10, 14.2, T + 0.1, T + 2.5, 5, { vidrio: GL, marco: MR, nx: 4, ny: 1 });
  ventana('frente', 14.8, 19, T + 0.1, T + 2.5, 5, { vidrio: GL, marco: MR, nx: 4, ny: 1 });
  ventana('fondo', 11, 13.5, T + 0.8, T + 2.4, 12.5, { vidrio: GL, marco: MR, nx: 2, ny: 1 });
  ventana('fondo', 15.5, 18, T + 0.8, T + 2.4, 12.5, { vidrio: GL, marco: MR, nx: 2, ny: 1 });
  ventana('izq', 7, 9.5, T + 0.8, T + 2.4, 9.5, { vidrio: GL, marco: MR, nx: 2, ny: 1 });

  // pale lift / chimney tower with dark flues
  caja(19.5, 23.7, T, 24.4, 5.4, 10.4, 'liso', WH);
  caja(19.4, 23.8, 24.4, 24.55, 5.3, 10.5, 'concreto', CON);
  ventana('der', 7.2, 8.6, T + 1, T + 2.3, 23.7, { vidrio: GL, marco: MR, nx: 1, ny: 1 });
  for (let k = 0; k < 4; k++) {
    const x = 20.3 + k * 0.75;
    caja(x, x + 0.35, 24.55, 25.45, 6.2, 6.55, 'metal', 0x4a4745);
    caja(x - 0.06, x + 0.41, 25.45, 25.6, 6.14, 6.61, 'metal', 0x353230);
  }
}
