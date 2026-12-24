export const medidas = { ancho: 16.3, fondo: 10.3, alto: 9.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e6e1, W2 = 0xd5d6d2, B = 0x7fa9c9, B2 = 0x2f8fd0, DK = 0x15171a;
  const GL = 0x3a4247, PK = 0xcf9a9c, IR = 0x1d2126, GR = 0x8d9294, AL = 0xd5dbde;
  const F = 0.2, S = 14.9, S0 = 0.9, Z1 = 10.2, FL = 2.9, T = 6.0;

  // ---------- ground floor massing (garage recessed on the left) ----------
  caja(0.1, 5.2, 0, FL, 1.9, Z1, 'concreto', W2);
  caja(0.1, 0.25, 0, FL, F, 1.9, 'concreto', W);
  caja(5.2, 14.1, 0, FL, F, Z1, 'concreto', W);
  caja(14.1, S, 0, FL, S0, Z1, 'concreto', W);

  // ---------- upper floor massing (side loggia recessed) ----------
  caja(0.1, 13.4, FL, T, F, Z1, 'concreto', W);
  caja(13.4, 14.1, FL, T, F, S0, 'concreto', W);
  caja(13.4, S, FL, T, S0, 5.3, 'concreto', W);
  caja(13.4, S, FL, T, 9.0, Z1, 'concreto', W);
  caja(13.4, S, 4.6, T, 5.3, 9.0, 'concreto', W);
  caja(13.4, S, FL, 3.0, 5.3, 9.0, 'concreto', W2);
  ventana('der', 6.0, 8.3, 3.15, 4.5, 13.4, {vidrio: GL, marco: B, nx: 3});

  // ---------- roof slab, fascia and sloping blue soffit ----------
  caja(0.1, 14.2, T, 6.3, -0.35, Z1, 'concreto', 0xcfd3d3);
  caja(14.2, 15.35, T, 6.3, 0.4, Z1, 'concreto', 0xcfd3d3);
  techo(0.1, 14.2, -0.35, Z1, 6.31, 'concreto', 0x77787a);
  techo(14.2, 15.35, 0.4, Z1, 6.31, 'concreto', 0x77787a);
  caja(0.1, 14.2, 6.28, 6.36, -0.37, -0.25, 'concreto', 0x6d6f6e);
  caja(15.25, 15.37, 6.28, 6.36, 0.4, Z1, 'concreto', 0x6d6f6e);
  cuad([0.1, 5.65, F - 0.01], [14.1, 5.65, F - 0.01], [14.2, T, -0.33], [0.1, T, -0.33], 'liso', B);
  cuad([14.1, 5.7, S0 - 0.01], [S, 5.7, S0 - 0.01], [15.33, T, 0.42], [14.1, T, 0.42], 'liso', B);
  cuad([S + 0.01, 5.7, S0], [S + 0.01, 5.7, Z1], [15.33, T, Z1], [15.33, T, 0.42], 'liso', B);

  // ---------- blue pilaster and little masonry vent above it ----------
  caja(13.6, 14.1, 0, T, -0.2, F, 'concreto', B);
  caja(13.65, 14.1, 6.3, 6.95, 0.0, 0.5, 'concreto', 0xa9aba6);
  pano('frente', 13.76, 13.99, 6.5, 6.82, -0.01, 'liso', DK);
  caja(13.6, 14.15, 6.95, 7.03, -0.05, 0.55, 'concreto', 0x85867f);

  // ---------- upper windows, main facade ----------
  const alta = (a0, a1, tipo) => {
    const y0 = 4.05, y1 = 5.5;
    ventana('frente', a0, a1, y0, y1, F, {vidrio: GL, marco: B, grosor: 0.16, saliente: 0.13});
    const i0 = a0 + 0.16, i1 = a1 - 0.16, b0 = y0 + 0.16, b1 = y1 - 0.16, w = i1 - i0;
    for (const f of [0.17, 0.83]) {
      const m = i0 + w * f;
      caja(m - 0.025, m + 0.025, b0, b1, F - 0.08, F, 'metal', AL);
    }
    caja(i0, i1, b0, b0 + 0.04, F - 0.08, F, 'metal', AL);
    caja(i0, i1, b1 - 0.04, b1, F - 0.08, F, 'metal', AL);
    const z = F - 0.05;
    if (tipo === 0) {
      const c = (i0 + i1) / 2 - 0.05, ym = b0 + 0.5;
      cuad([c - 0.62, b1, z], [c + 0.62, b1, z], [c + 0.09, ym, z], [c - 0.09, ym, z], 'liso', PK);
      cuad([c - 0.09, ym, z], [c + 0.09, ym, z], [c + 0.2, b0, z], [c - 0.2, b0, z], 'liso', 0xc08a8d);
    } else {
      const c0 = i0 + w * (tipo === 1 ? 0.6 : 0.42);
      cuad([c0 + 0.08, b1, z], [i1 - 0.05, b1, z], [i1 - 0.05, b0, z], [c0, b0, z], 'liso', PK);
      for (let k = 1; k < 5; k++) {
        const q = c0 + (i1 - c0) * k / 5;
        pano('frente', q, q + 0.04, b0, b1, z - 0.01, 'liso', 0xb58185);
      }
    }
  };
  alta(0.5, 2.8, 0);
  alta(4.2, 6.7, 0);
  alta(7.55, 10.0, 1);
  alta(10.7, 13.0, 2);

  // ---------- signs on the main facade ----------
  caja(0.2, 6.5, 2.98, 3.98, F - 0.05, F, 'liso', 0x9cc4e6);
  aviso('frente', 0.2, 6.5, 3.25, 3.98, F - 0.06, 'LavaSeco Unitex', {fondo: 0xa9cdec, tinta: 0xd9713a});
  aviso('frente', 0.2, 6.5, 2.98, 3.25, F - 0.06, 'DOMICILIOS: 300 491 6110 - 322 715 5999 - (601) 612 9172', {fondo: 0x86b4e0, tinta: 0x9c2436});
  caja(7.5, 13.0, 2.98, 3.92, F - 0.05, F, 'liso', 0xcfcdbd);
  aviso('frente', 7.5, 9.3, 3.5, 3.92, F - 0.06, 'SERVICIO A DOMICILIO', {fondo: 0xc9c5b8, tinta: 0xa8483c});
  aviso('frente', 7.5, 9.3, 2.98, 3.5, F - 0.06, '387 0814  612 91 72', {fondo: 0x2d5a78, tinta: 0xf0e95a});
  aviso('frente', 9.3, 13.0, 3.3, 3.92, F - 0.06, 'LavaSeco Unitex', {fondo: 0xd3d0c0, tinta: 0xc98a3c});
  aviso('frente', 9.3, 13.0, 2.98, 3.3, F - 0.06, '322 715 59 99  612 91 72  387 08 14', {fondo: 0x4b6a4a, tinta: 0xf0e95a});

  // ---------- garage / reception opening ----------
  pano('frente', 0.25, 5.2, 0, 2.6, 1.88, 'liso', DK);
  caja(0.1, 5.2, 2.55, FL, F, 0.4, 'concreto', W);
  caja(1.95, 2.1, 0, 2.55, F, 0.4, 'liso', B2);
  caja(2.1, 2.16, 0, 2.55, -0.45, 0.4, 'metal', B2);
  caja(2.42, 2.48, 0, 2.55, -0.35, 0.4, 'metal', B2);
  caja(2.16, 2.42, 0, 2.55, 0.3, 0.38, 'metal', B2);
  caja(5.0, 5.2, 0, 2.55, F - 0.03, 0.4, 'liso', B2);
  caja(4.94, 5.0, 0, 2.55, -0.55, 0.4, 'metal', B2);
  caja(0.25, 5.2, 2.5, 2.57, F - 0.03, 0.4, 'metal', B2);
  caja(2.9, 3.6, 2.58, 2.88, F - 0.04, F, 'liso', 0x23251f);
  aviso('frente', 2.9, 3.6, 2.58, 2.88, F - 0.05, 'ATENCION AL PUBLICO', {fondo: 0x23251f, tinta: 0xc9c49a});

  // ---------- barred ground-floor windows ----------
  const baja = (a0, a1, y0, y1, nx) => {
    ventana('frente', a0, a1, y0, y1, F, {vidrio: 0x2a3033, marco: B, grosor: 0.13, saliente: 0.1, nx});
    const n = Math.round((a1 - a0 - 0.26) / 0.16);
    for (let k = 1; k < n; k++) {
      const x = a0 + 0.13 + (a1 - a0 - 0.26) * k / n;
      caja(x - 0.01, x + 0.01, y0 + 0.1, y1 - 0.1, F - 0.09, F - 0.07, 'metal', AL);
    }
    for (const f of [0.33, 0.67]) {
      const y = y0 + (y1 - y0) * f;
      caja(a0 + 0.1, a1 - 0.1, y - 0.012, y + 0.012, F - 0.09, F - 0.07, 'metal', AL);
    }
  };
  baja(5.5, 7.6, 1.95, 2.8, 3);
  baja(8.2, 9.8, 0.7, 2.75, 2);
  baja(10.7, 12.6, 0.7, 2.75, 2);

  // ---------- galvanised flue ----------
  caja(7.05, 7.37, 2.45, 6.95, -0.62, -0.34, 'metal', GR);
  for (const y of [2.6, 4.3, 5.5]) caja(7.03, 7.39, y, y + 0.07, -0.64, F, 'metal', 0x777b7c);
  caja(7.0, 7.42, 6.75, 6.95, -0.67, -0.29, 'metal', 0x7d7770);
  caja(6.88, 7.54, 6.98, 7.05, -0.8, -0.16, 'metal', 0x5b4940);
  caja(7.1, 7.32, 6.9, 7.0, -0.58, -0.38, 'metal', 0x4a403a);

  // ---------- roof antenna and vent ----------
  caja(4.58, 4.62, 6.3, 9.0, 2.98, 3.02, 'metal', GR);
  caja(4.0, 5.2, 7.5, 7.52, 2.99, 3.01, 'metal', GR);
  caja(4.59, 4.61, 7.5, 7.52, 2.4, 3.6, 'metal', GR);
  caja(4.55, 4.65, 7.44, 7.58, 2.95, 3.05, 'metal', 0x55595b);
  caja(12.6, 12.9, 6.3, 6.7, 4.6, 4.9, 'metal', GR);
  caja(12.45, 13.05, 6.7, 6.78, 4.45, 5.05, 'metal', 0x55504b);

  // ---------- upper side facade ----------
  ventana('der', 1.7, 4.2, 4.0, 5.5, S, {vidrio: GL, marco: B, grosor: 0.15, saliente: 0.12});
  for (const z of [2.25, 3.65]) caja(S, S + 0.08, 4.15, 5.35, z - 0.025, z + 0.025, 'metal', AL);
  const cx = S + 0.06;
  cuad([cx, 5.34, 2.0], [cx, 5.34, 2.93], [cx, 4.7, 2.25], [cx, 4.7, 2.0], 'liso', 0xd8d3cf);
  cuad([cx, 5.34, 2.97], [cx, 5.34, 3.9], [cx, 4.7, 3.9], [cx, 4.7, 3.65], 'liso', 0xd8d3cf);
  caja(S, S + 0.05, 3.1, 3.9, 1.6, 4.4, 'liso', 0xd6d2c4);
  aviso('der', 1.6, 4.4, 3.1, 3.9, S + 0.06, 'LavaSeco Unitex', {fondo: 0xd9d5c8, tinta: 0xc98a3c});
  caja(S, S + 0.05, 4.5, 5.65, 4.5, 9.1, 'liso', 0x7fb0e0);
  aviso('der', 4.5, 9.1, 4.5, 5.65, S + 0.06, 'LavaSeco Unitex', {fondo: 0x86b6e6, tinta: 0xd9713a});
  caja(S, S + 0.08, FL, T, 9.35, 9.6, 'concreto', B);

  // ---------- ground floor on the side: shop behind the fence ----------
  ventana('der', 1.4, 3.6, 0.8, 2.3, S, {vidrio: GL, marco: B, nx: 3});
  ventana('der', 4.0, 6.6, 0.5, 2.35, S, {vidrio: GL, marco: 0xb98a4a, nx: 4});
  pano('der', 7.1, 8.7, 0, 2.35, S + 0.02, 'liso', DK);
  ventana('der', 8.9, 10.1, 0.3, 2.35, S, {vidrio: GL, marco: 0x2f7a3c, nx: 2});

  // ---------- lean-to canopy wrapping the corner ----------
  caja(12.2, 14.1, 2.72, 2.8, -1.42, F, 'metal', 0xd3d6d4);
  caja(14.1, 16.28, 2.72, 2.8, -1.42, S0, 'metal', 0xd3d6d4);
  caja(S, 16.28, 2.72, 2.8, S0, Z1, 'metal', 0xd3d6d4);
  caja(12.2, 16.28, 2.62, 2.72, -1.42, -1.36, 'metal', 0x3f78a8);
  for (let k = 0; k < 5; k++) {
    const x = 12.3 + k * 0.42;
    caja(x, x + 0.05, 2.64, 2.72, -1.4, F, 'metal', 0x3f78a8);
  }
  caja(14.0, 16.22, 2.25, 2.72, -1.4, -1.35, 'liso', 0x9cc4e6);
  aviso('frente', 14.0, 16.22, 2.25, 2.72, -1.42, 'LAVASECO UNITEX', {fondo: 0xa9cdec, tinta: 0xc62f34});
  caja(16.16, 16.22, 2.25, 2.72, -1.4, Z1, 'liso', 0x9cc4e6);
  aviso('der', -1.35, 6.7, 2.25, 2.72, 16.24, 'SASTRERIA Y LAVANDERIA', {fondo: 0xb4d2ea, tinta: 0xc62f34});
  aviso('der', 6.8, 8.7, 2.25, 2.72, 16.24, 'LAVANDERIA', {fondo: 0x8fbde6, tinta: 0xc62f34});
  aviso('der', 8.8, 10.15, 2.25, 2.72, 16.24, 'CIGARRERIA', {fondo: 0x3f8a48, tinta: 0xf2ecd0});

  // ---------- fence, main street: open black bars left, blue sheet right ----------
  caja(0.1, 7.3, 0, 0.08, -1.42, -1.3, 'concreto', 0x9a9a95);
  caja(0.1, 0.2, 0, 0.08, -1.42, F, 'concreto', 0x9a9a95);
  baranda('frente', 0.1, 7.3, 0.06, -1.36, {alto: 2.0, color: IR, cada: 0.2});
  caja(0.1, 7.3, 1.62, 1.66, -1.38, -1.34, 'metal', IR);
  for (const x of [0.1, 1.9, 4.4, 6.7]) caja(x, x + 0.07, 0, 2.15, -1.4, -1.33, 'metal', IR);

  caja(7.3, 16.25, 0, 0.35, -1.44, -1.2, 'concreto', 0xdededa);
  caja(7.3, 16.25, 0.3, 2.1, -1.32, -1.28, 'metal', B2);
  caja(7.3, 7.34, 0, 2.1, -1.3, F, 'metal', B2);
  baranda('frente', 7.3, 16.2, 0.33, -1.37, {alto: 1.95, color: IR, cada: 0.2});
  caja(7.3, 16.2, 1.8, 1.84, -1.39, -1.32, 'metal', IR);
  for (const x of [7.3, 9.6, 12.2, 14.4]) caja(x, x + 0.07, 0.3, x > 12 ? 2.72 : 2.35, -1.4, -1.32, 'metal', IR);

  // ---------- fence, side street ----------
  caja(16.02, 16.26, 0, 0.45, -1.44, 6.9, 'concreto', 0xdededa);
  caja(16.1, 16.14, 0.4, 2.25, -1.3, 3.2, 'metal', B2);
  baranda('der', -1.35, 6.9, 0.43, 16.18, {alto: 1.75, color: 0x23568a, cada: 0.2});
  for (const z of [-1.4, 1.0, 3.2, 5.0, 6.85]) caja(16.12, 16.2, 0, 2.72, z, z + 0.08, 'metal', 0x23568a);
  // planters and timber behind the open section
  for (let k = 0; k < 6; k++) {
    const z = 3.4 + k * 0.57;
    caja(16.04, 16.1, 0.4, 1.35, z, z + 0.38, 'liso', k % 2 ? 0xd9d6cc : 0xb07a35);
  }
  // hanging price board and green kiosk end
  caja(16.1, 16.2, 0.5, 2.25, 6.2, 6.85, 'liso', 0x3b5fa0);
  aviso('der', 6.2, 6.85, 0.5, 2.25, 16.22, 'SERVICIOS', {fondo: 0x3b5fa0, tinta: 0xf2ecd0});
  caja(16.08, 16.2, 0, 2.72, 8.7, 8.8, 'metal', 0x2f7a3c);
  caja(16.1, 16.15, 0, 2.25, 8.8, Z1, 'metal', 0x2f7a3c);
  baranda('der', 8.8, 10.15, 0.05, 16.19, {alto: 2.1, color: 0x1f5a2b, cada: 0.18});
  caja(S, 16.15, 0, 2.72, 10.12, Z1, 'concreto', W2);

  // ---------- back: plain wall with small service windows ----------
  for (const x of [2.2, 6.2, 10.2]) {
    ventana('fondo', x, x + 1.4, 4.2, 5.3, Z1, {vidrio: GL, marco: B, saliente: 0.04, nx: 2});
  }
}
