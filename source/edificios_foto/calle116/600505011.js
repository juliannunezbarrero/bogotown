export const medidas = { ancho: 20.0, fondo: 21.4, alto: 15.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CLARO = 0xc6c4be, BLANCO = 0xd3d1ca, PIL = 0xbdbbb5, COL = 0x97948b;
  const JUNTA = 0x9b9992, METAL = 0xb4b8ba, OSC = 0x24343f, GRANITO = 0x8d8c88;
  const Y1 = 3.4, YV = 4.1, YT = 12.9, YP = 13.7, ZG = 0.38, ZB = 1.1, ZF = 21.3;

  // ---------- Main volumes ----------
  caja(0.03, 19.97, 0, Y1, ZB, ZF, 'liso', BLANCO);
  caja(0.03, 19.97, Y1, 13.1, 0.4, ZF, 'liso', BLANCO);
  // soffit of the overhang
  cuad([0, Y1 - 0.01, 0], [20, Y1 - 0.01, 0], [20, Y1 - 0.01, ZB + 0.05], [0, Y1 - 0.01, ZB + 0.05], 'liso', 0xaaa8a1);

  // ---------- Projecting concrete frame ----------
  caja(0, 20, Y1, YV, 0, 0.45, 'concreto', CLARO);
  caja(0, 20, YT, YP, 0, 0.45, 'concreto', CLARO);
  caja(0, 1.1, YV, YT, 0, 0.45, 'concreto', CLARO);
  caja(18.95, 20, YV, YT, 0, 0.45, 'concreto', CLARO);
  // side returns of the frame
  caja(0, 0.25, Y1, YP, 0.45, 1.3, 'concreto', CLARO);
  caja(19.75, 20, Y1, YP, 0.45, 1.3, 'concreto', CLARO);
  // metal flashing on the front parapet
  caja(0, 20, YP, YP + 0.05, 0, 0.45, 'metal', 0x7d838b);

  // panel joints in the frame
  for (let i = 1; i < 14; i++) {
    const x = i * 20 / 14;
    pano('frente', x - 0.01, x + 0.01, Y1, YV, -0.006, 'liso', JUNTA);
    pano('frente', x - 0.01, x + 0.01, YT, YP, -0.006, 'liso', JUNTA);
  }
  for (let j = 0; j < 7; j++) {
    const y = YV + j * (YT - YV) / 6;
    pano('frente', 0, 1.1, y - 0.01, y + 0.01, -0.006, 'liso', JUNTA);
    pano('frente', 18.95, 20, y - 0.01, y + 0.01, -0.006, 'liso', JUNTA);
  }

  // intermediate piers
  const pilares = [[5.05, 5.35], [10.3, 10.6], [15.25, 15.55]];
  for (const [a, b] of pilares) caja(a, b, YV, YT, 0.08, 0.45, 'concreto', PIL);

  // ---------- Curtain wall: 3 storeys, 9 rows, 4-5-5-4 panes ----------
  const filas = [0.75, 1.15, 1.15, 0.75, 1.15, 1.15, 0.75, 1.15, 0.8];
  const ys = [YV];
  for (const h of filas) ys.push(ys[ys.length - 1] + h);
  ys[9] = YT;
  const vanos = [[1.1, 5.05, 4], [5.35, 10.3, 5], [10.6, 15.25, 5], [15.55, 18.95, 4]];
  const tonos = [0x5583a6, 0x5b8aad, 0x507da0, 0x6190b1];
  vanos.forEach(([a, b, n], v) => {
    const w = (b - a) / n;
    for (let j = 0; j < 9; j++) {
      for (let i = 0; i < n; i++) {
        const x0 = a + i * w, x1 = x0 + w;
        const tono = j % 3 === 0 ? 0x416b8c : tonos[(i * 3 + j * 2 + v) % 4];
        if (j % 3 === 1 && (i === 0 || i === n - 1)) {
          // opening sashes at both ends of each bay
          ventana('frente', x0, x1, ys[j], ys[j + 1], ZG, {vidrio: tono, marco: 0xc3c7c8, grosor: 0.07, saliente: 0.12});
        } else {
          pano('frente', x0, x1, ys[j], ys[j + 1], ZG, 'vidrio', tono);
        }
      }
    }
    for (let i = 0; i <= n; i++) {
      const x = Math.min(b - 0.025, Math.max(a + 0.025, a + i * w));
      caja(x - 0.025, x + 0.025, YV, YT, 0.3, 0.42, 'metal', METAL);
    }
    for (let j = 0; j <= 9; j++) {
      const y = Math.min(YT - 0.025, Math.max(YV + 0.025, ys[j]));
      caja(a, b, y - 0.025, y + 0.025, 0.31, 0.42, 'metal', METAL);
    }
  });

  // ---------- Recessed ground floor ----------
  // columns
  caja(5.0, 5.45, 0, Y1, 0.6, ZB + 0.05, 'concreto', COL);
  caja(10.3, 10.8, 0, Y1, 0.6, ZB + 0.05, 'concreto', COL);
  caja(15.2, 15.85, 0, Y1, 0.6, ZB + 0.05, 'concreto', COL);
  // white end walls
  caja(0.03, 1.1, 0, Y1, 0.85, ZB + 0.05, 'liso', BLANCO);
  caja(19.0, 19.97, 0, Y1, 0.85, ZB + 0.05, 'liso', BLANCO);

  // entrance: dark glazing, stone portal, double glass door
  caja(0.03, 6.6, 0, 0.1, 0.15, ZB + 0.05, 'liso', 0x6d7373);
  ventana('frente', 1.1, 5.0, 0.1, 3.05, ZB - 0.01, {vidrio: OSC, marco: 0x4a4f52, grosor: 0.06, nx: 4});
  caja(1.7, 2.1, 0.1, 2.75, 0.72, ZB, 'concreto', GRANITO);
  caja(3.9, 4.3, 0.1, 2.75, 0.72, ZB, 'concreto', GRANITO);
  caja(1.7, 4.3, 2.45, 2.75, 0.7, ZB, 'concreto', GRANITO);
  cuad([2.1, 2.44, 0.72], [3.9, 2.44, 0.72], [3.9, 2.44, ZB], [2.1, 2.44, ZB], 'liso', 0x77766f);
  ventana('frente', 2.1, 3.0, 0.1, 2.45, ZB - 0.08, {vidrio: 0x2c3f48, marco: 0x8f9698, grosor: 0.05});
  ventana('frente', 3.0, 3.9, 0.1, 2.45, ZB - 0.08, {vidrio: 0x2c3f48, marco: 0x8f9698, grosor: 0.05});
  caja(2.86, 2.9, 0.5, 2.1, 0.92, ZB, 'metal', 0xd0d3d4);
  caja(3.1, 3.14, 0.5, 2.1, 0.92, ZB, 'metal', 0xd0d3d4);

  // white panelled wall with utility boxes
  for (const y of [0.65, 1.25, 1.85, 2.45, 3.05])
    pano('frente', 5.45, 7.1, y - 0.01, y + 0.01, ZB - 0.008, 'liso', JUNTA);
  caja(5.7, 6.08, 0.62, 0.86, ZB - 0.05, ZB, 'metal', 0x8b8d8a);
  caja(6.28, 6.74, 0.5, 0.98, ZB - 0.06, ZB, 'metal', 0x9a9c99);
  pano('frente', 6.44, 6.64, 0.7, 0.9, ZB - 0.066, 'liso', 0x3c4042);

  // glazed strips with white panels standing in front
  const vitrina = (a, b, c, d) => {
    ventana('frente', a, b, 0.05, 3.05, ZB - 0.01, {vidrio: OSC, marco: 0x858c8f, grosor: 0.05});
    caja(c, d, 0.05, 2.75, 0.94, ZB, 'liso', 0xd8d6cf);
    for (const y of [0.65, 1.25, 1.85])
      pano('frente', c, d, y - 0.012, y + 0.012, 0.934, 'liso', JUNTA);
  };
  vitrina(7.1, 10.25, 7.3, 9.95);
  vitrina(15.9, 19.0, 16.15, 18.75);
  // the middle of the building name is hidden in the photos, so only the legible part is lettered
  aviso('frente', 7.8, 9.55, 2.16, 2.38, 0.925, 'EDIFICIO', {fondo: 0xd8d6cf, tinta: 0x77756f});
  aviso('frente', 7.8, 9.55, 1.92, 2.14, 0.925, 'Av. Calle 116 #70D-38', {fondo: 0xd8d6cf, tinta: 0x77756f});

  // garage door
  caja(10.8, 10.92, 0, 3.0, 0.9, ZB, 'metal', 0x8f9496);
  caja(15.08, 15.2, 0, 3.0, 0.9, ZB, 'metal', 0x8f9496);
  caja(10.8, 15.2, 2.9, 3.05, 0.88, ZB, 'metal', 0x9da2a4);
  pano('frente', 10.92, 15.08, 0, 2.9, 1.03, 'metal', 0xd9dbdc);
  for (let i = 1; i < 15; i++)
    pano('frente', 10.92, 15.08, i * 0.193 - 0.01, i * 0.193 + 0.01, 1.022, 'liso', 0xaeb2b4);
  aviso('frente', 12.72, 13.18, 1.95, 2.4, 1.01, 'PROHIBIDO PARQUEAR', {fondo: 0xf1f1ee, tinta: 0xb3262b});

  // security camera on the fascia
  caja(17.6, 17.72, 3.62, 3.78, -0.06, 0, 'metal', 0xd8d8d6);
  caja(17.64, 17.68, 3.68, 3.73, -0.42, 0, 'metal', 0xd8d8d6);
  caja(17.58, 17.74, 3.52, 3.7, -0.5, -0.34, 'liso', 0x25282a);

  // ---------- Blank party walls with panel joints ----------
  for (const [cara, p] of [['izq', 0.015], ['der', 19.985]]) {
    for (const y of [3.4, 5.2, 7.15, 9.1, 11.05, 13.0])
      pano(cara, 1.3, ZF, y - 0.012, y + 0.012, p, 'liso', JUNTA);
    for (let i = 1; i < 7; i++) {
      const z = 1.3 + i * (ZF - 1.3) / 7;
      pano(cara, z - 0.012, z + 0.012, 0, 13.0, p, 'liso', JUNTA);
    }
  }

  // ---------- Back facade (inferred) ----------
  for (let f = 0; f < 3; f++) {
    const y = 4.85 + f * 3.05;
    rejilla(1.1, 18.9, y, y + 1.6, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZF, {vidrio: 0x4f7896, marco: METAL, nx: 4});
    }, {margenX: 0.3, margenY: 0});
    pano('fondo', 0.03, 19.97, y - 1.46, y - 1.43, ZF + 0.006, 'liso', JUNTA);
  }
  ventana('fondo', 2, 6, 1.1, 2.6, ZF, {vidrio: 0x405f74, marco: METAL, nx: 4});
  ventana('fondo', 13, 17, 1.1, 2.6, ZF, {vidrio: 0x405f74, marco: METAL, nx: 4});
  caja(9.2, 10.4, 0, 2.3, ZF - 0.02, ZF + 0.05, 'metal', 0x858b8d);

  // ---------- Roof ----------
  techo(0.2, 19.8, 0.45, ZF - 0.2, 13.115, 'concreto', 0x8d8c87);
  caja(0.03, 0.23, 13.1, YP, 0.45, ZF, 'liso', BLANCO);
  caja(19.77, 19.97, 13.1, YP, 0.45, ZF, 'liso', BLANCO);
  caja(0.23, 19.77, 13.1, YP, ZF - 0.2, ZF, 'liso', BLANCO);
  // stair and lift head, set back
  caja(1.2, 6.0, 13.1, 15.45, 11.5, 16.5, 'liso', BLANCO);
  caja(1.1, 6.1, 15.45, 15.6, 11.4, 16.6, 'concreto', 0xa9a7a0);
  caja(4.4, 5.3, 13.1, 15.15, 11.44, 11.5, 'metal', 0x7c8386);
  ventana('der', 13, 15, 14.1, 14.9, 6.0, {vidrio: 0x4f7896, marco: METAL, nx: 2});
  // rooftop equipment
  caja(10.5, 12.3, 13.1, 14.2, 13, 14.4, 'metal', 0xa7abac);
  caja(13.2, 15.0, 13.1, 14.2, 13, 14.4, 'metal', 0xa7abac);
  pano('frente', 10.65, 12.15, 13.3, 14.05, 12.99, 'liso', 0x555b5e);
  pano('frente', 13.35, 14.85, 13.3, 14.05, 12.99, 'liso', 0x555b5e);
}
