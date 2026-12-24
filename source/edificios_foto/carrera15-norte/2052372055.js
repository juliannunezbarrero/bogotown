export const medidas = { ancho: 19.9, fondo: 24.1, alto: 15.0 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const ROSA = 0xc9918d, BLANCO = 0xebe8db, LAD = 0xa8553f, LAD2 = 0x96493a;
  const CREMA = 0xd3ccb8, MARCO = 0xe9e9e6, OSC = 0x2a2f34, PARDO = 0x3f2f2b;
  const CORT = 0xb9c3c6, GRIS = 0x5d6a73, LOSA = 0x8d8880;
  const X0 = 3.42, X1 = 16.55, ZB = 22, ZF = 0.12, ZG = 0.5;

  // ---------- Ground floor ----------
  caja(X0, 12.5, 0, 4.0, ZG, ZB, 'ladrillo', LAD);
  caja(12.5, 15.7, 0, 4.0, 1.6, ZB, 'ladrillo', LAD);
  caja(15.7, X1, 0, 4.0, ZG, ZB, 'ladrillo', LAD);

  // left wing
  caja(0.05, X0, 0, 4.35, 0.8, 24.0, 'ladrillo', LAD);
  caja(0.05, X0, 4.35, 4.45, 0.8, 24.0, 'concreto', 0x9c5a4a);
  caja(0.7, 1.25, 0, 4.4, 0.72, 0.8, 'liso', BLANCO);

  // right wing, over the garage entrance
  const XW = 19.78;
  caja(X1, XW, 1.4, 4.3, 2.65, 24.0, 'ladrillo', LAD);
  caja(X1, XW, 4.3, 4.4, 2.65, 24.0, 'concreto', 0x9c5a4a);
  caja(X1, XW, 0, 1.4, 5.0, 24.0, 'liso', 0x25211f);
  caja(X1, 16.8, 0, 1.4, 2.65, 5.0, 'ladrillo', LAD2);
  caja(19.45, XW, 0, 1.4, 2.65, 5.0, 'ladrillo', LAD2);
  cuad([X1, 1.39, 2.65], [XW, 1.39, 2.65], [XW, 1.39, 5], [X1, 1.39, 5], 'concreto', 0x6b625c);

  // low rear volume
  caja(X0, X1, 0, 4.3, ZB, 24.0, 'ladrillo', LAD);

  // ---------- Tower ----------
  caja(X0, X1, 4.0, 13.0, ZF, ZB, 'concreto', CREMA);
  cuad([X0, 3.99, 0], [X1, 3.99, 0], [X1, 3.99, 1.6], [X0, 3.99, 1.6], 'liso', 0xd8d3c8);
  pano('der', ZF, 1.6, 0, 13.0, X1 + 0.01, 'ladrillo', LAD);

  const cols = [[X0, 5.38], [9.02, 11.02], [12.51, X1]];
  const filas = [5.2, 7.8, 10.4];
  for (const [a, b] of cols) {
    for (const y of [4.0, 6.6, 9.2, 11.8]) {
      caja(a, b, y, y + 1.2, 0, ZF, 'concreto', ROSA);
      caja(a, b, y + 1.16, y + 1.21, -0.04, ZF, 'metal', 0x6a5650);
    }
  }
  // white vertical stripes, the first with recessed slits
  caja(5.38, 6.77, 4.0, 13.0, -0.05, ZF, 'concreto', BLANCO);
  caja(7.2, 9.02, 4.0, 13.0, -0.05, ZF, 'concreto', BLANCO);
  caja(11.02, 12.51, 4.0, 13.0, -0.05, ZF, 'concreto', BLANCO);
  const cortes = [4.0, 5.2, 6.6, 7.8, 9.2, 10.4, 11.8, 13.0];
  for (let i = 0; i < cortes.length; i += 2)
    caja(6.77, 7.2, cortes[i], cortes[i + 1], -0.05, ZF, 'concreto', BLANCO);

  // irregularly divided windows: fr = split fractions
  const partida = (cara, a, b, y0, y1, p, fr, vid) => {
    const c = [0, ...fr, 1];
    for (let i = 0; i < c.length - 1; i++)
      ventana(cara, a + (b - a) * c[i], a + (b - a) * c[i + 1], y0, y1, p,
        { vidrio: Array.isArray(vid) ? vid[i] : vid, marco: MARCO, grosor: 0.05, saliente: 0.05 });
  };
  filas.forEach((y, i) => {
    const h = y + 1.4;
    partida('frente', X0, 5.38, y + 0.01, h, ZF, i === 2 ? [0.7, 0.86] : [0.8],
      i === 1 ? [CORT, GRIS] : [0x87949a, GRIS, GRIS]);
    partida('frente', 9.02, 11.02, y + 0.01, h, ZF, [0.17], [GRIS, i === 2 ? 0x7c8890 : CORT]);
    partida('frente', 12.51, X1, y + 0.01, h, ZF, [0.07, 0.48, 0.57],
      i === 0 ? OSC : (i === 1 ? CORT : 0xc4bfae));
    ventana('frente', 6.77, 7.2, y + 0.01, h, ZF, { vidrio: GRIS, marco: 0xbdbdb8, grosor: 0.05, saliente: 0.04 });
  });

  // ---------- Ground floor windows ----------
  partida('frente', 1.5, 3.35, 2.4, 3.9, 0.8, [0.2], OSC);
  ventana('frente', 4.1, 4.8, 3.2, 3.85, ZG, { vidrio: 0x9aa5a8, marco: MARCO, nx: 2 });
  partida('frente', 5.3, 6.95, 2.4, 3.9, ZG, [0.8], OSC);
  partida('frente', 7.2, 8.3, 2.4, 3.9, ZG, [0.33, 0.66], OSC);
  caja(8.3, 8.65, 2.4, 3.92, 0.42, ZG, 'liso', MARCO);
  partida('frente', 8.65, 11.3, 2.45, 3.88, ZG, [0.13], OSC);
  for (const [a, b, z] of [[1.45, 3.4, 0.8], [5.25, 7.0, ZG], [7.15, 11.35, ZG]])
    caja(a, b, 2.32, 2.4, z - 0.1, z, 'liso', MARCO);
  caja(4.94, 5.0, 0, 4.0, 0.44, ZG, 'metal', 0xe0dcd4);

  // vents
  for (const [a, b] of [[10.8, 11.35], [11.5, 11.95]]) {
    pano('frente', a, b, 0.95, 1.16, ZG - 0.01, 'liso', 0x2b2320);
    for (let k = 1; k < 4; k++) {
      const x = a + (b - a) * k / 4;
      caja(x - 0.02, x + 0.02, 0.95, 1.16, ZG - 0.03, ZG, 'ladrillo', LAD2);
    }
  }
  for (const a of [4.5, 6.0]) {
    caja(a, a + 0.22, 0.45, 0.95, ZG - 0.03, ZG, 'metal', 0xddd9d0);
    for (let k = 0; k < 4; k++)
      pano('frente', a + 0.03, a + 0.19, 0.51 + k * 0.11, 0.55 + k * 0.11, ZG - 0.035, 'liso', 0x77736c);
  }

  // metal lettering (illegible in the photos) and number plate
  caja(11.68, 12.22, 3.2, 3.23, ZG - 0.04, ZG, 'metal', 0xb9aaa2);
  for (let k = 0; k < 6; k++)
    caja(11.7 + k * 0.09, 11.73 + k * 0.09, 3.13, k % 3 === 0 ? 3.4 : 3.3, ZG - 0.04, ZG, 'metal', 0xb9aaa2);
  caja(12.05, 12.4, 3.75, 3.9, ZG - 0.03, ZG, 'metal', 0x2f4a40);

  // ---------- Entrance ----------
  const YP = 1.7;
  caja(12.5, 15.7, 0, YP, 1.1, 1.6, 'concreto', 0xc9c5ba);
  caja(12.5, 12.95, 0, YP, 0.5, 1.1, 'concreto', 0xc9c5ba);
  ventana('frente', 12.52, 13.45, YP, 2.65, 1.6, { vidrio: 0x3c4648, marco: MARCO, grosor: 0.1 });
  ventana('frente', 12.52, 13.45, 2.65, 3.95, 1.6, { vidrio: 0x3c4648, marco: MARCO, grosor: 0.1 });
  pano('frente', 12.88, 13.08, 3.2, 3.5, 1.53, 'liso', 0xf0f3f7);
  pano('frente', 12.92, 13.04, 3.29, 3.42, 1.52, 'liso', 0x2f62b0);
  caja(13.3, 13.35, 2.5, 2.8, 1.47, 1.6, 'metal', 0x8a8a88);
  ventana('frente', 13.45, 15.68, YP, 3.95, 1.6, { vidrio: 0x4a5250, marco: MARCO, grosor: 0.08 });
  for (let k = 1; k < 18; k++) {
    const x = 13.45 + 2.23 * k / 18;
    caja(x - 0.016, x + 0.016, YP, 3.93, 1.46, 1.5, 'metal', 0xf0efea);
  }
  for (const y of [1.76, 2.8, 3.86])
    caja(13.45, 15.68, y, y + 0.05, 1.45, 1.6, 'metal', 0xf0efea);
  caja(15.0, 15.4, 2.85, 3.1, 1.44, 1.6, 'metal', MARCO);

  // stairs
  for (let k = 0; k < 10; k++) {
    const z = -1.5 + k * 0.26, y = (k + 1) * 0.17;
    caja(12.95, 15.9, 0, y, z, 1.1, 'concreto', 0xb9b5aa);
    caja(12.95, 15.9, y - 0.045, y + 0.004, z - (k ? 0.02 : 0), z + 0.25, 'concreto', 0xdedbd1);
  }
  // sloped brick cheek walls with handrails
  const muro = (a, b, xr) => {
    const zf = -1.5, zm = -0.95, h0 = 0.95, h1 = 2.05;
    caja(a, b, 0, h0, zf, ZG, 'ladrillo', LAD);
    for (const x of [a, b])
      cuad([x, h0, zm], [x, h0, ZG], [x, h1, ZG], [x, h1, ZG], 'ladrillo', LAD);
    inclinado(a, b, h0, zm, h1, ZG, 'ladrillo', 0xb5634c);
    techo(a, b, zf, zm, h0 + 0.01, 'ladrillo', 0xb5634c);
    const yb = z => h0 + (h1 - h0) * (z - zm) / (ZG - zm);
    for (const z of [-0.9, -0.2, 0.42])
      caja(xr - 0.025, xr + 0.025, yb(z) - 0.05, yb(z) + 0.62, z - 0.025, z + 0.025, 'metal', 0xe6e6e2);
    const r0 = yb(-0.95) + 0.6, r1 = yb(0.48) + 0.6;
    for (const x of [xr - 0.035, xr + 0.035])
      cuad([x, r0, -0.95], [x, r1, 0.48], [x, r1 + 0.08, 0.48], [x, r0 + 0.08, -0.95], 'metal', 0xe6e6e2);
    inclinado(xr - 0.035, xr + 0.035, r0 + 0.08, -0.95, r1 + 0.08, 0.48, 'metal', 0xf0f0ec);
  };
  muro(12.2, 12.95, 12.85);
  muro(15.9, X1, 16.0);

  // ---------- Right wing window with diamond grille ----------
  const wa = 16.9, wb = 19.0, wy0 = 2.2, wy1 = 3.85, wz = 2.65;
  ventana('frente', wa, wb, wy0, wy1, wz, { vidrio: 0x353b3d, marco: MARCO, grosor: 0.08, saliente: 0.06 });
  caja(18.4, 18.46, wy0, wy1, wz - 0.1, wz, 'metal', MARCO);
  const H = wy1 - wy0, W = wb - wa, gz = wz - 0.08, t = 0.035;
  for (let c = -H + 0.2; c < W; c += 0.3) {
    const s0 = Math.max(0, -c), s1 = Math.min(H, W - c);
    if (s1 - s0 < 0.1) continue;
    const e = s1 - t;
    cuad([wa + c + s0, wy0 + s0, gz], [wa + c + e, wy0 + e, gz],
         [wa + c + e, wy0 + e + t, gz], [wa + c + s0, wy0 + s0 + t, gz], 'metal', 0xf0efea);
    cuad([wb - c - s0, wy0 + s0, gz], [wb - c - e, wy0 + e, gz],
         [wb - c - e, wy0 + e + t, gz], [wb - c - s0, wy0 + s0 + t, gz], 'metal', 0xf0efea);
  }

  // ---------- Side and rear facades ----------
  for (const y of filas) {
    for (const [z, w] of [[3.6, 1.5], [7.0, 0.8], [9.6, 1.8], [13.2, 0.8], [15.6, 1.8], [19.2, 1.5]])
      ventana('der', z, z + w, y + (w < 1 ? 0.5 : 0.1), y + 1.35, X1, { vidrio: GRIS, marco: MARCO, nx: w < 1 ? 1 : 2 });
    for (const z of [9.5, 13.5])
      ventana('izq', z, z + 0.9, y + 0.4, y + 1.3, X0, { vidrio: GRIS, marco: MARCO });
    for (const [a, b] of [[4.2, 6.6], [7.8, 9.2], [10.7, 12.1], [13.3, 15.7]])
      ventana('fondo', a, b, y, y + 1.35, ZB, { vidrio: GRIS, marco: MARCO, nx: b - a > 2 ? 3 : 2 });
  }
  for (const a of [1.0, 5.0, 8.7, 12.4, 17.0])
    ventana('fondo', a, a + 2, 1.6, 3.2, 24.0, { vidrio: GRIS, marco: MARCO, nx: 2 });

  // ---------- Glazed penthouse ----------
  const ZP = 8, XM = 6.1, zg = 0.3;
  caja(X0 + 0.15, XM, 13.0, 13.85, zg, ZP, 'vidrio', 0x7f929b);
  caja(XM, X1 - 0.15, 13.0, 14.0, zg, ZP, 'vidrio', 0x7f929b);
  caja(X0, XM, 13.85, 13.97, 0.05, ZP + 0.1, 'metal', PARDO);
  caja(XM, X1, 14.0, 14.15, 0.02, ZP + 0.1, 'metal', PARDO);
  techo(X0 + 0.1, XM, 0.2, ZP, 13.98, 'concreto', 0x8a6a60);
  techo(XM + 0.1, X1 - 0.1, 0.2, ZP, 14.16, 'concreto', 0x8a6a60);
  caja(X0, X1, 13.0, 13.08, 0.0, zg, 'metal', PARDO);
  for (let k = 0; k <= 18; k++) {
    const x = X0 + 0.15 + (X1 - X0 - 0.36) * k / 18;
    const g = k % 6 === 0 ? 0.06 : 0.025;
    const top = x + g > XM ? 14.0 : 13.85;
    caja(x, x + g, 13.0, top, zg - 0.06, zg, 'metal', k % 6 === 0 ? PARDO : 0xc9c6bf);
  }
  caja(X0 + 0.15, X1 - 0.15, 13.42, 13.46, zg - 0.04, zg, 'metal', 0x8d8782);
  for (let k = 0; k <= 7; k++) {
    const z = 0.35 + k * 1.08;
    caja(X1 - 0.15, X1 - 0.09, 13.0, 14.0, z, z + 0.05, 'metal', PARDO);
    caja(X0 + 0.09, X0 + 0.15, 13.0, 13.85, z, z + 0.05, 'metal', PARDO);
  }

  // roof: rear slab, parapets, stair block and chimney
  techo(X0, X1, ZP, ZB, 13.02, 'concreto', LOSA);
  caja(X0, X0 + 0.15, 13.0, 13.6, ZP, ZB, 'concreto', CREMA);
  caja(X1 - 0.15, X1, 13.0, 13.6, ZP, ZB, 'concreto', CREMA);
  caja(X0, X1, 13.0, 13.6, ZB - 0.15, ZB, 'concreto', CREMA);
  caja(6.6, 10.0, 13.0, 14.65, 3.0, 9.5, 'concreto', ROSA);
  caja(6.5, 10.1, 14.65, 14.75, 2.9, 9.6, 'concreto', 0x9b7069);
  caja(15.95, X1, 13.0, 14.8, 1.3, 2.1, 'ladrillo', LAD2);
  caja(15.9, X1, 14.8, 14.95, 1.25, 2.15, 'concreto', 0x4b4441);
}
