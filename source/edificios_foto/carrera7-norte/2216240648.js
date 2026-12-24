export const medidas = { ancho: 36.1, fondo: 15.1, alto: 12.35 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const LAD = 0xb0694e, BANDA = 0x964633, GRIS = 0x8b8984, TEJA = 0x85817a;
  const MARCO = 0xd9d8d2, VID = 0x71808a, ZOC = 0x8f8779;
  const P = 2.75, N = 4, ZB = 14.4;
  const HI = 11.35, HD = 11.55;
  const XI = 0.15, XD = 35.9;

  // main brick volumes
  caja(1.6, 16.5, 0, HI, 0, ZB, 'ladrillo', LAD);
  caja(16.5, 19.6, 0, HI, 3, ZB, 'ladrillo', LAD);
  caja(19.6, 34.5, 0, HD, 0, ZB, 'ladrillo', LAD);
  caja(XI, 1.6, 0, HI, 3, 12.1, 'ladrillo', LAD);
  caja(34.5, XD, 0, HD, 3, 11.9, 'ladrillo', LAD);

  // oblique walls: chamfered corners and the central entrance notch
  // [xa, za, xb, zb, outward nx, outward nz, height, inner corner x, z]
  const oblicuos = [
    [XI, 3, 1.6, 0, -0.9, -0.435, HI, 1.6, 3],
    [1.6, ZB, XI, 12.1, -0.846, 0.533, HI, 1.6, 12.1],
    [34.5, 0, XD, 3, 0.906, -0.423, HD, 34.5, 3],
    [XD, 11.9, 34.5, ZB, 0.873, 0.489, HD, 34.5, 11.9],
    [16.5, 3, 19.6, 0, -0.695, -0.719, HI, 19.6, 3]
  ];
  const tira = (o, t0, t1, y0, y1, d, mat, col) => {
    const xa = o[0] + (o[2] - o[0]) * t0 + o[4] * d;
    const za = o[1] + (o[3] - o[1]) * t0 + o[5] * d;
    const xb = o[0] + (o[2] - o[0]) * t1 + o[4] * d;
    const zb = o[1] + (o[3] - o[1]) * t1 + o[5] * d;
    cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], mat, col);
  };
  for (const o of oblicuos) {
    const h = o[6];
    tira(o, 0, 1, 0, h, 0, 'ladrillo', LAD);
    tira(o, 0, 1, 0, 0.35, 0.03, 'concreto', ZOC);
    for (let k = 1; k <= N; k++) {
      tira(o, 0, 1, k * P - 0.16, k * P + 0.16, 0.03, 'liso', BANDA);
    }
    tira(o, 0, 1, h - 0.12, h + 0.06, 0.03, 'concreto', GRIS);
    cuad([o[0], h + 0.05, o[1]],
         [(o[0] + o[2]) / 2, h + 0.05, (o[1] + o[3]) / 2],
         [o[2], h + 0.05, o[3]],
         [o[7], h + 0.05, o[8]], 'concreto', GRIS);
  }

  // slab bands, plinth and parapet coping
  const franja = (y0, y1, dy, mat, col) => {
    caja(1.6, 16.5, y0, y1, -0.04, 0.1, mat, col);
    caja(19.6, 34.5, y0 + dy, y1 + dy, -0.04, 0.1, mat, col);
    caja(1.6, 19.6, y0, y1, ZB - 0.1, ZB + 0.04, mat, col);
    caja(19.6, 34.5, y0 + dy, y1 + dy, ZB - 0.1, ZB + 0.04, mat, col);
    caja(XI - 0.04, XI + 0.1, y0, y1, 3, 12.1, mat, col);
    caja(XD - 0.1, XD + 0.04, y0 + dy, y1 + dy, 3, 11.9, mat, col);
  };
  franja(0, 0.35, 0, 'concreto', ZOC);
  for (let k = 1; k <= N; k++) franja(k * P - 0.16, k * P + 0.16, 0, 'liso', BANDA);
  franja(HI - 0.12, HI + 0.06, HD - HI, 'concreto', GRIS);

  // front windows: narrow ones outside, wide pairs beside the central joint
  const vanos = [
    [2.4, 3.6, 2], [5.4, 6.9, 2], [8.9, 10.4, 2], [12.6, 15.3, 3],
    [20.6, 23.3, 3], [25.2, 26.7, 2], [28.9, 30.4, 2], [32.3, 33.5, 2]
  ];
  for (let k = 0; k < N; k++) {
    const y0 = k * P + 0.92, y1 = k * P + 2.36;
    for (const v of vanos) {
      ventana('frente', v[0], v[1], y0, y1, 0, {vidrio: VID, marco: MARCO, nx: v[2], ny: 1});
      caja(v[0] - 0.08, v[1] + 0.08, y0 - 0.1, y0, -0.09, 0.05, 'concreto', 0xa39a8c);
      ventana('fondo', v[0], v[1], y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: v[2], ny: 1});
    }
    ventana('fondo', 17.3, 18.7, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    for (const z of [4.6, 9.2]) {
      ventana('izq', z, z + 1.4, y0, y1, XI, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
      ventana('der', z, z + 1.4, y0, y1, XD, {vidrio: VID, marco: MARCO, nx: 2, ny: 1});
    }
  }

  // entrance and staircase windows on the oblique wall of the notch
  const e = oblicuos[4];
  tira(e, 0.27, 0.73, 0, 2.4, 0.035, 'metal', 0x4b4b49);
  tira(e, 0.30, 0.49, 0.12, 2.3, 0.055, 'vidrio', VID);
  tira(e, 0.51, 0.70, 0.12, 2.3, 0.055, 'vidrio', VID);
  for (let k = 1; k < N; k++) {
    const y0 = k * P + 0.75, y1 = k * P + 2.3;
    tira(e, 0.32, 0.68, y0, y1, 0.035, 'liso', MARCO);
    tira(e, 0.34, 0.49, y0 + 0.07, y1 - 0.07, 0.055, 'vidrio', VID);
    tira(e, 0.51, 0.66, y0 + 0.07, y1 - 0.07, 0.055, 'vidrio', VID);
  }

  // low pitched roofs behind the parapet line
  const cubierta = (x0, x1, h, z0) => {
    const zf = ZB - 0.25, zm = 7.3, yb = h + 0.03, yc = h + 0.75;
    inclinado(x0, x1, yb, z0, yc, zm, 'concreto', TEJA);
    inclinado(x0, x1, yb, zf, yc, zm, 'concreto', TEJA);
    for (const x of [x0, x1]) {
      cuad([x, yb, z0], [x, yb, zm], [x, yb, zf], [x, yc, zm], 'ladrillo', LAD);
    }
  };
  cubierta(1.7, 16.5, HI, 0.25);
  cubierta(16.5, 19.6, HI, 3.2);
  cubierta(19.6, 34.4, HD, 0.25);
}
