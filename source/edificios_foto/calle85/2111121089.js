export const medidas = { ancho: 8.6, fondo: 18.0, alto: 8.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROJO = 0xb3202a, ROJO2 = 0xa31c26, BLANCO = 0xdedcd5, AMAR = 0xd2a428;
  const MARCO = 0xb4b6b4, VID = 0x2b3236, NEGRO = 0x17181a, GRIS = 0x9a978f, PIEDRA = 0x8d867a;
  const ZF = -0.9, XI = 0.25, YS = 3.0, YT = 7.7;

  // ---------- main volumes ----------
  caja(XI, 8.45, YS, YT, ZF, 0.4, 'liso', ROJO);            // projecting red front
  caja(0.4, 8.4, YS, YT, 0.4, 13.9, 'liso', BLANCO);        // upper body
  caja(XI, 0.45, YS, YT, 0.4, 9.3, 'liso', ROJO);           // red side bay
  caja(0.45, 8.35, 0, YS, 1.1, 13.9, 'liso', BLANCO);       // ground floor body
  caja(1.85, 6.85, 0, 3.2, 13.9, 17.85, 'liso', 0xcfccc4);  // low rear annex
  caja(1.83, 6.87, 3.2, 3.35, 13.9, 17.87, 'concreto', GRIS);

  // box standing proud of a wall plane
  function rel(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p, mat, col);
    else caja(p - d, p, y0, y1, a0, a1, mat, col);
  }
  // transom on top, narrow - wide - narrow panes
  function ventanal(cara, a0, a1, y0, y1, p){
    ventana(cara, a0, a1, y0, y1, p, {vidrio: VID, marco: MARCO, grosor: 0.06, saliente: 0.05});
    const w = a1 - a0, yt = y1 - (y1 - y0) * 0.21, t = 0.025;
    rel(cara, a0 + 0.05, a1 - 0.05, yt - t, yt + t, p, 0.05, 'metal', MARCO);
    for (const f of [0.25, 0.75])
      rel(cara, a0 + w * f - t, a0 + w * f + t, y0 + 0.05, y1 - 0.05, p, 0.055, 'metal', MARCO);
  }
  // column of two windows with its red surround
  function columna(cara, a0, a1, p, d){
    const m = 0.14, e = 0.08;
    rel(cara, a0 - e - m, a0 - e, 3.3, 7.62, p, d, 'liso', ROJO2);
    rel(cara, a1 + e, a1 + e + m, 3.3, 7.62, p, d, 'liso', ROJO2);
    rel(cara, a0 - e, a1 + e, 7.48, 7.62, p, d, 'liso', ROJO2);
    rel(cara, a0 - e, a1 + e, 5.76, 5.9, p, d, 'liso', ROJO2);
    rel(cara, a0 - e, a1 + e, 5.3, 5.38, p, d * 0.6, 'liso', ROJO2);
    rel(cara, a0 - e, a1 + e, 3.5, 3.64, p, d, 'liso', ROJO2);
    ventanal(cara, a0, a1, 3.7, 5.26, p);
    ventanal(cara, a0, a1, 5.95, 7.42, p);
  }

  // ---------- main facade, upper floors ----------
  columna('frente', 1.9, 4.14, ZF, 0.13);
  columna('frente', 5.35, 7.73, ZF, 0.13);
  caja(XI, 8.45, YS, 3.07, ZF - 0.03, ZF, 'liso', ROJO2);
  aviso('frente', 6.08, 7.02, 4.6, 4.86, ZF - 0.03, 'Eurolink', {fondo: 0x22282b, tinta: 0xf0f0ec});
  aviso('frente', 6.08, 7.02, 4.22, 4.5, ZF - 0.03, 'CALLE 79B #8-21', {fondo: 0x22282b, tinta: 0xe4e4e0});
  aviso('frente', 0.66, 1.22, 3.09, 3.31, ZF - 0.02, 'Calle 85', {fondo: 0x14233f, tinta: 0xffffff});
  aviso('frente', 5.86, 6.24, 3.12, 3.36, ZF - 0.02, '589', {fondo: 0x1d6b45, tinta: 0xffffff});

  // ---------- ground floor, set back behind yellow columns ----------
  for (const x of [0.75, 2.54, 5.4, 8.2]){
    caja(x - 0.18, x + 0.18, 0, YS, -0.72, -0.36, 'liso', AMAR);
    caja(x - 0.2, x + 0.2, 0, 0.1, -0.74, -0.34, 'concreto', 0x8c7a3c);
  }
  caja(0.45, 1.35, 0, YS, 0.3, 1.1, 'concreto', PIEDRA);
  caja(2.25, 2.9, 0, YS, 0.3, 1.1, 'concreto', PIEDRA);
  caja(4.4, 5.65, 0, YS, 0.3, 1.1, 'concreto', PIEDRA);
  caja(8.1, 8.35, 0, YS, 0.3, 1.1, 'concreto', PIEDRA);
  caja(1.35, 2.25, 2.4, YS, 0.3, 1.1, 'liso', 0xc9c6bf);
  caja(2.9, 4.4, 2.45, YS, 0.3, 1.1, 'liso', 0xc9c6bf);

  // left door
  caja(1.35, 2.25, 0, 2.4, 0.5, 0.58, 'metal', NEGRO);
  for (let i = 1; i < 6; i++) caja(1.35 + i * 0.15 - 0.012, 1.35 + i * 0.15 + 0.012, 0.05, 2.35, 0.47, 0.5, 'metal', 0x3a3a3c);
  // stickers and old tiles on the pier
  for (let j = 0; j < 5; j++)
    pano('frente', 0.95, 1.28, 0.3 + j * 0.42, 0.62 + j * 0.42, 0.285, 'liso', j % 2 ? 0xb5aa98 : 0x776d62);

  // shop entrance
  pano('frente', 2.9, 4.4, 0, 2.45, 1.08, 'liso', NEGRO);
  ventana('frente', 2.95, 3.5, 0.05, 2.4, 1.05, {vidrio: 0x1d2326, marco: 0x55585a, ny: 3});
  ventana('frente', 3.8, 4.38, 0.9, 2.4, 1.05, {vidrio: 0x2a3438, marco: 0x8c8f90, ny: 3});
  caja(3.8, 4.38, 0, 0.9, 0.8, 1.1, 'liso', 0xa7a39a);
  caja(2.9, 4.4, 0, 0.08, 0.3, 1.1, 'concreto', GRIS);

  // colourful mural
  caja(4.42, 5.3, 0.55, 2.48, 0.25, 0.3, 'liso', 0x2456a6);
  const cols = [0xe8a42c, 0xd9408a, 0x3aa7c9, 0xe2552f, 0xf0d24a, 0x7a4aa0];
  rejilla(4.44, 5.28, 0.6, 2.44, 3, 6, (a0, a1, y0, y1, i, j) => {
    const c = cols[(i * 2 + j * 5 + (j % 2)) % 6], am = (a0 + a1) / 2, ym = (y0 + y1) / 2, z = 0.24;
    cuad([a0, ym, z], [am, y0, z], [a1, ym, z], [am, y1, z], 'liso', c);
  }, {margenX: 0.01, margenY: 0.01});
  aviso('frente', 4.58, 5.12, 1.4, 1.75, 0.228, 'SQUID', {fondo: 0xf2efe8, tinta: 0x20305c});
  caja(4.42, 5.3, 0, 0.5, 0.2, 0.3, 'concreto', 0xa09a8d);

  // shop signs hanging from the soffit
  caja(0.95, 2.36, 2.42, YS, -0.35, -0.27, 'liso', 0xd8d6d0);
  aviso('frente', 0.98, 2.33, 2.8, 2.98, -0.36, 'Domicilios', {fondo: 0xd8d6d0, tinta: 0x8c2a30});
  aviso('frente', 0.98, 2.33, 2.62, 2.79, -0.36, '2 36 42 44', {fondo: 0xd8d6d0, tinta: 0x3a3a3c});
  aviso('frente', 0.98, 2.33, 2.44, 2.61, -0.36, '2 56 49 86', {fondo: 0xd8d6d0, tinta: 0x3a3a3c});
  caja(2.74, 5.2, 2.42, YS, -0.35, -0.27, 'liso', 0xe6e2dc);
  aviso('frente', 2.77, 5.17, 2.8, 2.98, -0.36, 'CIGARRERIA', {fondo: 0xe6e2dc, tinta: 0x4a3038});
  aviso('frente', 2.77, 5.17, 2.44, 2.79, -0.36, 'EL RETIRO', {fondo: 0xe6e2dc, tinta: 0xc41f2c});

  // right bay: black gate with barred transom
  pano('frente', 5.65, 8.1, 0, YS, 1.08, 'liso', 0x232323);
  for (const y of [0.04, 1.2, 2.5, 2.92]) caja(5.65, 8.1, y, y + 0.06, 0.36, 0.42, 'metal', NEGRO);
  for (let i = 0; i <= 18; i++){
    const x = 5.68 + i * 0.133;
    caja(x - 0.014, x + 0.014, 0.04, 2.98, 0.375, 0.405, 'metal', 0x2b2b2d);
  }
  caja(6.84, 6.92, 0, 2.55, 0.35, 0.43, 'metal', NEGRO);
  caja(6.05, 6.8, 1.35, 2.15, 0.345, 0.375, 'metal', 0x4a4a48);
  rejilla(6.05, 6.8, 1.35, 2.15, 3, 3, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.335, 'liso', (i + j) % 2 ? 0xd9d4c4 : 0xc7c5ba);
  }, {margenX: 0.02, margenY: 0.02});

  // ---------- left side ----------
  for (let i = 0; i < 3; i++) columna('izq', 0.55 + i * 2.9, 2.95 + i * 2.9, XI, 0.1);
  for (const y of [3.95, 6.1]){
    ventana('izq', 9.9, 11.9, y, y + 1.05, 0.4, {vidrio: VID, marco: MARCO, nx: 3});
    caja(0.32, 0.4, y - 0.1, y, 9.85, 11.95, 'concreto', 0xc4c1b8);
  }
  for (const z of [1.7, 4.4, 7.1])
    ventana('izq', z, z + 1.9, 1.0, 2.5, 0.45, {vidrio: VID, marco: 0x4a4c4e, nx: 3});
  caja(0.4, 0.45, 0, 2.2, 10.2, 11.2, 'metal', 0x3a3d40);
  caja(0.42, 0.45, 0, 0.3, 1.1, 10.2, 'concreto', GRIS);

  // ---------- right side: blank party wall ----------
  caja(8.4, 8.43, YS, 3.12, 0.4, 13.9, 'concreto', 0xbdbab2);
  caja(8.4, 8.43, 5.4, 5.52, 0.4, 13.9, 'concreto', 0xbdbab2);

  // ---------- back ----------
  for (const y of [3.95, 6.1])
    for (const x of [1.1, 3.6, 6.1]){
      ventana('fondo', x, x + 1.5, y, y + 1.1, 13.9, {vidrio: VID, marco: MARCO, nx: 2});
      caja(x - 0.05, x + 1.55, y - 0.08, y, 13.9, 13.97, 'concreto', 0xc4c1b8);
    }
  ventana('fondo', 4.3, 6.2, 1.1, 2.4, 17.85, {vidrio: VID, marco: MARCO, nx: 3});
  caja(2.5, 3.4, 0, 2.2, 17.85, 17.88, 'metal', 0x4a4d50);

  // ---------- eaves and low-pitched roof ----------
  const Z0 = -1.4, Z1 = 14.1, ZM = 6.35, Y0 = 7.92, Y1 = 8.45, TEJA = 0x85847d;
  caja(0.02, 8.58, YT, 7.86, Z0 + 0.03, Z1, 'concreto', 0xbab8b0);
  caja(0, 8.6, 7.86, Y0, Z0, Z1 + 0.03, 'concreto', 0x77766f);
  inclinado(0, 8.6, Y0, Z0, Y1, ZM, 'concreto', TEJA);
  inclinado(0, 8.6, Y1, ZM, Y0, Z1, 'concreto', TEJA);
  for (const x of [0.01, 8.59])
    cuad([x, Y0, Z0], [x, Y0, ZM], [x, Y0, Z1], [x, Y1, ZM], 'concreto', 0xa5a39b);
  caja(0, 8.6, 8.4, 8.49, ZM - 0.12, ZM + 0.12, 'concreto', 0x74736c);
}
