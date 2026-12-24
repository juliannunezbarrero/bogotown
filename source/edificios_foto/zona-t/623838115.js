export const medidas = { ancho: 10, fondo: 17.1, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2c2c31, NEGRO2 = 0x35353a, OSC = 0x1d1d21, ORO = 0xa98f58;
  const VID = 0x59646a, LAT = 0x38383c, GRIS = 0x77777a;

  // ---------- Main massing ----------
  caja(0, 10, 0, 6.9, 0.15, 17.1, 'concreto', NEGRO);
  // Rear volume, set back behind the front terrace
  caja(0, 10, 6.9, 8.5, 3.2, 17.1, 'concreto', NEGRO);
  techo(0.2, 9.8, 0.35, 3.2, 6.92, 'concreto', 0x55555a);

  // ---------- Front skin, ground floor (doors recessed) ----------
  const puertas = [[0.55, 3.5], [6.1, 9.1]];
  caja(0, 0.55, 0, 4, 0, 0.15, 'concreto', NEGRO);
  caja(3.5, 6.1, 0, 4, 0, 0.15, 'concreto', NEGRO);
  caja(9.1, 10, 0, 4, 0, 0.15, 'concreto', NEGRO);
  for (const [a, b] of puertas) {
    caja(a, b, 2.95, 4, 0, 0.15, 'concreto', NEGRO);
    // Shutter box above the door
    caja(a - 0.06, b + 0.12, 2.98, 3.58, -0.16, 0, 'liso', NEGRO2);
    pano('frente', a, b, 0, 2.95, 0.145, 'metal', LAT);
    for (let i = 0; i < 20; i++) {
      const y = 0.04 + i * 0.146;
      caja(a, b, y, y + 0.085, 0.125, 0.15, 'metal', LAT);
    }
    caja(a, b, 0, 0.07, 0.1, 0.15, 'metal', 0x4a4a4e);
  }

  // ---------- Front skin, upper floor ----------
  caja(0, 10, 4, 7.25, 0, 0.2, 'concreto', NEGRO);
  caja(0, 10, 3.98, 4.1, -0.12, 0, 'concreto', OSC);
  caja(0, 10, 7.17, 7.27, -0.04, 0.22, 'concreto', NEGRO2);
  // Pilasters
  caja(0, 0.3, 4.1, 7.17, -0.05, 0, 'concreto', NEGRO);
  caja(4.62, 5.06, 4.1, 7.17, -0.05, 0, 'concreto', NEGRO);
  caja(9.7, 10, 4.1, 7.17, -0.05, 0, 'concreto', NEGRO);
  // Downpipes
  for (const x of [0.12, 4.54, 5.08, 9.8]) {
    caja(x, x + 0.07, 4.1, 6.95, -0.12, 0, 'metal', OSC);
  }

  // ---------- Two gold-framed windows ----------
  for (const [a, b] of [[0.55, 4.1], [5.5, 9.3]]) {
    const m = (a + b) / 2;
    ventana('frente', a, b, 5.38, 6.65, 0, {vidrio: VID, marco: ORO, grosor: 0.08, saliente: 0.07, nx: 2, ny: 1});
    ventana('frente', a, b, 4.4, 5.38, 0, {vidrio: 0x3b4448, marco: ORO, grosor: 0.08, saliente: 0.07, nx: 2, ny: 1});
    caja(a, b, 4.94, 5.01, -0.07, 0, 'metal', ORO);
    // Open awning sashes
    for (const [c, d] of [[a + 0.06, m - 0.03], [m + 0.03, b - 0.06]]) {
      inclinado(c, d, 5.14, -0.42, 5.38, -0.05, 'vidrio', 0x8b979b);
      caja(c, d, 5.11, 5.16, -0.45, -0.4, 'metal', ORO);
      for (const x of [c, d - 0.05]) {
        cuad([x, 5.15, -0.43], [x + 0.05, 5.15, -0.43], [x + 0.05, 5.4, -0.04], [x, 5.4, -0.04], 'metal', ORO);
      }
    }
    caja(a - 0.05, b + 0.05, 4.33, 4.4, -0.1, 0, 'concreto', NEGRO2);
  }
  // Posters on the glass
  pano('frente', 0.95, 1.95, 5.75, 6.4, -0.075, 'liso', 0xc9c5b0);
  pano('frente', 0.85, 1.6, 4.72, 5.1, -0.08, 'liso', 0xaeb0ae);
  aviso('frente', 2.5, 3.6, 5.62, 6.42, -0.075, 'SE VENDE 310 249 4276', {fondo: 0xd9d9d6, tinta: 0x85777a});
  aviso('frente', 5.95, 7.05, 5.68, 6.4, -0.075, 'SE ARRIENDA INF.', {fondo: 0xe4e6e4, tinta: 0xb5202a});
  aviso('frente', 7.65, 8.75, 5.6, 6.38, -0.075, 'SE VENDE 310 249 4276', {fondo: 0xd9d9d6, tinta: 0x85777a});
  pano('frente', 6.3, 6.68, 4.65, 4.83, -0.08, 'liso', 0xa9c4b8);

  // ---------- Open terrace frame ----------
  caja(0, 0.32, 7.25, 9.8, 0, 0.35, 'concreto', NEGRO);
  caja(4.66, 5.0, 7.25, 9.8, 0, 0.35, 'concreto', NEGRO);
  caja(9.68, 10, 7.25, 9.8, 0, 0.35, 'concreto', NEGRO);
  caja(0, 10, 9.8, 10.3, 0, 0.35, 'concreto', NEGRO);
  // Terrace side walls
  caja(0, 0.2, 6.9, 9.9, 0.35, 3.4, 'concreto', NEGRO2);
  caja(9.8, 10, 6.9, 9.9, 0.35, 3.4, 'concreto', NEGRO2);
  // Railings: horizontal rails with sparse posts
  for (const [a, b] of [[0.32, 4.66], [5.0, 9.68]]) {
    for (const y of [7.46, 7.67, 7.88, 8.12]) {
      caja(a, b, y, y + 0.035, 0.08, 0.115, 'metal', 0x46464b);
    }
    for (let i = 1; i < 4; i++) {
      const x = a + (b - a) * i / 4;
      caja(x - 0.025, x + 0.025, 7.25, 8.155, 0.07, 0.12, 'metal', 0x46464b);
    }
  }
  // Glazed, dark front of the set-back volume
  for (const [a, b] of [[0.4, 4.7], [5.0, 9.6]]) {
    ventana('frente', a, b, 6.98, 8.3, 3.2, {vidrio: 0x22282c, marco: OSC, nx: 4, ny: 1});
  }
  caja(0.2, 9.8, 8.4, 8.58, 2.85, 3.3, 'metal', NEGRO2);

  // ---------- Roof ----------
  techo(0.2, 9.8, 3.3, 16.9, 8.52, 'metal', 0x66686a);
  caja(0, 0.2, 8.5, 8.8, 3.4, 17.1, 'concreto', NEGRO2);
  caja(9.8, 10, 8.5, 8.8, 3.4, 17.1, 'concreto', NEGRO2);
  caja(0.2, 9.8, 8.5, 8.8, 16.9, 17.1, 'concreto', NEGRO2);
  for (let i = 1; i < 16; i++) {
    const x = 0.2 + i * 0.6;
    caja(x - 0.02, x + 0.02, 8.5, 8.57, 3.3, 16.9, 'metal', GRIS);
  }
  for (const z of [7, 12]) {
    caja(2.2, 3.4, 8.5, 8.75, z, z + 1.6, 'metal', GRIS);
    techo(2.3, 3.3, z + 0.1, z + 1.5, 8.76, 'vidrio', 0x8fa0a6);
  }

  // ---------- Back (inferred); sides are blank party walls ----------
  rejilla(0.6, 9.4, 4.3, 6.5, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0 + 0.35, a1 - 0.35, y0 + 0.2, y1 - 0.2, 17.1, {vidrio: VID, marco: GRIS, saliente: 0, nx: 2, ny: 1});
  }, {margenX: 0, margenY: 0});
  pano('fondo', 4.4, 5.5, 0, 2.3, 17.1 , 'metal', 0x4a4a4e);

  // ---------- Graffiti ----------
  const mancha = (cx, cy, rx, ry, z, col) => {
    const p = [];
    for (let i = 0; i < 8; i++) {
      const t = (i + 0.5) * Math.PI / 4;
      p.push([cx + rx * Math.cos(t), cy + ry * Math.sin(t), z]);
    }
    cuad(p[0], p[1], p[2], p[3], 'liso', col);
    cuad(p[0], p[3], p[4], p[7], 'liso', col);
    cuad(p[4], p[5], p[6], p[7], 'liso', col);
  };
  const trazo = (x0, y0, x1, y1, w, z, col) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, z], [x1 + nx, y1 + ny, z], [x1 - nx, y1 - ny, z], [x0 - nx, y0 - ny, z], 'liso', col);
  };
  const linea = (pts, w, z, col) => {
    for (let i = 0; i + 1 < pts.length; i++) trazo(pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1], w, z, col);
  };
  const LILA = 0xa7a3bd, MORADO = 0x57508a, PLATA = 0xaeb0b2, TINTA = 0x242428;
  const BLANCO = 0xd4d6d8, AMAR = 0xc9b04a, VERDE = 0x858a42, ROSA = 0xb88aa6, AZUL = 0x3d3f86, CIAN = 0x3f8f98;

  // Left shutter: lilac bubble letters
  for (const [x, y, rx, ry] of [[0.95, 1.55, 0.38, 0.75], [1.6, 1.5, 0.45, 0.72], [2.3, 1.55, 0.45, 0.75], [2.97, 1.5, 0.45, 0.8]]) {
    mancha(x, y, rx, ry, 0.115, MORADO);
    mancha(x, y, rx - 0.06, ry - 0.07, 0.105, LILA);
  }
  linea([[0.8, 1.95], [0.85, 1.3], [1.1, 1.3], [1.1, 1.95]], 0.06, 0.095, MORADO);
  linea([[1.8, 1.9], [1.45, 1.85], [1.75, 1.45], [1.4, 1.15]], 0.06, 0.095, MORADO);
  linea([[2.55, 1.95], [2.1, 1.9], [2.15, 1.2], [2.55, 1.2]], 0.06, 0.095, MORADO);
  trazo(2.12, 1.55, 2.45, 1.55, 0.06, 0.095, MORADO);
  linea([[2.75, 1.1], [2.8, 1.95], [3.15, 1.75], [2.85, 1.5], [3.2, 1.1]], 0.06, 0.095, MORADO);
  linea([[1.0, 2.75], [1.3, 2.45], [1.45, 2.85], [1.75, 2.45], [1.95, 2.85], [2.25, 2.45], [2.5, 2.85], [3.1, 2.5]], 0.05, 0.11, 0x8d9094);

  // Right shutter: silver letters
  for (const [x, y, rx, ry] of [[6.6, 1.4, 0.42, 0.95], [7.3, 1.45, 0.45, 0.85], [8.0, 1.4, 0.45, 0.95], [8.65, 1.4, 0.4, 0.95]]) {
    mancha(x, y, rx, ry, 0.115, 0xd0d2d4);
    mancha(x, y, rx - 0.04, ry - 0.05, 0.105, TINTA);
    mancha(x, y, rx - 0.09, ry - 0.11, 0.095, PLATA);
  }
  linea([[6.8, 1.9], [6.4, 1.8], [6.78, 1.3], [6.4, 0.9]], 0.07, 0.085, TINTA);
  linea([[7.55, 1.9], [7.1, 1.8], [7.15, 1.0], [7.55, 0.95]], 0.07, 0.085, TINTA);
  trazo(7.12, 1.42, 7.45, 1.42, 0.07, 0.085, TINTA);
  linea([[7.8, 0.85], [7.95, 1.95], [8.2, 0.85]], 0.07, 0.085, TINTA);
  linea([[8.8, 1.95], [8.5, 1.75], [8.82, 1.3], [8.5, 0.85]], 0.07, 0.085, TINTA);
  linea([[6.6, 2.55], [6.75, 2.8], [6.95, 2.55], [7.15, 2.8], [7.4, 2.55], [7.65, 2.8], [7.9, 2.55]], 0.035, 0.11, BLANCO);

  // Centre wall: green creature with yellow face
  mancha(4.0, 1.4, 0.46, 0.98, -0.01, AZUL);
  mancha(4.0, 1.42, 0.41, 0.9, -0.018, VERDE);
  mancha(4.3, 1.45, 0.38, 0.52, -0.026, TINTA);
  mancha(4.3, 1.5, 0.33, 0.44, -0.034, AMAR);
  mancha(4.3, 1.92, 0.36, 0.14, -0.042, AMAR);
  mancha(4.2, 1.6, 0.08, 0.1, -0.05, BLANCO);
  mancha(4.42, 1.6, 0.08, 0.1, -0.05, BLANCO);
  linea([[4.1, 1.3], [4.3, 1.2], [4.52, 1.3]], 0.05, -0.05, TINTA);
  // Blue block and mask above
  pano('frente', 4.45, 5.7, 0.55, 0.85, -0.01, 'liso', AZUL);
  pano('frente', 4.7, 5.05, 0.85, 2.3, -0.01, 'liso', 0x6f86ad);
  pano('frente', 4.4, 5.45, 2.25, 2.8, -0.012, 'liso', BLANCO);
  pano('frente', 4.44, 5.41, 2.29, 2.76, -0.02, 'liso', 0x34324a);
  mancha(4.7, 2.52, 0.16, 0.13, -0.03, 0x9a8fb8);
  mancha(5.15, 2.52, 0.16, 0.13, -0.03, 0x9a8fb8);
  // Pink cat
  pano('frente', 4.95, 5.78, 1.0, 1.75, -0.026, 'liso', ROSA);
  cuad([4.95, 1.75, -0.026], [5.25, 1.75, -0.026], [5.02, 2.18, -0.026], [4.98, 2.18, -0.026], 'liso', ROSA);
  cuad([5.48, 1.75, -0.026], [5.78, 1.75, -0.026], [5.75, 2.18, -0.026], [5.7, 2.18, -0.026], 'liso', ROSA);
  mancha(5.17, 1.55, 0.12, 0.09, -0.035, TINTA);
  mancha(5.56, 1.55, 0.12, 0.09, -0.035, TINTA);
  linea([[5.1, 1.2], [5.25, 1.3], [5.4, 1.18], [5.55, 1.3], [5.68, 1.2]], 0.04, -0.035, TINTA);
  // Lettering and tags
  linea([[4.6, 0.6], [4.65, 0.95], [4.8, 0.8], [4.65, 0.75], [4.85, 0.6], [4.95, 0.95], [5.05, 0.6], [5.12, 0.95], [5.25, 0.6], [5.3, 0.95]], 0.045, -0.03, BLANCO);
  mancha(5.65, 0.85, 0.22, 0.15, -0.018, AMAR);
  linea([[5.5, 2.3], [5.6, 2.6], [5.7, 2.3], [5.8, 2.6], [5.9, 2.3], [6.02, 2.55]], 0.04, -0.012, 0xb79ab0);
  mancha(5.93, 2.1, 0.09, 0.1, -0.012, BLANCO);
  linea([[3.6, 0.35], [3.7, 0.6], [3.8, 0.35], [3.95, 0.6], [4.1, 0.35], [4.3, 0.55]], 0.035, -0.012, CIAN);
  // Left pier tags
  linea([[0.08, 2.6], [0.4, 2.75], [0.12, 2.4], [0.45, 2.5], [0.2, 2.15]], 0.04, -0.012, 0x7d9a4a);
  linea([[0.06, 0.4], [0.18, 0.85], [0.28, 0.4], [0.38, 0.85], [0.48, 0.4]], 0.035, -0.012, 0x9db4c0);
  mancha(0.36, 1.55, 0.17, 0.65, -0.01, MORADO);
  mancha(0.36, 1.55, 0.13, 0.58, -0.018, LILA);
  // Right pier: white bubble letter over teal spray
  mancha(9.6, 2.7, 0.34, 0.4, -0.01, 0x2f6f78);
  mancha(9.56, 1.75, 0.42, 0.8, -0.02, TINTA);
  mancha(9.56, 1.75, 0.37, 0.73, -0.03, 0xdcdedf);
  mancha(9.56, 1.8, 0.13, 0.35, -0.04, TINTA);
  mancha(9.5, 0.7, 0.16, 0.2, -0.02, BLANCO);
  linea([[9.25, 0.2], [9.4, 0.42], [9.55, 0.2], [9.7, 0.42], [9.85, 0.2]], 0.04, -0.012, BLANCO);
}
