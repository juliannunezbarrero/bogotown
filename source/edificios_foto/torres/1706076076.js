export const medidas = { ancho: 45, fondo: 39.9, alto: 70.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const PIE = 0x5d5b58, PIE2 = 0x696560, OSC = 0x3a3a3c, NEG = 0x1d1e20, PAN = 0x55524e, REL = 0x6f6b65;
  const BEIGE = 0xc2b9a8, VID = 0x353f4b, VID2 = 0x4b5661, MET = 0x9aa0a5, TE = 0x67666a, FAJ = 0x747c80;
  const HB = 10.5, F = 3.3;
  const sal = { frente: -1, izq: -1, fondo: 1, der: 1 };

  // ---------- plataforma ----------
  caja(0.2, 8.3, 0, 9.4, 1.2, 37, 'liso', PAN);
  caja(36.3, 44.8, 0, 9.4, 1.2, 36, 'liso', PAN);
  caja(8.3, 36.3, 0, HB, 0.7, 38.4, 'liso', PAN);
  caja(14.4, 30.7, 0, 9.4, 38.4, 39.8, 'liso', PAN);
  techo(0.4, 8.2, 1.4, 36.8, 9.44, 'concreto', TE);
  techo(36.4, 44.6, 1.4, 35.8, 9.44, 'concreto', TE);
  techo(8.5, 36.1, 0.9, 38.2, HB + 0.04, 'concreto', TE);

  // ---------- cuerpos de la torre: alas de piedra, cuerpo medio, cuerpo central ----------
  const H1 = 48.5, H2 = 61.8, H2D = 64.4, H3 = 68;
  caja(8.3, 36.3, HB, H1, 1.9, 30, 'concreto', PIE);
  caja(11, 22, HB, H2, 1.5, 31, 'concreto', PIE);
  caja(22, 33.2, HB, H2D, 1.5, 31, 'concreto', PIE);
  caja(13.6, 31.1, HB, H3, 1.0, 32, 'concreto', PIE2);
  techo(8.5, 36.1, 2.1, 29.8, H1 + 0.04, 'concreto', TE);
  techo(11.2, 21.9, 1.7, 30.8, H2 + 0.04, 'concreto', TE);
  techo(22.1, 33, 1.7, 30.8, H2D + 0.04, 'concreto', TE);
  techo(13.8, 30.9, 1.2, 31.8, H3 + 0.04, 'concreto', TE);
  // las alas de la derecha y la izquierda bajan hasta el andén
  caja(8.3, 10.2, 0, HB, 0.4, 0.7, 'concreto', PIE2);
  caja(33.7, 36.3, 0, HB, 0.4, 0.7, 'concreto', OSC);
  caja(29.6, 31.1, 0, HB, 0.4, 0.7, 'concreto', OSC);
  // cintas verticales claras
  caja(33.2, 33.7, 0, H1, 0.2, 1.9, 'concreto', 0x918b81);
  caja(11.05, 11.4, 0, HB, 0.2, 0.7, 'concreto', 0x918b81);
  pano('frente', 11.05, 11.4, HB, H1, 1.45, 'concreto', 0x918b81);
  // visera oscura entre plataforma y torre
  caja(8.3, 15, HB - 0.5, HB + 0.1, 0.3, 1.9, 'liso', OSC);

  // ---------- fachada de vidrio con líneas horizontales ----------
  const linea = (cara, a0, a1, y, p, g, m, c) => pano(cara, a0, a1, y - g, y + g, p, m, c);
  const G0 = 15.1, G1 = 29.1;
  const cortina = (cara, p) => {
    const s = sal[cara];
    pano(cara, G1, 29.6, HB, H3 - 1, p + s * 0.04, 'liso', NEG);
    for (let f = 0; f < 17; f++) {
      const y = HB + f * F;
      const alto = f === 16 ? H3 - 1.1 : y + F;
      pano(cara, G0, G1, y + 0.18, alto, p + s * 0.05, 'vidrio', f % 3 === 1 ? VID2 : VID);
      const z = p + s * 0.35;
      caja(G0 - 0.2, G1 + 0.3, y - 0.12, y + 0.18, Math.min(p, z), Math.max(p, z), 'liso', NEG);
      [0.95, 1.75, 2.6].forEach(d => { if (y + d < alto) linea(cara, G0, G1, y + d, p + s * 0.1, 0.045, 'metal', MET); });
      // persianas y paños claros sueltos detrás del vidrio
      const k = (f * 5 + 2) % 7;
      pano(cara, G0 + k * 2 + 0.1, G0 + k * 2 + 1.9, y + 1.8, y + 2.55, p + s * 0.075, 'vidrio', 0x6d767e);
    }
    for (let i = 1; i < 7; i++) {
      const a = G0 + 2 * i;
      pano(cara, a - 0.03, a + 0.03, HB + 0.2, H3 - 1.1, p + s * 0.085, 'metal', 0x2c3034);
    }
    pano(cara, G0 - 0.2, 29.6, H3 - 1.1, H3 - 0.9, p + s * 0.08, 'liso', NEG);
  };
  cortina('frente', 1.0);
  cortina('fondo', 32);

  // columnas de ventanas de las alas
  const columna = (cara, a0, a1, y0, y1, p) => {
    const s = sal[cara];
    pano(cara, a0, a1, y0, y1, p + s * 0.04, 'liso', OSC);
    for (let y = y0; y < y1 - 1.5; y += F) {
      const t = Math.min(y + F - 0.35, y1 - 0.2);
      pano(cara, a0 + 0.08, a1 - 0.08, y + 0.2, t, p + s * 0.08, 'vidrio', VID2);
      linea(cara, a0, a1, y + 1.05, p + s * 0.12, 0.05, 'metal', MET);
      linea(cara, a0, a1, y + 2.0, p + s * 0.12, 0.05, 'metal', MET);
    }
  };
  columna('frente', 11.5, 13.5, HB, H2 - 0.6, 1.5);
  columna('frente', 31.2, 33.1, HB, H2D - 0.6, 1.5);
  columna('frente', 10.2, 10.95, HB, H1 - 1.2, 1.9);
  columna('fondo', 11.3, 13.4, HB, H2 - 0.6, 31);
  columna('fondo', 31.3, 33, HB, H2D - 0.6, 31);

  // cinco bandas beige, cada dos entrepisos
  for (let i = 0; i < 5; i++) {
    const y = HB + F + 2 * F * i;
    caja(9.9, 22, y, y + 1.5, -0.3, 1.9, 'concreto', BEIGE);
    linea('frente', 9.9, 22, y + 0.75, -0.33, 0.02, 'liso', 0x9b9385);
  }

  // ---------- costados: piedra con cintas de vidrio ----------
  const costado = (cara, p, y0, y1, z0, z1) => {
    const s = sal[cara];
    for (let y = y0; y < y1 - 2.4; y += F) {
      pano(cara, z0, z1, y + 1, y + 2.6, p + s * 0.05, 'vidrio', VID2);
      linea(cara, z0, z1, y + 1.8, p + s * 0.09, 0.045, 'metal', MET);
      linea(cara, z0 - 0.6, z1 + 0.6, y + 0.05, p + s * 0.04, 0.04, 'liso', OSC);
    }
  };
  costado('izq', 8.3, HB, H1, 9, 25);
  costado('der', 36.3, HB, H1, 9, 25);
  costado('izq', 11, H1 + 0.2, H2, 5, 28);
  costado('der', 33.2, H1 + 0.2, H2D, 5, 28);
  costado('izq', 13.6, H2 + 0.2, H3, 5, 28);
  costado('der', 31.1, H2D + 0.2, H3, 5, 28);
  // juntas del enchape en las alas de piedra
  for (let y = HB + F; y < H1; y += F) {
    linea('frente', 33.75, 36.3, y, 1.86, 0.03, 'liso', OSC);
    linea('frente', 8.3, 10.15, y, 1.86, 0.03, 'liso', OSC);
    linea('fondo', 33.3, 36.3, y, 30.04, 0.03, 'liso', OSC);
    linea('fondo', 8.3, 10.9, y, 30.04, 0.03, 'liso', OSC);
  }

  // ---------- remate ----------
  caja(18, 27, H3, 70.2, 10, 22, 'concreto', PIE);
  baranda('frente', 14, 30.8, H3, 1.2, { alto: 0.9, color: MET, cada: 2 });
  caja(8.3, 11, H1, H1 + 1, 1.9, 2.05, 'liso', 0x8f979b);
  caja(33.2, 36.3, H1, H1 + 1, 1.9, 2.05, 'liso', 0x8f979b);

  // ---------- plataforma: locales, faja y árboles en relieve ----------
  const P = 0.7;
  caja(13.6, 29.6, 4, 5, 0.5, P, 'metal', FAJ);
  caja(31.1, 33.2, 4, 5, 0.5, P, 'metal', FAJ);
  aviso('frente', 21.9, 27.6, 4.08, 4.92, 0.45, 'Cruz Verde +', { fondo: FAJ, tinta: 0x0b7a45 });
  const loc = { vidrio: 0x7d8a90, marco: 0x2c2d2f, nx: 2 };
  ventana('frente', 11.6, 13.2, 0.2, 3.8, P, loc);
  ventana('frente', 14.4, 17.2, 0.2, 3.8, P, loc);
  ventana('frente', 17.5, 20.4, 0.2, 3.8, P, loc);
  ventana('frente', 21.8, 24.4, 0.2, 3.8, P, loc);
  ventana('frente', 24.6, 27, 0.2, 3.8, P, { vidrio: 0x3f474c, marco: 0x2c2d2f, nx: 2 });
  ventana('frente', 27.2, 29.4, 0.2, 3.8, P, loc);
  pano('frente', 27.5, 29.1, 0.6, 3.4, 0.6, 'liso', 0xdfe8de);
  pano('frente', 27.9, 28.7, 1, 2.8, 0.56, 'liso', 0x2f9a57);
  ventana('frente', 31.3, 33, 0.2, 3.8, P, loc);
  // locales laterales
  caja(0.4, 8.2, 3.9, 5, 1.0, 1.2, 'liso', OSC);
  aviso('frente', 0.9, 5.2, 4, 4.9, 0.95, 'droguería', { fondo: OSC, tinta: 0xf0a030 });
  ventana('frente', 0.7, 4, 0.2, 3.7, 1.2, loc);
  ventana('frente', 4.4, 7.8, 0.2, 3.7, 1.2, loc);
  caja(36.5, 44.6, 3.9, 5, 1.0, 1.2, 'liso', OSC);
  pano('frente', 36.7, 40.2, 0.1, 3.8, 1.15, 'liso', 0x1f8fb5);
  ventana('frente', 37.6, 39.4, 0.2, 3, 1.12, loc);
  pano('frente', 40.6, 44.4, 3, 3.8, 1.15, 'liso', 0xe39a2c);
  ventana('frente', 40.7, 44.3, 0.2, 2.9, 1.2, loc);

  // árbol: trazos planos sobre el panel [x0, y0, x1, y1, grueso]
  const T = [[0, 0, 0, 1.6, 0.09], [0, 1.2, -1, 2.6, 0.06], [0, 1.5, 0.9, 2.8, 0.06], [0, 1.6, -0.2, 3.9, 0.05],
    [-0.55, 2, -0.7, 3.5, 0.04], [-1, 2.6, -1.4, 3.4, 0.03], [0.5, 2.2, 0.55, 3.9, 0.04], [0.9, 2.8, 1.35, 3.5, 0.03]];
  const arbol = (x, y, e, p) => T.forEach(t => {
    const dx = t[2] - t[0], dy = t[3] - t[1], l = Math.sqrt(dx * dx + dy * dy);
    const nx = -dy / l * t[4], ny = dx / l * t[4];
    const q = (a, b) => [x + a * e, y + b * e, p];
    cuad(q(t[0] + nx, t[1] + ny), q(t[2] + nx, t[3] + ny), q(t[2] - nx, t[3] - ny), q(t[0] - nx, t[1] - ny), 'liso', REL);
  });
  [[15.4, 1.15], [17.6, 1], [20, 1.2], [22.3, 1], [24.8, 1.2], [26.6, 1], [28.4, 1.1], [32.1, 0.75]].forEach(a => arbol(a[0], 5.1, a[1], P - 0.04));
  [2, 4.4, 6.7, 38.2, 40.6, 43].forEach((x, i) => arbol(x, 5.05, i % 2 ? 0.95 : 1.05, 1.16));
  for (let i = 1; i < 6; i++) pano('frente', 13.6 + i * 2.67 - 0.02, 13.6 + i * 2.67 + 0.02, 5, HB, P - 0.02, 'liso', OSC);

  // costados y espalda de la plataforma
  for (let i = 0; i < 6; i++) {
    pano('izq', 4 + i * 5.4, 7.6 + i * 5.4, 5.6, 7.6, 0.15, 'vidrio', VID2);
    pano('der', 4 + i * 5.2, 7.6 + i * 5.2, 5.6, 7.6, 44.85, 'vidrio', VID2);
  }
  for (let i = 0; i < 4; i++) ventana('fondo', 15.4 + i * 3.8, 18.4 + i * 3.8, 1, 3.6, 39.8, loc);
  for (let i = 0; i < 4; i++) pano('fondo', 15.4 + i * 3.8, 18.4 + i * 3.8, 5.6, 7.6, 39.85, 'vidrio', VID2);
}
