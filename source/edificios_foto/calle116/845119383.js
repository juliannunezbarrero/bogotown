export const medidas = { ancho: 10.0, fondo: 23.6, alto: 8.05 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const AZUL = 0x1f3f9c, ROJO = 0xc4303a, GRIS = 0x5d636a, GRISC = 0x747b82;
  const BLANCO = 0xd9dad6, MURO = 0xb9b8b2, OSC = 0x25272a, FILM = 0xb4b9b7;
  const XL = 0.27, XR = 9.95, ZF = 5.5, ZB = 19.9;

  // flat disc on the front plane, built from horizontal strips
  function disco(cx, cy, rx, ry, z, color, n){
    for (let i = 0; i < n; i++){
      const a = -Math.PI / 2 + Math.PI * i / n, b = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const wa = Math.max(0.004, Math.cos(a) * rx), wb = Math.max(0.004, Math.cos(b) * rx);
      const ya = cy + Math.sin(a) * ry, yb = cy + Math.sin(b) * ry;
      cuad([cx - wa, ya, z], [cx + wa, ya, z], [cx + wb, yb, z], [cx - wb, yb, z], 'liso', color);
    }
  }

  // ---------- FRONT VOLUME: ground floor ----------
  caja(XL, 3.85, 0, 3.95, 0.3, ZF, 'concreto', MURO);
  caja(XL, 0.5, 0, 3.95, 0.05, 0.3, 'liso', BLANCO);
  caja(3.62, 3.85, 0, 3.95, 0.05, 0.3, 'liso', 0x8f9190);
  caja(9.65, XR, 0, 3.95, 0.05, ZF, 'liso', BLANCO);
  caja(3.85, 9.65, 0, 3.95, 4.3, ZF, 'liso', OSC);
  caja(3.85, 9.65, 0, 0.05, 0.05, 4.3, 'concreto', 0x6d6c69);
  // recess lining
  pano('der', 0.35, 4.3, 0.05, 3.95, 3.87, 'liso', 0x4a4c4e);
  pano('izq', 0.35, 4.3, 0.05, 3.95, 9.63, 'liso', 0x55575a);
  // workshop back wall: glazed partition and red strip
  ventana('frente', 4.3, 6.6, 0.1, 2.5, 4.28, {vidrio: 0x3a444b, marco: 0x777b7e, nx: 3, ny: 1});
  pano('frente', 7.0, 9.3, 0.1, 2.4, 4.27, 'metal', 0x3b3e42);
  caja(3.87, 9.63, 2.75, 3.05, 4.2, 4.3, 'liso', 0x8c2a31);
  // rolled-up shutter over the opening
  caja(3.85, 9.65, 3.6, 3.95, 0.12, 0.5, 'metal', 0x8b8e90);
  caja(3.85, 3.95, 0.05, 3.6, 0.12, 0.25, 'metal', 0x6e7174);
  caja(9.55, 9.65, 0.05, 3.6, 0.12, 0.25, 'metal', 0x6e7174);

  // closed left roller shutter
  pano('frente', 0.5, 3.62, 0, 3.95, 0.28, 'metal', 0xa3a5a4);
  for (let i = 0; i < 25; i++){
    const y = 0.08 + i * 0.15;
    caja(0.55, 3.57, y, y + 0.09, 0.24, 0.3, 'metal', i % 2 ? 0xaeb0af : 0xa5a7a6);
  }
  caja(0.5, 0.57, 0, 3.95, 0.18, 0.3, 'metal', 0x7d8082);
  caja(3.55, 3.62, 0, 3.95, 0.18, 0.3, 'metal', 0x7d8082);
  caja(0.5, 3.62, 3.78, 3.95, 0.12, 0.3, 'metal', 0x85888a);
  // graffiti on the shutter
  const g = [[0.98, 1.3, 0.38, 0.62], [1.65, 1.4, 0.36, 0.55], [2.3, 1.3, 0.38, 0.6], [2.98, 1.38, 0.38, 0.56]];
  for (const q of g) disco(q[0], q[1], q[2], q[3], 0.232, 0x55585c, 8);
  for (const q of g) disco(q[0], q[1], q[2] - 0.06, q[3] - 0.06, 0.224, 0xdcdddc, 8);
  for (const q of g) disco(q[0] + 0.04, q[1] + 0.05, 0.1, 0.2, 0.216, 0x6a6d72, 6);

  // ---------- FRONT VOLUME: upper floor ----------
  caja(XL, XR, 3.95, 6.8, 0.1, ZF, 'liso', MURO);
  // red sign band, wrapping the left corner
  caja(0.14, 9.98, 3.95, 4.5, -0.12, 0.1, 'liso', ROJO);
  caja(0.14, XL, 3.95, 4.5, 0.1, 5.3, 'liso', ROJO);
  caja(0.14, 9.98, 4.5, 4.55, -0.14, 0.1, 'metal', 0xcfd0ce);
  aviso('frente', 0.45, 2.25, 4.06, 4.4, -0.135, 'REPUESTOS', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 2.75, 5.25, 4.06, 4.4, -0.135, 'SALA DE VENTAS', {fondo: ROJO, tinta: 0xffffff});
  aviso('frente', 5.8, 8.8, 4.06, 4.4, -0.135, 'SERVICIO TÉCNICO', {fondo: ROJO, tinta: 0xffffff});
  for (const cx of [2.5, 5.52, 9.2]){
    disco(cx, 4.23, 0.16, 0.16, -0.135, 0xf2f0ee, 8);
    disco(cx, 4.23, 0.07, 0.07, -0.143, ROJO, 6);
  }
  pano('frente', 9.55, 9.9, 4.0, 4.17, -0.135, 'liso', 0xe8e8e4);

  // continuous strip of large panes
  const xs = [0.33, 1.9, 3.6, 5.1, 7.4, 9.75];
  for (let i = 0; i < 5; i++){
    ventana('frente', xs[i], xs[i + 1], 4.57, 6.4, 0.1, {
      vidrio: i === 0 ? 0x7e898d : FILM, marco: 0xc9cbc9, grosor: 0.05, saliente: 0.06
    });
  }
  // left side return of the glazing
  rejilla(0.2, 5.2, 4.57, 6.4, 3, 1, (a0, a1, y0, y1) => {
    ventana('izq', a0, a1, y0, y1, XL, {vidrio: 0x59656c, marco: 0xc9cbc9, grosor: 0.05, saliente: 0.06});
  });

  // white fascia
  caja(0.16, 9.98, 6.4, 6.8, -0.08, 0.1, 'liso', 0xdedfdc);
  caja(0.16, XL, 6.4, 6.8, 0.1, ZF, 'liso', 0xd2d3d0);
  aviso('frente', 0.5, 2.6, 6.47, 6.73, -0.095, 'ACEITAR MOTOS', {fondo: 0xdedfdc, tinta: 0x222428});

  // ribbed metal parapet
  caja(0.16, 9.98, 6.8, 8.0, -0.15, 0.1, 'metal', GRIS);
  caja(0.16, 0.4, 6.8, 8.0, 0.1, ZF, 'metal', GRIS);
  caja(9.78, 9.98, 6.8, 8.0, 0.1, ZF, 'metal', GRIS);
  caja(0.4, 9.78, 6.8, 7.6, ZF - 0.2, ZF, 'liso', 0x8b8d8c);
  for (let i = 0; i < 8; i++){
    const y = 6.83 + i * 0.145;
    caja(0.13, 9.98, y, y + 0.075, -0.19, -0.15, 'metal', GRISC);
    caja(0.12, 0.16, y, y + 0.075, -0.19, ZF, 'metal', GRISC);
  }
  caja(0.12, 9.98, 7.98, 8.05, -0.2, 0.14, 'metal', 0x8a9095);
  caja(0.12, 0.42, 7.98, 8.05, 0.14, ZF, 'metal', 0x8a9095);
  caja(9.76, 9.98, 7.98, 8.05, 0.14, ZF, 'metal', 0x8a9095);
  techo(0.4, 9.78, 0.1, ZF - 0.2, 6.86, 'concreto', 0x8c8b87);

  // YAMAHA sign and tuning-fork emblem
  caja(1.38, 4.45, 6.94, 7.8, -0.22, -0.15, 'metal', GRIS);
  aviso('frente', 1.4, 4.43, 6.96, 7.78, -0.232, 'YAMAHA', {fondo: GRIS, tinta: 0xd8232f});
  caja(0.62, 1.12, 7.12, 7.62, -0.22, -0.15, 'metal', ROJO);
  disco(0.87, 7.37, 0.43, 0.43, -0.226, 0xd8232f, 12);
  disco(0.87, 7.37, 0.36, 0.36, -0.234, 0xf0e8e6, 12);
  disco(0.87, 7.37, 0.31, 0.31, -0.242, 0xd8232f, 12);
  for (let k = 0; k < 3; k++){
    const a = Math.PI / 2 + k * Math.PI / 3;
    const dx = Math.cos(a), dy = Math.sin(a), r = 0.3, w = 0.025;
    cuad([0.87 - dx * r - dy * w, 7.37 - dy * r + dx * w, -0.25],
         [0.87 - dx * r + dy * w, 7.37 - dy * r - dx * w, -0.25],
         [0.87 + dx * r + dy * w, 7.37 + dy * r - dx * w, -0.25],
         [0.87 + dx * r - dy * w, 7.37 + dy * r + dx * w, -0.25], 'liso', 0xf0e8e6);
  }

  // ---------- REAR WAREHOUSE ----------
  caja(XL, XR, 0, 6.4, ZF, ZB, 'concreto', 0xa9a7a0);
  // left flank painted blue
  pano('izq', 0.32, ZF, 0, 3.95, XL - 0.015, 'liso', AZUL);
  pano('izq', ZF, ZB, 0, 6.4, XL - 0.015, 'liso', AZUL);
  for (let i = 0; i <= 12; i++){
    const z = ZF + 0.05 + i * 1.18;
    caja(XL - 0.05, XL, 0, 6.4, z, z + 0.06, 'liso', 0x1a3587);
  }
  caja(XL - 0.08, XL + 0.1, 6.4, 6.52, ZF, ZB, 'metal', 0x2a4aa8);
  caja(XR - 0.1, XR, 6.4, 6.52, ZF, ZB, 'metal', 0x8d8f8f);
  // low gabled metal roof
  const XM = (XL + XR) / 2, YR = 7.25;
  cuad([XL, 6.42, ZF], [XL, 6.42, ZB], [XM, YR, ZB], [XM, YR, ZF], 'metal', 0x92979a);
  cuad([XR, 6.42, ZF], [XR, 6.42, ZB], [XM, YR, ZB], [XM, YR, ZF], 'metal', 0x8a8f92);
  for (const z of [ZF, ZB]){
    cuad([XL, 6.4, z], [XR, 6.4, z], [XM + 0.01, YR, z], [XM - 0.01, YR, z], 'liso', 0xa09f99);
  }
  caja(XM - 0.12, XM + 0.12, YR - 0.05, YR + 0.05, ZF, ZB, 'metal', 0x7c8184);
  // translucent roof sheets
  for (let i = 0; i < 4; i++){
    const z = 7.4 + i * 3.2, s = (YR - 6.42) / (XM - XL);
    const xa = 1.3, xb = 4.1;
    const ya = 6.45 + (xa - XL) * s, yb = 6.45 + (xb - XL) * s;
    cuad([xa, ya, z], [xa, ya, z + 0.8], [xb, yb, z + 0.8], [xb, yb, z], 'liso', 0xc3cbca);
    const xc = XL + XR - xa, xd = XL + XR - xb;
    cuad([xc, ya, z], [xc, ya, z + 0.8], [xd, yb, z + 0.8], [xd, yb, z], 'liso', 0xc3cbca);
  }

  // ---------- BACK ANNEX (L-shaped lot) ----------
  caja(6.15, XR, 0, 3.6, ZB, 23.5, 'concreto', 0xa3a19a);
  caja(6.15, XR, 3.6, 3.8, 23.35, 23.5, 'concreto', 0x94928c);
  caja(6.15, 6.3, 3.6, 3.8, ZB, 23.35, 'concreto', 0x94928c);
  caja(XR - 0.15, XR, 3.6, 3.8, ZB, 23.35, 'concreto', 0x94928c);
  techo(6.3, XR - 0.15, ZB, 23.35, 3.63, 'concreto', 0x85847f);
  ventana('fondo', 7.2, 8.9, 1.5, 2.7, 23.5, {vidrio: 0x55626a, marco: 0x8b8e90, nx: 2, ny: 1});
  // rear wall openings
  ventana('fondo', 0.9, 2.9, 4.3, 5.4, ZB, {vidrio: 0x55626a, marco: 0x8b8e90, nx: 3, ny: 1});
  ventana('fondo', 3.6, 5.6, 4.3, 5.4, ZB, {vidrio: 0x55626a, marco: 0x8b8e90, nx: 3, ny: 1});
  pano('fondo', 2.4, 3.5, 0, 2.2, ZB + 0.02, 'metal', 0x5b6064);
}
