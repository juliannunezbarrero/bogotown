export const medidas = { ancho: 8.1, fondo: 20.3, alto: 18.2 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0x8f4e3b, LAD2 = 0x7d4334, CON = 0x9a8f7f, REV = 0xb9a888;
  const NEG = 0x24262a, VID = 0x59646c, VOSC = 0x3b3f45, AZUL = 0x1f5f9c, AMA = 0xe0b020;
  const BLA = 0xe8ebe8, CEL = 0x62aede, GRIS = 0x8b9096;
  const XL = 0.15, XB = 0.75, XM = 4.2, XR = 8.08;
  const ZL = 0.3, ZR = 0, ZJ = 11.3, ZF = 20.0, ZT = 5.2;

  // ---------- Massing ----------
  caja(XL, XM, 0, 9.05, ZL, ZT, 'ladrillo', LAD);          // corner, below the glazed terrace
  caja(XL, XM, 0, 11.2, ZT, ZJ, 'ladrillo', LAD);          // left wing on the side street
  caja(XM, XR, 0, 11.8, ZR, 5.4, 'ladrillo', LAD);         // right half, slightly projecting
  caja(XM, XR, 0, 11.2, 5.4, ZJ, 'ladrillo', LAD);
  caja(XB, XR, 0, 11.2, ZJ, ZF, 'ladrillo', LAD);          // rear part, stepped back
  techo(XM + 0.15, XR - 0.15, 0.15, 5.3, 11.82, 'concreto', 0x85817a);
  techo(XL, XR, 5.42, ZJ, 11.22, 'concreto', 0x85817a);
  techo(XB, XR, ZJ, ZF, 11.22, 'concreto', 0x85817a);

  // Party wall on the right: render, with a brick return at the front
  pano('der', 1.3, ZF, 0, 11.2, 8.1, 'concreto', REV);
  pano('der', 1.3, 5.4, 11.2, 11.8, 8.1, 'concreto', REV);

  // ---------- Concrete slab bands ----------
  for (const [y0, y1] of [[5.95, 6.25], [8.72, 9.0]]) {
    caja(XL - 0.03, XM, y0, y1, ZL - 0.04, ZL + 0.1, 'concreto', CON);
    caja(XM, XR, y0, y1, ZR - 0.04, 0.1, 'concreto', CON);
    caja(XL - 0.04, XL + 0.1, y0, y1, ZL, ZJ, 'concreto', CON);
    caja(XB - 0.04, XB + 0.1, y0, y1, ZJ, ZF, 'concreto', CON);
    caja(XB, XR, y0, y1, ZF - 0.1, ZF + 0.04, 'concreto', CON);
  }
  caja(XM, XR, 11.3, 11.5, -0.03, 0.1, 'concreto', CON);
  caja(XM, XR, 11.8, 11.88, -0.04, 0.2, 'concreto', CON);
  caja(XR - 0.2, XR, 11.8, 11.88, 0.2, 5.4, 'concreto', CON);
  caja(XL - 0.04, XL + 0.15, 11.02, 11.24, ZT, ZJ, 'concreto', CON);
  caja(XB - 0.04, XB + 0.15, 11.02, 11.24, ZJ, ZF, 'concreto', CON);
  caja(XB, XR, 11.02, 11.24, ZF - 0.15, ZF + 0.04, 'concreto', CON);

  // ---------- Main facade: left half ----------
  ventana('frente', 0.95, 3.55, 4.2, 5.75, ZL, {vidrio: 0x5b4c3e, marco: NEG, nx: 3});
  for (let i = 1; i < 14; i++) {
    const x = 0.95 + i * 2.6 / 14;
    caja(x - 0.012, x + 0.012, 4.24, 5.71, ZL - 0.06, ZL, 'metal', 0x9a8a70);
  }
  ventana('frente', 0.95, 3.55, 6.75, 8.3, ZL, {vidrio: VID, marco: NEG});
  caja(3.08, 3.13, 6.8, 8.25, ZL - 0.05, ZL, 'metal', NEG);
  // Advertising panels at both sides of the second-floor window
  aviso('frente', XL, 0.9, 4.12, 5.85, ZL - 0.03, 'GRIVAL', {fondo: 0xd9d94a, tinta: 0x1f7f9c});
  pano('frente', 0.3, 0.8, 4.25, 4.75, ZL - 0.045, 'liso', 0x3a93a8);
  aviso('frente', 3.6, 4.15, 4.12, 5.85, ZL - 0.03, 'G', {fondo: 0xd9d94a, tinta: 0x2f8f8c});
  cuad([3.62, 4.4, ZL - 0.045], [4.13, 5.0, ZL - 0.045], [4.13, 5.4, ZL - 0.045], [3.62, 4.8, ZL - 0.045], 'liso', 0x3a93a8);

  // ---------- Main facade: right half ----------
  ventana('frente', 4.38, 7.98, 4.2, 5.8, ZR, {vidrio: 0x54483e, marco: NEG, nx: 4});
  for (let i = 1; i < 20; i++) {
    const x = 4.38 + i * 3.6 / 20;
    caja(x - 0.012, x + 0.012, 4.24, 5.76, ZR - 0.06, ZR, 'metal', 0x8d8172);
  }
  aviso('frente', 5.3, 7.1, 4.5, 5.5, ZR - 0.075, 'SE VENDE ESTE APARTAMENTO 319 548 0112', {fondo: 0xb9a596, tinta: 0xc02a20});
  ventana('frente', 4.38, 7.98, 6.7, 8.45, ZR, {vidrio: VOSC, marco: NEG});
  for (const x of [4.95, 7.4]) caja(x - 0.025, x + 0.025, 6.75, 8.4, ZR - 0.05, ZR, 'metal', NEG);
  ventana('frente', 5.45, 7.35, 9.6, 10.95, ZR, {vidrio: 0x39404c, marco: NEG});
  caja(5.83, 5.88, 9.65, 10.9, ZR - 0.05, ZR, 'metal', NEG);

  // ---------- Glazed corner terrace, fourth floor ----------
  caja(XL + 0.02, XM, 9.05, 11.38, ZL + 0.02, ZT, 'vidrio', 0x7d8a90);
  ventana('frente', XL, XM, 9.12, 10.75, ZL + 0.02, {vidrio: 0x7d8a90, marco: NEG, nx: 6});
  ventana('frente', XL, XM, 10.75, 11.38, ZL + 0.02, {vidrio: 0x97a09c, marco: NEG, nx: 4});
  pano('frente', 3.0, 3.5, 9.25, 10.65, ZL - 0.01, 'liso', 0xc9ccc8);
  pano('frente', 3.62, 4.1, 9.25, 10.65, ZL - 0.01, 'liso', 0xb9bdba);
  ventana('izq', ZL, 2.7, 9.12, 11.3, XL + 0.02, {vidrio: 0x7d8a90, marco: NEG, nx: 3, ny: 2});
  ventana('izq', 2.85, ZT, 9.12, 11.3, XL + 0.02, {vidrio: 0x7d8a90, marco: NEG, nx: 3, ny: 2});
  caja(XL - 0.02, XL + 0.1, 9.05, 11.38, 2.7, 2.85, 'metal', NEG);
  // Corrugated sheet roof
  caja(0.03, XM, 11.38, 11.45, 0.0, 5.45, 'metal', 0x77726a);
  for (let i = 0; i < 18; i++) {
    const x = 0.05 + i * 0.23;
    caja(x, x + 0.11, 11.45, 11.52, 0.0, 5.45, 'metal', i % 7 === 4 ? 0xc9b98a : 0x8a857b);
  }

  // ---------- Side street facade ----------
  const vanos = [[1.4, 3.5, 2], [4.1, 6.2, 2], [7.1, 10.9, 3]];
  const vanosB = [[12.7, 15.4, 2], [16.6, 19.3, 2]];
  for (const [y0, y1] of [[4.25, 5.75], [6.75, 8.3]]) {
    for (const [a, b, n] of vanos) {
      ventana('izq', a, b, y0, y1, XL, {vidrio: VID, marco: NEG, nx: n});
      caja(XL - 0.05, XL, y0 - 0.1, y0, a - 0.05, b + 0.05, 'concreto', CON);
    }
    for (const [a, b, n] of vanosB) {
      ventana('izq', a, b, y0, y1, XB, {vidrio: VID, marco: NEG, nx: n});
      caja(XB - 0.05, XB, y0 - 0.1, y0, a - 0.05, b + 0.05, 'concreto', CON);
    }
  }
  ventana('izq', 6.0, 8.3, 9.35, 10.85, XL, {vidrio: 0x85919a, marco: NEG, nx: 2});
  ventana('izq', 9.0, 10.95, 9.35, 10.85, XL, {vidrio: 0x85919a, marco: NEG, nx: 2});
  for (const [a, b, n] of vanosB) ventana('izq', a, b, 9.35, 10.85, XB, {vidrio: 0x85919a, marco: NEG, nx: n});

  // ---------- Ground floor, main facade ----------
  const persianaF = (a, b, y1, p, col, osc) => {
    pano('frente', a, b, 0.05, y1, p - 0.02, 'metal', col);
    for (let y = 0.3; y < y1 - 0.1; y += 0.3) caja(a, b, y, y + 0.03, p - 0.045, p, 'metal', osc);
  };
  const persianaI = (a, b, y1, p, col, osc) => {
    pano('izq', a, b, 0.05, y1, p - 0.02, 'metal', col);
    for (let y = 0.3; y < y1 - 0.1; y += 0.3) caja(p - 0.045, p, y, y + 0.03, a, b, 'metal', osc);
  };
  persianaF(XL, 1.25, 2.95, ZL, AZUL, 0x174a7c);
  // Grival shop opening with its yellow frame
  pano('frente', 1.4, 3.95, 0.05, 2.5, ZL - 0.02, 'liso', 0x25272a);
  ventana('frente', 2.35, 3.9, 0.1, 2.45, ZL - 0.02, {vidrio: 0x3c4246, marco: 0x55595c, nx: 3, ny: 4});
  caja(1.25, 1.42, 0, 3.0, ZL - 0.1, ZL, 'liso', AMA);
  caja(3.92, 4.12, 0, 3.0, ZL - 0.1, ZL, 'liso', AMA);
  caja(1.42, 3.92, 2.5, 3.0, ZL - 0.1, ZL, 'liso', AMA);
  aviso('frente', 1.55, 3.8, 2.58, 2.92, ZL - 0.12, 'GRIFERIAS Y REPUESTOS', {fondo: 0x3a3426, tinta: 0xe8d9a0});
  // Right-hand shop: yellow lattice gate and blue shutter
  pano('frente', 4.25, 5.2, 0.05, 2.95, ZR - 0.015, 'liso', 0x2b2d30);
  for (let i = 0; i < 6; i++) {
    const x = 4.25 + i * 0.18;
    caja(x, x + 0.035, 0, 2.95, ZR - 0.07, ZR, 'metal', AMA);
  }
  for (const y of [0.5, 1.2, 1.9, 2.6]) caja(4.25, 5.18, y, y + 0.035, ZR - 0.07, ZR, 'metal', AMA);
  persianaF(5.3, 7.85, 2.35, ZR, 0x28456f, 0x1c3355);
  caja(5.2, 5.3, 0, 2.4, ZR - 0.08, ZR, 'liso', 0x2d6ea8);
  caja(7.85, XR, 0, 3.0, ZR - 0.08, ZR, 'liso', 0x3a4a63);
  caja(4.7, 7.85, 2.38, 2.95, ZR - 0.16, ZR, 'liso', 0x2a6da6);
  aviso('frente', 4.72, 7.83, 2.4, 2.93, ZR - 0.18, 'BOCCHERINI', {fondo: 0x2a6da6, tinta: 0xf0e6c0});

  // Fascia signs, main facade
  caja(0.02, XM - 0.02, 3.0, 4.1, ZL - 0.25, ZL, 'liso', 0xd9d83c);
  aviso('frente', 0.04, 3.3, 3.32, 4.08, ZL - 0.27, 'GRIVAL', {fondo: 0xdedb3e, tinta: 0x2c8a55});
  aviso('frente', 0.04, 3.3, 3.02, 3.32, ZL - 0.27, 'Griferias y Repuestos Cel. 319 270 02 22', {fondo: 0xdedb3e, tinta: 0x204a3a});
  aviso('frente', 3.3, XM - 0.04, 3.02, 4.08, ZL - 0.27, 'GRIVAL', {fondo: 0x9fc04a, tinta: 0x1f6f8c});
  caja(XM, XR, 3.0, 4.1, ZR - 0.2, ZR, 'liso', 0xdfe6e2);
  aviso('frente', XM + 0.03, 6.1, 3.02, 3.42, ZR - 0.22, 'Fabricantes', {fondo: 0xdfe6e2, tinta: 0x2f7d5c});
  pano('frente', XM + 0.03, 6.1, 3.42, 4.08, ZR - 0.22, 'liso', 0xdfe6e2);
  // Tap logo
  pano('frente', 4.8, 5.5, 3.65, 3.77, ZR - 0.235, 'liso', 0x4a9a5c);
  pano('frente', 4.8, 4.92, 3.46, 3.65, ZR - 0.235, 'liso', 0x4a9a5c);
  pano('frente', 5.2, 5.34, 3.77, 3.98, ZR - 0.235, 'liso', 0x4a9a5c);
  pano('frente', 5.05, 5.5, 3.95, 4.02, ZR - 0.235, 'liso', 0x4a9a5c);
  aviso('frente', 6.1, XR - 0.03, 3.45, 4.08, ZR - 0.22, 'G', {fondo: 0xdfe6e2, tinta: 0x1f4f86});
  aviso('frente', 6.1, XR - 0.03, 3.02, 3.45, ZR - 0.22, 'Grifos Center', {fondo: 0xdfe6e2, tinta: 0x1f4f86});

  // ---------- Ground floor, side street ----------
  persianaI(0.4, 2.5, 2.95, XL, AZUL, 0x174a7c);
  persianaI(2.7, 4.6, 2.95, XL, 0x2468a6, 0x174a7c);
  caja(XL - 0.06, XL, 0, 3.0, 2.5, 2.7, 'liso', 0x2b5f92);
  pano('izq', 4.8, 6.4, 0.3, 2.7, XL - 0.03, 'liso', 0x9c2a26);
  aviso('izq', 4.9, 6.3, 1.7, 2.6, XL - 0.05, 'LUJOS', {fondo: 0xa82c28, tinta: 0xf2e6d8});
  aviso('izq', 4.9, 6.3, 0.5, 1.6, XL - 0.05, 'ALARMAS', {fondo: 0x8a2320, tinta: 0xf2e6d8});
  pano('izq', 6.6, 11.0, 0.05, 2.95, XL - 0.02, 'liso', 0x222428);
  ventana('izq', 6.7, 8.6, 0.1, 2.5, XL - 0.02, {vidrio: 0x33393e, marco: 0x6a6e70, nx: 2, ny: 3});
  for (let i = 0; i < 5; i++) {
    const y = 1.0 + i * 0.32;
    caja(XL - 0.06, XL, y, y + 0.12, 8.9, 10.8, 'liso', 0xc9ccca);
  }
  aviso('izq', 8.9, 10.8, 2.6, 2.92, XL - 0.06, 'ABIERTO', {fondo: 0x15204a, tinta: 0x5a8cff});

  caja(0.03, XL, 3.0, 4.1, ZL, 2.9, 'liso', 0xd9d83c);
  aviso('izq', ZL, 2.9, 3.02, 4.08, 0.015, 'GRIVAL', {fondo: 0xdedb3e, tinta: 0x2c8a55});
  caja(0.03, XL, 3.0, 4.0, 2.9, 6.0, 'liso', 0xe4e6e2);
  aviso('izq', 2.92, 5.98, 3.02, 3.98, 0.015, 'GRICOL', {fondo: 0xe4e6e2, tinta: 0x23282c});
  caja(0.03, XL, 2.98, 4.12, 6.3, 11.1, 'liso', 0x24282a);
  aviso('izq', 6.33, 11.07, 3.0, 4.1, 0.015, 'LUJOS Y ALARMAS', {fondo: 0x2a3230, tinta: 0xf0f2ee});

  pano('izq', 11.7, 15.5, 0.05, 2.9, XB - 0.02, 'liso', 0x26282c);
  ventana('izq', 11.8, 13.5, 0.1, 2.6, XB - 0.02, {vidrio: 0x363c42, marco: GRIS, nx: 2, ny: 2});
  persianaI(16.0, 19.5, 2.9, XB, 0x6b7076, 0x4e5257);
  caja(XB - 0.14, XB, 3.0, 3.85, 11.6, 15.6, 'liso', 0xd8dad4);
  aviso('izq', 11.62, 15.58, 3.02, 3.83, XB - 0.155, 'ACCESORIOS', {fondo: 0xd8dad4, tinta: 0x2c4a34});
  caja(XB - 0.14, XB, 3.0, 3.85, 15.9, 19.7, 'liso', 0x2a2c30);
  aviso('izq', 15.92, 19.68, 3.02, 3.83, XB - 0.155, 'CERRAJERIA', {fondo: 0x2a2c30, tinta: 0xe6e2d4});

  // ---------- Rear facade (inferred) ----------
  for (const y of [4.25, 6.75, 9.35]) {
    rejilla(1.3, 7.6, y, y + 1.4, 3, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: VID, marco: NEG, nx: 2});
    }, {margenX: 0.35, margenY: 0});
  }
  pano('fondo', 3.4, 4.5, 0, 2.2, ZF + 0.02, 'metal', 0x5a5e62);

  // ---------- Rooftop: glazed gallery with blue vaulted roof ----------
  const GY = 12.3, XG = 7.85, NS = 8;
  const galeria = (x0, z0, z1, n) => {
    caja(x0, XG, 11.2, GY, z0, z1, 'vidrio', 0x86bcd6);
    ventana('izq', z0, z1, 11.24, GY, x0, {vidrio: 0x8fc0d6, marco: BLA, nx: n, grosor: 0.06, saliente: 0.05});
    const pt = i => {
      const t = i / NS;
      return [x0 + (XG - x0) * t, GY + 0.75 * Math.sin(Math.PI * t)];
    };
    for (let i = 0; i < NS; i++) {
      const [xa, ya] = pt(i), [xb, yb] = pt(i + 1);
      cuad([xa, ya, z0], [xb, yb, z0], [xb, yb, z1], [xa, ya, z1], 'vidrio', i % 2 ? CEL : 0x4f9fd4);
      for (const z of [z0, z1]) {
        cuad([xa, GY, z], [xb, GY, z], [xb, yb, z], [xa, ya, z], 'vidrio', CEL);
        cuad([xa, ya - 0.06, z - 0.01], [xb, yb - 0.06, z - 0.01], [xb, yb + 0.02, z - 0.01], [xa, ya + 0.02, z - 0.01], 'metal', BLA);
      }
    }
  };
  galeria(XL + 0.08, 5.55, ZJ, 6);
  galeria(XB + 0.08, ZJ, 19.85, 8);
  ventana('frente', XL + 0.08, XG, 11.24, GY, 5.55, {vidrio: CEL, marco: BLA, nx: 6, grosor: 0.06});
  ventana('fondo', XB + 0.08, XG, 11.24, GY, 19.85, {vidrio: CEL, marco: BLA, nx: 6, grosor: 0.06});

  // ---------- Telecom mast ----------
  const mx = 6.5, mz = 13.5;
  caja(mx - 0.11, mx + 0.11, 11.2, 17.2, mz - 0.11, mz + 0.11, 'metal', GRIS);
  caja(mx - 0.025, mx + 0.025, 17.2, 18.2, mz - 0.025, mz + 0.025, 'metal', GRIS);
  for (const y of [15.5, 16.5]) {
    caja(mx - 0.6, mx + 0.6, y, y + 0.07, mz - 0.04, mz + 0.04, 'metal', GRIS);
    caja(mx - 0.04, mx + 0.04, y, y + 0.07, mz - 0.6, mz + 0.6, 'metal', GRIS);
  }
  for (const [dx, dz] of [[-0.6, 0], [0.6, 0], [0, -0.6], [0, 0.6]]) {
    caja(mx + dx - 0.12, mx + dx + 0.12, 15.2, 17.0, mz + dz - 0.09, mz + dz + 0.09, 'liso', 0xc3c8cb);
  }
  caja(mx - 0.25, mx + 0.25, 14.6, 15.1, mz - 0.18, mz + 0.18, 'liso', 0xa9aeb2);

  // TV aerial on the front roof
  caja(5.0, 5.04, 11.8, 12.9, 3.0, 3.04, 'metal', GRIS);
  caja(4.6, 5.45, 12.75, 12.78, 3.0, 3.04, 'metal', GRIS);
  for (let i = 0; i < 5; i++) {
    const x = 4.62 + i * 0.19;
    caja(x, x + 0.02, 12.75, 12.78, 2.75, 3.29, 'metal', GRIS);
  }
}
