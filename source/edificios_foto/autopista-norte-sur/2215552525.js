export const medidas = { ancho: 30.6, fondo: 48.2, alto: 15.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xa5614a, LAD2 = 0x98573f, AZUL = 0x25418c, AZUL2 = 0x1d3473;
  const VID = 0x8f989b, VOSC = 0x3b444b, MARCO = 0xc3c6c5, BLANCO = 0xd9d8d2;
  const TEJA = 0x8a6b5c, CONC = 0xb3aca0;
  const N = 5, H = 2.65, E = 13.4, R = 15.3;
  const op = (nx, v) => ({ vidrio: v || VID, marco: MARCO, nx: nx, ny: 1, grosor: 0.06 });

  // box attached to a wall plane, projecting d metres outwards
  function pegar(cara, a0, a1, y0, y1, p, d, mat, col){
    if (cara === 'frente') caja(a0, a1, y0, y1, p - d, p + 0.05, mat, col);
    else if (cara === 'fondo') caja(a0, a1, y0, y1, p - 0.05, p + d, mat, col);
    else if (cara === 'izq') caja(p - d, p + 0.05, y0, y1, a0, a1, mat, col);
    else caja(p - 0.05, p + d, y0, y1, a0, a1, mat, col);
  }
  // vertical bay: blue spandrel + strip window on every storey
  function bahia(cara, a0, a1, p, nx, d){
    for (let i = 0; i < N; i++){
      const y = i * H;
      pegar(cara, a0, a1, y, y + 0.88, p, d, 'liso', AZUL);
      ventana(cara, a0, a1, y + 0.88, y + 2.6, p, op(nx));
    }
    pegar(cara, a0, a1, N * H - 0.05, E, p, d, 'liso', AZUL);
  }
  // narrow vertical strip: small window over blue panel
  function tira(cara, a0, a1, p){
    for (let i = 0; i < N; i++){
      const y = i * H;
      pegar(cara, a0, a1, y, y + 1.45, p, 0.05, 'liso', AZUL);
      ventana(cara, a0, a1, y + 1.45, y + 2.5, p, op(1, VOSC));
      pegar(cara, a0, a1, y + 2.5, y + H, p, 0.05, 'liso', AZUL2);
    }
  }
  // punched windows in brick
  function huecos(cara, a0, a1, p, nx, desde){
    for (let i = desde || 0; i < N; i++)
      ventana(cara, a0, a1, i * H + 0.95, i * H + 2.35, p, op(nx));
  }
  // triangular gable wall
  function hastial(x0, x1, xr, y0, y1, z, mat, col){
    cuad([x0, y0, z], [x1, y0, z], [xr, y1, z], [(x0 + xr) / 2, (y0 + y1) / 2, z], mat, col);
  }
  function dosAguas(x0, x1, xr, z0, z1, y0, y1, mat, col){
    cuad([x0, y0, z0], [xr, y1, z0], [xr, y1, z1], [x0, y0, z1], mat, col);
    cuad([xr, y1, z0], [x1, y0, z0], [x1, y0, z1], [xr, y1, z1], mat, col);
  }

  // ================= RIGHT BLOCK (advanced to the street) =================
  caja(18.6, 30.2, 0, E, 0.35, 47.8, 'ladrillo', LAD);
  // front gable wall, leaving the recessed strip open
  caja(18, 22.2, 0, E, 0, 0.65, 'ladrillo', LAD);
  caja(23.3, 30.6, 0, E, 0, 0.65, 'ladrillo', LAD);
  caja(22.2, 23.3, N * H, E, 0, 0.4, 'ladrillo', LAD);
  tira('frente', 22.2, 23.3, 0.35);
  hastial(18, 30.6, 24.9, E, R, 0, 'ladrillo', LAD);
  dosAguas(18, 30.6, 24.9, 0, 48.2, E, R, 'liso', TEJA);

  // projecting blue bay window with its own small gable
  const bz = -0.5, b0 = 23.3, b1 = 27.3, bm = 25.3;
  caja(b0, b1, 0, E - 0.1, bz, 0.05, 'liso', AZUL);
  for (let i = 0; i < N; i++){
    const y = i * H;
    ventana('frente', b0 + 0.12, b1 - 0.12, y + 0.85, y + 2.45, bz, op(4));
    caja(b0, b1, y, y + 0.7, bz - 0.1, bz + 0.02, 'liso', AZUL);
  }
  hastial(b0, b1, bm, E - 0.1, 14.1, bz, 'liso', AZUL);
  dosAguas(b0, b1, bm, bz, 0.02, E - 0.1, 14.1, 'liso', AZUL2);

  // left flank: bays, piers and projecting brick volume
  bahia('izq', 0.65, 6.6, 18.6, 4, 0.12);
  caja(18, 18.7, 0, E, 6.6, 7.6, 'ladrillo', LAD);
  bahia('izq', 7.6, 12.8, 18.6, 4, 0.12);
  caja(17.4, 18.7, 0, E + 0.1, 12.8, 17, 'ladrillo', LAD);
  huecos('izq', 14.2, 15.7, 17.4, 2);
  caja(18, 18.7, 0, E, 17, 20.1, 'ladrillo', LAD2);
  // coping along the flank
  caja(18, 18.65, E - 0.12, E + 0.02, 0.65, 12.8, 'liso', BLANCO);
  // left flank facing the rear court
  caja(18, 18.7, 0, E, 32, 33.4, 'ladrillo', LAD);
  bahia('izq', 33.4, 39.4, 18.6, 4, 0.12);
  caja(18, 18.7, 0, E, 39.4, 40.6, 'ladrillo', LAD);
  bahia('izq', 40.6, 46.6, 18.6, 4, 0.12);
  caja(18, 18.7, 0, E, 46.6, 47.9, 'ladrillo', LAD);
  caja(18, 18.65, E - 0.12, E + 0.02, 33.4, 46.6, 'liso', BLANCO);

  // right flank (inferred, same rhythm)
  const pil = [[0.65, 1.6], [7.6, 8.6], [14.6, 18.2], [24.2, 25.2], [31.2, 34.8], [40.8, 41.8], [47, 47.9]];
  for (let k = 0; k < pil.length; k++){
    caja(30.15, 30.6, 0, E, pil[k][0], pil[k][1], 'ladrillo', LAD);
    if (k < pil.length - 1) bahia('der', pil[k][1], pil[k + 1][0], 30.2, 4, 0.12);
  }
  caja(30.15, 30.6, E - 0.12, E + 0.02, 0.65, 47.9, 'liso', BLANCO);

  // rear gable
  caja(18, 22.6, 0, E, 47.7, 48.2, 'ladrillo', LAD);
  caja(26.6, 30.6, 0, E, 47.7, 48.2, 'ladrillo', LAD);
  bahia('fondo', 22.6, 26.6, 47.8, 4, 0.12);
  hastial(18, 30.6, 24.9, E, R, 48.2, 'ladrillo', LAD);

  // ================= CENTRAL LINK (set back) =================
  const zc = 20, M = 13.25;
  caja(8.2, 18.65, 0, M, zc, 32, 'ladrillo', LAD);
  // stairwell with dark glazing
  for (let i = 0; i < N; i++){
    const y = i * H;
    ventana('frente', 8.7, 10.7, y + 0.6, y + 2.6, zc, op(2, VOSC));
    pegar('frente', 8.6, 10.7, y, y + 0.6, zc, 0.1, 'liso', AZUL2);
  }
  caja(10.7, 11.8, 0, M, zc - 0.5, zc + 0.05, 'ladrillo', LAD);
  for (let i = 0; i < N; i++){
    const y = i * H;
    pegar('frente', 11.8, 14.6, y, y + 0.88, zc, 0.12, 'liso', AZUL);
    ventana('frente', 11.8, 14.6, y + 0.88, y + 2.6, zc, op(3));
  }
  caja(14.6, 18.05, 0, M, zc - 0.5, zc + 0.05, 'ladrillo', LAD);
  huecos('frente', 15.4, 17.1, zc - 0.5, 2);
  // white parapet and flat roof
  caja(8.6, 18.05, M, M + 0.3, zc - 0.55, zc - 0.25, 'liso', BLANCO);
  caja(8.6, 18.05, M - 0.05, M + 0.12, zc - 0.3, 32, 'concreto', 0x8f8c86);
  caja(8.6, 18.05, M, M + 0.3, 31.8, 32.1, 'liso', BLANCO);
  // back of the link
  for (let i = 0; i < N; i++){
    const y = i * H;
    for (let k = 0; k < 2; k++){
      const a = 9.4 + k * 4.4;
      pegar('fondo', a, a + 3.4, y, y + 0.88, 32, 0.1, 'liso', AZUL);
      ventana('fondo', a, a + 3.4, y + 0.88, y + 2.5, 32, op(3));
    }
  }

  // ================= LEFT BLOCK =================
  const zl = 16;
  caja(1, 8.2, 0, E, zl + 0.3, 47.8, 'ladrillo', LAD);
  // front gable wall with narrow recessed window strip
  caja(0.6, 5.6, 0, E, zl, zl + 0.8, 'ladrillo', LAD);
  caja(6.6, 8.6, 0, E, zl, zl + 0.8, 'ladrillo', LAD);
  caja(5.6, 6.6, N * H, E, zl, zl + 0.35, 'ladrillo', LAD);
  tira('frente', 5.6, 6.6, zl + 0.3);
  hastial(0.6, 8.6, 5.2, E, 15.2, zl, 'ladrillo', LAD);
  dosAguas(0.6, 8.6, 5.2, zl, 48.2, E, 15.2, 'liso', TEJA);
  caja(8.1, 8.6, 0, E, zl + 0.8, zc + 0.05, 'ladrillo', LAD);

  // left flank: stepped brick volumes and bays
  bahia('izq', 16.8, 20.6, 1, 3, 0.12);
  caja(0.3, 1.05, 0, E, 20.6, 23.4, 'ladrillo', LAD);
  huecos('izq', 21.4, 22.6, 0.3, 1);
  bahia('izq', 23.4, 28, 1, 3, 0.12);
  caja(0, 1.05, 0, E + 0.1, 28, 32, 'ladrillo', LAD2);
  huecos('izq', 29.2, 30.8, 0.1 - 0.1, 2, 5);
  bahia('izq', 32, 38, 1, 4, 0.12);
  caja(0.6, 1.05, 0, E, 38, 39.2, 'ladrillo', LAD);
  bahia('izq', 39.2, 46.4, 1, 4, 0.12);
  caja(0.6, 1.05, 0, E, 46.4, 47.9, 'ladrillo', LAD);
  caja(0.6, 1.05, E - 0.12, E + 0.02, 16.8, 47.9, 'liso', BLANCO);

  // flank facing the rear court
  caja(8.1, 8.6, 0, E, 31.9, 33.4, 'ladrillo', LAD);
  bahia('der', 33.4, 39.4, 8.2, 4, 0.12);
  caja(8.1, 8.6, 0, E, 39.4, 40.6, 'ladrillo', LAD);
  bahia('der', 40.6, 46.6, 8.2, 4, 0.12);
  caja(8.1, 8.6, 0, E, 46.6, 47.9, 'ladrillo', LAD);
  caja(8.15, 8.6, E - 0.12, E + 0.02, 33.4, 46.6, 'liso', BLANCO);

  // rear gable
  caja(0.6, 3.2, 0, E, 47.7, 48.2, 'ladrillo', LAD);
  caja(6.2, 8.6, 0, E, 47.7, 48.2, 'ladrillo', LAD);
  bahia('fondo', 3.2, 6.2, 47.8, 3, 0.12);
  hastial(0.6, 8.6, 5.2, E, 15.2, 48.2, 'ladrillo', LAD);

  // ================= ENTRANCE PORCH =================
  const p0 = 13.4;
  caja(0.3, 9.6, 2.5, 3.35, p0, zl + 0.05, 'ladrillo', LAD2);
  caja(0.2, 9.7, 3.35, 3.5, p0 - 0.1, zl + 0.05, 'concreto', CONC);
  caja(0.25, 9.65, 2.36, 2.5, p0 - 0.05, zl + 0.05, 'liso', BLANCO);
  const cols = [0.35, 2.6, 4.9, 7.1, 9.1];
  for (let k = 0; k < cols.length; k++)
    caja(cols[k], cols[k] + 0.42, 0, 2.4, p0 + 0.05, p0 + 0.47, k % 2 ? 'concreto' : 'ladrillo', k % 2 ? CONC : LAD);
  caja(0.3, 9.6, 0, 0.12, p0, zl + 0.05, 'concreto', CONC);
  // glazed lobby and doors under the porch
  ventana('frente', 1.1, 3.1, 0.7, 2.3, zl, op(3, VOSC));
  ventana('frente', 3.5, 5.4, 0.12, 2.3, zl, op(2, VOSC));
  ventana('frente', 6.8, 8.4, 0.7, 2.3, zl, op(2, VOSC));
}
