export const medidas = { ancho: 14.9, fondo: 13.9, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xe6e4dc, BANDA = 0xa9a594, FASCIA = 0xaaa797, FASCIA2 = 0x858273;
  const MADERA = 0x5e3d2c, PORTON = 0x8a5a3c, VID = 0x77736a, VOSC = 0x3b3f42;
  const TEJA = 0x8d8a83, PIEDRA = 0xc9c7be, JUNTA = 0x98958a;
  const XL = 3.6, XS = 8.1, XB = 10.5, XR = 14.65, ZA = 0.1, ZB = 1.3, ZR = 1.75, ZW = 9.3, ZF = 13.65, XW = 0.25;
  const T = 5.2;
  const h = z => z <= 9.3 ? 5.55 + 0.75 * z / 9.3 : 6.3 - 1.05 * (z - 9.3) / 4.6;

  // ---------- main volumes ----------
  caja(XL, XS, 0, T, ZA, ZF, 'concreto', BLANCO);
  caja(XW, XL, 0, T, ZW, ZF, 'concreto', BLANCO);
  caja(XS, XB, 0, 2.7, 2.4, ZF, 'concreto', BLANCO);
  caja(XS, XB, 2.7, T, ZR, ZF, 'concreto', BLANCO);
  caja(XB, XR, 2.4, T, ZB, ZF, 'concreto', BLANCO);
  caja(XB, XR, 0, 2.4, 1.65, ZF, 'concreto', BLANCO);
  caja(XB, 10.72, 0, 2.4, ZB, 1.65, 'concreto', BLANCO);
  caja(14.4, XR, 0, 2.4, ZB, 1.65, 'concreto', BLANCO);

  // walls between the boxes and the sloping roof
  const muroX = (x, z0, z1) => cuad([x, T, z0], [x, T, z1], [x, h(z1), z1], [x, h(z0), z0], 'concreto', BLANCO);
  muroX(XL, ZA, ZW);
  muroX(XW, ZW, ZF);
  muroX(XS, ZA, ZR);
  muroX(XB, ZB, ZR);
  muroX(XR, ZB, ZW);
  muroX(XR, ZW, ZF);
  pano('frente', XL, XS, T, h(ZA), ZA, 'concreto', BLANCO);
  pano('frente', XS, XB, T, h(ZR), ZR, 'concreto', BLANCO);
  pano('frente', XB, XR, T, h(ZB), ZB, 'concreto', BLANCO);
  pano('frente', XW, XL, T, h(ZW), ZW, 'concreto', BLANCO);
  pano('fondo', XW, XR, T, h(ZF), ZF, 'concreto', BLANCO);

  // ---------- roof, soffits and ribbed fascia ----------
  const faldon = (x0, x1, z0, z1) => {
    inclinado(x0, x1, h(z0) + 0.04, z0, h(z1) + 0.04, z1, 'concreto', TEJA);
    cuad([x0, h(z0) - 0.33, z0], [x1, h(z0) - 0.33, z0], [x1, h(z1) - 0.33, z1], [x0, h(z1) - 0.33, z1], 'liso', 0xc9c6ba);
  };
  faldon(3.35, 8.3, -0.15, 9.3);
  faldon(8.3, 14.9, 1.0, 9.3);
  faldon(0, 3.35, 9.05, 9.3);
  faldon(0, 14.9, 9.3, 13.9);

  const fascia = (x0, z0, x1, z1, nx, nz) => {
    const q = (a, b, lo, hi, d, c) => {
      const xa = x0 + (x1 - x0) * a, za = z0 + (z1 - z0) * a;
      const xb = x0 + (x1 - x0) * b, zb = z0 + (z1 - z0) * b;
      cuad([xa + nx * d, h(za) + lo, za + nz * d], [xb + nx * d, h(zb) + lo, zb + nz * d],
           [xb + nx * d, h(zb) + hi, zb + nz * d], [xa + nx * d, h(za) + hi, za + nz * d], 'liso', c);
    };
    q(0, 1, -0.33, 0.06, 0, FASCIA);
    const L = Math.abs(x1 - x0) + Math.abs(z1 - z0);
    const n = Math.max(1, Math.round(L / 0.28));
    for (let i = 1; i < n; i++) {
      const c = i / n, w = 0.013 / L;
      q(c - w, c + w, -0.31, 0.0, -0.012 * -1, FASCIA2);
    }
    q(0, 1, 0.0, 0.06, 0.018, 0xc4c1b3);
  };
  // fascia planes sit slightly inside the roof edge so ribs stay within the lot
  fascia(3.35, -0.15, 8.3, -0.15, 0, -1);
  fascia(3.35, -0.15, 3.35, 9.05, -1, 0);
  fascia(0.02, 9.05, 3.35, 9.05, 0, -1);
  fascia(0.02, 9.05, 0.02, 9.3, -1, 0);
  fascia(0.02, 9.3, 0.02, 13.88, -1, 0);
  fascia(0.02, 13.88, 14.88, 13.88, 0, 1);
  fascia(8.3, -0.15, 8.3, 1.0, 1, 0);
  fascia(8.3, 1.0, 14.88, 1.0, 0, -1);
  fascia(14.88, 1.0, 14.88, 9.3, 1, 0);
  fascia(14.88, 9.3, 14.88, 13.88, 1, 0);

  // ---------- band between storeys and corner trims ----------
  const b0 = 2.55, b1 = 2.83, s = 0.035;
  caja(XL - s, XS + s, b0, b1, ZA - s, ZA + 0.05, 'liso', BANDA);
  caja(XL - s, XL + 0.05, b0, b1, ZA, ZW, 'liso', BANDA);
  caja(XW - s, XL, b0, b1, ZW - s, ZW + 0.05, 'liso', BANDA);
  caja(XW - s, XW + 0.05, b0, b1, ZW, ZF, 'liso', BANDA);
  caja(XS - 0.05, XS + s, b0, b1, ZA, ZR, 'liso', BANDA);
  caja(XB, XR, b0, b1, ZB - s, ZB + 0.05, 'liso', BANDA);
  const canto = (x, z, y1) => caja(x - 0.03, x + 0.05, 0, y1, z - 0.03, z + 0.05, 'liso', 0xb9b5a5);
  canto(XL, ZA, 5.25);
  canto(XW, ZW, 5.95);
  caja(XS - 0.05, XS + 0.03, 0, 5.25, ZA - 0.03, ZA + 0.05, 'liso', 0xb9b5a5);
  // downpipe beside the step
  caja(XB + 0.12, XB + 0.2, 0, 5.3, ZB - 0.08, ZB, 'liso', 0xd6d3c8);

  // ---------- front windows, timber frames ----------
  const ventanal = (a0, a1, y0, y1, p) => {
    ventana('frente', a0, a1, y0, y1, p, {vidrio: VID, marco: MADERA, grosor: 0.09, saliente: 0.07});
    const w = a1 - a0;
    const m1 = a0 + w * 0.66, m2 = a0 + w * 0.24;
    caja(m1 - 0.05, m1 + 0.05, y0, y1, p - 0.07, p, 'liso', MADERA);
    caja(m2 - 0.03, m2 + 0.03, y0, y1, p - 0.06, p, 'liso', MADERA);
    const ym = y0 + (y1 - y0) * 0.68;
    caja(m1, a1, ym - 0.03, ym + 0.03, p - 0.06, p, 'liso', MADERA);
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.07, y0, p - 0.12, p, 'liso', MADERA);
  };
  ventanal(4.5, 7.2, 3.6, 5.17, ZA);
  ventanal(4.5, 7.2, 0.95, 2.45, ZA);
  ventanal(8.3, 10.35, 3.6, 5.17, ZR);
  ventanal(11.35, 14.05, 3.65, 5.17, ZB);

  // planter shelf and rack over the entrance
  caja(XS, XB, 2.6, 2.83, ZB, ZR, 'liso', BLANCO);
  baranda('frente', XS + 0.05, XB - 0.05, 2.83, ZB + 0.05, {alto: 0.42, color: 0xdad8d0, cada: 0.22});

  // ---------- recessed entrance ----------
  caja(XS, XB, 0, 0.12, ZB + 0.05, 2.4, 'concreto', 0xa39e94);
  caja(8.35, 9.75, 0.12, 2.42, 2.32, 2.4, 'liso', MADERA);
  for (let i = 0; i < 6; i++) {
    const a = 8.45 + i * 0.205;
    pano('frente', a, a + 0.1, 0.35, 2.3, 2.31, 'vidrio', 0x9a968c);
  }
  caja(9.03, 9.07, 0.12, 2.42, 2.28, 2.32, 'liso', 0x3f281d);
  caja(9.12, 9.16, 1.05, 1.3, 2.25, 2.32, 'metal', 0xb8a56a);

  // ---------- garage door ----------
  caja(10.72, 14.4, 0, 2.4, 1.55, 1.65, 'liso', PORTON);
  caja(10.72, 14.4, 2.26, 2.4, 1.46, 1.55, 'liso', MADERA);
  caja(10.72, 10.8, 0, 2.26, 1.46, 1.55, 'liso', MADERA);
  caja(14.32, 14.4, 0, 2.26, 1.46, 1.55, 'liso', MADERA);
  caja(12.52, 12.6, 0, 2.26, 1.48, 1.55, 'liso', MADERA);
  for (let k = 0; k < 2; k++) {
    const g0 = k ? 12.6 : 10.8;
    const w = 1.72 / 6;
    for (let i = 0; i < 6; i++) {
      const a = g0 + i * w;
      caja(a + 0.055, a + w - 0.055, 0.06, 2.22, 1.51, 1.55, 'liso', 0x9b6845);
      if (i > 0) {
        for (let j = 0; j < 3; j++) {
          const y = 0.22 + j * 0.66 + (i % 2) * 0.16;
          pano('frente', a - 0.04, a + 0.04, y, y + 0.42, 1.54, 'vidrio', 0x2c2a28);
        }
      }
    }
  }

  // ---------- left side: narrow windows ----------
  const op = {vidrio: VOSC, marco: MADERA, grosor: 0.07, saliente: 0.06};
  ventana('izq', 2.05, 2.5, 3.5, 4.85, XL, op);
  ventana('izq', 2.05, 2.5, 0.95, 2.35, XL, op);
  ventana('izq', 6.7, 7.12, 0.95, 2.35, XL, op);
  ventana('izq', 5.95, 7.95, 4.2, 4.85, XL, {vidrio: VOSC, marco: MADERA, grosor: 0.08, saliente: 0.06, nx: 5});
  // lattice in the horizontal window
  for (let i = 0; i < 10; i++) {
    const z = 6.13 + i * 0.18;
    caja(XL - 0.045, XL, 4.44, 4.6, z - 0.035, z + 0.035, 'liso', 0x8e9292);
  }
  // rear wing, front and left faces
  ventana('frente', 1.7, 2.12, 3.5, 4.9, ZW, op);
  ventana('frente', 1.7, 2.12, 0.95, 2.35, ZW, op);
  ventana('izq', 11.3, 11.72, 3.45, 4.8, XW, op);
  ventana('izq', 11.3, 11.72, 0.95, 2.35, XW, op);

  // street plaques next to the corner
  pano('izq', 0.5, 1.0, 3.02, 3.24, XL - 0.02, 'liso', 0x1f4a3c);
  pano('izq', 0.56, 0.7, 3.07, 3.19, XL - 0.03, 'liso', 0xd8ddd6);
  pano('izq', 0.77, 0.92, 3.07, 3.19, XL - 0.03, 'liso', 0xd8ddd6);
  pano('frente', 3.85, 4.2, 3.02, 3.24, ZA - 0.02, 'liso', 0x4f7a68);
  pano('frente', 3.9, 4.15, 3.1, 3.16, ZA - 0.03, 'liso', 0xd8ddd6);

  // ---------- tapered stone chimney ----------
  const YB = 0.75, YT = 6.75;
  const sec = y => {
    if (y < YB) {
      const t = y / YB;
      return {x: XL - (0.5 + 0.4 * t), a: 4.3 - 0.2 * t, b: 5.3 + 0.2 * t};
    }
    const t = (y - YB) / (YT - YB);
    return {x: XL - (0.9 - 0.48 * t), a: 4.1 + 0.4 * t, b: 5.5 - 0.4 * t};
  };
  const tramo = (y0, y1, d, col) => {
    const p = sec(y0), q = sec(y1);
    cuad([p.x - d, y0, p.a - d], [p.x - d, y0, p.b + d], [q.x - d, y1, q.b + d], [q.x - d, y1, q.a - d], 'concreto', col);
    cuad([p.x - d, y0, p.a - d], [XL, y0, p.a - d], [XL, y1, q.a - d], [q.x - d, y1, q.a - d], 'concreto', col);
    cuad([p.x - d, y0, p.b + d], [XL, y0, p.b + d], [XL, y1, q.b + d], [q.x - d, y1, q.b + d], 'concreto', col);
  };
  const niveles = [0, 0.75, 1.65, 2.6, 3.55, 4.5, 5.45, 6.75];
  for (let i = 0; i < niveles.length - 1; i++) {
    tramo(niveles[i], niveles[i + 1], 0, i % 2 ? PIEDRA : 0xc2c0b7);
    if (i > 0) tramo(niveles[i] - 0.025, niveles[i] + 0.025, 0.015, JUNTA);
    // edge joints
    const p = sec(niveles[i]), q = sec(niveles[i + 1]), y0 = niveles[i], y1 = niveles[i + 1], e = 0.045, d = 0.012;
    cuad([p.x - d, y0, p.a], [p.x - d, y0, p.a + e], [q.x - d, y1, q.a + e], [q.x - d, y1, q.a], 'liso', JUNTA);
    cuad([p.x - d, y0, p.b - e], [p.x - d, y0, p.b], [q.x - d, y1, q.b], [q.x - d, y1, q.b - e], 'liso', JUNTA);
  }
  const top = sec(YT);
  pano('der', top.a - 0.06, top.b + 0.06, 5.7, YT, XL, 'concreto', PIEDRA);
  techo(top.x, XL, top.a, top.b, YT, 'concreto', 0x77746c);
  // metal cowl
  caja(top.x + 0.06, XL - 0.06, YT, 6.9, top.a + 0.08, top.b - 0.08, 'metal', 0x4a4a48);
  caja(top.x - 0.12, XL + 0.12, 6.9, 6.94, top.a - 0.14, top.b + 0.14, 'metal', 0x3c3c3b);
  caja(top.x + 0.03, XL - 0.03, 6.94, 7.0, top.a + 0.05, top.b - 0.05, 'metal', 0x3c3c3b);

  // ---------- roof elements ----------
  caja(7.75, 8.45, 5.5, 6.55, 2.3, 3.0, 'concreto', 0xa9a69c);
  caja(7.68, 8.52, 6.55, 6.65, 2.23, 3.07, 'concreto', 0x8f8c84);
  caja(6.0, 6.04, 5.8, 7.5, 5.0, 5.04, 'metal', 0x6d6d6d);
  caja(5.65, 6.4, 7.32, 7.35, 5.0, 5.03, 'metal', 0x6d6d6d);
  caja(5.75, 6.3, 7.1, 7.13, 5.0, 5.03, 'metal', 0x6d6d6d);

  // ---------- inferred back elevation ----------
  const of = {vidrio: VID, marco: MADERA, grosor: 0.08, saliente: 0.06, nx: 3};
  for (const a of [1.2, 5.2, 9.0, 12.2]) {
    ventana('fondo', a, a + 1.7, 3.55, 4.75, ZF, of);
    if (a !== 9.0) ventana('fondo', a, a + 1.7, 1.0, 2.3, ZF, of);
  }
  caja(9.3, 10.3, 0, 2.2, ZF, ZF + 0.06, 'liso', MADERA);
  pano('fondo', 9.45, 10.15, 1.1, 2.05, ZF + 0.07, 'vidrio', VOSC);
  caja(XW, XR, b0, b1, ZF - 0.05, ZF + s, 'liso', BANDA);
}
