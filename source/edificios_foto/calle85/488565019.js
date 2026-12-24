export const medidas = { ancho: 15.2, fondo: 19.6, alto: 20.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xd9dad8, HORM = 0xaaa396, BEIGE = 0xc6c0b2, COL = 0x9c8f78;
  const MURO = 0xdddbd5, VID = 0x2f3a43, VID2 = 0x252d34, MARCO = 0xc3c7c9;
  const JUNTA = 0x9b9e9f, PIEDRA = 0x747a80, OSC = 0x3a3b3b;
  const X0 = 0.5, X1 = 15.1, XL = 0.02, N = 13, B = (X1 - X0) / N;
  const G = 3.7, H = 3.2, ZW = 1.2, ZV = 3.2, ZB = 19.5, TOP = 20.6;
  const Y = i => G + H * i;
  const V0 = X0 + 4 * B, V1 = X0 + 9 * B;
  const VY0 = Y(1) + 0.95, VY1 = Y(3), YT = Y(4);
  const CX = 7.1;

  // vertical round column
  function columna(cx, cz, r, y0, y1) {
    const n = 16;
    for (let k = 0; k < n; k++) {
      const a = 2 * Math.PI * k / n, b = 2 * Math.PI * (k + 1) / n;
      const xa = cx + r * Math.cos(a), za = cz + r * Math.sin(a);
      const xb = cx + r * Math.cos(b), zb = cz + r * Math.sin(b);
      cuad([xa, y0, za], [xb, y0, zb], [xb, y1, zb], [xa, y1, za], 'concreto', COL);
    }
  }

  // ---------- main volumes ----------
  caja(XL, X1, 0, YT, ZV, ZB, 'concreto', HORM);
  // body between the curtain wall and the core
  caja(XL, X1, G, VY0, ZW, ZV, 'concreto', HORM);
  caja(XL, V0, VY0, VY1, ZW, ZV, 'concreto', HORM);
  caja(V1, X1, VY0, VY1, ZW, ZV, 'concreto', HORM);
  caja(XL, X1, VY1, YT, ZW, ZV, 'concreto', HORM);
  // projecting curtain wall volume, wrapped around the two-storey void
  caja(X0, X1, G, VY0, 0, ZW, 'liso', BLANCO);
  caja(X0, V0, VY0, VY1, 0, ZW, 'liso', BLANCO);
  caja(V1, X1, VY0, VY1, 0, ZW, 'liso', BLANCO);
  caja(X0, X1, VY1, YT, 0, ZW, 'liso', BLANCO);
  // soffit slab over the ground floor
  caja(X0, X1, G - 0.18, G, 0, ZV, 'concreto', 0x9d9788);

  // ---------- curtain wall, 13 bays x 4 storeys ----------
  for (let i = 0; i < 4; i++) {
    const y = Y(i);
    for (let j = 0; j < N; j++) {
      const a = X0 + j * B, b = a + B;
      const hueco = j >= 4 && j < 9;
      if (!(hueco && (i === 1 || i === 2))) {
        ventana('frente', a, b, y + 0.95, y + 1.38, 0, {vidrio: VID2, marco: MARCO, grosor: 0.035, saliente: 0.05});
        ventana('frente', a, b, y + 1.42, y + 3.18, 0, {vidrio: (j + i) % 3 === 0 ? 0x36424c : VID, marco: MARCO, grosor: 0.035, saliente: 0.05});
      }
      if (j > 0 && !(hueco && i === 2) && !(j === 9 && i === 2)) {
        pano('frente', a - 0.012, a + 0.012, y, y + 0.95, -0.012, 'liso', JUNTA);
      }
    }
    // horizontal aluminium rail between the two glass strips
    const tramos = (i === 1 || i === 2) ? [[X0, V0], [V1, X1]] : [[X0, X1]];
    for (const t of tramos) {
      caja(t[0], t[1], y + 1.36, y + 1.44, -0.08, 0.02, 'metal', 0xd0d3d4);
    }
    // glazed returns at both ends
    ventana('der', 0.03, ZW, y + 0.95, y + 1.38, X1, {vidrio: VID2, marco: MARCO, grosor: 0.04, saliente: 0.05});
    ventana('der', 0.03, ZW, y + 1.42, y + 3.18, X1, {vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.05});
    ventana('izq', 0.03, ZW, y + 0.95, y + 1.38, X0, {vidrio: VID2, marco: MARCO, grosor: 0.04, saliente: 0.05});
    ventana('izq', 0.03, ZW, y + 1.42, y + 3.18, X0, {vidrio: VID, marco: MARCO, grosor: 0.04, saliente: 0.05});
  }

  // ---------- two-storey void ----------
  pano('frente', V0, V1, VY0, VY1, ZV - 0.01, 'liso', BLANCO);
  pano('der', ZW, ZV, VY0, VY1, V0 + 0.01, 'liso', BLANCO);
  pano('izq', ZW, ZV, VY0, VY1, V1 - 0.01, 'liso', BLANCO);
  for (let i = 1; i < 3; i++) {
    const y = Y(i);
    const franjas = [[y + 0.95, y + 1.38, VID2], [y + 1.42, y + 3.15, VID]];
    for (const f of franjas) {
      for (let j = 4; j < 9; j++) {
        const a = X0 + j * B;
        ventana('frente', a, a + B, f[0], f[1], ZV - 0.02, {vidrio: f[2], marco: MARCO, grosor: 0.04, saliente: 0.05});
      }
      for (let k = 0; k < 3; k++) {
        const z0 = 0.04 + k * (ZV - 0.1) / 3, z1 = z0 + (ZV - 0.1) / 3;
        ventana('der', z0, z1, f[0], f[1], V0 + 0.02, {vidrio: f[2], marco: MARCO, grosor: 0.04, saliente: 0.05});
        ventana('izq', z0, z1, f[0], f[1], V1 - 0.02, {vidrio: f[2], marco: MARCO, grosor: 0.04, saliente: 0.05});
      }
    }
  }
  techo(V0, V1, 0.02, ZV, VY0 + 0.01, 'concreto', 0x99958b);
  // grey ceiling with recessed lights
  caja(V0, V1, VY1 - 0.06, VY1 + 0.01, 0.03, ZV, 'liso', 0x8b9092);
  for (let k = 0; k < 4; k++) {
    const x = V0 + 0.7 + k * (V1 - V0 - 1.4) / 3;
    caja(x - 0.1, x + 0.1, VY1 - 0.09, VY1 - 0.05, 1.0, 1.2, 'liso', 0xf0eee4);
  }
  columna(CX, 1.3, 0.45, VY0, VY1);
  baranda('frente', V0, V1, VY0, 0.06, {alto: 0.5, color: MARCO, vidrio: VID2, cada: B});

  // ---------- ground floor ----------
  const ZG = 2.1, GX0 = 1.2, GX1 = 10.9, GX2 = 13.7;
  caja(XL, GX0, 0, G, ZW, ZV, 'concreto', BEIGE);
  caja(GX2, X1, 0, G, ZW, ZV, 'concreto', BEIGE);
  caja(0, GX0 + 0.02, 0, 1.0, ZW - 0.04, ZV, 'concreto', PIEDRA);
  caja(GX2 - 0.02, X1 + 0.03, 0, 1.0, ZW - 0.04, ZV, 'concreto', PIEDRA);
  for (const y of [0.5, 1.0]) {
    pano('frente', 0, GX0, y - 0.02, y, ZW - 0.05, 'liso', 0x5a6066);
    pano('frente', GX2, X1, y - 0.02, y, ZW - 0.05, 'liso', 0x5a6066);
  }
  // glazed lobby volume
  caja(GX0, GX1, 0, G - 0.18, ZG, ZV, 'liso', OSC);
  const cortes = [[1.2, 3.0, 0], [3.0, 4.75, 1], [4.75, 6.85, 0], [6.85, 8.2, 0], [8.2, 10.1, 1], [10.1, 10.9, 0]];
  for (const c of cortes) {
    const puerta = c[2] === 1;
    ventana('frente', c[0], c[1], 2.62, 3.5, ZG, {vidrio: VID2, marco: 0x8f9394, grosor: 0.04, saliente: 0.04});
    ventana('frente', c[0], c[1], 0.06, 2.6, ZG, {
      vidrio: 0x2b3236, marco: puerta ? 0xd3d6d6 : 0x7f8485,
      grosor: puerta ? 0.08 : 0.04, saliente: puerta ? 0.08 : 0.04, nx: puerta ? 2 : 1
    });
    if (puerta) {
      const m = (c[0] + c[1]) / 2;
      caja(m - 0.14, m - 0.1, 0.9, 1.5, ZG - 0.12, ZG, 'metal', 0xd5d8d8);
      caja(m + 0.1, m + 0.14, 0.9, 1.5, ZG - 0.12, ZG, 'metal', 0xd5d8d8);
    }
  }
  ventana('der', ZG, ZV, 0.06, 3.5, GX1, {vidrio: VID2, marco: 0x7f8485, grosor: 0.05, saliente: 0.04});
  aviso('frente', 1.95, 2.8, 1.6, 2.2, ZG - 0.07, 'VENDE', {fondo: 0xd8dde0, tinta: 0x24435f});
  columna(CX, 1.4, 0.48, 0, G - 0.17);
  // recessed side entrance with louvred door
  pano('frente', GX1, GX2, 0, G - 0.18, ZV - 0.01, 'liso', 0x6d6a63);
  ventana('frente', 11.0, 12.1, 0.05, 2.5, ZV - 0.02, {vidrio: VID2, marco: 0x8f9394, grosor: 0.06});
  caja(12.3, 13.4, 0.02, 2.4, ZV - 0.08, ZV, 'metal', 0xb9bcba);
  for (let k = 0; k < 11; k++) {
    pano('frente', 12.38, 13.32, 0.2 + k * 0.19, 0.27 + k * 0.19, ZV - 0.09, 'liso', 0x65696a);
  }

  // ---------- terrace parapet and railing ----------
  const YP = YT + 0.65;
  caja(X0, X1, YT, YP, 0, 0.15, 'liso', BLANCO);
  caja(X0, X0 + 0.15, YT, YP, 0.15, ZW, 'liso', BLANCO);
  caja(X1 - 0.15, X1, YT, YP, 0.15, ZW, 'liso', BLANCO);
  for (let j = 1; j < N; j++) {
    const x = X0 + j * B;
    pano('frente', x - 0.012, x + 0.012, YT, YP, -0.012, 'liso', JUNTA);
  }
  baranda('frente', X0, X1, YP, 0.08, {alto: 0.6, color: MARCO, vidrio: 0x66727a, cada: B});
  baranda('der', 0.08, ZW, YP, X1 - 0.08, {alto: 0.6, color: MARCO, vidrio: 0x66727a, cada: 1.1});
  baranda('izq', 0.08, ZW, YP, X0 + 0.08, {alto: 0.6, color: MARCO, vidrio: 0x66727a, cada: 1.1});
  techo(X0 + 0.15, X1 - 0.15, 0.15, 2.8, YT + 0.01, 'concreto', 0x99958b);

  // ---------- set-back top storey ----------
  const ZP = 2.8, PX0 = 0.75, PX1 = 14.5, YR = 20.3;
  caja(XL, X1, YT, YR, ZP, ZB, 'concreto', HORM);
  caja(XL, PX0, YT, TOP, ZW, ZP, 'concreto', BEIGE);
  caja(PX1, X1, YT, TOP, ZW, ZP, 'concreto', MURO);
  // upper fascia, then the lower beam stepped back behind it
  caja(XL, X1, 19.75, TOP, ZW - 0.05, ZP, 'concreto', HORM);
  caja(PX0, PX1, 18.75, 19.45, 1.75, ZP, 'concreto', 0xa39b8b);
  pano('frente', PX0, PX1, 19.45, 19.75, ZP - 0.01, 'liso', 0x55524c);
  const nP = 10, bP = (PX1 - PX0) / nP;
  for (let j = 0; j < nP; j++) {
    const a = PX0 + j * bP;
    ventana('frente', a, a + bP, YT + 0.08, 18.72, ZP, {vidrio: VID, marco: MARCO, grosor: 0.05, saliente: 0.05});
  }
  columna(CX, 2.3, 0.35, YT, 18.76);

  // ---------- roof ----------
  techo(XL, X1, ZP, ZB, YR + 0.01, 'concreto', 0x85827b);
  caja(XL, XL + 0.2, YR, TOP, ZP, ZB, 'concreto', HORM);
  caja(X1 - 0.2, X1, YR, TOP, ZP, ZB, 'concreto', MURO);
  caja(XL + 0.2, X1 - 0.2, YR, TOP, ZB - 0.2, ZB, 'concreto', HORM);
  caja(5.6, 9.6, YR, TOP - 0.05, 10, 13, 'concreto', 0x9a968c);
  techo(5.9, 9.3, 10.3, 12.7, TOP - 0.03, 'vidrio', 0x5f7078);

  // ---------- party walls ----------
  pano('der', ZW, ZB, 1.0, TOP, X1 + 0.01, 'liso', MURO);
  pano('der', ZV, ZB, 0, 1.0, X1 + 0.01, 'liso', MURO);
  for (let i = 0; i <= 4; i++) {
    pano('izq', ZW, ZB, Y(i) - 0.03, Y(i), XL - 0.01, 'liso', 0x8e887c);
  }

  // ---------- back facade ----------
  for (let i = 0; i < 5; i++) {
    const y = Y(i);
    pano('fondo', XL, X1, y - 0.12, y + 0.12, ZB + 0.01, 'liso', BEIGE);
    rejilla(0.9, 14.3, y + 1.0, y + 2.8, 6, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MARCO, nx: 2});
    }, {margenX: 0.2, margenY: 0});
  }
  ventana('fondo', 1.2, 5.2, 0.9, 2.8, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  ventana('fondo', 9.8, 13.8, 0.9, 2.8, ZB, {vidrio: VID, marco: MARCO, nx: 3});
  caja(6.9, 8.1, 0.02, 2.4, ZB - 0.02, ZB + 0.05, 'metal', 0x6d7275);
}
