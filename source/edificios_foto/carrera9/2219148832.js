export const medidas = { ancho: 44.2, fondo: 17.5, alto: 23.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa9603f, LAD2 = 0x95523a, GRIS = 0x8a8c8a, GRIS2 = 0x6f7273, CREMA = 0xc9c1ae;
  const BEIGE = 0xb8a883, ROJO = 0x8e2826, VID = 0x5d6a70, MARCO = 0xa4a8a8, BAR = 0xa9bac6;
  const XI = 4.5, XD = 39.5;            // inner faces of the front brick portal
  const H = 2.75, L1 = 7.0;             // storey height, first balcony level
  const niveles = [3.6, 7.0, 9.75, 12.5, 15.25, 18.0];

  // ---------- main masses (stepped to follow the slanted left boundary) ----------
  const plantas = [
    [1.2, 43.9, 2.2, 7.0],
    [2.4, 43.9, 7.0, 14.0],
    [3.0, 8.15, 14.0, 17.4],
    [10.55, 31.35, 14.0, 17.4],
    [33.65, 43.9, 14.0, 17.05]
  ];
  for (const [a, b, c, d] of plantas) {
    caja(a, b, 0, 20.3, c, d, 'concreto', BEIGE);
    caja(a, b, 20.3, 21.35, c, d, 'ladrillo', LAD);
    techo(a + 0.25, b - 0.25, c, d - 0.2, 21.37, 'concreto', 0x85827c);
  }

  // ---------- outer brick portal: roof fascia and end legs ----------
  caja(0.55, 43.9, 20.2, 21.35, 0.35, 2.2, 'ladrillo', LAD);
  techo(0.8, 43.7, 0.6, 2.2, 21.37, 'concreto', 0x85827c);
  pano('frente', 0.55, 43.9, 21.23, 21.35, 0.33, 'ladrillo', LAD2);
  caja(0.55, 1.2, 0, 20.2, 0.6, 3.15, 'ladrillo', LAD);
  caja(43.2, 43.9, 0, 20.2, 0.6, 2.2, 'ladrillo', LAD);

  // ---------- ground floor wall ----------
  caja(1.2, 43.2, 0, 2.8, 1.2, 2.2, 'concreto', GRIS);

  // ---------- inner brick portal ----------
  caja(2.7, XI, 2.8, 18.6, 0, 2.2, 'ladrillo', LAD);
  caja(XD, 41.4, 2.8, 18.6, 0, 2.2, 'ladrillo', LAD);
  caja(XI, XD, 2.8, 3.6, 0, 2.2, 'ladrillo', LAD);
  caja(XI, XD, 3.6, 4.5, 0, 0.25, 'ladrillo', LAD);
  pano('frente', 2.7, 41.4, 2.8, 3.02, -0.02, 'ladrillo', LAD2);
  caja(XI, XD, 17.1, 18.0, 0, 2.2, 'ladrillo', LAD);
  caja(XI, XD, 18.0, 18.6, 0, 0.25, 'ladrillo', LAD);
  baranda('frente', 2.75, 41.35, 18.6, 0.12, {alto: 0.2, color: 0x8b8f90, cada: 2.4});
  caja(XI, XD, 17.06, 17.1, 0.25, 2.2, 'liso', CREMA);
  caja(1.2, 43.2, 20.16, 20.2, 0.6, 2.2, 'liso', CREMA);

  // ---------- balcony slabs and glass balustrades ----------
  for (let k = 0; k < 4; k++) {
    const y = L1 + k * H;
    caja(XI, XD, y - 0.9, y, 0.15, 2.2, 'concreto', GRIS);
    caja(XI, XD, y - 0.94, y - 0.9, 0.35, 2.2, 'liso', CREMA);
    const op = {alto: 0.95, color: 0xb4b9ba, vidrio: BAR, cada: 1.3};
    if (k === 0) {
      baranda('frente', XI, 28.2, y, 0.22, op);
      baranda('frente', 34.4, XD, y, 0.22, op);
    } else {
      baranda('frente', XI, XD, y, 0.22, op);
    }
  }

  // ---------- columns and brick walls in the recess ----------
  for (const [a, b] of [[5.5, 6.0], [10.3, 10.8], [14.2, 14.8], [24.6, 25.1], [28.8, 29.3], [33.5, 34.0]])
    caja(a, b, 3.6, 20.2, 1.2, 2.2, 'concreto', GRIS2);
  for (const [a, b] of [[7.5, 8.9], [30.5, 31.9]])
    caja(a, b, 3.6, 20.2, 0.8, 2.2, 'concreto', 0x777a7a);
  for (const [a, b] of [[14.8, 15.9], [23.5, 24.6], [26.22, 26.48], [37.03, 37.27]])
    caja(a, b, 3.6, 20.2, 1.9, 2.2, 'ladrillo', LAD2);
  caja(19.3, 20.1, 3.6, 20.2, 0.3, 2.2, 'ladrillo', LAD);

  // ---------- recessed windows of every storey ----------
  const vanos = [
    [4.6, 5.4, 1], [6.1, 7.4, 2], [9.0, 10.2, 2], [10.9, 14.1, 3], [16.0, 19.2, 2],
    [20.2, 23.4, 2], [25.2, 26.2, 2], [26.5, 28.7, 2], [29.4, 30.4, 2], [32.0, 33.4, 2],
    [34.1, 37.0, 2], [37.3, 39.4, 2]
  ];
  niveles.forEach((y, i) => {
    const alto = i === 0 ? 6.03 : (i === 4 ? 17.03 : (i === 5 ? 20.12 : y + 1.79));
    for (const [a, b, n] of vanos)
      ventana('frente', a, b, y + 0.03, alto, 2.19, {vidrio: VID, marco: MARCO, grosor: 0.06, nx: n, ny: 1});
  });

  // ---------- side strips: grey spandrels and stacked windows ----------
  for (const [a, b] of [[1.2, 2.7], [41.4, 43.2]]) {
    caja(a, b, 2.8, 4.75, 1.1, 2.2, 'concreto', GRIS);
    for (let k = 0; k < 5; k++) {
      const y = 7.0 + k * H;
      caja(a, b, y - 0.95, y + 0.5, 1.1, 2.2, 'concreto', GRIS);
    }
    for (let k = 0; k < 6; k++) {
      const y0 = 4.75 + k * H;
      ventana('frente', a + 0.05, b - 0.05, y0, k === 5 ? 20.1 : y0 + 1.3, 2.19,
        {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
  }

  // ---------- ground floor: garage doors ----------
  for (const [a, b] of [[1.3, 3.75], [3.9, 6.4], [40.2, 43.1]]) {
    pano('frente', a, b, 0.05, 2.6, 1.18, 'liso', 0x25282a);
    for (let i = 0; i < 13; i++)
      caja(a, b, 0.12 + i * 0.19, 0.21 + i * 0.19, 1.12, 1.2, 'metal', 0xc9cccb);
    caja(a, a + 0.08, 0, 2.65, 1.08, 1.2, 'metal', 0xb9bcbc);
    caja(b - 0.08, b, 0, 2.65, 1.08, 1.2, 'metal', 0xb9bcbc);
    caja(a, b, 2.57, 2.65, 1.08, 1.2, 'metal', 0xb9bcbc);
  }
  aviso('frente', 3.0, 4.6, 2.82, 3.1, -0.05, 'PARQUEADERO', {fondo: 0xd8d8d2, tinta: 0x333333});

  // ground floor frosted windows
  for (const [a, b] of [[7.0, 10.0], [11.6, 14.6], [16.2, 19.2], [20.6, 22.6]])
    ventana('frente', a, b, 0.35, 2.55, 1.2, {vidrio: 0x66777a, marco: 0x8d9393, nx: 2, ny: 3});
  // joints in the grey wall
  for (const y of [0.9, 1.75]) {
    pano('frente', 23.0, 28.6, y, y + 0.03, 1.185, 'liso', 0x5f6263);
    pano('frente', 34.2, 40.0, y, y + 0.03, 1.185, 'liso', 0x5f6263);
  }

  // ---------- entrance ----------
  ventana('frente', 28.9, 33.9, 0.08, 2.72, 1.2, {vidrio: 0x566064, marco: 0x9da1a1, nx: 4, ny: 1});
  for (let i = 0; i < 6; i++)
    pano('frente', 29.0, 33.8, 0.6 + i * 0.22, 0.63 + i * 0.22, 1.11, 'liso', 0x8f9899);
  caja(31.24, 31.28, 0.95, 1.5, 1.05, 1.2, 'metal', 0xd0d3d3);
  caja(31.52, 31.56, 0.95, 1.5, 1.05, 1.2, 'metal', 0xd0d3d3);
  caja(28.7, 34.1, 0, 0.08, 0.9, 1.2, 'concreto', 0x77736d);
  aviso('frente', 34.4, 37.9, 2.3, 2.65, 1.17, 'AK. 9 Nº 127 B - 90', {fondo: GRIS, tinta: 0x1c1c1c});

  // ---------- red volume with the logo ----------
  caja(28.2, 34.4, 2.78, 7.0, -1.0, 0.15, 'liso', ROJO);
  caja(28.17, 34.43, 7.0, 7.08, -1.03, 0.2, 'metal', 0x6d6f70);
  const rb = {alto: 0.95, color: 0xb4b9ba, vidrio: BAR, cada: 1.2};
  baranda('frente', 28.25, 34.35, 7.08, -0.92, rb);
  baranda('izq', -0.92, 0.2, 7.08, 28.27, rb);
  baranda('der', -0.92, 0.2, 7.08, 34.33, rb);
  caja(30.15, 32.2, 3.7, 6.35, -1.04, -1.0, 'metal', 0xa7a39d);
  pano('frente', 30.15, 32.2, 5.08, 5.1, -1.05, 'liso', 0x85817c);
  aviso('frente', 30.18, 32.17, 3.73, 4.25, -1.06, 'amaranto', {fondo: 0xa7a39d, tinta: 0xf0eeea});
  const hoja = (x, y, ang, l, w) => {
    const c = Math.cos(ang), s = Math.sin(ang), z = -1.07;
    cuad([x, y, z], [x + c * l * 0.5 - s * w, y + s * l * 0.5 + c * w, z],
         [x + c * l, y + s * l, z], [x + c * l * 0.5 + s * w, y + s * l * 0.5 - c * w, z], 'liso', 0xe0ddd7);
  };
  for (let i = 0; i < 6; i++) {
    const x = 31.86 - i * 0.03, y = 4.32 + i * 0.27, l = 0.62 - i * 0.04;
    hoja(x, y, 2.25 - i * 0.05, l, 0.08);
    hoja(x, y + 0.08, 0.95 + i * 0.06, l, 0.08);
  }
  hoja(31.7, 5.85, 1.62, 0.5, 0.07);
  cuad([31.84, 4.3, -1.065], [31.88, 4.3, -1.065], [31.73, 5.95, -1.065], [31.69, 5.95, -1.065], 'liso', 0xe0ddd7);
  // small wall lights beside the red volume
  caja(28.0, 28.15, 3.95, 4.2, -0.15, 0, 'metal', 0x202224);
  caja(34.45, 34.6, 3.95, 4.2, -0.15, 0, 'metal', 0x202224);

  // ---------- side party walls: subtle panel joints ----------
  for (let k = 0; k < 6; k++) {
    const y = 4.2 + k * H;
    pano('der', 2.4, 16.9, y, y + 0.05, 43.92, 'liso', 0x9d8e6d);
    pano('izq', 7.1, 13.9, y, y + 0.05, 2.38, 'liso', 0x9d8e6d);
    pano('izq', 14.1, 17.3, y, y + 0.05, 2.98, 'liso', 0x9d8e6d);
  }
  for (const z of [6.0, 11.5])
    pano('der', z, z + 0.05, 0.1, 20.3, 43.92, 'liso', 0x9d8e6d);

  // ---------- back facade ----------
  const atras = [[3.0, 8.15, 17.4, 2], [10.55, 31.35, 17.4, 7], [33.65, 43.9, 17.05, 4]];
  for (const [a, b, p, n] of atras) {
    rejilla(a + 0.3, b - 0.3, 3.3, 20.2, n, 6, (x0, x1, y0, y1) => {
      ventana('fondo', x0, x1, y0 + 0.75, y1 - 0.35, p, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2, ny: 1});
    }, {margenX: 0.35, margenY: 0});
    for (let k = 0; k < 6; k++)
      pano('fondo', a, b, 3.1 + k * 2.82, 3.35 + k * 2.82, p + 0.02, 'concreto', GRIS);
    rejilla(a + 0.3, b - 0.3, 0.9, 2.5, n, 1, (x0, x1, y0, y1) => {
      ventana('fondo', x0, x1, y0, y1, p, {vidrio: VID, marco: MARCO, saliente: 0.05, nx: 2, ny: 1});
    }, {margenX: 0.5, margenY: 0});
  }
  // light wells at the back
  for (const [a, b] of [[8.6, 10.1], [31.8, 33.2]])
    for (let k = 0; k < 6; k++)
      ventana('fondo', a, b, 4.2 + k * H, 5.4 + k * H, 14.0, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});

  // ---------- rooftop: chimneys and stair core ----------
  for (const x of [7.4, 30.4]) {
    caja(x, x + 1.6, 21.3, 23.2, 2.0, 3.9, 'concreto', GRIS2);
    caja(x - 0.05, x + 1.65, 23.2, 23.35, 1.95, 3.95, 'concreto', 0x7d8080);
    pano('izq', 2.4, 3.5, 22.5, 23.05, x - 0.02, 'liso', 0x1f2223);
    pano('der', 2.4, 3.5, 22.5, 23.05, x + 1.62, 'liso', 0x1f2223);
  }
  caja(18.5, 24.5, 21.3, 22.9, 8.5, 12.5, 'concreto', GRIS);
  techo(18.6, 24.4, 8.6, 12.4, 22.92, 'concreto', 0x74736f);
  pano('fondo', 20.8, 21.8, 21.38, 22.8, 12.52, 'metal', 0x54585a);
}
