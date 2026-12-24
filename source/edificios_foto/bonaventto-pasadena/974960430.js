export const medidas = { ancho: 12.1, fondo: 26.5, alto: 16.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0653f, LAD2 = 0x9a5233, BEI = 0xc9bba8, BLA = 0xd9d6cf, MAR = 0x3a302a;
  const OSC = 0x4a5560, AZU = 0x5f7690, CLA = 0xc4c6bf, GRI = 0x9aa09c;
  const S = 4.0, H = 2.6, R = 14.6, P = 15.2;

  // ---------- main volumes ----------
  caja(2.75, 12.05, 0, 3.9, 2.6, 10.8, 'liso', BEI);
  caja(0.1, 2.75, 0, 3.9, 4.6, 10.8, 'liso', BEI);
  caja(0.1, 12.05, 3.9, S, 0.02, 10.8, 'liso', BLA);
  caja(0.1, 12.05, S, R, 0, 10.8, 'ladrillo', LAD);
  caja(3.65, 8.45, 0, R, 10.8, 14.45, 'ladrillo', LAD);
  caja(0.1, 11.95, 0, R, 14.45, 26.25, 'ladrillo', LAD);
  // side walls carrying the overhang
  caja(0.1, 0.3, 0, 3.9, 0.1, 4.6, 'liso', BEI);
  caja(11.75, 12.05, 0, 3.9, 0.1, 2.6, 'liso', BEI);

  // ---------- roof ----------
  techo(0.3, 11.85, 0.2, 10.6, R + 0.02, 'concreto', 0x8d8a84);
  techo(3.85, 8.25, 10.6, 14.65, R + 0.02, 'concreto', 0x8d8a84);
  techo(0.3, 11.75, 14.65, 26.05, R + 0.02, 'concreto', 0x8d8a84);
  caja(0.1, 12.05, R, P, 0, 0.2, 'ladrillo', LAD);
  caja(0.1, 0.3, R, P, 0.2, 10.6, 'ladrillo', LAD);
  caja(11.85, 12.05, R, P, 0.2, 10.6, 'ladrillo', LAD);
  caja(0.1, 3.85, R, P, 10.6, 10.8, 'ladrillo', LAD);
  caja(8.25, 12.05, R, P, 10.6, 10.8, 'ladrillo', LAD);
  caja(3.65, 3.85, R, P, 10.8, 14.45, 'ladrillo', LAD);
  caja(8.25, 8.45, R, P, 10.8, 14.45, 'ladrillo', LAD);
  caja(0.1, 3.85, R, P, 14.45, 14.65, 'ladrillo', LAD);
  caja(8.25, 11.95, R, P, 14.45, 14.65, 'ladrillo', LAD);
  caja(0.1, 0.3, R, P, 14.65, 26.05, 'ladrillo', LAD);
  caja(11.75, 11.95, R, P, 14.65, 26.05, 'ladrillo', LAD);
  caja(0.1, 11.95, R, P, 26.05, 26.25, 'ladrillo', LAD);
  // stair and lift housing
  caja(4.8, 7.3, R, 16.3, 9.2, 13.2, 'ladrillo', LAD);
  caja(4.7, 7.4, 16.3, 16.42, 9.1, 13.3, 'concreto', 0x9b978f);

  // ---------- central white panelled shaft ----------
  caja(5.1, 7.0, S - 0.06, 16.5, -0.22, 1.6, 'liso', BLA);
  for (let k = 1; k < 28; k++) {
    const y = S + k * 0.445;
    pano('frente', 5.1, 7.0, y, y + 0.025, -0.23, 'liso', 0x9c9a95);
    if (k % 2) pano('frente', 5.72, 5.74, y, y + 0.445, -0.23, 'liso', 0xaaa8a2);
    else pano('frente', 6.36, 6.38, y, y + 0.445, -0.23, 'liso', 0xaaa8a2);
  }

  // ---------- projecting brick bays with one chamfered side ----------
  function cuerpo(der, y0, y1) {
    const a = der ? 9.5 : 0.15, b = der ? 12.0 : 2.62;
    const xf = der ? a : b, xw = der ? 9.1 : 3.02, xo = der ? b : a, z = -0.6;
    caja(a, b, y0, y1, z, 0, 'ladrillo', LAD);
    cuad([xf, y0, z], [xw, y0, 0], [xw, y1, 0], [xf, y1, z], 'ladrillo', LAD2);
    cuad([xf, y1 + 0.01, z], [xw, y1 + 0.01, 0], [xo, y1 + 0.01, 0], [xo, y1 + 0.01, z], 'ladrillo', LAD2);
    cuad([xf, y0 - 0.01, z], [xw, y0 - 0.01, 0], [xo, y0 - 0.01, 0], [xo, y0 - 0.01, z], 'liso', BLA);
    // soldier courses
    pano('frente', a, b, y1 - 0.2, y1, z - 0.012, 'ladrillo', LAD2);
    pano('frente', a, b, y0, y0 + 0.2, z - 0.012, 'ladrillo', LAD2);
  }
  for (let d = 0; d < 2; d++) {
    for (let i = 0; i < 4; i++) {
      const yb = S + i * H;
      cuerpo(d === 1, i ? yb - 0.02 : yb, yb + 1.17);
      // white lintel tray under the next bay
      const x0 = d ? 9.4 : 0.4, x1 = d ? 11.7 : 2.72;
      caja(x0, x1, yb + H - 0.12, yb + H - 0.02, -0.45, 0, 'liso', BLA);
    }
    cuerpo(d === 1, S + 4 * H - 0.02, 14.95);
  }

  // ---------- main facade windows, columns left to right, floors bottom to top ----------
  const cols = [[0.8, 2.42], [3.33, 4.88], [7.2, 8.78], [9.6, 11.25]];
  const vid = [
    [OSC, CLA, GRI, OSC],
    [AZU, AZU, CLA, GRI],
    [CLA, GRI, AZU, CLA],
    [CLA, CLA, OSC, OSC]
  ];
  for (let c = 0; c < 4; c++) for (let i = 0; i < 4; i++) {
    const yb = S + i * H, a = cols[c][0], b = cols[c][1];
    const y0 = yb + (c === 0 || c === 3 ? 1.2 : 1.24), y1 = yb + 2.46;
    ventana('frente', a, b, y0, y1, 0, {vidrio: vid[c][i], marco: MAR, nx: 2, ny: 1, grosor: 0.06});
    if (c === 1 || c === 2) {
      pano('frente', a - 0.08, b + 0.08, y1, y1 + 0.2, -0.012, 'ladrillo', LAD2);
      caja(a - 0.08, b + 0.08, y0 - 0.1, y0, -0.07, 0, 'ladrillo', LAD2);
    }
  }
  // zebra blind, second floor
  for (let k = 0; k < 7; k++)
    pano('frente', 7.27, 8.71, 5.34 + k * 0.155, 5.42 + k * 0.155, -0.045, 'liso', 0xe4e4de);
  // white side curtains, second floor left
  pano('frente', 3.4, 3.62, 5.31, 6.39, -0.045, 'liso', 0xd9dce6);
  pano('frente', 4.58, 4.81, 5.31, 6.39, -0.045, 'liso', 0xd9dce6);
  // brick courses at the base and top of the facade
  pano('frente', 3.02, 5.1, S, S + 0.24, -0.012, 'ladrillo', LAD2);
  pano('frente', 7.0, 9.1, S, S + 0.24, -0.012, 'ladrillo', LAD2);
  pano('frente', 0.1, 5.1, P - 0.2, P, -0.012, 'ladrillo', LAD2);
  pano('frente', 7.0, 12.05, P - 0.2, P, -0.012, 'ladrillo', LAD2);

  // building name
  aviso('frente', 7.1, 9.05, 4.6, 4.94, -0.025, 'Escorial de Pasadena', {fondo: LAD, tinta: 0x1c1816});
  aviso('frente', 7.3, 9.0, 4.3, 4.56, -0.025, 'CRA.51 Nº106-86', {fondo: LAD, tinta: 0x1c1816});

  // ---------- ground floor ----------
  // garage ramp and gate
  inclinado(0.3, 2.75, 0.02, -1.4, 0.9, 4.6, 'concreto', 0x8f8983);
  pano('frente', 0.3, 2.75, 0.85, 3.3, 4.58, 'liso', 0x2b2b2d);
  pano('frente', 0.9, 2.3, 1.3, 2.5, 4.56, 'liso', 0x8b9092);
  baranda('frente', 0.3, 2.75, 0.88, 4.5, {alto: 2.3, color: 0x141414, cada: 0.14});
  caja(0.3, 2.75, 2.0, 2.06, 4.46, 4.58, 'metal', 0x141414);
  caja(1.49, 1.55, 0.88, 3.18, 4.46, 4.58, 'metal', 0x141414);
  // lobby glazing
  ventana('frente', 2.85, 4.95, 2.15, 3.8, 2.6, {vidrio: 0x4b4a45, marco: 0x2a2623, nx: 1, ny: 1});
  pano('frente', 3.0, 4.8, 1.84, 2.08, 2.58, 'liso', 0x6b5534);
  ventana('frente', 6.0, 7.35, 1.6, 3.8, 2.6, {vidrio: 0x46504f, marco: 0x2a2623, nx: 2, ny: 1});
  ventana('frente', 8.1, 10.2, 2.3, 3.78, 2.6, {vidrio: 0x474c4c, marco: 0x2a2623, nx: 1, ny: 1});
  aviso('frente', 7.48, 7.78, 3.6, 3.75, 2.58, '106-86', {fondo: 0x222222, tinta: 0xffffff});
  // grey recess and ledge at the right
  pano('frente', 10.45, 11.75, 0, 1.75, 2.58, 'liso', 0x9b948c);
  caja(10.4, 11.75, 1.75, 1.95, 2.3, 2.6, 'liso', BEI);

  // landing and skewed black stairs
  const NEG = 0x26262b;
  caja(5.9, 9.3, 0, 1.6, 1.6, 2.6, 'liso', NEG);
  const altoJ = [0.65, 1.25, 1.8], minX = [7.1, 6.7, 5.9];
  const murete = [0.5, 0.5, 1.6, 1.7, 1.8, 1.9, 2.05, 2.3, 2.5, 2.5];
  for (let k = 0; k < 10; k++) {
    const z0 = -1.4 + 0.3 * k, z1 = z0 + 0.3, y = 0.16 * (k + 1);
    const xl = 7.5 - 1.1 * k / 9, xr = xl + 2.7;
    const t = k < 4 ? 0 : (k < 7 ? 1 : 2);
    caja(xl, xr, 0, y, z0, z1, 'liso', NEG);
    pano('frente', xl, xr, y - 0.03, y, z0 - 0.008, 'liso', 0xa9abb0);
    caja(minX[t], xl, 0, altoJ[t], z0, z1, 'ladrillo', LAD);
    caja(xr, xr + 0.22, 0, murete[k], z0, z1, 'ladrillo', LAD);
  }
  caja(9.1, 9.32, 1.6, 2.5, 1.6, 2.6, 'ladrillo', LAD);

  // three terraced brick planters with gravel
  const zj = [[-1.4, -0.2], [-0.2, 0.7], [0.7, 2.6]];
  for (let t = 0; t < 3; t++) {
    const a = zj[t][0], b = zj[t][1], h = altoJ[t], xd = minX[t];
    caja(2.85, xd, 0, h, a, b, 'ladrillo', LAD);
    techo(3.05, xd - 0.05, a + 0.2, b - 0.02, h + 0.012, 'concreto', 0xa39f94);
    pano('frente', 2.85, xd, h - 0.18, h, a - 0.01, 'ladrillo', LAD2);
  }

  // ---------- light wells and rear facade (inferred) ----------
  for (let i = 0; i < 4; i++) {
    const y0 = S + i * H + 1.2, y1 = y0 + 1.25;
    ventana('fondo', 1.1, 2.6, y0, y1, 10.8, {vidrio: OSC, marco: MAR, nx: 2, ny: 1});
    ventana('fondo', 9.5, 11.0, y0, y1, 10.8, {vidrio: OSC, marco: MAR, nx: 2, ny: 1});
    ventana('frente', 1.1, 2.6, y0, y1, 14.45, {vidrio: GRI, marco: MAR, nx: 2, ny: 1});
    ventana('frente', 9.5, 11.0, y0, y1, 14.45, {vidrio: GRI, marco: MAR, nx: 2, ny: 1});
    ventana('izq', 12.1, 13.2, y0, y1, 3.65, {vidrio: OSC, marco: MAR, nx: 1, ny: 1});
    ventana('der', 12.1, 13.2, y0, y1, 8.45, {vidrio: OSC, marco: MAR, nx: 1, ny: 1});
    for (let c = 0; c < 4; c++) {
      const a = [0.9, 3.7, 6.75, 9.55][c];
      ventana('fondo', a, a + 1.6, y0, y1, 26.25, {vidrio: (c + i) % 3 ? OSC : CLA, marco: MAR, nx: 2, ny: 1});
      pano('fondo', a - 0.08, a + 1.68, y1, y1 + 0.18, 26.262, 'ladrillo', LAD2);
    }
  }
  ventana('fondo', 0.9, 5.3, 0.9, 3.1, 26.25, {vidrio: OSC, marco: MAR, nx: 4, ny: 1});
  ventana('fondo', 6.75, 11.15, 0.9, 3.1, 26.25, {vidrio: OSC, marco: MAR, nx: 4, ny: 1});
  pano('fondo', 0.1, 11.95, 3.85, 4.05, 26.262, 'concreto', 0xb8b2a8);
}
