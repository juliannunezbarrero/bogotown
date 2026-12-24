export const medidas = { ancho: 13.0, fondo: 23.1, alto: 10.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 13.0, D = 23.1, H = 9.5;
  const VERDE = 0x16804a, VERDE_OSC = 0x0f5f37, GRIS = 0xa9aca9, GRIS_CL = 0xc3c6c3;
  const OSCURO = 0x3a4042, VIDRIO = 0x55666a, MARCO = 0x82898a, BLANCO = 0xf0f2ee;
  const G = 0.6; // recessed glazing plane

  // ---------- Massing ----------
  caja(0, W, 0, 8.6, G, D, 'concreto', GRIS);
  // parapets
  caja(0, 0.25, 8.6, H, G, D, 'liso', GRIS_CL);
  caja(W - 0.25, W, 8.6, H, G, D, 'liso', GRIS_CL);
  caja(0.25, W - 0.25, 8.6, H, D - 0.25, D, 'liso', GRIS_CL);
  // side piers framing the recessed shopfront
  caja(0, 0.4, 0, 6.85, 0, G, 'liso', GRIS_CL);
  caja(W - 0.5, W, 0, 6.85, 0, G, 'liso', GRIS_CL);

  // ---------- Green fascia ----------
  caja(0, W, 6.85, H, -0.45, G, 'liso', VERDE);
  caja(0, W, 6.77, 6.87, -0.5, G, 'metal', VERDE_OSC);
  caja(0, W, 9.42, H + 0.04, -0.5, G, 'metal', VERDE_OSC);
  // subtle panel joints
  for (let i = 1; i < 6; i++) {
    const x = i * W / 6;
    pano('frente', x - 0.012, x + 0.012, 6.9, 9.4, -0.457, 'liso', VERDE_OSC);
  }

  // Lettering with its white outline
  aviso('frente', 3.95, 10.9, 7.35, 9.08, -0.48, "animal's", {fondo: VERDE, tinta: 0xffffff});
  caja(3.9, 10.75, 9.08, 9.14, -0.52, -0.44, 'liso', BLANCO);
  caja(3.9, 10.75, 7.29, 7.35, -0.52, -0.44, 'liso', BLANCO);
  caja(10.95, 11.01, 7.55, 8.88, -0.52, -0.44, 'liso', BLANCO);
  cuad([10.75, 9.14, -0.5], [11.01, 8.88, -0.5], [10.95, 8.86, -0.5], [10.73, 9.08, -0.5], 'liso', BLANCO);
  cuad([10.75, 7.29, -0.5], [11.01, 7.55, -0.5], [10.95, 7.57, -0.5], [10.73, 7.35, -0.5], 'liso', BLANCO);

  // Leaf-shaped animal logo
  const cx = 2.65, cy = 8.2;
  const hoja = (ang, largo, ancho, z, color) => {
    const c = Math.cos(ang), s = Math.sin(ang);
    const q = (u, v) => [cx + u * c - v * s, cy + u * s + v * c, z];
    cuad(q(0, 0), q(largo * 0.5, ancho), q(largo, ancho * 0.45), q(largo * 0.92, 0), 'liso', color);
    cuad(q(0, 0), q(largo * 0.5, -ancho), q(largo, -ancho * 0.45), q(largo * 0.92, 0), 'liso', color);
  };
  const angs = [0.35, 1.25, 2.1, 2.95, 3.85, 5.55];
  const cols = [0x8f8fc4, 0x58b368, 0x3fa65a, 0x6cbf74, 0x3fa65a, 0x58b368];
  for (let i = 0; i < angs.length; i++) hoja(angs[i], 1.05, 0.5, -0.48, BLANCO);
  for (let i = 0; i < angs.length; i++) hoja(angs[i], 0.92, 0.38, -0.5, cols[i]);
  // stem
  cuad([cx - 0.1, cy, -0.49], [cx + 0.12, cy, -0.49], [cx + 0.42, 7.1, -0.49], [cx + 0.18, 7.05, -0.49], 'liso', BLANCO);
  // small faces
  for (let i = 0; i < angs.length; i++) {
    const ex = cx + Math.cos(angs[i]) * 0.6, ey = cy + Math.sin(angs[i]) * 0.6;
    pano('frente', ex - 0.17, ex - 0.07, ey, ey + 0.1, -0.51, 'liso', BLANCO);
    pano('frente', ex + 0.07, ex + 0.17, ey, ey + 0.1, -0.51, 'liso', BLANCO);
    pano('frente', ex - 0.07, ex + 0.07, ey - 0.16, ey - 0.09, -0.51, 'liso', VERDE_OSC);
  }

  // Floodlights on arms above the fascia
  for (const x of [3.0, 6.1, 9.6]) {
    caja(x - 0.03, x + 0.03, 9.45, 10.1, -0.2, -0.14, 'metal', OSCURO);
    caja(x - 0.03, x + 0.03, 10.04, 10.1, -1.0, -0.14, 'metal', OSCURO);
    caja(x - 0.2, x + 0.2, 10.0, 10.22, -1.2, -0.95, 'metal', 0x2c3032);
    pano('frente', x - 0.15, x + 0.15, 10.03, 10.18, -1.21, 'liso', 0xd8dcd8);
  }

  // ---------- Glazed facade ----------
  const X0 = 0.4, X1 = W - 0.5, N = 6, P = (X1 - X0) / N;
  pano('frente', X0, X1, 0, 6.85, G - 0.01, 'liso', OSCURO);
  caja(X0, X1, 0, 0.18, G - 0.2, G, 'concreto', 0x77797a);
  // upper glass, two tiers
  rejilla(X0, X1, 3.65, 6.77, N, 2, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, G - 0.02, {vidrio: VIDRIO, marco: MARCO, grosor: 0.05, saliente: 0.06});
  }, {margenX: 0.01, margenY: 0.01});
  // vertical structural fins
  for (let i = 0; i <= N; i++) {
    const x = Math.min(X1 - 0.05, Math.max(X0 + 0.05, X0 + i * P));
    caja(x - 0.05, x + 0.05, 0.1, 6.8, G - 0.2, G, 'metal', MARCO);
  }
  // transom between storeys
  caja(X0, X1, 3.5, 3.68, G - 0.24, G, 'metal', 0x6d7476);
  // strip of blue and white posters over the shop windows
  caja(X0, X1, 2.8, 3.5, G - 0.1, G, 'liso', 0x35505f);
  for (let i = 0; i < N; i++) {
    for (let k = 0; k < 3; k++) {
      const a = X0 + i * P + 0.12 + k * (P - 0.2) / 3;
      const b = a + (P - 0.2) / 3 - 0.07;
      pano('frente', a, b, 2.88, 3.42, G - 0.11, 'liso', (i + k) % 2 ? 0x2f6fb0 : 0xdde6ea);
      pano('frente', a + 0.1, b - 0.1, 3.06, 3.24, G - 0.12, 'liso', (i + k) % 2 ? 0xe9eef0 : 0x3c7fbd);
    }
  }
  // ground floor shop windows and entrance (bay 1)
  for (let i = 0; i < N; i++) {
    const a = X0 + i * P + 0.05, b = a + P - 0.1;
    if (i === 1) {
      ventana('frente', a, b, 0.05, 2.78, G - 0.04, {vidrio: 0x46565a, marco: 0xd9dcda, grosor: 0.08, nx: 2, ny: 1});
      const m = (a + b) / 2;
      caja(m - 0.14, m - 0.1, 0.9, 1.6, G - 0.22, G - 0.03, 'metal', 0xd0d4d4);
      caja(m + 0.1, m + 0.14, 0.9, 1.6, G - 0.22, G - 0.03, 'metal', 0xd0d4d4);
    } else {
      ventana('frente', a, b, 0.18, 2.78, G - 0.02, {vidrio: VIDRIO, marco: MARCO, grosor: 0.06, nx: 2, ny: 1});
    }
  }
  // white entrance portal
  const pa = X0 + P - 0.15, pb = X0 + 2 * P + 0.15;
  caja(pa, pa + 0.24, 0, 3.2, -0.5, G, 'liso', BLANCO);
  caja(pb - 0.24, pb, 0, 3.2, -0.5, G, 'liso', BLANCO);
  caja(pa, pb, 2.92, 3.24, -0.5, G, 'liso', BLANCO);

  // ---------- Side party walls ----------
  for (let i = 1; i < 5; i++) {
    const z = G + i * (D - G) / 5;
    pano('izq', z - 0.02, z + 0.02, 0, H, -0.0 + 0, 'liso', 0x868a88);
    pano('der', z - 0.02, z + 0.02, 0, H, W, 'liso', 0x868a88);
  }

  // ---------- Back ----------
  const B = D - 0.12; // details are set within the lot limit
  caja(1.2, 4.8, 0, 3.6, B, D, 'metal', 0x7d8384);
  for (let i = 1; i < 9; i++) {
    pano('fondo', 1.25, 4.75, i * 0.4 - 0.015, i * 0.4 + 0.015, D, 'liso', 0x5c6263);
  }
  pano('fondo', 6.2, 7.2, 0, 2.2, D, 'metal', 0x596164);
  for (let i = 0; i < 4; i++) {
    const a = 1.2 + i * 2.8;
    pano('fondo', a, a + 2.1, 5.4, 6.6, D, 'vidrio', VIDRIO);
    pano('fondo', a + 1.02, a + 1.08, 5.4, 6.6, D, 'metal', MARCO);
  }

  // ---------- Roof: low metal gable behind the parapet ----------
  const zA = G, zB = D - 0.25, xa = 0.25, xb = W - 0.25, xm = W / 2;
  const yE = 8.65, yR = 9.25;
  cuad([xa, yE, zA], [xm, yR, zA], [xm, yR, zB], [xa, yE, zB], 'metal', 0xa3a9aa);
  cuad([xm, yR, zA], [xb, yE, zA], [xb, yE, zB], [xm, yR, zB], 'metal', 0xa3a9aa);
  caja(xm - 0.15, xm + 0.15, 9.18, 9.3, zA, zB, 'metal', 0x8b9293);
  const yAt = x => yE + (yR - yE) * (1 - Math.abs(x - xm) / (xm - xa)) + 0.03;
  for (let i = 0; i < 4; i++) {
    const z = 3.2 + i * 5;
    for (const [u, v] of [[2.2, 5.2], [7.8, 10.8]]) {
      cuad([u, yAt(u), z], [v, yAt(v), z], [v, yAt(v), z + 1.1], [u, yAt(u), z + 1.1], 'liso', 0xd5dddc);
    }
  }
  // rooftop ventilation unit
  caja(8.6, 10.0, 8.6, 9.75, 17.0, 18.2, 'metal', 0xb4b8b7);
}
