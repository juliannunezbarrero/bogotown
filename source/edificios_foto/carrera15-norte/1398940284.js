export const medidas = { ancho: 12.5, fondo: 15.8, alto: 9.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12.5, D = 15.8;
  const blanco = 0xe9eaec, blanco2 = 0xdcdee1, gris = 0x8f9190, azul = 0x2f5fa8;
  const vid = 0x7f8b90, vidOsc = 0x4a555a, marco = 0xc9cccd, navy = 0x1b2550, naranja = 0xe58a2e;
  const XU = 0.35, XG = 0.9, ZG = 0.25;

  // --- main volumes: upper floor overhangs the ground floor
  caja(XG, W, 0, 3.0, ZG, D, 'liso', blanco);
  caja(XU, W, 3.0, 5.7, 0, D, 'liso', blanco);
  caja(XU, W, 5.7, 6.5, 0, 0.3, 'liso', blanco);
  caja(XU, W, 5.7, 6.0, D - 0.3, D, 'liso', blanco2);

  // --- double gabled roof, ridges parallel to the main street
  const perfil = [[-0.4, 6.65], [4, 7.5], [8, 6.1], [12, 7.3], [D, 6.1]];
  const g = 0.36;
  for (let i = 0; i < perfil.length - 1; i++) {
    const [za, ya] = perfil[i], [zb, yb] = perfil[i + 1];
    inclinado(0, W, ya, za, yb, zb, 'concreto', gris);
    cuad([0, ya - g, za], [0, yb - g, zb], [0, yb, zb], [0, ya, za], 'liso', blanco);
    cuad([0, ya - g, za], [XU, ya - g, za], [XU, yb - g, zb], [0, yb - g, zb], 'liso', blanco2);
    const z0 = Math.max(za, 0);
    const y0 = ya + (yb - ya) * (z0 - za) / (zb - za);
    for (const x of [XU, W]) {
      cuad([x, 5.7, z0], [x, 5.7, zb], [x, yb - 0.02, zb], [x, y0 - 0.02, z0], 'liso', blanco);
    }
    // roofing sheet joints
    for (let k = 1; k < 12; k++) {
      const x = k * W / 12;
      cuad([x - 0.03, ya + 0.015, za], [x + 0.03, ya + 0.015, za], [x + 0.03, yb + 0.015, zb], [x - 0.03, yb + 0.015, zb], 'concreto', 0x747776);
    }
  }
  // front eave band with gutter lip
  caja(0, W, 6.22, 6.65, -0.42, 0.05, 'liso', blanco);
  caja(0, W, 6.6, 6.7, -0.5, -0.36, 'metal', 0xc3c6c8);
  pano('fondo', 0, W, 5.74, 6.1, D, 'liso', blanco);

  // --- rooftop water tank block and antennas
  caja(4.2, 6.2, 6.0, 8.2, 6.2, 7.8, 'concreto', 0x85867f);
  caja(4.12, 6.28, 8.2, 8.32, 6.12, 7.88, 'concreto', 0x73746e);
  caja(4.4, 4.45, 8.3, 9.45, 6.5, 6.55, 'metal', 0x777777);
  caja(3.9, 4.95, 9.2, 9.24, 6.5, 6.55, 'metal', 0x777777);
  for (let i = 0; i < 4; i++) caja(4.0 + i * 0.27, 4.03 + i * 0.27, 9.2, 9.24, 6.25, 6.8, 'metal', 0x777777);
  caja(5.7, 5.74, 8.3, 9.4, 6.6, 6.64, 'metal', 0x777777);
  // small chimney near the corner
  caja(1.0, 1.7, 6.6, 7.55, 2.4, 3.0, 'concreto', 0x70746c);

  // --- upper front windows: frosted pane with a clear transom
  for (const [a, b] of [[0.8, 3.6], [5.65, 8.6], [9.45, 12.15]]) {
    ventana('frente', a, b, 3.98, 5.42, 0, {vidrio: vid, marco, grosor: 0.05});
    ventana('frente', a, b, 5.42, 5.85, 0, {vidrio: vidOsc, marco, grosor: 0.05, nx: 2});
    caja(a - 0.05, b + 0.05, 3.9, 3.98, -0.09, 0, 'liso', blanco2);
  }

  // --- insurance company sign
  caja(0.3, 6.35, 3.02, 3.84, -0.16, 0, 'metal', navy);
  pano('frente', 0.33, 4.9, 3.05, 3.81, -0.175, 'liso', naranja);
  pano('frente', 4.9, 6.32, 3.05, 3.81, -0.175, 'liso', 0x24376f);
  cuad([4.75, 3.05, -0.185], [4.98, 3.05, -0.185], [5.12, 3.81, -0.185], [4.9, 3.81, -0.185], 'liso', 0x3f69a8);
  aviso('frente', 1.35, 4.2, 3.36, 3.76, -0.19, 'Aseguradora Solidaria', {fondo: naranja, tinta: navy});
  aviso('frente', 1.35, 2.75, 3.09, 3.35, -0.19, 'de Colombia', {fondo: naranja, tinta: navy});
  // logo: ring with two feet
  const cx = 0.86, cy = 3.5;
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6, b = (i + 1) * Math.PI / 6, r = 0.14, R = 0.24;
    cuad([cx + r * Math.cos(a), cy + r * Math.sin(a), -0.19], [cx + R * Math.cos(a), cy + R * Math.sin(a), -0.19],
         [cx + R * Math.cos(b), cy + R * Math.sin(b), -0.19], [cx + r * Math.cos(b), cy + r * Math.sin(b), -0.19], 'liso', navy);
  }
  for (const s of [-1, 1]) {
    cuad([cx + s * 0.04, 3.29, -0.192], [cx + s * 0.16, 3.33, -0.192], [cx + s * 0.34, 3.17, -0.192], [cx + s * 0.28, 3.1, -0.192], 'liso', navy);
  }

  // --- ground floor windows with bars and wavy decals
  for (const [a, b] of [[2.0, 5.15], [8.65, 12.0]]) {
    ventana('frente', a, b, 0.68, 2.72, ZG, {vidrio: vid, marco, grosor: 0.06, nx: 2});
    const n = 16, zp = ZG - 0.05;
    pano('frente', a + 0.06, b - 0.06, 2.28, 2.32, zp, 'liso', 0xd5d9da);
    for (let i = 1; i < n; i++) {
      const x = a + i * (b - a) / n;
      pano('frente', x - 0.015, x + 0.015, 2.05, 2.66, zp, 'liso', 0xd5d9da);
    }
    for (let w = 0; w < 2; w++) {
      const f = t => 1.18 - w * 0.2 + 0.1 * Math.sin(t * 6.283 + w * 0.5);
      for (let i = 0; i < 12; i++) {
        const t0 = i / 12, t1 = (i + 1) / 12;
        const xa = a + 0.08 + t0 * (b - a - 0.16), xb = a + 0.08 + t1 * (b - a - 0.16);
        cuad([xa, f(t0), zp], [xb, f(t1), zp], [xb, f(t1) + 0.05, zp], [xa, f(t0) + 0.05, zp], 'liso', 0x30383c);
      }
    }
    caja(a - 0.05, b + 0.05, 0.6, 0.68, ZG - 0.09, ZG, 'liso', blanco2);
  }

  // --- entrance: fixed pane and glazed door, blue ramp
  ventana('frente', 6.1, 7.25, 0.15, 2.75, ZG, {vidrio: 0x68757b, marco, grosor: 0.06});
  ventana('frente', 7.25, 8.3, 0.15, 2.75, ZG, {vidrio: 0x2d3437, marco: 0x9da1a3, grosor: 0.08, nx: 2});
  for (let i = 1; i < 8; i++) {
    const x = 7.25 + i * 1.05 / 8;
    caja(x - 0.012, x + 0.012, 0.2, 2.68, ZG - 0.08, ZG, 'metal', 0x8b8f91);
  }
  caja(7.2, 7.26, 0.95, 1.5, ZG - 0.13, ZG, 'metal', 0xd8d8d8);
  aviso('frente', 6.95, 7.7, 2.8, 2.97, ZG - 0.02, '108-04', {fondo: blanco, tinta: 0x333333});
  for (const x of [6.35, 6.65]) pano('frente', x, x + 0.2, 2.3, 2.5, ZG - 0.05, 'liso', 0xb8403c);
  caja(6.0, 8.45, 0, 0.14, -0.55, ZG, 'concreto', azul);
  cuad([6.0, 0.14, -0.55], [8.45, 0.14, -0.55], [8.45, 0.01, -1.3], [6.0, 0.01, -1.3], 'concreto', azul);
  // blue skirting
  caja(XG - 0.03, 6.0, 0, 0.14, ZG - 0.03, ZG, 'liso', azul);
  caja(8.45, W, 0, 0.14, ZG - 0.03, ZG, 'liso', azul);
  pano('izq', ZG, D, 0, 0.14, XG - 0.02, 'liso', azul);
  // street plate by the corner
  aviso('frente', 1.1, 1.75, 2.62, 2.9, ZG - 0.02, 'CL 108', {fondo: 0x1f4a35, tinta: 0xffffff});

  // --- left side facade
  for (const [a, b] of [[1.2, 3.5], [5.2, 6.5], [9.3, 11.0], [12.7, 14.4]]) {
    ventana('izq', a, b, 3.95, 5.35, XU, {vidrio: vid, marco, grosor: 0.05, nx: 2});
    ventana('izq', a, b, 5.35, 5.68, XU, {vidrio: vidOsc, marco, grosor: 0.05, nx: 2});
  }
  for (const [a, b] of [[0.9, 3.0], [4.9, 6.7], [9.3, 11.0], [12.7, 14.4]]) {
    ventana('izq', a, b, 0.7, 2.65, XG, {vidrio: vidOsc, marco, grosor: 0.06, nx: 2, ny: 2});
  }

  // --- back: plausible plain rear windows and service door
  for (const [a, b] of [[1.6, 3.4], [5.4, 7.2], [9.2, 11.0]]) {
    ventana('fondo', a, b, 4.0, 5.4, D - 0.07, {vidrio: vidOsc, marco, grosor: 0.05, nx: 2, saliente: 0.06});
    pano('fondo', a, b, 4.0, 5.4, D, 'vidrio', vidOsc);
  }
  pano('fondo', 5.8, 6.8, 0, 2.2, D, 'metal', 0x8d9294);
}
