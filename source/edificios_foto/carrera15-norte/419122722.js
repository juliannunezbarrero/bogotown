export const medidas = { ancho: 17.9, fondo: 32.5, alto: 7.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 17.9, ZB = 32.4;
  const GRIS = 0xa0a2ac, BANDA = 0xa4a5af, CLARO = 0xbcbdc3, JUNTA = 0x7b7d87;
  const LATERAL = 0xa3a39f, METAL = 0x8d9196, OSCURO = 0x2b2e33, BLANCO = 0xe6e5de;
  const D0 = 5.6, D1 = 11.1, REC = 8.5;

  // ---------- Main volumes ----------
  caja(0, 4.9, 0, 6.5, 0.6, ZB, 'concreto', LATERAL);
  caja(4.9, D0, 0, 6.5, 0.35, REC, 'liso', GRIS);
  caja(D1, W, 0, 6.5, 0.35, ZB, 'liso', GRIS);
  caja(D0, D1, 5.6, 6.5, 0.35, REC, 'liso', 0x85888c);
  caja(4.9, D1, 0, 6.5, REC, ZB, 'concreto', LATERAL);

  // ---------- Left glazed bay ----------
  caja(0, 0.4, 0, 6.95, 0, 0.62, 'liso', CLARO);
  caja(4.2, 4.9, 0, 6.95, 0, 0.62, 'liso', CLARO);
  caja(0, 4.9, 6.95, 7.45, 0, 0.62, 'liso', CLARO);
  caja(0.4, 4.2, 4.6, 6.95, 0.25, 0.62, 'liso', GRIS);
  pano('frente', 0.4, 4.2, 5.72, 5.75, 0.24, 'liso', JUNTA);
  pano('frente', 2.28, 2.31, 4.6, 6.95, 0.24, 'liso', JUNTA);
  for (const y of [2.4, 4.6]) {
    pano('frente', 4.2, 4.9, y, y + 0.025, -0.01, 'liso', JUNTA);
  }
  caja(0.4, 4.2, 0, 0.12, 0.45, 0.62, 'concreto', 0x77787a);
  ventana('frente', 0.4, 4.2, 0.12, 4.6, 0.58, {vidrio: 0x2c3940, marco: 0x3a3d42, grosor: 0.06, saliente: 0.06, nx: 5, ny: 1});
  // small white stickers on the glass
  for (let i = 0; i < 4; i++) {
    const x = 0.78 + i * 0.76;
    pano('frente', x, x + 0.12, 2.75, 2.93, 0.555, 'liso', 0xdfe3e6);
  }

  // ---------- "Servicio" front: projecting upper band ----------
  caja(4.9, W, 4.75, 7.6, 0.1, 0.55, 'liso', BANDA);
  pano('frente', 4.9, W, 6.12, 6.15, 0.09, 'liso', JUNTA);
  pano('frente', 4.9, W, 7.52, 7.6, 0.09, 'liso', CLARO);
  pano('frente', 4.9, W, 4.75, 4.79, 0.09, 'liso', JUNTA);

  // panel joints on the lower wall
  for (const y of [1.26, 2.5, 3.72]) {
    pano('frente', D1 + 0.12, W, y, y + 0.03, 0.34, 'liso', JUNTA);
  }
  pano('frente', D1 + 0.12, W, 0, 0.1, 0.335, 'concreto', 0x80828a);
  pano('frente', 4.9, D0 - 0.1, 0, 0.1, 0.335, 'concreto', 0x80828a);

  // main sign
  caja(6.5, 9.65, 5.82, 6.5, -0.02, 0.1, 'liso', 0xeeeeef);
  aviso('frente', 6.52, 9.63, 5.84, 6.48, -0.03, 'Servicio', {fondo: 0xf1f1f2, tinta: 0x1d2440});

  // parking plates on both sides of the gate
  aviso('frente', 5.06, 5.46, 1.72, 2.2, 0.32, 'P', {fondo: 0x9a9b9f, tinta: 0x15171b});
  pano('frente', 5.06, 5.46, 1.42, 1.72, 0.32, 'liso', 0x9a9b9f);
  aviso('frente', 11.32, 11.82, 1.72, 2.2, 0.32, 'P', {fondo: 0x85868b, tinta: 0x15171b});
  pano('frente', 11.32, 11.82, 1.42, 1.72, 0.32, 'liso', 0x85868b);

  // ---------- Vehicle gate: real recess ----------
  caja(D0, D1, 4.5, 4.76, 0.3, 0.75, 'metal', 0x6c6f74);
  caja(D0, D0 + 0.08, 0, 4.5, 0.3, 0.6, 'metal', 0x73767b);
  caja(D1 - 0.08, D1, 0, 4.5, 0.3, 0.6, 'metal', 0x73767b);
  techo(D0, D1, 0.35, REC, 0.02, 'liso', 0x858a8b);
  cuad([9.3, 0.03, 1], [9.42, 0.03, 1], [9.42, 0.03, 7.5], [9.3, 0.03, 7.5], 'liso', 0xc9a43a);
  pano('izq', 0.8, REC, 0, 5.6, D1 - 0.02, 'liso', BLANCO);
  pano('der', 0.8, REC, 0, 5.6, D0 + 0.02, 'liso', 0xc3c5c5);
  pano('der', 0.8, REC, 0, 1.2, D0 + 0.03, 'liso', 0x6b6e72);
  // back of the recess
  pano('frente', D0, D1, 0, 5.6, REC - 0.02, 'liso', 0xb4b6b4);
  pano('frente', D0 + 0.3, D1 - 0.3, 0, 2.3, REC - 0.04, 'liso', OSCURO);
  ventana('frente', D0 + 0.3, D1 - 0.3, 3.1, 4.6, REC - 0.04, {vidrio: 0x8fa3ad, marco: 0xd0d2d2, nx: 6, ny: 2});
  // steel roof trusses
  for (let k = 0; k < 4; k++) {
    const z = 1.7 + k * 1.8;
    caja(D0, D1, 5.42, 5.5, z, z + 0.08, 'metal', 0x4c5054);
    caja(D0, D1, 4.88, 4.96, z, z + 0.08, 'metal', 0x4c5054);
    const n = 10, s = (D1 - D0) / n;
    for (let i = 0; i < n; i++) {
      const a = D0 + i * s, b = a + s;
      const ya = i % 2 ? 5.44 : 4.92, yb = i % 2 ? 4.92 : 5.44;
      cuad([a, ya, z + 0.04], [b, yb, z + 0.04], [b, yb + 0.06, z + 0.04], [a, ya + 0.06, z + 0.04], 'metal', 0x4c5054);
    }
  }
  for (const x of [6.9, 8.3, 9.7]) {
    caja(x, x + 0.1, 5.5, 5.6, 0.8, REC, 'metal', 0x5b5f63);
  }

  // ---------- Parapets ----------
  caja(0, 0.22, 6.5, 7.2, 0.62, ZB, 'concreto', LATERAL);
  caja(W - 0.22, W, 6.5, 7.35, 0.55, ZB, 'liso', GRIS);
  caja(4.79, 5.01, 6.5, 7.2, 0.62, ZB - 0.22, 'concreto', LATERAL);
  caja(0.22, W - 0.22, 6.5, 7.3, ZB - 0.22, ZB, 'concreto', LATERAL);

  // ---------- Roofs ----------
  techo(0.22, 4.79, 0.62, ZB - 0.22, 6.53, 'concreto', 0x85857f);
  const xa = 5.01, xb = W - 0.22, xm = (xa + xb) / 2, ya = 6.53, ym = 7.15;
  const zf = 0.55, zt = ZB - 0.22;
  cuad([xa, ya, zf], [xm, ym, zf], [xm, ym, zt], [xa, ya, zt], 'metal', METAL);
  cuad([xm, ym, zf], [xb, ya, zf], [xb, ya, zt], [xm, ym, zt], 'metal', METAL);
  caja(xm - 0.15, xm + 0.15, ym - 0.06, ym + 0.05, zf, zt, 'metal', 0x777b80);
  // translucent roof strips
  const yEn = x => ya + (ym - ya) * (1 - Math.abs(x - xm) / (xm - xa)) + 0.02;
  for (let k = 0; k < 6; k++) {
    const z0 = 2.5 + k * 5, z1 = z0 + 1.1;
    for (const [p, q] of [[xa + 0.8, xm - 0.6], [xm + 0.6, xb - 0.8]]) {
      cuad([p, yEn(p), z0], [q, yEn(q), z0], [q, yEn(q), z1], [p, yEn(p), z1], 'vidrio', 0xb5c4c8);
    }
  }
  // rooftop equipment on the flat roof
  caja(1.4, 3, 6.53, 7.3, 14, 15.6, 'metal', 0xa4a7a8);
  caja(1.4, 3, 6.53, 7.3, 18, 19.6, 'metal', 0xa4a7a8);

  // ---------- Rear facade (inferred) ----------
  rejilla(0.8, W - 0.8, 4.2, 5.6, 6, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x53636b, marco: 0x6b6f74, nx: 3});
  }, {margenX: 0.35, margenY: 0});
  pano('fondo', 7.2, 10.8, 0, 3.4, ZB + 0.02, 'metal', 0x7c8085);
  for (let i = 1; i < 8; i++) {
    pano('fondo', 7.2, 10.8, i * 0.42, i * 0.42 + 0.03, ZB + 0.03, 'metal', 0x5e6267);
  }
  pano('fondo', 13.2, 14.2, 0, 2.2, ZB + 0.02, 'metal', 0x5f6469);
}
