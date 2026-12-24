export const medidas = { ancho: 18.7, fondo: 29.3, alto: 9.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8a5040, LAD2 = 0x74432f, CONC = 0x85827a, CONC2 = 0x716e67;
  const NEGRO = 0x1d1e20, MARCO = 0x26231f, COPE = 0x4a3a33, TECHO = 0x77736b;
  const AZUL = 0x1f4f8c, NARANJA = 0xd2502c, PILAR = 0x8fa3ab, BLANCO = 0xdcdad0;
  const VID = 0x3b464a, PERSIANA = 0xa9b0ac;

  // Volume with parapet, coping and sunken flat roof
  function vol(x0, x1, z0, z1, yb, yt, mat, col) {
    const r = yt - 0.35, c = yt - 0.07, g = 0.16;
    caja(x0, x1, yb, r, z0, z1, mat, col);
    techo(x0 + g, x1 - g, z0 + g, z1 - g, r + 0.015, 'concreto', TECHO);
    const tiras = [
      [x0, x1, z0, z0 + g], [x0, x1, z1 - g, z1],
      [x0, x0 + g, z0 + g, z1 - g], [x1 - g, x1, z0 + g, z1 - g]
    ];
    for (const t of tiras) {
      caja(t[0], t[1], r, c, t[2], t[3], mat, col);
      caja(t[0], t[1], c, yt, t[2], t[3], 'concreto', COPE);
    }
  }
  function sofito(x0, x1, z0, z1, y, col) {
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', col);
  }
  // Narrow - wide - narrow window
  function tri(a0, a1, y0, y1, p, f, v0, v1, v2) {
    const w = a1 - a0, b = a0 + w * f, c = a1 - w * f;
    ventana('frente', a0, b, y0, y1, p, { vidrio: v0, marco: MARCO, grosor: 0.06 });
    ventana('frente', b, c, y0, y1, p, { vidrio: v1, marco: MARCO, grosor: 0.06 });
    ventana('frente', c, a1, y0, y1, p, { vidrio: v2, marco: MARCO, grosor: 0.06 });
  }

  // ---------- GROUND FLOOR MASSING ----------
  caja(0.12, 8.95, 0, 2.75, 1.7, 9.6, 'liso', 0x3a3633);
  caja(8.95, 11.15, 0, 2.75, 2.3, 9.6, 'liso', 0x3d4144);
  caja(11.15, 17.75, 0, 2.75, 1.3, 9.6, 'ladrillo', LAD2);

  // ---------- UPPER VOLUMES ----------
  vol(0.12, 6.7, 0.03, 9.6, 2.75, 6.5, 'ladrillo', LAD);
  vol(6.7, 11.1, 1.65, 9.6, 2.75, 6.35, 'concreto', CONC2);
  vol(11.1, 18.55, 0.22, 9.6, 2.75, 6.6, 'ladrillo', LAD);
  sofito(0.12, 6.7, 0.03, 1.72, 2.745, 0x55504a);
  sofito(6.7, 11.1, 1.5, 2.32, 2.745, 0x55504a);
  sofito(11.1, 18.55, 0.22, 1.32, 2.745, 0x55504a);
  sofito(17.7, 18.55, 1.3, 9.6, 2.745, 0x55504a);

  // ---------- REAR VOLUMES ----------
  vol(0.12, 17.45, 9.6, 19.1, 0, 6.2, 'ladrillo', LAD);
  vol(0.12, 4.4, 19.1, 23.3, 0, 5.9, 'ladrillo', LAD);
  vol(0.12, 5.4, 23.3, 29.2, 0, 5.9, 'ladrillo', LAD);

  // Blank plastered party wall on the left
  pano('izq', 0.05, 9.6, 2.77, 6.1, 0.105, 'concreto', 0x8d877d);
  pano('izq', 9.6, 29.15, 0, 5.5, 0.105, 'concreto', 0x8d877d);

  // ---------- LEFT BLOCK, UPPER WINDOWS ----------
  tri(0.55, 3.0, 4.4, 5.45, 0.03, 0.25, PERSIANA, 0x7f8a88, PERSIANA);
  tri(3.35, 5.8, 4.4, 5.45, 0.03, 0.25, PERSIANA, PERSIANA, PERSIANA);
  aviso('frente', 4.03, 5.12, 4.48, 5.05, -0.03, '3102399670', { fondo: 0xe8e8e4, tinta: 0x1c1c1c });
  caja(0.5, 3.05, 4.32, 4.4, -0.04, 0.03, 'ladrillo', LAD2);
  caja(3.3, 5.85, 4.32, 4.4, -0.04, 0.03, 'ladrillo', LAD2);

  // ---------- RECESSED GLASS BAY ----------
  caja(6.7, 9.0, 5.42, 6.2, 1.55, 1.65, 'concreto', 0x55544e);
  ventana('frente', 6.8, 8.95, 4.3, 5.4, 1.65, { vidrio: 0x35402f, marco: NEGRO, grosor: 0.09, nx: 2 });
  ventana('frente', 6.8, 8.95, 2.85, 4.22, 1.65, { vidrio: 0x3b4238, marco: NEGRO, grosor: 0.09 });
  caja(6.7, 9.0, 4.2, 4.32, 1.55, 1.65, 'metal', NEGRO);
  caja(6.7, 6.82, 2.75, 5.42, 1.54, 1.65, 'metal', NEGRO);

  // ---------- ROUGH CONCRETE PANEL ----------
  caja(9.0, 11.1, 2.55, 6.45, 1.42, 1.72, 'concreto', CONC);
  sofito(9.0, 11.1, 1.42, 1.72, 2.55, CONC2);
  for (let i = 0; i < 17; i++) {
    const x = 9.05 + i * 0.12;
    caja(x, x + 0.055, 3.4, 6.4, 1.385, 1.42, 'concreto', i % 3 === 1 ? 0x6f6c65 : (i % 3 === 2 ? 0x8f8c84 : 0x7c7971));
  }
  aviso('frente', 9.75, 10.55, 3.03, 3.27, 1.405, 'AK 15', { fondo: CONC, tinta: 0x1f1d1a });
  aviso('frente', 9.5, 10.8, 2.7, 3.02, 1.405, '108A 20', { fondo: CONC, tinta: 0x1f1d1a });

  // ---------- ENTRANCE ----------
  caja(8.93, 9.18, 0, 2.55, 1.45, 2.3, 'liso', PILAR);
  caja(10.9, 11.15, 0, 2.55, 1.35, 2.3, 'liso', PILAR);
  ventana('frente', 9.2, 10.88, 2.0, 2.55, 2.3, { vidrio: 0x59646a, marco: 0x8b9092, grosor: 0.05, nx: 3 });
  ventana('frente', 9.2, 10.04, 0.06, 1.98, 2.3, { vidrio: 0x465056, marco: 0x8b9092, grosor: 0.05 });
  ventana('frente', 10.04, 10.88, 0.06, 1.98, 2.3, { vidrio: 0x465056, marco: 0x8b9092, grosor: 0.05 });
  aviso('frente', 9.32, 10.76, 1.0, 1.24, 2.23, 'EDIFICIO CLERMONT', { fondo: 0x465056, tinta: 0xcfd4d5 });
  caja(9.18, 10.9, 0, 0.06, 1.6, 2.3, 'concreto', 0x6d6a64);

  // ---------- CIGARRERIA TURIN ----------
  caja(0.12, 0.95, 0, 2.75, 1.58, 1.7, 'liso', 0x2a2725);
  caja(0.95, 3.85, 2.12, 2.72, 1.52, 1.7, 'liso', NEGRO);
  aviso('frente', 1.0, 3.8, 2.16, 2.68, 1.505, 'CIGARRERIA TURIN', { fondo: 0x201f20, tinta: 0xd8d4cc });
  ventana('frente', 1.0, 1.95, 0.08, 2.1, 1.7, { vidrio: 0x2d3336, marco: NEGRO });
  ventana('frente', 1.95, 2.95, 0.08, 2.1, 1.7, { vidrio: 0x39434a, marco: 0x55595b, ny: 2 });
  ventana('frente', 2.95, 3.72, 0.08, 2.1, 1.7, { vidrio: 0x2d3336, marco: NEGRO });
  caja(3.74, 3.92, 0, 2.12, 1.55, 1.7, 'liso', 0x2a2725);

  // ---------- DROGUERIA CRUZ AZUL ----------
  caja(3.9, 8.9, 2.1, 2.72, 1.5, 1.7, 'liso', NARANJA);
  pano('frente', 3.92, 4.85, 2.12, 2.7, 1.488, 'liso', 0x1d3566);
  // interlocked logo
  caja(4.1, 4.36, 2.5, 2.55, 1.465, 1.5, 'liso', 0xf0f0f0);
  caja(4.1, 4.36, 2.27, 2.32, 1.465, 1.5, 'liso', 0xf0f0f0);
  caja(4.1, 4.15, 2.27, 2.55, 1.465, 1.5, 'liso', 0xf0f0f0);
  caja(4.31, 4.57, 2.5, 2.55, 1.465, 1.5, 'liso', 0x6fb1e0);
  caja(4.31, 4.57, 2.27, 2.32, 1.465, 1.5, 'liso', 0x6fb1e0);
  caja(4.52, 4.57, 2.27, 2.55, 1.465, 1.5, 'liso', 0x6fb1e0);
  for (let i = 0; i < 3; i++) {
    const x = 4.78 + i * 0.17;
    cuad([x, 2.12, 1.48], [x + 0.08, 2.12, 1.48], [x + 0.26, 2.7, 1.48], [x + 0.18, 2.7, 1.48], 'liso', i === 1 ? 0x1d3566 : 0xe9e4dc);
  }
  aviso('frente', 5.5, 8.7, 2.2, 2.62, 1.485, 'DROGUERÍA CRUZ AZUL', { fondo: NARANJA, tinta: 0xffffff });
  ventana('frente', 3.95, 5.05, 0.08, 2.08, 1.7, { vidrio: 0xa9bdb8, marco: 0x8d9294 });
  ventana('frente', 5.05, 6.25, 0.08, 2.08, 1.7, { vidrio: 0x3a4346, marco: 0x5b6062, nx: 2 });
  caja(6.28, 6.62, 0.45, 2.1, 1.58, 1.7, 'liso', 0xc43d25);
  const letras = 'DROGUERIA';
  for (let i = 0; i < 9; i++) {
    const y = 2.07 - i * 0.178;
    aviso('frente', 6.32, 6.58, y - 0.172, y, 1.565, letras[i], { fondo: 0xc43d25, tinta: 0xffffff });
  }
  caja(6.28, 8.93, 0, 0.45, 1.56, 1.7, 'ladrillo', LAD2);
  ventana('frente', 6.66, 8.9, 0.46, 2.08, 1.7, { vidrio: 0x2b6cb5, marco: 0x3b4650, grosor: 0.05 });
  pano('frente', 6.74, 8.82, 0.54, 2.0, 1.66, 'liso', 0x2a72bd);
  pano('frente', 6.74, 8.82, 0.54, 0.82, 1.65, 'liso', 0x3f8a4a);
  aviso('frente', 6.9, 8.0, 1.6, 1.9, 1.645, 'Clarityne', { fondo: 0x2a72bd, tinta: 0xffffff });
  aviso('frente', 7.95, 8.7, 0.95, 1.35, 1.645, 'Clarityne', { fondo: 0x174a94, tinta: 0xffffff });

  // ---------- RIGHT BLOCK, UPPER WINDOWS ----------
  tri(11.65, 14.65, 4.38, 5.45, 0.22, 0.245, 0x6d6a63, 0x3d2f2a, 0x6d6a63);
  ventana('frente', 15.05, 18.0, 4.38, 5.45, 0.22, { vidrio: PERSIANA, marco: MARCO, nx: 4 });
  caja(11.6, 14.7, 4.3, 4.38, 0.15, 0.22, 'ladrillo', LAD2);
  caja(15.0, 18.05, 4.3, 4.38, 0.15, 0.22, 'ladrillo', LAD2);
  // Right side: single high window
  ventana('der', 6.0, 8.4, 4.75, 5.6, 18.55, { vidrio: VID, marco: MARCO, saliente: 0.04, nx: 3 });

  // ---------- AMERICANA DE COLCHONES ----------
  caja(11.15, 17.9, 2.06, 2.74, 1.15, 1.3, 'liso', AZUL);
  caja(17.75, 17.9, 2.06, 2.74, 1.3, 8.4, 'liso', AZUL);
  sofito(11.15, 17.9, 1.15, 1.3, 2.06, 0x173a68);
  sofito(17.75, 17.9, 1.3, 8.4, 2.06, 0x173a68);
  function logoA(P) { // P(u, y): point on the sign plane
    const c = 0xe4ebf2;
    cuad(P(0, 2.18), P(0.12, 2.18), P(0.3, 2.62), P(0.2, 2.62), 'liso', c);
    cuad(P(0.2, 2.62), P(0.3, 2.62), P(0.5, 2.18), P(0.38, 2.18), 'liso', c);
    cuad(P(0.17, 2.18), P(0.25, 2.18), P(0.29, 2.36), P(0.24, 2.36), 'liso', c);
  }
  logoA((u, y) => [13.35 + u, y, 1.135]);
  aviso('frente', 13.95, 15.75, 2.4, 2.67, 1.135, 'AMERICANA', { fondo: AZUL, tinta: 0xe4ebf2 });
  aviso('frente', 13.95, 15.75, 2.14, 2.39, 1.135, 'DE COLCHONES', { fondo: AZUL, tinta: 0xe4ebf2 });
  logoA((u, y) => [17.915, y, 7.95 - u]);
  aviso('der', 5.55, 7.35, 2.4, 2.67, 17.915, 'AMERICANA', { fondo: AZUL, tinta: 0xe4ebf2 });
  aviso('der', 5.55, 7.35, 2.14, 2.39, 17.915, 'DE COLCHONES', { fondo: AZUL, tinta: 0xe4ebf2 });

  // Front shopfront
  ventana('frente', 11.2, 12.5, 0.08, 2.05, 1.3, { vidrio: 0x323a3e, marco: NEGRO });
  ventana('frente', 12.5, 14.08, 0.45, 2.05, 1.3, { vidrio: 0x46525a, marco: NEGRO });
  caja(12.5, 17.8, 0, 0.44, 1.22, 1.3, 'ladrillo', LAD2);
  caja(14.1, 14.55, 0.44, 2.06, 1.2, 1.3, 'liso', BLANCO);
  ventana('frente', 14.57, 17.38, 0.45, 2.05, 1.3, { vidrio: 0x46525a, marco: NEGRO, nx: 2 });
  aviso('frente', 15.35, 16.55, 0.85, 1.02, 1.225, 'LA CONEXIÓN HACIA TUS', { fondo: 0x26344f, tinta: 0xffffff });
  aviso('frente', 15.35, 16.55, 0.55, 0.85, 1.225, 'SUEÑOS', { fondo: 0x26344f, tinta: 0xffffff });
  caja(17.4, 17.83, 0.44, 2.06, 1.2, 1.62, 'liso', BLANCO);

  // Side shopfront
  caja(17.75, 17.82, 0, 0.44, 1.3, 8.4, 'ladrillo', LAD2);
  ventana('der', 1.65, 4.75, 0.45, 2.05, 17.75, { vidrio: 0x46525a, marco: NEGRO, nx: 2 });
  caja(17.7, 17.85, 0.44, 2.06, 4.78, 5.18, 'liso', BLANCO);
  ventana('der', 5.2, 8.1, 0.45, 2.05, 17.75, { vidrio: 0x46525a, marco: NEGRO, nx: 2 });
  caja(17.7, 17.85, 0.44, 2.06, 8.12, 8.4, 'liso', BLANCO);

  // ---------- INFERRED REAR AND SIDES ----------
  rejilla(10.3, 18.5, 0, 5.8, 3, 2, (a0, a1, y0, y1, i, j) => {
    const y = j === 0 ? 1.1 : 4.15;
    ventana('der', a0 + 0.4, a1 - 0.4, y, y + 1.15, 17.45, { vidrio: VID, marco: MARCO, saliente: 0.04, nx: 3 });
  });
  rejilla(5.2, 17.2, 0, 5.8, 4, 2, (a0, a1, y0, y1, i, j) => {
    const y = j === 0 ? 1.1 : 4.15;
    if (i === 0 && j === 0) {
      caja(a0 + 0.8, a0 + 1.8, 0, 2.15, 19.1, 19.13, 'metal', 0x4a4d4e);
    } else {
      ventana('fondo', a0 + 0.45, a1 - 0.45, y, y + 1.15, 19.1, { vidrio: VID, marco: MARCO, saliente: 0.04, nx: 3 });
    }
  });
  for (let j = 0; j < 2; j++) {
    const y = j === 0 ? 1.1 : 4.0;
    ventana('der', 20.1, 22.3, y, y + 1.15, 4.4, { vidrio: VID, marco: MARCO, saliente: 0.03, nx: 3 });
    ventana('der', 24.6, 27.6, y, y + 1.15, 5.4, { vidrio: VID, marco: MARCO, saliente: 0.03, nx: 4 });
    ventana('fondo', 1.4, 4.1, y, y + 1.15, 29.2, { vidrio: VID, marco: MARCO, saliente: 0.04, nx: 3 });
  }

  // ---------- ROOF ----------
  // Low skylight, hidden from the street
  caja(7.4, 10.0, 5.8, 6.1, 12.5, 15.5, 'concreto', CONC);
  inclinado(7.4, 10.0, 6.1, 12.5, 6.4, 14.0, 'vidrio', 0x7d8f96);
  cuad([7.4, 6.4, 14.0], [10.0, 6.4, 14.0], [10.0, 6.1, 15.5], [7.4, 6.1, 15.5], 'vidrio', 0x7d8f96);
  cuad([7.4, 6.1, 12.5], [7.4, 6.1, 15.5], [7.4, 6.4, 14.0], [7.4, 6.4, 14.0], 'metal', 0x6b6f70);
  cuad([10.0, 6.1, 12.5], [10.0, 6.1, 15.5], [10.0, 6.4, 14.0], [10.0, 6.4, 14.0], 'metal', 0x6b6f70);
  // Antenna mast behind the concrete panel
  caja(9.3, 9.5, 5.95, 6.12, 2.4, 2.6, 'concreto', CONC2);
  caja(9.375, 9.425, 6.1, 9.7, 2.475, 2.525, 'metal', 0x4d4f50);
}
