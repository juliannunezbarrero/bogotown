export const medidas = { ancho: 16.2, fondo: 21.7, alto: 24 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 16.2, B = 21.6;
  const LAD = 0xb87452, LAD2 = 0xa5644a, LAD3 = 0x9c5d43;
  const MARCO = 0x2e2b2a, VID = 0x4a545c, OSC = 0x20262c;
  const Y0 = 5.2, YT = 19.7;

  // ---------- main volumes ----------
  caja(0, 12.6, 0, Y0, 3.5, B, 'ladrillo', LAD2);
  caja(12.6, W, 0, Y0, 8, B, 'ladrillo', 0x6e4a3b);
  caja(0, W, Y0, YT, 0.35, B, 'ladrillo', LAD);
  // front skin, leaving the central bay recessed
  const R0 = 4.85, R1 = 11.05, C0 = 5.4, C1 = 10.5, CY0 = 6.6, CY1 = 19.0;
  caja(0, R0, Y0, YT, 0, 0.35, 'ladrillo', LAD);
  caja(R1, W, Y0, YT, 0, 0.35, 'ladrillo', LAD);
  caja(R0, R1, Y0, 6.25, 0, 0.35, 'ladrillo', LAD);
  caja(R0, R1, 19.35, YT, 0, 0.35, 'ladrillo', LAD);
  // inner step of the brick surround
  caja(R0, C0, 6.25, 19.35, 0.14, 0.35, 'ladrillo', LAD2);
  caja(C1, R1, 6.25, 19.35, 0.14, 0.35, 'ladrillo', LAD2);
  caja(C0, C1, 6.25, CY0, 0.14, 0.35, 'ladrillo', LAD2);
  caja(C0, C1, CY1, 19.35, 0.14, 0.35, 'ladrillo', LAD2);
  // projecting brick courses around the bay
  caja(R0 - 0.12, R0, 6.13, 19.47, -0.06, 0.02, 'ladrillo', LAD3);
  caja(R1, R1 + 0.12, 6.13, 19.47, -0.06, 0.02, 'ladrillo', LAD3);
  caja(R0, R1, 6.13, 6.25, -0.06, 0.02, 'ladrillo', LAD3);
  caja(R0, R1, 19.35, 19.47, -0.06, 0.02, 'ladrillo', LAD3);

  // ---------- central curtain wall: 6 columns, 5 tall + 4 spandrel rows ----------
  const claros = [0x77756f, 0x8a867d, 0x66696a, 0x807b72, 0x59626a, 0x716f6b];
  const oscuros = [0x20262c, 0x262d34, 0x1c2228];
  const cw = (C1 - C0) / 6;
  let y = CY0;
  for (let r = 0; r < 9; r++) {
    const alto = r % 2 === 0 ? 1.68 : 1.0;
    for (let c = 0; c < 6; c++) {
      let col = r % 2 === 0 ? claros[(c * 5 + r * 2 + ((c * r) % 3)) % 6] : oscuros[(c + r) % 3];
      if ((r === 8 && c === 4) || (r === 6 && c === 1) || (r === 4 && c === 4) || (r === 0 && c === 4)) col = 0xc3ccd2;
      pano('frente', C0 + c * cw, C0 + (c + 1) * cw, y, y + alto, 0.29, 'vidrio', col);
      if (r % 2 === 0 && (c === 1 || c === 4)) {
        const a = C0 + c * cw + 0.03, b = C0 + (c + 1) * cw - 0.03;
        caja(a, a + 0.06, y + 0.03, y + alto - 0.03, 0.17, 0.3, 'metal', MARCO);
        caja(b - 0.06, b, y + 0.03, y + alto - 0.03, 0.17, 0.3, 'metal', MARCO);
      }
    }
    caja(C0, C1, y - 0.035, y + 0.035, 0.2, 0.35, 'metal', MARCO);
    y += alto;
  }
  caja(C0, C1, CY1 - 0.05, CY1 + 0.02, 0.2, 0.35, 'metal', MARCO);
  for (let c = 0; c <= 6; c++) {
    const x = C0 + c * cw;
    caja(x - 0.035, x + 0.035, CY0, CY1, 0.19, 0.35, 'metal', MARCO);
  }

  // ---------- side windows, five storeys ----------
  const tonos = [0x59636b, 0x77746d, 0x4a545c, 0x68696a, 0x3b454e];
  for (let f = 0; f < 5; f++) {
    const s = 6.6 + f * 2.75, t = s + 1.4;
    const lados = [[0.65, 4.35], [11.6, 15.35]];
    for (let k = 0; k < 2; k++) {
      const a = lados[k][0], b = lados[k][1], m = (a + b) / 2;
      ventana('frente', a, m, s, t, 0, { vidrio: tonos[(f + k * 2) % 5], marco: MARCO, grosor: 0.06, saliente: 0.04 });
      ventana('frente', m, b, s, t, 0, { vidrio: tonos[(f * 2 + k + 1) % 5], marco: MARCO, grosor: 0.06, saliente: 0.04 });
      caja(a + 0.55, a + 0.6, s, t, -0.04, 0.02, 'metal', MARCO);
      caja(b - 0.6, b - 0.55, s, t, -0.04, 0.02, 'metal', MARCO);
      // brick sill and lintel courses
      caja(a - 0.08, b + 0.08, s - 0.14, s, -0.07, 0.02, 'ladrillo', LAD3);
      pano('frente', a - 0.08, b + 0.08, t, t + 0.2, -0.012, 'ladrillo', LAD2);
    }
  }
  // brick course at the base of the upper body and building name
  pano('frente', 0, W, Y0, Y0 + 0.22, -0.012, 'ladrillo', LAD2);
  aviso('frente', 5.0, 10.9, 5.55, 5.98, -0.02, 'UNIDAD MEDICA GUADALIMAR', { fondo: LAD, tinta: 0x59606e });

  // ---------- arcade ----------
  cuad([0, 5.19, 0.02], [W, 5.19, 0.02], [W, 5.19, 8], [0, 5.19, 8], 'liso', 0xc9c5bb);
  const cols = [[0, 0.8], [4.6, 5.5], [10.6, 11.5], [15.4, W]];
  for (const c of cols) caja(c[0], c[1], 0, Y0, 0.02, 0.95, 'ladrillo', LAD);
  caja(15.5, W, 0, Y0, 4.2, 5.0, 'ladrillo', LAD2);
  // rear brick piers between shops
  caja(2.1, 2.9, 0, Y0, 3.05, 3.52, 'ladrillo', LAD);
  caja(6.0, 6.9, 0, Y0, 3.05, 3.52, 'ladrillo', LAD);
  caja(11.6, 12.6, 0, Y0, 2.9, 3.52, 'ladrillo', LAD);

  // shop 1 (left)
  ventana('frente', 0.15, 2.05, 0.1, 2.6, 3.5, { vidrio: 0x3a3c38, marco: 0x4a4640, nx: 2, ny: 1 });
  aviso('frente', 0.15, 2.05, 2.7, 3.2, 3.42, 'COMIDAS', { fondo: 0xd98a35, tinta: 0xffffff });
  ventana('frente', 0.15, 2.05, 3.35, 5.05, 3.5, { vidrio: 0x454a4a, marco: MARCO, nx: 2, ny: 1 });

  // shop 2: Tiempo & Joyas
  ventana('frente', 2.95, 4.4, 0.1, 2.65, 3.5, { vidrio: 0x4d5558, marco: 0x8c8b86, nx: 2, ny: 1 });
  ventana('frente', 4.4, 5.95, 0.1, 2.65, 3.5, { vidrio: 0x1c1d1e, marco: MARCO, nx: 2, ny: 1 });
  pano('frente', 2.95, 4.4, 2.7, 3.3, 3.44, 'liso', 0xb9bcba);
  aviso('frente', 4.4, 5.95, 2.6, 3.3, 3.42, 'TIEMPO & JOYAS', { fondo: 0x17171a, tinta: 0xd8b04a });
  ventana('frente', 2.95, 5.95, 3.38, 5.05, 3.5, { vidrio: 0x687073, marco: MARCO, nx: 4, ny: 1 });

  // shop 3: Droguerias
  ventana('frente', 6.95, 8.0, 0.1, 2.55, 3.5, { vidrio: 0x4b7ea6, marco: 0xb8bcbf });
  ventana('frente', 8.0, 9.9, 0.1, 2.55, 3.5, { vidrio: 0x7d8c90, marco: 0xb8bcbf, nx: 2 });
  ventana('frente', 9.9, 11.55, 0.1, 2.55, 3.5, { vidrio: 0x5c6f7c, marco: 0xb8bcbf, nx: 2 });
  caja(8.1, 9.5, 0.1, 0.95, 3.38, 3.5, 'liso', 0xc9342e);
  pano('frente', 8.3, 9.3, 0.3, 0.75, 3.37, 'liso', 0xe9e2d6);
  caja(6.95, 11.55, 2.62, 3.32, 3.3, 3.5, 'liso', 0x1e59ab);
  aviso('frente', 7.5, 11.5, 2.67, 3.27, 3.28, 'DROGUERÍAS', { fondo: 0x1e59ab, tinta: 0xffffff });
  pano('frente', 7.14, 7.28, 2.74, 3.2, 3.28, 'liso', 0x55c070);
  pano('frente', 6.98, 7.44, 2.9, 3.04, 3.27, 'liso', 0x55c070);
  aviso('frente', 7.0, 8.5, 2.2, 2.52, 3.4, 'Bancolombia', { fondo: 0x1c1c1e, tinta: 0xffffff });
  ventana('frente', 6.95, 11.55, 3.4, 5.05, 3.5, { vidrio: 0x3d4a4e, marco: MARCO, nx: 4 });
  pano('frente', 7.15, 7.95, 3.55, 4.95, 3.42, 'liso', 0x4b6a86);
  pano('frente', 8.2, 10.2, 3.55, 4.95, 3.42, 'liso', 0x8f9a86);
  pano('frente', 10.45, 11.4, 3.55, 4.95, 3.42, 'liso', 0xa79a80);

  // deep entrance on the right
  ventana('frente', 13.0, 15.8, 0.05, 2.7, 8, { vidrio: OSC, marco: MARCO, nx: 4 });
  ventana('frente', 13.0, 15.8, 2.9, 4.9, 8, { vidrio: 0x2a3034, marco: MARCO, nx: 4 });
  pano('der', 4.6, 7.4, 0.1, 2.7, 12.63, 'vidrio', 0x3a4144);

  // ---------- glazed top storey ----------
  const P0 = 0.2, P1 = W - 0.2, PZ = 0.12, PB = 13, PT = 21.7;
  caja(P0, P1, YT, PT, PZ, PB, 'liso', 0x55504b);
  const vt = [0x7b7c79, 0x666c70, 0x8b8880, 0x596168];
  const pw = (P1 - P0) / 8;
  for (let i = 0; i < 8; i++) {
    ventana('frente', P0 + i * pw, P0 + (i + 1) * pw, YT + 0.08, PT - 0.08, PZ, { vidrio: vt[(i * 3 + (i >> 1)) % 4], marco: MARCO, grosor: 0.06, saliente: 0.05, nx: 2 });
  }
  for (let i = 0; i < 5; i++) {
    const a = PZ + 0.05 + i * 2.5;
    ventana('izq', a, a + 2.5, YT + 0.08, PT - 0.08, P0, { vidrio: vt[i % 4], marco: MARCO, nx: 2 });
    ventana('der', a, a + 2.5, YT + 0.08, PT - 0.08, P1, { vidrio: vt[(i + 1) % 4], marco: MARCO, nx: 2 });
  }
  caja(0, W, YT - 0.08, YT + 0.05, -0.05, 0.3, 'ladrillo', LAD3);

  // dark corrugated roof with eaves, stepped at mid-length
  const TEJ = 0x4b4e4b, TEJ2 = 0x3c423e;
  caja(0, 8.5, PT, 21.84, -0.4, PB + 0.3, 'metal', TEJ);
  caja(8.5, W, PT, 22.0, -0.6, PB + 0.3, 'metal', TEJ2);
  cuad([0, PT, -0.4], [8.5, PT, -0.4], [8.5, PT, PZ], [0, PT, PZ], 'metal', 0x393a38);
  cuad([8.5, PT, -0.6], [W, PT, -0.6], [W, PT, PZ], [8.5, PT, PZ], 'metal', 0x303432);
  for (let i = 0; i < 27; i++) {
    const x = 0.15 + i * 0.6;
    const der = x > 8.5;
    const h = der ? 22.0 : 21.84;
    caja(x, x + 0.14, h - 0.02, h + 0.05, der ? -0.6 : -0.4, PB + 0.3, 'metal', der ? 0x4a504c : 0x5b5e5a);
  }

  // brick stair and lift tower
  caja(4.9, 10.5, YT, 23.88, 5.5, 10.5, 'ladrillo', LAD);
  caja(4.8, 10.6, 23.84, 24, 5.4, 10.6, 'concreto', 0x8f7c6d);
  ventana('fondo', 6.7, 8.7, 22.4, 23.3, 10.5, { vidrio: VID, marco: MARCO, nx: 2 });

  // rear flat roof with parapet
  techo(0.2, P1, PB, B - 0.2, YT + 0.03, 'concreto', 0x85817a);
  caja(0, W, YT, 20.5, B - 0.2, B, 'ladrillo', LAD);
  caja(0, 0.2, YT, 20.5, PB, B - 0.2, 'ladrillo', LAD);
  caja(P1, W, YT, 20.5, PB, B - 0.2, 'ladrillo', LAD);
  ventana('fondo', 2, 7, YT + 0.4, PT - 0.2, PB, { vidrio: VID, marco: MARCO, nx: 4 });
  ventana('fondo', 9, 14, YT + 0.4, PT - 0.2, PB, { vidrio: VID, marco: MARCO, nx: 4 });

  // ---------- rear facade ----------
  for (let f = 0; f < 5; f++) {
    const s = 6.6 + f * 2.75;
    for (let i = 0; i < 4; i++) {
      const a = 0.9 + i * 3.8;
      ventana('fondo', a, a + 3.0, s, s + 1.4, B, { vidrio: tonos[(f + i) % 5], marco: MARCO, nx: 3 });
    }
  }
  ventana('fondo', 1.2, 4.2, 2.2, 3.8, B, { vidrio: VID, marco: MARCO, nx: 3 });
  ventana('fondo', 11.8, 14.8, 2.2, 3.8, B, { vidrio: VID, marco: MARCO, nx: 3 });
  pano('fondo', 7.2, 9.0, 0, 2.5, B + 0.03, 'metal', 0x4b4d4f);
}
