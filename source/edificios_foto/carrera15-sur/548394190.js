export const medidas = { ancho: 11.8, fondo: 20.9, alto: 11.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const MURO = 0xb5a27e, BANDA = 0x9c9483, CAJON = 0x6f6454, CAJON2 = 0x5a5145;
  const CREMA = 0xd9d3c0, JUNTA = 0x897a5e, MARCO = 0x6b4b38, OSC = 0x24262a;
  const VID = 0x56636b, VIDOSC = 0x2f383d, OLIVA = 0x80794f, FAJA = 0x9b9c9d;
  const XL = 0.02, XR = 11.78, TOPE = 10.85, FIN = 19.7;
  const pisos = [3.05, 5.75, 8.45];

  // ---------- main volumes ----------
  caja(XL, XR, 0, 2.7, 0.9, 9.5, 'liso', CREMA);
  caja(XL, XR, 2.7, TOPE, 0.1, 9.5, 'concreto', MURO);
  caja(2.8, XR, 0, TOPE, 9.5, 13.1, 'concreto', MURO);
  caja(XL, XR, 0, TOPE, 13.1, FIN, 'concreto', MURO);

  // ---------- ground floor front walls, with real openings ----------
  caja(XL, 4.9, 0, 2.7, 0.15, 0.9, 'liso', CREMA);
  caja(7.4, 7.55, 0, 2.7, 0.15, 0.9, 'liso', CREMA);
  caja(8.5, 9.1, 0, 2.7, 0.15, 0.9, 'liso', CREMA);
  caja(11.1, XR, 0, 2.7, 0.15, 0.9, 'liso', CREMA);
  caja(XL, 4.9, 0, 0.14, 0.12, 0.15, 'concreto', 0xa9a598);

  // mural panel
  caja(0.3, 3.0, 0.65, 2.5, 0.12, 0.15, 'liso', OLIVA);
  const forma = (x0, y0, x1, y1, x2, y2, x3, y3, z, c) =>
    cuad([x0, y0, z], [x1, y1, z], [x2, y2, z], [x3, y3, z], 'liso', c);
  const NEG = 0x1d2a33, AZUL = 0x3f86a6, AZUL2 = 0x6fb0c6;
  forma(0.5, 1.15, 1.15, 0.92, 1.3, 2.2, 0.62, 2.0, 0.112, NEG);
  forma(1.05, 0.95, 1.8, 0.9, 1.75, 1.95, 1.15, 2.15, 0.111, NEG);
  forma(1.65, 0.9, 2.8, 0.95, 2.88, 1.5, 1.7, 2.15, 0.110, NEG);
  forma(0.6, 1.25, 0.82, 1.12, 0.92, 1.95, 0.7, 1.9, 0.104, AZUL);
  forma(0.86, 1.08, 1.12, 1.02, 1.2, 1.55, 0.98, 2.05, 0.104, AZUL2);
  forma(1.2, 1.05, 1.42, 1.0, 1.4, 1.98, 1.24, 2.03, 0.104, AZUL);
  forma(1.48, 1.02, 1.7, 1.0, 1.66, 1.6, 1.46, 1.75, 0.104, AZUL2);
  forma(1.78, 1.3, 2.78, 1.25, 2.75, 1.5, 1.8, 1.98, 0.104, AZUL);
  for (let i = 0; i < 6; i++) {
    const x = 1.8 + i * 0.155;
    forma(x, 1.02, x + 0.11, 1.02, x + 0.12, 1.2, x + 0.01, 1.22, 0.104, AZUL2);
  }
  aviso('frente', 1.3, 1.88, 1.7, 2.4, 0.09, 'ARRIENDA', {fondo: 0xe9e5e2, tinta: 0xc0272d});
  aviso('frente', 2.12, 2.7, 1.7, 2.4, 0.09, 'ARRIENDA', {fondo: 0xe9e5e2, tinta: 0xc0272d});

  // olive barred door
  caja(3.45, 4.75, 0.3, 2.5, 0.11, 0.15, 'metal', OLIVA);
  pano('frente', 3.6, 4.6, 0.42, 2.38, 0.1, 'vidrio', VIDOSC);
  for (let i = 0; i < 9; i++) {
    const x = 3.62 + i * 0.115;
    caja(x, x + 0.04, 0.4, 2.4, 0.06, 0.11, 'metal', 0x969069);
  }
  caja(3.55, 4.65, 1.38, 1.44, 0.055, 0.11, 'metal', 0x969069);

  // white staggered lattice, dark hall behind
  pano('frente', 4.9, 7.4, 0, 2.7, 0.89, 'liso', OSC);
  const n = 14, paso = 2.5 / n;
  for (let i = 0; i <= n; i++) {
    const x = Math.min(7.37, Math.max(4.9, 4.9 + i * paso - 0.015));
    caja(x, x + 0.03, 0, 2.7, 0.2, 0.25, 'metal', 0xdedbd0);
  }
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < 7; j++) {
      const y = 0.08 + j * 0.38 + (i % 2) * 0.19;
      if (y < 2.65) pano('frente', 4.9 + i * paso, 4.9 + (i + 1) * paso, y, y + 0.035, 0.205, 'metal', 0xdedbd0);
    }
  }

  // recessed entrance
  pano('frente', 7.55, 8.5, 0, 2.7, 0.89, 'liso', OSC);
  ventana('frente', 7.6, 8.45, 0.05, 2.6, 0.88, {vidrio: VIDOSC, marco: 0x3a3836, nx: 2});

  // shop window on the right
  caja(9.1, 11.1, 0, 2.7, 0.45, 0.9, 'liso', 0x35302f);
  ventana('frente', 9.12, 11.08, 0.15, 2.6, 0.45, {vidrio: 0x3b3238, marco: 0x4a3b36, nx: 3});
  caja(9.1, 11.1, 2.1, 2.16, 0.37, 0.45, 'metal', 0x4a3b36);
  for (let j = 0; j < 9; j++)
    pano('frente', 11.28, 11.6, 0.9 + j * 0.15, 0.94 + j * 0.15, 0.14, 'liso', 0x9b9585);

  // ---------- grey sign fascia ----------
  caja(XL, XR, 2.7, 3.05, -0.12, 0.15, 'metal', FAJA);
  caja(XL, XR, 3.05, 3.09, -0.15, 0.1, 'metal', 0x7f8081);
  aviso('frente', 5.3, 6.1, 2.68, 3.08, -0.17, 'GAL-BUCK', {fondo: 0xeeeeec, tinta: 0x2a2a2a});
  aviso('frente', 6.6, 7.4, 2.72, 3.04, -0.17, 'FINE-ESTUDIO', {fondo: 0xeeeeec, tinta: 0x2a2a2a});
  caja(5.3, 6.1, 2.68, 3.08, -0.165, -0.1, 'metal', 0xe4e4e2);
  caja(6.6, 7.4, 2.72, 3.04, -0.165, -0.1, 'metal', 0xe4e4e2);

  // ---------- upper storeys ----------
  // piers and slab bands
  for (const [a, b] of [[XL, 0.28], [3.04, 3.36], [6.12, 6.38], [11.54, XR]])
    caja(a, b, 3.05, TOPE, 0, 0.1, 'concreto', MURO);
  for (const y of [5.45, 8.15]) caja(XL, XR, y, y + 0.3, -0.05, 0.1, 'concreto', BANDA);

  pisos.forEach((f, k) => {
    // two projecting concrete box windows
    for (const a of [0.28, 3.36]) {
      const b = a + 2.76, y0 = f + 0.85, y1 = f + 2.4, t = 0.1, zf = -0.36;
      caja(a, b, y0, y0 + t, zf, 0.1, 'concreto', CAJON);
      caja(a, b, y1 - t, y1, zf, 0.1, 'concreto', CAJON);
      caja(a, a + t, y0 + t, y1 - t, zf, 0.1, 'concreto', CAJON2);
      caja(b - t, b, y0 + t, y1 - t, zf, 0.1, 'concreto', CAJON2);
      const g0 = a + t, g1 = b - t, h0 = y0 + t, h1 = y1 - t;
      ventana('frente', g0, g1, h0, h1, 0.1, {vidrio: VID, marco: MARCO, grosor: 0.06});
      const m1 = g0 + 0.95, m2 = g0 + 1.6;
      caja(m1 - 0.03, m1 + 0.03, h0, h1, 0.02, 0.1, 'metal', MARCO);
      caja(m2 - 0.03, m2 + 0.03, h0, h1, 0.02, 0.1, 'metal', MARCO);
      caja(m1, m2, h1 - 0.33, h1 - 0.28, 0.02, 0.1, 'metal', MARCO);
      if (k === 0) {
        // white casement left open and its dark gap
        pano('frente', m1 + 0.04, m2 - 0.04, h0 + 0.06, h1 - 0.35, 0.03, 'liso', OSC);
        const c0 = m2 + 0.02, c1 = m2 + 0.6, d0 = h0 + 0.05, d1 = h1 - 0.3, w = 0xe6e6e2;
        caja(c0, c0 + 0.05, d0, d1, -0.04, 0.1, 'metal', w);
        caja(c1 - 0.05, c1, d0, d1, -0.04, 0.1, 'metal', w);
        caja(c0, c1, d0, d0 + 0.05, -0.04, 0.1, 'metal', w);
        caja(c0, c1, d1 - 0.05, d1, -0.04, 0.1, 'metal', w);
      }
      // panel joints and weathering below the box
      for (let i = 1; i < 5; i++) {
        const x = a + i * 2.76 / 5;
        pano('frente', x - 0.012, x + 0.012, f + 0.05, y0, 0.094, 'liso', JUNTA);
      }
      pano('frente', a, b, y0 - 0.12, y0, 0.097, 'concreto', 0x8c7d62);
    }

    // wide brown-framed window: wide / narrow / wide / narrow / wide
    const r0 = 6.38, r1 = 11.54, y0 = f + 0.42, y1 = f + 2.4;
    ventana('frente', r0, r1, y0, y1, 0.1, {vidrio: k === 0 ? 0x46525a : VID, marco: MARCO, grosor: 0.07});
    const xs = [r0, 7.63, 8.28, 9.6, 10.22, r1];
    for (let i = 1; i < 5; i++)
      caja(xs[i] - 0.035, xs[i] + 0.035, y0, y1, 0.01, 0.1, 'metal', MARCO);
    caja(r0, r1, y1 - 0.4, y1 - 0.35, 0.02, 0.1, 'metal', MARCO);
    for (const i of [1, 3]) {
      caja(xs[i], xs[i + 1], y0 + 0.4, y0 + 0.45, 0.02, 0.1, 'metal', MARCO);
      caja(xs[i], xs[i + 1], y0 + 0.95, y0 + 0.99, 0.02, 0.1, 'metal', 0x8d7a6a);
    }
    caja(r0, r1, y0 - 0.06, y0, -0.03, 0.1, 'concreto', CAJON);
    for (let i = 1; i < 8; i++) {
      const x = r0 + i * (r1 - r0) / 8;
      pano('frente', x - 0.012, x + 0.012, f + 0.05, y0 - 0.06, 0.094, 'liso', JUNTA);
    }
  });
  // small floodlight on the slab band
  caja(9.55, 9.85, 5.5, 5.6, -0.22, -0.05, 'metal', 0xc4c2ba);

  // ---------- party walls: slab lines and joints ----------
  for (const y of [2.75, 5.45, 8.15]) {
    pano('izq', 0.1, 9.5, y, y + 0.3, 0.008, 'concreto', BANDA);
    pano('izq', 13.1, FIN, y, y + 0.3, 0.008, 'concreto', BANDA);
    pano('der', 0.1, FIN, y, y + 0.3, 11.792, 'concreto', BANDA);
  }
  for (const z of [1.2, 3.2, 5.2, 7.2, 14.6, 16.4, 18.2]) {
    pano('izq', z, z + 0.025, 3.05, TOPE, 0.012, 'liso', JUNTA);
    pano('der', z, z + 0.025, 3.05, TOPE, 11.788, 'liso', JUNTA);
  }

  // ---------- light well and rear facade ----------
  for (const f of [0.2, 3.05, 5.75, 8.45]) {
    ventana('izq', 10.1, 12.5, f + 0.95, f + 2.2, 2.8, {vidrio: VID, marco: MARCO, nx: 3});
    ventana('fondo', 0.6, 2.2, f + 0.95, f + 2.2, 9.5, {vidrio: VID, marco: MARCO, nx: 2});
    ventana('frente', 0.6, 2.2, f + 0.95, f + 2.2, 13.1, {vidrio: VID, marco: MARCO, nx: 2});
    for (const [a, b] of [[0.7, 3.7], [4.4, 7.4], [8.1, 11.1]])
      ventana('fondo', a, b, f + 0.85, f + 2.25, FIN, {vidrio: VID, marco: MARCO, nx: 3});
    if (f > 1) caja(XL, XR, f - 0.3, f, FIN, FIN + 0.05, 'concreto', BANDA);
  }

  // ---------- roof ----------
  const P0 = TOPE, P1 = 11.15, ROOF = 0x7d7a74;
  caja(XL, XR, P0, P1, -0.1, 0.25, 'concreto', 0x858071);
  caja(XL, XR, P1, P1 + 0.04, -0.13, 0.28, 'concreto', 0x6c685e);
  caja(XL, 0.22, P0, P1, 0.25, 9.5, 'concreto', BANDA);
  caja(XL, 0.22, P0, P1, 13.1, FIN, 'concreto', BANDA);
  caja(11.58, XR, P0, P1, 0.25, FIN, 'concreto', BANDA);
  caja(0.22, 11.58, P0, P1, FIN - 0.2, FIN, 'concreto', BANDA);
  caja(0.22, 2.8, P0, P1, 9.3, 9.5, 'concreto', BANDA);
  caja(0.22, 2.8, P0, P1, 13.1, 13.3, 'concreto', BANDA);
  caja(2.8, 3.0, P0, P1, 9.5, 13.1, 'concreto', BANDA);
  techo(0.22, 11.58, 0.25, 9.3, P0 + 0.02, 'concreto', ROOF);
  techo(3.0, 11.58, 9.3, 13.3, P0 + 0.02, 'concreto', ROOF);
  techo(0.22, 11.58, 13.3, FIN - 0.2, P0 + 0.02, 'concreto', ROOF);
  // stair head, skylight and roof antenna
  caja(4.2, 7.0, P0, 11.85, 10.0, 12.8, 'concreto', 0xa19881);
  caja(4.1, 7.1, 11.8, 11.9, 9.9, 12.9, 'concreto', ROOF);
  caja(8.2, 10.2, P0, 11.1, 10.4, 12.0, 'metal', 0x8a8d8f);
  techo(8.3, 10.1, 10.5, 11.9, 11.115, 'vidrio', 0x8fa3ab);
  caja(5.95, 5.98, P1, 11.85, 0.1, 0.13, 'metal', 0x55565a);
  caja(5.9, 6.03, 11.78, 11.88, 0.05, 0.18, 'metal', 0x55565a);
}
