export const medidas = { ancho: 13.9, fondo: 7.1, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x2f68b4, AZUL_OSC = 0x234f92, AZUL_BANNER = 0x1f3f8c;
  const GRIS = 0xa9adb0, BLANCO = 0xe4e6e6, NEGRO = 0x1d1f24;
  const MORADO = 0x8a3284, MAGENTA = 0xa8286e, AGUA = 0x2f86cc;

  // ---------- floor and enclosing walls ----------
  caja(0, 13.9, 0, 0.05, 0.05, 6.95, 'concreto', 0x77787a);
  caja(0, 0.2, 0, 4.5, 0.25, 6.95, 'concreto', 0x9a9c9d);
  caja(13.75, 13.9, 0, 4.5, 0.25, 6.95, 'concreto', 0x9a9c9d);
  caja(0, 13.9, 0, 4.5, 6.75, 6.95, 'concreto', 0xa3a5a6);

  // ---------- roof ----------
  caja(0, 13.9, 4.5, 4.75, 0.2, 7.0, 'metal', 0x8f979d);
  for (let i = 0; i <= 23; i++) {
    const x = 0.05 + i * 0.595;
    caja(x, x + 0.06, 4.75, 4.81, 0.25, 7.0, 'metal', 0x9da5aa);
  }
  for (const x of [4.3, 8.46, 11.43]) techo(x, x + 0.45, 1, 6.4, 4.77, 'liso', 0xd5dde0);

  // ---------- large blue fascia ----------
  caja(0, 13.9, 4.5, 7.7, 0, 0.25, 'liso', AZUL);
  caja(0, 13.9, 7.7, 7.76, -0.04, 0.29, 'metal', AZUL_OSC);
  for (let i = 1; i < 12; i++) {
    const x = i * 13.9 / 12;
    pano('frente', x - 0.015, x + 0.015, 4.5, 7.7, -0.012, 'liso', 0x2a5da3);
  }
  // rear bracing of the fascia
  for (let i = 0; i < 6; i++) {
    const x = 0.3 + i * 2.62;
    caja(x, x + 0.08, 4.75, 7.5, 0.25, 0.35, 'metal', 0x6d757b);
    cuad([x, 7.3, 0.3], [x + 0.08, 7.3, 0.3], [x + 0.08, 4.75, 1.8], [x, 4.75, 1.8], 'metal', 0x6d757b);
  }
  aviso('frente', 0.45, 5.6, 4.66, 5.5, -0.03, 'AUTOLAVADO', {fondo: AZUL, tinta: 0xf2f2ee});
  aviso('frente', 5.95, 10.6, 4.62, 5.55, -0.03, 'LAVAFANTE', {fondo: AZUL, tinta: MAGENTA});
  aviso('frente', 11.4, 12.7, 4.66, 5.55, -0.03, '15', {fondo: AZUL, tinta: 0xf2f2ee});

  // ---------- elephant logo ----------
  function elefante(ox, oy, s, zf, zb, capa, cuerpo, borde) {
    const P = (a, b, z) => [ox + (a - 323) * s, oy + (578 - b) * s, z];
    function poli(pts, cx, cy, z0, z1, color) {
      const n = pts.length;
      for (let i = 0; i < n; i += 2) {
        const a = pts[i], b = pts[(i + 1) % n], c = pts[(i + 2) % n];
        cuad(P(cx, cy, z0), P(a[0], a[1], z0), P(b[0], b[1], z0), P(c[0], c[1], z0), 'liso', color);
      }
      for (let i = 0; i < n; i++) {
        const a = pts[i], b = pts[(i + 1) % n];
        cuad(P(a[0], a[1], z0), P(b[0], b[1], z0), P(b[0], b[1], z1), P(a[0], a[1], z1), 'liso', color);
      }
    }
    function elipse(cx, cy, rx, ry, z0, z1, color, n) {
      const pts = [];
      for (let i = 0; i < n; i++) {
        const t = i * 2 * Math.PI / n;
        pts.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t)]);
      }
      poli(pts, cx, cy, z0, z1, color);
    }
    function trompa(extra, z0, z1, color) {
      const c = [[350, 537, 9], [338, 529, 9], [332, 512, 8], [338, 496, 8], [351, 485, 7], [370, 480, 6], [385, 484, 6], [397, 490, 6]];
      const L = [], R = [];
      for (let i = 0; i < c.length; i++) {
        const a = c[Math.max(0, i - 1)], b = c[Math.min(c.length - 1, i + 1)];
        const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
        const w = c[i][2] + extra;
        const e = i === c.length - 1 ? extra : 0;
        const x = c[i][0] + dx / l * e, y = c[i][1] + dy / l * e;
        L.push([x - dy / l * w, y + dx / l * w]);
        R.push([x + dy / l * w, y - dx / l * w]);
      }
      const m = c.length - 1;
      for (let i = 0; i < m; i++) {
        cuad(P(L[i][0], L[i][1], z0), P(L[i + 1][0], L[i + 1][1], z0), P(R[i + 1][0], R[i + 1][1], z0), P(R[i][0], R[i][1], z0), 'liso', color);
        cuad(P(L[i][0], L[i][1], z1), P(L[i + 1][0], L[i + 1][1], z1), P(R[i + 1][0], R[i + 1][1], z1), P(R[i][0], R[i][1], z1), 'liso', color);
        for (const B of [L, R])
          cuad(P(B[i][0], B[i][1], z0), P(B[i + 1][0], B[i + 1][1], z0), P(B[i + 1][0], B[i + 1][1], z1), P(B[i][0], B[i][1], z1), 'liso', color);
      }
      cuad(P(L[m][0], L[m][1], z0), P(R[m][0], R[m][1], z0), P(R[m][0], R[m][1], z1), P(L[m][0], L[m][1], z1), 'liso', color);
    }
    function silueta(e, z0, z1, color) {
      trompa(e, z0, z1, color);
      elipse(366, 520, 21 + e, 20 + e, z0, z1, color, 16);
      elipse(399, 533, 26 + e, 26 + e, z0, z1, color, 16);
      poli([[371 - e, 535], [392 + e, 535], [391 + e, 575 + e], [369 - e, 575 + e]], 381, 555, z0, z1, color);
      poli([[404 - e, 530], [425 + e, 530], [426 + e, 573 + e], [405 - e, 573 + e]], 415, 552, z0, z1, color);
    }
    silueta(2.5, zf, zb, borde);
    silueta(0, zf - capa, zf, cuerpo);
    elipse(382, 519, 17, 21, zf - 2 * capa, zf - capa, borde, 16);
    elipse(382, 519, 15.3, 19.3, zf - 3 * capa, zf - 2 * capa, cuerpo, 16);
    elipse(355, 515, 5.5, 4.5, zf - 2 * capa, zf - capa, 0xf4f4f0, 8);
    elipse(354, 516, 2, 2.4, zf - 3 * capa, zf - 2 * capa, NEGRO, 8);
    // water jets, anchored to the trunk tip
    poli([[395, 490], [408, 489], [422, 492], [409, 497]], 408, 493, zf - capa, zb, AGUA);
    poli([[396, 493], [408, 498], [417, 512], [405, 505]], 407, 502, zf - capa, zb, AGUA);
    poli([[394, 494], [402, 501], [406, 514], [398, 508]], 400, 504, zf - capa, zb, AGUA);
  }
  elefante(6.6, 5.6, 0.031, -0.3, 0, 0.03, MORADO, 0x241426);

  // ---------- left closed module: blue front with banners ----------
  caja(0, 2.9, 0, 4.5, 0.25, 6.75, 'liso', 0x3a6cae);
  caja(0, 0.3, 0, 4.5, 0.02, 0.25, 'liso', AZUL);
  caja(2.72, 2.95, 0, 4.5, 0.02, 0.25, 'liso', AZUL);
  caja(0.3, 2.72, 4.1, 4.5, 0.06, 0.25, 'liso', AZUL_OSC);
  ventana('frente', 0.35, 2.68, 0.1, 4.05, 0.25, {vidrio: 0x26323f, marco: AZUL_OSC, nx: 4, ny: 3});
  caja(0.55, 1.95, 1.75, 4.15, 0.07, 0.25, 'liso', AZUL_BANNER);
  aviso('frente', 0.62, 1.88, 3.68, 4.05, 0.05, 'LAVAFANTE', {fondo: AZUL_BANNER, tinta: 0xd23a6e});
  elefante(0.78, 2.42, 0.0095, 0.05, 0.07, 0.006, 0xd94a63, 0x3a1c4c);
  aviso('frente', 0.62, 1.88, 1.9, 2.2, 0.05, 'LAVADO 15 MIN.', {fondo: AZUL_BANNER, tinta: 0xf2f2f2});
  caja(2.02, 2.7, 1.6, 3.1, 0.09, 0.25, 'liso', BLANCO);
  rejilla(2.06, 2.66, 1.66, 3.05, 2, 5, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.08, 'liso', (i + j) % 2 ? 0x7e8894 : 0xb9929a);
  }, {margenX: 0.04, margenY: 0.05});
  caja(1.45, 2.05, 0.25, 1.55, 0.09, 0.25, 'liso', 0x6fb9d6);
  aviso('frente', 1.5, 2.0, 0.95, 1.4, 0.07, 'LAVADO', {fondo: 0x6fb9d6, tinta: 0xffffff});

  // ---------- recessed second bay ----------
  caja(2.9, 6.4, 0, 4.5, 4.5, 6.75, 'liso', 0xb6babc);
  pano('frente', 2.9, 6.4, 0.05, 1.45, 4.48, 'liso', AZUL_OSC);
  pano('der', 0.3, 4.5, 0.05, 1.45, 2.92, 'liso', AZUL_OSC);
  pano('der', 0.3, 4.5, 1.45, 4.5, 2.92, 'liso', 0xb6babc);
  ventana('frente', 3.4, 5.8, 1.7, 3.0, 4.5, {vidrio: 0x3a4854, marco: 0x6d757b, nx: 3});
  caja(2.95, 6.3, 4.1, 4.32, 0.02, 0.25, 'liso', AZUL);
  pano('frente', 2.95, 6.3, 4.32, 4.5, 0.15, 'liso', 0xcfd4d6);

  // blue corner post and corrugated divider
  caja(6.25, 6.48, 0, 4.5, 0, 0.25, 'liso', AZUL);
  caja(6.36, 6.42, 0, 3.0, 0.25, 4.5, 'metal', GRIS);
  for (let i = 0; i < 14; i++) {
    const z = 0.4 + i * 0.29;
    caja(6.42, 6.45, 0.05, 3.0, z, z + 0.1, 'metal', 0xbcc0c2);
  }
  caja(6.34, 6.46, 3.0, 3.08, 0.25, 4.5, 'metal', AZUL_OSC);

  // ---------- open wash bays ----------
  pano('frente', 6.4, 13.75, 0.05, 1.9, 6.73, 'liso', AZUL_OSC);
  pano('frente', 6.4, 13.75, 1.9, 4.5, 6.74, 'liso', 0x59636d);
  rejilla(6.6, 13.65, 2.2, 3.9, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 6.72, {vidrio: 0x6f8794, marco: AZUL, nx: 3});
  }, {margenX: 0.1, margenY: 0});
  pano('izq', 0.3, 6.7, 0.05, 1.9, 13.73, 'liso', AZUL_OSC);
  // black posts
  for (const x of [7.35, 10.55]) {
    caja(x, x + 0.16, 0, 4.5, 0.5, 0.66, 'metal', NEGRO);
    caja(x, x + 0.16, 0, 4.5, 3.6, 3.76, 'metal', NEGRO);
    caja(x, x + 0.16, 4.2, 4.5, 0.5, 6.75, 'metal', NEGRO);
  }
  // low sheet partition between lanes
  caja(10.6, 10.66, 0, 2.5, 0.66, 6.75, 'metal', GRIS);
  // front blue posts with hanging banners
  for (const x of [9.75, 13.45]) {
    caja(x, x + 0.22, 0, 4.5, 0, 0.22, 'liso', AZUL);
    const a = x - 0.28, b = x + 0.42;
    caja(a, b, 2.15, 4.12, -0.07, 0, 'liso', 0x2f7fc4);
    aviso('frente', a + 0.03, b - 0.03, 3.74, 4.04, -0.09, 'LAVAFANTE', {fondo: 0x2f7fc4, tinta: 0xffffff});
    elefante(a + 0.09, 3.05, 0.005, -0.09, -0.07, 0.006, 0xd24a78, 0x3a1c4c);
    pano('frente', a + 0.05, b - 0.05, 2.62, 2.95, -0.08, 'liso', 0xc33a62);
    aviso('frente', a + 0.05, b - 0.05, 2.22, 2.5, -0.09, '15 MIN', {fondo: 0xf0f0ee, tinta: AZUL_BANNER});
  }
  // blue corrugated canopy under the fascia
  inclinado(6.25, 13.9, 4.28, -0.9, 4.52, 0, 'metal', 0x3f7cc6);
  inclinado(6.25, 13.9, 4.24, -0.9, 4.48, 0, 'metal', AZUL_OSC);
  caja(6.25, 13.9, 4.18, 4.29, -0.94, -0.87, 'metal', AZUL);
  for (let i = 0; i < 26; i++) {
    const x = 6.3 + i * 0.3;
    inclinado(x, x + 0.08, 4.31, -0.9, 4.55, 0, 'metal', 0x6a9bd6);
  }
  for (const x of [6.3, 9.8, 13.5]) caja(x, x + 0.08, 4.15, 4.24, -0.9, 0.05, 'metal', AZUL_OSC);

  // hanging lane signs
  const pistas = [[8.0, 'PISTA 2'], [11.6, 'PISTA 3']];
  for (const [x, t] of pistas) {
    caja(x, x + 0.75, 3.2, 3.8, 1.5, 1.56, 'liso', BLANCO);
    aviso('frente', x + 0.03, x + 0.72, 3.23, 3.45, 1.48, t, {fondo: BLANCO, tinta: NEGRO});
    elefante(x + 0.18, 3.46, 0.0028, 1.49, 1.5, 0.004, MAGENTA, NEGRO);
    caja(x + 0.08, x + 0.11, 3.8, 4.5, 1.51, 1.54, 'metal', NEGRO);
    caja(x + 0.64, x + 0.67, 3.8, 4.5, 1.51, 1.54, 'metal', NEGRO);
  }
  // wash gantry pipe
  caja(7.35, 13.75, 3.0, 3.09, 3.64, 3.73, 'metal', 0xc9c79a);

  // blue metal stair along the left of the wash bay
  for (let i = 0; i < 11; i++) {
    const y = 0.3 + i * 0.36, z = 3.0 + i * 0.32;
    caja(7.6, 8.4, y, y + 0.05, z, z + 0.32, 'metal', AZUL);
  }
  for (const x of [7.58, 8.4]) {
    cuad([x, 0.05, 2.85], [x, 0.3, 2.85], [x, 4.25, 6.5], [x, 4.0, 6.5], 'metal', AZUL);
    cuad([x, 1.05, 2.95], [x, 1.12, 2.95], [x, 4.45, 6.1], [x, 4.38, 6.1], 'metal', AZUL);
    caja(x - 0.02, x + 0.02, 0.05, 1.12, 2.92, 2.98, 'metal', AZUL);
  }
  // drainage grates at the entrance
  for (const [a, b] of [[6.6, 9.6], [10.8, 13.4]]) {
    techo(a, b, 0.3, 0.7, 0.06, 'metal', 0x34383b);
    for (let x = a + 0.15; x < b; x += 0.3) techo(x, x + 0.05, 0.3, 0.7, 0.07, 'metal', 0x7b8185);
  }

  // ---------- plausible blank rear, with service door and high windows ----------
  caja(0, 13.9, 0, 0.5, 6.95, 7.0, 'concreto', 0x7f8284);
  rejilla(0.6, 13.3, 2.7, 3.7, 5, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 6.95, {vidrio: 0x5a6d78, marco: 0x6d757b, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  caja(6.4, 7.4, 0, 2.2, 6.95, 7.03, 'metal', AZUL_OSC);
}
