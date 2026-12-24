export const medidas = { ancho: 22.3, fondo: 25.9, alto: 25.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xc9c7c0, JUNTA = 0xa3a19b, GRIS = 0x55575c, PANEL = 0xd0d1d3;
  const MARCO = 0x2b2d30, VID = 0x687077, VID2 = 0x7b8287, LAD = 0xa87850, OSC = 0x2a2725;
  const X0 = 0.06, X1 = 22.24, Z1 = 25.8;
  const YB = 4.1, TOP = 24.6, DECK = 23.6, ZR = 1.2;

  // ---------- massing ----------
  caja(X0, X1, 0, YB, ZR, Z1, 'concreto', 0x8d8a84);
  caja(X0, X1, YB, DECK, 0, Z1, 'concreto', BLANCO);
  // parapets
  caja(X0, X1, DECK, TOP, 0, 0.3, 'concreto', BLANCO);
  caja(X0, X1, DECK, TOP, Z1 - 0.3, Z1, 'concreto', BLANCO);
  caja(X0, X0 + 0.3, DECK, TOP, 0.3, Z1 - 0.3, 'concreto', GRIS);
  caja(X1 - 0.3, X1, DECK, TOP, 0.3, Z1 - 0.3, 'concreto', BLANCO);
  // metal coping
  caja(X0, X1, TOP, TOP + 0.06, -0.04, 0.34, 'metal', 0x9a9a98);
  // roof
  techo(X0 + 0.3, X1 - 0.3, 0.3, Z1 - 0.3, DECK + 0.02, 'concreto', 0x85837f);
  caja(8.5, 13.5, DECK, 25.8, 14, 19.5, 'concreto', 0xb5b3ad);
  pano('frente', 9.2, 10.2, DECK + 0.05, 25.5, 13.98, 'metal', 0x4a4c4f);
  caja(15.5, 17.5, DECK, DECK + 1.2, 15, 17, 'metal', 0x9da0a2);
  caja(4.2, 6.2, DECK, DECK + 1.2, 16, 18, 'metal', 0x9da0a2);

  // ---------- main facade: six alternating window rows ----------
  const W = 3.9, N = 2.0, G = 0.72, M = 0.91;
  const PASO = 3.1, H = 2.3, YV = 4.9;
  for (let r = 0; r < 6; r++) {
    const y0 = YV + r * PASO, y1 = y0 + H;
    const angostaIzq = r % 2 === 0;
    let x = M;
    for (let i = 0; i < 5; i++) {
      const angosta = angostaIzq ? i === 0 : i === 4;
      const w = angosta ? N : W;
      ventana('frente', x, x + w, y0, y1, 0, {
        vidrio: (i + r) % 3 === 0 ? VID2 : VID, marco: MARCO,
        grosor: 0.09, saliente: 0.07, nx: angosta ? 1 : 2, ny: 1
      });
      // slim dark side jamb
      caja(x + 0.09, x + 0.25, y0 + 0.05, y1 - 0.05, -0.05, 0.02, 'metal', 0x3a3d40);
      x += w + G;
    }
    // horizontal cladding joints in the spandrels
    pano('frente', X0, X1, y1 + 0.09, y1 + 0.12, -0.012, 'liso', JUNTA);
    pano('frente', X0, X1, y1 + 0.39, y1 + 0.42, -0.012, 'liso', JUNTA);
    pano('frente', X0, X1, y0 - 0.13, y0 - 0.10, -0.012, 'liso', JUNTA);
  }
  pano('frente', X0, X1, 23.6, 23.63, -0.012, 'liso', JUNTA);
  pano('frente', X0, X1, 24.1, 24.13, -0.012, 'liso', JUNTA);
  // lower edge of the projecting body
  caja(X0, X1, YB - 0.12, YB + 0.12, -0.05, 0.25, 'concreto', 0xb4b2ac);
  caja(X0, X1, YB - 0.1, YB, 0.25, ZR, 'liso', 0x4a4845);

  // ---------- recessed ground floor ----------
  const muro = (a, b, z, mat, col) => caja(a, b, 0, YB - 0.1, z, ZR + 0.05, mat, col);
  muro(X0, 1.1, 0.3, 'ladrillo', LAD);
  muro(4.6, 5.5, 0.3, 'ladrillo', LAD);
  muro(9.6, 10.7, 0.3, 'ladrillo', LAD);
  muro(16.9, 17.6, 0.3, 'ladrillo', LAD);
  muro(21.8, X1, 0.3, 'ladrillo', LAD);
  // dark service opening
  pano('frente', 1.1, 2.8, 0, YB - 0.1, ZR - 0.02, 'metal', OSC);
  for (let k = 1; k < 9; k++) {
    caja(1.1, 2.8, k * 0.42, k * 0.42 + 0.04, ZR - 0.06, ZR, 'metal', 0x45423f);
  }
  // light door panel
  pano('frente', 2.8, 4.6, 0, YB - 0.1, ZR - 0.02, 'liso', 0x9a8b78);
  caja(3.1, 4.3, 0, 2.7, ZR - 0.08, ZR, 'metal', 0x6f6357);
  ventana('frente', 3.1, 4.3, 2.8, 3.8, ZR, { vidrio: 0x4d5256, marco: MARCO });
  // dark glazed front behind a grille
  ventana('frente', 5.5, 9.6, 0.1, 3.9, ZR, { vidrio: 0x33383b, marco: 0x1f2022, nx: 4, ny: 3 });
  for (let x = 5.75; x < 9.5; x += 0.25) {
    caja(x, x + 0.03, 0, YB - 0.1, ZR - 0.16, ZR - 0.13, 'metal', 0x1d1e20);
  }
  caja(5.5, 9.6, 1.25, 1.31, ZR - 0.17, ZR - 0.12, 'metal', 0x1d1e20);
  caja(5.5, 9.6, 2.65, 2.71, ZR - 0.17, ZR - 0.12, 'metal', 0x1d1e20);
  // light shopfront with red sign
  ventana('frente', 10.7, 14.9, 0.1, 3.0, ZR, { vidrio: 0x8b9697, marco: 0x8e9294, nx: 4, ny: 1 });
  ventana('frente', 14.9, 16.9, 0.05, 3.0, ZR, { vidrio: 0x6f7a7d, marco: 0x8e9294, nx: 2, ny: 1 });
  caja(10.7, 16.9, 3.05, YB - 0.1, ZR - 0.3, ZR, 'liso', 0xb9b9b6);
  pano('frente', 10.8, 12.6, 3.15, 3.9, ZR - 0.32, 'liso', 0xb23a34);
  // grey panel bay and brown entrance at the right end
  caja(17.6, 20.2, 0, YB - 0.1, ZR - 0.15, ZR, 'liso', 0x85888a);
  pano('frente', 18.88, 18.92, 0.1, YB - 0.2, ZR - 0.165, 'liso', 0x5f6264);
  pano('frente', 20.2, 21.8, 0, YB - 0.1, ZR - 0.02, 'liso', 0x4b342a);
  caja(20.35, 21.65, 0, 2.6, ZR - 0.08, ZR, 'metal', 0x5d4032);
  ventana('frente', 20.35, 21.65, 2.7, 3.8, ZR, { vidrio: 0x4d5256, marco: MARCO });

  // ---------- left party wall: dark ground with white panels ----------
  const pi = 0.03;
  pano('izq', 0, Z1, YB, TOP, pi, 'liso', GRIS);
  pano('izq', ZR, Z1, 0, YB, pi, 'liso', 0xa9a9a7);
  const pb = 0.015;
  pano('izq', 0.9, 9.5, YB, 22.4, pb, 'liso', PANEL);
  pano('izq', 9.5, Z1, 12.6, 16.2, pb, 'liso', PANEL);
  pano('izq', 9.5, Z1, YB, 7.2, pb, 'liso', PANEL);

  // ---------- right party wall ----------
  for (let r = 0; r <= 6; r++) {
    const y = YB + r * PASO;
    pano('der', 0, Z1, y, y + 0.04, X1 + 0.015, 'liso', JUNTA);
  }
  pano('der', 0, 0.8, YB, TOP, X1 + 0.02, 'liso', GRIS);

  // ---------- back ----------
  for (let r = 0; r < 6; r++) {
    const y0 = YV + r * PASO;
    rejilla(0.8, 21.5, y0, y0 + 2.0, 5, 1, (a0, a1, b0, b1) => {
      ventana('fondo', a0, a1, b0, b1, Z1, { vidrio: VID, marco: MARCO, nx: 2, saliente: 0.05 });
    }, { margenX: 0.45, margenY: 0 });
    pano('fondo', X0, X1, y0 - 0.45, y0 - 0.41, Z1 + 0.012, 'liso', JUNTA);
  }
  ventana('fondo', 3, 8, 0.9, 3.2, Z1, { vidrio: VID, marco: MARCO, nx: 3, saliente: 0.05 });
  ventana('fondo', 13.5, 18.5, 0.9, 3.2, Z1, { vidrio: VID, marco: MARCO, nx: 3, saliente: 0.05 });
  pano('fondo', 10, 11.2, 0, 2.4, Z1 + 0.02, 'metal', 0x4a4c4f);
}
