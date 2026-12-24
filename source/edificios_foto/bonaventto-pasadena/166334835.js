export const medidas = { ancho: 15.0, fondo: 30.1, alto: 11.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // Low white building largely hidden by trees: the pale blank walls come from
  // the photos; openings, rear and roof details are inferred.
  const BLANCO = 0xe4e2dc, CREMA = 0xd2cfc7, ZOCALO = 0x85837e, REMATE = 0xb9b7b1;
  const MARCO = 0x34383b, VIDRIO = 0x5b6c78, LAMINA = 0x92989a, PUERTA = 0x3d3835;
  const XL = 0.25, XM = 8.05, XR = 14.92, ZF = 0.3, ZL = 7.1, ZP = 8.3, ZT = 16, ZB = 29.8;
  const H1 = 3.4, H2 = 6.6, H3 = 9.6;
  const vent = { vidrio: VIDRIO, marco: MARCO };

  // --- Volumes ---
  caja(XM, XR, 0, H2, ZF, ZT, 'liso', BLANCO);          // front right wing
  caja(XL, XM, 0, H1, ZP, ZT, 'liso', CREMA);           // recessed ground floor
  caja(XL, XM, H1 - 0.3, H2, ZL, ZT, 'liso', BLANCO);   // upper floor over the porch
  caja(XL, XR, 0, H3, ZT, ZB, 'liso', BLANCO);          // taller rear volume
  caja(XL, XL + 0.3, 0, H1 - 0.3, ZL, ZP, 'liso', BLANCO); // porch side wall

  // --- Parapets with coping ---
  function parapeto(x0, x1, z0, z1, y, h) {
    const t = 0.18;
    const tramos = [
      [x0, x1, z0, z0 + t], [x0, x1, z1 - t, z1],
      [x0, x0 + t, z0 + t, z1 - t], [x1 - t, x1, z0 + t, z1 - t]
    ];
    for (const [a, b, c, d] of tramos) {
      caja(a, b, y, y + h, c, d, 'liso', BLANCO);
      caja(a - 0.03, b + 0.03, y + h, y + h + 0.08, c - 0.03, d + 0.03, 'concreto', REMATE);
    }
  }
  parapeto(XM, XR, ZF, ZT, H2, 0.6);
  parapeto(XL, XM, ZL, ZT, H2, 0.6);
  parapeto(XL, XR, ZT, ZB, H3, 0.7);

  // --- Roofs ---
  techo(XM + 0.18, XR - 0.18, ZF + 0.18, ZT - 0.18, H2 + 0.03, 'concreto', 0x8d8c88);
  techo(XL + 0.18, XM - 0.18, ZL + 0.18, ZT - 0.18, H2 + 0.03, 'concreto', 0x8d8c88);
  const zc = (ZT + ZB) / 2;
  inclinado(XL + 0.18, XR - 0.18, H3 + 0.05, ZT + 0.18, H3 + 0.6, zc, 'metal', LAMINA);
  inclinado(XL + 0.18, XR - 0.18, H3 + 0.6, zc, H3 + 0.05, ZB - 0.18, 'metal', LAMINA);
  caja(XL + 0.18, XR - 0.18, H3 + 0.55, H3 + 0.66, zc - 0.15, zc + 0.15, 'metal', 0x7b8183);
  // roof access and tank
  caja(10.6, 13.6, H3, 10.9, 25.6, 28.6, 'liso', CREMA);
  caja(10.5, 13.7, 10.9, 11.0, 25.5, 28.7, 'concreto', REMATE);
  caja(9.6, 11.0, H2, H2 + 1.2, 13.6, 15.0, 'liso', 0x4a4d50);
  // skylights on the front roof
  for (let i = 0; i < 2; i++) {
    const z = 5 + i * 3.6;
    caja(10.4, 12.4, H2, H2 + 0.3, z, z + 1.3, 'metal', LAMINA);
    techo(10.5, 12.3, z + 0.1, z + 1.2, H2 + 0.32, 'vidrio', VIDRIO);
  }

  // --- Plinths and floor bands ---
  caja(XM, XR, 0, 0.45, ZF - 0.05, ZF, 'concreto', ZOCALO);
  caja(XM - 0.03, XR, H1 - 0.12, H1 + 0.08, ZF - 0.08, ZF, 'concreto', REMATE);
  caja(XL, XM, H1 - 0.3, H1 - 0.12, ZL - 0.06, ZL, 'concreto', REMATE);
  pano('izq', ZL, ZB, 0, 0.45, XL - 0.02, 'concreto', ZOCALO);
  pano('der', ZF, ZB, 0, 0.45, XR + 0.02, 'concreto', ZOCALO);
  pano('fondo', XL, XR, 0, 0.45, ZB + 0.02, 'concreto', ZOCALO);

  // --- Main facade, front right wing ---
  ventana('frente', 8.65, 11.15, 0.95, 2.75, ZF, { ...vent, nx: 3, ny: 1 });
  ventana('frente', 11.8, 14.3, 0.95, 2.75, ZF, { ...vent, nx: 3, ny: 1 });
  rejilla(8.65, 14.3, 4.2, 5.85, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZF, { ...vent, nx: 2, ny: 1 });
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.12, y0, ZF - 0.12, ZF, 'concreto', REMATE);
  }, { margenX: 0.2, margenY: 0 });
  for (const [a, b] of [[8.65, 11.15], [11.8, 14.3]]) {
    caja(a - 0.08, b + 0.08, 0.82, 0.95, ZF - 0.12, ZF, 'concreto', REMATE);
  }

  // --- Main facade, recessed entrance ---
  caja(XL + 0.3, XM, 0, 0.14, ZL, ZP, 'concreto', 0x9b9993);
  caja(5.5, 6.9, 0.14, 2.65, ZP - 0.06, ZP, 'liso', PUERTA);
  caja(6.7, 6.76, 1.0, 1.7, ZP - 0.12, ZP - 0.06, 'metal', 0xb8bcbe);
  ventana('frente', 6.95, 7.6, 0.14, 2.65, ZP, { ...vent });
  ventana('frente', 1.0, 4.9, 0.8, 2.65, ZP, { ...vent, nx: 4, ny: 1 });
  rejilla(0.7, 7.7, 4.2, 5.85, 3, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZL, { ...vent, nx: 2, ny: 1 });
    caja(a0 - 0.06, a1 + 0.06, y0 - 0.12, y0, ZL - 0.1, ZL, 'concreto', REMATE);
  }, { margenX: 0.25, margenY: 0 });

  // --- Courtyard side of the front wing ---
  ventana('izq', 1.5, 3.1, 1.0, 2.7, XM, { ...vent, nx: 2 });
  ventana('izq', 4.1, 5.7, 1.0, 2.7, XM, { ...vent, nx: 2 });
  ventana('izq', 1.5, 3.1, 4.2, 5.8, XM, { ...vent, nx: 2 });
  ventana('izq', 4.1, 5.7, 4.2, 5.8, XM, { ...vent, nx: 2 });

  // --- Rear volume clerestory, above the front roofs ---
  rejilla(0.9, 14.3, 7.75, 9.0, 6, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, ZT, { ...vent, nx: 2 });
  }, { margenX: 0.3, margenY: 0 });

  // --- Side walls: mostly blank white, with joints and a few high windows ---
  for (const y of [H1, H2]) {
    pano('izq', ZT, ZB, y - 0.04, y + 0.04, XL - 0.015, 'liso', REMATE);
    pano('der', ZT, ZB, y - 0.04, y + 0.04, XR + 0.015, 'liso', REMATE);
  }
  for (let i = 0; i < 3; i++) {
    const z = 18 + i * 4;
    ventana('izq', z, z + 1.2, 7.9, 8.7, XL, { ...vent });
    ventana('der', z, z + 1.2, 7.9, 8.7, XR, { ...vent });
  }
  for (const z of [3.5, 8, 12.5]) {
    ventana('der', z, z + 1.2, 4.6, 5.6, XR, { ...vent });
  }

  // --- Back ---
  for (let f = 0; f < 3; f++) {
    const y = [1.0, 4.2, 7.4][f];
    for (let i = 0; i < 4; i++) {
      const a = 1.2 + i * 3.4;
      if (f === 0 && i === 1) {
        caja(a + 0.4, a + 1.5, 0, 2.3, ZB, ZB + 0.06, 'metal', PUERTA);
      } else {
        ventana('fondo', a, a + 2.1, y, y + 1.5, ZB, { ...vent, nx: 2 });
      }
    }
  }
  // downpipes
  caja(XL + 0.2, XL + 0.3, 0, H3, ZB, ZB + 0.08, 'metal', LAMINA);
  caja(XR - 0.3, XR - 0.2, 0, H3, ZB, ZB + 0.08, 'metal', LAMINA);
}
