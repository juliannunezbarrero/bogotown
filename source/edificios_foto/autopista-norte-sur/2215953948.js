export const medidas = { ancho: 12.4, fondo: 34.8, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.4, D = 34.8;
  const BLANCO = 0xdcdad5, CREMA = 0xd2cec4, NEGRO = 0x1f2124, PANEL = 0x30313a;
  const ROJO = 0xb92f2c, GRIS = 0x8f8f8c, CIAN = 0x6fc3c6, TINTA = 0x2a2a2c;
  const ZI = 7;        // depth of the open workshop bays
  const YT = 5.6;      // eaves
  const YP = 6.6;      // top of the sign parapet
  const XM = 6.2, YR = 7.6, ZG = 3;

  // ---------- main volumes ----------
  caja(0, W, 0, YT, ZI, D, 'concreto', CREMA);              // rear shed
  caja(0, 1.9, 0, YT, 0.4, ZI, 'liso', BLANCO);             // left side room
  caja(12.1, W, 0, YT, 0.4, ZI, 'liso', BLANCO);            // right party wall
  caja(1.9, 12.1, 4.6, YT, 0.4, ZI, 'liso', 0xc9c7c1);      // ceiling and roof slab
  caja(0, W, 0, 0.06, 0.02, ZI, 'concreto', 0xa39e94);      // workshop floor

  // ---------- front wall: piers and lintels ----------
  caja(0, 1.9, 0, 5, 0, 0.4, 'liso', BLANCO);
  caja(5.9, 7.0, 0, 5, 0, 0.4, 'liso', BLANCO);
  caja(11.4, W, 0, 5, 0, 0.4, 'liso', BLANCO);
  caja(1.9, 5.9, 3.2, 5, 0, 0.4, 'liso', BLANCO);
  caja(7.0, 11.4, 3.85, 5, 0, 0.4, 'liso', BLANCO);

  // black painted base of the piers
  caja(0, 1.9, 0, 2.05, -0.03, 0.02, 'liso', NEGRO);
  caja(5.9, 7.0, 0, 2.1, -0.03, 0.02, 'liso', NEGRO);
  caja(11.4, W, 0, 2.2, -0.03, 0.02, 'liso', NEGRO);
  pano('der', 0, 0.4, 0, 2.05, 1.91, 'liso', NEGRO);
  pano('izq', 0, 0.4, 0, 2.1, 5.89, 'liso', NEGRO);
  pano('der', 0, 0.4, 0, 2.1, 7.01, 'liso', NEGRO);
  pano('izq', 0, 0.4, 0, 2.2, 11.39, 'liso', NEGRO);

  // dark steel frames of the two gates
  caja(7.0, 7.09, 0, 3.85, -0.04, 0.2, 'metal', 0x292a2c);
  caja(11.27, 11.4, 0, 3.85, -0.04, 0.3, 'metal', 0x1c1d1f);
  caja(7.0, 11.4, 3.76, 3.87, -0.04, 0.2, 'metal', 0x292a2c);
  caja(1.9, 5.9, 3.13, 3.21, -0.03, 0.15, 'metal', 0x4a4a4a);

  // ---------- sign parapet ----------
  caja(0, W, 5.0, YP, -0.12, 0.4, 'liso', 0xe4e6e8);
  caja(0, W, YP - 0.07, YP, -0.16, 0.42, 'metal', 0xb9bfc4);
  caja(0, W, 4.95, 5.02, -0.14, 0.05, 'metal', 0xbfc0c0);
  caja(2.9, 12.3, 5.36, 6.5, -0.16, -0.1, 'liso', PANEL);
  aviso('frente', 5.5, 9.4, 5.55, 6.3, -0.175, 'Servipits 128', {fondo: PANEL, tinta: 0xf4f4f4});
  aviso('frente', 0.35, 1.75, 5.5, 6.15, -0.135, 'Mobil', {fondo: 0xe4e6e8, tinta: 0x7f9fbd});
  aviso('frente', 1.8, 2.35, 5.52, 6.13, -0.14, '1', {fondo: 0x2c2f36, tinta: 0xffffff});

  // small signs, downpipe, cable run
  aviso('frente', 11.72, 12.14, 3.35, 4.25, -0.05, 'CAMBIO DE ACEITE', {fondo: ROJO, tinta: 0xffffff});
  caja(11.7, 12.16, 3.33, 4.27, -0.04, 0.01, 'metal', 0xc9c4c0);
  caja(0.5, 1.6, 2.12, 2.52, -0.04, 0.01, 'metal', 0xc4c2bb);
  pano('frente', 0.56, 1.54, 2.17, 2.47, -0.05, 'liso', 0xe6e4dd);
  caja(12.27, 12.34, 0, 5, -0.08, 0.01, 'metal', 0xb5b3ae);
  caja(0.1, 12.2, 4.82, 4.85, -0.03, 0.01, 'metal', 0x3a3a3a);

  // ---------- graffiti ----------
  const trazo = (x0, y0, x1, y1, w, color, p) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.sqrt(dx * dx + dy * dy) || 1;
    const nx = -dy / l * w / 2, ny = dx / l * w / 2;
    cuad([x0 + nx, y0 + ny, p], [x1 + nx, y1 + ny, p], [x1 - nx, y1 - ny, p], [x0 - nx, y0 - ny, p], 'liso', color);
  };
  const linea = (pts, ox, oy, sx, sy, w, color, p) => {
    for (let i = 0; i + 3 < pts.length; i += 2)
      trazo(ox + pts[i] * sx, oy + pts[i + 1] * sy, ox + pts[i + 2] * sx, oy + pts[i + 3] * sy, w, color, p);
  };
  // each letter: x offset, width, strokes in a 0..1 box
  const letras = [
    [1.15, 0.5, [[0, 0, 0.5, 1, 1, 0], [0.1, 0.4, 0.95, 0.5]]],
    [1.75, 0.35, [[0.1, 1, 1, 1], [0.7, 1, 0.7, 0, 0, 0.25]]],
    [2.2, 0.42, [[1, 1, 0.1, 0.85, 0, 0.05, 1, 0], [0.05, 0.5, 0.85, 0.55]]],
    [2.72, 0.6, [[0, 0, 0.15, 1, 0.5, 0.4, 0.85, 1, 1, 0]]],
    [3.4, 0.55, [[0, 0, 0.5, 1, 1, 0], [0.05, 0.35, 0.95, 0.35], [0.2, 0.75, 0.8, 0.75]]],
    [4.0, 0.35, [[0, 1, 0.5, 0.6, 1, 1], [0.5, 0.6, 0.4, 0.3]]],
    [4.45, 0.42, [[1, 1, 0, 0.9, 0.1, 0.05, 1, 0.1], [0.05, 0.5, 0.9, 0.5]]],
    [4.95, 0.5, [[0, 0, 0.45, 1, 1, 0], [0.1, 0.35, 0.9, 0.4]]],
    [5.5, 0.6, [[0, 0, 0.1, 1, 0.5, 0.35, 0.9, 1, 1, -0.1]]],
    [6.25, 0.15, [[0.5, 0.65, 0.5, 0.1], [0.4, 0.9, 0.6, 0.8]]],
    [6.5, 0.12, [[0.5, 0.55, 0.5, 0.25]]]
  ];
  letras.forEach(([ox, sx, ss]) => ss.forEach(s => linea(s, ox, 3.42, sx, 1.22, 0.085, TINTA, -0.015)));

  const garabato = (x0, x1, y0, y1, color, fase) => {
    const n = 4, h = (y1 - y0) / n;
    for (let j = 0; j < n; j++) {
      const pts = [];
      for (let i = 0; i <= 8; i++) {
        const y = 0.5 + 0.42 * Math.sin(i * 2.3 + j * 1.7 + fase);
        pts.push(i / 8, y);
      }
      linea(pts, x0, y0 + j * h, x1 - x0, h, 0.035, color, -0.045);
    }
  };
  garabato(0.2, 1.4, 0.55, 1.85, 0xb9c4c8, 0.4);
  garabato(6.0, 6.9, 0.95, 1.9, 0xd5dcdc, 1.1);
  garabato(6.0, 6.9, 0.45, 1.15, CIAN, 2.5);
  garabato(11.5, 12.25, 1.45, 2.15, CIAN, 0.2);
  garabato(11.5, 12.25, 0.25, 1.45, 0xc9cdd2, 3.1);

  // ---------- recessed left bay ----------
  caja(1.9, 1.98, 0.06, 3.13, 0.4, 1.9, 'metal', 0x202225); // open gate leaf
  ventana('der', 2.1, 5.9, 0.35, 2.3, 1.9, {vidrio: 0x77858a, marco: 0xe8e8e4, grosor: 0.08, nx: 6, ny: 4});
  aviso('der', 2.3, 4.4, 2.75, 3.2, 1.93, 'Motorcraft', {fondo: ROJO, tinta: 0xffffff});
  aviso('der', 2.3, 4.4, 2.45, 2.72, 1.93, 'EL PODER DE LA CALIDAD', {fondo: 0xe9e9e6, tinta: 0x222222});
  ventana('frente', 2.2, 4.0, 0.3, 2.4, ZI, {vidrio: 0x66757b, marco: 0xe8e8e4, nx: 4, ny: 4});
  caja(4.2, 5.1, 0.06, 2.3, ZI - 0.06, ZI + 0.02, 'metal', 0x26282b);
  aviso('frente', 4.2, 5.7, 2.6, 3.4, ZI - 0.03, 'ALINEACION', {fondo: ROJO, tinta: 0xffffff});

  // ---------- recessed right bay ----------
  ventana('frente', 6.6, 11.8, 0.3, 2.6, ZI, {vidrio: 0x3d484d, marco: 0x55585a, nx: 6, ny: 2});
  caja(5.9, 12.1, 2.7, 2.84, ZI - 0.12, ZI + 0.02, 'metal', 0xb58b3c);
  caja(8.0, 10.6, 3.05, 4.3, ZI - 0.06, ZI + 0.02, 'liso', 0x4b3029);
  pano('frente', 8.1, 10.5, 3.15, 4.2, ZI - 0.08, 'liso', 0x7a4634);
  pano('frente', 8.5, 10.1, 3.35, 3.7, ZI - 0.09, 'liso', 0xc7b7a6);
  caja(7.1, 7.6, 0, 4.65, 5.2, 5.7, 'metal', 0x1f6a4a);     // green steel column

  // red alignment ramps and two-post lift
  for (const z of [2.6, 4.3]) {
    caja(4.3, 8.2, 0.05, 0.42, z, z + 0.5, 'metal', ROJO);
    cuad([3.0, 0.07, z], [4.3, 0.42, z], [4.3, 0.42, z + 0.5], [3.0, 0.07, z + 0.5], 'metal', ROJO);
    cuad([8.2, 0.42, z], [9.4, 0.07, z], [9.4, 0.07, z + 0.5], [8.2, 0.42, z + 0.5], 'metal', ROJO);
  }
  caja(8.5, 8.75, 0, 2.7, 6.2, 6.5, 'metal', ROJO);
  caja(11.2, 11.45, 0, 2.7, 6.2, 6.5, 'metal', ROJO);
  caja(8.5, 11.45, 2.55, 2.7, 6.25, 6.45, 'metal', 0x2b2c2e);

  // ---------- gabled metal roof ----------
  const TEJA = 0x55585a;
  cuad([0, YT, ZG], [XM, YR, ZG], [XM, YR, D], [0, YT, D], 'metal', TEJA);
  cuad([W, YT, ZG], [XM, YR, ZG], [XM, YR, D], [W, YT, D], 'metal', TEJA);
  cuad([0, YT, ZG], [XM, YT, ZG], [W, YT, ZG], [XM, YR, ZG], 'liso', 0x34363a);
  cuad([0, YT, D], [XM, YT, D], [W, YT, D], [XM, YR, D], 'liso', CREMA);
  const yT = x => YT + (YR - YT) * (1 - Math.abs(x - XM) / XM);
  // sheet joints and translucent skylights
  for (let z = ZG + 1; z < D - 0.5; z += 1.5) {
    for (const [a, b] of [[0.05, 6.15], [12.35, 6.25]])
      cuad([a, yT(a) + 0.015, z], [b, yT(b) + 0.015, z], [b, yT(b) + 0.015, z + 0.06], [a, yT(a) + 0.015, z + 0.06], 'metal', 0x6d7173);
  }
  for (let k = 0; k < 5; k++) {
    const z = 7.2 + k * 5.4;
    for (const [a, b] of [[1.4, 4.8], [11.0, 7.6]])
      cuad([a, yT(a) + 0.03, z], [b, yT(b) + 0.03, z], [b, yT(b) + 0.03, z + 1], [a, yT(a) + 0.03, z + 1], 'vidrio', 0xa9b9bd);
  }

  // ---------- party walls: concrete frame rhythm ----------
  for (let k = 0; k <= 6; k++) {
    const z = 0.5 + k * 5.6;
    pano('izq', z, z + 0.3, 0, YT, 0, 'concreto', 0xb4b0a7);
    pano('der', z, z + 0.3, 0, YT, W, 'concreto', 0xb4b0a7);
  }

  // ---------- back facade ----------
  rejilla(0.8, 11.6, 3.3, 4.7, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, D - 0.07, {vidrio: 0x5d6c72, marco: 0x4a4d50, nx: 3, ny: 1});
  }, {margenX: 0.35, margenY: 0.1});
  pano('fondo', 5.4, 7.0, 0, 2.5, D, 'metal', GRIS);
}
