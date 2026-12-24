export const medidas = { ancho: 77.8, fondo: 65.2, alto: 21.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const XR = 77.6, ZB = 64.5;
  const BLANCO = 0xe2e3e2, GRIS = 0xb4b8ba, OSC = 0x30363b, NEGRO = 0x22262a;
  const LAMA = 0x7b8388, VID = 0x36424c, VIDCLARO = 0x5a6b78, MARCO = 0x3b4146;

  // One storey (or slab) following the cadastral outline, with front and left setbacks
  function vol(y0, y1, zf, xl, mat, col){
    caja(xl, XR, y0, y1, zf, 23.9, mat, col);
    caja(30.3, XR, y0, y1, 23.9, 27.3, mat, col);
    caja(71.9, XR, y0, y1, 27.3, 32.5, mat, col);
    caja(xl, 20.4, y0, y1, 23.9, ZB, mat, col);
    caja(20.4, 24.4, y0, y1, 34.1, ZB, mat, col);
    caja(24.4, 39.8, y0, y1, 37.9, ZB, mat, col);
    const diag = [
      [[20.4, 30.7], [26.2, 23.9], [20.4, 23.9]],
      [[26.2, 23.9], [30.3, 27.3], [30.3, 23.9]],
      [[20.4, 30.7], [24.4, 34.1], [20.4, 34.1]]
    ];
    for (const [a, b, c] of diag){
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], mat, col);
      const m = [(b[0] + c[0]) / 2, (b[1] + c[1]) / 2];
      cuad([a[0], y1, a[1]], [b[0], y1, b[1]], [m[0], y1, m[1]], [c[0], y1, c[1]], mat, col);
    }
  }

  // ---------- Massing ----------
  vol(0, 3.75, 2.2, 1.6, 'liso', OSC);
  vol(3.75, 4.9, 0, 0, 'liso', BLANCO);
  vol(4.9, 8, 2.0, 1.8, 'liso', OSC);
  vol(8, 17, 0.7, 0.7, 'liso', OSC);
  vol(17, 19.9, 2.8, 2.5, 'liso', OSC);
  vol(19.9, 20.4, 2.6, 2.3, 'concreto', 0xa9abaa);

  // Light corner pier, left
  caja(0.4, 4.2, 4.9, 20.4, 0.1, 4.5, 'liso', GRIS);
  for (let y = 6.4; y < 20; y += 1.5){
    pano('frente', 0.4, 4.2, y, y + 0.04, 0.08, 'liso', 0x858a8d);
    pano('izq', 0.1, 4.5, y, y + 0.04, 0.38, 'liso', 0x858a8d);
  }
  // Number panel
  caja(0, 1.1, 4.9, 7.4, 0, 1.2, 'liso', BLANCO);
  aviso('frente', 0.1, 1.0, 5.2, 7.0, -0.02, '07', {fondo: BLANCO, tinta: 0x7d8285});
  // Right end pier
  caja(76.4, XR, 4.9, 20.4, 0.1, 3, 'liso', GRIS);

  // ---------- Left curtain wall with logo ----------
  caja(4.2, 14, 4.9, 17.6, 0.6, 3, 'liso', OSC);
  const yc = [4.9, 8, 11, 14, 17.6];
  for (let i = 0; i < 4; i++)
    ventana('frente', 4.2, 14, yc[i], yc[i + 1], 0.6, {vidrio: VIDCLARO, marco: MARCO, grosor: 0.05, nx: 6, ny: 2});
  const AZUL = 0x26389c;
  for (let i = 0; i < 5; i++){
    const b = 5.0 + i * 0.4, t = 5.55 + i * 0.18;
    cuad([b, 14.5, 0.52], [b + 0.27, 14.5, 0.52], [t + 0.13, 16.3, 0.52], [t, 16.3, 0.52], 'liso', AZUL);
  }
  aviso('frente', 7.3, 13.4, 14.5, 16.3, 0.52, 'P I C', {fondo: 0x4c5b67, tinta: AZUL});
  caja(9.2, 11.2, 11.2, 13.4, 0.5, 0.6, 'liso', 0x55b98a);
  aviso('frente', 9.2, 11.2, 11.2, 13.4, 0.48, 'GREEN', {fondo: 0x55b98a, tinta: 0xf0fff5});

  // ---------- Storeys 3 to 5: ribbon glazing and staggered louvres ----------
  const F0 = 14, F1 = 76.4, NF = 9, bf = (F1 - F0) / NF;
  const L0 = 4.5, L1 = ZB, NL = 8, bl = (L1 - L0) / NL;
  for (let f = 0; f < 3; f++){
    const y = 8 + f * 3;
    for (let i = 0; i < NF; i++)
      ventana('frente', F0 + i * bf, F0 + (i + 1) * bf, y + 0.45, y + 2.9, 0.7, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 5});
    for (let i = 0; i < NL; i++)
      ventana('izq', L0 + i * bl, L0 + (i + 1) * bl, y + 0.45, y + 2.9, 0.7, {vidrio: VID, marco: MARCO, grosor: 0.05, nx: 4});
  }
  function lamas(a0, a1, lateral){
    for (let r = 0; r < 12; r++){
      const y = 8.12 + r * 0.76;
      let a = a0 + ((r * 7) % 5) * 0.35, s = 0;
      while (a < a1 - 0.5){
        const L = 6.5 + ((r * 5 + s * 7) % 5) * 2.1;
        const b = Math.min(a1, a + L);
        const p = (r + s) % 3 === 0 ? 0.3 : 0.02;
        const c = (r + s) % 2 ? LAMA : 0x626a70;
        if (lateral) caja(p, 0.72, y, y + 0.09, a, b, 'metal', c);
        else caja(a, b, y, y + 0.09, p, 0.72, 'metal', c);
        a = b + ((r + s) % 2 ? 0.6 : 0.05);
        s++;
      }
    }
  }
  lamas(13.2, F1, false);
  lamas(L0, L1, true);
  // Vertical louvre supports
  for (let i = 1; i < NF; i++) caja(F0 + i * bf - 0.05, F0 + i * bf + 0.05, 8, 17, 0.4, 0.7, 'metal', NEGRO);
  for (let i = 1; i < NL; i++) caja(0.4, 0.7, 8, 17, L0 + i * bl - 0.05, L0 + i * bl + 0.05, 'metal', NEGRO);

  // ---------- Second storey: recessed, with terrace ----------
  for (let i = 0; i < NF; i++){
    const a = F0 + i * bf;
    ventana('frente', a + 0.2, a + bf - 0.2, 5.0, 7.7, 2.0, {vidrio: 0x46535d, marco: 0x8b9194, nx: 4});
    if (i > 0) caja(a - 0.18, a + 0.18, 4.9, 8, 0.95, 1.35, 'liso', NEGRO);
  }
  for (let i = 0; i < NL; i++){
    const a = L0 + i * bl;
    ventana('izq', a + 0.2, a + bl - 0.2, 5.0, 7.7, 1.8, {vidrio: 0x46535d, marco: 0x8b9194, nx: 3});
    if (i > 0) caja(0.95, 1.3, 4.9, 8, a - 0.18, a + 0.18, 'liso', NEGRO);
  }
  baranda('frente', 14, 76.4, 4.9, 0.15, {alto: 1.0, color: 0x9aa3a6, vidrio: 0x8fa3a6});
  baranda('izq', 4.5, ZB, 4.9, 0.15, {alto: 1.0, color: 0x9aa3a6, vidrio: 0x8fa3a6});
  for (let i = 0; i < 16; i++) caja(27 + i * 1.6, 28.1 + i * 1.6, 4.9, 5.55, 0.4, 0.85, 'liso', 0xe8e8e2);

  // ---------- Set-back top storey and roof frame ----------
  for (let i = 0; i < NF; i++)
    ventana('frente', F0 + i * bf + 0.1, F0 + (i + 1) * bf - 0.1, 17.15, 19.7, 2.8, {vidrio: 0x44525d, marco: MARCO, nx: 3});
  ventana('frente', 4.4, 13.8, 17.7, 19.7, 2.8, {vidrio: 0x44525d, marco: MARCO, nx: 5});
  for (let i = 0; i < NL; i++)
    ventana('izq', L0 + i * bl + 0.1, L0 + (i + 1) * bl - 0.1, 17.15, 19.7, 2.5, {vidrio: 0x44525d, marco: MARCO, nx: 2});
  baranda('frente', 14, 76.4, 17, 0.85, {alto: 0.95, color: 0x9aa3a6, vidrio: 0x9fb0b2});
  baranda('izq', 4.5, ZB, 17, 0.85, {alto: 0.95, color: 0x9aa3a6, vidrio: 0x9fb0b2});
  caja(4.2, 76.4, 19.9, 20.4, 0.2, 1.0, 'liso', 0xa4a9ab);
  caja(0.4, 1.0, 19.9, 20.4, 4.5, ZB, 'liso', 0xa4a9ab);
  for (let x = 5.6; x < 76; x += 1.8) caja(x, x + 0.14, 19.98, 20.3, 1.0, 2.6, 'metal', 0x8d9396);
  for (let z = 6; z < 64; z += 2) caja(1.0, 2.3, 19.98, 20.3, z, z + 0.14, 'metal', 0x8d9396);
  caja(0.4, 2.3, 19.9, 20.4, ZB - 0.3, ZB, 'liso', 0xa4a9ab);
  for (let i = 0; i < NF; i++) caja(F0 + i * bf - 0.08, F0 + i * bf + 0.08, 17, 19.9, 0.75, 0.95, 'metal', MARCO);
  for (let i = 1; i <= NL; i++) caja(0.75, 0.95, 17, 19.9, L0 + i * bl - 0.16, L0 + i * bl, 'metal', MARCO);

  // Rooftop: set-back light volumes and plant
  caja(22, 70, 20.4, 21.5, 7, 17, 'liso', 0xc9cccc);
  caja(5, 15, 20.4, 21.6, 28, 44, 'liso', 0xb9bdbd);
  caja(28, 34, 21.5, 21.9, 9, 14, 'metal', 0x8f9699);
  caja(48, 56, 21.5, 21.9, 9, 14, 'metal', 0x8f9699);
  caja(25, 34, 20.4, 21.4, 46, 56, 'metal', 0x8f9699);

  // ---------- Plinth, steps and planters ----------
  const PISO = 0x4a4d4f;
  caja(0, XR, 0, 0.6, -0.2, 2.2, 'concreto', PISO);
  caja(0, 1.6, 0, 0.6, 2.2, ZB, 'concreto', PISO);
  function gradas(a, b){
    caja(a, b, 0, 0.4, -0.6, -0.2, 'concreto', 0x55585a);
    caja(a, b, 0, 0.2, -1.0, -0.6, 'concreto', 0x5e6163);
  }
  function jardinera(a, b){
    caja(a, b, 0, 0.55, -1.3, -0.2, 'concreto', 0x3c3f41);
    caja(a + 0.1, b - 0.1, 0.55, 1.05, -1.2, -0.3, 'liso', 0x3d5a30);
  }
  gradas(0, 12.3);
  jardinera(12.4, 24.6);
  gradas(24.7, 28.3);
  inclinado(28.3, 31.7, 0.02, -1.45, 0.62, -0.2, 'concreto', 0x77797a);
  gradas(31.7, 35.6);
  jardinera(35.7, 49);
  gradas(49.1, 57);
  jardinera(57.1, 69);
  gradas(69.1, XR);
  baranda('der', -1.0, -0.2, 0.4, 31.75, {alto: 0.9, color: 0x33383b, cada: 0.4});

  // ---------- Ground floor ----------
  const P = 2.2, Y0 = 0.65, Y1 = 3.6;
  const local = (a, b, v, nx) => ventana('frente', a, b, Y0, Y1, P, {vidrio: v, marco: 0x2a2e31, nx: nx});
  local(1.8, 4.5, 0x3f4c54, 2);
  // Revolving doors of the office lobby
  for (const a of [4.8, 7.4]){
    caja(a, a + 2.3, 0.6, 3.1, 1.3, 2.2, 'vidrio', 0x52616a);
    caja(a - 0.05, a + 2.35, 3.1, 3.4, 1.2, 2.2, 'metal', 0xa3a8aa);
    for (let k = 0; k < 4; k++)
      caja(a + k * 0.74, a + k * 0.74 + 0.08, 0.6, 3.1, 1.24, 1.3, 'metal', 0xb0b5b7);
  }
  local(10, 13, 0x36424a, 2);
  local(13.1, 16.4, 0x3f4c54, 2);
  local(16.5, 19.5, 0x4a5560, 2);
  local(19.6, 22.3, 0x5b5a52, 2);
  local(24.8, 28.1, 0x4a4e50, 2);
  // Central entrance
  ventana('frente', 28.4, 32.3, Y0, 3.0, P, {vidrio: 0x1d2225, marco: 0x15181a, grosor: 0.12, nx: 4});
  caja(28.2, 32.5, 3.0, 3.3, 1.5, 2.2, 'metal', 0x2a2e31);
  local(32.6, 36.2, 0x8a7350, 2);
  local(39, 42.3, 0x4a5055, 2);
  local(42.4, 45.7, 0x3f4c54, 2);
  local(45.8, 49, 0x3f4c54, 2);
  local(51.4, 55.2, 0x46535b, 3);
  local(55.3, 59.1, 0x46535b, 3);
  local(59.2, 63, 0x5b5a52, 3);
  local(65.4, 69, 0x46535b, 2);
  local(69.1, 72.8, 0x3f4c54, 2);
  local(72.9, 77.2, 0x3f4c54, 3);
  // White panels between the shops
  for (const [a, b] of [[22.4, 24.7], [36.4, 38.8], [49.1, 51.3], [63.1, 65.3]])
    caja(a, b, 0.6, 3.75, 1.5, 2.2, 'liso', 0xe9e9e6);
  aviso('frente', 22.6, 24.5, 2.3, 3.0, 1.48, 'vivo', {fondo: 0xe9e9e6, tinta: 0x8d9296});
  aviso('frente', 36.6, 38.6, 1.8, 3.0, 1.48, 'coco & lola', {fondo: 0xe9e9e6, tinta: 0xd99a55});
  caja(26, 27.3, 2.1, 3.4, 2.0, 2.2, 'liso', 0x25264f);
  aviso('frente', 26, 27.3, 2.1, 3.4, 1.98, 'BE', {fondo: 0x25264f, tinta: 0xffffff});
  // Ground floor, left side
  for (let i = 0; i < 8; i++)
    ventana('izq', 2.6 + i * 7.6, 9.8 + i * 7.6, Y0, Y1, 1.6, {vidrio: 0x3f4c54, marco: 0x2a2e31, nx: 3});

  // ---------- Right side, courtyard and rear ----------
  const pisos = [[5.7, 7.5], [8.8, 10.6], [11.8, 13.6], [14.8, 16.6], [17.7, 19.4]];
  function fila(cara, a0, a1, n, p){
    const w = (a1 - a0) / n;
    for (const [y0, y1] of pisos)
      for (let i = 0; i < n; i++)
        ventana(cara, a0 + i * w + 0.3, a0 + (i + 1) * w - 0.3, y0, y1, p, {vidrio: VID, marco: 0x7d8488});
  }
  fila('der', 4, 32, 3, XR);
  fila('fondo', 31, 71.4, 4, 27.3);
  fila('fondo', 3, 39.4, 3, ZB);
  fila('der', 38.4, 64, 2, 39.8);
  fila('frente', 25, 39.4, 1, 37.9);
}
