export const medidas = { ancho: 15, fondo: 12.1, alto: 11.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2d2f35, BLANCO = 0xd8d4ca, MURO = 0xdcdad4, LADRILLO = 0xa65638;
  const VIDRIO = 0x8d9a9f, MARCO = 0x25272c, GRIS = 0x8b8a86;
  const P = 2.75, B = 2.6; // storey pitch, underside of the upper volume

  // ---------- massing ----------
  caja(0.03, 14.97, 0, B, 1.2, 12.0, 'liso', MURO);
  caja(0.03, 14.97, B, 10.85, 0.2, 12.0, 'liso', MURO);
  // dark soffit of the overhang
  caja(0.03, 14.97, B - 0.06, B, 0.05, 1.2, 'liso', NEGRO);

  // ---------- roof ----------
  techo(0.1, 14.9, 0.3, 11.9, 10.87, 'concreto', GRIS);
  caja(0.03, 0.2, 10.85, 11.1, 0.3, 12.0, 'liso', MURO);
  caja(14.8, 14.97, 10.85, 11.1, 0.3, 12.0, 'liso', MURO);
  caja(0.2, 14.8, 10.85, 11.1, 11.83, 12.0, 'liso', MURO);
  caja(6.2, 7.4, 10.85, 11.15, 7.5, 8.7, 'metal', 0x8f9294);

  // ---------- dark frame of the main facade ----------
  caja(0, 0.28, B, 11.2, 0, 0.4, 'liso', NEGRO);
  caja(14.7, 15, B, 11.2, 0, 0.5, 'liso', NEGRO);
  for (let i = 0; i < 4; i++) {
    const y = B + i * P;
    caja(0.28, 14.7, y, y + 0.35, 0, 0.35, 'liso', NEGRO);
  }

  // glazing rhythm: [x0, x1]
  const panos = [
    [0.30, 0.88], [0.88, 2.48],
    [2.64, 3.20], [3.20, 5.28], [5.28, 5.84],
    [6.00, 6.58], [6.58, 8.32],
    [8.50, 9.08], [9.08, 11.42], [11.42, 12.02],
    [12.20, 14.10], [14.10, 14.68]
  ];
  const postes = [[2.48, 2.64], [5.84, 6.00], [8.32, 8.50], [12.02, 12.20]];

  for (let f = 0; f < 3; f++) {
    const y = B + f * P;
    const v0 = y + 1.1, v1 = y + P;
    // white spandrels with the dark central panel
    caja(0.28, 5.75, y + 0.35, y + 1.0, 0.08, 0.3, 'liso', BLANCO);
    caja(5.75, 8.3, y + 0.35, y + 1.0, 0.05, 0.3, 'liso', 0x35363c);
    caja(8.3, 14.7, y + 0.35, y + 1.0, 0.08, 0.3, 'liso', BLANCO);
    // projecting sill
    caja(0.28, 14.7, y + 1.0, y + 1.1, 0.01, 0.3, 'liso', NEGRO);
    for (const [a, b] of panos) {
      ventana('frente', a, b, v0, v1, 0.2, { vidrio: VIDRIO, marco: MARCO, grosor: 0.06, saliente: 0.06 });
    }
    for (const [a, b] of postes) caja(a, b, v0, v1, 0.05, 0.3, 'liso', NEGRO);
  }

  // frosted lettering strips on the first upper floor
  const rot = { fondo: 0x9ca1a1, tinta: 0x33363a };
  aviso('frente', 3.28, 5.2, 4.2, 4.65, 0.15, 'B ELISABETH', rot);
  aviso('frente', 9.16, 11.34, 4.2, 4.65, 0.15, 'B ELISABETH', rot);
  aviso('frente', 12.28, 14.02, 4.2, 4.65, 0.15, 'B ELISABETH', rot);
  aviso('frente', 0.96, 2.4, 4.2, 4.65, 0.15, 'B ELISABETH', rot);

  // ---------- ground floor (recessed, plane z = 1.2) ----------
  ventana('frente', 0.4, 2.4, 0.45, 2.4, 1.2, { vidrio: 0x87979a, marco: 0x55595c, nx: 2 });
  ventana('frente', 3.1, 5.2, 0.05, 2.45, 1.2, { vidrio: 0x9fb0b0, marco: 0x6a6f72, nx: 2 });
  aviso('frente', 3.3, 4.05, 1.25, 1.65, 1.13, 'B', { fondo: 0xb4bfbe, tinta: 0x33363a });

  // black entrance with staggered glass slots
  caja(5.7, 8.35, 0, 2.54, 1.08, 1.3, 'liso', 0x212228);
  rejilla(5.8, 8.25, 0.25, 2.4, 3, 6, (a0, a1, y0, y1, i, j) => {
    const w = a1 - a0;
    const s = (j % 2 === 0) ? 0.08 : 0.28;
    pano('frente', a0 + w * s, a0 + w * (s + 0.62), y0 + 0.11, y1 - 0.11, 1.06, 'vidrio', 0xc3cecf);
  }, { margenX: 0.04, margenY: 0.02 });
  for (const x of [6.62, 7.43]) caja(x - 0.02, x + 0.02, 0.03, 2.5, 1.05, 1.1, 'metal', 0x3a3c42);
  caja(7.5, 7.54, 0.8, 1.6, 1.0, 1.09, 'metal', 0xa5a8aa);

  ventana('frente', 8.65, 10.4, 0.1, 2.45, 1.2, { vidrio: 0x93a3a4, marco: 0x55595c, nx: 2 });

  // garage door
  caja(10.65, 14.78, 0, 2.54, 1.12, 1.3, 'metal', 0x1f2025);
  for (let k = 1; k < 8; k++) {
    caja(10.72, 14.7, k * 0.31, k * 0.31 + 0.03, 1.09, 1.13, 'metal', 0x34363b);
  }
  caja(12.68, 12.74, 0.02, 2.5, 1.08, 1.13, 'metal', 0x34363b);

  // boundary wall at the right: brick inside, white outside
  caja(14.8, 15, 0, 2.4, -1.5, 1.25, 'liso', MURO);
  pano('izq', -1.5, 1.1, 0, 2.34, 14.785, 'ladrillo', 0x8f4a36);
  caja(14.77, 15, 2.34, 2.44, -1.5, 1.25, 'liso', 0x4a4a4c);
  ventana('izq', -1.05, -0.5, 0.85, 1.85, 14.785, { vidrio: 0x5b6064, marco: 0x3c3f44, nx: 3, ny: 3 });
  ventana('izq', 0.1, 0.65, 0.85, 1.85, 14.785, { vidrio: 0x5b6064, marco: 0x3c3f44, nx: 3, ny: 3 });

  // ---------- right side: brick strip divided per storey ----------
  for (let f = 0; f < 3; f++) {
    const y = B + f * P;
    caja(14.9, 15, y + 0.12, y + P + (f === 2 ? 0.1 : 0), 0.5, 1.75, 'ladrillo', LADRILLO);
    caja(14.9, 14.99, y, y + 0.12, 0.5, 1.75, 'liso', 0xe4e2dc);
  }
  // thin flashing along the party walls
  caja(14.78, 15, 11.1, 11.15, 0.5, 12.0, 'concreto', 0xa9a59c);
  caja(0, 0.22, 11.1, 11.15, 0.4, 12.0, 'concreto', 0xa9a59c);

  // ---------- back facade (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const y = B + f * P;
    caja(0.03, 14.97, y, y + 0.18, 11.95, 12.05, 'liso', 0xb9b5ab);
    for (const [a, b] of [[0.9, 3.7], [4.6, 6.4], [8.6, 10.4], [11.3, 14.1]]) {
      ventana('fondo', a, b, y + 1.1, y + 2.5, 12.0, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
    }
  }
  ventana('fondo', 0.9, 3.7, 0.9, 2.2, 12.0, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  ventana('fondo', 11.3, 14.1, 0.9, 2.2, 12.0, { vidrio: VIDRIO, marco: MARCO, nx: 2 });
  caja(7.0, 8.0, 0, 2.15, 11.95, 12.05, 'metal', 0x3a3c42);
}
