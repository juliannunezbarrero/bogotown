export const medidas = { ancho: 19, fondo: 8.5, alto: 6.95 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x2b2d31, FASCIA = 0x3a3c42, MURO = 0x45474b, VID = 0x46545c;
  const ROJO = 0xe5391f, BEIGE = 0xb09a78, GALV = 0xa9adab, CUB = 0x6d6f70;

  // Base and main volumes
  caja(0, 17.45, 0, 0.14, 0, 4.7, 'concreto', 0x8b8b88);
  caja(0, 18.85, 0, 0.14, 4.7, 8.45, 'concreto', 0x8b8b88);
  caja(0.5, 17.1, 0.14, 4.1, 0.9, 4.7, 'liso', MURO);
  caja(0.5, 18.55, 0.14, 4.1, 4.7, 8.2, 'liso', MURO);

  // Large flat roof with deep dark fascia
  caja(0, 17.45, 4.1, 4.95, -0.4, 4.7, 'metal', FASCIA);
  caja(0, 18.85, 4.1, 4.95, 4.7, 8.45, 'metal', FASCIA);
  techo(0.2, 17.25, -0.2, 4.7, 4.97, 'concreto', CUB);
  techo(0.2, 18.65, 4.7, 8.25, 4.97, 'concreto', CUB);
  // Parapet
  caja(0, 17.45, 4.95, 5.25, -0.4, -0.2, 'metal', FASCIA);
  caja(0, 0.2, 4.95, 5.25, -0.2, 8.25, 'metal', FASCIA);
  caja(0, 18.85, 4.95, 5.25, 8.25, 8.45, 'metal', FASCIA);
  caja(17.25, 17.45, 4.95, 5.25, -0.2, 4.7, 'metal', FASCIA);
  caja(17.25, 18.85, 4.95, 5.25, 4.7, 4.9, 'metal', FASCIA);
  caja(18.65, 18.85, 4.95, 5.25, 4.9, 8.25, 'metal', FASCIA);
  // Fascia trims
  caja(0, 17.45, 5.17, 5.27, -0.45, -0.4, 'metal', 0x55585e);
  caja(0, 17.45, 4.1, 4.2, -0.45, -0.4, 'metal', NEGRO);
  for (let i = 1; i < 7; i++) {
    const x = i * 17.45 / 7;
    pano('frente', x - 0.015, x + 0.015, 4.2, 5.17, -0.41, 'metal', NEGRO);
  }

  // Front portico
  const cols = [0.1, 4.35, 8.6, 12.85, 17.0];
  for (const x of cols) caja(x, x + 0.35, 0.14, 4.1, 0.05, 0.4, 'metal', NEGRO);
  for (const x of cols) caja(x + 0.08, x + 0.27, 3.85, 4.1, 0.4, 0.9, 'metal', NEGRO);
  // Light soffit
  for (let i = 0; i < 4; i++) {
    const x = cols[i] + 0.7;
    caja(x, x + 3.2, 4.04, 4.1, 0.5, 0.7, 'liso', 0xf3ead2);
  }

  // Main glazing: four structural bays, three panes each
  for (let b = 0; b < 4; b++) {
    const a = 0.62 + b * 4.12, c = a + 4.0;
    rejilla(a, c, 0.3, 3.05, 3, 1, (a0, a1, y0, y1, i) => {
      if (b === 2 && i === 1) return;
      ventana('frente', a0, a1, y0, y1, 0.9, {vidrio: VID, marco: NEGRO, grosor: 0.07});
    }, {margenX: 0.03, margenY: 0});
    ventana('frente', a + 0.03, c - 0.03, 3.15, 3.98, 0.9,
      {vidrio: 0x586870, marco: NEGRO, nx: 3, ny: 1});
  }
  // Double entrance door
  const d0 = 0.62 + 2 * 4.12 + 4 / 3 + 0.03, d1 = d0 + 4 / 3 - 0.06;
  ventana('frente', d0, d1, 0.16, 3.05, 0.9,
    {vidrio: 0x53636b, marco: 0x17181a, grosor: 0.1, saliente: 0.1, nx: 2});
  const dm = (d0 + d1) / 2;
  caja(dm - 0.13, dm - 0.08, 0.95, 1.75, 0.76, 0.9, 'metal', 0xc8cacb);
  caja(dm + 0.08, dm + 0.13, 0.95, 1.75, 0.76, 0.9, 'metal', 0xc8cacb);

  // Main sign, just below the fascia
  caja(6.3, 10.5, 3.5, 4.3, -0.52, -0.4, 'metal', NEGRO);
  caja(6.3, 10.5, 3.5, 4.1, -0.4, -0.3, 'metal', NEGRO);
  aviso('frente', 6.35, 10.45, 3.53, 4.27, -0.54, "DUNKIN'", {fondo: NEGRO, tinta: ROJO});

  // Left side: glazed return
  rejilla(1.0, 7.9, 0.3, 3.05, 5, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, 0.5, {vidrio: VID, marco: NEGRO});
    ventana('izq', a0, a1, 3.15, 3.98, 0.5, {vidrio: 0x586870, marco: NEGRO});
  }, {margenX: 0.04, margenY: 0});
  caja(0.1, 0.45, 0.14, 4.1, 8.05, 8.4, 'metal', NEGRO);

  // Right side: glass at the front, beige slatted service volume behind
  rejilla(1.0, 4.6, 0.3, 3.05, 3, 1, (a0, a1, y0, y1) => {
    ventana('der', a0, a1, y0, y1, 17.1, {vidrio: VID, marco: NEGRO});
    ventana('der', a0, a1, 3.15, 3.98, 17.1, {vidrio: 0x586870, marco: NEGRO});
  }, {margenX: 0.04, margenY: 0});
  pano('der', 4.7, 8.2, 0.14, 3.7, 18.57, 'liso', BEIGE);
  for (let i = 0; i < 18; i++) {
    const z = 4.75 + i * 0.193;
    caja(18.55, 18.64, 0.14, 3.7, z, z + 0.09, 'liso', 0xbda785);
  }
  pano('frente', 17.12, 18.55, 0.14, 3.7, 4.68, 'liso', BEIGE);
  for (let i = 0; i < 7; i++) {
    const x = 17.15 + i * 0.2;
    caja(x, x + 0.09, 0.14, 3.7, 4.62, 4.7, 'liso', 0xbda785);
  }
  aviso('der', 5.0, 8.1, 4.25, 4.95, 18.87, "DUNKIN'", {fondo: NEGRO, tinta: ROJO});

  // Back: partly glazed, service end with slats
  rejilla(0.8, 10.4, 0.3, 3.05, 7, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 8.2, {vidrio: VID, marco: NEGRO});
    ventana('fondo', a0, a1, 3.15, 3.98, 8.2, {vidrio: 0x586870, marco: NEGRO});
  }, {margenX: 0.04, margenY: 0});
  pano('fondo', 10.8, 18.55, 0.14, 3.7, 8.22, 'liso', BEIGE);
  for (let i = 0; i < 38; i++) {
    const x = 10.85 + i * 0.2;
    if (x > 13.7 && x < 15.0) continue;
    caja(x, x + 0.09, 0.14, 3.7, 8.2, 8.29, 'liso', 0xbda785);
  }
  caja(13.85, 14.95, 0.14, 2.45, 8.2, 8.27, 'metal', 0x55585b);
  caja(14.75, 14.82, 1.1, 1.3, 8.27, 8.33, 'metal', 0xc8cacb);

  // Three galvanised kitchen exhausts
  const tronco = (x, z, y0, y1, r0, r1, col) => {
    const n = 8, p = (k, r, y) => {
      const t = (k + 0.5) * Math.PI * 2 / n;
      return [x + Math.cos(t) * r, y, z + Math.sin(t) * r];
    };
    for (let k = 0; k < n; k++)
      cuad(p(k, r0, y0), p(k + 1, r0, y0), p(k + 1, r1, y1), p(k, r1, y1), 'metal', col);
  };
  for (let i = 0; i < 3; i++) {
    const x = 11.9 + i * 1.25, z = 4.6;
    caja(x - 0.38, x + 0.38, 4.95, 5.3, z - 0.38, z + 0.38, 'metal', 0x8d9190);
    tronco(x, z, 5.3, 5.85, 0.22, 0.22, GALV);
    tronco(x, z, 5.85, 6.1, 0.22, 0.46, 0x9a9f9d);
    tronco(x, z, 6.1, 6.42, 0.46, 0.46, GALV);
    tronco(x, z, 6.42, 6.55, 0.46, 0.34, 0x858a88);
    tronco(x, z, 6.55, 6.8, 0.34, 0.5, GALV);
    tronco(x, z, 6.8, 6.95, 0.5, 0.02, 0xb9bdbb);
  }
  // Connecting duct and low rooftop equipment
  caja(12.28, 14.02, 4.95, 5.2, 4.4, 4.8, 'metal', 0x979b99);
  caja(4.5, 6.0, 4.95, 5.65, 5.6, 6.8, 'metal', 0x92969a);
  pano('frente', 4.65, 5.85, 5.08, 5.55, 5.58, 'metal', 0x4a4d50);
}
