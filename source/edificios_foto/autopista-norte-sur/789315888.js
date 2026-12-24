export const medidas = { ancho: 36.1, fondo: 16.4, alto: 31 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 36.1, XR = 36.04, ZB = 16.3;
  const XL = 0.8;                 // left edge of the main volume (louvre strip beside it)
  const G0 = 5.6, G1 = 31.4;      // curtain wall extent
  const YB = 3.6, YS = 5.2, H = 3.15, N = 7;
  const YT = YS + N * H;          // 27.25
  const YP = 28.4;                // parapet top
  const ZG = 0.12;                // glass plane
  const ZR = 1.3;                 // recessed ground floor
  const ST = 0x4b535d, ST2 = 0x434b55, ST3 = 0x555d67, JO = 0x343a42;
  const GL = 0x3b474d, DARK = 0x171a1d, MET = 0x2a2f33, WHITE = 0xf0f0ec;
  const hash = (i, j) => (i * 37 + j * 61 + i * j * 13) % 17;

  // ---------- massing ----------
  caja(0, XR, 0, YB, ZR, ZB, 'liso', 0x2c3136);
  caja(XL, XR, YB, YT, ZG, ZB, 'liso', ST);
  caja(XL, G0, YB, YT, 0, ZG + 0.05, 'liso', ST);
  caja(G1, XR, YB, YT, 0, ZG + 0.05, 'liso', ST);
  // left strip: stone below, white louvres above
  caja(0, XL, YB, 9.7, 0, ZB, 'liso', ST);
  caja(0.05, XL, 9.7, 21.6, 0.2, 4, 'metal', 0xa9adad);
  for (let k = 0; k < 48; k++) {
    const y = 9.8 + k * 0.245;
    caja(0.05, XL, y, y + 0.12, 0.1, 0.22, 'metal', 0xd9dcda);
  }
  // soffit
  cuad([0, YB, 0], [XR, YB, 0], [XR, YB, ZR], [0, YB, ZR], 'liso', 0x3a3f44);

  // ---------- parapet and roof ----------
  techo(XL, XR, 0, ZB, YT + 0.02, 'concreto', 0x7d7f7e);
  caja(XL, XR, YT, YP, 0, 0.3, 'liso', ST);
  caja(XL, XR, YT, YP, ZB - 0.25, ZB, 'liso', ST);
  caja(XL, XL + 0.25, YT, YP, 0.3, ZB - 0.25, 'liso', ST);
  caja(XR - 0.25, XR, YT, YP, 0.3, ZB - 0.25, 'liso', ST);
  caja(XL, XR, YP, YP + 0.08, -0.05, 0.36, 'metal', 0x2b3036);
  caja(XL, XR, YP, YP + 0.08, ZB - 0.3, ZB, 'metal', 0x2b3036);
  caja(XL, XL + 0.3, YP, YP + 0.08, 0.36, ZB - 0.3, 'metal', 0x2b3036);
  caja(XR - 0.3, XR, YP, YP + 0.08, 0.36, ZB - 0.3, 'metal', 0x2b3036);
  caja(XL, XR, YT + 0.02, YT + 0.12, -0.04, 0.02, 'liso', 0x23282d);
  for (let x = 2.4; x < 35.5; x += 1.6) pano('frente', x, x + 0.02, YT + 0.12, YP, -0.012, 'liso', JO);
  // stair / lift core and plant
  caja(13, 19.5, YT, 30, 9, 14.5, 'concreto', 0x74797c);
  techo(12.9, 19.6, 8.9, 14.6, 30.03, 'concreto', 0x8a8c8a);
  pano('frente', 14, 15, YT + 0.05, YT + 2.1, 8.97, 'metal', 0x555b60);
  for (let i = 0; i < 3; i++) {
    caja(22 + i * 2.6, 23.8 + i * 2.6, YT, YT + 1.2, 10, 11.6, 'metal', 0xb0b3b2);
    techo(22.2 + i * 2.6, 23.6 + i * 2.6, 10.2, 11.4, YT + 1.22, 'metal', 0x4a4e51);
  }
  // telecom antennas near the front edge
  for (let i = 0; i < 4; i++) {
    const x = 23.6 + i * 1.1, z = 1.4 + (i % 2) * 0.9, t = 30.4 + (i % 3) * 0.28;
    caja(x, x + 0.1, YT, t, z, z + 0.1, 'metal', 0x9a9d9e);
    caja(x - 0.1, x + 0.2, t - 1.9, t - 0.1, z - 0.14, z + 0.02, 'liso', 0xd5d7d6);
  }
  caja(23.6, 27, 28.9, 28.98, 1.43, 1.5, 'metal', 0x9a9d9e);
  caja(23.6, 27, 28.9, 28.98, 2.32, 2.39, 'metal', 0x9a9d9e);

  // ---------- stone cladding ----------
  const CH = H / 4;
  function piedra(cara, a0, a1, y0, y1, p, d, largo) {
    let r = 0;
    for (let y = y0; y < y1 - 0.05; y += CH, r++) {
      const yt = Math.min(y + CH, y1);
      let c = 0;
      for (let a = a0 - (r % 3) * largo / 3; a < a1; a += largo, c++) {
        const b0 = Math.max(a, a0), b1 = Math.min(a + largo, a1);
        if (b1 - b0 < 0.1) continue;
        const h = hash(r + 1, c + 2);
        if (h < 4) pano(cara, b0, b1, y, yt, p + d * 0.006, 'liso', h < 2 ? ST2 : ST3);
        if (a > a0 + 0.05) pano(cara, a, a + 0.02, y, yt, p + d * 0.012, 'liso', JO);
      }
      if (r > 0) pano(cara, a0, a1, y - 0.012, y + 0.012, p + d * 0.014, 'liso', JO);
    }
  }
  piedra('frente', XL, G0, YB, YT, 0, -1, 1.6);
  piedra('frente', G1, XR, YB, YT, 0, -1, 1.55);
  piedra('der', 0, ZB, YB, YT, XR, 1, 2.7);
  piedra('izq', 0, ZB, 9.7, YT, XL, -1, 2.7);
  for (let y = YB + CH; y < 9.6; y += CH) pano('frente', 0, XL, y - 0.012, y + 0.012, -0.014, 'liso', JO);

  // ---------- curtain wall ----------
  const NC = 18, CW = (G1 - G0) / NC;
  const tonos = [GL, 0x37434a, 0x414d52, 0x3d4a50];
  for (let i = 0; i < NC; i++) {
    const a = G0 + i * CW;
    pano('frente', a, a + CW, YB, YS, ZG - 0.02, 'vidrio', 0x20282c);
    for (let j = 0; j < N; j++) {
      const y = YS + j * H;
      pano('frente', a, a + CW, y, y + 0.65, ZG - 0.02, 'vidrio', 0x344047);
      pano('frente', a, a + CW, y + 0.65, y + H, ZG - 0.02, 'vidrio', tonos[hash(i, j) % 4]);
    }
    if (i > 0) pano('frente', a - 0.015, a + 0.015, YB, YT, ZG - 0.035, 'metal', MET);
  }
  for (let j = 0; j < N; j++) {
    const y = YS + j * H;
    pano('frente', G0, G1, y - 0.02, y + 0.02, ZG - 0.04, 'metal', MET);
    pano('frente', G0, G1, y + 0.63, y + 0.66, ZG - 0.04, 'metal', MET);
    pano('frente', G0, G1, y + 2.55, y + 2.575, ZG - 0.04, 'metal', MET);
  }
  caja(G0, G1, YB, YB + 0.1, -0.02, ZG, 'metal', 0x202428);
  caja(G0 - 0.04, G0 + 0.04, YB, YT, -0.03, ZG, 'metal', 0x202428);
  caja(G1 - 0.04, G1 + 0.04, YB, YT, -0.03, ZG, 'metal', 0x202428);

  // narrow vertical vents, scattered as in the photos
  const rejas = [
    [], [2, 6], [2, 4, 6, 8, 10, 12, 14], [4, 8, 14],
    [6, 8, 10, 14, 16], [2, 8, 10, 12, 14], [2, 4]
  ];
  for (let j = 0; j < N; j++) {
    for (const c of rejas[j]) {
      const x = G0 + c * CW, y0 = YS + j * H + 0.66, y1 = y0 + 1.88;
      caja(x, x + 0.4, y0, y1, -0.1, ZG, 'metal', 0x4d5458);
      pano('frente', x + 0.05, x + 0.28, y0 + 0.05, y1 - 0.05, -0.11, 'vidrio', 0x101315);
      caja(x + 0.33, x + 0.4, y0, y1, -0.2, -0.1, 'metal', 0xa3a8a9);
    }
  }
  // closed vents, barely visible in the glass
  for (const q of [[2, 0], [2, 3], [6, 0], [12, 1], [16, 2], [4, 5]]) {
    const x = G0 + q[0] * CW, y0 = YS + q[1] * H + 0.66;
    pano('frente', x, x + 0.4, y0, y0 + 1.88, ZG - 0.045, 'vidrio', 0x566267);
  }

  // ---------- signs on the glass band ----------
  const zs = 0.02;
  function rombo(x, y, r, z, col) {
    cuad([x - r, y, z], [x, y - r, z], [x + r, y, z], [x, y + r, z], 'liso', col);
  }
  rombo(6.5, 4.4, 0.5, zs, WHITE);
  rombo(6.5, 4.4, 0.2, zs - 0.015, 0x4a5358);
  aviso('frente', 7.1, 11.4, 4.02, 4.76, zs, 'Banco de Occidente', {fondo: 0x20282c, tinta: 0xf4f4f0});
  aviso('frente', 19.9, 21.9, 4.0, 4.7, zs, 'Gou', {fondo: 0x20282c, tinta: 0xf4f4f0});
  aviso('frente', 25.6, 30.4, 3.95, 4.95, zs, 'NORTH West 94', {fondo: 0x20282c, tinta: 0xf6f4ea});

  // vertical lettering on the right stone strip, plus its emblem
  const txt = 'JANET SOLIS IPS', cx = (G1 + XR) / 2 - 0.1;
  for (let k = 0; k < txt.length; k++) {
    if (txt[k] === ' ') continue;
    const yt = 25 - k * 0.72;
    aviso('frente', cx - 0.4, cx + 0.4, yt - 0.7, yt, -0.03, txt[k], {fondo: ST, tinta: 0xffffff});
  }
  const ly = 13.1;
  cuad([cx - 0.85, ly - 0.05, -0.05], [cx, ly - 0.75, -0.05], [cx + 0.85, ly - 0.05, -0.05], [cx, ly + 0.2, -0.05], 'liso', WHITE);
  for (let k = 0; k < 8; k++) {
    const a = k * Math.PI / 4, b = a + Math.PI / 4, R = 0.42, yy = ly + 0.3;
    cuad([cx, yy, -0.07], [cx + R * Math.cos(a), yy + R * Math.sin(a), -0.07],
      [cx + R * Math.cos((a + b) / 2), yy + R * Math.sin((a + b) / 2), -0.07],
      [cx + R * Math.cos(b), yy + R * Math.sin(b), -0.07], 'liso', 0xe4e4df);
  }

  // ---------- recessed ground floor ----------
  caja(0, 1.5, 0, YB, 0.9, ZR, 'liso', 0x30353a);
  caja(35.3, XR, 0, YB, 0.05, ZR, 'liso', 0x3a4149);
  caja(1.5, 35.3, 0, 0.12, ZR - 0.1, ZR, 'concreto', 0x6d6e6c);
  caja(1.5, 35.3, 2.75, 2.85, ZR - 0.1, ZR, 'metal', 0x3a3f43);
  const vanos = [1.5, 3.3, 5.1, 6.9, 8.7, 10.5, 12.3, 14.1, 15.9, 17.7, 19.5, 21.3, 23.1, 24.9, 26.7, 28.5, 30.2, 32.7, 35.3];
  for (let i = 0; i < vanos.length - 1; i++) {
    const a = vanos[i], b = vanos[i + 1];
    const col = i >= 16 ? 0x6d8580 : 0x2f3b3f;
    ventana('frente', a, b, 0.12, 2.75, ZR, {vidrio: col, marco: 0x3b4145, grosor: 0.05, saliente: 0.05});
    ventana('frente', a, b, 2.85, YB, ZR, {vidrio: 0x2a3438, marco: 0x3b4145, grosor: 0.05, saliente: 0.05});
  }
  // structural columns, dark
  for (const x of [5.1, 14.1, 23.1, 30.2]) caja(x - 0.14, x + 0.14, 0, YB, ZR - 0.2, ZR, 'liso', 0x24282c);
  // entrance doors with steel handles
  for (const x of [7.8, 18.6, 25.8, 27.6]) {
    pano('frente', x - 0.03, x + 0.03, 0.12, 2.75, ZR - 0.07, 'metal', 0x6a7074);
    for (const s of [-0.16, 0.1]) caja(x + s, x + s + 0.05, 0.8, 1.8, ZR - 0.13, ZR, 'metal', 0xc2c5c6);
  }
  const zp = ZR - 0.075;
  // bank frontage
  aviso('frente', 5.4, 8.5, 2.95, 3.45, zp, 'Banco de Occidente', {fondo: 0x20282c, tinta: 0xc9d0d2});
  rombo(2.5, 2.2, 0.3, zp, 0xc9d0d2);
  // white hoarding and blue totem
  for (let i = 0; i < 3; i++) caja(10.6 + i * 1.15, 11.72 + i * 1.15, 0, 2.6, ZR - 0.16, ZR, 'liso', i % 2 ? 0xd3dad6 : 0xdde2de);
  caja(14.4, 15.5, 0, 2.7, ZR - 0.22, ZR, 'liso', 0x1f3fd0);
  pano('frente', 14.6, 15.3, 0.7, 1.4, ZR - 0.235, 'liso', 0xe8ecf6);
  pano('frente', 14.6, 15.3, 1.8, 2.2, ZR - 0.235, 'liso', 0x9fb4f2);
  // middle shops
  pano('frente', 20.0, 20.8, 0.5, 1.8, zp, 'liso', 0x3a8f93);
  pano('frente', 22.0, 22.7, 0.4, 1.7, zp, 'liso', 0xcfd6d2);
  // main entrance
  aviso('frente', 25.0, 26.6, 3.0, 3.45, zp, '94-23', {fondo: 0x2a3438, tinta: 0xe8e8e2});
  pano('frente', 28.6, 29.0, 1.5, 2.2, zp, 'liso', 0xd8e2e4);
  aviso('frente', 29.1, 29.75, 1.9, 2.55, zp - 0.03, 'P', {fondo: 0x1d4fae, tinta: 0xffffff});
  aviso('frente', 28.95, 29.95, 1.35, 1.8, zp - 0.03, 'Parqueadero', {fondo: 0x20262b, tinta: 0xffffff});
  pano('frente', 29.3, 29.95, 0.15, 1.2, zp - 0.01, 'liso', 0xd9572c);
  // health shop on the right
  aviso('frente', 32.95, 35.1, 2.0, 2.6, zp, 'Especializados', {fondo: 0xcbd8d2, tinta: 0xc0455c});
  pano('frente', 30.4, 32.5, 0.15, 0.55, zp, 'liso', 0xe0602f);
  for (let i = 0; i < 3; i++) {
    const x = 30.45 + i * 0.7;
    pano('frente', x, x + 0.6, 0.6, 1.5, zp, 'liso', i === 1 ? 0xe9efea : 0x2f9a86);
    pano('frente', x + 0.1, x + 0.5, 0.85, 1.2, zp - 0.012, 'liso', i === 1 ? 0x2f9a86 : 0xdfeee9);
  }
  pano('frente', 32.85, 33.7, 0.15, 1.5, zp, 'liso', 0xdd6a35);
  pano('frente', 33.85, 35.15, 0.15, 1.5, zp, 'liso', 0x2d7f9d);
  pano('frente', 34.0, 35.0, 0.8, 1.3, zp - 0.012, 'liso', 0xd6e8ec);
  // soffit downlights
  for (let x = 2.4; x < 35; x += 1.8)
    cuad([x, YB - 0.015, 0.55], [x + 0.18, YB - 0.015, 0.55], [x + 0.18, YB - 0.015, 0.73], [x, YB - 0.015, 0.73], 'liso', 0xf3efdc);

  // ---------- back facade (inferred) ----------
  rejilla(2.5, 34.5, YS, YT, 10, N, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.85, y1 - 0.55, ZB, {vidrio: 0x3f4c52, marco: 0x2c3135, saliente: 0.05, nx: 2});
  }, {margenX: 0.45, margenY: 0});
  for (let j = 0; j <= N; j++) pano('fondo', XL, XR, YS + j * H - 0.03, YS + j * H + 0.03, ZB + 0.012, 'liso', JO);
  pano('fondo', 4, 7, 0, 2.7, ZB + 0.02, 'metal', 0x5b6165);
  pano('fondo', 16, 17.1, 0, 2.2, ZB + 0.02, 'metal', 0x4a5054);
  for (let i = 0; i < 4; i++)
    ventana('fondo', 20 + i * 3.4, 22.2 + i * 3.4, 1.5, 2.8, ZB, {vidrio: 0x3f4c52, marco: 0x2c3135, saliente: 0.05});
}
