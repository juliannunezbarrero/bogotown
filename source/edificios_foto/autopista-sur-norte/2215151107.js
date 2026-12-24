export const medidas = { ancho: 23.3, fondo: 36.3, alto: 13.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dad6, GRIS = 0xb4b5b0, OSC = 0x2b2d2c, FONDO_L = 0x5f5a4b;
  const VERDE = 0x8fb0a8, VERDE2 = 0xb3cbc6, NARANJA = 0xe2532b, METAL = 0x8c8f8e;
  const TONOS = [0xa39c86, 0x979079, 0xada690, 0x9c957f, 0x8f8872];
  const XB = 36.1, Y0 = 3.1, YR = 10.7, YT = 11.2;
  const zf = x => 1.1 - (x - 6.7) * 1.1 / 16.6; // oblique front line

  // ---------- Main louvred volume ----------
  caja(6.8, 18.5, 0, Y0, 2.4, XB, 'liso', BLANCO);
  caja(18.5, 23.3, 0, Y0, 9, XB, 'concreto', 0x6d6c67);
  caja(22.9, 23.3, 0, Y0, 0.1, 9, 'concreto', GRIS);
  caja(6.8, 23.3, Y0, YR, 1.15, XB, 'liso', BLANCO);

  // Oblique wedge in front of the box
  const F = (x, y, o) => [x, y, zf(x) - o];
  cuad(F(6.8, Y0, 0), F(23.3, Y0, 0), F(23.3, YT, 0), F(6.8, YT, 0), 'liso', FONDO_L);
  cuad(F(6.8, Y0, 0), F(23.3, Y0, 0), [23.3, Y0, 1.2], [6.8, Y0, 1.2], 'liso', 0x77756c);
  cuad(F(6.8, YR, 0), F(23.3, YR, 0), [23.3, YR, 1.2], [6.8, YR, 1.2], 'concreto', 0x8f8f8a);
  pano('der', 0, 1.15, Y0, YT, 23.3, 'liso', BLANCO);

  // Glazing seen behind the louvres
  const vanos = [[8.2, 11.6], [12.4, 15.8], [16.6, 21.8]];
  const filas = [[8.4, 9.5], [5.5, 6.3]];
  for (const [y0, y1] of filas) for (const [a, b] of vanos)
    cuad(F(a, y0, 0.03), F(b, y0, 0.03), F(b, y1, 0.03), F(a, y1, 0.03), 'vidrio', 0x4a5452);

  // Horizontal slats, front and left return
  const N = 46, paso = (YT - Y0) / N, cortes = [6.8, 10.1, 13.4, 16.7, 20.0, 23.3];
  for (let i = 0; i < N; i++) {
    const y = Y0 + i * paso;
    const ym = y + paso / 2;
    let fino = false;
    for (const [y0, y1] of filas) if (ym > y0 && ym < y1) fino = true;
    const h = paso * (fino ? 0.48 : 0.7);
    for (let k = 0; k < 5; k++) {
      const a = cortes[k], b = cortes[k + 1], c = TONOS[(i * 3 + k * 2 + (i * k) % 3) % 5];
      const o = 0.09 + ((i + k) % 2) * 0.025;
      cuad(F(a, y, o), F(b, y, o), F(b, y + h, o), F(a, y + h, o), 'liso', c);
      cuad(F(a, y + h, o), F(b, y + h, o), F(b, y + h, 0), F(a, y + h, 0), 'liso', c);
      cuad(F(a, y, o), F(b, y, o), F(b, y, 0), F(a, y, 0), 'liso', 0x6f6957);
    }
    caja(6.72, 6.82, y, y + h, 1.12, 5.0, 'liso', TONOS[(i * 2) % 5]);
  }
  pano('izq', 1.1, 5.1, Y0, YT, 6.79, 'liso', FONDO_L);
  // Bottom and top edge trims
  for (const y of [Y0, YT - 0.1])
    cuad(F(6.8, y, 0.13), F(23.3, y, 0.13), F(23.3, y + 0.1, 0.13), F(6.8, y + 0.1, 0.13), 'metal', 0x858071);
  // Slat supports
  for (const x of cortes) {
    const a = Math.min(x, 23.24);
    cuad(F(a, Y0, 0.125), F(a + 0.06, Y0, 0.125), F(a + 0.06, YT, 0.125), F(a, YT, 0.125), 'metal', 0x827c6a);
  }

  // Small light arms above the sign
  for (let i = 0; i < 5; i++) {
    const x = 17.6 + i * 0.95, z = zf(x);
    caja(x, x + 0.05, 5.5, 5.95, z - 0.3, z - 0.24, 'metal', 0xd0d0ca);
    caja(x, x + 0.05, 5.5, 5.56, z - 0.3, z + 0.02, 'metal', 0xb0b0aa);
  }

  // ---------- Sign: orange logo + white lettering ----------
  caja(18.45, 22.85, 4.1, 4.95, -0.14, 0.34, 'liso', 0x8f8872);
  aviso('frente', 18.45, 22.85, 4.1, 4.95, -0.155, 'compensar', {fondo: 0x8f8872, tinta: 0xffffff});
  const disco = (cx, cy, r) => {
    const z = zf(cx) - 0.24, q = r * 0.414;
    caja(cx - q, cx + q, cy - q, cy + q, z + 0.01, zf(cx) + 0.05, 'liso', 0xb8401f);
    cuad([cx - q, cy + r, z], [cx + q, cy + r, z], [cx + r, cy + q, z], [cx - r, cy + q, z], 'liso', NARANJA);
    cuad([cx - r, cy + q, z], [cx + r, cy + q, z], [cx + r, cy - q, z], [cx - r, cy - q, z], 'liso', NARANJA);
    cuad([cx - r, cy - q, z], [cx + r, cy - q, z], [cx + q, cy - r, z], [cx - q, cy - r, z], 'liso', NARANJA);
  };
  disco(17.45, 5.12, 0.29);
  disco(18.02, 5.12, 0.29);
  disco(16.88, 4.6, 0.29);
  disco(17.45, 4.54, 0.29);
  disco(17.45, 3.96, 0.29);
  disco(18.02, 3.96, 0.29);

  // ---------- Recessed ground floor ----------
  pano('frente', 6.8, 18.5, 0, 0.35, 2.38, 'concreto', 0x8a8a85);
  ventana('frente', 7.4, 10.2, 0.4, 2.7, 2.4, {vidrio: 0x50605e, marco: METAL, nx: 3});
  ventana('frente', 10.9, 13.7, 0.4, 2.7, 2.4, {vidrio: 0x50605e, marco: METAL, nx: 3});
  ventana('frente', 16.5, 18.0, 0.02, 2.5, 2.4, {vidrio: 0x3c4846, marco: 0x55585a, nx: 2});
  for (const x of [10.4, 14.4]) caja(x, x + 0.3, 0, Y0, 1.3, 1.6, 'concreto', GRIS);
  // Garage passage
  pano('der', 2.4, 9, 0, Y0, 18.52, 'concreto', 0x85847e);
  pano('frente', 18.5, 22.9, 0, Y0, 8.97, 'liso', OSC);
  for (let i = 0; i < 9; i++)
    caja(18.8, 22.7, 0.1 + i * 0.3, 0.14 + i * 0.3, 8.92, 9, 'metal', 0x4a4d4d);
  caja(18.5, 22.9, 2.75, Y0, 1.2, 1.4, 'concreto', 0x9a9992);

  // ---------- Left glass volume (set back) ----------
  const ZL = 5.2;
  caja(0, 6.8, 0, 6.0, ZL, XB, 'liso', BLANCO);
  caja(0, 6.8, 6.0, 10.7, 6.8, XB, 'liso', BLANCO);
  techo(0, 6.8, ZL, 6.8, 6.02, 'concreto', 0x9b9b96);
  // First-floor curtain wall
  ventana('frente', 0.1, 6.7, 2.95, 5.95, ZL, {vidrio: VERDE, marco: 0xa9bcb7, grosor: 0.05, saliente: 0.05, nx: 4, ny: 2});
  // Tall glass parapet of the terrace
  for (let i = 0; i < 4; i++) {
    const a = 0.08 + i * 1.66;
    pano('frente', a, a + 1.62, 6.0, 7.6, ZL, 'vidrio', VERDE2);
    pano('fondo', a, a + 1.62, 6.0, 7.6, ZL + 0.02, 'vidrio', VERDE2);
  }
  for (let i = 0; i < 5; i++) {
    const a = Math.min(0.02 + i * 1.66, 6.72);
    caja(a, a + 0.06, 5.95, 7.6, ZL, ZL + 0.08, 'metal', 0xa9b5b2);
  }
  caja(0, 6.8, 7.56, 7.64, ZL - 0.02, ZL + 0.08, 'metal', 0xa9b5b2);
  caja(0, 0.06, 6.0, 7.6, ZL, 6.8, 'vidrio', VERDE2);
  // Upper setback floor
  ventana('frente', 3.3, 6.5, 6.4, 9.0, 6.8, {vidrio: 0x46555a, marco: 0x6f7474, nx: 3});
  ventana('frente', 0.6, 2.4, 6.05, 8.4, 6.8, {vidrio: 0x5d6f70, marco: 0x8b9090, nx: 2});
  pano('frente', 0, 6.8, 9.5, 9.54, 6.785, 'liso', 0xa5a7a4);
  // Ground shopfront and entrance
  caja(0, 6.8, 2.6, 2.95, ZL - 0.08, ZL + 0.1, 'liso', 0xe4e5e1);
  ventana('frente', 0.35, 3.5, 0.35, 2.55, ZL, {vidrio: 0x36413f, marco: 0xd5d6d2, nx: 3});
  caja(0.35, 3.5, 0.02, 0.33, ZL - 0.05, ZL + 0.05, 'liso', 0xb8492c);
  ventana('frente', 4.0, 6.4, 0.02, 2.55, ZL, {vidrio: 0x2f3937, marco: 0x9da19f, nx: 2});
  caja(3.6, 3.9, 0, 2.6, ZL - 0.07, ZL + 0.1, 'liso', 0xe4e5e1);

  // ---------- Right side: white panels with dark joints ----------
  for (const y of [5.8, 8.4]) pano('der', 0.02, XB, y, y + 0.06, 23.295, 'liso', 0x6a6c6b);
  for (let i = 1; i < 8; i++) pano('der', i * 4.5, i * 4.5 + 0.04, Y0, YR, 23.297, 'liso', 0xa9aba8);
  for (let i = 0; i < 5; i++) {
    const z = 11 + i * 5;
    ventana('der', z, z + 1.8, 9.0, 9.9, 23.23, {vidrio: 0x4f5c5e, marco: 0x858988, saliente: 0.05, nx: 2});
    pano('der', z, z + 1.8, 9.0, 9.9, 23.298, 'vidrio', 0x4f5c5e);
  }

  // ---------- Left side: party wall joints ----------
  for (const y of [3.0, 6.0]) caja(0, 0.03, y, y + 0.06, 7, XB, 'liso', 0xa3a5a2);

  // ---------- Back facade ----------
  for (const y of [0.9, 4.1, 7.7])
    rejilla(0.8, 22.5, y, y + 1.6, 7, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, XB, {vidrio: 0x5a686a, marco: 0x8b8f8e, nx: 2});
    }, {margenX: 0.6, margenY: 0.05});
  for (const y of [3.05, 6.6]) caja(0, 23.3, y, y + 0.12, XB - 0.02, XB + 0.06, 'liso', 0xa9aba8);

  // ---------- Roof ----------
  techo(6.8, 23.3, 1.15, XB, YR + 0.01, 'concreto', 0x8f8f8a);
  techo(0, 6.8, 6.8, XB, YR + 0.01, 'concreto', 0x969691);
  caja(23.1, 23.3, YR, YT, 0.05, XB, 'liso', 0xcfd0cc);
  caja(0, 23.3, YR, YT, XB - 0.2, XB, 'liso', 0xcfd0cc);
  caja(0, 0.2, YR, YT, 6.8, XB - 0.2, 'liso', 0xcfd0cc);
  caja(0, 6.8, YR, YT, 6.8, 7.0, 'liso', 0xdedfdb);
  caja(6.8, 7.0, YR, YT, 1.1, 7.0, 'liso', 0xa39c86);
  // Rear white stair / machine block
  caja(2.2, 8.8, YR, 13.2, 14, 21, 'liso', 0xd3d6d6);
  caja(2.1, 8.9, 13.2, 13.35, 13.9, 21.1, 'liso', 0xbfc2c1);
  for (let i = 1; i < 5; i++) pano('frente', 2.2 + i * 1.32, 2.23 + i * 1.32, YR, 13.2, 13.985, 'liso', 0xaeb2b1);
  ventana('der', 16, 18.4, 11.5, 12.6, 8.8, {vidrio: 0x566365, marco: 0x8b8f8e, nx: 3});
  // Skylights and air conditioning units
  for (let i = 0; i < 3; i++) {
    const z = 9 + i * 7;
    caja(13, 17, YR, 11.0, z, z + 2.2, 'metal', 0x9a9d9c);
    techo(13.1, 16.9, z + 0.1, z + 2.1, 11.02, 'vidrio', 0x8fa5a8);
  }
  for (let i = 0; i < 3; i++) {
    caja(19.3, 21, YR, 11.75, 12 + i * 3, 13.4 + i * 3, 'metal', 0xb5b8b6);
    pano('frente', 19.45, 20.85, 10.9, 11.6, 11.985 + i * 3, 'liso', 0x5c605f);
  }
}
