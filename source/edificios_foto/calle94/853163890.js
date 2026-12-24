export const medidas = { ancho: 26.8, fondo: 10.9, alto: 23.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb06a4c, BRICK2 = 0x9a573d, CREAM = 0xc9bfa9, FRAME = 0xd6d0c2;
  const DARK = 0x3a3b36, FENCE = 0x3b4036, GLASS = 0x5c6a6e, PALE = 0x9fb0b4, WHITE = 0xe4e4df;
  const FH = 2.75, F0 = 3.0, Z = 0.1, ZW = 3.4, TOPW = 19.6, TOPC = 20.3;

  // ---------- main volumes ----------
  caja(5.9, 21.8, 0, 2.7, 1.5, 10.3, 'liso', 0x5b5046);
  caja(0, 5.9, 0, 2.7, ZW, 10.3, 'ladrillo', BRICK2);
  caja(21.8, 26.7, 0, 2.7, ZW, 10.3, 'ladrillo', BRICK2);
  caja(5.5, 22.2, 2.7, TOPC, Z, 10.3, 'ladrillo', BRICK);
  caja(0, 5.5, 2.7, TOPW, ZW, 10.3, 'ladrillo', BRICK);
  caja(22.2, 26.7, 2.7, TOPW, ZW, 10.3, 'ladrillo', BRICK);
  caja(1, 26.7, 0, TOPW, 10.3, 10.9, 'ladrillo', BRICK);
  // brick return closing the right-hand balconies
  caja(26.35, 26.7, 0, TOPW, 2.5, ZW, 'ladrillo', BRICK);
  // soffit of the overhanging main body
  cuad([5.5, 2.69, Z], [22.2, 2.69, Z], [22.2, 2.69, ZW], [5.5, 2.69, ZW], 'concreto', 0x8d8475);

  // ---------- ground floor: piers, fence, gates ----------
  const piers = [5.5, 8.7, 13.2, 17.6, 21.75];
  for (const x of piers) caja(x, x + 0.45, 0, 2.7, Z, 0.6, 'ladrillo', BRICK2);
  for (let i = 0; i < piers.length - 1; i++) {
    const a = piers[i] + 0.45, b = piers[i + 1];
    caja(a, b, 0, 0.3, 0.15, 0.45, 'ladrillo', BRICK2);
    baranda('frente', a, b, 0.3, 0.3, { alto: 2.05, color: FENCE, cada: i === 0 ? 0.3 : 0.16 });
    if (i === 0) {
      // lattice pedestrian gate
      for (let k = 1; k < 5; k++) caja(a, b, 0.3 + k * 0.4, 0.35 + k * 0.4, 0.27, 0.32, 'metal', FENCE);
    } else {
      pano('frente', a, b, 0.3, 2.2, 0.4, 'metal', 0x4a4f43);
    }
  }
  pano('frente', 6.6, 8.1, 0, 2.3, 1.48, 'vidrio', 0x39413f);
  for (let i = 0; i < 3; i++) {
    const a = 9.6 + i * 4.3;
    ventana('frente', a, a + 2.8, 1.2, 2.3, 1.5, { vidrio: 0x39413f, marco: DARK, nx: 3 });
  }
  // side stretches of fence
  caja(0.1, 5.5, 0, 0.3, 1.65, 1.95, 'ladrillo', BRICK2);
  baranda('frente', 0.1, 5.5, 0.3, 1.8, { alto: 2.05, color: FENCE, cada: 0.16 });
  pano('frente', 0.1, 5.5, 0.3, 2.2, 1.9, 'metal', 0x4a4f43);
  caja(5.5, 5.95, 0, 2.7, 0.6, ZW, 'ladrillo', BRICK2);
  caja(21.75, 22.2, 0, 2.7, 0.6, ZW, 'ladrillo', BRICK2);
  // vehicle gate on the right
  caja(26.35, 26.7, 0, 2.6, 1.65, 2.5, 'ladrillo', BRICK2);
  caja(22.2, 26.35, 0, 0.12, 1.65, 1.95, 'metal', DARK);
  baranda('frente', 22.2, 26.35, 0.12, 1.8, { alto: 2.25, color: FENCE, cada: 0.18 });
  caja(22.2, 26.35, 1.15, 1.23, 1.75, 1.85, 'metal', FENCE);
  caja(22.8, 24.2, 1.45, 1.95, 1.72, 1.8, 'liso', 0xd8cda0);
  pano('frente', 22.6, 26.1, 0, 2.4, ZW - 0.02, 'metal', 0x46443e);

  // ---------- main facade windows ----------
  const lintel = (a, b, y) => pano('frente', a - 0.08, b + 0.08, y, y + 0.24, Z - 0.012, 'ladrillo', BRICK2);
  const sill = (a, b, y) => caja(a - 0.05, b + 0.05, y - 0.1, y, Z - 0.08, Z + 0.02, 'concreto', CREAM);
  for (let f = 0; f < 6; f++) {
    const fy = F0 + f * FH, y0 = fy + 0.7, y1 = fy + 2.25;

    // wide left window, turning the corner towards the balconies
    ventana('frente', 5.62, 11.75, y0, y1, Z, {
      vidrio: f >= 3 ? PALE : GLASS, marco: FRAME, grosor: 0.09, nx: f === 4 ? 2 : 3
    });
    lintel(5.62, 11.75, y1);
    sill(5.62, 11.75, y0);
    ventana('izq', 0.25, 1.6, y0, y1, 5.5, { vidrio: GLASS, marco: FRAME });

    // middle window; narrow on the top floor
    const m1 = f === 5 ? 14.35 : 15.45;
    ventana('frente', 13.45, m1, y0, y1, Z, {
      vidrio: f === 3 || f === 4 ? 0xb4babb : GLASS, marco: FRAME, grosor: 0.09
    });
    lintel(13.45, m1, y1);
    sill(13.45, m1, y0);

    // right window: glass part plus white slatted panel
    const r0 = f === 5 ? 15.2 : 16.25, rm = f === 5 ? 16.95 : 17.15, r1 = 19.45;
    ventana('frente', r0, rm, y0, y1, Z, { vidrio: GLASS, marco: FRAME, grosor: 0.08 });
    caja(rm, r1, y0, y1, Z - 0.05, Z + 0.02, 'liso', WHITE);
    for (let k = 1; k < 5; k++) {
      const yy = y0 + k * (y1 - y0) / 5;
      pano('frente', rm + 0.05, r1 - 0.05, yy, yy + 0.03, Z - 0.06, 'liso', 0x8f908c);
    }
    lintel(r0, r1, y1);
    sill(r0, r1, y0);
  }

  // ---------- balconies on both set-back wings ----------
  for (let f = 0; f < 6; f++) {
    const fy = F0 + f * FH;
    for (let s = 0; s < 2; s++) {
      const a = s ? 22.2 : 0.1, b = s ? 26.35 : 5.5;
      caja(a, b, fy - 0.28, fy, 1.65, ZW, 'concreto', CREAM);
      caja(a + 0.12, b - 0.12, fy - 0.45, fy - 0.28, 1.85, ZW, 'concreto', 0xb0a58f);
      cuad([a, fy - 0.29, 1.65], [b, fy - 0.29, 1.65], [b, fy - 0.29, 1.86], [a, fy - 0.29, 1.86], 'concreto', 0xa09681);
      cuad([a + 0.12, fy - 0.46, 1.85], [b - 0.12, fy - 0.46, 1.85], [b - 0.12, fy - 0.46, ZW], [a + 0.12, fy - 0.46, ZW], 'concreto', 0xa09681);
      baranda('frente', a + 0.05, b - 0.05, fy, 1.75, { alto: 0.95, color: 0x5a4e42, cada: 0.16 });
      if (s) baranda('der', 1.75, 2.5, fy, b - 0.08, { alto: 0.95, color: 0x5a4e42, cada: 0.16 });
      else baranda('izq', 1.75, ZW, fy, a + 0.08, { alto: 0.95, color: 0x5a4e42, cada: 0.16 });
      // sliding doors
      ventana('frente', s ? 22.6 : 0.6, s ? 26.0 : 5.1, fy + 0.05, fy + 2.25, ZW, {
        vidrio: f % 2 ? 0x7d8b8e : GLASS, marco: FRAME, nx: 3
      });
      // planted balconies, lower right
      if (s && f < 2) {
        caja(a + 0.2, b - 0.2, fy, fy + 0.45, 1.85, 2.2, 'liso', 0x6e5140);
        caja(a + 0.15, b - 0.15, fy + 0.45, fy + 1.15, 1.82, 2.25, 'liso', 0x4d6b2f);
      }
    }
  }

  // ---------- side facades ----------
  for (let f = 0; f < 6; f++) {
    const fy = F0 + f * FH, y0 = fy + 0.7, y1 = fy + 2.25;
    ventana('der', 4.6, 5.8, y0, y1, 26.7, { vidrio: GLASS, marco: FRAME });
    ventana('der', 7.6, 9.5, y0, y1, 26.7, { vidrio: GLASS, marco: FRAME, nx: 2 });
    ventana('izq', 4.6, 5.8, y0, y1, 0, { vidrio: GLASS, marco: FRAME, saliente: 0 });
    ventana('izq', 7.4, 9.3, y0, y1, 0, { vidrio: GLASS, marco: FRAME, nx: 2, saliente: 0 });
  }

  // ---------- back facade ----------
  const back = [[2, 4.4], [6, 8.4], [10.2, 11.3], [12.8, 14.8], [16.4, 17.5], [19, 21.4], [23, 25.4]];
  for (let f = 0; f < 6; f++) {
    const fy = F0 + f * FH;
    for (const [a, b] of back) {
      ventana('fondo', a, b, fy + 0.7, fy + 2.25, 10.9, { vidrio: GLASS, marco: FRAME, nx: b - a > 2 ? 2 : 1, saliente: 0 });
    }
  }

  // ---------- top: copings, terrace, penthouse, chimney ----------
  caja(5.5, 22.2, TOPC - 0.62, TOPC - 0.48, Z - 0.05, Z + 0.02, 'concreto', CREAM);
  caja(5.5, 22.2, TOPC, TOPC + 0.12, Z - 0.04, 0.4, 'concreto', CREAM);
  caja(0, 5.5, TOPW, TOPW + 0.12, ZW - 0.1, ZW + 0.3, 'concreto', CREAM);
  caja(22.2, 26.7, TOPW, TOPW + 0.12, ZW - 0.1, ZW + 0.3, 'concreto', CREAM);
  techo(5.6, 22.1, 0.4, 10.2, TOPC + 0.02, 'concreto', 0x8f8a80);
  techo(0.1, 5.4, 3.7, 10.2, TOPW + 0.02, 'concreto', 0x8f8a80);
  techo(22.3, 26.6, 3.7, 10.2, TOPW + 0.02, 'concreto', 0x8f8a80);
  baranda('frente', 5.7, 22, TOPC + 0.12, 0.25, { alto: 0.7, color: 0xa9aaa6, vidrio: 0xa9b8bb });

  // set-back penthouse
  caja(8.2, 20.2, TOPC, 22.3, 3.2, 9.6, 'ladrillo', BRICK);
  caja(8.0, 20.4, 22.3, 22.5, 3.0, 9.8, 'concreto', 0xbdb8ac);
  cuad([8.0, 22.29, 3.0], [20.4, 22.29, 3.0], [20.4, 22.29, 3.2], [8.0, 22.29, 3.2], 'concreto', 0xa9a498);
  ventana('frente', 8.6, 12.2, TOPC + 0.3, 22.1, 3.2, { vidrio: PALE, marco: FRAME, nx: 4 });
  ventana('frente', 14, 19.8, TOPC + 0.3, 22.1, 3.2, { vidrio: PALE, marco: FRAME, nx: 5 });
  ventana('fondo', 9.5, 18.9, TOPC + 0.5, 22, 9.6, { vidrio: GLASS, marco: FRAME, nx: 6 });

  // stair / lift block on the left and sloped glazing on the right wing
  caja(5.9, 8.2, TOPC, 22.9, 5, 8.6, 'ladrillo', BRICK2);
  caja(5.8, 8.3, 22.9, 23.02, 4.9, 8.7, 'concreto', CREAM);
  caja(22.2, 25.6, TOPW, 21.2, 5.4, 9.6, 'ladrillo', BRICK);
  inclinado(22.4, 25.4, TOPW + 0.05, 4.1, 21.2, 5.4, 'vidrio', 0x7f9094);
  cuad([22.4, TOPW, 4.1], [22.4, TOPW, 5.4], [22.4, 21.2, 5.4], [22.4, TOPW + 0.05, 4.1], 'ladrillo', BRICK);
  cuad([25.4, TOPW, 4.1], [25.4, TOPW, 5.4], [25.4, 21.2, 5.4], [25.4, TOPW + 0.05, 4.1], 'ladrillo', BRICK);

  // brick chimney
  caja(12.7, 13.5, TOPC, 23.55, 2.5, 3.4, 'ladrillo', BRICK);
  caja(12.62, 13.58, 23.55, 23.7, 2.42, 3.48, 'ladrillo', BRICK2);
}
