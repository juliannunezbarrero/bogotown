export const medidas = { ancho: 24, fondo: 34, alto: 20.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2a2b2f, NEGRO2 = 0x313237, JUNTA = 0x1c1d20;
  const GRIS = 0xb4b6b8, LAMINA = 0xa9adaf, LAMINA2 = 0x8d9193;
  const LAMA = 0x85888a, LAMA2 = 0x64676a, BLANCO = 0xe2e3e4;
  const VID = 0x33424a, VIDOSC = 0x1d252b, ACERO = 0x6d757c, TECHO = 0x77797a;

  // ---------- helpers ----------
  // stroke in a 2D plane (u right, v up), mapped to 3D by m
  function trazo(m, u1, v1, u2, v2, t, color) {
    const du = u2 - u1, dv = v2 - v1, L = Math.sqrt(du * du + dv * dv);
    const nu = -dv / L * t / 2, nv = du / L * t / 2;
    cuad(m(u1 + nu, v1 + nv), m(u2 + nu, v2 + nv), m(u2 - nu, v2 - nv), m(u1 - nu, v1 - nv), 'liso', color);
  }
  function logo(m, u, v, w, h, color) {
    const t = h * 0.24;
    const s = [[0.04, 0, 0.04, 1], [0.05, 0.38, 0.33, 0.95], [0.16, 0.6, 0.38, 0.06],
               [0.42, 0, 0.42, 1], [0.44, 0.08, 0.72, 0.94], [0.72, 0.94, 0.95, 0.02]];
    for (const q of s) trazo(m, u + q[0] * w, v + q[1] * h, u + q[2] * w, v + q[3] * h, t, color);
  }
  const enFrente = (p) => (u, v) => [u, v, p];
  const enDer = (p) => (u, v) => [p, v, u];

  // ---------- 1. curved showroom ----------
  const ZB = 7, N = 16;
  function curva(i, rx, rz) {
    const t = i / N * Math.PI / 2;
    const s = Math.pow(Math.max(0, Math.sin(t)), 0.8);
    const c = Math.pow(Math.max(0, Math.cos(t)), 0.8);
    return [0.1 + rx * s, ZB - rz * c];
  }
  const Y1 = 5.4, Y2 = 8.6, YR = 8.2;
  // rear body of the showroom and party wall
  caja(0.1, 15.45, 0, YR, ZB, 13.6, 'liso', GRIS);
  caja(0.1, 0.35, 0, YR, 0.9, ZB, 'concreto', 0x9a9b9b);
  pano('izq', 0.2, ZB, Y1, Y2, 0.1, 'liso', NEGRO);
  for (let i = 0; i < N; i++) {
    const a = curva(i, 15.4, 6.8), b = curva(i + 1, 15.4, 6.8);
    const c = curva(i, 14.9, 6.2), d = curva(i + 1, 14.9, 6.2);
    // black panelled fascia
    cuad([a[0], Y1, a[1]], [b[0], Y1, b[1]], [b[0], Y2, b[1]], [a[0], Y2, a[1]], 'liso', i % 2 ? NEGRO : NEGRO2);
    for (const y of [6.45, 7.5])
      cuad([a[0], y, a[1] - 0.02], [b[0], y, b[1] - 0.02], [b[0], y + 0.04, b[1] - 0.02], [a[0], y + 0.04, a[1] - 0.02], 'liso', JUNTA);
    // parapet cap
    cuad([a[0], Y2, a[1]], [b[0], Y2, b[1]], [d[0], Y2, d[1]], [c[0], Y2, c[1]], 'metal', 0x3a3c40);
    cuad([c[0], YR, c[1]], [d[0], YR, d[1]], [d[0], Y2, d[1]], [c[0], Y2, c[1]], 'liso', 0x4a4c50);
    // roof and soffit
    cuad([a[0], YR, 7.2], [a[0], YR, a[1]], [b[0], YR, b[1]], [b[0], YR, 7.2], 'concreto', TECHO);
    cuad([a[0], Y1, 7.2], [a[0], Y1, a[1]], [b[0], Y1, b[1]], [b[0], Y1, 7.2], 'liso', 0x55575a);
    // plinth, glass, white transom
    cuad([c[0], 0, c[1]], [d[0], 0, d[1]], [d[0], 0.3, d[1]], [c[0], 0.3, c[1]], 'concreto', 0x3c3d40);
    cuad([c[0], 0.3, c[1]], [d[0], 0.3, d[1]], [d[0], Y1, d[1]], [c[0], Y1, c[1]], 'vidrio', VID);
    cuad([c[0], 2.75, c[1] - 0.06], [d[0], 2.75, d[1] - 0.06], [d[0], 2.95, d[1] - 0.06], [c[0], 2.95, c[1] - 0.06], 'metal', 0xc9d2d0);
    // mullions and round-looking white columns
    if (i % 3 === 1) caja(c[0] - 0.13, c[0] + 0.13, 0, Y1, c[1] - 0.13, c[1] + 0.13, 'metal', 0xc9d2d0);
    else if (i > 0) caja(c[0] - 0.03, c[0] + 0.03, 0, Y1, c[1] - 0.05, c[1] + 0.05, 'metal', 0x4a5054);
  }
  // entrance doors on the curved glass
  {
    const c = curva(5, 14.9, 6.2), d = curva(6, 14.9, 6.2);
    const o = 0.08;
    cuad([c[0], 0, c[1] - o], [d[0], 0, d[1] - o], [d[0], 2.5, d[1] - o], [c[0], 2.5, c[1] - o], 'vidrio', VIDOSC);
    cuad([c[0], 2.4, c[1] - o - 0.03], [d[0], 2.4, d[1] - o - 0.03], [d[0], 2.6, d[1] - o - 0.03], [c[0], 2.6, c[1] - o - 0.03], 'metal', NEGRO);
    const mx = (c[0] + d[0]) / 2, mz = (c[1] + d[1]) / 2 - o;
    caja(mx - 0.04, mx + 0.04, 0, 2.5, mz - 0.04, mz + 0.04, 'metal', NEGRO);
  }
  // lettering that follows the curve
  const enCurva = (u, v) => {
    const s = Math.pow(Math.min(1, Math.max(0, (u - 0.1) / 15.4)), 1.25);
    const c = Math.sqrt(Math.max(0, 1 - s * s));
    return [u, v, ZB - 6.8 * Math.pow(c, 0.8) - 0.07];
  };
  logo(enCurva, 1.6, 6.3, 4.6, 1.4, 0xf0f0f0);
  {
    const letras = [
      [[0, 0, 0, 1], [0, 1, 0.35, 0.35], [0.35, 0.35, 0.7, 1], [0.7, 1, 0.7, 0]],
      [[0, 0.35, 0.45, 0.35], [0.45, 0.35, 0.45, 0.68], [0.45, 0.68, 0, 0.68], [0, 0.68, 0, 0], [0, 0, 0.45, 0]],
      [[0.12, 0, 0.12, 0.95], [0, 0.68, 0.3, 0.68]],
      [[0, 0, 0, 0.7], [0, 0.65, 0.28, 0.65]],
      [[0, 0, 0, 0.68], [0, 0.68, 0.45, 0.68], [0.45, 0.68, 0.45, 0], [0.45, 0, 0, 0]],
      [[0, 0, 0, 1], [0, 0.3, 0.38, 0.7], [0.1, 0.4, 0.4, 0]],
      [[0, 0, 0, 0.68], [0, 0.84, 0, 0.98]],
      [[0.45, 0, 0.45, 0.68], [0.45, 0.68, 0, 0.68], [0, 0.36, 0.45, 0.36], [0, 0.36, 0, 0], [0, 0, 0.45, 0]]
    ];
    const av = [0.92, 0.66, 0.46, 0.44, 0.66, 0.56, 0.2, 0.6];
    let u = 9.3;
    const e = 0.72;
    for (let k = 0; k < letras.length; k++) {
      for (const q of letras[k])
        trazo(enCurva, u + q[0] * e, 6.6 + q[1] * e, u + q[2] * e, 6.6 + q[3] * e, 0.1, 0xf0f0f0);
      u += av[k] * e;
    }
  }
  // side: slanted end of fascia and glass over the grey wall
  cuad([15.5, Y1, 7], [15.5, Y1, 9.2], [15.5, Y2, 8.5], [15.5, Y2, 7], 'liso', NEGRO);
  caja(15.2, 15.48, YR, Y2, 7, 8.5, 'liso', NEGRO);
  cuad([15.48, 0.3, 7], [15.48, 0.3, 8.6], [15.48, Y1, 7.9], [15.48, Y1, 7], 'vidrio', VID);
  caja(15.25, 15.45, YR, 8.35, 8.5, 13.6, 'metal', 0x8c8f91);
  for (const z of [10.2, 11.9]) pano('der', z, z + 0.03, 0, YR, 15.46, 'liso', 0x9fa1a3);
  logo(enDer(15.5), 9.5, 3.3, 1.7, 0.6, 0xdedfe0);
  caja(15.45, 15.55, 0.4, 4.6, 11.95, 13.1, 'liso', NEGRO);
  logo(enDer(15.58), 12.13, 2.9, 0.8, 0.32, 0xf0f0f0);
  // roof equipment
  caja(3, 5, YR, 9.2, 9, 10.6, 'metal', 0x9a9d9f);
  caja(6.2, 7.6, YR, 9.0, 9.2, 10.6, 'metal', 0x9a9d9f);

  // ---------- 2. rear tower with metal cladding ----------
  const TZ = 14, TH = 15.6;
  caja(0.3, 8.5, 0, TH, TZ, 26, 'metal', LAMINA);
  caja(8.5, 12.4, 0, TH, 20, 26, 'metal', LAMINA);
  caja(0.3, 8.5, YR - 0.4, YR, 13.6, TZ, 'metal', LAMINA2);
  for (let x = 0.7; x < 8.4; x += 0.4) pano('frente', x, x + 0.05, YR, TH, TZ - 0.02, 'metal', LAMINA2);
  for (let z = 14.6; z < 25.8; z += 0.6) pano('izq', z, z + 0.05, 0, TH, 0.28, 'metal', LAMINA2);
  caja(0.25, 8.5, TH, TH + 0.15, TZ - 0.05, TZ + 0.2, 'metal', LAMINA2);
  caja(0.25, 0.5, TH, TH + 0.15, TZ + 0.2, 26, 'metal', LAMINA2);
  ventana('frente', 2.3, 3.8, 12.9, 14.9, TZ - 0.02, { vidrio: VIDOSC, marco: 0x55595c, nx: 2, ny: 2 });
  for (let k = 0; k < 2; k++)
    ventana('izq', 17, 20, 9.4 + k * 3, 11 + k * 3, 0.28, { vidrio: VIDOSC, marco: 0x55595c, nx: 3 });

  // black glazed circulation volume with metal crown
  caja(8.5, 12.5, 0, 14.5, 13.6, 20, 'liso', NEGRO);
  caja(8.45, 12.6, 14.5, 16, 13.5, 20.1, 'metal', LAMINA);
  for (let x = 8.8; x < 12.5; x += 0.4) pano('frente', x, x + 0.05, 14.5, 16, 13.48, 'metal', LAMINA2);
  for (let z = 13.8; z < 20; z += 0.4) pano('der', z, z + 0.05, 14.5, 16, 12.62, 'metal', LAMINA2);
  for (let k = 0; k < 5; k++) {
    const y = 0.3 + k * 2.85;
    ventana('der', 14.0, 19.8, y, y + 2.45, 12.5, { vidrio: VIDOSC, marco: 0x24262a, nx: 3 });
    pano('der', 13.6, 20, y + 2.52, y + 2.76, 12.53, 'metal', 0x5b5f63);
    if (y > 8) {
      ventana('frente', 8.7, 12.2, y, y + 2.45, 13.6, { vidrio: VIDOSC, marco: 0x24262a, nx: 2 });
      pano('frente', 8.5, 12.5, y + 2.52, y + 2.7, 13.57, 'metal', 0x3d4044);
    }
  }
  caja(12.4, 12.65, 0, 14.5, 13.6, 13.85, 'metal', 0xd5d8d8);

  // rooftop KIA box
  caja(3.9, 8.4, TH, 19, 14.1, 19.6, 'liso', NEGRO);
  for (let k = 1; k < 4; k++) {
    pano('frente', 3.9 + k * 1.125, 3.93 + k * 1.125, TH, 19, 14.08, 'liso', JUNTA);
    pano('der', 14.1 + k * 1.375, 14.13 + k * 1.375, TH, 19, 8.42, 'liso', JUNTA);
  }
  logo(enFrente(14.03), 4.6, 17.0, 3.1, 0.95, 0xf0f0f0);
  logo(enDer(8.47), 15.2, 17.0, 3.3, 0.95, 0xf0f0f0);
  caja(8.0, 8.06, 19, 20.2, 19.2, 19.26, 'metal', 0xc8c8c8);
  caja(7.85, 8.2, 19.8, 19.95, 19.2, 19.26, 'metal', 0xc8c8c8);
  caja(9.2, 11, 16, 16.9, 16, 18, 'metal', 0x8f9294);

  // ---------- 3. louvered stair tower ----------
  caja(12.4, 17, 0, 14.6, 20, 26, 'metal', LAMA);
  caja(12.4, 17.12, 14.6, 14.85, 19.88, 26, 'metal', 0x6f7376);
  for (let y = 0.3; y < 9.8; y += 0.32) {
    pano('frente', 12.5, 17, y, y + 0.1, 19.97, 'metal', LAMA2);
    pano('der', 20, 22.5, y, y + 0.1, 17.03, 'metal', LAMA2);
  }
  for (let k = 0; k < 2; k++) {
    const y = 9.95 + k * 2.3;
    ventana('frente', 12.7, 14.7, y, y + 1.85, 20, { vidrio: 0x66767c, marco: 0xb9bcbc, nx: 2 });
    ventana('frente', 14.9, 16.9, y, y + 1.85, 20, { vidrio: 0x66767c, marco: 0xb9bcbc, nx: 2 });
    ventana('der', 20.15, 22.35, y, y + 1.85, 17, { vidrio: 0x66767c, marco: 0xb9bcbc, nx: 2 });
    caja(12.5, 17.06, y + 1.93, y + 2.2, 19.94, 20, 'metal', 0xa3a7a8);
  }

  // ---------- 4. "Usados Certificados" block ----------
  const UZ = 22.5, UB = 33.8, UH = 14;
  caja(17, 23.45, 0, UH - 0.3, UZ, UB, 'metal', LAMA);
  caja(17, 23.6, 0, UH, UZ - 0.12, UZ + 0.2, 'liso', NEGRO);
  for (const x of [19.2, 21.4]) pano('frente', x, x + 0.03, 0, UH, UZ - 0.14, 'liso', JUNTA);
  for (const y of [3.5, 7, 10.5]) pano('frente', 17, 23.6, y, y + 0.03, UZ - 0.14, 'liso', JUNTA);
  logo(enFrente(UZ - 0.19), 17.9, 12.0, 4.6, 0.95, 0xf0f0f0);
  aviso('frente', 17.4, 20.9, 8.35, 9.05, UZ - 0.17, 'Usados', { fondo: NEGRO, tinta: 0xf0f0f0 });
  aviso('frente', 17.4, 22.0, 7.6, 8.3, UZ - 0.17, 'Certificados', { fondo: NEGRO, tinta: 0xf0f0f0 });
  // white portal wrapping the side
  caja(23.4, 23.9, 0, UH, UZ - 0.12, 24.1, 'liso', BLANCO);
  caja(23.4, 23.9, 0, UH, 32.4, UB, 'liso', BLANCO);
  caja(23.4, 23.9, 11.2, UH, 24.1, 32.4, 'liso', BLANCO);
  caja(17, 23.4, UH - 0.3, UH, UB - 0.2, UB, 'liso', BLANCO);
  caja(17, 17.2, UH - 0.3, UH, UZ + 0.2, UB - 0.2, 'liso', NEGRO);
  for (const z of [26, 28.5, 31]) pano('der', z, z + 0.03, 11.2, UH, 23.91, 'liso', 0xbfc1c2);
  logo(enDer(23.95), 26.4, 12.2, 3.2, 0.85, 0x77797c);
  for (let y = 3.3; y < 11.1; y += 0.3) pano('der', 24.1, 32.4, y, y + 0.1, 23.48, 'metal', LAMA2);
  caja(23.45, 23.65, 10.7, 11.2, 24.1, 32.4, 'metal', 0x4d5053);
  ventana('der', 24.3, 26.6, 0.1, 2.9, 23.45, { vidrio: VID, marco: 0x3a3d40, nx: 2 });
  ventana('der', 29.8, 32.2, 0.1, 2.9, 23.45, { vidrio: VID, marco: 0x3a3d40, nx: 2 });
  pano('der', 26.8, 29.6, 0, 3, 23.49, 'metal', 0x73777a);
  for (let y = 0.3; y < 3; y += 0.3) pano('der', 26.8, 29.6, y, y + 0.05, 23.51, 'metal', LAMA2);
  caja(23.45, 23.6, 3.1, 5.9, 26.5, 27.7, 'liso', 0xd3a548);
  caja(23.45, 23.6, 3.1, 5.9, 28.0, 29.2, 'liso', NEGRO);
  logo(enDer(23.64), 28.2, 4.4, 0.8, 0.3, 0xf0f0f0);
  caja(23.45, 23.8, 7.9, 8.4, 28, 28.4, 'metal', 0x303234);
  aviso('der', 32.55, 33.65, 3.4, 6.2, 23.92, 'Usados', { fondo: 0x6a6d71, tinta: 0xf0f0f0 });
  caja(18.5, 20.5, UH - 0.3, 14.5, 27, 29, 'metal', 0x9a9d9f);

  // ---------- 5. steel car-parking rack ----------
  const RX0 = 15.7, RX1 = 21.7, RZ0 = 14.3, RZ1 = 20;
  for (let i = 0; i < 4; i++) {
    const x = RX0 + i * (RX1 - RX0 - 0.18) / 3;
    for (const z of [RZ0, 17.1, RZ1 - 0.18]) caja(x, x + 0.18, 0, 5.9, z, z + 0.18, 'metal', ACERO);
  }
  for (const y of [1.9, 3.8, 5.6]) {
    caja(RX0, RX1, y, y + 0.08, RZ0, RZ1, 'metal', 0x565c61);
    caja(RX0 - 0.05, RX1 + 0.05, y - 0.16, y + 0.12, RZ0 - 0.06, RZ0 + 0.06, 'metal', 0x858d94);
    caja(RX1 - 0.06, RX1 + 0.06, y - 0.16, y + 0.12, RZ0, RZ1, 'metal', 0x858d94);
    caja(RX0 - 0.06, RX0 + 0.06, y - 0.16, y + 0.12, RZ0, RZ1, 'metal', 0x858d94);
  }
  for (let k = 0; k < 2; k++)
    trazo(enDer(RX1 + 0.02), RZ0 + 0.1, 0.1 + k * 1.9, 17.1, 1.8 + k * 1.9, 0.07, ACERO);
  caja(17.6, 18.9, 4.0, 6.5, RZ0 - 0.14, RZ0 - 0.04, 'liso', NEGRO);
  logo(enFrente(RZ0 - 0.18), 17.8, 5.1, 0.9, 0.35, 0xf0f0f0);

  // ---------- 6. rear volumes and back facade ----------
  caja(0.3, 12.4, 0, 12, 26, UB, 'concreto', 0xa3a5a5);
  caja(12.4, 17, 0, 9, 26, UB, 'concreto', 0x989a9a);
  caja(0.3, 12.4, 12, 12.4, UB - 0.2, UB, 'concreto', 0x8c8e8e);
  caja(0.3, 0.5, 12, 12.4, 26, UB - 0.2, 'concreto', 0x8c8e8e);
  rejilla(0.8, 12, 3.4, 11.8, 4, 3, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, UB, { vidrio: VID, marco: 0x55595c, nx: 2 });
  }, { margenX: 0.5, margenY: 0.6 });
  pano('fondo', 2, 5.2, 0, 2.9, UB + 0.02, 'metal', 0x73777a);
  ventana('fondo', 13.3, 16.1, 4.6, 6.4, UB, { vidrio: VID, marco: 0x55595c, nx: 2 });
  pano('fondo', 14, 15.1, 0, 2.2, UB + 0.02, 'metal', 0x4a4d50);
  for (let y = 0.5; y < 13.5; y += 0.6) pano('fondo', 17.2, 23.3, y, y + 0.08, UB + 0.02, 'metal', LAMA2);
}
