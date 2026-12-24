export const medidas = { ancho: 6.3, fondo: 36.8, alto: 14.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa39c8e, GRIS2 = 0x8d877b, LADO = 0x9c5f45, BLANCO = 0xe6e7e4;
  const OSCURO = 0x2f2a27, MARCO = 0x4d4841, CHAPA = 0xb9bec0;
  const X0 = 0.08, X1 = 6.22, ZB = 36.7;
  const EAVE = 12.0, RIDGE = 12.65, XM = 3.15;

  // ---------- main volumes ----------
  caja(X0, X1, 0, 3.4, 0.4, ZB, 'concreto', GRIS);
  caja(X0, X1, 3.4, 9.25, 0, ZB, 'concreto', GRIS);
  caja(X0, X1, 9.25, EAVE - 0.02, 1.7, ZB, 'concreto', GRIS);
  // ground floor piers
  caja(X0, 0.8, 0, 3.4, 0, 0.4, 'concreto', GRIS);
  caja(2.8, 3.12, 0, 3.4, 0, 0.4, 'concreto', 0xb0a898);
  caja(5.9, X1, 0, 3.4, 0, 0.4, 'concreto', 0xb0a898);
  // terrace slab and the short side wall of the terrace
  caja(X0, X1, 9.2, 9.5, -0.25, 1.7, 'concreto', GRIS2);
  caja(X0 + 0.02, X1 - 0.02, 9.08, 9.2, -0.12, 0, 'concreto', GRIS);
  caja(6.07, X1, 9.5, EAVE - 0.02, 0.6, 1.7, 'concreto', GRIS);

  // ---------- terracotta right side ----------
  pano('der', 0, ZB, 0, 9.5, 6.23, 'liso', LADO);
  pano('der', 0.6, ZB, 9.5, EAVE - 0.02, 6.23, 'liso', LADO);
  ventana('der', 9.4, 10.5, 10.2, 11.35, 6.23, {vidrio: 0x9fb0b8, marco: BLANCO, saliente: 0.04, nx: 2, ny: 1});

  // ---------- left party wall: bare concrete bands ----------
  for (const y of [3.3, 6.2, 9.1]) {
    pano('izq', 0.4, ZB, y, y + 0.25, 0.07, 'concreto', GRIS2);
  }

  // ---------- ground floor gates ----------
  function porton(a0, a1, n) {
    pano('frente', a0, a1, 0, 3.4, 0.38, 'metal', OSCURO);
    for (let i = 0; i <= n; i++) {
      const x = a0 + 0.03 + (a1 - a0 - 0.06) * i / n;
      caja(x - 0.025, x + 0.025, 0.05, 3.35, 0.33, 0.4, 'metal', 0x3d3632);
    }
    caja(a0, a1, 2.55, 2.65, 0.31, 0.4, 'metal', 0x453d38);
    caja(a0, a1, 0, 0.1, 0.31, 0.4, 'metal', 0x453d38);
    caja(a0, a1, 3.3, 3.4, 0.31, 0.4, 'metal', 0x453d38);
    const m = (a0 + a1) / 2;
    caja(m - 0.05, m + 0.05, 0, 2.6, 0.3, 0.4, 'metal', 0x1f1b19);
  }
  porton(0.8, 2.8, 12);
  porton(3.12, 5.9, 17);
  // meter boxes on the left pier
  caja(0.2, 0.68, 1.25, 1.85, -0.05, 0, 'metal', 0x77736b);
  caja(0.2, 0.68, 2.0, 2.35, -0.04, 0, 'metal', 0x8a867d);
  // lintel line above the gates
  caja(X0, X1, 3.4, 3.5, -0.04, 0, 'concreto', GRIS2);

  aviso('frente', 2.5, 3.25, 3.68, 4.13, -0.03, 'SE ARRIENDA BODEGA', {fondo: 0xf0dc20, tinta: 0x1c1c1c});
  caja(2.5, 3.25, 3.68, 4.13, -0.02, 0, 'liso', 0xf0dc20);

  // ---------- windows of storeys 2 and 3 ----------
  // each has a wide curtained pane with narrow side panes
  function hueco(a0, a1, y0, y1, cortina, izq, der) {
    const b0 = a0 + izq, b1 = a1 - der;
    if (izq > 0) ventana('frente', a0, b0, y0, y1, 0, {vidrio: 0x4b5053, marco: MARCO, grosor: 0.05});
    ventana('frente', b0, b1, y0, y1, 0, {vidrio: cortina, marco: MARCO, grosor: 0.06});
    if (der > 0) ventana('frente', b1, a1, y0, y1, 0, {vidrio: 0x6d7171, marco: MARCO, grosor: 0.05});
    // curtain folds
    const n = 9;
    const c = [(cortina >> 16) & 255, (cortina >> 8) & 255, cortina & 255].map(v => Math.floor(v * 0.82));
    const sombra = c[0] * 65536 + c[1] * 256 + c[2];
    for (let i = 1; i < n; i++) {
      const x = b0 + 0.06 + (b1 - b0 - 0.12) * i / n;
      pano('frente', x - 0.022, x + 0.022, y0 + 0.07, y1 - 0.07, -0.035, 'vidrio', sombra);
    }
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.09, y0, -0.1, 0, 'concreto', GRIS2);
    caja(a0 - 0.03, a1 + 0.03, y1, y1 + 0.05, -0.05, 0, 'concreto', GRIS2);
  }
  hueco(0.45, 2.45, 4.4, 6.1, 0xc4513a, 0, 0.12);
  hueco(3.55, 5.65, 4.4, 6.1, 0xd6d5cc, 0.14, 0.2);
  hueco(0.45, 2.5, 7.1, 8.8, 0x9c928a, 0.14, 0.12);
  hueco(3.55, 5.7, 7.1, 8.8, 0xd9d9d3, 0.32, 0.2);

  // ---------- roof terrace ----------
  ventana('frente', 0.85, 2.7, 9.55, 11.5, 1.7, {vidrio: 0x74818a, marco: BLANCO, nx: 3, ny: 1});
  ventana('frente', 3.6, 5.65, 10.0, 11.6, 1.7, {vidrio: 0x66737b, marco: 0x5a5854, nx: 3, ny: 1});
  baranda('frente', 0.12, 3.05, 9.5, -0.16, {alto: 0.95, color: BLANCO, cada: 0.13});
  baranda('frente', 3.05, 6.18, 9.5, -0.16, {alto: 0.95, color: BLANCO, cada: 0.13});
  baranda('izq', -0.16, 1.7, 9.5, 0.14, {alto: 0.95, color: BLANCO, cada: 0.13});
  baranda('der', -0.16, 0.6, 9.5, 6.16, {alto: 0.95, color: BLANCO, cada: 0.13});
  caja(0.12, 6.18, 9.95, 9.99, -0.18, -0.14, 'metal', BLANCO);

  // white posts and roof frame
  caja(0.09, 0.19, 9.5, 12.0, -0.21, -0.11, 'metal', BLANCO);
  caja(3.09, 3.21, 9.5, 12.6, -0.21, -0.11, 'metal', BLANCO);
  caja(6.11, 6.21, 9.5, 12.0, -0.21, -0.11, 'metal', BLANCO);
  caja(0.09, 6.21, 11.86, 11.96, -0.2, -0.12, 'metal', BLANCO);
  caja(0.09, 0.17, 11.86, 11.96, -0.2, 1.7, 'metal', BLANCO);
  caja(6.13, 6.21, 11.86, 11.96, -0.2, 1.7, 'metal', BLANCO);
  caja(3.1, 3.2, 12.45, 12.55, -0.35, 1.7, 'metal', BLANCO);
  // purlins below the sheets
  for (const t of [0.33, 0.66]) {
    const y = EAVE + (RIDGE - EAVE) * t;
    const xa = XM * t, xb = 6.3 - XM * t;
    caja(xa - 0.03, xa + 0.03, y - 0.09, y - 0.01, -0.35, 1.7, 'metal', BLANCO);
    caja(xb - 0.03, xb + 0.03, y - 0.09, y - 0.01, -0.35, 1.7, 'metal', BLANCO);
  }
  // diagonal braces
  for (const s of [-1, 1]) {
    cuad([XM, 11.9, -0.16], [XM, 11.98, -0.16], [XM + s * 1.5, 12.33, -0.16], [XM + s * 1.5, 12.25, -0.16], 'metal', BLANCO);
  }

  // ---------- gabled sheet roof ----------
  const ZF = -0.4, ZT = 36.8;
  cuad([0, EAVE, ZF], [XM, RIDGE, ZF], [XM, RIDGE, ZT], [0, EAVE, ZT], 'metal', CHAPA);
  cuad([XM, RIDGE, ZF], [6.3, EAVE, ZF], [6.3, EAVE, ZT], [XM, RIDGE, ZT], 'metal', CHAPA);
  // front and back fascias
  for (const z of [ZF, ZT]) {
    cuad([0, EAVE - 0.1, z], [XM, RIDGE - 0.1, z], [XM, RIDGE + 0.03, z], [0, EAVE + 0.03, z], 'metal', BLANCO);
    cuad([XM, RIDGE - 0.1, z], [6.3, EAVE - 0.1, z], [6.3, EAVE + 0.03, z], [XM, RIDGE + 0.03, z], 'metal', BLANCO);
  }
  // side eaves / gutters
  caja(0, 0.08, EAVE - 0.12, EAVE + 0.02, ZF, ZT, 'metal', BLANCO);
  caja(6.22, 6.3, EAVE - 0.12, EAVE + 0.02, ZF, ZT, 'metal', 0xd2d5d5);
  // ridge cap
  caja(XM - 0.12, XM + 0.12, RIDGE - 0.04, RIDGE + 0.03, ZF, ZT, 'metal', 0xcdd1d2);
  // gable infills
  for (const z of [1.7, ZB]) {
    cuad([X0, EAVE - 0.02, z], [XM, EAVE - 0.02, z], [X1, EAVE - 0.02, z], [XM, RIDGE - 0.01, z], 'concreto', GRIS);
  }
  // sheet joints
  for (let z = 2; z < 36; z += 2) {
    cuad([0.02, EAVE + 0.015, z], [XM, RIDGE + 0.012, z], [XM, RIDGE + 0.012, z + 0.06], [0.02, EAVE + 0.015, z + 0.06], 'metal', 0x9da3a6);
    cuad([XM, RIDGE + 0.012, z], [6.28, EAVE + 0.015, z], [6.28, EAVE + 0.015, z + 0.06], [XM, RIDGE + 0.012, z + 0.06], 'metal', 0x9da3a6);
  }

  // ---------- glazed lantern towards the back ----------
  const lx0 = 1.5, lx1 = 4.8, lz0 = 25, lz1 = 29, ly = 13.6;
  caja(lx0, lx1, 11.9, ly, lz0, lz1, 'liso', 0xb9bdbb);
  ventana('frente', lx0 + 0.15, lx1 - 0.15, 12.75, 13.5, lz0, {vidrio: 0x7d929e, marco: BLANCO, nx: 4});
  ventana('fondo', lx0 + 0.15, lx1 - 0.15, 12.75, 13.5, lz1, {vidrio: 0x7d929e, marco: BLANCO, nx: 4});
  ventana('izq', lz0 + 0.15, lz1 - 0.15, 12.75, 13.5, lx0, {vidrio: 0x7d929e, marco: BLANCO, nx: 5});
  ventana('der', lz0 + 0.15, lz1 - 0.15, 12.75, 13.5, lx1, {vidrio: 0x7d929e, marco: BLANCO, nx: 5});
  const rx0 = lx0 - 0.2, rx1 = lx1 + 0.2, rz0 = lz0 - 0.2, rz1 = lz1 + 0.2;
  const cx = (rx0 + rx1) / 2, za = 26.6, zb = 27.4, AZ = 0x7f929e;
  caja(rx0, rx1, ly - 0.05, ly + 0.05, rz0, rz1, 'metal', BLANCO);
  cuad([rx0, ly + 0.05, rz0], [rx0, ly + 0.05, rz1], [cx, 14.2, zb], [cx, 14.2, za], 'metal', AZ);
  cuad([rx1, ly + 0.05, rz0], [rx1, ly + 0.05, rz1], [cx, 14.2, zb], [cx, 14.2, za], 'metal', AZ);
  cuad([rx0, ly + 0.05, rz0], [cx, ly + 0.05, rz0], [rx1, ly + 0.05, rz0], [cx, 14.2, za], 'metal', AZ);
  cuad([rx0, ly + 0.05, rz1], [cx, ly + 0.05, rz1], [rx1, ly + 0.05, rz1], [cx, 14.2, zb], 'metal', AZ);

  // ---------- back facade (inferred) ----------
  for (const y of [4.5, 7.2, 10.0]) {
    ventana('fondo', 0.7, 2.5, y, y + 1.4, ZB, {vidrio: 0x6f7c84, marco: MARCO, nx: 2, saliente: 0.05});
    ventana('fondo', 3.8, 5.6, y, y + 1.4, ZB, {vidrio: 0x6f7c84, marco: MARCO, nx: 2, saliente: 0.05});
  }
  caja(0.8, 1.8, 0, 2.2, ZB, ZB + 0.05, 'metal', OSCURO);
  ventana('fondo', 3.4, 5.6, 1.2, 2.5, ZB, {vidrio: 0x6f7c84, marco: MARCO, nx: 3, saliente: 0.05});
}
