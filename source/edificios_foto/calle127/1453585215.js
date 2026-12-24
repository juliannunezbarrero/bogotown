export const medidas = { ancho: 13.1, fondo: 9.3, alto: 13.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe2e4e3, CLARO = 0xc6c9c9, FASCIA = 0xb4b8bc, OSCURO = 0x5b6066;
  const JUNTA = 0x484d52, NEGRO = 0x17191b, VERDE = 0x98a69d, GRIS = 0x5c686e, MARCO = 0x7d8885;

  // ---------- Main volumes ----------
  caja(0.1, 13.0, 0, 1.25, 0.6, 9.2, 'liso', CLARO);        // recessed low level
  caja(2.05, 13.0, 1.25, 3.95, 0, 9.2, 'liso', CLARO);      // shop floor
  caja(0.1, 2.05, 1.25, 3.95, 0.6, 9.2, 'liso', CLARO);     // recessed left bay
  caja(0.1, 13.0, 3.95, 9.3, 0, 9.2, 'liso', CLARO);        // floors 2 and 3
  caja(0.1, 12.0, 9.7, 11.5, 1.4, 9.2, 'liso', CLARO);      // set-back top floor

  // Underside of the overhangs
  cuad([2.05,1.25,-0.1],[13.0,1.25,-0.1],[13.0,1.25,0.6],[2.05,1.25,0.6], 'liso', 0xaeb1b0);
  cuad([0.1,3.94,-0.1],[2.05,3.94,-0.1],[2.05,3.94,0.6],[0.1,3.94,0.6], 'liso', 0xaeb1b0);

  // White slab bands
  const bandas = [[3.95, 4.35], [6.55, 6.9], [9.3, 9.7]];
  for (const [a, b] of bandas) {
    caja(0, 13.1, a, b, -0.18, 1.4, 'liso', BLANCO);
    caja(0.1, 13.1, a, b, 1.4, 9.25, 'liso', BLANCO);
    cuad([0,a,-0.18],[13.1,a,-0.18],[13.1,a,0],[0,a,0], 'liso', 0xb5b8b8);
  }

  // White and black bands under the shop window
  caja(2.05, 13.05, 1.25, 1.6, -0.1, 0.6, 'liso', BLANCO);
  caja(2.05, 13.05, 1.6, 2.05, -0.12, 0.6, 'liso', NEGRO);

  // ---------- Low level ----------
  const bajos = [[2.9, 6.1], [6.3, 8.7], [8.9, 12.05]];
  for (const [a, b] of bajos)
    ventana('frente', a, b, 0.08, 1.23, 0.6, {vidrio: 0x2b3633, marco: 0xc9cecb, grosor: 0.05, nx: 2});
  caja(6.1, 6.3, 0, 1.25, 0.45, 0.6, 'liso', BLANCO);
  caja(8.7, 8.9, 0, 1.25, 0.45, 0.6, 'liso', BLANCO);
  caja(12.1, 12.98, 0, 1.25, 0.15, 1.2, 'liso', BLANCO);
  caja(2.05, 2.85, 0, 1.25, 0.05, 0.6, 'liso', BLANCO);

  // ---------- Left bay: shutter and glazed panel ----------
  caja(1.85, 2.05, 0, 3.95, 0, 0.6, 'liso', BLANCO);
  pano('frente', 0.25, 1.8, 0, 2.3, 0.57, 'metal', 0xd5d8d8);
  for (let i = 1; i < 12; i++)
    pano('frente', 0.25, 1.8, i * 0.19, i * 0.19 + 0.025, 0.55, 'liso', 0xa6abad);
  caja(0.1, 1.85, 2.3, 2.6, 0.45, 0.6, 'liso', BLANCO);
  ventana('frente', 0.15, 1.82, 2.65, 3.9, 0.6, {vidrio: 0x7d8987, marco: MARCO, grosor: 0.05});

  // ---------- Shop floor ----------
  const tienda = [2.08, 5.4, 8.2, 11.75];
  for (let i = 0; i < 3; i++)
    ventana('frente', tienda[i], tienda[i + 1], 2.05, 3.95, 0, {vidrio: VERDE, marco: 0x59635f, grosor: 0.03, saliente: 0.04});
  for (const x of [3.7, 6.8, 9.6])
    pano('frente', x, x + 0.015, 2.09, 3.91, -0.015, 'liso', 0x808d86);
  // Slatted shutter at the right corner
  pano('frente', 11.78, 12.98, 2.07, 3.93, -0.02, 'metal', 0xa3b0a8);
  for (let i = 1; i < 15; i++)
    pano('frente', 11.78, 12.98, 2.07 + i * 0.124, 2.095 + i * 0.124, -0.035, 'liso', 0x6d7a73);
  aviso('frente', 12.05, 12.75, 3.55, 3.8, -0.06, 'SALIDA', {fondo: 0x14764c, tinta: 0xffffff});

  // ---------- Floor 2 ----------
  ventana('frente', 0.1, 2.1, 4.35, 6.55, 0, {vidrio: 0x606c6d, marco: MARCO, grosor: 0.03, saliente: 0.04, nx: 2});
  ventana('frente', 2.1, 7.2, 4.35, 6.55, 0, {vidrio: 0x75827f, marco: MARCO, grosor: 0.03, saliente: 0.04, nx: 3});
  ventana('frente', 7.2, 13.0, 4.35, 6.55, 0, {vidrio: VERDE, marco: MARCO, grosor: 0.03, saliente: 0.04, nx: 4});
  pano('frente', 3.5, 3.95, 4.4, 6.5, -0.02, 'liso', 0xa9b2af);
  pano('frente', 7.25, 8.3, 4.4, 5.65, -0.02, 'vidrio', 0x3c4746);
  pano('frente', 10.6, 11.7, 6.33, 6.45, -0.02, 'liso', 0x626d69);

  // ---------- Floor 3 ----------
  ventana('frente', 0.1, 13.0, 6.9, 9.3, 0, {vidrio: GRIS, marco: MARCO, grosor: 0.03, saliente: 0.04, nx: 8});
  for (const x of [0.75, 3.35, 8.2, 11.9])
    pano('frente', x, x + 0.4, 6.95, 9.25, -0.02, 'liso', 0xa7afb0);
  pano('frente', 3.9, 5.0, 9.03, 9.15, -0.02, 'liso', 0x8b9698);

  // Glass returns at both corners
  for (const [a, b] of [[4.35, 6.55], [6.9, 9.3]]) {
    ventana('izq', 0, 1.4, a, b, 0.1, {vidrio: 0x7e8b8e, marco: MARCO, grosor: 0.03, saliente: 0.04});
    ventana('der', 0, 2.6, a, b, 13.0, {vidrio: 0x7e8b8e, marco: MARCO, grosor: 0.03, saliente: 0.04, nx: 2});
    ventana('der', 3.4, 5.6, a + 0.5, b - 0.35, 13.0, {vidrio: GRIS, marco: MARCO, nx: 2});
    ventana('der', 6.4, 8.6, a + 0.5, b - 0.35, 13.0, {vidrio: GRIS, marco: MARCO, nx: 2});
  }
  ventana('der', 0.1, 2.6, 2.1, 3.9, 13.0, {vidrio: VERDE, marco: MARCO, grosor: 0.03, saliente: 0.04, nx: 2});
  ventana('der', 3.4, 5.6, 2.4, 3.7, 13.0, {vidrio: GRIS, marco: MARCO, nx: 2});
  ventana('der', 6.4, 8.6, 2.4, 3.7, 13.0, {vidrio: GRIS, marco: MARCO, nx: 2});

  // ---------- Set-back top floor and terrace ----------
  const col4 = [0.1, 3.2, 8.0, 11.65];
  for (let i = 0; i < 3; i++)
    ventana('frente', col4[i] + 0.35, col4[i + 1], 9.72, 11.48, 1.4, {vidrio: 0x4f5a5e, marco: 0x6f797a, grosor: 0.04, nx: i === 1 ? 3 : 2});
  for (const x of col4)
    caja(x, x + 0.35, 9.7, 11.5, 1.2, 1.45, 'liso', BLANCO);
  ventana('der', 1.8, 4.6, 9.75, 11.4, 12.0, {vidrio: 0x4f5a5e, marco: 0x6f797a, grosor: 0.04, nx: 3});
  ventana('der', 5.4, 8.4, 9.75, 11.4, 12.0, {vidrio: 0x4f5a5e, marco: 0x6f797a, grosor: 0.04, nx: 3});

  // Black railing with horizontal bars
  const zb = -0.12, xi = 0.05, xd = 13.02;
  for (let i = 0; i <= 8; i++) {
    const x = xi + (xd - xi - 0.04) * i / 8;
    caja(x, x + 0.04, 9.7, 10.65, zb, zb + 0.04, 'metal', NEGRO);
  }
  for (let i = 1; i <= 5; i++) {
    const z = zb + i * 1.82;
    caja(xd - 0.04, xd, 9.7, 10.65, z, z + 0.04, 'metal', NEGRO);
  }
  caja(xi, xi + 0.04, 9.7, 10.65, 1.34, 1.38, 'metal', NEGRO);
  for (let k = 0; k < 5; k++) {
    const y = 9.86 + k * 0.187, h = k === 4 ? 0.045 : 0.022;
    caja(xi, xd, y, y + h, zb, zb + 0.03, 'metal', NEGRO);
    caja(xi, xi + 0.03, y, y + h, zb, 1.4, 'metal', NEGRO);
    caja(xd - 0.03, xd, y, y + h, zb, 9.02, 'metal', NEGRO);
  }

  // ---------- Deep roof fascia, soffit and parapet ----------
  caja(0.02, 13.08, 11.5, 12.8, 0, 9.28, 'liso', FASCIA);
  cuad([0.02,11.49,0],[13.08,11.49,0],[13.08,11.49,9.28],[0.02,11.49,9.28], 'liso', 0xc3c4c2);
  for (const x of [2.2, 4.9, 7.6, 10.8])
    cuad([x,11.475,0.6],[x+0.16,11.475,0.6],[x+0.16,11.475,0.76],[x,11.475,0.76], 'liso', 0x74777a);
  caja(0.02, 13.08, 12.8, 13.1, 0, 0.18, 'liso', FASCIA);
  caja(0.02, 13.08, 12.8, 13.1, 9.1, 9.28, 'liso', FASCIA);
  caja(0.02, 0.2, 12.8, 13.1, 0.18, 9.1, 'liso', FASCIA);
  caja(12.9, 13.08, 12.8, 13.1, 0.18, 9.1, 'liso', FASCIA);
  caja(0.02, 13.08, 13.1, 13.14, -0.03, 0.2, 'metal', 0x73787d);
  techo(0.2, 12.9, 0.18, 9.1, 12.82, 'concreto', 0x8b8c8a);
  // Raised rear volume
  caja(0.02, 3.8, 12.8, 13.6, 4.6, 9.28, 'liso', OSCURO);
  techo(0.15, 3.65, 4.75, 9.1, 13.6, 'concreto', 0x85868a);
  caja(8.4, 9.6, 12.8, 13.3, 5.5, 6.7, 'metal', 0xa0a5a8);

  // ---------- Dark left party wall ----------
  caja(0.06, 0.12, 0, 11.5, 1.4, 9.2, 'liso', OSCURO);
  pano('izq', 0, 9.28, 11.5, 13.1, 0, 'liso', OSCURO);
  for (const y of [2.05, 4.15, 5.45, 6.75, 8.1, 9.5])
    pano('izq', 1.4, 9.2, y, y + 0.025, 0.045, 'liso', JUNTA);
  for (const z of [3.35, 5.3, 7.25])
    pano('izq', z, z + 0.025, 0, 11.5, 0.045, 'liso', JUNTA);
  ventana('izq', 1.9, 3.5, 9.95, 11.1, 0.06, {vidrio: 0xa9b8bd, marco: 0x8b9194, grosor: 0.05, saliente: 0.05});
  ventana('izq', 5.5, 7.1, 9.95, 11.1, 0.06, {vidrio: 0xa9b8bd, marco: 0x8b9194, grosor: 0.05, saliente: 0.05});

  // ---------- Back ----------
  const pisos = [[2.5, 3.7], [4.9, 6.2], [7.45, 8.9], [10.1, 11.2]];
  for (const [a, b] of pisos)
    rejilla(0.8, 11.8, a, b, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 9.2, {vidrio: GRIS, marco: MARCO, nx: 2});
    }, {margenX: 0.45, margenY: 0});
  pano('fondo', 1.2, 2.2, 0, 1.24, 9.22, 'metal', 0x6b7074);

  // ---------- Travel posters ----------
  function afiche(x0, x1, y0, y1, templo) {
    const w = x1 - x0, xm = x0 + w * 0.65, yb = y0 + 0.27;
    pano('frente', x0, x1, y0, y1, -0.06, 'liso', 0xf0f1ee);
    pano('frente', x0, xm, yb, y1, -0.07, 'liso', templo ? 0xe8b154 : 0xe9cf69);
    if (templo) {
      pano('frente', x0, xm, yb, yb + 0.3, -0.08, 'liso', 0x80633c);
      pano('frente', x0, xm, y1 - 0.35, y1, -0.08, 'liso', 0xf0c568);
      const c = x0 + w * 0.36;
      cuad([c-0.28,yb+0.2,-0.09],[c+0.28,yb+0.2,-0.09],[c+0.08,yb+0.7,-0.09],[c-0.08,yb+0.7,-0.09], 'liso', 0x5e4a35);
      cuad([c-0.08,yb+0.7,-0.09],[c+0.08,yb+0.7,-0.09],[c+0.01,yb+1.12,-0.09],[c-0.01,yb+1.12,-0.09], 'liso', 0x5e4a35);
    } else {
      cuad([x0+0.35,yb+0.55,-0.08],[x0+1.65,yb+0.55,-0.08],[x0+1.02,yb+1.2,-0.08],[x0+0.98,yb+1.2,-0.08], 'liso', 0xd3b04c);
      pano('frente', x0, xm, yb, yb + 0.55, -0.08, 'liso', 0xdfbc55);
      pano('frente', x0 + 1.25, x0 + 1.6, yb + 0.35, yb + 0.55, -0.09, 'liso', 0x8c4a2b);
      pano('frente', x0 + 1.29, x0 + 1.33, yb + 0.12, yb + 0.35, -0.09, 'liso', 0x8c4a2b);
      pano('frente', x0 + 1.52, x0 + 1.56, yb + 0.12, yb + 0.35, -0.09, 'liso', 0x8c4a2b);
      pano('frente', x0 + 1.37, x0 + 1.49, yb + 0.55, yb + 0.76, -0.09, 'liso', 0xb52c2c);
    }
    aviso('frente', x0, x1, y0, yb, -0.09, templo ? 'Desde: USD 958' : 'Desde: USD 1.485', {fondo: 0x1d3f82, tinta: 0xffffff});
    aviso('frente', xm + 0.05, x1 - 0.05, y1 - 0.68, y1 - 0.42, -0.08, templo ? 'Tailandia' : 'Dubái', {fondo: 0xf0f1ee, tinta: 0xc3363b});
    aviso('frente', xm + 0.05, x1 - 0.05, y1 - 0.92, y1 - 0.69, -0.08, templo ? 'Única' : 'y Egipto', {fondo: 0xf0f1ee, tinta: 0xc3363b});
    aviso('frente', xm + 0.05, x1 - 0.05, y1 - 1.2, y1 - 0.98, -0.08, templo ? 'Bangkok y Chiang Mai' : 'El Cairo y Dubái', {fondo: 0xf0f1ee, tinta: 0x27477f});
    pano('frente', xm + 0.38, x1 - 0.38, y1 - 0.25, y1 - 0.12, -0.08, 'liso', 0x3d8cba);
  }
  afiche(3.95, 7.0, 7.12, 8.82, true);
  afiche(4.0, 7.05, 4.5, 6.35, false);

  // ---------- Dalam Toys logos ----------
  function disco(cx, cy, rx, ry, z, color) {
    const n = 16;
    for (let i = 0; i < n; i += 2) {
      const p = k => [cx + rx * Math.cos(k * 2 * Math.PI / n), cy + ry * Math.sin(k * 2 * Math.PI / n), z];
      cuad([cx, cy, z], p(i), p(i + 1), p(i + 2), 'liso', color);
    }
  }
  function logo(x0, y0, w, h) {
    const X = t => x0 + t * w, Y = t => y0 + t * h;
    disco(X(0.42), Y(0.6), w * 0.35, h * 0.4, -0.06, 0xd9eaf3);
    disco(X(0.42), Y(0.6), w * 0.32, h * 0.365, -0.07, 0x2375c6);
    disco(X(0.5), Y(0.62), w * 0.2, h * 0.24, -0.08, 0x73bbe5);
    disco(X(0.56), Y(0.57), w * 0.17, h * 0.2, -0.09, 0x2375c6);
    disco(X(0.75), Y(0.38), w * 0.25, h * 0.2, -0.095, 0xa9d8ee);
    // Staggered coloured letters
    const letras = [
      ['D', 0.1, 0.46, 0xe23a2e], ['A', 0.24, 0.49, 0xf5c91f], ['L', 0.37, 0.48, 0xe23a2e],
      ['A', 0.49, 0.47, 0xf08a24], ['M', 0.62, 0.45, 0xe23a2e],
      ['T', 0.36, 0.23, 0xf5c91f], ['O', 0.5, 0.24, 0xe23a2e], ['Y', 0.64, 0.23, 0xf5c91f], ['S', 0.78, 0.24, 0xf08a24]
    ];
    for (const [t, a, b, c] of letras)
      aviso('frente', X(a), X(a + 0.135), Y(b), Y(b + 0.22), -0.11, t, {fondo: c === 0xf5c91f ? 0x2375c6 : 0xf3ead0, tinta: c});
    aviso('frente', X(0), X(0.98), Y(0), Y(0.17), -0.11, 'Los Mejores Juguetes', {fondo: 0xe9f1f4, tinta: 0x1d3f82});
  }
  logo(1.0, 4.5, 2.3, 1.85);
  logo(8.5, 4.5, 2.25, 1.85);
  logo(9.95, 2.2, 1.8, 1.6);
}
