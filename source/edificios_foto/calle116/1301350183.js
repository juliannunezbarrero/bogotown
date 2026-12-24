export const medidas = { ancho: 16.2, fondo: 33.7, alto: 22.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0x3b3d42, JUNTA = 0x2c2e32, PERFIL = 0xb9bdc0, NEGRO = 0x1c1e21;
  const CLARO = 0x98a4ab, OSCURO = 0x28303a, CORONA = 0xa9bcbf, GRIS = 0x85888a;
  const X0 = 3.0, X1 = 16.1, F = 0.7, B = 19.7, TOP = 19.7;

  // ---------- massing ----------
  caja(X0, X1, 0, 3.75, 1.7, B, 'liso', 0x2b2d31);        // recessed ground floor
  caja(X0, X1, 3.7, TOP, F, B, 'liso', MURO);             // tower
  caja(1.5, X0 + 0.1, 0, 18.2, 7.95, 15.2, 'liso', MURO); // left side bump
  caja(1.4, X1, 0, 9.6, B - 0.1, 32.6, 'liso', 0x4a4c50); // lower rear volume
  caja(X0, X0 + 0.3, 0, 3.75, F, 1.75, 'liso', NEGRO);
  caja(X1 - 0.3, X1, 0, 3.75, F, 1.75, 'liso', NEGRO);

  // ---------- curtain wall, 5 upper storeys ----------
  const gx = 3.2, paso = 1.6;
  const banda = (x1, y0, y1, clara) => {
    const n = Math.round((x1 - gx) / paso);
    ventana('frente', gx, x1, y0, y1, F, {
      vidrio: clara ? CLARO : OSCURO, marco: clara ? PERFIL : 0x6d7276,
      grosor: 0.06, saliente: 0.06, nx: n, ny: 1
    });
    if (clara) {
      caja(gx, x1, y0 - 0.05, y0 + 0.05, F - 0.12, F + 0.02, 'metal', PERFIL);
      caja(gx, x1, y0 + 0.4, y0 + 0.45, F - 0.09, F + 0.02, 'metal', PERFIL);
      caja(gx, x1, y1 - 0.04, y1 + 0.04, F - 0.1, F + 0.02, 'metal', PERFIL);
    }
  };
  banda(16.0, 4.05, 4.75, false);
  banda(16.0, 4.8, 6.3, true);
  banda(16.0, 6.35, 7.75, false);
  banda(16.0, 7.8, 9.3, true);
  banda(8.0, 9.35, 10.75, false);
  banda(8.0, 10.8, 12.3, true);
  banda(8.0, 12.35, 13.75, false);
  banda(8.0, 13.8, 15.3, true);
  banda(8.0, 15.35, 16.75, false);
  ventana('frente', 8.0, 16.0, 16.15, 16.75, F, { vidrio: OSCURO, marco: 0x6d7276, grosor: 0.06, nx: 5, ny: 1 });
  banda(16.0, 16.8, 18.3, true);

  // dark surround of the louvred panel
  caja(8.05, 8.85, 9.38, 16.1, F - 0.14, F + 0.02, 'liso', 0x424449);
  caja(8.85, 16.0, 15.65, 16.1, F - 0.14, F + 0.02, 'liso', 0x424449);
  caja(8.85, 16.0, 9.38, 10.35, F - 0.14, F + 0.02, 'liso', 0x424449);
  caja(8.0, 8.06, 9.35, 16.1, F - 0.17, F + 0.02, 'metal', PERFIL);

  // louvred panel with two rows of staggered openings
  pano('frente', 8.85, 16.0, 10.35, 15.65, F - 0.03, 'metal', 0x77756f);
  const saltos = [0, 0.35, 0.1, 0.45, 0.2];
  for (let fila = 0; fila < 2; fila++) {
    const yb = fila === 0 ? 10.8 : 13.35;
    for (let i = 0; i < 5; i++) {
      const a = 9.5 + i * 1.2, y = yb + saltos[(i + fila * 2) % 5];
      pano('frente', a, a + 1.12, y, y + 0.85, F - 0.05, 'vidrio', 0x25292d);
      pano('frente', a + 0.1, a + 1.12, y + 0.85, y + 1.55, F - 0.05, 'vidrio', 0xa3a8a8);
      caja(a - 0.05, a + 0.01, y, y + 1.55, F - 0.13, F, 'metal', 0x8f8e88);
    }
  }
  for (let k = 0; k < 33; k++) {
    const y = 10.4 + k * 0.16;
    caja(8.85, 16.0, y, y + 0.05, F - 0.11, F, 'metal', 0x98968f);
  }

  // white corner trims
  caja(X1 - 0.09, X1 + 0.03, 3.75, TOP, F - 0.12, F + 0.05, 'metal', 0xe2e4e4);
  caja(X0 + 0.02, X0 + 0.1, 3.75, TOP, F - 0.08, F + 0.05, 'metal', 0x9da1a4);
  // joints of the solid top band
  for (let i = 1; i < 8; i++) {
    const x = gx + i * paso;
    pano('frente', x - 0.012, x + 0.012, 18.4, TOP, F - 0.012, 'liso', JUNTA);
  }
  pano('frente', X0 + 0.1, X1 - 0.1, 19.0, 19.025, F - 0.012, 'liso', JUNTA);

  // ---------- entrance canopy and ground floor ----------
  caja(X0, 16.2, 3.6, 3.78, -0.6, 1.75, 'metal', 0x55585b);
  caja(X0, 16.2, 3.5, 3.82, -0.68, -0.58, 'metal', GRIS);
  for (let i = 0; i <= 8; i++) {
    const x = X0 + 0.1 + i * 1.6;
    caja(x, x + 0.08, 3.48, 3.62, -0.6, 1.7, 'metal', 0x6b6e71);
  }
  const G = 1.7;
  // shopfront panes, glazed door in the third bay
  rejilla(3.35, 15.75, 0, 3.4, 6, 1, (a0, a1, y0, y1, i) => {
    if (i === 2) {
      ventana('frente', a0 + 0.05, a1 - 0.05, 0.08, 2.5, G, { vidrio: 0x39434a, marco: PERFIL, grosor: 0.07, nx: 2, ny: 1 });
      ventana('frente', a0 + 0.05, a1 - 0.05, 2.55, 3.4, G, { vidrio: OSCURO, marco: NEGRO });
      const c = (a0 + a1) / 2;
      caja(c - 0.16, c - 0.12, 0.9, 1.6, G - 0.14, G, 'metal', 0xd5d7d8);
      caja(c + 0.12, c + 0.16, 0.9, 1.6, G - 0.14, G, 'metal', 0xd5d7d8);
      caja(a0, a1, 0, 0.08, G - 0.5, G + 0.05, 'concreto', 0x8b8883);
    } else {
      caja(a0, a1, 0, 0.45, G - 0.12, G + 0.05, 'liso', 0x4d5963);
      ventana('frente', a0 + 0.04, a1 - 0.04, 0.48, 3.4, G, { vidrio: 0x20262b, marco: NEGRO, grosor: 0.08, nx: 2, ny: 1 });
      if (i > 2) {
        const c = a0 + 0.55;
        cuad([c, 0.14, G - 0.135], [c + 0.75, 0.2, G - 0.135], [c + 0.7, 0.36, G - 0.135], [c + 0.05, 0.28, G - 0.135], 'liso', 0xe0a040);
      }
    }
  }, { margenX: 0.02, margenY: 0 });

  // ---------- right side: blank panelled wall and logo ----------
  for (let k = 1; k <= 12; k++) {
    const y = 3.75 + k * 1.25;
    pano('der', F + 0.1, B, y, y + 0.025, X1 + 0.008, 'liso', JUNTA);
  }
  for (let k = 1; k < 8; k++) {
    const z = F + k * 2.4;
    pano('der', z, z + 0.025, 0, TOP, X1 + 0.008, 'liso', JUNTA);
  }
  aviso('der', 1.2, 4.75, 17.0, 18.55, X1 + 0.03, 'ONE', { fondo: MURO, tinta: 0xf2f2f0 });
  aviso('der', 1.2, 4.75, 16.05, 16.95, X1 + 0.03, 'SIXTEEN', { fondo: MURO, tinta: 0xe4e4e2 });
  caja(X1 - 0.02, X1 + 0.07, 15.4, 18.6, 4.95, 7.5, 'liso', 0xeeeeec);
  aviso('der', 5.05, 7.4, 16.6, 18.5, X1 + 0.085, '116', { fondo: 0xeeeeec, tinta: 0x4b4e55 });
  aviso('der', 5.05, 7.4, 15.5, 16.55, X1 + 0.085, 'HOTEL', { fondo: 0xeeeeec, tinta: 0x4b4e55 });

  // ---------- left side ----------
  for (let k = 0; k < 5; k++) {
    const y = 3.75 + k * 3;
    pano('izq', F + 0.1, 7.9, y, y + 0.025, X0 - 0.008, 'liso', JUNTA);
    pano('izq', 7.95, 15.2, y, y + 0.025, 1.5 - 0.008, 'liso', JUNTA);
    ventana('izq', 16.2, 18.6, y + 1.05, y + 2.55, X0, { vidrio: OSCURO, marco: GRIS, nx: 2, ny: 1 });
    ventana('izq', 10.7, 12.3, y + 1.05, y + 2.35, 1.5, { vidrio: OSCURO, marco: GRIS });
  }
  techo(1.5, X0, 7.95, 15.2, 18.21, 'concreto', 0x77787a);
  caja(1.5, 1.65, 18.15, 18.45, 7.95, 15.2, 'liso', MURO);
  caja(1.5, X0, 18.15, 18.45, 7.95, 8.1, 'liso', MURO);
  caja(1.5, X0, 18.15, 18.45, 15.05, 15.2, 'liso', MURO);

  // ---------- back of the tower ----------
  for (let k = 0; k < 3; k++) {
    rejilla(3.6, 15.5, 10.75 + k * 3, 12.35 + k * 3, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, B, { vidrio: OSCURO, marco: GRIS, nx: 2, ny: 1 });
    }, { margenX: 0.3, margenY: 0 });
  }

  // ---------- rear volume ----------
  for (let k = 0; k < 3; k++) {
    rejilla(1.9, 15.6, 1.0 + k * 3.1, 2.6 + k * 3.1, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 32.6, { vidrio: OSCURO, marco: GRIS, nx: 2, ny: 1 });
    }, { margenX: 0.3, margenY: 0 });
    rejilla(21, 31.5, 1.0 + k * 3.1, 2.6 + k * 3.1, 3, 1, (a0, a1, y0, y1) => {
      ventana('izq', a0, a1, y0, y1, 1.4, { vidrio: OSCURO, marco: GRIS, nx: 2, ny: 1 });
    }, { margenX: 0.5, margenY: 0 });
  }
  techo(1.4, X1, B, 32.6, 9.61, 'concreto', 0x7d7e7e);
  caja(1.4, 1.6, 9.55, 10.1, B, 32.6, 'liso', 0x4a4c50);
  caja(X1 - 0.2, X1, 9.55, 10.1, B, 32.6, 'liso', 0x4a4c50);
  caja(1.4, X1, 9.55, 10.1, 32.4, 32.6, 'liso', 0x4a4c50);
  caja(6, 8.2, 9.55, 10.7, 25, 27, 'metal', 0x9a9d9e);

  // ---------- glazed roof terrace ----------
  const C = 7.6, CY = 21.1;
  techo(X0, X1, F, B, TOP + 0.01, 'concreto', 0x7a7b7c);
  pano('frente', X0 + 0.1, X1 - 0.05, TOP, CY, F + 0.12, 'vidrio', CORONA);
  pano('der', F + 0.12, C, TOP, CY, X1 - 0.05, 'vidrio', CORONA);
  pano('izq', F + 0.12, C, TOP, CY, X0 + 0.1, 'vidrio', CORONA);
  pano('fondo', X0 + 0.1, X1 - 0.05, TOP, CY, C, 'vidrio', 0x7f9195);
  for (let i = 0; i <= 8; i++) {
    const x = X0 + 0.08 + i * 1.615;
    caja(x, x + 0.06, TOP - 0.02, CY + 0.02, F + 0.06, F + 0.14, 'metal', 0x8d9698);
    caja(x, x + 0.06, CY - 0.08, CY + 0.06, F - 0.3, C, 'metal', 0x60666a);
  }
  for (let i = 0; i <= 4; i++) {
    const z = F + 0.12 + i * 1.69;
    caja(X1 - 0.08, X1, TOP - 0.02, CY + 0.02, z, z + 0.06, 'metal', 0x8d9698);
    caja(X0 + 0.04, X0 + 0.12, TOP - 0.02, CY + 0.02, z, z + 0.06, 'metal', 0x8d9698);
  }
  caja(X0 + 0.1, X1 - 0.05, 20.35, 20.4, F + 0.08, F + 0.14, 'metal', 0x9ba4a6);
  techo(X0, X1, F - 0.3, C, CY + 0.05, 'vidrio', 0x8fa3a5);
  caja(X0, X1, CY - 0.06, CY + 0.12, F - 0.38, F - 0.28, 'metal', 0x3d4447);
  caja(X1 - 0.08, X1 + 0.02, CY - 0.06, CY + 0.12, F - 0.38, C, 'metal', 0x3d4447);
  caja(X0, X0 + 0.08, CY - 0.06, CY + 0.12, F - 0.38, C, 'metal', 0x3d4447);

  // ---------- rear roof: parapets, stair and lift housing, equipment ----------
  caja(X1 - 0.2, X1, TOP - 0.05, TOP + 0.7, C, B, 'liso', MURO);
  caja(X0, X0 + 0.2, TOP - 0.05, TOP + 0.7, C, B, 'liso', MURO);
  caja(X0, X1, TOP - 0.05, TOP + 0.7, B - 0.2, B, 'liso', MURO);
  caja(11.6, X1 - 0.02, TOP - 0.05, 22.1, 9.6, 14.2, 'liso', 0x36383c);
  techo(11.6, X1 - 0.02, 9.6, 14.2, 22.11, 'concreto', 0x737476);
  pano('izq', 11.2, 12.1, TOP + 0.02, 21.8, 11.59, 'metal', 0x777b7e);
  caja(5.2, 7.2, TOP - 0.05, 20.9, 12, 14, 'metal', 0x9a9d9e);
  caja(5.2, 6.8, TOP - 0.05, 20.6, 15.5, 17, 'metal', 0x8d9092);
}
