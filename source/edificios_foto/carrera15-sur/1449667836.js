export const medidas = { ancho: 10, fondo: 17.9, alto: 11.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x80503f, LAD2 = 0x6d4234, NEGRO = 0x1d1c1e, MARCO = 0x4a4642;
  const VID = 0x59636a, REJA = 0xc9c8c0, CONC = 0x8f8a82;
  const W = 10, R = 0.18;

  // ---------- main volumes ----------
  caja(0, W, 0, 9.0, R, 15.0, 'ladrillo', LAD);
  caja(0, 6.8, 0, 6.4, 15.0, 17.9, 'ladrillo', LAD2);
  techo(0.2, 9.8, 0.2, 14.8, 9.02, 'concreto', 0x77746f);
  techo(0.15, 6.65, 15.0, 17.75, 6.42, 'concreto', 0x77746f);

  // parapets
  caja(0, W, 9.0, 9.5, R, 0.36, 'ladrillo', LAD);
  caja(0, 0.2, 9.0, 9.5, 0.36, 15.0, 'ladrillo', LAD2);
  caja(9.8, W, 9.0, 9.5, 0.36, 15.0, 'ladrillo', LAD2);
  caja(0.2, 9.8, 9.0, 9.5, 14.8, 15.0, 'ladrillo', LAD2);
  caja(0, 0.15, 6.4, 6.75, 15.0, 17.9, 'ladrillo', LAD2);
  caja(6.65, 6.8, 6.4, 6.75, 15.0, 17.9, 'ladrillo', LAD2);
  caja(0.15, 6.65, 6.4, 6.75, 17.75, 17.9, 'ladrillo', LAD2);

  // white rooftop stair housing
  caja(4.6, 6.1, 9.0, 11.75, 3.0, 5.6, 'liso', 0xd6d8d6);
  caja(4.5, 6.2, 11.75, 11.9, 2.9, 5.7, 'concreto', 0xb9bab6);
  ventana('frente', 4.8, 5.9, 11.0, 11.5, 3.0, {vidrio: VID, marco: 0x8b8f90, nx: 2});
  pano('fondo', 4.95, 5.75, 9.02, 11.0, 5.62, 'metal', 0x6f7373);

  // ---------- front brick skin, leaving recessed windows ----------
  const V = [[0.3, 4.1, 3], [4.75, 9.6, 4]];
  const pisos = [[3.9, 5.6], [6.7, 8.4]];
  caja(0, W, 0, 3.9, 0, R, 'ladrillo', LAD);
  caja(0, W, 5.6, 6.7, 0, R, 'ladrillo', LAD);
  caja(0, W, 8.4, 9.5, 0, R, 'ladrillo', LAD);
  for (const [y0, y1] of pisos) {
    caja(0, 0.3, y0, y1, 0, R, 'ladrillo', LAD);
    caja(4.1, 4.75, y0, y1, 0, R, 'ladrillo', LAD);
    caja(9.6, W, y0, y1, 0, R, 'ladrillo', LAD);
  }
  caja(0, W, 9.5, 9.56, 0, 0.36, 'concreto', 0x74594d);

  pisos.forEach(([y0, y1], k) => {
    for (const [a, b, n] of V) {
      ventana('frente', a, b, y0, y1, R, {vidrio: k ? 0x687177 : VID, marco: MARCO, nx: n, grosor: 0.07, saliente: 0.07});
      caja(a, b, y0 - 0.07, y0, -0.05, 0, 'ladrillo', LAD2);
      if (k === 0) {
        // white security grille with staggered cross pieces
        const m = Math.round((b - a) / 0.16), s = (b - a) / m;
        for (let i = 1; i < m; i++) {
          const x = a + i * s;
          pano('frente', x - 0.012, x + 0.012, y0 + 0.05, y1 - 0.05, 0.105, 'metal', REJA);
        }
        for (let i = 0; i < m; i++) {
          const ys = i % 2 ? [0.35, 0.95] : [0.65, 1.3];
          for (const h of ys) {
            pano('frente', a + i * s, a + (i + 1) * s, y0 + h, y0 + h + 0.025, 0.1, 'metal', REJA);
          }
        }
      } else {
        caja(a + 0.05, b - 0.05, y0 + 0.5, y0 + 0.55, 0.11, R, 'metal', MARCO);
      }
    }
  });

  // small rental notices in the windows
  caja(2.5, 3.2, 7.25, 7.8, 0.085, R, 'liso', 0xe8e8e4);
  aviso('frente', 2.5, 3.2, 7.52, 7.8, 0.075, 'SE ARRIENDA', {fondo: 0xeeeeea, tinta: 0xc23a35});
  aviso('frente', 2.5, 3.2, 7.25, 7.52, 0.075, '310 850 4141', {fondo: 0xeeeeea, tinta: 0x24242a});
  caja(5.6, 6.7, 4.58, 4.78, 0.085, R, 'liso', 0xe8e8e4);
  aviso('frente', 5.6, 6.7, 4.58, 4.78, 0.075, 'SE ARRIENDA', {fondo: 0xeeeeea, tinta: 0x24242a});

  // large banner
  caja(1.65, 7.7, 5.6, 6.72, -0.05, 0, 'liso', 0xe9e8e6);
  aviso('frente', 1.67, 7.68, 6.15, 6.7, -0.06, 'SE ARRIENDA EDIFICIO', {fondo: 0xecebe9, tinta: 0xcf4038});
  aviso('frente', 1.67, 7.68, 5.62, 6.15, -0.06, '310 850 4141 • 310 679 2311', {fondo: 0xecebe9, tinta: 0x23232b});

  // ---------- ground floor ----------
  const bandas = [[0.2, 3.9], [4.1, 7.2], [7.4, 9.8]];
  for (const [a, b] of bandas) {
    caja(a, b, 2.72, 3.1, -0.14, 0, 'metal', NEGRO);
    caja(a, b, 3.1, 3.14, -0.18, 0, 'metal', 0x353336);
  }
  aviso('frente', 0.75, 3.35, 2.77, 3.05, -0.15, 'AGENCIA DE PANTUFLAS', {fondo: NEGRO, tinta: 0xe9e6df});
  // little slipper logo
  pano('frente', 0.38, 0.52, 2.84, 2.93, -0.15, 'liso', 0xe9e6df);
  pano('frente', 0.55, 0.69, 2.84, 2.93, -0.15, 'liso', 0xe9e6df);
  pano('frente', 0.43, 0.63, 2.95, 3.0, -0.15, 'liso', 0xe9e6df);
  aviso('frente', 5.0, 5.4, 2.8, 3.02, -0.15, '63-42', {fondo: 0x2a292b, tinta: 0xe0ddd5});

  // painted wall and roller shutters
  pano('frente', 0, W, 0, 2.72, -0.008, 'liso', 0x8c5a62);
  const cort = [[0.25, 1.25], [1.29, 3.82], [4.18, 7.18], [7.52, 9.58]];
  for (const [a, b] of cort) pano('frente', a, b, 0.04, 2.7, -0.018, 'metal', 0xa29aa0);

  // graffiti helpers
  const elipse = (cx, cy, rx, ry, rot, z, color) => {
    const n = 20, p = [], c = Math.cos(rot), s = Math.sin(rot);
    for (let i = 0; i <= n; i++) {
      const t = i / n * Math.PI * 2, u = rx * Math.cos(t), v = ry * Math.sin(t);
      p.push([cx + u * c - v * s, Math.max(0.05, Math.min(2.68, cy + u * s + v * c)), z]);
    }
    for (let i = 0; i < n; i += 2) cuad([cx, cy, z], p[i], p[i + 1], p[i + 2], 'liso', color);
  };
  const q = (a, b, c, d, z, color) =>
    cuad([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z], [d[0], d[1], z], 'liso', color);
  const trazo = (pts, w, z, color) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i], [x1, y1] = pts[i + 1];
      const L = Math.hypot(x1 - x0, y1 - y0), nx = -(y1 - y0) / L * w / 2, ny = (x1 - x0) / L * w / 2;
      q([x0 + nx, y0 + ny], [x1 + nx, y1 + ny], [x1 - nx, y1 - ny], [x0 - nx, y0 - ny], z, color);
    }
  };
  const G1 = -0.028, G2 = -0.038, G3 = -0.048, G4 = -0.058, G5 = -0.068;
  const TINTA = 0x1c2029, ROSA = 0xb58c9b, GRIS = 0xb4b0b4, NAR = 0xb4512f, TEAL = 0x2f6468, AMA = 0xb9ad4f, ROJO = 0x963630;

  // background patches
  q([0.05, 1.2], [0.6, 2.3], [0.9, 2.6], [0.1, 2.6], G1, AMA);
  q([3.2, 2.6], [4.7, 2.6], [4.5, 1.5], [3.5, 1.7], G1, TEAL);
  q([3.3, 0.1], [4.5, 0.1], [4.4, 1.0], [3.7, 1.1], G1, ROJO);
  q([6.3, 2.6], [7.4, 2.6], [7.2, 1.7], [6.7, 1.9], G1, AMA);
  q([8.8, 2.6], [9.9, 2.6], [9.9, 1.2], [9.2, 1.9], G1, AMA);
  q([9.5, 0.1], [9.95, 0.1], [9.95, 1.4], [9.6, 1.5], G1, 0xb77a93);

  // letter B
  elipse(2.0, 1.72, 1.55, 0.78, 0.05, G2, TINTA);
  elipse(2.2, 0.82, 1.68, 0.76, 0.1, G2, TINTA);
  q([0.12, 0.1], [0.9, 0.1], [1.2, 1.9], [0.45, 1.75], G2, TINTA);
  elipse(2.0, 1.74, 1.43, 0.67, 0.05, G3, ROSA);
  elipse(2.2, 0.82, 1.56, 0.65, 0.1, G3, GRIS);
  q([0.26, 0.2], [0.85, 0.2], [1.2, 1.75], [0.56, 1.6], G3, GRIS);
  elipse(2.15, 1.5, 0.72, 0.24, 0.12, G4, TINTA);
  elipse(2.2, 1.49, 0.58, 0.15, 0.12, G5, NAR);
  q([0.35, 1.25], [1.1, 1.65], [1.35, 1.35], [0.75, 1.1], G4, TINTA);
  q([0.48, 1.27], [1.08, 1.55], [1.22, 1.36], [0.78, 1.18], G5, NAR);
  q([3.45, 0.75], [4.0, 1.4], [4.05, 0.95], [3.75, 0.55], G4, TINTA);
  q([3.55, 0.8], [3.93, 1.25], [3.96, 0.98], [3.75, 0.68], G5, NAR);
  // yellow star
  for (let i = 0; i < 5; i++) {
    const t = Math.PI / 2 + i * Math.PI * 2 / 5, d = Math.PI / 5, cx = 2.25, cy = 0.6;
    q([cx, cy], [cx + 0.16 * Math.cos(t - d), cy + 0.16 * Math.sin(t - d)],
      [cx + 0.4 * Math.cos(t), cy + 0.4 * Math.sin(t)],
      [cx + 0.16 * Math.cos(t + d), cy + 0.16 * Math.sin(t + d)], G4, 0xc9b56a);
  }

  // letter D
  elipse(5.45, 1.35, 1.4, 1.2, 0.35, G2, TINTA);
  q([4.15, 2.6], [5.4, 2.55], [5.0, 0.25], [4.25, 0.4], G2, TINTA);
  elipse(5.45, 1.37, 1.27, 1.07, 0.35, G3, ROSA);
  q([4.28, 2.48], [5.2, 2.45], [4.9, 0.4], [4.38, 0.55], G3, 0x9d8d99);
  q([4.55, 1.95], [5.75, 2.1], [6.05, 1.65], [4.95, 0.95], G4, TINTA);
  q([4.72, 1.86], [5.68, 1.98], [5.85, 1.67], [5.0, 1.12], G5, TEAL);
  q([4.3, 0.12], [6.0, 0.12], [6.6, 0.7], [5.0, 0.38], G4, NAR);
  trazo([[4.3, 0.12], [5.0, 0.38], [6.6, 0.7], [6.85, 1.3]], 0.08, G5, TINTA);

  // letter N
  q([6.4, 0.1], [7.05, 0.1], [7.4, 2.6], [6.6, 2.55], G2, TINTA);
  q([6.55, 0.2], [6.93, 0.2], [7.25, 2.45], [6.75, 2.42], G3, ROJO);
  q([7.1, 2.6], [7.8, 2.55], [9.3, 0.4], [8.3, 0.1], G2, TINTA);
  q([7.3, 2.48], [7.75, 2.42], [9.1, 0.48], [8.35, 0.24], G3, GRIS);
  q([8.35, 0.6], [9.2, 0.35], [9.75, 2.5], [9.0, 2.1], G2, TINTA);
  q([8.55, 0.72], [9.08, 0.52], [9.55, 2.25], [9.08, 1.98], G3, ROSA);
  q([7.9, 1.2], [8.35, 1.6], [9.35, 2.2], [8.65, 1.15], G4, TINTA);
  q([8.05, 1.22], [8.4, 1.48], [9.1, 1.92], [8.58, 1.24], G5, NAR);
  q([7.0, 0.12], [7.9, 0.12], [7.55, 1.2], [7.2, 1.6], G4, ROJO);
  trazo([[7.0, 0.12], [7.2, 1.6], [7.55, 1.2], [7.9, 0.12]], 0.07, G5, TINTA);

  // shutter slats, guides and bottom bars over the paint
  for (const [a, b] of cort) {
    for (let y = 0.2; y < 2.65; y += 0.15) pano('frente', a, b, y, y + 0.014, -0.076, 'metal', 0x5c545c);
    caja(a, b, 0, 0.07, -0.09, 0, 'metal', 0x4b474a);
    caja(a - 0.03, a, 0, 2.72, -0.085, 0, 'metal', 0x5b5558);
    caja(b, b + 0.03, 0, 2.72, -0.085, 0, 'metal', 0x5b5558);
  }
  // notices on the pillar
  pano('frente', 3.89, 4.11, 1.95, 2.3, -0.08, 'liso', 0xdad9d5);
  pano('frente', 3.89, 4.11, 1.55, 1.85, -0.08, 'liso', 0xc9c6b0);

  // ---------- side party walls: exposed slab lines ----------
  for (const y of [3.1, 6.1]) {
    pano('izq', R, 17.9, y, y + 0.22, 0, 'concreto', CONC);
    pano('der', R, 15.0, y, y + 0.22, W, 'concreto', CONC);
  }

  // ---------- rear ----------
  rejilla(0.4, 6.4, 3.4, 6.1, 2, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.5, y1 - 0.3, 17.9, {vidrio: VID, marco: MARCO, nx: 3});
  }, {margenX: 0.35, margenY: 0});
  ventana('fondo', 3.6, 6.0, 1.1, 2.5, 17.9, {vidrio: VID, marco: MARCO, nx: 3});
  caja(1.0, 2.0, 0, 2.2, 17.86, 17.9, 'metal', 0x55585a);
  pano('fondo', 1.0, 2.0, 0.02, 2.2, 17.9, 'metal', 0x55585a);
  ventana('fondo', 7.4, 9.4, 3.9, 5.5, 15.0, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('fondo', 7.4, 9.4, 1.1, 2.5, 15.0, {vidrio: VID, marco: MARCO, nx: 2});
  rejilla(0.4, 9.6, 6.9, 8.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 15.0, {vidrio: VID, marco: MARCO, nx: 2});
  }, {margenX: 0.35, margenY: 0});
}
