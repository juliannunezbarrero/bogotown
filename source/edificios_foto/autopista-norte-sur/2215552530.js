export const medidas = { ancho: 30.8, fondo: 49.1, alto: 17.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x24262a, OSCURO = 0x2e3135, PANEL = 0x34373c, JUNTA = 0x1b1d20;
  const GRIS = 0x5a5d61, CLARO = 0xb4b6b6, LADR = 0x9a5236, VID = 0x5f7480, VIDOSC = 0x35424b;
  const MARCO = 0x23262a, SUELO = 0x77777a, BLANCO = 0xf0f0f0;
  const Y1 = 3.7, Y2 = 4.1, YF = 8.7, YT = 12.3, YC = 12.6;

  // ---------- Ground floor ----------
  caja(1.7, 30.2, 0, Y1, 1.4, 34, 'liso', OSCURO);
  caja(3.9, 30.2, 0, Y1, 34, 48.2, 'liso', OSCURO);
  // first floor slab / dark band
  caja(1.4, 30.5, Y1, Y2, 0.9, 34, 'liso', NEGRO);
  caja(3.75, 30.5, Y1, Y2, 34, 48.35, 'liso', NEGRO);
  cuad([1.4, Y1, 0.9], [30.5, Y1, 0.9], [30.5, Y1, 48.35], [1.4, Y1, 34], 'liso', OSCURO);
  pano('frente', 1.4, 30.5, 4.02, 4.1, 0.88, 'metal', GRIS);
  pano('izq', 0.9, 34, 4.02, 4.1, 1.38, 'metal', GRIS);
  pano('der', 0.9, 48.3, 4.02, 4.1, 30.52, 'metal', GRIS);

  // ---------- Upper showroom volumes ----------
  caja(1.7, 13, Y2, YF, 1.2, 22, 'liso', OSCURO);
  caja(2.7, 13, Y2, YF, 22, 23.6, 'liso', JUNTA);
  caja(1.7, 13, Y2, YF, 23.6, 34, 'liso', OSCURO);
  caja(13, 26.7, Y2, YF, 3.8, 24, 'liso', OSCURO);
  caja(26.7, 29.9, Y2, YF, 3.8, 6.4, 'liso', OSCURO);
  caja(13, 30.2, Y2, YF, 24, 48.2, 'liso', OSCURO);
  caja(3.9, 13, Y2, YF, 34, 48.2, 'liso', OSCURO);

  // ---------- Deep roof fascia ----------
  caja(1.3, 30.7, YF, YT, 0.3, 34, 'liso', PANEL);
  caja(3.7, 30.7, YF, YT, 34, 48.4, 'liso', PANEL);
  cuad([1.3, YF, 0.3], [30.7, YF, 0.3], [30.7, YF, 34], [1.3, YF, 34], 'liso', 0x3a3c3f);
  cuad([3.7, YF, 34], [30.7, YF, 34], [30.7, YF, 48.4], [3.7, YF, 48.4], 'liso', 0x3a3c3f);
  // lighter metal cladding on the side fascias
  pano('izq', 0.35, 34, YF + 0.35, YT, 1.28, 'metal', GRIS);
  pano('izq', 34, 48.4, YF + 0.35, YT, 3.68, 'metal', GRIS);
  pano('der', 0.35, 48.4, YF + 1.5, YT, 30.72, 'metal', 0x6d6b68);
  pano('der', 0.35, 48.4, YF + 0.35, YF + 1.4, 30.72, 'liso', 0x474a4d);
  // panel joints
  for (let i = 1; i < 12; i++) {
    const x = 1.3 + i * 2.45;
    pano('frente', x - 0.02, x + 0.02, YF, YT, 0.285, 'liso', JUNTA);
  }
  pano('frente', 1.3, 30.7, 10.48, 10.51, 0.285, 'liso', JUNTA);
  for (let i = 1; i < 20; i++) {
    const z = 0.3 + i * 2.405;
    pano('der', z - 0.025, z + 0.025, YF + 0.35, YT, 30.74, 'liso', 0x3b3c3e);
    const px = z < 34 ? 1.26 : 3.66;
    pano('izq', z - 0.025, z + 0.025, YF + 0.35, YT, px, 'liso', 0x3b3c3e);
  }
  // light cornice / parapet
  caja(1.1, 30.8, YT, YC, 0.1, 0.7, 'metal', CLARO);
  caja(1.1, 1.7, YT, YC, 0.7, 34, 'metal', CLARO);
  caja(30.2, 30.8, YT, YC, 0.7, 48.5, 'metal', CLARO);
  caja(1.1, 4.1, YT, YC, 33.6, 34.2, 'metal', CLARO);
  caja(3.5, 4.1, YT, YC, 34.2, 48.5, 'metal', CLARO);
  caja(4.1, 30.2, YT, YC, 47.9, 48.5, 'metal', CLARO);
  cuad([1.1, YT, 0.1], [30.8, YT, 0.1], [30.8, YT, 0.7], [1.1, YT, 0.7], 'metal', GRIS);
  techo(1.7, 30.2, 0.7, 33.6, YT + 0.03, 'concreto', SUELO);
  techo(4.1, 30.2, 33.6, 47.9, YT + 0.03, 'concreto', SUELO);

  // ---------- Set-back penthouse: brick band, dark band, cornice ----------
  caja(4.5, 20.5, YT, 14.3, 5, 23, 'ladrillo', LADR);
  caja(4.4, 20.6, 14.3, 15.6, 4.9, 23.1, 'liso', PANEL);
  caja(4.1, 20.9, 15.6, 15.9, 4.6, 23.4, 'metal', CLARO);
  cuad([4.1, 15.6, 4.6], [20.9, 15.6, 4.6], [20.9, 15.6, 23.4], [4.1, 15.6, 23.4], 'metal', GRIS);
  techo(4.5, 20.5, 5, 23, 15.92, 'concreto', SUELO);
  for (let i = 1; i < 7; i++) {
    const x = 4.4 + i * 2.31;
    pano('frente', x - 0.02, x + 0.02, 14.3, 15.6, 4.88, 'liso', JUNTA);
  }
  ventana('fondo', 7, 10, 12.9, 14.1, 23, {vidrio: VID, marco: MARCO, nx: 3});
  caja(15, 16, YT, 14.25, 23, 23.06, 'metal', GRIS);
  caja(8, 12, 15.9, 17.3, 8.5, 12.5, 'liso', OSCURO);
  for (let k = 0; k < 4; k++) pano('frente', 8.2, 11.8, 16.15 + k * 0.28, 16.23 + k * 0.28, 8.48, 'metal', GRIS);

  // rooftop equipment
  for (let i = 0; i < 3; i++) {
    caja(8 + i * 5, 10.6 + i * 5, YT, 13.5, 30, 32, 'metal', 0x9a9d9e);
    techo(8.4 + i * 5, 10.2 + i * 5, 30.3, 31.7, 13.52, 'metal', 0x4a4d50);
  }
  for (let i = 0; i < 3; i++) {
    caja(9, 25, YT, 12.6, 36 + i * 3.6, 37.6 + i * 3.6, 'metal', GRIS);
    techo(9.15, 24.85, 36.15 + i * 3.6, 37.45 + i * 3.6, 12.62, 'vidrio', VID);
  }

  // ---------- Main facade: left glass showroom ----------
  ventana('frente', 1.8, 12.9, 4.2, 8.6, 1.2, {vidrio: VID, marco: MARCO, nx: 5, ny: 3, grosor: 0.09});
  // recessed right half with terrace
  rejilla(13.1, 29.8, 4.15, 8.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 3.8, {vidrio: VID, marco: MARCO, nx: 2, ny: 3, grosor: 0.08});
  }, {margenX: 0.1, margenY: 0});
  ventana('der', 1.35, 3.7, 4.2, 8.6, 13, {vidrio: VID, marco: MARCO, nx: 1, ny: 3});
  for (const x of [17.2, 21.4, 25.6, 29.8]) caja(x - 0.17, x + 0.17, Y2, YF, 1.2, 1.54, 'metal', NEGRO);
  baranda('frente', 13.05, 30.4, Y2, 1.05, {alto: 1.05, color: 0x8f9699, vidrio: 0x9fb2b8});
  baranda('der', 1.05, 3.8, Y2, 30.4, {alto: 1.05, color: 0x8f9699, vidrio: 0x9fb2b8});

  // ground floor front
  rejilla(1.9, 13, 0.25, 3.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.4, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 2});
  }, {margenX: 0.12, margenY: 0});
  // entrance
  caja(13.5, 18.5, 2.95, 3.2, 0.5, 1.4, 'metal', NEGRO);
  ventana('frente', 13.7, 18.3, 0.05, 2.9, 1.4, {vidrio: VID, marco: 0x8a8d90, nx: 4, ny: 1, saliente: 0.1});
  for (const x of [15.85, 16.12]) caja(x, x + 0.04, 0.9, 1.9, 1.22, 1.4, 'metal', CLARO);
  rejilla(18.8, 30.1, 0.25, 3.5, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 1.4, {vidrio: VIDOSC, marco: MARCO, nx: 2, ny: 2});
  }, {margenX: 0.12, margenY: 0});

  // ---------- Signs ----------
  aviso('frente', 5.2, 9.7, 9.7, 11.3, 0.26, 'mazda', {fondo: PANEL, tinta: BLANCO});
  aviso('frente', 25.7, 29.4, 9.85, 10.95, 0.26, 'Alciautos', {fondo: PANEL, tinta: BLANCO});
  // Mazda emblem: oval ring with wings
  const cx = 3.9, cy = 10.5, zl = 0.25, N = 24;
  for (let i = 0; i < N; i++) {
    const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2;
    const p = (t, rx, ry) => [cx + Math.cos(t) * rx, cy + Math.sin(t) * ry, zl];
    cuad(p(a, 1.02, 0.82), p(b, 1.02, 0.82), p(b, 0.88, 0.69), p(a, 0.88, 0.69), 'metal', 0xe4e6e8);
  }
  for (const s of [-1, 1]) {
    cuad([cx, cy - 0.28, zl], [cx, cy - 0.06, zl], [cx + s * 0.5, cy + 0.36, zl], [cx + s * 0.5, cy + 0.14, zl], 'metal', 0xe4e6e8);
    cuad([cx + s * 0.5, cy + 0.14, zl], [cx + s * 0.5, cy + 0.36, zl], [cx + s * 0.84, cy + 0.3, zl], [cx + s * 0.9, cy + 0.14, zl], 'metal', 0xe4e6e8);
  }
  aviso('izq', 42, 46.5, 9.8, 11.3, 3.64, 'Alciautos', {fondo: PANEL, tinta: BLANCO});
  aviso('izq', 15.5, 20.5, 3.05, 3.65, 1.66, 'Alciautos', {fondo: NEGRO, tinta: BLANCO});

  // ---------- Left side: long curtain wall ----------
  rejilla(1.3, 21.9, 4.2, 8.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 1.7, {vidrio: VID, marco: MARCO, nx: 2, ny: 3, grosor: 0.09});
  }, {margenX: 0.03, margenY: 0});
  rejilla(23.7, 33.9, 4.2, 8.6, 2, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 1.7, {vidrio: VID, marco: MARCO, nx: 2, ny: 3, grosor: 0.09});
  }, {margenX: 0.03, margenY: 0});
  rejilla(34.2, 48, 4.2, 8.6, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 3.9, {vidrio: VID, marco: MARCO, nx: 2, ny: 3, grosor: 0.09});
  }, {margenX: 0.03, margenY: 0});
  rejilla(1.6, 33.8, 0.3, 2.95, 7, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 1.7, {vidrio: VIDOSC, marco: MARCO, nx: 2});
  }, {margenX: 0.2, margenY: 0});
  rejilla(34.2, 48, 0.3, 2.95, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 3.9, {vidrio: VIDOSC, marco: MARCO, nx: 2});
  }, {margenX: 0.2, margenY: 0});

  // ---------- Right side: glazed corner, deep terrace, rear curtain wall ----------
  ventana('der', 3.9, 6.3, 4.2, 8.6, 29.9, {vidrio: VID, marco: MARCO, nx: 1, ny: 3});
  rejilla(6.5, 23.9, 4.15, 8.6, 4, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 26.7, {vidrio: VID, marco: MARCO, nx: 2, ny: 3});
  }, {margenX: 0.15, margenY: 0});
  ventana('frente', 26.9, 30.1, 4.2, 8.6, 24, {vidrio: VID, marco: MARCO, nx: 2, ny: 3});
  for (const z of [10.8, 15.2, 19.6]) caja(29.7, 30.05, Y2, YF, z - 0.18, z + 0.18, 'metal', NEGRO);
  baranda('der', 6.4, 24, Y2, 30.4, {alto: 1.05, color: 0x8f9699, vidrio: 0x9fb2b8});
  rejilla(24.1, 48.1, 4.2, 8.6, 5, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 30.2, {vidrio: VID, marco: MARCO, nx: 3, ny: 4, grosor: 0.08});
  }, {margenX: 0.05, margenY: 0});
  rejilla(1.6, 36, 0.3, 3.4, 8, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 30.2, {vidrio: VIDOSC, marco: MARCO, nx: 2});
  }, {margenX: 0.15, margenY: 0});
  // workshop gates
  for (const z of [37, 42.6]) {
    caja(30.2, 30.27, 0, 3.4, z, z + 4.8, 'metal', GRIS);
    for (let k = 1; k < 8; k++) pano('der', z, z + 4.8, k * 0.42, k * 0.42 + 0.04, 30.29, 'liso', JUNTA);
  }

  // ---------- Back: plain wall with high windows ----------
  pano('fondo', 3.95, 30.15, 0, Y1, 48.22, 'concreto', 0x77756f);
  pano('fondo', 3.95, 30.15, Y2, YF, 48.22, 'concreto', 0x77756f);
  rejilla(4.5, 29.6, 6.2, 8.1, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 48.23, {vidrio: VID, marco: MARCO, nx: 3});
  }, {margenX: 0.5, margenY: 0});
  caja(6, 10.5, 0, 3.3, 48.2, 48.3, 'metal', GRIS);
  caja(14, 15.1, 0, 2.3, 48.2, 48.3, 'metal', OSCURO);
}
