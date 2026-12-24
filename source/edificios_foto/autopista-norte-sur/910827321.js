export const medidas = { ancho: 13.9, fondo: 30.1, alto: 9.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dad6, GRIS = 0x8b8d8b, OSCURO = 0x2b2a2c, ACERO = 0x9a9c98;
  const LAMA = 0x77756d, PIEDRA = 0x8d877b, VID = 0x5f7078, VIDP = 0x75868a;
  const X0 = 3.5, X1 = 13.9, ZF = 5, ZB = 21, YR = 8;

  // ---------- main volume ----------
  caja(X0, X1, 0, YR, ZF, ZB, 'liso', GRIS);
  techo(X0 + 0.1, X1 - 0.1, ZF + 0.1, ZB - 0.1, YR + 0.02, 'metal', 0x85888a);
  for (let i = 0; i < 7; i++) {
    caja(X0 + 0.3, X1 - 0.3, YR, YR + 0.1, 6.6 + i * 2.1, 6.72 + i * 2.1, 'metal', 0x9b9e9f);
  }

  // ---------- rear white volume ----------
  caja(2.6, 13.85, 0, 7.7, ZB, 29.95, 'liso', BLANCO);
  techo(2.8, 13.65, ZB + 0.2, 29.75, 7.72, 'concreto', 0x858783);
  caja(2.6, 2.8, 7.7, 7.95, ZB, 29.95, 'liso', BLANCO);
  caja(13.65, 13.85, 7.7, 7.95, ZB, 29.95, 'liso', BLANCO);
  caja(2.8, 13.65, 7.7, 7.95, 29.75, 29.95, 'liso', BLANCO);
  for (let i = 0; i < 3; i++) {
    const z = 21.7 + i * 2.75;
    ventana('izq', z, z + 2.1, 4.6, 6.6, 2.6, {vidrio: VID, marco: 0x4a4c4e, nx: 3, ny: 1});
    ventana('izq', z, z + 2.1, 1.0, 2.9, 2.6, {vidrio: VID, marco: 0x4a4c4e, nx: 3, ny: 1});
  }
  rejilla(3.1, 13.4, 0.9, 7.3, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 29.95, {vidrio: VID, marco: 0x4a4c4e, nx: 2, ny: 1});
  }, {margenX: 0.4, margenY: 0.6});

  // ---------- front of the main volume ----------
  caja(X0 - 0.05, 3.95, 0, 7.05, ZF - 0.1, ZF + 0.35, 'liso', BLANCO);
  caja(13.4, X1, 0, 9.3, ZF - 0.1, ZF + 0.35, 'liso', BLANCO);
  ventana('frente', 3.95, 8.55, 4.05, 7.0, ZF, {vidrio: VID, marco: 0x6d7274, grosor: 0.05, nx: 2, ny: 1});
  ventana('frente', 8.75, 13.4, 4.05, 7.0, ZF, {vidrio: VID, marco: 0x6d7274, grosor: 0.05, nx: 2, ny: 1});
  caja(8.55, 8.75, 3.9, 7.05, ZF - 0.1, ZF, 'liso', BLANCO);
  cuad([8.7, 5.95, 4.91], [8.8, 5.95, 4.91], [9.48, 4.05, 4.91], [9.36, 4.05, 4.91], 'liso', BLANCO);
  // ground floor glazing behind the terrace
  ventana('frente', 3.95, 7.0, 0.3, 3.45, ZF, {vidrio: 0x47545a, marco: 0x55585a, nx: 2, ny: 1});
  ventana('frente', 7.0, 9.4, 0.3, 3.45, ZF, {vidrio: 0x3f4b50, marco: OSCURO, nx: 2, ny: 1});
  ventana('frente', 9.4, 13.4, 0.3, 3.45, ZF, {vidrio: 0x47545a, marco: 0x55585a, nx: 3, ny: 1});
  pano('frente', 13.48, 13.82, 0.7, 2.9, ZF - 0.12, 'liso', 0x9b7434);

  // ---------- left side of the main volume ----------
  const ejes = [5, 10.33, 15.66, 21];
  for (let i = 0; i < 3; i++) {
    const a = ejes[i] + (i === 0 ? 0.35 : 0.12), b = ejes[i + 1] - (i === 2 ? 0.3 : 0.12);
    ventana('izq', a, b, 4.05, 7.0, X0, {vidrio: VID, marco: 0x6d7274, grosor: 0.05, nx: 2, ny: 1});
    ventana('izq', a, b, 0.3, 3.45, X0, {vidrio: 0x4d5a60, marco: 0x55585a, nx: 3, ny: 1});
    if (i > 0) caja(X0 - 0.1, X0, 0, 7.05, ejes[i] - 0.12, ejes[i] + 0.12, 'liso', BLANCO);
  }
  caja(X0 - 0.1, X0, 0, 7.05, 20.7, 21, 'liso', BLANCO);

  // ---------- louvred crown ----------
  const LX = 3.2, LZ = 4.7, LY = 7.0, N = 17, paso = 0.137;
  // dark backing on the lower half
  pano('frente', X0, 13.4, 7.05, YR, ZF - 0.02, 'liso', 0x4a4a48);
  pano('izq', ZF, ZB, 7.05, YR, X0 - 0.02, 'liso', 0x4a4a48);
  for (let i = 0; i < N; i++) {
    const y = LY + i * paso;
    caja(LX, X1, y, y + 0.065, LZ, LZ + 0.09, 'metal', LAMA);
    caja(LX, LX + 0.09, y, y + 0.065, LZ + 0.09, ZB, 'metal', LAMA);
  }
  caja(LX, X1, 9.25, 9.35, LZ, LZ + 0.22, 'metal', 0x66645e);
  caja(LX, LX + 0.22, 9.25, 9.35, LZ + 0.22, ZB, 'metal', 0x66645e);
  // front uprights and brackets
  const vx = [3.24, 4.75, 7.25, 9.75, 12.25, 13.78];
  for (const x of vx) {
    caja(x, x + 0.07, LY - 0.03, 9.3, LZ - 0.03, LZ + 0.16, 'metal', ACERO);
    caja(x, x + 0.07, 7.1, 7.2, LZ + 0.1, ZF + 0.02, 'metal', ACERO);
    caja(x, x + 0.07, 7.8, 7.9, LZ + 0.1, ZF + 0.02, 'metal', ACERO);
  }
  // side uprights and brackets
  for (let i = 0; i < 8; i++) {
    const z = 5.4 + i * 2.2;
    caja(LX - 0.03, LX + 0.16, LY - 0.03, 9.3, z, z + 0.07, 'metal', ACERO);
    caja(LX + 0.1, X0 + 0.02, 7.1, 7.2, z, z + 0.07, 'metal', ACERO);
    caja(LX + 0.1, X0 + 0.02, 7.8, 7.9, z, z + 0.07, 'metal', ACERO);
  }
  // zigzag truss visible behind the slats
  const M = 8, dx = (13.7 - 3.5) / M;
  for (let i = 0; i < M; i++) {
    const a = 3.5 + i * dx, b = a + dx;
    const ya = i % 2 ? 7.9 : 9.27, yb = i % 2 ? 9.27 : 7.9;
    cuad([a, ya, 4.87], [a + 0.09, ya, 4.87], [b + 0.09, yb, 4.87], [b, yb, 4.87], 'metal', 0x8a8b88);
  }
  const MS = 12, dz = (20.8 - 5) / MS;
  for (let i = 0; i < MS; i++) {
    const a = 5 + i * dz, b = a + dz;
    const ya = i % 2 ? 7.9 : 9.27, yb = i % 2 ? 9.27 : 7.9;
    cuad([3.37, ya, a], [3.37, ya, a + 0.09], [3.37, yb, b + 0.09], [3.37, yb, b], 'metal', 0x8a8b88);
  }

  // ---------- glazed terrace: floor and stone plinth ----------
  const ZT = 18.3, GX = 0.2, GXR = 13.7, GZ = 0.1;
  caja(0.3, 13.6, 0, 0.3, 0.3, ZF, 'concreto', 0x6f706d);
  caja(0.3, X0, 0, 0.3, ZF, ZT, 'concreto', 0x6f706d);
  caja(0.05, 13.85, 0, 0.6, 0, 0.3, 'concreto', PIEDRA);
  caja(0.05, 0.35, 0, 0.6, 0.3, ZT, 'concreto', PIEDRA);
  caja(13.55, 13.85, 0, 0.6, 0.3, ZF, 'concreto', PIEDRA);
  caja(0.35, X0, 0, 0.6, ZT - 0.25, ZT, 'concreto', PIEDRA);
  // stone course joint
  caja(0.04, 13.86, 0.29, 0.315, -0.01, 0.02, 'concreto', 0x68635a);
  caja(0.04, 0.07, 0.29, 0.315, 0.02, ZT, 'concreto', 0x68635a);

  // glass screens, 9 panels on the front
  const P = (GXR - GX) / 9;
  for (let i = 0; i < 9; i++) {
    const a = GX + i * P;
    pano('frente', a + 0.02, a + P - 0.02, 0.6, 2.92, GZ, 'vidrio', VIDP);
    pano('fondo', a + 0.02, a + P - 0.02, 0.6, 2.92, GZ + 0.02, 'vidrio', VIDP);
  }
  for (let i = 0; i <= 9; i++) {
    const x = GX + i * P;
    caja(x - 0.03, x + 0.03, 0.55, 2.98, GZ - 0.06, GZ + 0.05, 'metal', ACERO);
    if (i % 3 === 0) caja(x - 0.07, x + 0.07, 0.3, 3.55, GZ + 0.05, GZ + 0.2, 'metal', OSCURO);
  }
  // left side, 12 panels
  const Q = (ZT - 0.1 - GZ) / 12;
  for (let i = 0; i < 12; i++) {
    const a = GZ + i * Q;
    pano('izq', a + 0.02, a + Q - 0.02, 0.6, 2.92, GX, 'vidrio', VIDP);
    pano('der', a + 0.02, a + Q - 0.02, 0.6, 2.92, GX + 0.02, 'vidrio', VIDP);
  }
  for (let i = 1; i <= 12; i++) {
    const z = GZ + i * Q;
    caja(GX - 0.06, GX + 0.05, 0.55, 2.98, z - 0.03, z + 0.03, 'metal', ACERO);
    if (i % 3 === 0) caja(GX + 0.05, GX + 0.2, 0.3, 3.55, z - 0.07, z + 0.07, 'metal', OSCURO);
  }
  // right return, 3 panels
  const R = (ZF - 0.1 - GZ) / 3;
  for (let i = 0; i < 3; i++) {
    const a = GZ + i * R;
    pano('der', a + 0.02, a + R - 0.02, 0.6, 2.92, GXR, 'vidrio', VIDP);
    pano('izq', a + 0.02, a + R - 0.02, 0.6, 2.92, GXR - 0.02, 'vidrio', VIDP);
    if (i > 0) caja(GXR - 0.05, GXR + 0.06, 0.55, 2.98, a - 0.03, a + 0.03, 'metal', ACERO);
  }
  // rear closing of the side terrace
  pano('fondo', 0.25, X0, 0.6, 2.92, ZT - 0.1, 'vidrio', VIDP);

  // white dots printed on the glass
  const punto = (x, y) => {
    const r = 0.055, k = 0.023, z = GZ - 0.012, c = 0xe4e8e8;
    cuad([x - k, y + r, z], [x + k, y + r, z], [x + r, y + k, z], [x - r, y + k, z], 'liso', c);
    cuad([x - r, y + k, z], [x + r, y + k, z], [x + r, y - k, z], [x - r, y - k, z], 'liso', c);
    cuad([x - r, y - k, z], [x + r, y - k, z], [x + k, y - r, z], [x - k, y - r, z], 'liso', c);
  };
  const banda = (xa, n, filas) => {
    for (let i = 0; i < n; i++) for (let j = 0; j < filas; j++) punto(xa + i * 0.15, 1.72 - j * 0.145);
  };
  banda(0.32, 21, 5);
  banda(7.88, 3, 4);
  banda(9.32, 29, 4);

  // for-rent sign
  caja(0.55, 2.42, 1.98, 2.72, GZ - 0.05, GZ, 'liso', 0xf0f0ee);
  aviso('frente', 0.57, 2.4, 2.36, 2.7, GZ - 0.06, 'SE ARRIENDA', {fondo: 0xf0f0ee, tinta: 0xc3262b});
  aviso('frente', 0.57, 2.4, 2.0, 2.36, GZ - 0.06, '315 331 9435', {fondo: 0xf0f0ee, tinta: 0x1c1c1e});

  // ---------- wrap-around canopy ----------
  const CZ = -0.3, Y0 = 3.62, Y1 = 4.02, TC = 0x6d6c69;
  cuad([0, Y0, CZ], [X1, Y0, CZ], [X1, Y1, ZF], [X0, Y1, ZF], 'metal', TC);
  cuad([0, Y0, CZ], [X0, Y1, ZF], [X0, Y1, ZT], [0, Y0, ZT], 'metal', TC);
  // closed ends
  cuad([X1, 3.42, CZ], [X1, 3.42, ZF], [X1, Y1, ZF], [X1, Y0, CZ], 'metal', OSCURO);
  cuad([0, 3.42, ZT], [X0, 3.42, ZT], [X0, Y1, ZT], [0, Y0, ZT], 'metal', OSCURO);
  // fascia
  caja(0, X1, 3.4, 3.64, CZ - 0.06, CZ + 0.04, 'metal', OSCURO);
  caja(0, 0.1, 3.4, 3.64, CZ + 0.04, ZT, 'metal', OSCURO);
  caja(0, X1, 3.62, 3.67, CZ - 0.1, CZ + 0.06, 'metal', 0x5a5856);
  // perimeter beams over the posts
  caja(0.1, X1, 3.42, 3.58, 0.13, 0.27, 'metal', OSCURO);
  caja(0.23, 0.37, 3.42, 3.58, 0.27, ZT, 'metal', OSCURO);
  // rafters
  for (let i = 1; i <= 9; i++) {
    const x = Math.min(GX + i * P, 13.8);
    const zf = x < X0 ? ZF + 0.3 : ZF;
    caja(x - 0.03, x + 0.03, 3.46, 3.58, CZ, zf, 'metal', 0x4a4a4a);
  }
  for (let i = 0; i < 9; i++) {
    const z = 5.3 + i * 1.6;
    caja(0.05, X0, 3.46, 3.58, z - 0.03, z + 0.03, 'metal', 0x4a4a4a);
  }
  // flashing where the canopy meets the main walls
  caja(X0 - 0.12, X1, 3.95, 4.08, ZF - 0.12, ZF, 'metal', 0x5a5856);
  caja(X0 - 0.12, X0, 3.95, 4.08, ZF, ZT, 'metal', 0x5a5856);
}
