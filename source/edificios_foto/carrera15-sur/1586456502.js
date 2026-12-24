export const medidas = { ancho: 19.1, fondo: 17.9, alto: 17.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 19.1, D = 17.9, XR = 18.98, GX = 18.5, GZ = 0.7;
  const NEGRO = 0x17181b, PIEDRA = 0x2b2827, ROJO = 0xb8292b, BANDA = 0x8e2436;
  const GRIS = 0x77746f, MARCO = 0x1b1d20;
  const VID = [0x35424a, 0x2c373e, 0x3b4a50, 0x303c40];
  const Y2 = 3.6, H = 0.75, YB = 11.85, YR = 13.0, YP = 13.7;
  const PA = 8.2, PB = 13.9, OA = 9.35, OB = 12.85, PT = 6.05, RZ = 3.4;

  // ---------- Massing (entrance recess left open) ----------
  caja(0, GX, 0, 2.75, RZ, D, 'concreto', GRIS);
  caja(0, OA, 0, 2.75, GZ, RZ, 'liso', NEGRO);
  caja(OB, GX, 0, 2.75, GZ, RZ, 'liso', NEGRO);
  caja(0, XR, 2.75, YR, RZ, D, 'liso', 0x232529);
  caja(0, OA, 2.75, YR, 0, RZ, 'liso', NEGRO);
  caja(OB, XR, 2.75, YR, 0, RZ, 'liso', NEGRO);
  caja(OA, OB, 5.3, YR, 0, RZ, 'liso', NEGRO);

  // ---------- Polished stone band above the shops ----------
  caja(0, PA, 2.75, Y2, -0.06, 0, 'liso', PIEDRA);
  caja(PB, W, 2.75, Y2, -0.06, 0, 'liso', PIEDRA);
  caja(XR, W, 2.75, Y2, 0, D, 'liso', PIEDRA);
  for (let i = 1; i < 6; i++) pano('frente', i * 1.4 - 0.01, i * 1.4 + 0.01, 2.75, Y2, -0.07, 'liso', 0x0d0d0e);
  for (let i = 1; i < 4; i++) pano('frente', PB + i * 1.3 - 0.01, PB + i * 1.3 + 0.01, 2.75, Y2, -0.07, 'liso', 0x0d0d0e);

  // ---------- Front curtain wall: 3 storeys, 3 glass rows + spandrel ----------
  const X0 = 0.55, N = 12, M = (XR - X0) / N;
  for (let r = 0; r < 11; r++) {
    const y0 = Y2 + r * H, y1 = y0 + H, sp = r % 4 === 3;
    for (let i = 0; i < N; i++) {
      const a0 = X0 + i * M, a1 = a0 + M;
      const col = sp ? 0x181b1f : VID[(i * 3 + r * 5 + (i * r) % 3) % 4];
      if (y0 < 5.8) {
        if (a0 < PA) pano('frente', a0, Math.min(a1, PA), y0, y1, -0.02, 'vidrio', col);
        if (a1 > PB) pano('frente', Math.max(a0, PB), a1, y0, y1, -0.02, 'vidrio', col);
      } else {
        pano('frente', a0, a1, y0, y1, -0.02, 'vidrio', col);
      }
    }
  }
  // vertical mullions, heavier at the structural columns
  for (let i = 0; i <= N; i++) {
    const x = X0 + i * M, w = (i % 3 === 0 && i > 0 && i < N) ? 0.13 : 0.03;
    const y0 = (x > PA - 0.1 && x < PB + 0.1) ? PT : Y2;
    caja(Math.max(0, x - w), Math.min(W, x + w), y0, YB, -0.06, 0, 'metal', MARCO);
  }
  // continuous horizontal fins
  for (let r = 0; r <= 11; r++) {
    const y = Y2 + r * H;
    if (y < PT) {
      caja(0, PA, y - 0.035, y + 0.035, -0.14, 0, 'metal', MARCO);
      caja(PB, W, y - 0.035, y + 0.035, -0.14, 0, 'metal', MARCO);
    } else {
      caja(0, W, y - 0.035, y + 0.035, -0.14, 0, 'metal', MARCO);
    }
  }
  // tilted-open sash, top left
  {
    const a = X0 + 0.05, b = X0 + M - 0.05, yt = Y2 + 10 * H, yb = yt - 0.62;
    cuad([a, yb, -0.5], [b, yb, -0.5], [b, yt, -0.02], [a, yt, -0.02], 'vidrio', 0x5d7f9e);
  }

  // ---------- Right side curtain wall ----------
  const NS = 11, MS = D / NS;
  for (let r = 0; r < 11; r++) {
    const y0 = Y2 + r * H, sp = r % 4 === 3;
    for (let i = 0; i < NS; i++) {
      pano('der', i * MS, (i + 1) * MS, y0, y0 + H, XR + 0.02, 'vidrio', sp ? 0x181b1f : VID[(i * 5 + r * 3) % 4]);
    }
  }
  for (let i = 0; i <= NS; i++) {
    const w = i % 3 === 0 ? 0.11 : 0.03;
    caja(XR, XR + 0.06, Y2, YB, Math.max(0, i * MS - w), Math.min(D, i * MS + w), 'metal', MARCO);
  }
  for (let r = 0; r <= 11; r++) {
    const y = Y2 + r * H;
    caja(XR, W, y - 0.035, y + 0.035, 0, D, 'metal', MARCO);
  }

  // ---------- Red crown band / parapet ----------
  caja(0, W, YB + 0.03, YP, -0.18, 0.12, 'concreto', BANDA);
  caja(XR - 0.1, W, YB + 0.03, YP, 0.12, D, 'concreto', BANDA);
  caja(0, XR - 0.1, YR, YP, D - 0.15, D, 'concreto', GRIS);
  techo(0.2, XR - 0.1, 0.12, D - 0.15, YR + 0.02, 'concreto', 0x6b6965);

  // ---------- Covered roof terrace ----------
  const ZA = 0.2, ZB = 17.7, YA = 17.0, YZ = 15.8;
  const yr = z => YA + (YZ - YA) * (z - ZA) / (ZB - ZA);
  caja(0, 0.2, YR, YZ, 0.12, D, 'concreto', 0x55534f);
  cuad([0.2, YZ, ZA], [0.2, YZ, ZB], [0.2, YZ + 0.02, ZB], [0.2, YA, ZA], 'concreto', 0x55534f);
  cuad([0.01, YZ, ZA], [0.01, YZ, ZB], [0.01, YZ + 0.02, ZB], [0.01, YA, ZA], 'concreto', 0x55534f);
  caja(0, 0.2, YZ, YA, ZA, ZA + 0.15, 'concreto', 0x55534f);
  cuad([0, YA, ZA], [W, YA, ZA], [W, YZ, ZB], [0, YZ, ZB], 'metal', 0x77756d);
  caja(0, W, YA - 0.2, YA + 0.05, ZA - 0.08, ZA + 0.04, 'metal', 0x2a2b2d);
  for (let i = 1; i <= 12; i++) {
    const z = ZA + i * (ZB - ZA) / 12, y = yr(z);
    caja(0.1, W, y - 0.14, y - 0.01, z - 0.08, z, 'metal', 0x2a2b2d);
  }
  for (let i = 0; i <= 12; i++) {
    const x = 0.25 + i * (18.7 / 12);
    cuad([x, YA - 0.32, ZA], [x, YZ - 0.32, ZB], [x, YZ, ZB], [x, YA, ZA], 'metal', 0x242528);
  }
  for (const x of [0.35, 4.95, 9.6, 14.2, 18.75]) {
    for (const z of [0.35, 6, 11.8, 17.5]) {
      caja(x - 0.08, x + 0.08, YR, yr(z) - 0.02, z - 0.08, z + 0.08, 'metal', 0x2a2b2d);
    }
  }
  caja(5, 14, YR, 15.7, 11.9, 17.4, 'concreto', 0x807d77);
  for (let i = 0; i < 4; i++) ventana('frente', 5.5 + i * 2.1, 7.2 + i * 2.1, 13.5, 15.1, 11.9, {vidrio: 0x35424a, marco: MARCO, nx: 2});

  // ---------- Red entrance portal with arch ----------
  const PZ = -0.5, CX = (OA + OB) / 2, R = (OB - OA) / 2, YS = 3.5;
  caja(PA, OA, 0.28, PT, PZ, GZ, 'concreto', ROJO);
  caja(OB, PB, 0.28, PT, PZ, GZ, 'concreto', ROJO);
  caja(PA, OA, 0, 0.28, PZ - 0.02, GZ, 'liso', NEGRO);
  caja(OB, PB, 0, 0.28, PZ - 0.02, GZ, 'liso', NEGRO);
  caja(OA, OB, 5.3, PT, PZ + 0.01, 0, 'concreto', ROJO);
  const S = 20, RI = R - 0.17;
  for (let i = 0; i < S; i++) {
    const t0 = Math.PI * (1 - i / S), t1 = Math.PI * (1 - (i + 1) / S);
    const c0 = Math.cos(t0), s0 = Math.sin(t0), c1 = Math.cos(t1), s1 = Math.sin(t1);
    const xa = CX + R * c0, ya = YS + R * s0, xb = CX + R * c1, yb = YS + R * s1;
    cuad([xa, ya, PZ], [xb, yb, PZ], [xb, PT, PZ], [xa, PT, PZ], 'concreto', ROJO);
    cuad([xa, ya, PZ], [xb, yb, PZ], [xb, yb, 0.25], [xa, ya, 0.25], 'liso', 0x7d1e20);
    cuad([xa, ya, -0.1], [xb, yb, -0.1], [CX + RI * c1, YS + RI * s1, -0.1], [CX + RI * c0, YS + RI * s0, -0.1], 'liso', NEGRO);
  }
  // black jambs
  caja(OA, OA + 0.17, 0, YS, -0.1, 0.25, 'liso', NEGRO);
  caja(OB - 0.17, OB, 0, YS, -0.1, 0.25, 'liso', NEGRO);
  // fanlight with radiating bars
  pano('frente', OA, OB, 3.85, 5.3, 0.22, 'vidrio', 0x4a5b64);
  for (const g of [40, 90, 140]) {
    const t = g * Math.PI / 180, c = Math.cos(t), s = Math.sin(t), w = 0.035;
    const x0 = CX, y0 = 3.8, x1 = CX + 1.65 * c, y1 = 3.6 + 1.62 * s;
    cuad([x0 - w * s, y0 + w * c, 0.19], [x0 + w * s, y0 - w * c, 0.19], [x1 + w * s, y1 - w * c, 0.19], [x1 - w * s, y1 + w * c, 0.19], 'metal', NEGRO);
  }
  // address transom, also ceiling of the entrance recess
  caja(OA, OB, 3.45, 3.85, 0.1, RZ, 'liso', NEGRO);
  aviso('frente', OA + 0.35, OB - 0.35, 3.5, 3.8, 0.08, 'Carrera 15 No 76-85', {fondo: 0x17181b, tinta: 0xe8e6e0});
  // recessed doors, floor and open stair
  techo(OA, OB, PZ, RZ, 0.03, 'liso', 0x5a5a5a);
  ventana('frente', OA + 0.1, 11.15, 0.05, 2.7, RZ, {vidrio: 0x8ea3ad, marco: 0x9a9c9e, nx: 2});
  pano('frente', 11.2, OB, 0, 3.45, RZ - 0.02, 'liso', 0x3a3835);
  const NE = 14;
  for (let i = 0; i < NE; i++) {
    const y = 0.22 + i * 0.225, z = 0.75 + i * 0.18;
    caja(11.3, OB, y - 0.06, y, z, z + 0.27, 'liso', 0x9a8a74);
  }
  cuad([11.3, 0, 0.7], [11.3, 0.3, 0.7], [11.3, 3.4, 3.35], [11.3, 3.1, 3.35], 'metal', 0x2a2b2d);
  // side glass leaf of the entrance
  caja(OA + 0.17, OA + 0.21, 0, 2.6, 0.3, 1.5, 'vidrio', 0x7f959f);
  caja(OA, OA + 0.25, 2.6, 2.68, 0.25, 1.55, 'metal', 0x9a9c9e);

  // ---------- T77 TECNO logo ----------
  caja(10.35, 12.1, 5.32, 6.5, -0.62, PZ, 'liso', NEGRO);
  caja(10.55, 11.95, 6.5, 6.68, -0.62, PZ, 'liso', NEGRO);
  caja(9.85, 12.25, 4.95, 5.32, -0.64, PZ, 'liso', NEGRO);
  caja(9.75, 9.85, 5.02, 5.25, -0.64, PZ, 'liso', NEGRO);
  caja(12.25, 12.35, 5.02, 5.25, -0.64, PZ, 'liso', NEGRO);
  caja(10.05, 11.25, 6.36, 6.6, -0.7, -0.6, 'liso', 0xd5dccb);
  caja(10.52, 10.82, 5.42, 6.36, -0.7, -0.6, 'liso', 0xd5dccb);
  aviso('frente', 11.0, 11.95, 5.78, 6.33, -0.635, '77', {fondo: 0x17181b, tinta: 0xd5dccb});
  aviso('frente', 10.88, 12.05, 5.4, 5.74, -0.635, 'ECNO', {fondo: 0x17181b, tinta: 0xc9d3a8});
  aviso('frente', 9.9, 12.2, 5.0, 5.27, -0.655, 'CENTRO EMPRESARIAL', {fondo: 0x17181b, tinta: 0xf0f0f0});

  // ---------- Ground floor shopfronts ----------
  const vt = {vidrio: 0x52616a, marco: MARCO, grosor: 0.06};
  const sh = (a, b, y0, nx, v) => ventana('frente', a, b, y0, 2.65, GZ, {vidrio: v || vt.vidrio, marco: MARCO, grosor: 0.06, nx: nx});
  sh(0.5, 2.9, 0.12, 2);
  sh(2.9, 4.85, 0.12, 2, 0x47535a);
  caja(4.88, 5.32, 0, 2.75, 0.45, GZ, 'liso', PIEDRA);
  caja(0, 0.45, 0, 2.75, 0.45, GZ, 'liso', PIEDRA);
  sh(5.35, 7.0, 0.12, 1, 0x3d484e);
  sh(7.0, 8.15, 0.12, 1);
  caja(PB, 14.75, 0, 0.35, 0.55, GZ, 'liso', PIEDRA);
  sh(PB + 0.03, 14.75, 0.38, 1);
  sh(14.8, 16.0, 0.05, 2, 0x73838a);
  sh(16.0, 17.0, 0.12, 1, 0x84949a);
  sh(17.0, 18.1, 0.35, 1, 0x64757e);
  caja(16.95, 18.15, 0, 0.33, 0.55, GZ, 'liso', PIEDRA);
  caja(18.1, GX, 0, 2.75, 0.5, GZ, 'liso', NEGRO);
  aviso('frente', 17.12, 18.0, 2.2, 2.55, 0.6, 'SERVICIO TÉCNICO', {fondo: 0x3a3f46, tinta: 0xf2f2f2});
  aviso('frente', 17.1, 18.02, 0.45, 0.75, 0.6, 'Vamos con toda...!', {fondo: 0x3d2c78, tinta: 0xffffff});
  aviso('frente', 7.45, 8.05, 1.65, 2.25, 0.6, 'SE ARRIENDA', {fondo: 0xeeeeea, tinta: 0xc02a28});

  // ---------- Upper signs ----------
  caja(PB, W, Y2 + 0.03, Y2 + H - 0.03, -0.15, 0, 'liso', 0x25211f);
  aviso('frente', 14.2, 17.5, 3.83, 4.31, -0.17, 'APPLE EXPERTS CO', {fondo: 0x25211f, tinta: 0xe4e2dc});
  aviso('frente', 14.2, 17.7, 3.64, 3.81, -0.17, 'VENTA - REPARACIÓN DE DISPOSITIVOS APPLE', {fondo: 0x25211f, tinta: 0xd8d6d0});
  aviso('frente', 17.8, 18.95, 3.64, 3.84, -0.17, '@AppleExpertsCo', {fondo: 0x25211f, tinta: 0xd9b34a});
  // hexagonal emblem
  for (let i = 0; i < 6; i++) {
    const a = Math.PI * (i / 3 + 1 / 6), b = a + Math.PI / 3, cx = 18.35, cy = 4.08;
    cuad([cx + 0.22 * Math.cos(a), cy + 0.22 * Math.sin(a), -0.17], [cx + 0.22 * Math.cos(b), cy + 0.22 * Math.sin(b), -0.17],
      [cx + 0.17 * Math.cos(b), cy + 0.17 * Math.sin(b), -0.17], [cx + 0.17 * Math.cos(a), cy + 0.17 * Math.sin(a), -0.17], 'liso', 0xd8d6d0);
  }
  pano('der', 0.1, 5.5, Y2 + 0.05, Y2 + H - 0.05, W - 0.02, 'liso', 0x25211f);
  aviso('der', 0.3, 5.2, 3.72, 4.28, W - 0.005, 'APPLE EXPERTS CO', {fondo: 0x25211f, tinta: 0xe4e2dc});
  aviso('frente', 16.6, 18.2, 4.55, 4.85, -0.07, 'NUEVOS Y USADOS', {fondo: 0x15161a, tinta: 0xff5a4a});
  aviso('frente', 4.4, 5.35, 4.42, 5.04, -0.07, 'SE ARRIENDA', {fondo: 0xe9e9e6, tinta: 0xc02a28});

  // ---------- Black awning, left shop ----------
  inclinado(0, 4.4, 2.8, -1.4, 3.5, -0.06, 'liso', 0x1c1d21);
  cuad([0, 2.78, -1.4], [4.4, 2.78, -1.4], [4.4, 3.48, -0.06], [0, 3.48, -0.06], 'liso', 0x1c1d21);
  caja(0, 4.4, 2.58, 2.8, -1.42, -1.38, 'liso', 0x1c1d21);
  pano('frente', 0, 4.4, 2.6, 2.64, -1.43, 'liso', 0xd8d8d8);
  for (const x of [0.02, 4.38]) cuad([x, 2.78, -1.4], [x, 2.78, -0.06], [x, 3.48, -0.06], [x, 2.8, -1.4], 'liso', 0x1c1d21);

  // ---------- Right side ground floor ----------
  for (let i = 0; i < 6; i++) {
    const a = GZ + 0.35 + i * 2.8;
    ventana('der', a, a + 2.35, i % 2 ? 0.08 : 0.35, 2.6, GX, {vidrio: 0x5c6c74, marco: MARCO, nx: 2});
    caja(GX, GX + 0.12, 0, 2.75, a + 2.4, a + 2.75, 'liso', PIEDRA);
  }

  // ---------- Back: plain wall with ribbon windows ----------
  pano('fondo', 0, XR, 2.75, YR, D - 0.0, 'concreto', 0x85827c);
  for (let f = 0; f < 3; f++) {
    const y = Y2 + f * 3;
    rejilla(1, 18, y + 0.75, y + 2.2, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, D - 0.06, {vidrio: 0x35424a, marco: MARCO, nx: 2, saliente: 0.06});
    }, {margenX: 0.4, margenY: 0});
  }
}
