export const medidas = { ancho: 9.4, fondo: 27.8, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa8704d, LAD2 = 0x9c6645, NAR = 0xcb4a2b, NEG = 0x1d1c1f, VID = 0x2b323b, VID2 = 0x353d47;
  const MAR = 0x3b2a26, GRIS = 0x77746f, CREMA = 0xf1e9dc;
  const TOP = 14.0, CAP = 14.2;

  // box standing out d metres from the wall plane p
  function saliente(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p, y0, y1, a0, a1, mat, col);
    else caja(p, p + d, y0, y1, a0, a1, mat, col);
  }
  function fuera(cara, p, d){ return (cara === 'frente' || cara === 'izq') ? p - d : p + d; }

  // curtain wall: [y0, y1, type]
  const FILAS = [
    [3.8, 4.55, 'v'], [4.55, 6.2, 'v'], [6.2, 6.7, 'n'],
    [6.7, 7.4, 'v'], [7.4, 8.8, 'v'], [8.8, 9.3, 'n'],
    [9.3, 10.0, 'v'], [10.0, 11.4, 'v'], [11.4, 12.45, 'n'],
    [12.45, 13.65, 'v'], [13.65, 14.0, 'n']
  ];
  function cortina(cara, a0, a1, p, n){
    const w = (a1 - a0) / n, q = fuera(cara, p, 0.02);
    for (let f = 0; f < FILAS.length; f++){
      const y0 = FILAS[f][0], y1 = FILAS[f][1], t = FILAS[f][2];
      for (let i = 0; i < n; i++){
        const b0 = a0 + i * w, b1 = b0 + w;
        if (t === 'v') pano(cara, b0, b1, y0, y1, q, 'vidrio', (i + f) % 3 === 0 ? VID2 : VID);
        else pano(cara, b0 + 0.05, b1 - 0.05, y0 + 0.04, y1 - 0.04, q, 'liso', NAR);
      }
      saliente(cara, a0, a1, y0 - 0.035, y0 + 0.035, p, 0.06, 'metal', NEG);
    }
    for (let i = 0; i <= n; i++){
      const c = Math.min(a1 - 0.045, Math.max(a0 + 0.045, a0 + i * w));
      saliente(cara, c - 0.045, c + 0.045, 3.8, TOP, p, 0.1, 'metal', NEG);
    }
  }

  // ---------- MASSING ----------
  caja(0.35, 6.3, 3.0, TOP, 0.3, 2.4, 'liso', NEG);        // front glazed block
  caja(0, 0.35, 0, CAP, 0.15, 2.4, 'ladrillo', LAD);       // brick strip on the left edge
  caja(0, 7.45, 0, TOP, 2.4, 12.0, 'ladrillo', LAD2);
  caja(0, 8.95, 0, TOP, 12.0, 21.4, 'ladrillo', LAD2);
  caja(3.4, 8.95, 0, TOP, 21.4, 27.6, 'ladrillo', LAD2);

  // brick piers of the right side
  caja(6.4, 7.9, 0, CAP, 2.1, 3.6, 'ladrillo', LAD);
  caja(7.2, 7.9, 0, CAP, 6.0, 8.4, 'ladrillo', LAD);
  caja(7.2, 9.4, 0, CAP, 11.9, 14.0, 'ladrillo', LAD);
  caja(8.7, 9.4, 0, CAP, 16.8, 19.2, 'ladrillo', LAD);
  caja(8.7, 9.4, 0, CAP, 22.2, 22.6, 'ladrillo', LAD);
  caja(8.7, 9.4, 0, CAP, 25.6, 27.7, 'ladrillo', LAD);

  // ---------- FRONT GLAZING, wrapping the corner ----------
  cortina('frente', 0.35, 6.3, 0.3, 6);
  cortina('der', 0.3, 2.1, 6.3, 2);
  caja(6.26, 6.4, 3.8, TOP, 0.2, 0.34, 'metal', NEG);
  caja(0.35, 6.4, TOP, CAP, 0.2, 0.45, 'metal', NEG);
  caja(6.15, 6.4, TOP, CAP, 0.45, 2.1, 'metal', NEG);

  // ---------- RIGHT SIDE: recessed glazed strips ----------
  const tramos = [
    [3.6, 6.0, 7.45, 3], [8.4, 11.9, 7.45, 4],
    [14.0, 16.8, 8.95, 3], [19.2, 22.2, 8.95, 3], [22.6, 25.6, 8.95, 3]
  ];
  for (let k = 0; k < tramos.length; k++){
    const z0 = tramos[k][0], z1 = tramos[k][1], p = tramos[k][2], n = tramos[k][3];
    pano('der', z0, z1, 0, TOP, p + 0.008, 'liso', NEG);
    cortina('der', z0, z1, p, n);
    caja(p - 0.2, p + 0.12, TOP, CAP, z0, z1, 'metal', NEG);
    // shopfront, fascia and dark awning
    caja(p, p + 0.12, 0, 0.35, z0, z1, 'concreto', 0x5b4a42);
    ventana('der', z0 + 0.1, z1 - 0.1, 0.35, 2.75, p + 0.02, {vidrio: VID, marco: MAR, nx: n, ny: 1, grosor: 0.08});
    caja(p, p + 0.2, 3.0, 3.8, z0, z1, 'liso', k === 1 ? MAR : 0x292427);
    cuad([p + 0.02, 3.0, z0], [p + 0.02, 3.0, z1], [p + 0.44, 2.6, z1], [p + 0.44, 2.6, z0], 'liso', 0x2c2829);
    cuad([p + 0.44, 2.6, z0], [p + 0.44, 2.6, z1], [p + 0.44, 2.42, z1], [p + 0.44, 2.42, z0], 'liso', 0x2c2829);
  }
  aviso('der', 9.0, 11.3, 3.15, 3.68, 7.66, 'HORNITOS', {fondo: MAR, tinta: CREMA});
  cuad([7.67, 3.25, 11.4], [7.67, 3.25, 11.7], [7.67, 3.62, 11.75], [7.67, 3.5, 11.45], 'liso', 0xd8602f);

  // ---------- FRONT GROUND FLOOR ----------
  // recessed entrance on the left, display window on the right
  caja(0.35, 3.3, 0, 3.0, 1.6, 2.4, 'liso', 0x4a3630);
  caja(3.3, 6.3, 0, 3.0, 0.35, 2.4, 'liso', MAR);
  cuad([0.35, 2.99, 0.2], [3.3, 2.99, 0.2], [3.3, 2.99, 1.6], [0.35, 2.99, 1.6], 'liso', 0x2a2220);
  ventana('frente', 0.5, 1.5, 0.05, 2.4, 1.6, {vidrio: 0x2a2623, marco: 0x2a201d, nx: 1, ny: 1});
  ventana('frente', 1.6, 3.2, 1.3, 2.4, 1.6, {vidrio: 0x4a3a2c, marco: 0x6b4a34, nx: 2, ny: 2});
  // bakery counter
  caja(1.55, 3.3, 0, 0.55, 0.75, 1.6, 'liso', 0xb9aa98);
  caja(1.55, 3.3, 0.55, 1.2, 0.8, 1.6, 'vidrio', 0x65584a);
  caja(1.55, 3.3, 1.2, 1.26, 0.75, 1.6, 'metal', 0x9a9690);
  // display window
  ventana('frente', 3.5, 6.2, 0.55, 2.65, 0.35, {vidrio: 0x3b3a36, marco: 0x5a4034, nx: 3, ny: 1, grosor: 0.09});
  for (let s = 0; s < 3; s++)
    pano('frente', 3.65, 6.05, 1.0 + s * 0.45, 1.04 + s * 0.45, 0.31, 'liso', 0xb58a58);
  caja(3.3, 6.35, 0, 0.45, 0.25, 0.35, 'liso', 0x6a4c3e);
  caja(3.2, 3.42, 0, 3.0, 0.22, 0.45, 'liso', 0x33241f);
  ventana('der', 0.55, 2.0, 0.55, 2.65, 6.3, {vidrio: 0x3b3a36, marco: 0x5a4034, nx: 1, ny: 1});

  // projecting brown fascia with the bakery sign
  caja(0, 6.4, 3.0, 3.82, -0.4, 0.3, 'liso', MAR);
  caja(6.1, 6.4, 3.0, 3.82, 0.3, 2.1, 'liso', MAR);
  cuad([0, 3.0, -0.4], [6.4, 3.0, -0.4], [6.4, 3.0, 0.35], [0, 3.0, 0.35], 'liso', 0x2a1e1b);
  aviso('frente', 2.15, 4.2, 3.32, 3.74, -0.41, 'HORNITOS', {fondo: MAR, tinta: CREMA});
  aviso('frente', 2.4, 4.0, 3.09, 3.29, -0.41, 'Panadería · Pastelería', {fondo: MAR, tinta: 0xd9a468});
  // croissant-like logo made of orange slices
  const zl = -0.415;
  cuad([1.35, 3.42, zl], [1.52, 3.36, zl], [1.62, 3.62, zl], [1.44, 3.62, zl], 'liso', 0xd8602f);
  cuad([1.56, 3.35, zl], [1.72, 3.36, zl], [1.82, 3.68, zl], [1.66, 3.68, zl], 'liso', 0xe0733a);
  cuad([1.76, 3.36, zl], [1.9, 3.42, zl], [1.99, 3.6, zl], [1.87, 3.66, zl], 'liso', 0xd8602f);
  cuad([1.45, 3.22, zl], [1.85, 3.2, zl], [1.98, 3.33, zl], [1.5, 3.31, zl], 'liso', 0xc74f28);
  // secondary sign hanging under the fascia
  caja(0.35, 3.2, 2.72, 3.0, 0.2, 0.3, 'liso', 0x2b211f);
  aviso('frente', 0.8, 2.9, 2.75, 2.97, 0.19, 'Chocolatico Caliente', {fondo: 0x2b211f, tinta: CREMA});
  // lettering on the brick face
  aviso('frente', 6.65, 7.7, 2.55, 2.75, 2.09, 'Por más', {fondo: LAD, tinta: 0x231a17});
  aviso('frente', 6.65, 7.7, 2.35, 2.55, 2.09, 'familias en', {fondo: LAD, tinta: 0x231a17});
  aviso('frente', 6.65, 7.7, 2.15, 2.35, 2.09, 'la mesa', {fondo: LAD, tinta: 0x231a17});

  // ---------- BACK (inferred) ----------
  const pisos = [4.3, 6.95, 9.6, 12.2];
  for (let i = 0; i < pisos.length; i++){
    const y = pisos[i];
    rejilla(3.8, 8.6, y, y + 1.4, 3, 1, function(a0, a1, y0, y1){
      ventana('fondo', a0 + 0.15, a1 - 0.15, y0, y1, 27.6, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
    });
    ventana('fondo', 0.7, 2.7, y, y + 1.4, 21.4, {vidrio: VID, marco: NEG, nx: 2, ny: 1});
  }
  ventana('fondo', 4.2, 5.3, 0.05, 2.3, 27.6, {vidrio: VID, marco: NEG, nx: 1, ny: 1});
  ventana('fondo', 6.0, 8.2, 1.0, 2.4, 27.6, {vidrio: VID, marco: NEG, nx: 2, ny: 1});

  // ---------- ROOF ----------
  techo(0.35, 6.15, 0.45, 2.4, 14.02, 'concreto', GRIS);
  techo(0.2, 7.25, 2.4, 12.0, 14.02, 'concreto', GRIS);
  techo(0.2, 8.75, 12.0, 21.4, 14.02, 'concreto', GRIS);
  techo(3.6, 8.75, 21.4, 27.4, 14.02, 'concreto', GRIS);
  caja(0, 0.2, TOP, CAP, 2.4, 21.2, 'ladrillo', LAD);
  caja(0, 3.6, TOP, CAP, 21.2, 21.4, 'ladrillo', LAD);
  caja(3.4, 3.6, TOP, CAP, 21.4, 27.4, 'ladrillo', LAD);
  caja(3.4, 8.7, TOP, CAP, 27.4, 27.6, 'ladrillo', LAD);
}
