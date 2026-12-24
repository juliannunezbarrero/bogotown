export const medidas = { ancho: 19.2, fondo: 30.9, alto: 19.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb5785a, BR2 = 0xa9694b, BRD = 0x9a5a3f, NEG = 0x2f3438, MAR = 0x24272a;
  const VID = 0x6d7880, VOS = 0x3a4248, CUB = 0x8a8178, REJ = 0x2b2826;
  const L = 3.9, R = 17.9, F = 30.6, H = 14.0;
  const niv = [3.2, 5.9, 8.6, 11.3];

  // Box with a visible underside
  function vol(x0, x1, y0, y1, z0, z1, mat, col){
    caja(x0, x1, y0, y1, z0, z1, mat, col);
    cuad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], mat, col);
  }
  const V = (cara, a0, a1, y0, y1, p, nx, ny, vidrio) =>
    ventana(cara, a0, a1, y0, y1, p, {vidrio: vidrio || VID, marco: MAR, grosor: 0.06, saliente: 0.05, nx: nx || 1, ny: ny || 1});

  // ---------- MAIN VOLUMES ----------
  caja(L, 17.4, 0, 3.2, 0.9, F, 'ladrillo', BRD);             // recessed ground floor
  vol(L, R, 3.2, 11.3, 0, F, 'ladrillo', BR);                 // floors 2 to 4
  caja(L, 13.1, 11.3, H, 0, F, 'ladrillo', BR);               // top floor
  caja(13.1, R, 11.3, H, 2.8, F, 'ladrillo', BR);             // top floor behind the corner terrace
  techo(L, 13.1, 0, F, H + 0.02, 'concreto', CUB);
  techo(13.1, R, 2.8, F, H + 0.02, 'concreto', CUB);

  // Low two-storey wing on the left, and rear wing
  caja(0.3, L, 0, 6.3, 1.15, 18.4, 'ladrillo', BR);
  techo(0.4, L, 1.25, 18.3, 6.32, 'concreto', CUB);
  caja(0.3, L, 0, 6.3, 22.2, F, 'ladrillo', BR);
  techo(0.4, L, 22.3, F - 0.1, 6.32, 'concreto', CUB);
  V('frente', 1.5, 3.75, 4.2, 5.7, 1.15, 3, 1);
  V('frente', 1.3, 3.1, 0.4, 2.6, 1.15, 6, 3, VOS);
  caja(3.25, 3.42, 0, 4.0, 1.0, 1.15, 'metal', 0x8a4f3a);

  // ---------- GROUND FLOOR, FRONT ----------
  V('frente', 4.5, 6.5, 0.4, 2.8, 0.9, 7, 3, VOS);
  V('frente', 7.6, 9.6, 0.05, 2.8, 0.9, 3, 1, 0x20262a);
  V('frente', 9.9, 12.1, 0.4, 2.8, 0.9, 8, 3, VOS);
  V('frente', 13.6, 14.8, 0.4, 2.8, 0.9, 5, 3, VOS);
  caja(9.6, 9.9, 0, 3.2, 0.78, 0.9, 'ladrillo', BR2);

  // ---------- DARK GLAZED BAY, LEFT ----------
  vol(L, 6.8, 3.2, 14.5, -0.3, 0, 'liso', NEG);
  for (let i = 0; i < 4; i++){
    const y = niv[i];
    vol(3.8, 6.85, i === 0 ? y - 0.05 : y - 0.2, y + 0.5, -0.42, 0, 'liso', NEG);
    vol(3.8, L, i === 0 ? y - 0.05 : y - 0.2, y + 0.5, 0, 1.1, 'liso', NEG);
    if (i === 0){
      V('frente', 3.95, 6.75, y + 0.55, y + 1.15, -0.3, 3, 1);
      V('frente', 3.95, 6.75, y + 1.15, y + 2.45, -0.3, 8, 3, VOS);
    } else {
      V('frente', 3.95, 6.75, y + 0.55, y + 1.05, -0.3, 2, 1);
      V('frente', 3.95, 6.75, y + 1.05, y + 2.45, -0.3, 3, 1);
    }
    V('izq', -0.26, 1.0, y + 0.55, y + 2.45, L, 1, 2);
  }
  vol(3.8, 6.85, 13.8, 14.6, -0.42, 0.1, 'liso', NEG);
  vol(3.8, L, 13.8, 14.6, 0.1, 1.1, 'liso', NEG);
  baranda('frente', 3.85, 6.8, 14.6, -0.36, {alto: 0.75, color: MAR, cada: 0.2});

  // ---------- CENTRAL BRICK BODY ----------
  for (let i = 0; i < 4; i++){
    const y = niv[i];
    vol(7.65, 11.4, y, y + 1.15, -0.38, 0, 'ladrillo', BR);
    caja(7.65, 11.4, y + 1.15, y + 1.2, -0.38, 0, 'ladrillo', BR2);
    V('frente', 7.95, 11.1, y + 1.22, y + 2.62, 0, 4, 1, i === 0 ? VOS : VID);
    if (i === 0){
      for (let k = 1; k < 12; k++){
        const x = 7.95 + k * 0.2625;
        pano('frente', x - 0.012, x + 0.012, y + 1.25, y + 2.6, -0.07, 'metal', REJ);
      }
    }
    if (i > 0) pano('frente', 7.7, 11.35, y - 0.07, y, -0.02, 'liso', MAR);
  }
  caja(11.52, 11.62, 3.2, 14.6, -0.08, 0, 'metal', 0x8a4f3a);  // downpipe

  // ---------- DARK VERTICAL STRIP ----------
  vol(13.1, 14.3, 3.2, 10.9, -0.04, 0, 'liso', NEG);
  for (let i = 0; i < 3; i++) V('frente', 13.17, 14.23, niv[i] + 0.95, niv[i] + 2.4, -0.04, 2, 1);

  // ---------- CORNER WINDOWS, RIGHT ----------
  for (let i = 0; i < 3; i++){
    const y = niv[i], b = i === 0 ? y - 0.03 : y - 0.25;
    vol(16.1, R + 0.1, b, y + 0.65, -0.12, 0, 'liso', NEG);
    vol(R, R + 0.1, b, y + 0.65, 0, 1.1, 'liso', NEG);
    V('frente', 16.15, R, y + 0.68, y + 2.42, 0, 2, 1);
    V('der', 0, 1.05, y + 0.68, y + 2.42, R, 1, 1);
  }

  // ---------- CORNER TERRACE ----------
  vol(13.1, R + 0.12, 10.9, 11.75, -0.14, 0.12, 'liso', NEG);
  vol(R - 0.1, R + 0.12, 10.9, 11.75, 0.12, 2.8, 'liso', NEG);
  techo(13.1, R, 0, 2.8, 11.33, 'concreto', CUB);
  caja(13.3, 17.6, 11.3, 11.8, 0.12, 0.6, 'liso', 0x4b5a30);
  for (let k = 0; k < 14; k++){
    const x = 13.35 + k * 0.3;
    caja(x, x + 0.24, 11.75, 12.0 + ((k * 7) % 5) * 0.07, 0.14, 0.55, 'liso', k % 2 ? 0x5f7038 : 0x4d6030);
  }
  baranda('frente', 13.15, R + 0.05, 11.75, -0.08, {alto: 0.8, color: MAR, cada: 0.18});
  baranda('der', -0.08, 1.05, 11.75, R + 0.06, {alto: 0.8, color: MAR, cada: 0.18});
  pano('frente', 13.1, R, 11.33, H, 2.77, 'liso', NEG);
  V('frente', 13.5, 16.7, 11.4, 13.5, 2.76, 4, 1);
  caja(13.1, R, 13.6, 14.3, 2.55, 2.8, 'liso', NEG);
  baranda('frente', 13.15, R - 0.05, 14.3, 2.65, {alto: 0.9, color: MAR, cada: 0.18});

  // ---------- SCULPTURAL CHIMNEY ----------
  for (let i = 0; i < 6; i++){
    vol(R - 0.05, R + 0.07 * (i + 1), 9.2 + i * 0.24, 9.2 + (i + 1) * 0.24, 2.3 - i * 0.24, 2.75, 'ladrillo', i % 2 ? BRD : BR2);
  }
  vol(17.0, 18.32, 10.64, 17.5, 1.1, 2.75, 'ladrillo', BR);
  caja(17.0, 18.32, 17.5, 19.2, 1.65, 2.75, 'ladrillo', BR);
  cuad([17.0, 17.5, 1.1], [18.32, 17.5, 1.1], [18.32, 18.3, 1.65], [17.0, 18.3, 1.65], 'ladrillo', BR2);
  cuad([18.32, 17.5, 1.1], [18.32, 17.5, 1.65], [18.32, 18.3, 1.65], [18.32, 17.55, 1.13], 'ladrillo', BR);
  cuad([17.0, 17.5, 1.1], [17.0, 17.5, 1.65], [17.0, 18.3, 1.65], [17.0, 17.55, 1.13], 'ladrillo', BR);
  caja(16.97, 18.35, 19.2, 19.35, 1.62, 2.78, 'ladrillo', BRD);
  for (let k = 0; k < 24; k++){
    const y = 10.8 + k * 0.28;
    caja(18.32, 18.38, y, y + 0.14, 1.4, 1.58, 'ladrillo', 0x70402d);
    caja(17.95, 18.12, y, y + 0.14, 1.04, 1.1, 'ladrillo', 0x70402d);
  }

  // ---------- RIGHT SIDE (secondary street) ----------
  for (let i = 0; i < 4; i++){
    const y = niv[i];
    V('der', 3.6, 5.1, y + 0.6, y + 2.35, R, 2, 1);
    // first glazed bay with dark bands
    vol(R, R + 0.18, i === 0 ? y : y - 0.2, y + 0.65, 6.2, 11.8, 'liso', NEG);
    V('der', 6.25, 11.75, y + 0.68, y + 2.48, R, 5, 1);
    // projecting brick block
    vol(R, R + 0.4, y, y + 1.1, 12.6, 17.2, 'ladrillo', BR);
    V('der', 12.9, 16.9, y + 1.12, y + 2.55, R, 4, 1);
    // second glazed bay
    if (i < 3){
      vol(R, R + 0.12, y, y + 0.5, 17.8, 22.2, 'liso', NEG);
      V('der', 17.85, 22.15, y + 0.55, y + 2.5, R, 4, 1);
    }
    V('der', 23.3, 24.9, y + 0.7, y + 2.35, R, 2, 1);
    V('der', 26.5, 28.5, y + 0.7, y + 2.35, R, 2, 1);
  }
  baranda('der', 6.25, 11.75, 11.95, R + 0.14, {alto: 0.6, color: MAR, cada: 0.2});
  // projecting brick box on the top floor
  vol(R, R + 0.55, 11.1, 12.1, 17.6, 22.4, 'ladrillo', BR);
  vol(R, R + 0.55, 13.6, 14.3, 17.6, 22.4, 'ladrillo', BR);
  vol(R, R + 0.55, 12.1, 13.6, 17.6, 17.85, 'ladrillo', BR);
  vol(R, R + 0.55, 12.1, 13.6, 22.15, 22.4, 'ladrillo', BR);
  V('der', 17.9, 22.1, 12.12, 13.58, R + 0.1, 4, 1);
  // side ground floor and entrance
  V('der', 3.4, 5.2, 0.9, 2.6, 17.4, 5, 3, VOS);
  V('der', 7.0, 11.0, 0.9, 2.6, 17.4, 8, 3, VOS);
  V('der', 13.0, 16.4, 0.9, 2.6, 17.4, 7, 3, VOS);
  V('der', 18.6, 21.4, 0.05, 2.7, 17.4, 4, 1, 0x20262a);
  vol(17.4, 18.5, 2.8, 3.1, 18.2, 21.8, 'liso', NEG);
  V('der', 23.3, 24.9, 0.9, 2.6, 17.4, 5, 3, VOS);
  V('der', 26.5, 28.5, 0.9, 2.6, 17.4, 5, 3, VOS);

  // ---------- LEFT SIDE ----------
  for (let i = 1; i < 4; i++){
    const y = niv[i];
    V('izq', 5.0, 6.6, y + 1.0, y + 2.3, L, 2, 1);
    V('izq', 8.6, 9.3, y + 1.4, y + 2.2, L, 1, 1);
    V('izq', 11.4, 13.4, y + 1.0, y + 2.3, L, 2, 1);
    V('izq', 15.6, 17.2, y + 1.0, y + 2.3, L, 2, 1);
    V('izq', 19.2, 21.2, y + 1.0, y + 2.3, L, 2, 1);
    V('izq', 24.0, 25.6, y + 1.0, y + 2.3, L, 2, 1);
    V('izq', 27.6, 29.2, y + 1.0, y + 2.3, L, 2, 1);
  }
  V('izq', 19.2, 21.2, 4.2, 5.5, L, 2, 1);
  caja(3.45, 4.5, 6.3, 16.3, 2.3, 3.5, 'ladrillo', BR);
  caja(3.4, 4.55, 16.3, 16.45, 2.25, 3.55, 'ladrillo', BRD);

  // ---------- BACK ----------
  for (let i = 0; i < 4; i++){
    const y = niv[i];
    rejilla(4.4, 17.4, y + 0.9, y + 2.4, 4, 1, (a0, a1, y0, y1) => {
      V('fondo', a0, a1, y0, y1, F, 3, 1);
    }, {margenX: 0.6, margenY: 0});
  }
  V('fondo', 5.2, 7.2, 0.9, 2.5, F, 3, 1, VOS);
  V('fondo', 9.6, 10.7, 0.05, 2.4, F, 1, 1, VOS);
  V('fondo', 13.4, 16.0, 0.9, 2.5, F, 3, 1, VOS);
  V('fondo', 1.0, 3.0, 4.2, 5.5, F, 2, 1);

  // ---------- PARAPETS AND RAILINGS ----------
  caja(6.8, 13.1, H, 14.85, 0, 0.25, 'ladrillo', BR);
  caja(12.85, 13.1, H, 14.85, 0.25, 2.8, 'ladrillo', BR);
  caja(R - 0.25, R, H, 14.5, 2.8, F, 'ladrillo', BR);
  caja(L, L + 0.25, H, 14.5, 0.1, F, 'ladrillo', BR);
  caja(L + 0.25, R - 0.25, H, 14.5, F - 0.25, F, 'ladrillo', BR);
  baranda('frente', 6.85, 13.05, 14.85, 0.12, {alto: 0.55, color: MAR, cada: 0.2});
  baranda('der', 2.85, F - 0.1, 14.5, R - 0.12, {alto: 0.8, color: MAR, cada: 0.3});
  baranda('izq', 3.6, F - 0.1, 14.5, L + 0.12, {alto: 0.8, color: MAR, cada: 0.4});
  baranda('fondo', L + 0.1, R - 0.1, 14.5, F - 0.12, {alto: 0.8, color: MAR, cada: 0.4});

  // ---------- ROOFTOP VOLUMES ----------
  caja(11.0, 16.4, H, 16.8, 4.6, 15.5, 'ladrillo', BR);
  techo(11.1, 16.3, 4.7, 15.4, 16.82, 'concreto', CUB);
  V('der', 6.0, 9.5, 14.7, 16.3, 16.4, 4, 1);
  V('der', 11.0, 14.0, 14.7, 16.3, 16.4, 3, 1);
  caja(8.2, 11.0, H, 16.0, 4.8, 13.5, 'liso', NEG);
  // brick volume with a sloping shoulder
  caja(6.9, 8.2, H, 16.0, 2.6, 8.5, 'ladrillo', BR);
  cuad([5.1, H, 2.6], [6.9, H, 2.6], [6.9, 16.0, 2.6], [5.1, 14.7, 2.6], 'ladrillo', BR);
  cuad([5.1, H, 8.5], [6.9, H, 8.5], [6.9, 16.0, 8.5], [5.1, 14.7, 8.5], 'ladrillo', BR);
  cuad([5.1, H, 2.6], [5.1, H, 8.5], [5.1, 14.7, 8.5], [5.1, 14.7, 2.6], 'ladrillo', BR);
  cuad([5.1, 14.7, 2.6], [6.9, 16.0, 2.6], [6.9, 16.0, 8.5], [5.1, 14.7, 8.5], 'ladrillo', BR2);
  // lift and stair housing, plus rear chimneys
  caja(8.0, 12.0, H, 16.4, 19.0, 23.5, 'ladrillo', BR2);
  techo(8.1, 11.9, 19.1, 23.4, 16.42, 'concreto', CUB);
  caja(16.2, 17.4, H, 16.2, 12.6, 13.8, 'ladrillo', BR);
  caja(16.1, 17.5, 16.2, 16.38, 12.5, 13.9, 'ladrillo', BRD);
  caja(4.4, 5.4, H, 16.2, 20.0, 21.2, 'ladrillo', BR);
}
