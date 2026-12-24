export const medidas = { ancho: 11.2, fondo: 20.6, alto: 14.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x8791a6, BLANCO = 0xe2e2de, OSCURO = 0x45474f, LADR = 0xa5623f;
  const MARCO = 0x1d1e21, VID = 0x66727a, REJA = 0xc9cbc8, MURO = 0xb9b7b0;
  const H = 2.7, T = 11.0;
  const pisos = [2.7, 5.4, 8.1];

  // box with a visible underside
  function losa(x0, x1, y0, y1, z0, z1, m, c){
    caja(x0, x1, y0, y1, z0, z1, m, c);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], m, c);
  }
  // box attached to the front or left face: a0..a1 along the wall, d0..d1 in depth
  function pieza(cara, a0, a1, y0, y1, d0, d1, m, c){
    if (cara === 'frente') losa(a0, a1, y0, y1, d0, d1, m, c);
    else losa(d0, d1, y0, y1, a0, a1, m, c);
  }
  // pale security grille seen in the windows
  function reja(cara, a0, a1, y0, y1, p){
    const n = Math.max(2, Math.round((a1 - a0) / 0.15));
    const s = (a1 - a0) / n;
    for (let i = 1; i < n; i++) {
      const a = a0 + i * s;
      pano(cara, a - 0.013, a + 0.013, y0, y1, p - 0.05, 'liso', REJA);
      for (let k = 0; k < 3; k++) {
        const y = y0 + (y1 - y0) * ((k + (i % 2 ? 0.35 : 0.7)) / 3);
        pano(cara, a, Math.min(a + s, a1), y - 0.012, y + 0.012, p - 0.05, 'liso', REJA);
      }
    }
  }
  // wide window: narrow / large / narrow / large / narrow
  function ventanal(cara, a0, a1, y0, y1, p, conReja){
    const f = [0, 0.11, 0.42, 0.54, 0.87, 1], w = a1 - a0;
    for (let i = 0; i < 5; i++) {
      const b0 = a0 + f[i] * w, b1 = a0 + f[i + 1] * w;
      if (i % 2 === 0) {
        const yt = y1 - (y1 - y0) * 0.24;
        ventana(cara, b0, b1, y0, yt, p, {vidrio: VID, marco: MARCO, grosor: 0.05});
        ventana(cara, b0, b1, yt, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.05});
      } else {
        ventana(cara, b0, b1, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.06});
      }
      if (conReja) reja(cara, b0 + 0.05, b1 - 0.05, y0 + 0.05, y1 - 0.05, p);
    }
  }
  // narrow window: fixed pane plus sash with transom
  function angosta(cara, a0, a1, y0, y1, p, conReja){
    const m = a0 + (a1 - a0) * 0.6, yt = y1 - (y1 - y0) * 0.25;
    ventana(cara, a0, m, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.055});
    if (conReja) {
      ventana(cara, m, a1, y0, yt, p, {vidrio: VID, marco: MARCO, grosor: 0.055});
      ventana(cara, m, a1, yt, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.055});
      reja(cara, a0 + 0.05, a1 - 0.05, y0 + 0.05, y1 - 0.05, p);
    } else {
      ventana(cara, m, a1, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.055});
    }
  }

  // ---------- Ground floor, set back under the upper floors ----------
  [[0.9, 11.05, 0.9, 5.5], [0.9, 9.2, 5.5, 8.6], [0.9, 10.9, 8.6, 10.6],
   [2.2, 10.9, 10.6, 13.1], [2.2, 6.2, 13.1, 15.8], [0.9, 6.2, 15.8, 17.4],
   [0.9, 10.8, 17.4, 20.3]].forEach(b => caja(b[0], b[1], 0, 2.65, b[2], b[3], 'liso', BLANCO));

  // ---------- Upper floors ----------
  [[2.75, 11.05, 0.7, 5.5], [0.7, 2.75, 1.7, 5.5], [0.7, 9.2, 5.5, 8.6],
   [0.7, 10.9, 8.6, 13.1], [0.7, 6.2, 13.1, 17.4], [0.7, 10.8, 17.4, 20.3]]
    .forEach(b => caja(b[0], b[1], 2.6, T, b[2], b[3], 'concreto', MURO));
  // undersides of the overhang
  cuad([2.75, 2.6, 0.5], [11.05, 2.6, 0.5], [11.05, 2.6, 0.95], [2.75, 2.6, 0.95], 'liso', OSCURO);
  cuad([0.5, 2.6, 1.7], [0.95, 2.6, 1.7], [0.95, 2.6, 20.3], [0.5, 2.6, 20.3], 'liso', OSCURO);
  cuad([0.9, 2.6, 10.6], [2.25, 2.6, 10.6], [2.25, 2.6, 15.8], [0.9, 2.6, 15.8], 'liso', OSCURO);

  // Blue-grey piers
  [[2.75, 3.45], [4.8, 6.15], [10.25, 11.05]].forEach(a =>
    pieza('frente', a[0], a[1], 2.6, 10.8, 0.5, 0.72, 'liso', AZUL));
  [[1.7, 6.5], [8.6, 10.7], [15.5, 16.8], [18.9, 20.3]].forEach(a =>
    pieza('izq', a[0], a[1], 2.6, 10.8, 0.5, 0.72, 'liso', AZUL));

  // White back wall of the corner balconies
  pano('frente', 0.5, 2.75, 2.6, 10.8, 1.68, 'liso', BLANCO);

  // ---------- Window columns ----------
  const angostas = [['frente', 3.45, 4.8], ['izq', 6.5, 8.6], ['izq', 16.8, 18.9]];
  const anchas = [['frente', 6.15, 10.25], ['izq', 10.7, 15.5]];
  pisos.forEach((f, i) => {
    angostas.forEach(c => {
      pieza(c[0], c[1], c[2], f - 0.1, f + 0.22, 0.54, 0.72, 'liso', OSCURO);
      pieza(c[0], c[1], c[2], f + 0.22, f + 1.03, 0.58, 0.72, 'ladrillo', LADR);
      pieza(c[0], c[1], c[2], f + 1.0, f + 1.07, 0.52, 0.72, 'liso', OSCURO);
      angosta(c[0], c[1] + 0.03, c[2] - 0.03, f + 1.07, f + 2.58, 0.69, i < 2);
    });
    anchas.forEach(c => {
      const a0 = c[1], a1 = c[2];
      pieza(c[0], a0, a1, f - 0.12, f + 0.68, 0.45, 0.72, 'liso', OSCURO);
      // projecting planter with a lip on top and a thinner base
      pieza(c[0], a0 - 0.05, a1 + 0.05, f + 0.04, f + 0.55, 0.06, 0.5, 'liso', OSCURO);
      pieza(c[0], a0 - 0.08, a1 + 0.08, f + 0.55, f + 0.63, 0.02, 0.5, 'liso', 0x3b3d44);
      pieza(c[0], a0 + 0.1, a1 - 0.1, f - 0.05, f + 0.04, 0.2, 0.5, 'liso', 0x3b3d44);
      ventanal(c[0], a0 + 0.03, a1 - 0.03, f + 0.68, f + 2.48, 0.69, c[0] === 'frente' && i < 2);
      pieza(c[0], a0, a1, f + 2.48, f + 2.62, 0.54, 0.72, 'liso', OSCURO);
    });

    // Corner balcony
    losa(0.3, 2.75, f - 0.17, f + 0.12, 0.3, 1.72, 'liso', OSCURO);
    baranda('frente', 0.36, 2.73, f + 0.12, 0.36, {alto: 0.95, color: MARCO, cada: 0.13});
    baranda('izq', 0.36, 1.68, f + 0.12, 0.36, {alto: 0.95, color: MARCO, cada: 0.13});
    ventana('frente', 1.35, 2.0, f + 0.14, f + 2.3, 1.66, {vidrio: VID, marco: MARCO, ny: 2});
    ventana('frente', 2.0, 2.7, f + 0.14, f + 2.3, 1.66, {vidrio: VID, marco: MARCO});
    if (i < 2) reja('frente', 1.4, 2.65, f + 0.9, f + 2.25, 1.66);
  });

  // ---------- Ground floor openings ----------
  angosta('frente', 1.45, 2.75, 0.6, 2.4, 0.89, true);
  angosta('frente', 3.4, 4.85, 0.6, 2.4, 0.89, true);
  ventanal('frente', 6.15, 10.25, 0.45, 2.45, 0.89, true);
  pano('frente', 9.65, 10.05, 2.1, 2.3, 0.81, 'liso', 0xd8b52c);
  angosta('izq', 6.7, 8.4, 0.7, 2.4, 0.89, true);
  // recessed garage
  pano('izq', 10.7, 15.7, 0, 2.5, 2.18, 'metal', 0x2b2c2f);
  for (let i = 0; i <= 20; i++) {
    const z = 10.8 + i * 0.24;
    pano('izq', z - 0.02, z + 0.02, 0.05, 2.45, 2.15, 'metal', 0x4a4b4f);
  }
  pano('izq', 13.15, 13.25, 0, 2.5, 2.14, 'metal', MARCO);
  // pedestrian entrance
  ventana('izq', 16.8, 17.9, 0.03, 2.35, 0.89, {vidrio: 0x3d464b, marco: MARCO, nx: 2, ny: 3});
  ventana('izq', 17.9, 18.7, 0.03, 2.35, 0.89, {vidrio: 0x3d464b, marco: MARCO, ny: 3});

  // ---------- Cornice and terrace ----------
  losa(0.25, 11.05, 10.7, 11.08, 0.25, 1.75, 'liso', OSCURO);
  losa(0.25, 0.95, 10.7, 11.08, 1.75, 20.35, 'liso', OSCURO);
  techo(0.9, 9.2, 1.7, 20.3, 11.05, 'concreto', 0x9a7a68);

  // front parapet: brick piers and railings
  caja(2.7, 3.4, 11.05, 12.0, 0.4, 0.65, 'ladrillo', LADR);
  caja(6.05, 7.0, 11.05, 12.0, 0.4, 0.65, 'ladrillo', LADR);
  caja(9.95, 10.8, 11.05, 12.25, 0.4, 0.75, 'ladrillo', LADR);
  [[0.4, 2.7], [3.4, 6.05], [7.0, 9.95]].forEach(a =>
    baranda('frente', a[0], a[1], 11.08, 0.45, {alto: 0.95, color: MARCO, cada: 0.13}));
  // left parapet
  const pil = [[5.7, 6.4], [8.7, 9.5], [12.4, 13.2], [15.8, 16.6], [19.5, 20.25]];
  let za = 0.45;
  pil.forEach(q => {
    baranda('izq', za, q[0], 11.08, 0.45, {alto: 0.95, color: MARCO, cada: 0.14});
    caja(0.4, 0.65, 11.05, 12.0, q[0], q[1], 'ladrillo', LADR);
    za = q[1];
  });

  // ---------- Set-back penthouse ----------
  [[2.1, 11.05, 2.3, 5.5], [2.1, 9.2, 5.5, 8.6], [2.1, 10.9, 8.6, 13.1],
   [2.1, 6.2, 13.1, 17.4], [2.1, 10.8, 17.4, 20.3]].forEach(b => {
    caja(b[0], b[1], T, 13.2, b[2], b[3], 'liso', BLANCO);
    techo(b[0], b[1], b[2], b[3], 13.22, 'concreto', 0x9c9a94);
  });
  // white roof slab with a deep fascia
  losa(1.7, 11.05, 13.0, 13.45, 1.5, 3.2, 'liso', 0xececea);
  // right end wall of the terrace
  caja(10.8, 11.05, T, 13.05, 0.75, 2.35, 'liso', BLANCO);
  inclinado(10.8, 11.05, 13.05, 0.75, 13.45, 1.5, 'liso', BLANCO);
  cuad([11.05, 13.0, 0.75], [11.05, 13.0, 1.5], [11.05, 13.45, 1.5], [11.05, 13.05, 0.75], 'liso', BLANCO);
  cuad([10.8, 13.0, 0.75], [10.8, 13.0, 1.5], [10.8, 13.45, 1.5], [10.8, 13.05, 0.75], 'liso', BLANCO);
  // penthouse front windows
  ventana('frente', 2.35, 3.25, 11.1, 12.85, 2.29, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 4.6, 6.3, 11.1, 12.85, 2.29, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('frente', 7.7, 10.2, 11.1, 12.85, 2.29, {vidrio: VID, marco: MARCO, nx: 4});
  // chimney
  caja(3.4, 4.35, T, 14.45, 1.45, 2.4, 'liso', BLANCO);
  losa(3.27, 4.48, 14.45, 14.65, 1.32, 2.53, 'liso', 0x3b3b3e);

  // white fins along the side street with glazing between them
  const aletas = [3.6, 6.7, 9.8, 12.9, 16.0, 19.1];
  aletas.forEach((z, i) => {
    caja(1.1, 2.15, T, 13.4, z, z + 0.65, 'liso', 0xececea);
    if (i < aletas.length - 1) {
      const z0 = z + 0.65, z1 = aletas[i + 1];
      ventana('izq', z0 + 0.05, z1 - 0.05, 11.15, 12.4, 2.09, {vidrio: VID, marco: MARCO, nx: 3});
      // sloped glazing under the roof edge
      cuad([1.4, 12.5, z0], [1.4, 12.5, z1], [2.12, 13.2, z1], [2.12, 13.2, z0], 'vidrio', VID);
      caja(1.35, 1.43, 12.44, 12.52, z0, z1, 'metal', MARCO);
    }
  });

  // ---------- Rear facade and light wells ----------
  for (let i = 0; i < 4; i++) {
    const y = i * H;
    [[1.6, 3.2], [4.6, 6.6], [8.0, 9.7]].forEach(a =>
      ventana('fondo', a[0], a[1], y + 1.0, y + 2.35, 20.31, {vidrio: VID, marco: MARCO, nx: 2}));
    ventana('der', 14.2, 16.2, y + 1.0, y + 2.3, 6.21, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('der', 6.4, 7.7, y + 1.1, y + 2.3, 9.21, {vidrio: VID, marco: MARCO, nx: 2});
    if (i > 0) pano('fondo', 0.7, 10.8, y - 0.1, y + 0.12, 20.33, 'liso', OSCURO);
  }
  ventana('fondo', 3.5, 6.0, 11.7, 12.8, 20.31, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 7.4, 9.6, 11.7, 12.8, 20.31, {vidrio: VID, marco: MARCO, nx: 2});

  // Rooftop hatch and tank
  caja(6.6, 8.6, 13.2, 14.2, 9.4, 11.6, 'liso', 0xd2d2ce);
  techo(6.6, 8.6, 9.4, 11.6, 14.22, 'concreto', 0x8f8d88);

  // Downpipe at the right edge
  caja(10.88, 10.98, 2.6, 10.72, 0.4, 0.52, 'metal', 0x9aa3b4);
}
