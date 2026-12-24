export const medidas = { ancho: 20, fondo: 33.4, alto: 16 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdfdedb, LADRILLO = 0xa9694b, LAD2 = 0x9c5f44, AZUL = 0x47545f;
  const MARCO = 0x2b2725, OSCURO = 0x1c1d1f, GRIS = 0x8b8b88;
  const H = 14, ZF = 13, ZR = 2.8;

  // ---- main volumes (front block with recessed entrance, narrower rear wing) ----
  caja(0, 20, 0, H, ZR, ZF, 'liso', BLANCO);
  caja(0, 9.4, 0, H, 0, ZR, 'liso', BLANCO);
  caja(13.9, 20, 0, H, 0, ZR, 'liso', BLANCO);
  caja(9.4, 13.9, 3.4, H, 0, ZR, 'liso', BLANCO);
  caja(3.2, 16.8, 0, H, ZF, 33.2, 'liso', BLANCO);

  // brick bays of the main facade
  const PB = -0.06;
  caja(6.1, 9.4, 0, H, PB, 0.05, 'ladrillo', LADRILLO);
  caja(10.4, 13.8, 3.4, H, PB, 0.05, 'ladrillo', LADRILLO);

  // projecting brick piers at both ends, rising above the roof edge
  for (const [a, b] of [[0, 0.85], [19.3, 20]]) {
    caja(a, b, 0, 14.8, -0.75, 0.7, 'ladrillo', LAD2);
    caja(a, b, 14.8, 14.88, -0.78, 0.73, 'concreto', 0x5a5f63);
  }

  // ---- roof slab with blue-grey fascia ----
  caja(0, 20, H, 14.5, -0.6, ZF + 0.2, 'liso', AZUL);
  caja(3, 17, H, 14.5, ZF + 0.2, 33.4, 'liso', AZUL);
  techo(0.3, 19.7, 0.8, ZF, 14.52, 'concreto', GRIS);
  techo(3.3, 16.7, ZF, 33.1, 14.52, 'concreto', GRIS);
  caja(8.2, 11.8, 14.5, 15.85, 8, 12, 'liso', 0xcfcecb);
  caja(8.05, 11.95, 15.85, 16, 7.85, 12.15, 'concreto', 0x777a7c);
  pano('der', 9, 9.9, 14.55, 15.75, 11.82, 'metal', 0x55595c);
  caja(6, 7.6, 14.5, 15.5, 20, 21.6, 'concreto', 0xa3a29e);

  // ---- main facade windows ----
  const tonos = [0x59636a, 0xa9aeae, 0x7f888c, 0xc0c2bf, 0x4b545a, 0x959c9e, 0xb3b6b4];
  const sills = [1.65, 4.35, 6.95, 9.5, 12.05];
  const ventanal = (a0, a1, y0, p, k, f) => {
    const y1 = y0 + 1.38, w = a1 - a0;
    const c1 = a0 + w * f, c2 = a1 - w * f;
    const claro = tonos[k % tonos.length];
    ventana('frente', a0, c1, y0, y1, p, {vidrio: 0x4d565c, marco: MARCO, grosor: 0.08});
    ventana('frente', c1, c2, y0, y1, p, {vidrio: claro, marco: MARCO, grosor: 0.06});
    ventana('frente', c2, a1, y0, y1, p, {vidrio: 0x5a6469, marco: MARCO, grosor: 0.08});
    caja(a0 - 0.12, a1 + 0.12, y0 - 0.14, y0, p - 0.16, p + 0.04, 'liso', AZUL);
  };
  sills.forEach((s, i) => {
    ventanal(1.85, 5.05, s, 0, i * 3 + 1, 0.2);
    ventanal(6.65, 9.0, s, PB, i * 2 + 3, 0.18);
    if (i > 0) ventanal(10.8, 13.15, s, PB, i * 4 + 2, 0.18);
    ventanal(14.75, 18.2, s, 0, i * 5 + 3, 0.2);
  });

  // dark plinth on the white bays
  caja(0.85, 6.1, 0, 0.3, -0.04, 0.05, 'concreto', 0x6d6f70);
  caja(13.9, 19.3, 0, 0.3, -0.04, 0.05, 'concreto', 0x6d6f70);

  // brick planter below the left brick bay
  caja(5.2, 9.3, 0, 0.7, -0.9, 0, 'ladrillo', LADRILLO);
  techo(5.32, 9.18, -0.78, -0.07, 0.72, 'liso', 0x4c6236);

  // ---- entrance canopy with sign ----
  caja(8.2, 14.4, 3.4, 3.9, -1.4, 0, 'liso', AZUL);
  aviso('frente', 9.6, 13.3, 3.46, 3.84, -1.42, 'ALHAMBRA II', {fondo: 0x47545f, tinta: 0x111417});
  aviso('frente', 14.05, 14.65, 2.65, 3.2, -0.03, 'AV 116 53-40', {fondo: 0xdfdedb, tinta: 0x25282a});
  caja(14.42, 14.56, 3.4, 3.7, -0.14, 0, 'metal', OSCURO);

  // ---- recessed entrance: stairs on the left, garage on the right ----
  for (let i = 0; i < 6; i++) {
    caja(9.4, 11.3, 0, 0.18 * (i + 1), 0.15 + i * 0.28, ZR, 'concreto', 0x9a9893);
  }
  ventana('frente', 9.6, 11.15, 1.08, 3.2, ZR, {vidrio: 0x39434a, marco: OSCURO, nx: 2, ny: 1});
  baranda('der', 1.6, 2.75, 1.08, 11.25, {alto: 0.9, color: OSCURO, cada: 0.2});
  caja(11.3, 11.42, 0, 1.6, 0.15, ZR, 'liso', 0xd2d1cd);
  caja(11.42, 13.9, 1.5, 1.68, 1.9, ZR, 'liso', AZUL);
  ventana('frente', 11.5, 13.8, 1.72, 3.25, ZR, {vidrio: 0x8f9896, marco: OSCURO, nx: 5, ny: 3});
  pano('frente', 11.42, 13.9, 0, 1.5, ZR - 0.03, 'metal', 0x202224);
  for (let i = 0; i < 7; i++) {
    const x = 11.6 + i * 0.35;
    caja(x, x + 0.05, 0, 1.5, ZR - 0.09, ZR, 'metal', 0x3a3d40);
  }

  // ---- side party walls of the front block: brick edge and floor lines ----
  for (let i = 1; i < 5; i++) {
    const y = i * 2.6 + 0.9;
    pano('izq', 0.7, ZF, y, y + 0.06, -0.0, 'concreto', 0xc4c3bf);
    pano('der', 0.7, ZF, y, y + 0.06, 20, 'concreto', 0xc4c3bf);
  }

  // ---- rear wing: side and back windows, same storey rhythm ----
  const simple = (cara, a0, a1, y0, p, k) => {
    ventana(cara, a0, a1, y0, y0 + 1.38, p, {vidrio: tonos[k % tonos.length], marco: MARCO, nx: 3});
  };
  sills.forEach((s, i) => {
    for (let j = 0; j < 5; j++) {
      const z = 14.4 + j * 3.8;
      simple('izq', z, z + 2.2, s, 3.2, i * 2 + j);
      simple('der', z, z + 2.2, s, 16.8, i * 3 + j + 1);
    }
    simple('fondo', 4.3, 7.2, s, 33.2, i + 1);
    simple('fondo', 8.7, 11.3, s, 33.2, i * 2 + 2);
    simple('fondo', 12.8, 15.7, s, 33.2, i * 3 + 4);
    // rear faces of the front block beside the wing
    ventana('fondo', 1.0, 2.3, s, s + 1.38, ZF, {vidrio: 0x7f888c, marco: MARCO, nx: 2});
    ventana('fondo', 17.7, 19.0, s, s + 1.38, ZF, {vidrio: 0x7f888c, marco: MARCO, nx: 2});
  });
}
