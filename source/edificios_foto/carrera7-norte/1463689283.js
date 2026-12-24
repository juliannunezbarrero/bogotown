export const medidas = { ancho: 20.2, fondo: 12.2, alto: 17.65 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 20.2, B = 12.1;
  const BL = 0xe9e9e8, BL2 = 0xd6d7d7, NEG = 0x1b1d21, MAR = 0x33363b;
  const LAD = 0x8a4f3d, PISO = 0xa06a58, GRIS = 0x85868a;
  const C0 = 3.4, C1 = 16.8;      // projecting central frame
  const G0 = 4.6, G1 = 15.5;      // central curtain wall
  const YB = 3.25, YT = 14.95;

  // ---------- main volumes ----------
  caja(0, W, YB, YT, 0.9, B, 'liso', BL);
  caja(0, W, 0, YB, 1.35, B, 'liso', BL2);

  // ---------- central projecting white frame ----------
  caja(C0, G0, YB, 15.1, 0, 0.9, 'liso', BL);
  caja(G1, C1, YB, 15.1, 0, 0.9, 'liso', BL);
  caja(G0, G1, YB, 4.3, 0, 0.9, 'liso', BL);
  caja(G0, G1, 14.35, 15.1, 0, 0.9, 'liso', BL);
  caja(G0 - 0.05, G1 + 0.05, 4.24, 4.32, -0.05, 0.3, 'liso', 0xf3f3f2);

  // ---------- curtain walls ----------
  const filas = [4.3, 6.0, 7.1, 8.95, 9.9, 11.5, 12.9, 14.35];
  const tonos = [0x34302f, 0x17191d, 0x38332f, 0x17191d, 0x36322f, 0x20242a, 0x272c34];
  function muro(a0, a1, base, cols, p, zb){
    caja(a0, a1, base, 14.35, p + 0.03, zb, 'liso', NEG);
    for (let j = 0; j < filas.length - 1; j++){
      const y0 = Math.max(filas[j], base), y1 = filas[j + 1];
      pano('frente', a0, a1, y0, y1, p, 'vidrio', tonos[j]);
      if (j > 0) caja(a0, a1, y0 - 0.03, y0 + 0.03, p - 0.04, p + 0.04, 'metal', MAR);
    }
    for (const f of cols){
      const x = Math.min(a1 - 0.035, Math.max(a0 + 0.035, a0 + (a1 - a0) * f));
      caja(x - 0.035, x + 0.035, base, 14.35, p - 0.07, p + 0.04, 'metal', MAR);
    }
    caja(a0, a1, base, base + 0.06, p - 0.05, p + 0.04, 'metal', MAR);
    caja(a0, a1, 14.29, 14.35, p - 0.05, p + 0.04, 'metal', MAR);
  }
  muro(G0, G1, 4.3, [0, 0.25, 0.455, 0.5, 0.545, 0.75, 1], 0.22, 0.9);

  // ---------- set-back side wings ----------
  // left
  caja(0, 0.5, YB, 15.0, 0.6, 0.9, 'liso', BL);
  caja(0.5, C0, YB, 4.85, 0.6, 0.9, 'liso', BL);
  caja(0.5, C0, 14.35, 15.0, 0.6, 0.9, 'liso', BL);
  muro(0.5, C0, 4.85, [0, 0.27, 0.52, 0.76, 1], 0.74, 0.9);
  caja(0.45, C0, 4.8, 4.88, 0.55, 0.8, 'liso', 0xf3f3f2);
  // right
  caja(19.7, W, YB, 15.0, 0.6, 0.9, 'liso', BL);
  caja(C1, 19.7, YB, 4.85, 0.6, 0.9, 'liso', BL);
  caja(C1, 19.7, 14.35, 15.0, 0.6, 0.9, 'liso', BL);
  muro(C1, 19.7, 4.85, [0, 0.24, 0.48, 0.73, 1], 0.74, 0.9);
  caja(C1, 19.75, 4.8, 4.88, 0.55, 0.8, 'liso', 0xf3f3f2);

  // coping
  caja(C0, C1, 15.1, 15.16, 0, 0.95, 'metal', GRIS);
  caja(0, C0, 15.0, 15.06, 0.58, 0.95, 'metal', GRIS);
  caja(C1, W, 15.0, 15.06, 0.58, 0.95, 'metal', GRIS);

  // ---------- pitched roof with white party gables ----------
  const ZR = 8.4, YR = 17.6, YF = 16.3;
  inclinado(0, W, YT, 0.9, YR, ZR, 'liso', 0x8b8c8a);
  inclinado(0, W, YR, ZR, YF, B, 'liso', 0x828381);
  for (const x of [0, W]){
    cuad([x, YT, 0.9], [x, YT, ZR], [x, YR, ZR], [x, YR, ZR], 'liso', BL);
    cuad([x, YT, ZR], [x, YT, B], [x, YF, B], [x, YR, ZR], 'liso', BL);
  }
  pano('fondo', 0, W, YT, YF, B, 'liso', BL);
  caja(0, W, YR - 0.08, YR + 0.04, ZR - 0.12, ZR + 0.12, 'metal', GRIS);

  // white chimneys with dark slots
  for (const x of [C0, C1 - 0.85]){
    caja(x, x + 0.85, 14.8, 16.75, 1.0, 1.9, 'liso', BL);
    for (let k = 0; k < 3; k++){
      pano('frente', x + 0.14 + k * 0.21, x + 0.26 + k * 0.21, 16.0, 16.55, 0.985, 'liso', 0x3a3b3d);
    }
    pano('der', 1.2, 1.7, 16.05, 16.55, x + 0.865, 'liso', 0x3a3b3d);
    pano('izq', 1.2, 1.7, 16.05, 16.55, x - 0.015, 'liso', 0x3a3b3d);
  }
  // thin antenna
  caja(11.6, 11.64, 15.0, 16.7, 1.2, 1.24, 'metal', 0x777777);

  // ---------- raised terrace, steps and brick planters ----------
  const YP = 1.0;
  caja(0, C1, 0, YP, 0, 1.35, 'ladrillo', PISO);
  techo(0, C1, 0, 1.35, YP + 0.01, 'liso', 0x9c6d5d);
  function gradas(a0, a1){
    for (let i = 0; i < 6; i++){
      const h = YP * (i + 1) / 6, z = -1.5 + i * 0.25;
      caja(a0, a1, 0, h, z, z + 0.25, 'ladrillo', PISO);
      caja(a0, a1, h - 0.045, h + 0.005, z - (i ? 0.02 : 0), z + 0.02, 'liso', 0xb98a78);
    }
  }
  function matera(a0, a1, h){
    caja(a0, a1, 0, h, -1.5, 0, 'ladrillo', LAD);
    caja(a0 + 0.15, a1 - 0.15, h - 0.02, h + 0.1, -1.35, -0.15, 'liso', 0x55613a);
  }
  matera(0, 4.6, 0.85);
  gradas(4.6, 9.9);
  matera(9.9, 10.7, 1.05);
  gradas(10.7, 14.9);
  matera(14.9, C1, 1.2);

  // ---------- ground floor: shopfronts ----------
  const P = 1.33, Y0 = YP + 0.04, Y1 = YB - 0.06;
  caja(C0, C0 + 0.28, YP, YB, 0.25, 1.35, 'liso', BL);
  caja(C1 - 0.28, C1, 0, YB, 0.25, 1.35, 'liso', BL);
  caja(0, 0.25, YP, YB, 0.6, 1.35, 'liso', BL);
  // left wing: dark shopfront
  const osc = { vidrio: 0x24282b, marco: 0x26282b, grosor: 0.06 };
  ventana('frente', 0.3, 1.7, Y0, Y1, P, { ...osc, nx: 2 });
  ventana('frente', 1.7, C0 - 0.02, Y0, Y1, P, { ...osc, nx: 2 });
  // centre
  const loc = { vidrio: 0x46504f, marco: 0x2b2d30, grosor: 0.06 };
  ventana('frente', 3.7, 5.8, Y0, Y1, P, { ...loc, vidrio: 0x687572 });
  ventana('frente', 5.8, 7.1, Y0, Y1, P, { ...loc, vidrio: 0x30373a });
  // frosted entrance
  ventana('frente', 7.1, 8.1, Y0, Y1, P, { ...loc, vidrio: 0x74837d });
  ventana('frente', 8.1, 9.6, Y0, Y1, P, { ...loc, vidrio: 0x87968f, nx: 2 });
  ventana('frente', 9.6, 10.2, Y0, Y1, P, { ...loc, vidrio: 0x74837d });
  caja(8.76, 8.79, 1.75, 2.35, 1.2, 1.27, 'metal', 0xb9bcbd);
  caja(8.91, 8.94, 1.75, 2.35, 1.2, 1.27, 'metal', 0xb9bcbd);
  ventana('frente', 10.2, 12.2, Y0, Y1, P, { ...loc, vidrio: 0x59625e });
  ventana('frente', 12.2, 14.2, Y0, Y1, P, loc);
  ventana('frente', 14.2, C1 - 0.3, Y0, Y1, P, { ...loc, vidrio: 0x2a2f31, nx: 2 });

  // ---------- right wing: window above half-sunk garage ----------
  caja(C1, W, 1.12, 1.42, 0.6, 1.35, 'ladrillo', LAD);
  caja(C1, 17.15, 0, 1.12, 0.6, 1.35, 'ladrillo', LAD);
  caja(19.85, W, 0, 1.12, 0.6, 1.35, 'ladrillo', LAD);
  pano('frente', 17.15, 19.85, 0, 1.12, 1.32, 'metal', 0x17181a);
  for (let i = 0; i <= 14; i++){
    const x = 17.17 + i * 0.187;
    caja(x, x + 0.035, 0, 1.12, 1.24, 1.32, 'metal', 0x2c2526);
  }
  caja(17.15, 19.85, 0.55, 0.61, 1.22, 1.32, 'metal', 0x2c2526);
  caja(19.95, W, 1.42, YB, 0.6, 1.35, 'liso', BL);
  ventana('frente', C1 + 0.03, 19.93, 1.45, Y1, P, { vidrio: 0x515b59, marco: 0x2b2d30, grosor: 0.06, nx: 2 });

  // ---------- signs ----------
  const rojo = { fondo: 0xf0eeec, tinta: 0xc02a35 };
  aviso('frente', 1.85, 2.75, 1.95, 2.65, 1.23, 'ARRIENDO', rojo);
  aviso('frente', 10.8, 11.65, 2.2, 2.75, 1.23, 'SE ARRIENDA', rojo);
  aviso('frente', 17.95, 18.85, 2.3, 2.85, 1.23, 'SE ARRIENDA', rojo);
  aviso('frente', 13.6, 14.45, 5.0, 5.5, 0.14, 'SE ARRIENDA', { fondo: 0xb9aca6, tinta: 0x8a3a3c });
  aviso('frente', 9.05, 10.75, 3.8, 4.02, -0.02, 'EL MIRADOR DE LAS LOMAS', { fondo: BL, tinta: 0x3a3b3e });
  aviso('frente', 9.6, 10.2, 3.48, 3.7, -0.02, '62 36', { fondo: BL, tinta: 0x3a3b3e });

  // security cameras / lamps on the side of the frame
  caja(C1, C1 + 0.16, 11.3, 11.6, 0.3, 0.5, 'metal', 0x55585c);
  caja(C1, C1 + 0.16, 5.5, 5.85, 0.3, 0.5, 'metal', 0xa8abad);

  // ---------- rear facade (inferred) ----------
  const pisos = [[1.2, 2.9], [4.9, 6.5], [7.8, 9.4], [10.7, 12.3], [13.4, 14.8]];
  for (const [y0, y1] of pisos){
    rejilla(0.8, W - 0.8, y0, y1, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, B, { vidrio: 0x2b3036, marco: MAR, nx: 3 });
    }, { margenX: 0.5, margenY: 0 });
  }
  for (const y of [3.25, 7.1, 9.9, 12.9]){
    caja(0, W, y, y + 0.12, B, B + 0.05, 'liso', BL2);
  }
}
