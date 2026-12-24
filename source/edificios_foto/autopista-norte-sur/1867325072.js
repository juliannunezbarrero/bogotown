export const medidas = { ancho: 10.5, fondo: 24.4, alto: 7.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9d8d3, MURO = 0xc4c0b7, MADERA = 0x543029, MADERA2 = 0x47271f;
  const FONDO = 0x2b1916, GRIS = 0x9a9ca0, OSCURO = 0x2c2e32, VIDRIO = 0x46545a, MARCO = 0xc9cac8;
  const W = 10.5, ZF = 0.9, ZB = 12.4;

  // ---------- Main volumes ----------
  caja(0, W, 0, 6.3, ZF, ZB, 'concreto', MURO);
  caja(0, 3.55, 0, 5.2, ZB, 24.2, 'concreto', MURO);

  // Main roof: parapets and low metal gable
  caja(0, W, 6.3, 6.9, ZF, ZF + 0.18, 'concreto', MURO);
  caja(0, W, 6.3, 6.9, ZB - 0.18, ZB, 'concreto', MURO);
  caja(0, 0.18, 6.3, 6.9, ZF + 0.18, ZB - 0.18, 'concreto', MURO);
  caja(W - 0.18, W, 6.3, 6.9, ZF + 0.18, ZB - 0.18, 'concreto', MURO);
  inclinado(0.18, W - 0.18, 6.34, ZF + 0.18, 6.75, 6.6, 'metal', 0x8d9091);
  inclinado(0.18, W - 0.18, 6.34, ZB - 0.18, 6.75, 6.6, 'metal', 0x8d9091);
  caja(1.4, 2.3, 6.3, 7.6, 1.3, 2.1, 'liso', 0x3a3533);

  // Rear wing roof
  caja(0, 0.15, 5.2, 5.5, ZB, 24.2, 'concreto', MURO);
  caja(3.4, 3.55, 5.2, 5.5, ZB, 24.2, 'concreto', MURO);
  caja(0.15, 3.4, 5.2, 5.5, 24.05, 24.2, 'concreto', MURO);
  techo(0.15, 3.4, ZB, 24.05, 5.24, 'metal', 0x85888a);

  // ---------- Timber-clad upper front ----------
  const X0 = 0.25, X1 = W;
  caja(X0, X1, 2.8, 6.9, 0.1, ZF, 'liso', FONDO);
  caja(0, X0, 0, 6.9, 0.35, ZF, 'liso', BLANCO);

  const n = 30, paso = 5.1 / n;
  for (let i = 0; i < n; i++) {
    const y = 2.8 + i * paso;
    const y1 = i === n - 1 ? 7.9 : y + 0.115;
    caja(X0, X1, y, y1, 0.04, 0.1, 'liso', i % 3 === 1 ? MADERA2 : MADERA);
    if (y > 6.85) {
      caja(X0, X0 + 0.06, y, y1, 0.1, ZF, 'liso', MADERA2);
      caja(X1 - 0.06, X1, y, y1, 0.1, ZF, 'liso', MADERA2);
    }
  }
  // Posts of the open, see-through top
  for (let i = 0; i <= 8; i++) {
    const x = X0 + 0.06 + i * (X1 - X0 - 0.2) / 8;
    caja(x, x + 0.08, 6.85, 7.88, 0.1, 0.18, 'liso', MADERA2);
  }
  caja(X0 + 0.06, X0 + 0.14, 6.85, 7.88, ZF - 0.08, ZF, 'liso', MADERA2);
  caja(X1 - 0.14, X1 - 0.06, 6.85, 7.88, ZF - 0.08, ZF, 'liso', MADERA2);

  // ---------- Signs ----------
  aviso('frente', 2.15, 8.9, 5.15, 6.65, 0.025, 'MICROM', { fondo: MADERA2, tinta: 0xf1f0ee });
  aviso('frente', 5.5, 9.1, 4.45, 4.86, 0.025, 'PISOS EN MADERA', { fondo: MADERA2, tinta: 0xe4e0dc });
  aviso('frente', 5.6, 9.1, 3.95, 4.3, 0.025, 'MOBILIARIOS PARA', { fondo: MADERA2, tinta: 0xf1f0ee });
  aviso('frente', 5.35, 9.25, 3.55, 3.9, 0.025, 'RESTAURANTES-CAFETERIAS', { fondo: MADERA2, tinta: 0xf1f0ee });
  aviso('frente', 5.15, 9.4, 3.15, 3.5, 0.025, 'SILLAS-AUDITORIOS-IGLESIAS', { fondo: MADERA2, tinta: 0xf1f0ee });

  // White crescent swoosh around the M
  const N = 32, cx = 4.2, cy = 6.03, rx = 2.7, ry = 1.5;
  const punto = (t, dentro) => {
    const a = (68 + 222 * t) * Math.PI / 180;
    const g = dentro ? 0.025 + 0.3 * Math.pow(Math.sin(Math.PI * t), 1.5) : 0;
    return [cx + (rx - g) * Math.cos(a), cy + (ry - g * 0.55) * Math.sin(a), 0.01];
  };
  for (let i = 0; i < N; i++) {
    const t0 = i / N, t1 = (i + 1) / N;
    cuad(punto(t0, false), punto(t1, false), punto(t1, true), punto(t0, true), 'liso', 0xeeeeec);
  }

  // ---------- Recessed ground floor ----------
  caja(X0, W, 0, 0.06, 0.25, ZF, 'liso', 0x7d3a2f);
  caja(X0, W, 2.55, 2.8, 0.72, ZF, 'liso', BLANCO);

  // White piers
  caja(3.0, 3.4, 0, 2.55, 0.62, ZF, 'liso', BLANCO);
  caja(5.5, 5.88, 0, 2.55, 0.62, ZF, 'liso', BLANCO);
  caja(8.3, 8.55, 0, 2.55, 0.62, ZF, 'liso', BLANCO);
  caja(10.28, W, 0, 2.8, 0.35, ZF, 'liso', BLANCO);

  // Grey two-leaf metal gate with dark vertical slots
  caja(X0, 3.0, 0.06, 2.55, 0.8, ZF, 'metal', GRIS);
  for (let h = 0; h < 2; h++) {
    const a = 0.3 + h * 1.35, b = a + 1.3;
    caja(a, b, 0.1, 0.2, 0.77, 0.8, 'metal', 0xa9abae);
    caja(a, b, 2.42, 2.52, 0.77, 0.8, 'metal', 0xa9abae);
    caja(a, a + 0.07, 0.2, 2.42, 0.77, 0.8, 'metal', 0xa9abae);
    caja(b - 0.07, b, 0.2, 2.42, 0.77, 0.8, 'metal', 0xa9abae);
    for (let i = 0; i < 4; i++) {
      const x = a + 0.15 + i * 0.28;
      pano('frente', x, x + 0.14, 0.45, 2.25, 0.79, 'liso', OSCURO);
    }
  }
  caja(1.68, 1.73, 1.05, 1.3, 0.73, 0.77, 'metal', 0x44464a);

  // Shop windows and glazed parking bay
  ventana('frente', 3.4, 5.5, 0.1, 2.55, 0.88, { vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 5.88, 8.3, 0.1, 2.55, 0.88, { vidrio: VIDRIO, marco: MARCO, nx: 2, ny: 1 });
  ventana('frente', 8.55, 10.28, 0.1, 2.55, 0.88, { vidrio: 0x2a3236, marco: 0x4b4744, nx: 2, ny: 1 });

  // ---------- Rear and courtyard faces (inferred) ----------
  rejilla(4.1, 10.1, 3.5, 5.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }, { margenX: 0.3, margenY: 0.3 });
  ventana('fondo', 4.4, 6.8, 0.1, 2.4, ZB, { vidrio: VIDRIO, marco: MARCO, nx: 3 });
  caja(8.2, 9.2, 0, 2.2, ZB, ZB + 0.05, 'metal', 0x6d7073);

  for (let i = 0; i < 4; i++) {
    const z = 13.6 + i * 2.7;
    ventana('der', z, z + 1.5, 3.3, 4.5, 3.55, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
    if (i !== 1) ventana('der', z, z + 1.5, 0.9, 2.2, 3.55, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  }
  caja(3.55, 3.6, 0, 2.2, 16.5, 17.5, 'metal', 0x6d7073);
  ventana('fondo', 1.0, 2.6, 3.3, 4.5, 24.2, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
}
