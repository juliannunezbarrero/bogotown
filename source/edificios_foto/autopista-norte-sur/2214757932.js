export const medidas = { ancho: 16.2, fondo: 14.3, alto: 15.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const VERDE = 0x8a9670, LAD = 0x96604a, LAD2 = 0x84503d, GRIS = 0x8f9494, CONC = 0xa7a49a;
  const VID = 0x47555a, VOSC = 0x232b2e, MARCO = 0x3b3d38, BLANCO = 0xdcdcd6, NEGRO = 0x26282a;

  // ---------- massing ----------
  caja(0.2, 14.8, 0, 5.3, 0.9, 7, 'liso', 0x4a4742);
  caja(0.35, 14.8, 0, 5.3, 7, 10.5, 'concreto', CONC);
  caja(14.7, 15.5, 0, 5.3, 2.1, 10.5, 'ladrillo', LAD);
  caja(0.1, 0.3, 0, 5.3, 0.12, 1.0, 'liso', 0x3a3a38);
  caja(0.1, 15.1, 5.3, 12.2, 0.1, 2.1, 'liso', VERDE);
  caja(0.2, 15.1, 5.3, 12.2, 2.1, 7, 'concreto', CONC);
  caja(0.35, 15.1, 5.3, 12.2, 7, 10.5, 'concreto', CONC);
  caja(15.0, 15.9, 5.3, 12.2, 2.1, 10.5, 'ladrillo', LAD);
  caja(0.5, 9, 0, 12.2, 10.5, 14.2, 'concreto', CONC);
  caja(9, 15.3, 0, 7.8, 10.5, 14.2, 'ladrillo', LAD);
  pano('izq', 0.12, 2.1, 5.3, 12.2, 0.08, 'concreto', CONC);
  // soffits of the overhanging upper floors
  cuad([0.1, 5.28, 0], [15.1, 5.28, 0], [15.1, 5.28, 0.95], [0.1, 5.28, 0.95], 'liso', 0x77756c);
  cuad([14.7, 5.28, 0.9], [15.1, 5.28, 0.9], [15.1, 5.28, 2.15], [14.7, 5.28, 2.15], 'liso', 0x77756c);
  cuad([15.4, 5.28, 2.1], [15.9, 5.28, 2.1], [15.9, 5.28, 10.5], [15.4, 5.28, 10.5], 'liso', 0x77756c);

  // central brick bay, top and bottom brick bands
  caja(4.9, 10.3, 5.3, 12.15, 0.0, 0.15, 'ladrillo', LAD);
  caja(0.1, 4.9, 11.4, 12.15, 0.03, 0.15, 'ladrillo', LAD);
  caja(10.3, 15.1, 11.4, 12.15, 0.03, 0.15, 'ladrillo', LAD);
  caja(0.1, 4.9, 5.25, 5.5, -0.03, 0.15, 'ladrillo', LAD2);
  caja(10.3, 15.1, 5.25, 5.5, -0.03, 0.15, 'ladrillo', LAD2);
  caja(15.05, 15.14, 11.4, 12.15, 0.1, 2.1, 'ladrillo', LAD);

  // ---------- roof and parapets ----------
  caja(0.1, 15.15, 12.13, 12.6, -0.06, 0.2, 'metal', GRIS);
  caja(14.95, 15.15, 12.13, 12.6, 0.2, 2.1, 'metal', GRIS);
  caja(15.7, 15.95, 12.15, 12.5, 2.05, 10.5, 'concreto', 0xb9b8b0);
  caja(15.0, 15.7, 12.15, 12.5, 2.05, 2.25, 'concreto', 0xb9b8b0);
  caja(9, 15.9, 12.15, 12.5, 10.3, 10.5, 'concreto', CONC);
  caja(0.2, 0.4, 12.15, 12.6, 0.2, 7, 'concreto', CONC);
  caja(0.35, 0.55, 12.15, 12.6, 7, 10.5, 'concreto', CONC);
  caja(0.5, 0.7, 12.15, 12.6, 10.5, 14.2, 'concreto', CONC);
  caja(0.7, 9, 12.15, 12.6, 14.0, 14.2, 'concreto', CONC);
  caja(8.8, 9, 12.15, 12.6, 10.5, 14.0, 'concreto', CONC);
  techo(0.4, 15.6, 0.2, 10.3, 12.22, 'concreto', 0x7d7b75);
  techo(0.7, 8.8, 10.3, 14.0, 12.22, 'concreto', 0x7d7b75);
  caja(15.1, 15.3, 7.75, 8.2, 10.5, 14.2, 'ladrillo', LAD2);
  caja(9, 15.1, 7.75, 8.2, 14.0, 14.2, 'ladrillo', LAD2);

  // set-back rooftop storey with sloping roof
  const px0 = 8, px1 = 14.6, pz0 = 3.6, pz1 = 10.2, h0 = 13.3, h1 = 14.8;
  caja(px0, px1, 12.2, h0, pz0, pz1, 'liso', 0xc4c4bc);
  cuad([px0, h0 - 0.02, pz0], [px1, h0 - 0.02, pz0], [px1, h1, pz0], [px0, h0, pz0], 'liso', 0xc4c4bc);
  cuad([px0, h0 - 0.02, pz1], [px1, h0 - 0.02, pz1], [px1, h1, pz1], [px0, h0, pz1], 'ladrillo', LAD);
  caja(px1 - 0.1, px1 + 0.05, 12.2, h1, pz0, pz1, 'ladrillo', LAD);
  cuad([px0 - 0.1, h0 + 0.03, pz0 - 0.1], [px1 + 0.1, h1 + 0.05, pz0 - 0.1], [px1 + 0.1, h1 + 0.05, pz1 + 0.1], [px0 - 0.1, h0 + 0.03, pz1 + 0.1], 'metal', 0x85898a);
  ventana('der', 5.0, 8.0, 13.0, 14.3, px1 + 0.05, {vidrio: VID, marco: MARCO, nx: 3, ny: 1});
  ventana('frente', 11.6, 14.0, 12.7, 13.7, pz0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- helpers ----------
  // window with narrow sashes at both ends
  function tripartita(cara, a0, a1, y0, y1, p, lado, n) {
    ventana(cara, a0, a0 + lado, y0, y1, p, {vidrio: VID, marco: MARCO, nx: 1, ny: 2, grosor: 0.05});
    ventana(cara, a0 + lado, a1 - lado, y0, y1, p, {vidrio: VID, marco: MARCO, nx: n, ny: 1, grosor: 0.05});
    ventana(cara, a1 - lado, a1, y0, y1, p, {vidrio: VID, marco: MARCO, nx: 1, ny: 2, grosor: 0.05});
  }
  // large window with a row of small panes at the bottom
  function ventanal(cara, a0, a1, y0, y1, p, lado, n, nb) {
    ventana(cara, a0, a1, y0, y0 + 0.45, p, {vidrio: VOSC, marco: MARCO, nx: nb, ny: 1, grosor: 0.05});
    tripartita(cara, a0, a1, y0 + 0.45, y1, p, lado, n);
  }

  // ---------- main facade, upper floors ----------
  const pisos = [[6.6, 8.2], [9.6, 10.85]];
  const verdes = [[0.7, 4.3], [11.1, 14.6]];
  for (let f = 0; f < 2; f++) {
    const y0 = pisos[f][0], y1 = pisos[f][1];
    for (let b = 0; b < 2; b++) {
      const a0 = verdes[b][0], a1 = verdes[b][1];
      tripartita('frente', a0, a1, y0, y1, 0.1, 0.5, 2);
      caja(a0 - 0.1, a1 + 0.1, y0 - 0.24, y0, -0.12, 0.12, 'ladrillo', LAD2);
      caja(a0 - 0.1, a1 + 0.1, y1, y1 + 0.24, -0.12, 0.12, 'ladrillo', LAD2);
    }
    // small windows on the green return
    ventana('der', 0.5, 1.75, y0, y1, 15.1, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    caja(15.05, 15.22, y0 - 0.24, y0, 0.4, 1.85, 'ladrillo', LAD2);
    caja(15.05, 15.22, y1, y1 + 0.24, 0.4, 1.85, 'ladrillo', LAD2);
  }
  ventanal('frente', 5.55, 9.85, 6.15, 8.42, 0, 0.5, 2, 7);
  ventanal('frente', 5.55, 9.85, 9.35, 11.2, 0, 0.5, 3, 7);
  caja(5.55, 9.85, 8.45, 9.32, -0.05, 0.05, 'liso', BLANCO);

  // signs on the upper floors
  aviso('frente', 1.2, 3.75, 6.65, 8.12, 0.0, 'CREDIMASIVOS', {fondo: 0x3558a0, tinta: 0xffffff});
  caja(6.1, 9.3, 6.68, 8.3, -0.1, 0.02, 'liso', 0x65b3c4);
  aviso('frente', 6.12, 9.28, 7.8, 8.28, -0.12, 'CREDIMASIVOS', {fondo: 0x8ccbd6, tinta: 0x24458c});
  aviso('frente', 6.12, 7.85, 6.98, 7.78, -0.12, 'PRESTAMOS A PENSIONADOS', {fondo: 0x3f8a68, tinta: 0xf2e23c});
  aviso('frente', 7.88, 9.28, 6.98, 7.78, -0.12, 'Y ACTIVOS', {fondo: 0xb9dfdc, tinta: 0x3b8a50});
  aviso('frente', 6.12, 9.28, 6.7, 6.96, -0.12, '350 3882005 - 3152769809', {fondo: 0x25519b, tinta: 0xffffff});
  caja(6.35, 9.75, 5.32, 6.12, -0.1, 0.02, 'liso', 0xc5dcea);
  aviso('frente', 6.37, 9.73, 5.58, 6.1, -0.12, 'PRESTAMOS', {fondo: 0xc5dcea, tinta: 0x2d78bd});
  aviso('frente', 6.37, 9.73, 5.34, 5.57, -0.12, 'PENSIONADOS Y ACTIVOS OFICIALES', {fondo: 0xc5dcea, tinta: 0x2d5a9a});
  aviso('frente', 12.0, 14.2, 6.65, 8.1, 0.0, 'REDUCE MEDIDAS', {fondo: 0xc9d8b8, tinta: 0x4d7d4a});
  // projecting vertical sign
  caja(10.2, 10.72, 6.05, 8.0, -0.55, 0.12, 'liso', 0xe2e6ea);
  const letras = 'PRESTAMOS';
  for (let i = 0; i < 9; i++) {
    const yb = 7.96 - (i + 1) * 0.208;
    aviso('frente', 10.24, 10.68, yb, yb + 0.2, -0.57, letras[i], {fondo: 0xe2e6ea, tinta: 0x263f78});
    aviso('der', -0.5, 0.0, yb, yb + 0.2, 10.74, letras[i], {fondo: 0xe2e6ea, tinta: 0x263f78});
    aviso('izq', -0.5, -0.05, yb, yb + 0.2, 10.18, letras[i], {fondo: 0xe2e6ea, tinta: 0x263f78});
  }
  // corner sign band
  caja(11.2, 15.1, 5.35, 6.15, -0.1, 0.12, 'liso', 0xd6ad48);
  aviso('frente', 11.25, 13.1, 5.4, 6.1, -0.12, 'DOTACIONES', {fondo: 0xd9b04a, tinta: 0x5a2d1c});
  aviso('frente', 13.15, 15.05, 5.4, 6.1, -0.12, 'UNIFORMES', {fondo: 0xe0c888, tinta: 0x5a2d1c});
  caja(15.05, 15.2, 5.35, 6.15, -0.1, 2.1, 'liso', 0xd9502c);
  aviso('der', -0.05, 2.05, 5.38, 6.12, 15.22, 'iconfex', {fondo: 0xe0552e, tinta: 0xffffff});

  // ---------- right side, brick bay ----------
  const lat = [[2.95, 5.85], [6.5, 9.1]];
  for (let k = 0; k < 2; k++) {
    const a0 = lat[k][0], a1 = lat[k][1];
    ventanal('der', a0, a1, 6.2, 8.5, 15.9, 0.42, 2, 5);
    pano('der', a0, a1, 8.5, 9.2, 15.92, 'liso', VERDE);
    ventanal('der', a0, a1, 9.2, 11.4, 15.9, 0.42, 2, 5);
  }
  aviso('der', 3.4, 5.4, 6.8, 8.3, 15.98, 'MEDIDAS', {fondo: 0xb8cfc0, tinta: 0x4c7558});
  aviso('der', 7.0, 8.7, 9.8, 11.1, 15.98, 'CREDIMASIVOS', {fondo: 0x3c78b8, tinta: 0xffffff});
  aviso('der', 2.95, 5.85, 6.2, 6.6, 15.99, '311 877 9122', {fondo: 0x39443f, tinta: 0xe8ebe4});
  aviso('der', 2.15, 3.4, 5.38, 6.12, 15.93, 'iconfex', {fondo: 0xe0552e, tinta: 0xffffff});
  aviso('der', 3.4, 5.9, 5.38, 6.12, 15.93, 'DOTACIONES INDUSTRIALES', {fondo: 0xe6e2da, tinta: 0x9b3026});
  aviso('der', 6.3, 9.4, 5.38, 6.12, 15.93, 'UNIFORMES Y BORDADOS', {fondo: 0xe6e6e2, tinta: 0xa83b32});

  // ---------- ground floor, left unit: La Puerta del Barrio ----------
  caja(0.3, 5.0, 0, 2.7, 0.82, 0.95, 'ladrillo', 0x70503c);
  ventana('frente', 0.35, 5.0, 3.25, 5.2, 0.9, {vidrio: 0x4f6557, marco: MARCO, nx: 4, ny: 1});
  caja(0.3, 5.0, 2.7, 3.22, 0.62, 0.95, 'liso', 0xd8cfb8);
  aviso('frente', 1.25, 4.05, 2.74, 3.18, 0.6, 'LA PUERTA DEL BARRIO', {fondo: 0x3b2420, tinta: 0xf0e6cd});
  aviso('frente', 0.35, 1.2, 2.76, 3.16, 0.6, 'PUERTA', {fondo: 0xd8cfb8, tinta: 0x35241e});
  aviso('frente', 4.1, 4.95, 2.76, 3.16, 0.6, 'BARRIO', {fondo: 0xd8cfb8, tinta: 0x35241e});
  caja(1.7, 2.85, 0, 2.5, 0.76, 0.9, 'metal', NEGRO);
  ventana('frente', 1.8, 2.75, 0.1, 2.4, 0.76, {vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1});
  aviso('frente', 0.6, 1.55, 1.75, 2.2, 0.8, 'BBC', {fondo: 0x59442f, tinta: 0xf1ead9});
  aviso('frente', 3.5, 4.85, 1.75, 2.25, 0.8, 'LA PUERTA DEL BARRIO', {fondo: 0x4b382b, tinta: 0xeee2c8});
  aviso('frente', 2.72, 3.68, 3.3, 4.75, 0.8, 'SE ARRIENDA', {fondo: 0x587948, tinta: 0xf0e35c});
  const lineas = ['FACHADAS', 'CUBIERTAS', 'PISOS', 'PLAZOLETAS', 'POLICARBONATO'];
  for (let i = 0; i < 5; i++) {
    aviso('frente', 3.74, 4.96, 4.82 - i * 0.34, 5.16 - i * 0.34, 0.8, lineas[i], {fondo: 0x30492f, tinta: i % 2 ? 0xe8e2c0 : 0xe6cf4a});
  }

  // ---------- ground floor, corner unit: Tostao ----------
  caja(5.0, 5.2, 0, 5.3, 0.75, 0.95, 'liso', 0x3a3a38);
  rejilla(5.2, 14.8, 3.15, 5.2, 7, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.9, {vidrio: VOSC, marco: MARCO, grosor: 0.05});
  });
  caja(5.2, 14.85, 2.6, 3.12, 0.68, 0.95, 'metal', 0xb8bbb9);
  for (let i = 0; i < 38; i++) {
    const xx = 5.35 + i * 0.25;
    if (xx < 10.0 || xx > 12.3) pano('frente', xx, xx + 0.05, 2.62, 3.1, 0.67, 'metal', 0x8d9190);
  }
  aviso('frente', 10.1, 12.3, 2.64, 3.08, 0.66, "TOSTAO'", {fondo: 0xb8bbb9, tinta: 0x2b2725});
  rejilla(5.2, 14.8, 0.1, 2.58, 6, 1, (a0, a1, y0, y1, i) => {
    ventana('frente', a0, a1, y0, y1, 0.9, {vidrio: VOSC, marco: 0x4a4d4c, nx: 2, ny: i === 4 ? 1 : 2, grosor: 0.06});
  });
  // posters behind the mezzanine glass near the corner
  aviso('frente', 12.15, 13.35, 3.25, 5.1, 0.8, 'DISEÑA', {fondo: 0x4a3a2c, tinta: 0xe9b93c});
  aviso('frente', 13.5, 14.7, 3.25, 5.1, 0.8, 'TU ESTILO', {fondo: 0xd9a63a, tinta: 0x33251c});

  // corner return
  ventana('der', 0.95, 2.08, 0.1, 2.58, 14.8, {vidrio: VOSC, marco: MARCO, nx: 1, ny: 2});
  ventana('der', 0.95, 2.08, 3.15, 5.2, 14.8, {vidrio: VOSC, marco: MARCO});
  caja(14.75, 14.95, 2.6, 3.12, 0.68, 2.1, 'metal', 0xb8bbb9);

  // side ground floor
  caja(15.4, 15.62, 2.6, 3.12, 2.1, 5.2, 'metal', 0xb8bbb9);
  aviso('der', 2.5, 4.8, 2.64, 3.08, 15.64, "TOSTAO'", {fondo: 0xb8bbb9, tinta: 0x2b2725});
  ventana('der', 2.2, 5.1, 0.1, 2.58, 15.5, {vidrio: VOSC, marco: MARCO, nx: 3, ny: 1});
  ventana('der', 2.2, 5.1, 3.15, 5.2, 15.5, {vidrio: VOSC, marco: MARCO, nx: 2, ny: 1});
  aviso('der', 2.3, 3.6, 3.25, 5.1, 15.6, 'DISEÑA TU', {fondo: 0x3b3027, tinta: 0xe5b23a});
  aviso('der', 3.72, 5.0, 3.25, 5.1, 15.6, 'UNIFORME', {fondo: 0x56888a, tinta: 0xf0e9d8});
  aviso('der', 5.25, 6.25, 3.2, 5.1, 15.53, 'MODA', {fondo: 0xcfc8b8, tinta: 0x37302b});
  aviso('der', 5.3, 6.2, 1.3, 2.7, 15.53, 'SE ARRIENDA', {fondo: 0xe6ded0, tinta: 0xb5382c});
  ventana('der', 6.4, 8.1, 0.05, 2.5, 15.5, {vidrio: VOSC, marco: 0x55504a, nx: 2, ny: 1});
  ventana('der', 8.4, 10.2, 0.05, 2.5, 15.5, {vidrio: VOSC, marco: 0x55504a, nx: 2, ny: 1});
  ventana('der', 6.4, 8.1, 3.5, 5.1, 15.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  ventana('der', 8.4, 10.2, 3.5, 5.1, 15.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(15.45, 15.62, 2.62, 3.35, 6.35, 8.1, 'liso', 0xc84c48);
  aviso('der', 6.38, 8.07, 2.65, 3.32, 15.64, 'PAPELERIA', {fondo: 0xcf5a55, tinta: 0xffffff});
  caja(15.45, 15.62, 2.62, 3.35, 8.4, 10.1, 'liso', 0xd8dce4);
  aviso('der', 8.43, 10.07, 2.65, 3.32, 15.64, 'FOTOCOPIAS', {fondo: 0xd8dce4, tinta: 0x344f94});

  // low rear volume, side
  ventana('der', 11.2, 13.6, 5.2, 7.0, 15.3, {vidrio: VID, marco: 0xc58a35, nx: 2, ny: 1});
  ventana('der', 11.2, 13.6, 2.9, 4.4, 15.3, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  caja(15.2, 15.36, 0, 2.3, 11.4, 13.4, 'metal', 0x5b5f60);

  // ---------- back ----------
  const niveles = [[3.4, 4.8], [6.6, 8.1], [9.6, 10.9]];
  for (let f = 0; f < 3; f++) {
    for (let c = 0; c < 3; c++) {
      const a = 1.2 + c * 2.6;
      ventana('fondo', a, a + 1.8, niveles[f][0], niveles[f][1], 14.2, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
  }
  for (let c = 0; c < 2; c++) {
    const a = 9.8 + c * 2.7;
    ventana('fondo', a, a + 1.8, 3.4, 4.8, 14.2, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', a, a + 1.8, 5.8, 7.2, 14.2, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    ventana('fondo', a, a + 1.8, 9.6, 10.9, 10.5, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
  }
  caja(1.4, 2.4, 0, 2.2, 14.1, 14.25, 'metal', 0x5b5f60);
}
