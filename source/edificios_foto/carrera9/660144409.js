export const medidas = { ancho: 14.8, fondo: 24.7, alto: 8.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const L = 0.1, R = 14.7, B = 24.6;
  const GRIS = 0x8d8f93, GRIS2 = 0x84868a, JUNTA = 0x63656a, ROSA = 0xa3979a;
  const METAL = 0x96989b, VID = 0x2b3632, OSC = 0x33353a, BLANCO = 0xd8d9d8;
  const H = 7.6, YB = 5.9, YR = 6.9, ZC = 0.9;

  // ---------- Massing ----------
  caja(L, R, 0, YR, ZC, B, 'liso', GRIS2);
  // fascia band, slightly projecting
  caja(L, R, YB, H, -0.25, ZC, 'liso', GRIS);
  // piers
  caja(L, 0.6, 0, YB, 0, ZC, 'liso', GRIS);
  caja(5, 6, 0, YB, 0, ZC, 'liso', GRIS);
  caja(13.6, R, 0, YB, 0, ZC, 'liso', GRIS);
  // solid base under the large shop window
  caja(6, 13.6, 0, 1.85, 0, ZC, 'liso', GRIS);
  // recessed entrance wall and projecting slab
  caja(0.6, 5, 0, 2.9, 0.5, ZC, 'liso', GRIS2);
  caja(L, 6, 2.9, 3.15, -0.6, ZC, 'liso', GRIS);
  caja(6, 6.4, 2.9, 3.15, -0.6, 0.45, 'liso', GRIS);

  // ---------- Parapets and roof ----------
  caja(L, L + 0.2, YR, H, ZC, B, 'liso', ROSA);
  caja(R - 0.2, R, YR, H, ZC, B, 'liso', GRIS2);
  caja(L + 0.2, R - 0.2, YR, H, B - 0.2, B, 'liso', GRIS2);
  techo(L + 0.2, R - 0.2, ZC, B - 0.2, YR + 0.02, 'concreto', 0x77777a);
  caja(3, 4.4, YR, 7.5, 12, 13, 'metal', 0xb4b6b8);
  caja(5, 6.4, YR, 7.5, 12, 13, 'metal', 0xb4b6b8);
  caja(8.5, 11.5, YR, 7.2, 8, 11, 'liso', 0x9a9c9e);
  techo(8.65, 11.35, 8.15, 10.85, 7.22, 'vidrio', 0x3d4a50);

  // ---------- Inward-leaning shop windows ----------
  const zt = 0.08, zb = 0.65;
  function vitrina(x0, x1, y0, y1, n, alturas){
    const z = y => zb + (zt - zb) * (y - y0) / (y1 - y0);
    cuad([x0, y0, zb], [x1, y0, zb], [x1, y1, zt], [x0, y1, zt], 'vidrio', VID);
    for (let i = 0; i <= n; i++){
      const w = 0.025;
      const x = Math.min(x1 - w, Math.max(x0 + w, x0 + (x1 - x0) * i / n));
      const d = 0.05;
      cuad([x - w, y0, zb - d], [x + w, y0, zb - d], [x + w, y1, zt - d], [x - w, y1, zt - d], 'metal', 0x9aa39f);
      cuad([x - w, y0, zb - d], [x - w, y0, zb], [x - w, y1, zt], [x - w, y1, zt - d], 'metal', 0x7f8884);
      cuad([x + w, y0, zb - d], [x + w, y0, zb], [x + w, y1, zt], [x + w, y1, zt - d], 'metal', 0x7f8884);
      // spider fittings
      if (i > 0 && i < n) for (const y of alturas){
        const s = 0.13, t = 0.025, q = 0.065;
        cuad([x - s - t, y - s, z(y - s) - q], [x - s + t, y - s, z(y - s) - q],
             [x + s + t, y + s, z(y + s) - q], [x + s - t, y + s, z(y + s) - q], 'metal', 0xc3c7c6);
        cuad([x + s - t, y - s, z(y - s) - q], [x + s + t, y - s, z(y - s) - q],
             [x - s + t, y + s, z(y + s) - q], [x - s - t, y + s, z(y + s) - q], 'metal', 0xc3c7c6);
      }
    }
    for (const y of alturas)
      cuad([x0, y - 0.012, z(y - 0.012) - 0.015], [x1, y - 0.012, z(y - 0.012) - 0.015],
           [x1, y + 0.012, z(y + 0.012) - 0.015], [x0, y + 0.012, z(y + 0.012) - 0.015], 'metal', 0x66706c);
    caja(x0, x1, y0, y0 + 0.06, zb - 0.08, zb + 0.04, 'metal', METAL);
  }
  vitrina(0.6, 5, 3.15, YB, 3, [4.55]);
  vitrina(6, 13.6, 1.85, YB, 5, [3.1, 4.55]);

  // small signs standing on the sill
  caja(12.55, 13.5, 1.85, 2.55, 0.48, 0.66, 'liso', 0xe6ebe8);
  aviso('frente', 12.58, 13.47, 1.93, 2.52, 0.47, 'PIEL SB', { fondo: 0xe6ebe8, tinta: 0x1d5a50 });
  caja(9.3, 10.1, 1.85, 2.15, 0.5, 0.66, 'liso', 0xdfe3dc);

  // ---------- Ground floor: louvred gate and glass door ----------
  caja(0.7, 3.3, 0, 2.6, 0.42, 0.5, 'metal', 0x85878a);
  rejilla(0.75, 3.25, 0.08, 2.52, 4, 1, (a0, a1, y0, y1) => {
    pano('frente', a0, a1, y0, y1, 0.41, 'metal', BLANCO);
    for (let k = 0; k < 14; k++){
      const y = y0 + 0.1 + k * (y1 - y0 - 0.2) / 14;
      pano('frente', a0 + 0.07, a1 - 0.07, y, y + 0.08, 0.4, 'liso', 0x77797b);
    }
  }, { margenX: 0.03, margenY: 0 });
  caja(3.4, 3.85, 0, 2.9, 0.15, 0.5, 'liso', GRIS);
  ventana('frente', 3.95, 4.95, 0.03, 2.6, 0.5, { vidrio: 0x52695f, marco: 0xa5a9aa, grosor: 0.08 });
  caja(4.72, 4.77, 0.9, 1.6, 0.38, 0.5, 'metal', 0xd0d2d2);

  // ---------- Cladding joints, front ----------
  const jf = (a0, a1, y0, y1, p) => pano('frente', a0, a1, y0, y1, p, 'liso', JUNTA);
  jf(L, R, 6.73, 6.752, -0.26);
  for (let i = 1; i < 8; i++){
    const x = L + (R - L) * i / 8;
    jf(x - 0.01, x + 0.01, YB, H, -0.26);
  }
  jf(6, R, 0.9, 0.92, -0.01);
  jf(6, R, 1.4, 1.42, -0.01);
  for (let i = 0; i <= 5; i++){
    const x = 6 + 1.52 * i;
    jf(x - 0.01, x + 0.01, 0, 1.85, -0.01);
  }
  for (const y of [2.6, 3.6, 4.7]) jf(13.6, R, y, y + 0.02, -0.01);
  for (const y of [3.9, 4.9]) jf(5, 6, y, y + 0.02, -0.01);
  // metal coping
  caja(L, R, H - 0.04, H + 0.02, -0.28, -0.02, 'metal', 0xa2a4a7);

  // perforated vent in the base
  pano('frente', 10.5, 12.5, 0.1, 0.82, -0.02, 'metal', 0x9b9da0);
  for (let i = 0; i < 20; i++)
    pano('frente', 10.55 + i * 0.097, 10.59 + i * 0.097, 0.14, 0.78, -0.03, 'liso', 0x66686b);

  // ---------- Main lettering ----------
  aviso('frente', 4.4, 10.1, 6.0, 7.4, -0.28, 'Maritel del Nogal', { fondo: GRIS, tinta: 0x35292a });

  // ---------- Round downpipes ----------
  function tubo(cx, cz, r, y0, y1){
    const n = 8;
    for (let i = 0; i < n; i++){
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb2 = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb2], [xb, y1, zb2], [xa, y1, za], 'metal', METAL);
    }
  }
  for (const x of [0.32, 13.82]){
    tubo(x, -0.12, 0.13, 0, YB);
    for (const y of [0.5, 2.6, 4.6])
      caja(x - 0.16, x + 0.16, y, y + 0.06, -0.27, 0, 'metal', 0x808285);
  }

  // ---------- Stepped low wall by the entrance ----------
  caja(0.62, 0.82, 0, 2.1, -0.6, 0.5, 'concreto', 0x858688);
  caja(0.62, 0.82, 0, 1.4, -1.48, -0.6, 'concreto', 0x858688);
  pano('der', -1.46, 0, 0.25, 1.35, 0.83, 'liso', 0x222222);
  pano('der', -1.46, 0, 1.22, 1.35, 0.84, 'liso', 0xe0a02c);
  aviso('der', -1.44, -0.02, 0.45, 1.15, 0.85, 'Maritel P', { fondo: 0x222222, tinta: 0xffffff });

  // ---------- Left side: pinkish panels and three stacked windows ----------
  pano('izq', 0, 5.2, 0, YB, L - 0.01, 'liso', 0x96949a);
  pano('izq', -0.25, 5.2, YB, H, L - 0.01, 'liso', ROSA);
  for (let k = 1; k <= 11; k++){
    const y = k * 0.65;
    pano('izq', y > YB ? -0.25 : 0, 5.2, y, y + 0.02, L - 0.02, 'liso', JUNTA);
  }
  for (const z of [1.55, 3.55, 5.18])
    pano('izq', z, z + 0.02, 0, H, L - 0.02, 'liso', JUNTA);
  for (const [y0, y1] of [[1.82, 2.73], [3.13, 4.55], [4.9, 5.87]])
    ventana('izq', 1.9, 3.2, y0, y1, L - 0.02, { vidrio: 0x34403f, marco: 0x6f7276, grosor: 0.06, saliente: 0.05, nx: 2 });

  // ---------- Right side: blank party wall with panel joints ----------
  for (const y of [1.4, 2.6, 3.6, 4.7, 5.9])
    pano('der', ZC, 5.2, y, y + 0.02, R + 0.01, 'liso', JUNTA);
  pano('der', 5.2, B, 0, YR, R + 0.01, 'concreto', 0x7f7d7b);

  // ---------- Back ----------
  rejilla(1, 13.8, 3.9, 5.7, 5, 1, (a0, a1, y0, y1) =>
    ventana('fondo', a0, a1, y0, y1, B, { vidrio: 0x34403f, marco: 0x8d9093, nx: 2 }),
    { margenX: 0.4, margenY: 0.1 });
  ventana('fondo', 9, 12, 1.1, 2.5, B, { vidrio: 0x34403f, marco: 0x8d9093, nx: 3 });
  pano('fondo', 2, 3.2, 0, 2.2, B + 0.02, 'metal', 0x5c5f63);
  pano('fondo', L, R, 3.2, 3.24, B + 0.01, 'liso', JUNTA);

  // ---------- Floodlights on the parapet, security camera ----------
  function lampara(x){
    const w = 0.035;
    caja(x - 0.06, x + 0.06, H - 0.1, H + 0.1, -0.2, -0.05, 'metal', 0x55585c);
    const p = [H + 0.03, -0.1], q = [8.04, -1.0];
    for (const s of [-w, w])
      cuad([x + s, p[0] - w, p[1]], [x + s, p[0] + w, p[1]], [x + s, q[0] + w, q[1]], [x + s, q[0] - w, q[1]], 'metal', 0x6b6e72);
    for (const s of [-w, w])
      cuad([x - w, p[0] + s, p[1]], [x + w, p[0] + s, p[1]], [x + w, q[0] + s, q[1]], [x - w, q[0] + s, q[1]], 'metal', 0x6b6e72);
    caja(x - 0.13, x + 0.13, 7.99, 8.12, -1.45, -0.95, 'metal', OSC);
  }
  lampara(0.4);
  lampara(14.3);
  caja(14.1, 14.16, 5.98, 6.12, -0.4, -0.25, 'metal', BLANCO);
  caja(14.03, 14.23, 6.02, 6.16, -0.7, -0.38, 'liso', BLANCO);
}
