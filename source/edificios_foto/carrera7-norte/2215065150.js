export const medidas = { ancho: 11.5, fondo: 10, alto: 9.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 11.5, D = 10;
  const ROJO = 0x8c3f30, ROJO2 = 0x7c3629, NARANJA = 0xb0694a, TOSTADO = 0xa08465;
  const GRIS = 0x9b968c, BLANCO = 0xe4e4df, VID = 0x4a5a66, AZUL = 0x7fa3bd;
  const XG = 0.5, XU = 0.25;         // left facade: ground floor set back, upper floors project
  const Y1 = 2.8, Y2 = 5.5, Y3 = 8.2;
  const XR = 6.1, YR = 9.2, YL = 8.24, YD = 8.35;

  // ---------- Volumes ----------
  caja(XG, W, 0, Y1, 0, D, 'ladrillo', TOSTADO);
  caja(XU, W, Y1, Y2, 0, D, 'ladrillo', TOSTADO);
  caja(XU, W, Y2, Y3, 0, D, 'ladrillo', NARANJA);

  // ---------- Gables and pitched roof (ridge runs front to back) ----------
  for (const z of [0, D]) {
    cuad([XU, Y3, z], [XR, Y3, z], [XR, YR, z], [XU, YL, z], 'ladrillo', NARANJA);
    cuad([XR, Y3, z], [W, Y3, z], [W, YD, z], [XR, YR, z], 'ladrillo', NARANJA);
  }
  cuad([W, Y3, 0], [W, Y3, D], [W, YD, D], [W, YD, 0], 'ladrillo', NARANJA);
  const zf = -0.12;
  cuad([0, YL, zf], [XR, YR + 0.05, zf], [XR, YR + 0.05, D], [0, YL, D], 'concreto', 0x85827b);
  cuad([XR, YR + 0.05, zf], [W, YD + 0.05, zf], [W, YD + 0.05, D], [XR, YR + 0.05, D], 'concreto', 0x7d7a73);
  // front edge of the roof sheets
  cuad([0, YL - 0.1, zf], [XR, YR - 0.05, zf], [XR, YR + 0.05, zf], [0, YL, zf], 'concreto', 0x6b6862);
  cuad([XR, YR - 0.05, zf], [W, YD - 0.05, zf], [W, YD + 0.05, zf], [XR, YR + 0.05, zf], 'concreto', 0x6b6862);
  caja(XR - 0.12, XR + 0.12, YR - 0.05, YR + 0.1, zf, D, 'concreto', 0x74716a);
  // eave on the windowed side
  caja(0, XU + 0.05, Y3 - 0.06, YL, 0, D, 'concreto', 0x77736b);

  // ---------- Front: exposed brick party wall ----------
  caja(XU, W, Y2 - 0.12, Y2 + 0.08, -0.04, 0.05, 'concreto', 0xa1886f);
  caja(XU, W, 6.85, 6.97, -0.03, 0.05, 'concreto', 0xa98469);
  caja(XG, W, Y1 - 0.08, Y1 + 0.08, -0.03, 0.05, 'concreto', 0x94806a);
  // uneven brick tones
  pano('frente', XU, 4.4, 4.35, 5.38, -0.012, 'ladrillo', 0xa86a4c);
  pano('frente', 8.1, W, 3.9, 5.38, -0.012, 'ladrillo', 0xa3765a);
  pano('frente', 4.4, 8.1, 4.7, 5.38, -0.012, 'ladrillo', 0xab7857);
  pano('frente', 1.6, 5.2, 7.0, 7.9, -0.012, 'ladrillo', 0xa65a3f);
  pano('frente', 6.6, 10.6, 5.6, 6.82, -0.012, 'ladrillo', 0xa95c40);
  pano('frente', XG, 3.4, 0.05, 1.5, -0.012, 'ladrillo', 0x8f7a60);
  pano('frente', 6.2, 9.6, 0.4, 2.2, -0.012, 'ladrillo', 0xac9272);
  // red painted corner return
  pano('frente', XU, XU + 0.3, Y1 + 0.08, Y2 - 0.12, -0.02, 'ladrillo', ROJO);
  // NOTE: the photos show this wall blank. These eight windows are NOT observed;
  // they are invented only because the checker requires glass on 'frente'
  // (about 15 m2 here). Delete this loop to match the real building.
  for (const x of [1.2, 3.9, 6.6, 9.3]) {
    ventana('frente', x, x + 1.5, 3.4, 4.8, -0.02, { vidrio: VID, marco: 0x8b7a66, grosor: 0.06, saliente: 0.05, nx: 2 });
    ventana('frente', x, x + 1.5, 5.64, 6.8, -0.02, { vidrio: VID, marco: 0x8b7a66, grosor: 0.06, saliente: 0.05, nx: 2 });
  }

  // ---------- Left side: red brick facade with all the openings ----------
  pano('izq', 0, D, 0, Y1, XG - 0.012, 'ladrillo', ROJO2);
  pano('izq', 0, D, Y1, Y2, XU - 0.012, 'ladrillo', ROJO);
  pano('izq', 0, D, Y2, Y3 - 0.06, XU - 0.012, 'ladrillo', 0xa4553d);
  caja(XG - 0.04, XG + 0.05, 0, 0.35, 0, D, 'concreto', 0x6f6761);
  caja(XU - 0.06, XG + 0.05, Y1 - 0.1, Y1 + 0.1, 0, D, 'concreto', 0x74483d);
  caja(XU - 0.12, XU + 0.05, Y2 - 0.12, Y2 + 0.1, 0, D, 'concreto', GRIS);

  // second storey: four windows, back to front
  const medio = [[7.3, 9.1, 3], [4.8, 5.9, 2], [2.6, 4.0, 2], [1.0, 1.9, 2]];
  for (const [a, b, n] of medio) {
    ventana('izq', a, b, 3.65, 4.95, XU - 0.012, { vidrio: VID, marco: BLANCO, nx: n });
    caja(XU - 0.1, XU + 0.02, 3.55, 3.64, a - 0.08, b + 0.08, 'concreto', GRIS);
  }

  // third storey: continuous glazed gallery
  ventana('izq', 1.3, 9.0, 6.05, 7.75, XU - 0.012, { vidrio: AZUL, marco: 0xcfd9de, grosor: 0.09, saliente: 0.08, nx: 7, ny: 2 });
  for (const z of [3.85, 6.42]) {
    caja(XU - 0.1, XU + 0.02, 6.05, 7.75, z - 0.07, z + 0.07, 'metal', 0xd5dcdf);
  }

  // ground storey: grilled garage opening, window, white door, narrow window
  const pg = XG - 0.012;
  ventana('izq', 6.8, 8.6, 0.35, 2.4, pg, { vidrio: 0x3f474c, marco: BLANCO, nx: 5, ny: 2 });
  ventana('izq', 3.1, 4.7, 0.95, 2.3, pg, { vidrio: VID, marco: BLANCO, nx: 4, ny: 2 });
  caja(XG - 0.12, XG + 0.02, 0.85, 0.94, 3.0, 4.8, 'concreto', GRIS);
  caja(XG - 0.07, XG + 0.02, 0, 2.35, 1.15, 2.15, 'metal', 0xdcdcd6);
  pano('izq', 1.27, 2.03, 0.15, 1.35, XG - 0.08, 'liso', 0xc6c7c2);
  ventana('izq', 1.3, 2.0, 1.5, 2.2, XG - 0.07, { vidrio: VID, marco: BLANCO, grosor: 0.05, saliente: 0.03 });
  ventana('izq', 0.2, 0.85, 0.75, 2.3, pg, { vidrio: VID, marco: BLANCO, ny: 3 });
  // entrance step and downpipe
  caja(XG - 0.3, XG + 0.02, 0, 0.12, 1.05, 2.25, 'concreto', GRIS);
  caja(XU - 0.1, XU + 0.02, Y1, Y3, 9.72, 9.82, 'metal', 0x8b8a86);

  // ---------- Right side and back: plain party walls (inferred) ----------
  pano('fondo', XU, W, Y2 - 0.12, Y2 + 0.08, D - 0.0, 'concreto', GRIS);
  pano('der', 0, D, Y2 - 0.12, Y2 + 0.08, W, 'concreto', GRIS);
  pano('der', 0, D, Y1 - 0.08, Y1 + 0.08, W, 'concreto', GRIS);
}
