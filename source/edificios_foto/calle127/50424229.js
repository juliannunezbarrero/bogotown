export const medidas = { ancho: 17.5, fondo: 19.8, alto: 14.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd2b781, CREMA2 = 0xc4a872, VERDE = 0x1b2e22, VERDE2 = 0x24402d, NEGRO = 0x121c17;
  const TEJA = 0x9a5a3c, TEJA2 = 0xb8754f, TEJA3 = 0x7d4731, BLANCO = 0xd9d8d0;
  const VID = 0x46525a, VIDC = 0x8f9a9e, REJA = 0xc4c9c5;

  // ---------- lower two storeys ----------
  caja(0, 17.5, 0, 6, 0.25, 2, 'liso', CREMA);
  caja(0.35, 17.4, 0, 6, 2, 7, 'liso', CREMA);
  caja(0.7, 17.3, 0, 6, 7, 14, 'liso', CREMA);
  caja(0, 17.5, 2.7, 4.05, 0, 0.3, 'liso', CREMA);
  caja(0, 17.5, 5.55, 6, 0, 0.3, 'liso', CREMA);
  caja(0, 0.15, 0, 2.7, 0, 0.3, 'liso', CREMA);
  caja(17.3, 17.5, 0, 2.7, 0, 0.3, 'liso', CREMA);
  caja(0, 0.15, 4.05, 5.55, 0, 0.3, 'liso', CREMA);
  caja(17.3, 17.5, 4.05, 5.55, 0, 0.3, 'liso', CREMA);

  // ---------- garage gates ----------
  const puertas = [[0.15, 5.55], [5.6, 11.8], [11.85, 17.3]];
  pano('frente', 0.15, 17.3, 0, 2.7, 0.24, 'liso', NEGRO);
  for (const [a, b] of puertas) {
    caja(a, b, 2.42, 2.7, 0.12, 0.26, 'metal', VERDE);
    caja(a, b, 0, 0.12, 0.12, 0.26, 'metal', VERDE);
    caja(a, b, 0.72, 0.84, 0.12, 0.26, 'metal', VERDE);
    caja(a, a + 0.12, 0, 2.7, 0.1, 0.26, 'metal', VERDE);
    caja(b - 0.12, b, 0, 2.7, 0.1, 0.26, 'metal', VERDE);
    const m = (a + b) / 2;
    caja(m - 0.06, m + 0.06, 0, 2.7, 0.11, 0.26, 'metal', VERDE);
    const n = Math.round((b - a - 0.24) / 0.2);
    const d = (b - a - 0.24) / n;
    for (let i = 0; i < n; i++) {
      const x = a + 0.12 + i * d;
      caja(x + 0.05, x + d - 0.05, 0.84, 2.42, 0.18, 0.25, 'liso', i % 3 === 0 ? 0x4a5148 : 0x3a423b);
    }
    rejilla(a + 0.14, b - 0.14, 0.14, 0.71, 8, 1, (x0, x1, y0, y1) => {
      caja(x0, x1, y0, y1, 0.17, 0.25, 'metal', VERDE2);
    }, { margenX: 0.05, margenY: 0.05 });
  }
  pano('frente', 2.72, 2.8, 0.84, 2.42, 0.1, 'liso', 0x9a9c8c);
  pano('frente', 8.85, 8.93, 0.84, 2.42, 0.1, 'liso', 0x9a9c8c);
  pano('frente', 14.6, 14.68, 0.84, 2.42, 0.1, 'liso', 0x9a9c8c);

  // ---------- first floor continuous window strip ----------
  pano('frente', 0.15, 17.3, 4.05, 5.55, 0.24, 'liso', VERDE);
  const reja = (a0, a1, y0, y1, p, paso, filas) => {
    const n = Math.round((a1 - a0) / paso);
    for (let i = 1; i < n; i++) {
      const x = a0 + (a1 - a0) * i / n;
      pano('frente', x - 0.009, x + 0.009, y0, y1, p, 'liso', REJA);
    }
    for (let j = 1; j < filas; j++) {
      const y = y0 + (y1 - y0) * j / filas;
      pano('frente', a0, a1, y - 0.009, y + 0.009, p, 'liso', REJA);
    }
  };
  const celosia = (a0, a1, y0, y1, p) =>
    ventana('frente', a0, a1, y0, y1, p, { vidrio: VIDC, marco: VERDE, grosor: 0.06, nx: 2, ny: 5 });
  const grupos = [[0.18, 3.85, VIDC], [4.9, 8.1, VIDC], [9.1, 12.3, VID], [13.3, 17.27, 0x4a3c3a]];
  grupos.forEach(([a, b, v], k) => {
    celosia(a, a + 0.5, 4.08, 5.52, 0.2);
    celosia(b - 0.5, b, 4.08, 5.52, 0.2);
    ventana('frente', a + 0.5, b - 0.5, 4.08, 5.52, 0.2, { vidrio: v, marco: VERDE, nx: 2, ny: 1 });
    reja(a + 0.58, b - 0.58, 4.15, 5.45, 0.17, k === 0 ? 0.17 : 0.28, k === 0 ? 3 : 2);
  });
  for (const [a, b] of [[3.87, 4.88], [8.12, 9.08], [12.32, 13.28]]) {
    caja(a, b, 4.06, 5.54, 0.12, 0.26, 'liso', VERDE);
    rejilla(a, b, 4.06, 5.54, 2, 3, (x0, x1, y0, y1) => {
      caja(x0, x1, y0, y1, 0.08, 0.13, 'liso', VERDE2);
    }, { margenX: 0.06, margenY: 0.06 });
  }

  // ---------- lettering ----------
  aviso('frente', 8.2, 9.05, 3.76, 3.94, -0.02, 'EDIFICIO', { fondo: CREMA, tinta: 0x2a221a });
  aviso('frente', 8.2, 10.1, 3.28, 3.6, -0.02, 'MARTHA LUCIA', { fondo: CREMA, tinta: 0x2a221a });
  aviso('frente', 8.8, 10.1, 2.82, 3.02, -0.02, 'DIAG 127A No 25 05', { fondo: CREMA, tinta: 0x2a221a });
  aviso('frente', 0.2, 0.7, 3.65, 3.95, -0.02, 'DG 127A', { fondo: 0x1d5b4c, tinta: 0xffffff });

  // ---------- upper floor volumes ----------
  caja(4.4, 13.1, 5.95, 8.9, 0, 14, 'liso', CREMA);
  caja(4.5, 8.8, 5.75, 8.9, -0.65, 0.05, 'liso', CREMA);
  caja(0.9, 4.45, 5.95, 8.5, 2.2, 12, 'liso', CREMA);

  // projecting left window
  ventana('frente', 4.62, 8.6, 6.9, 8.3, -0.65, { vidrio: VIDC, marco: VERDE, grosor: 0.09, nx: 2, ny: 1 });
  reja(4.75, 8.47, 7, 8.2, -0.69, 0.2, 6);
  // right window with lattice ends
  pano('frente', 9.1, 12.85, 6.75, 8.15, -0.01, 'liso', VERDE);
  celosia(9.12, 9.62, 6.77, 8.13, -0.02);
  celosia(12.33, 12.83, 6.77, 8.13, -0.02);
  ventana('frente', 9.62, 12.33, 6.77, 8.13, -0.02, { vidrio: VIDC, marco: VERDE, nx: 2, ny: 1 });
  reja(9.72, 12.23, 6.85, 8.05, -0.06, 0.2, 6);
  // set-back left window
  ventana('frente', 1.3, 3.55, 7, 8.15, 2.2, { vidrio: VIDC, marco: VERDE, nx: 2, ny: 1 });
  celosia(3.55, 4.1, 7, 8.15, 2.2);

  // ---------- eaves ----------
  caja(3.9, 13.7, 8.78, 9.03, -0.75, 14.6, 'liso', CREMA2);
  caja(3.9, 9.5, 8.78, 9.03, -1.3, -0.7, 'liso', CREMA2);
  caja(0.75, 4.4, 8.4, 8.6, 1.6, 12.4, 'liso', CREMA2);

  // ---------- main hipped tile roof ----------
  const YE = 9.05, YR = 10.5, XR = 8.8, Z1 = 4.1, Z2 = 9.8;
  const tri = (a, b, c, col) =>
    cuad(a, b, c, [(a[0] + c[0]) / 2, (a[1] + c[1]) / 2, (a[2] + c[2]) / 2], 'liso', col);
  const A = [XR, YR, Z1], B = [XR, YR, Z2];
  tri([3.9, YE, -1.3], [9.5, YE, -1.3], A, TEJA);
  tri([9.5, YE, -1.3], [9.5, YE, -0.75], A, TEJA);
  tri([9.5, YE, -0.75], [13.7, YE, -0.75], A, TEJA);
  tri([13.7, YE, 14.6], [3.9, YE, 14.6], B, TEJA);
  cuad([3.9, YE, -1.3], [3.9, YE, 14.6], B, A, 'liso', TEJA);
  cuad([13.7, YE, -0.75], [13.7, YE, 14.6], B, A, 'liso', TEJA);
  const color = i => (i % 5 === 2 ? TEJA3 : i % 3 === 0 ? 0xa9684a : TEJA2);

  // front tile ribs and barrel ends
  const costilla = (x, ze, t, i) => {
    caja(x - 0.07, x + 0.07, 9, 9.12, ze - 0.05, ze + 0.12, 'liso', color(i));
    if (t > 0.04) {
      inclinado(x - 0.06, x + 0.06, YE + 0.05, ze, YE + 0.05 + (YR - YE) * t, ze + (Z1 - ze) * t, 'liso', color(i));
    }
  };
  for (let i = 0; i < 23; i++) {
    const x = 4.0 + i * 0.24;
    const t = x < XR ? (x - 3.9) / 4.9 : (9.5 - x) / 0.7;
    costilla(x, -1.3, Math.max(0, Math.min(0.97, t)), i);
  }
  for (let i = 0; i < 17; i++) {
    const x = 9.65 + i * 0.245;
    costilla(x, -0.75, Math.max(0, (13.7 - x) / 4.9), i);
  }
  // side tile ribs
  for (const [xe, z0] of [[3.9, -1.3], [13.7, -0.75]]) {
    const n = Math.floor((14.6 - z0) / 0.3);
    const s = xe < XR ? -1 : 1;
    for (let i = 0; i < n; i++) {
      const z = z0 + 0.15 + i * 0.3;
      const t = Math.min(1, z < Z1 ? (z - z0) / (Z1 - z0) : z > Z2 ? (14.6 - z) / (14.6 - Z2) : 1);
      const x2 = xe + (XR - xe) * t, y2 = YE + 0.05 + (YR - YE) * t;
      cuad([xe, YE + 0.05, z - 0.07], [xe, YE + 0.05, z + 0.07], [x2, y2, z + 0.07], [x2, y2, z - 0.07], 'liso', color(i));
      caja(Math.min(xe, xe + s * 0.05), Math.max(xe, xe + s * 0.05), 9, 9.12, z - 0.07, z + 0.07, 'liso', color(i));
    }
  }
  caja(XR - 0.1, XR + 0.1, YR - 0.08, YR + 0.08, Z1, Z2, 'liso', TEJA3);

  // ---------- left set-back roof ----------
  inclinado(0.75, 4.45, 8.62, 1.6, 9.3, 4.5, 'liso', TEJA);
  cuad([0.75, 9.3, 4.5], [4.45, 9.3, 4.5], [4.45, 8.62, 12.4], [0.75, 8.62, 12.4], 'liso', TEJA);
  tri([0.9, 8.58, 1.6], [0.9, 8.58, 12.4], [0.9, 9.28, 4.5], CREMA);
  for (let i = 0; i < 13; i++) {
    const x = 0.85 + i * 0.25;
    inclinado(x - 0.06, x + 0.06, 8.67, 1.6, 9.35, 4.5, 'liso', color(i));
    caja(x - 0.07, x + 0.07, 8.55, 8.69, 1.55, 1.7, 'liso', color(i));
  }

  // ---------- low tiled roofs over the first floor ----------
  const faldon = (x0, x1, zt, yt) => {
    caja(x0, x1, 5.88, 6.03, -0.45, 0.3, 'liso', CREMA2);
    inclinado(x0, x1, 6.05, -0.5, yt, zt, 'liso', TEJA);
    caja(x0, x1, 5.95, yt - 0.02, zt - 0.08, zt, 'liso', CREMA);
    const n = Math.floor((x1 - x0) / 0.24), d = (x1 - x0) / n;
    for (let i = 0; i < n; i++) {
      const x = x0 + (i + 0.5) * d;
      inclinado(x - 0.06, x + 0.06, 6.11, -0.5, yt + 0.06, zt, 'liso', color(i));
      caja(x - 0.07, x + 0.07, 5.99, 6.13, -0.55, -0.38, 'liso', color(i));
    }
  };
  faldon(0.05, 4.48, 2.2, 6.9);
  faldon(13.1, 17.45, 2.4, 6.95);
  tri([0.1, 6, -0.45], [0.1, 6, 2.2], [0.1, 6.88, 2.2], CREMA);
  tri([17.42, 6, -0.45], [17.42, 6, 2.4], [17.42, 6.93, 2.4], CREMA);
  // terrace behind the right low roof
  techo(13.1, 17.3, 2.4, 14, 6.02, 'concreto', 0x9b8f7e);
  caja(17.15, 17.3, 6, 6.6, 2.4, 14, 'liso', BLANCO);
  caja(13.1, 17.3, 6, 6.6, 13.85, 14, 'liso', CREMA);

  // ---------- chimney, dish and antennas ----------
  caja(7.45, 8.5, 9.2, 11.15, 1.8, 2.7, 'liso', CREMA2);
  caja(7.37, 8.58, 11.15, 11.27, 1.72, 2.78, 'liso', TEJA3);
  for (let i = 0; i < 5; i++) {
    caja(7.42 + i * 0.24, 7.57 + i * 0.24, 11.27, 11.35, 1.72, 2.78, 'liso', color(i));
  }
  for (const z of [2.0, 2.32]) {
    pano('der', z, z + 0.2, 10.5, 10.88, 8.51, 'liso', 0x2a211a);
    pano('der', z + 0.04, z + 0.16, 10.88, 10.94, 8.51, 'liso', 0x2a211a);
  }
  caja(8.48, 8.75, 10.2, 10.25, 2.0, 2.05, 'metal', 0x4b4d4e);
  cuad([8.5, 10.1, 1.98], [8.62, 10, 1.98], [8.88, 10, 1.98], [9, 10.1, 1.98], 'metal', 0x5b5f61);
  cuad([8.5, 10.1, 1.98], [9, 10.1, 1.98], [9, 10.4, 1.98], [8.5, 10.4, 1.98], 'metal', 0x5b5f61);
  cuad([8.5, 10.4, 1.98], [9, 10.4, 1.98], [8.88, 10.5, 1.98], [8.62, 10.5, 1.98], 'metal', 0x5b5f61);
  caja(8.33, 8.38, 11.2, 14.25, 2.2, 2.25, 'metal', 0x55585a);
  caja(8.2, 9.4, 14.1, 14.13, 2.21, 2.24, 'metal', 0x55585a);
  cuad([8.35, 14.13, 2.22], [8.35, 14.1, 2.22], [8.85, 13.75, 2.22], [8.85, 13.78, 2.22], 'metal', 0x55585a);
  for (const x of [8.6, 8.9, 9.2]) caja(x, x + 0.025, 14.1, 14.125, 1.95, 2.5, 'metal', 0x55585a);
  // secondary low roof stack
  caja(5.2, 5.9, 9.2, 10.1, 5, 5.7, 'ladrillo', 0xa5633f);

  // ---------- side windows ----------
  for (const z of [5.2, 8.2, 11.2]) {
    ventana('der', z, z + 1.2, 7.1, 8.2, 13.1, { vidrio: VID, marco: VERDE, nx: 2, ny: 1 });
  }
  ventana('izq', 5, 6.4, 7, 8.1, 0.9, { vidrio: VID, marco: VERDE, nx: 2, ny: 1 });
  ventana('izq', 8.6, 10, 7, 8.1, 0.9, { vidrio: VID, marco: VERDE, nx: 2, ny: 1 });
  ventana('izq', 8.2, 9.6, 4.1, 5.4, 0.7, { vidrio: VID, marco: VERDE, nx: 2, ny: 1 });
  ventana('izq', 11, 12.4, 4.1, 5.4, 0.7, { vidrio: VID, marco: VERDE, nx: 2, ny: 1 });

  // ---------- rear facade ----------
  for (const x of [1.6, 5.4, 9.4, 13.4]) {
    ventana('fondo', x, x + 2.5, 4.1, 5.4, 14, { vidrio: VID, marco: VERDE, nx: 3, ny: 1 });
    ventana('fondo', x, x + 2.5, 0.9, 2.3, 14, { vidrio: VID, marco: VERDE, nx: 3, ny: 1 });
  }
  ventana('fondo', 5.2, 8.2, 6.95, 8.2, 14, { vidrio: VID, marco: VERDE, nx: 3, ny: 1 });
  ventana('fondo', 9.4, 12.4, 6.95, 8.2, 14, { vidrio: VID, marco: VERDE, nx: 3, ny: 1 });
  pano('fondo', 8.1, 9, 0, 2.2, 14.02, 'metal', VERDE);

  // ---------- rear patio walls ----------
  caja(0, 0.75, 0, 2.5, 13.3, 13.45, 'ladrillo', 0xa5633f);
  caja(0, 0.15, 0, 2.5, 13.4, 19.8, 'ladrillo', 0xa5633f);
  caja(17.15, 17.3, 0, 2.5, 13.9, 19.8, 'ladrillo', 0xa5633f);
  caja(0.1, 17.2, 0, 2.5, 19.65, 19.8, 'ladrillo', 0xa5633f);
}
