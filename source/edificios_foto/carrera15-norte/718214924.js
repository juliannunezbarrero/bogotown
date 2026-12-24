export const medidas = { ancho: 17, fondo: 28, alto: 25.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8694a, LADO = 0x8f573d, GRIS = 0x6f7a82, GRISL = 0x858b8e, NEGRO = 0x1c1e21;
  const VID = 0x39454f, VIDC = 0x7f8d96, AZUL = 0x213f9c, ROJO = 0xe2553f, BLANCO = 0xf2f2f0;
  const R = 0.5; // depth of the brick screen in front of the grey body

  // horizontal soffit, visible from below
  const sofito = (x0, x1, z0, z1, y, mat, col) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], mat, col);

  // ---------- MAIN VOLUMES ----------
  caja(0, 16.9, 5.5, 21.3, R, 22, 'liso', GRIS);
  caja(0, 16.9, 0, 5.5, 7, 22, 'concreto', GRISL);
  caja(0, 17, 0, 7.2, 22, 28, 'concreto', GRISL);
  caja(5.9, 17, 0, 5.5, 1.6, 7, 'ladrillo', LAD);
  caja(0, 0.4, 0, 5.5, 0.9, 7, 'ladrillo', LADO);
  caja(16.9, 17, 5.5, 22.4, R, 3, 'ladrillo', LAD);
  caja(11.15, 16.4, 21.3, 23.7, R, 8, 'ladrillo', LAD);
  caja(16.4, 16.9, 21.3, 22.4, R, 8, 'ladrillo', LAD);

  // ---------- BRICK SCREEN, STEPPED ----------
  const filas = [8.5, 11.25, 14, 16.75, 19.5, 22.2];
  const topes = [13.0, 15.75, 18.5, 21.4, 23.7];
  const bordes = [0, 2.85, 5.6, 8.4, 11.15, 14.1];
  const tiras = [[0.7, 2.5], [3.5, 5.3], [6.3, 8.15], [9.0, 10.85], [11.75, 13.6]];
  const chicas = [null, [3.45, 4.85], [6.2, 7.6], [9.0, 10.4], [11.8, 13.2]];

  // brick wall with openings stacked from bottom to top
  const muro = (x0, x1, y0, y1, huecos) => {
    let y = y0;
    for (const h of huecos) {
      caja(x0, x1, y, h[2], 0, R, 'ladrillo', LAD);
      caja(x0, h[0], h[2], h[3], 0, R, 'ladrillo', LAD);
      caja(h[1], x1, h[2], h[3], 0, R, 'ladrillo', LAD);
      sofito(h[0], h[1], 0, R, h[3] - 0.005, 'ladrillo', LADO);
      y = h[3];
    }
    caja(x0, x1, y, y1, 0, R, 'ladrillo', LAD);
  };
  // small four-pane window, slightly recessed
  const chica = (x0, x1, y0, y1) => {
    caja(x0, x1, y0, y1, 0.24, R, 'liso', NEGRO);
    ventana('frente', x0, x1, y0, y1, 0.24, {vidrio: VID, marco: NEGRO, nx: 2, ny: 2, grosor: 0.06});
  };
  // wide window with a large pane and a narrow side pane
  const ancha = (x0, x1, y0, y1, vid) => {
    ventana('frente', x0, x1, y0, y1, R, {vidrio: vid, marco: NEGRO, grosor: 0.07});
    const m = x0 + (x1 - x0) * 0.73;
    caja(m - 0.03, m + 0.03, y0 + 0.05, y1 - 0.05, R - 0.07, R, 'metal', NEGRO);
  };

  for (let k = 0; k < 5; k++) {
    const huecos = [];
    const t = tiras[k];
    if (k > 0) {
      const c = chicas[k];
      huecos.push([c[0], c[1], filas[0] - 0.7, filas[0] + 0.7]);
      chica(c[0], c[1], filas[0] - 0.7, filas[0] + 0.7);
    }
    for (let f = 1; f < k; f++) {
      huecos.push([t[0], t[1], filas[f] - 0.65, filas[f] + 0.65]);
      ancha(t[0], t[1], filas[f] - 0.65, filas[f] + 0.65, (f + k) % 2 ? VID : VIDC);
    }
    // vertical recess: window + grey spandrel + window
    const a = filas[k], b = filas[k + 1];
    huecos.push([t[0], t[1], a - 0.65, b + 0.95]);
    ancha(t[0], t[1], a - 0.65, a + 0.75, VID);
    ancha(t[0], t[1], b - 0.65, b + 0.85, VID);
    pano('frente', t[0], t[1], a + 0.77, b - 0.67, R - 0.015, 'liso', GRISL);
    muro(bordes[k], bordes[k + 1], 7.3, topes[k], huecos);
  }
  // right-hand column of four-pane windows
  const hd = [];
  for (let f = 0; f < 5; f++) {
    hd.push([14.75, 16.1, filas[f] - 0.65, filas[f] + 0.65]);
    chica(14.75, 16.1, filas[f] - 0.65, filas[f] + 0.65);
  }
  muro(14.1, 17, 7.3, 22.4, hd);
  caja(14.1, 16.4, 22.4, 23.7, 0, R, 'ladrillo', LAD);

  // ---------- RECESSED GREY FACADE, UPPER LEFT ----------
  const cintas = [[2, 2.7, 3], [3, 5.45, 5], [4, 8.25, 8]];
  for (const c of cintas) {
    const y = filas[c[0]];
    ventana('frente', 0.3, c[1], y - 0.62, y + 0.65, R, {vidrio: VID, marco: NEGRO, nx: c[2], grosor: 0.06});
    caja(0, c[1] + 0.1, y + 0.72, y + 0.8, R - 0.05, R, 'metal', 0x535d64);
  }
  aviso('frente', 1.9, 3.1, 19.2, 19.85, R - 0.08, 'SE ARRIENDA', {fondo: BLANCO, tinta: 0xb04040});
  aviso('frente', 6.6, 7.8, 19.2, 19.85, R - 0.08, 'SE ARRIENDA', {fondo: BLANCO, tinta: 0xb04040});

  // ---------- GROUND FLOOR ----------
  caja(0, 17, 5.5, 7.3, 0, R, 'ladrillo', LAD);
  caja(0, 0.95, 0, 5.5, 0, 0.9, 'ladrillo', LAD);
  caja(5.0, 5.95, 0, 4.1, 0, 0.9, 'ladrillo', LAD);
  caja(11.0, 11.8, 0, 4.1, 0, 0.9, 'ladrillo', LAD);
  caja(16.2, 17, 0, 4.1, 0, 1.6, 'ladrillo', LAD);
  // beam with eight square openings
  caja(5.0, 17, 4.1, 4.65, 0, R, 'ladrillo', LAD);
  caja(5.0, 17, 5.38, 5.5, 0, R, 'ladrillo', LAD);
  let xa = 5.0;
  for (let i = 0; i < 8; i++) {
    const c = 6.4 + i * 1.36;
    caja(xa, c - 0.36, 4.65, 5.38, 0, R, 'ladrillo', LAD);
    sofito(c - 0.36, c + 0.36, 0, R, 5.375, 'ladrillo', LADO);
    xa = c + 0.36;
  }
  caja(xa, 17, 4.65, 5.38, 0, R, 'ladrillo', LAD);
  caja(5.0, 17, 4.1, 5.5, R, R + 0.1, 'liso', 0x2c2522);
  sofito(5.0, 17, 0, R + 0.1, 4.095, 'ladrillo', LADO);
  sofito(0, 17, 0, 1.6, 5.49, 'liso', 0x4b4542);
  sofito(0, 5.9, 1.6, 7, 5.49, 'liso', 0x3a3634);
  // passage
  pano('frente', 0.4, 5.9, 0, 5.5, 6.98, 'liso', 0x2a2624);
  ventana('frente', 1.0, 3.6, 0.05, 2.7, 6.96, {vidrio: 0x20272c, marco: NEGRO, nx: 3});
  ventana('frente', 4.2, 5.4, 0.05, 2.5, 6.96, {vidrio: 0x20272c, marco: NEGRO});

  // recessed shopfront
  const S = 1.6;
  ventana('frente', 6.6, 8.1, 0.75, 2.95, S, {vidrio: 0xb9c3c6, marco: NEGRO});
  ventana('frente', 8.7, 10.6, 0.05, 2.95, S, {vidrio: VID, marco: NEGRO, nx: 2});
  caja(9.55, 9.6, 0.9, 1.7, S - 0.12, S, 'metal', 0xc5c8ca);
  caja(11.95, 13.5, 0.55, 2.85, S - 0.12, S, 'metal', NEGRO);
  aviso('frente', 12.02, 13.43, 1.3, 2.78, S - 0.13, 'Sonría', {fondo: 0x3fb4e0, tinta: BLANCO});
  aviso('frente', 12.02, 13.43, 0.62, 1.3, S - 0.13, '100.000', {fondo: 0x20509f, tinta: 0xffe9b0});
  ventana('frente', 14.1, 16.1, 0.75, 2.95, S, {vidrio: VIDC, marco: NEGRO, nx: 2});
  for (const b of [[6.2, 10.95], [11.85, 16.2]]) {
    caja(b[0], b[1], 3.08, 3.8, S - 0.14, S, 'liso', AZUL);
    const m = (b[0] + b[1]) / 2;
    aviso('frente', m - 1.4, m + 0.5, 3.12, 3.76, S - 0.15, 'Sonría', {fondo: AZUL, tinta: BLANCO});
    sonrisa(m + 0.95, 3.68, 0.38, S - 0.16);
    pano('frente', b[0] + 0.3, m - 0.15, 3.88, 4.9, S - 0.02, 'liso', 0x9aa0a3);
    pano('frente', m + 0.15, b[1] - 0.3, 3.88, 4.9, S - 0.02, 'liso', 0x9aa0a3);
  }

  // orange speech-bubble smile from the logo
  function sonrisa(cx, cy, r, z) {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = Math.PI * (1 + i / n), b = Math.PI * (1 + (i + 1) / n);
      const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
      cuad([cx + r * ca, cy, z], [cx + r * ca, cy + r * sa, z],
           [cx + r * cb, cy + r * sb, z], [cx + r * cb, cy, z], 'liso', ROJO);
      if (i > 0 && i < n - 1) {
        const e = r * 0.72, g = r * 0.56;
        cuad([cx + e * ca, cy + e * sa, z - 0.012], [cx + e * cb, cy + e * sb, z - 0.012],
             [cx + g * cb, cy + g * sb, z - 0.012], [cx + g * ca, cy + g * sa, z - 0.012], 'liso', BLANCO);
      }
    }
    cuad([cx - r * 0.95, cy - r * 0.3, z], [cx - r * 0.95, cy - r * 1.35, z],
         [cx - r * 0.35, cy - r * 0.92, z], [cx - r * 0.5, cy - r * 0.5, z], 'liso', ROJO);
  }

  // ---------- MAIN SIGNS ----------
  caja(0.1, 6.1, 5.85, 6.95, -0.15, 0, 'metal', 0xb9bfc4);
  aviso('frente', 1.65, 4.45, 6.38, 6.88, -0.165, 'ORTODONCISTAS', {fondo: 0xb9bfc4, tinta: 0x24408f});
  aviso('frente', 1.75, 4.35, 5.95, 6.38, -0.165, 'ASOCIADOS S.A.S', {fondo: 0xb9bfc4, tinta: 0x24408f});
  aviso('frente', 4.6, 5.9, 6.42, 6.82, -0.165, 'SONRISAS', {fondo: 0xb9bfc4, tinta: 0x6c747c});
  pano('frente', 4.5, 5.15, 5.95, 6.12, -0.165, 'liso', 0x2f5fc0);
  pano('frente', 5.25, 5.95, 5.95, 6.12, -0.165, 'liso', 0x2f5fc0);
  pano('frente', 0.65, 1.5, 6.12, 6.74, -0.165, 'liso', 0xe0803c);
  for (let i = 0; i < 3; i++) {
    pano('frente', 0.78 + i * 0.22, 0.92 + i * 0.22, 6.24 + (i % 2) * 0.18, 6.42 + (i % 2) * 0.18, -0.175, 'liso', BLANCO);
    pano('frente', 0.38 + i * 0.09, 0.45 + i * 0.09, 6.2 + i * 0.16, 6.3 + i * 0.16, -0.165, 'liso', 0xe0803c);
  }
  caja(6.6, 16.1, 5.85, 7.1, -0.2, 0, 'liso', AZUL);
  caja(6.6, 16.1, 7.1, 7.15, -0.22, 0, 'metal', 0x3a55ad);
  aviso('frente', 9.0, 12.0, 5.95, 7.0, -0.215, 'Sonría', {fondo: AZUL, tinta: BLANCO});
  sonrisa(12.75, 6.97, 0.62, -0.225);
  // small cameras under the sign
  caja(0.6, 0.72, 5.62, 5.74, -0.22, 0, 'metal', 0xe0e0e0);
  caja(5.25, 5.4, 5.6, 5.74, -0.25, 0, 'metal', 0xe0e0e0);

  // ---------- GLAZED PENTHOUSE AND ROOFS ----------
  techo(0.05, 16.85, R + 0.05, 21.95, 21.315, 'concreto', 0x77787a);
  caja(0.4, 8.5, 21.3, 22.85, 1.2, 9, 'liso', 0x7d8488);
  ventana('frente', 0.45, 8.45, 21.45, 22.75, 1.2, {vidrio: 0x8c9087, marco: 0x3b3f42, nx: 9, grosor: 0.06});
  ventana('izq', 1.4, 8.8, 21.45, 22.75, 0.4, {vidrio: 0x8c9087, marco: 0x3b3f42, nx: 7, grosor: 0.06});
  caja(0.2, 8.6, 22.85, 23.0, 1.0, 9.1, 'metal', 0xa08d5c);
  caja(8.5, 11.15, 21.3, 22.65, 1.2, 8, 'liso', 0x7d8488);
  ventana('frente', 8.6, 11.1, 21.45, 22.6, 1.2, {vidrio: 0x8fa9b8, marco: 0x59636a, nx: 2, grosor: 0.05});
  baranda('frente', 0.1, 8.35, 21.3, 0.62, {alto: 0.9, color: 0x3b3f42, cada: 0.5});
  // brick tower coping
  caja(11.15, 16.4, 23.7, 23.76, 0, 0.3, 'ladrillo', LADO);
  techo(11.25, 16.3, 0.35, 7.9, 23.715, 'concreto', 0x77787a);
  // rear roof parapets
  caja(0, 0.15, 21.3, 21.75, 9.2, 22, 'liso', GRIS);
  caja(16.75, 16.9, 21.3, 21.75, 8, 22, 'liso', GRIS);
  caja(0.15, 16.75, 21.3, 21.75, 21.85, 22, 'liso', GRIS);
  // stair / lift machine room
  caja(6, 10.5, 21.3, 23.6, 14, 18, 'concreto', GRISL);
  ventana('der', 15, 16, 21.4, 23.3, 10.5, {vidrio: VID, marco: NEGRO});
  // antennas
  for (const a of [[1.2, 23.0, 4], [4.6, 23.0, 3], [5.3, 23.0, 3], [5.9, 23.0, 3.6], [10.6, 22.65, 3], [13.4, 23.7, 4], [14.1, 23.7, 4]]) {
    caja(a[0] - 0.03, a[0] + 0.03, a[1], 25.2, a[2] - 0.03, a[2] + 0.03, 'metal', 0x8b8f92);
    caja(a[0] - 0.12, a[0] + 0.12, 24.3, 25.35, a[2] - 0.13, a[2] - 0.03, 'liso', 0xd5d8da);
  }

  // ---------- SIDES AND BACK ----------
  for (let f = 0; f < 5; f++) {
    const y = filas[f];
    // right side: slab lines and a few small windows
    caja(16.9, 16.95, y + 1.3, y + 1.42, 3, 22, 'liso', 0x5f6a71);
    for (const z of [9, 13.5, 18]) {
      ventana('der', z, z + 1.4, y - 0.55, y + 0.6, 16.9, {vidrio: VID, marco: NEGRO, nx: 2});
    }
    // back
    rejilla(0.6, 16.3, y - 0.65, y + 0.7, 5, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, 22, {vidrio: VID, marco: NEGRO, nx: 3});
    }, {margenX: 0.3, margenY: 0});
    caja(0, 16.9, y + 1.3, y + 1.42, 22, 22.05, 'liso', 0x5f6a71);
  }
  // rear low volume
  techo(0.1, 16.9, 22.1, 27.9, 7.215, 'concreto', 0x77787a);
  caja(0, 17, 7.2, 7.6, 27.85, 28, 'concreto', GRISL);
  caja(0, 0.15, 7.2, 7.6, 22, 27.85, 'concreto', GRISL);
  caja(16.85, 17, 7.2, 7.6, 22, 27.85, 'concreto', GRISL);
  for (let i = 0; i < 4; i++) {
    const x = 1.2 + i * 4;
    ventana('fondo', x, x + 2.6, 4.5, 5.9, 27.93, {vidrio: VID, marco: NEGRO, nx: 3, saliente: 0.05});
    if (i !== 1) ventana('fondo', x, x + 2.6, 1.1, 2.6, 27.93, {vidrio: VID, marco: NEGRO, nx: 3, saliente: 0.05});
    else pano('fondo', x, x + 2.6, 0, 2.7, 28, 'metal', 0x4a4f53);
  }
}
