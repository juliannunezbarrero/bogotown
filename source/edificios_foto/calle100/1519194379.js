export const medidas = { ancho: 16, fondo: 27.6, alto: 17.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x94594a, LAD2 = 0x87503f, LADL = 0x9c6a52, GRIS = 0x64676c, MURO = 0xa3a5a8;
  const CREMA = 0xcfc29a, MARCO = 0x3a2f2a, VID = 0x3a4044, OSC = 0x25211f, MAD = 0x8a4526;
  const TEJA = 0x6d7378, REMATE = 0x5a3a31, NEGRO = 0x1d1d1f;
  const vo = (nx, ny) => ({ vidrio: VID, marco: MARCO, nx: nx || 1, ny: ny || 1 });

  // ---------- PODIUM ----------
  caja(0.2, 3.5, 0, 4.4, 2.6, 27.6, 'concreto', MURO);
  caja(3.5, 9.3, 0, 4.4, 2.6, 23.2, 'concreto', MURO);
  caja(9.3, 16, 0, 4.4, 2.6, 24.5, 'ladrillo', LAD2);
  caja(0, 0.2, 0, 4.4, 0.4, 27.6, 'liso', MURO);
  caja(0.2, 10.1, 0, 3.1, 1.1, 2.6, 'ladrillo', LAD);
  caja(11.6, 16, 0, 3.1, 1.1, 2.6, 'ladrillo', LAD);
  caja(0.2, 16, 3.1, 4.4, 0.4, 2.6, 'liso', GRIS);
  cuad([0.2, 3.09, 0.4], [16, 3.09, 0.4], [16, 3.09, 2.6], [0.2, 3.09, 2.6], 'liso', 0x4a4b4e);
  caja(0, 16, 4.36, 4.44, 0.36, 0.5, 'liso', 0x505358);

  // Left shop: timber door and shop window
  caja(0.35, 1.35, 0.3, 3.0, 1.03, 1.1, 'liso', 0x9a6c45);
  ventana('frente', 0.55, 1.15, 1.5, 2.8, 1.03, { vidrio: 0x6b655a, marco: 0x7d5434 });
  ventana('frente', 1.4, 3.05, 0.5, 3.0, 1.1, vo(2, 1));
  aviso('frente', 2.15, 2.9, 1.5, 2.7, 1.0, 'VENDE', { fondo: 0xf0eeea, tinta: 0xc42a2a });

  // Arched entrance on cream panel
  caja(3.3, 5.95, 0, 3.08, 0.98, 1.1, 'liso', CREMA);
  caja(3.7, 5.55, 0.15, 2.3, 0.88, 0.98, 'liso', MAD);
  ventana('frente', 3.95, 4.6, 0.25, 2.05, 0.88, { vidrio: 0x2b211c, marco: 0x6b321c, nx: 3, ny: 4, grosor: 0.05 });
  ventana('frente', 4.65, 5.3, 0.25, 2.05, 0.88, { vidrio: 0x2b211c, marco: 0x6b321c, nx: 3, ny: 4, grosor: 0.05 });
  caja(3.6, 5.65, 2.3, 2.4, 0.84, 0.98, 'liso', 0x9c522d);
  const cx = 4.625, N = 10;
  for (let i = 0; i < N; i++) {
    const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
    const p = (t, rx, ry, z) => [cx - Math.cos(t) * rx, 2.4 + Math.sin(t) * ry, z];
    cuad(p(a, 0.98, 0.6, 0.96), p(b, 0.98, 0.6, 0.96), p(b, 0.82, 0.46, 0.96), p(a, 0.82, 0.46, 0.96), 'ladrillo', LAD2);
    cuad(p(a, 0.82, 0.46, 0.96), p(b, 0.82, 0.46, 0.96), p(b, 0.1, 0.03, 0.96), p(a, 0.1, 0.03, 0.96), 'liso', i % 2 ? OSC : 0x4a2c20);
  }
  caja(3.5, 5.75, 0, 0.15, 0.3, 1.0, 'concreto', 0x4b4b4d);

  // Central shop window
  ventana('frente', 6.15, 9.0, 0.7, 3.0, 1.1, vo(2, 1));
  aviso('frente', 7.35, 8.8, 1.1, 2.65, 1.0, 'VENDE', { fondo: 0xf3f1ee, tinta: 0xc42a2a });
  aviso('frente', 9.2, 9.95, 2.3, 2.6, 1.06, '13-83', { fondo: 0xe6d9dc, tinta: 0x8d3a55 });

  // Low planters
  caja(1.5, 3.3, 0, 0.35, 0.4, 1.1, 'concreto', 0x343538);
  caja(6.0, 8.6, 0, 0.35, 0.4, 1.1, 'concreto', 0x343538);

  // Raised recessed entrance and stairs
  caja(10.1, 11.6, 0, 1.0, 1.1, 2.6, 'ladrillo', LAD2);
  pano('frente', 10.1, 11.6, 1.0, 3.1, 2.58, 'liso', OSC);
  ventana('frente', 10.3, 11.4, 1.0, 2.95, 2.56, vo(2, 1));
  for (let i = 0; i < 6; i++) {
    const z = -1.3 + i * 0.4;
    caja(9.9, 11.8, 0, (i + 1) / 6, z, z + 0.4, 'ladrillo', i % 2 ? 0x9b5a4a : 0x8d4f40);
    for (const x of [9.95, 11.7]) caja(x, x + 0.04, (i + 1) / 6, (i + 1) / 6 + 0.9, z + 0.18, z + 0.22, 'metal', NEGRO);
  }
  for (const x of [9.97, 11.72]) {
    cuad([x, 1.01, -1.12], [x, 1.08, -1.12], [x, 1.92, 0.94], [x, 1.85, 0.94], 'metal', NEGRO);
    cuad([x, 0.5, -1.12], [x, 0.55, -1.12], [x, 1.39, 0.94], [x, 1.34, 0.94], 'metal', NEGRO);
  }

  // Right ground-floor window over brick base
  caja(11.8, 16, 0, 1.35, 0.8, 1.1, 'ladrillo', LAD);
  ventana('frente', 11.75, 14.9, 1.4, 3.0, 1.1, { vidrio: 0x5a6058, marco: MARCO, nx: 4 });

  // Fascia lettering
  aviso('frente', 10.4, 12.3, 3.82, 4.2, 0.38, 'EDIFICIO LOW', { fondo: GRIS, tinta: 0x1c1d20 });
  aviso('frente', 10.9, 11.8, 3.45, 3.7, 0.38, '13-83', { fondo: GRIS, tinta: 0x1c1d20 });

  // Terrace railing
  baranda('izq', 0.5, 27.4, 4.4, 0.1, { alto: 1.7, color: NEGRO, cada: 0.3 });
  baranda('frente', 0.1, 3.6, 4.4, 0.55, { alto: 1.7, color: NEGRO, cada: 0.18 });

  // ---------- FRONT TOWER ----------
  caja(3.6, 16, 4.4, 12.3, 1.2, 13, 'ladrillo', LADL);
  const fl = [4.5, 7.15, 9.85], H = 1.4;

  // Projecting bays: brick bands with set-in glazing between
  const bays = [[3.6, 6.8, 0.5, 3], [8.0, 10.4, 0.5, 3], [11.3, 13.3, 0.5, 4], [13.3, 14.2, 0.85, 1]];
  bays.forEach(([a, b, z, n], k) => {
    for (let f = 0; f < 3; f++) {
      const y = fl[f], top = f < 2 ? fl[f + 1] : 12.5;
      caja(a, b, y - 0.1, y + H, z + 0.14, 1.2, 'liso', MARCO);
      ventana('frente', a + 0.04, b - 0.04, y, y + H, z + 0.14, vo(n, 1));
      caja(a, b, y + H, top, z, 1.2, 'ladrillo', LAD);
      caja(a, b, y + H, y + H + 0.07, z - 0.03, z + 0.05, 'ladrillo', REMATE);
      caja(a, b, top - 0.07, top, z - 0.03, z + 0.05, 'ladrillo', REMATE);
      if (k === 0) ventana('izq', z + 0.18, 1.15, y, y + H, a, vo(1, 1));
      if (k === 1) ventana('izq', z + 0.18, 1.15, y, y + H, a, vo(1, 1));
    }
  });
  // One light-framed open casement, third floor
  caja(11.2, 11.3, 7.15, 8.5, 0.62, 1.2, 'liso', 0xd8d8d4);

  // Tall right pier
  caja(14.2, 16, 4.4, 14.4, 0.8, 2.4, 'ladrillo', LAD);
  caja(14.2, 16, 14.4, 14.48, 0.76, 2.4, 'ladrillo', REMATE);
  rejilla(14.5, 15.8, 14.0, 14.25, 4, 1, (a, b, c, d) => pano('frente', a, b, c, d, 0.785, 'liso', 0x4a3830), { margenX: 0.05, margenY: 0.02 });

  // ---------- FIFTH FLOOR (set back) ----------
  caja(3.6, 16, 12.3, 14.0, 2.2, 13, 'ladrillo', LAD);
  ventana('frente', 3.8, 8.2, 12.4, 13.05, 2.2, vo(5, 1));
  // Sloped roof, left
  cuad([3.6, 14.0, 2.2], [3.6, 14.3, 2.2], [3.6, 16.9, 13], [3.6, 14.0, 13], 'ladrillo', LADL);
  pano('frente', 3.6, 7.2, 14.0, 14.3, 2.2, 'ladrillo', LAD);
  pano('fondo', 3.6, 7.2, 14.0, 16.9, 13, 'ladrillo', LADL);
  inclinado(3.6, 7.2, 14.3, 2.2, 16.9, 13, 'metal', TEJA);
  cuad([3.58, 14.18, 2.2], [3.58, 14.32, 2.2], [3.58, 16.92, 13], [3.58, 16.78, 13], 'metal', TEJA);
  caja(3.9, 7.4, 13.9, 14.35, 1.75, 2.25, 'liso', CREMA);
  caja(3.9, 7.4, 14.35, 14.42, 1.7, 2.3, 'metal', TEJA);

  // Sixth-floor volume
  caja(7.2, 13.4, 14.0, 16.9, 2.2, 13, 'ladrillo', LAD);
  caja(7.15, 13.45, 16.9, 17.0, 2.15, 13, 'ladrillo', REMATE);
  techo(7.3, 13.3, 2.3, 12.9, 17.01, 'concreto', 0x77736e);
  ventana('frente', 7.65, 8.15, 14.2, 16.1, 2.2, vo(1, 1));
  ventana('frente', 9.85, 10.55, 14.35, 16.35, 2.2, vo(1, 1));
  ventana('frente', 10.7, 13.05, 14.35, 16.35, 2.2, vo(3, 1));

  // Chimney shaft with vents
  caja(8.35, 9.65, 12.3, 17.42, 1.5, 2.6, 'ladrillo', LAD);
  caja(8.3, 9.7, 17.42, 17.5, 1.45, 2.65, 'ladrillo', REMATE);
  rejilla(8.45, 9.55, 17.08, 17.34, 3, 1, (a, b, c, d) => pano('frente', a, b, c, d, 1.485, 'liso', NEGRO), { margenX: 0.06, margenY: 0.01 });
  for (const z of [1.6, 2.1]) pano('izq', z, z + 0.35, 17.08, 17.34, 8.335, 'liso', NEGRO);

  // Glazed balcony over the right bay
  caja(9.9, 14.2, 12.3, 12.52, 0.7, 2.2, 'ladrillo', LAD);
  caja(9.95, 14.15, 12.52, 13.4, 0.8, 2.2, 'vidrio', 0x4a5254);
  ventana('frente', 9.95, 14.15, 12.52, 13.4, 0.8, vo(6, 1));
  ventana('izq', 0.85, 2.15, 12.52, 13.4, 9.95, vo(2, 1));
  inclinado(9.85, 14.2, 13.42, 0.65, 13.95, 2.2, 'vidrio', 0x596164);
  cuad([9.95, 13.4, 0.8], [9.95, 13.46, 0.8], [9.95, 13.93, 2.2], [9.95, 13.4, 2.2], 'vidrio', 0x4a5254);
  caja(9.85, 14.2, 13.36, 13.44, 0.65, 0.82, 'metal', MARCO);

  // Low roof with cream eave at right
  caja(13.4, 14.6, 13.9, 14.25, 1.75, 2.5, 'liso', CREMA);
  techo(13.4, 16, 2.4, 13, 14.02, 'concreto', 0x77736e);

  // ---------- REAR VOLUMES ----------
  caja(1.2, 9.3, 4.4, 13.5, 13, 23.1, 'ladrillo', LADL);
  pano('frente', 1.2, 9.3, 13.5, 16.6, 13, 'ladrillo', LADL);
  for (const x of [1.2, 9.3])
    cuad([x, 13.5, 13], [x, 16.6, 13], [x, 13.6, 23.1], [x, 13.5, 23.1], 'ladrillo', LADL);
  inclinado(1.2, 9.3, 16.6, 13, 13.6, 23.1, 'metal', TEJA);
  pano('fondo', 1.2, 9.3, 13.5, 13.6, 23.1, 'ladrillo', LADL);
  caja(1.2, 3.5, 4.4, 12.0, 23.1, 27.4, 'ladrillo', LADL);
  for (const x of [1.2, 3.5])
    cuad([x, 12.0, 23.1], [x, 13.5, 23.1], [x, 12.1, 27.4], [x, 12.0, 27.4], 'ladrillo', LADL);
  inclinado(1.2, 3.5, 13.5, 23.1, 12.1, 27.4, 'metal', TEJA);
  pano('fondo', 1.2, 3.5, 12.0, 12.1, 27.4, 'ladrillo', LADL);
  caja(9.3, 16, 4.4, 14.0, 13, 24.4, 'ladrillo', LADL);
  techo(9.4, 15.9, 13.1, 24.3, 14.02, 'concreto', 0x77736e);

  // Side and rear windows
  const pisos = [4.6, 7.2, 9.9, 12.55];
  pisos.forEach((y, f) => {
    ventana('frente', 1.25, 2.7, y, y + H, 13, vo(2, 1));
    ventana('izq', 13.05, 14.1, y, y + H, 1.2, vo(1, 1));
    // brick sill bands wrapping the corner
    caja(1.05, 2.8, y - 0.75 < 4.4 ? 4.4 : y - 0.75, y - 0.05, 12.82, 13, 'ladrillo', LAD2);
    caja(1.05, 1.2, y - 0.75 < 4.4 ? 4.4 : y - 0.75, y - 0.05, 13, 14.2, 'ladrillo', LAD2);
    // small column at the back end of the front block
    ventana('izq', 11.3, 12.2, y + 0.1, y + 1.25, 3.6, vo(1, 1));
    ventana('izq', 18.2, 20.0, y, y + 1.3, 1.2, vo(2, 1));
    if (f < 3) {
      ventana('izq', 24.2, 25.8, y, y + 1.3, 1.2, vo(2, 1));
      ventana('fondo', 1.6, 3.1, y, y + 1.3, 27.4, vo(2, 1));
    }
    if (f < 3) ventana('fondo', 4.2, 6.0, y, y + 1.3, 23.1, vo(2, 1));
    if (f < 3) ventana('fondo', 6.8, 8.6, y, y + 1.3, 23.1, vo(2, 1));
    ventana('fondo', 10.0, 12.2, y, y + 1.3, 24.4, vo(3, 1));
    ventana('fondo', 13.1, 15.3, y, y + 1.3, 24.4, vo(3, 1));
  });
  ventana('fondo', 10.2, 12.2, 1.2, 2.6, 24.5, vo(3, 1));
  ventana('fondo', 4.4, 6.4, 1.2, 2.6, 23.2, vo(3, 1));
  caja(13.4, 14.4, 0, 2.3, 24.42, 24.52, 'metal', 0x4a4038);
}
