export const medidas = { ancho: 10.3, fondo: 24.5, alto: 13.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdedd, GRIS = 0xb4b3ad, MURO = 0xaaa79e, AZUL = 0x1c3a86, AZULOSC = 0x122a66;
  const JUNTA = 0x4a66a8, JUNTAB = 0xa9adb0, OSCURO = 0x18222e, VAZUL = 0x2f5fae, MARCO = 0x2a3038;
  const PIEDRA = 0xbcb4a2, LETRA = 0xe8ebf0, XR = 10.22;

  // ---------- Main volumes, with the side light well ----------
  caja(0.4, XR, 0, 9.6, 0.7, 13.7, 'concreto', MURO);
  caja(3.2, XR, 0, 9.6, 13.7, 16.8, 'concreto', MURO);
  caja(0.2, XR, 0, 9.6, 16.8, 24.2, 'concreto', MURO);
  // set-back top storey
  caja(0.4, XR, 9.6, 12.4, 2.2, 13.7, 'liso', BLANCO);

  // ---------- White frame, left bay ----------
  caja(0.4, 0.85, 0, 9.6, 0.35, 0.7, 'liso', BLANCO);
  caja(3.4, 4.3, 2.9, 9.6, 0.3, 0.7, 'liso', BLANCO);
  caja(0.85, 3.4, 2.9, 3.6, 0.35, 0.7, 'liso', BLANCO);
  caja(0.85, 3.4, 9.0, 9.6, 0.35, 0.7, 'liso', BLANCO);
  for (const y of [4.6, 5.9, 7.2, 8.5]) {
    pano('frente', 3.4, 4.3, y, y + 0.025, 0.29, 'liso', JUNTAB);
    pano('frente', 0.4, 0.85, y, y + 0.025, 0.34, 'liso', JUNTAB);
  }
  for (const x of [1.7, 2.55]) pano('frente', x, x + 0.025, 2.9, 3.6, 0.34, 'liso', JUNTAB);
  // two glazed storeys, large panes with narrow transom strips
  for (const y of [3.6, 6.3]) {
    ventana('frente', 0.85, 3.4, y, y + 1.55, 0.7, {vidrio: VAZUL, marco: 0xb9c2cc, grosor: 0.06, nx: 2, ny: 1});
    ventana('frente', 0.85, 3.4, y + 1.55, y + 2.7, 0.7, {vidrio: 0x3d6db5, marco: 0xb9c2cc, grosor: 0.06, nx: 2, ny: 2});
  }

  // ---------- Projecting blue portal ----------
  caja(4.3, 6.6, 2.9, 9.6, 0, 0.7, 'liso', AZUL);
  caja(9.1, XR, 2.9, 9.6, 0, 0.7, 'liso', AZUL);
  caja(6.6, 9.1, 2.9, 3.6, 0, 0.7, 'liso', AZUL);
  caja(6.6, 9.1, 8.8, 9.6, 0, 0.7, 'liso', AZUL);
  // cladding joints
  for (const y of [3.6, 4.9, 6.2, 7.5, 8.8]) {
    pano('frente', 4.3, 6.6, y, y + 0.025, -0.01, 'liso', JUNTA);
    pano('frente', 9.1, XR, y, y + 0.025, -0.01, 'liso', JUNTA);
  }
  for (const x of [5.45, 6.6, 7.85, 9.1]) {
    pano('frente', x, x + 0.025, 2.9, 3.6, -0.01, 'liso', JUNTA);
    pano('frente', x, x + 0.025, 8.8, 9.6, -0.01, 'liso', JUNTA);
  }
  pano('frente', 5.95, 5.975, 3.6, 8.8, -0.01, 'liso', JUNTA);
  // tall recessed dark window
  ventana('frente', 6.6, 9.1, 3.6, 6.1, 0.7, {vidrio: OSCURO, marco: MARCO, nx: 2, ny: 2});
  caja(6.6, 9.1, 6.1, 6.3, 0.55, 0.7, 'liso', AZULOSC);
  ventana('frente', 6.6, 9.1, 6.3, 8.8, 0.7, {vidrio: OSCURO, marco: MARCO, nx: 2, ny: 2});

  // vertical sign: stacked letters and the big number
  const letras = ['n', 'o', 't', 'a', 'r', 'í', 'a'];
  for (let i = 0; i < letras.length; i++) {
    const y1 = 8.72 - i * 0.53;
    aviso('frente', 4.6, 5.3, y1 - 0.5, y1, -0.025, letras[i], {fondo: AZUL, tinta: LETRA});
  }
  aviso('frente', 4.45, 5.85, 4.0, 4.95, -0.025, '27', {fondo: AZUL, tinta: LETRA});
  pano('frente', 4.5, 6.1, 3.8, 3.86, -0.025, 'liso', 0xb5303a);

  // blue return on the right side, with the second sign
  caja(XR, 10.26, 0, 7.4, 0.7, 2.6, 'liso', AZULOSC);
  pano('der', 0.7, 2.6, 2.9, 2.93, 10.27, 'liso', JUNTA);
  for (let i = 0; i < letras.length; i++) {
    const y1 = 7.1 - i * 0.4;
    aviso('der', 1.3, 1.9, y1 - 0.38, y1, 10.28, letras[i], {fondo: AZULOSC, tinta: LETRA});
  }
  aviso('der', 1.0, 2.2, 3.45, 4.25, 10.28, '27', {fondo: AZULOSC, tinta: LETRA});

  // ---------- Ground floor ----------
  caja(0.85, 3.4, 0, 0.7, 0.5, 0.7, 'liso', AZUL);
  ventana('frente', 0.85, 3.4, 0.7, 2.75, 0.7, {vidrio: 0x24477f, marco: 0xc3c8cc, nx: 2, ny: 1});
  pano('frente', 2.1, 2.125, 0, 0.7, 0.49, 'liso', JUNTA);
  caja(3.4, 4.3, 0, 2.9, 0.4, 0.7, 'concreto', PIEDRA);
  for (const y of [0.95, 1.9]) pano('frente', 3.4, 4.3, y, y + 0.02, 0.39, 'liso', 0x918b7e);
  // glazed entrance
  caja(4.3, 6.4, 0, 0.1, 0.4, 0.7, 'concreto', GRIS);
  ventana('frente', 4.3, 6.4, 0.1, 2.25, 0.7, {vidrio: 0x26374c, marco: 0x59616a, nx: 3, ny: 1});
  ventana('frente', 4.3, 6.4, 2.25, 2.85, 0.7, {vidrio: 0x26374c, marco: 0x59616a, nx: 3, ny: 1});
  caja(5.24, 5.28, 0.8, 1.6, 0.58, 0.7, 'metal', 0xc8ccd0);
  caja(5.42, 5.46, 0.8, 1.6, 0.58, 0.7, 'metal', 0xc8ccd0);
  aviso('frente', 5.75, 6.3, 2.98, 3.3, -0.025, '24', {fondo: AZUL, tinta: LETRA});
  caja(6.4, 6.9, 0, 2.9, 0.4, 0.7, 'metal', 0x82868a);
  caja(6.9, 9.6, 0, 0.7, 0.5, 0.7, 'liso', AZUL);
  for (const x of [7.8, 8.7]) pano('frente', x, x + 0.025, 0, 0.7, 0.49, 'liso', JUNTA);
  ventana('frente', 6.9, 9.6, 0.7, 2.75, 0.7, {vidrio: 0x1d3358, marco: 0xc3c8cc, nx: 2, ny: 1});
  caja(9.6, XR, 0, 2.9, 0.3, 0.7, 'concreto', PIEDRA);

  // ---------- White coping, terrace and top storey ----------
  caja(0.4, 4.3, 9.6, 10.0, 0.3, 0.6, 'liso', BLANCO);
  caja(4.3, XR, 9.6, 10.0, 0, 0.35, 'liso', BLANCO);
  caja(0.4, 0.6, 9.6, 10.0, 0.6, 2.2, 'liso', BLANCO);
  caja(10.02, XR, 9.6, 10.0, 0.35, 2.2, 'liso', BLANCO);
  techo(0.6, 10.02, 0.6, 2.2, 9.62, 'concreto', 0x8d8c88);
  rejilla(0.8, 9.9, 9.75, 12.15, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 2.2, {vidrio: 0x2456c0, marco: 0xaab4c4, nx: 2, ny: 2});
  }, {margenX: 0.04, margenY: 0});
  // white cornice projecting over the top storey
  caja(0.4, XR, 12.4, 12.7, 1.6, 13.7, 'liso', BLANCO);

  // ---------- Roofs ----------
  techo(0.6, 10.0, 1.8, 13.5, 12.72, 'concreto', 0x85847f);
  caja(0.4, 0.55, 12.7, 12.95, 1.6, 13.7, 'liso', GRIS);
  caja(10.07, XR, 12.7, 12.95, 1.6, 13.7, 'liso', GRIS);
  caja(0.55, 10.07, 12.7, 12.95, 13.55, 13.7, 'liso', GRIS);
  caja(6.6, 9.4, 12.7, 13.4, 9.5, 12.8, 'concreto', MURO);
  caja(2.0, 3.4, 12.7, 13.25, 8.0, 9.4, 'metal', 0x9a9fa3);
  // lower rear roof with parapets
  techo(3.4, 10.0, 13.7, 24.0, 9.62, 'concreto', 0x85847f);
  techo(0.4, 3.4, 17.0, 24.0, 9.62, 'concreto', 0x85847f);
  caja(10.04, XR, 9.6, 10.2, 13.7, 24.2, 'concreto', GRIS);
  caja(0.2, 0.38, 9.6, 10.2, 16.8, 24.2, 'concreto', GRIS);
  caja(0.38, 10.04, 9.6, 10.2, 24.02, 24.2, 'concreto', GRIS);
  caja(0.38, 3.2, 9.6, 10.2, 16.8, 16.98, 'concreto', GRIS);
  caja(3.2, 3.38, 9.6, 10.2, 13.7, 16.98, 'concreto', GRIS);
  caja(6.0, 7.4, 9.6, 10.6, 18.5, 20.0, 'metal', 0x9a9fa3);

  // ---------- Rear facade, light well and party walls ----------
  for (let f = 0; f < 3; f++) {
    const y = 0.9 + f * 3.1;
    rejilla(0.8, 9.7, y, y + 1.6, 4, 1, (a0, a1, y0, y1, i) => {
      if (f === 0 && i === 3) {
        ventana('fondo', a0 + 0.4, a1 - 0.4, 0.05, 2.4, 24.2, {vidrio: 0x37424c, marco: 0x6c7276});
      } else {
        ventana('fondo', a0, a1, y0, y1, 24.2, {vidrio: 0x3a4d60, marco: 0xb5b9bb, nx: 2});
      }
    }, {margenX: 0.25, margenY: 0});
    ventana('izq', 14.3, 16.2, y, y + 1.6, 3.2, {vidrio: 0x3a4d60, marco: 0xb5b9bb, nx: 2});
    ventana('fondo', 0.9, 2.7, y, y + 1.6, 13.7, {vidrio: 0x3a4d60, marco: 0xb5b9bb, nx: 2});
    // slab lines on the exterior walls
    if (f > 0) {
      const s = f * 3.1 + 0.1;
      pano('fondo', 0.2, XR, s, s + 0.12, 24.22, 'concreto', 0x969389);
      pano('der', 2.6, 24.2, s, s + 0.12, XR + 0.02, 'concreto', 0x969389);
      pano('izq', 0.7, 13.7, s, s + 0.12, 0.38, 'concreto', 0x969389);
      pano('izq', 16.8, 24.2, s, s + 0.12, 0.18, 'concreto', 0x969389);
    }
  }
  for (const x of [3.9, 6.8]) {
    ventana('fondo', x, x + 2.0, 10.4, 11.9, 13.7, {vidrio: 0x3a4d60, marco: 0xb5b9bb, nx: 2});
  }
}
