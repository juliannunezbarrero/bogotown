export const medidas = { ancho: 13.0, fondo: 16.9, alto: 14.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BLANCO = 0xdcdcd8, LADR = 0x7d4335, MADERA = 0x43291f, MAD2 = 0x553628;
  const TEJA = 0xa96f4c, TEJA2 = 0x8a5238, TEJA3 = 0xbb8560, TEJAOSC = 0x5a3a2c;
  const VID = 0x4a555c, CORT = 0xb4b8b4, NEGRO = 0x1d1e20;
  const X0 = 0.2, X1 = 12.8, ZB = 10.5;

  // ---------- main volumes ----------
  caja(X0, 5.8, 0, 2.7, 0, ZB, 'liso', BLANCO);
  caja(5.8, X1, 0, 2.7, 0.9, ZB, 'liso', 0xcfcdc7);
  caja(12.4, X1, 0, 2.7, 0, 0.9, 'liso', BLANCO);
  caja(7.55, 7.8, 0, 2.7, 0, 0.9, 'liso', 0xe2e2de);
  caja(X0, X1, 2.7, 8.1, 0, ZB, 'liso', BLANCO);
  // central brick panel
  caja(3.3, 9.9, 2.6, 8.1, -0.06, 0, 'ladrillo', LADR);
  // lower rear volume
  caja(X0, X1, 0, 5.4, ZB, 16.7, 'liso', 0xd2d0c9);
  techo(X0 + 0.15, X1 - 0.15, ZB, 16.55, 5.42, 'concreto', 0x9a8f84);
  caja(X0, X0 + 0.15, 5.4, 6.2, ZB, 16.7, 'liso', BLANCO);
  caja(X1 - 0.15, X1, 5.4, 6.2, ZB, 16.7, 'liso', BLANCO);
  caja(X0, X1, 5.4, 6.2, 16.55, 16.7, 'liso', BLANCO);

  // ---------- eave ----------
  caja(0, 13, 8.1, 8.7, -0.7, 11.1, 'liso', 0xd8d9d7);
  caja(0, 13, 8.62, 8.7, -0.76, -0.7, 'liso', 0xc4c5c3);
  for (let i = 0; i < 29; i++) {
    const x = 0.25 + i * 0.44;
    caja(x, x + 0.12, 7.94, 8.1, -0.62, 0, 'liso', MADERA);
  }

  // ---------- windows with latticed side panels ----------
  function lattice(cara, a0, a1, y0, y1, p, centro, nc) {
    const s = 0.36;
    ventana(cara, a0, a0 + s, y0, y1, p, {vidrio: VID, marco: MADERA, grosor: 0.06, saliente: 0.08, nx: 2, ny: 5});
    ventana(cara, a0 + s, a1 - s, y0, y1, p, {vidrio: centro, marco: MADERA, grosor: 0.06, saliente: 0.08, nx: nc, ny: 1});
    ventana(cara, a1 - s, a1, y0, y1, p, {vidrio: VID, marco: MADERA, grosor: 0.06, saliente: 0.08, nx: 2, ny: 5});
  }
  const vx = [[1.4, 3.25], [4.1, 5.95], [7.2, 9.05], [9.95, 11.8]];
  for (let i = 0; i < 4; i++) {
    const a0 = vx[i][0], a1 = vx[i][1];
    const p = (i === 1 || i === 2) ? -0.06 : 0;
    for (let f = 0; f < 2; f++) {
      const y0 = f ? 6.15 : 3.55, y1 = y0 + 1.5;
      lattice('frente', a0, a1, y0, y1, p, (f === 0 && i > 1) ? 0x68706f : CORT, 1);
      caja(a0 - 0.05, a1 + 0.05, y0 - 0.09, y0, p - 0.12, p, 'liso', MAD2);
      if (f === 1 && i >= 2) {
        // white blinds
        for (let k = 1; k < 9; k++) {
          const y = y0 + 0.08 + k * 0.15;
          caja(a0 + 0.43, a1 - 0.43, y, y + 0.05, p - 0.05, p, 'liso', 0xd5d7d4);
        }
      }
      if (f === 0 && i >= 2) {
        // security bars
        for (let k = 0; k < 11; k++) {
          const x = a0 + 0.1 + k * (a1 - a0 - 0.2) / 10;
          caja(x - 0.012, x + 0.012, y0, y1, p - 0.12, p - 0.07, 'metal', 0x2a2422);
        }
        caja(a0, a1, y0 + 0.4, y0 + 0.43, p - 0.12, p - 0.07, 'metal', 0x2a2422);
        caja(a0, a1, y0 + 1.1, y0 + 1.13, p - 0.12, p - 0.07, 'metal', 0x2a2422);
      }
    }
  }
  // rental signs
  caja(7.55, 8.7, 4.1, 4.85, -0.2, -0.17, 'liso', 0xf0eeee);
  aviso('frente', 7.55, 8.7, 4.1, 4.85, -0.21, 'SE ARRIENDA', {fondo: 0xf3f1f0, tinta: 0xc8323a});
  caja(10.55, 11.15, 4.4, 4.75, -0.14, -0.11, 'liso', 0xe8e8e6);
  aviso('frente', 10.55, 11.15, 4.4, 4.75, -0.15, 'SE ARRIENDA', {fondo: 0xeeeeec, tinta: 0x555555});

  // ---------- ground floor ----------
  lattice('frente', 1.4, 3.25, 0.8, 2.3, 0, 0x8a4a35, 2);
  lattice('frente', 3.9, 5.65, 0.8, 2.3, 0, CORT, 2);
  caja(1.35, 3.3, 0.71, 0.8, -0.12, 0, 'liso', MAD2);
  caja(3.85, 5.7, 0.71, 0.8, -0.12, 0, 'liso', MAD2);
  // recessed wooden entrance
  caja(5.85, 7.5, 0, 2.55, 0.84, 0.9, 'liso', MADERA);
  ventana('frente', 5.9, 6.4, 0.15, 2.45, 0.84, {vidrio: VID, marco: MAD2, nx: 2, ny: 6});
  caja(6.45, 7.4, 0.05, 2.4, 0.78, 0.84, 'liso', 0x3a221a);
  ventana('frente', 6.6, 7.25, 1.2, 2.25, 0.78, {vidrio: VID, marco: MAD2, nx: 2, ny: 3, saliente: 0.03});
  caja(7.2, 7.25, 0.9, 1.1, 0.72, 0.78, 'metal', 0xb09a5a);
  caja(5.8, 7.55, 0, 0.12, 0.1, 0.9, 'ladrillo', 0x7a4537);
  // garage door
  caja(7.85, 12.35, 0, 2.5, 0.82, 0.9, 'metal', 0x25272a);
  rejilla(7.9, 12.3, 1.35, 2.4, 4, 1, (a0, a1, y0, y1) => {
    ventana('frente', a0, a1, y0, y1, 0.82, {vidrio: 0x343c42, marco: NEGRO, nx: 3, ny: 1, saliente: 0.04});
  }, {margenX: 0.04, margenY: 0.02});
  for (let i = 0; i <= 22; i++) {
    const x = 7.9 + i * 0.198;
    caja(x - 0.015, x + 0.015, 0.05, 1.33, 0.78, 0.82, 'metal', 0x3a3d40);
  }

  // ---------- front garden wall and fence ----------
  caja(0, 13, 0, 0.06, -1.45, 0, 'concreto', 0x9b958b);
  caja(5.8, 12.4, 0, 0.05, 0, 0.9, 'concreto', 0x8c4a3c);
  caja(0.05, 7.7, 0, 0.5, -1.45, -1.23, 'ladrillo', 0x87483a);
  caja(0.05, 7.7, 0.5, 0.56, -1.47, -1.21, 'ladrillo', 0x6d3a2f);
  baranda('frente', 0.1, 7.7, 0.56, -1.34, {alto: 1.35, color: NEGRO, cada: 0.16});
  baranda('frente', 7.75, 12.9, 0.06, -1.34, {alto: 1.85, color: NEGRO, cada: 0.16});
  caja(7.75, 12.9, 0.1, 0.18, -1.36, -1.32, 'metal', NEGRO);
  const postes = [0.12, 2.6, 5.2, 7.72, 10.3, 12.88];
  for (let i = 0; i < postes.length; i++) {
    const x = postes[i];
    caja(x - 0.05, x + 0.05, 0, 2.05, -1.39, -1.29, 'metal', NEGRO);
    caja(x - 0.08, x + 0.08, 2.05, 2.16, -1.42, -1.26, 'metal', NEGRO);
  }

  // ---------- hipped tile roof ----------
  const YE = 8.7, YR = 13.6, ZF = -0.7, ZR0 = 5.1, ZR1 = 5.3, ZT = 11.1, H = 3.0;
  const K = (YR - YE) / (ZR0 - ZF);
  const zTecho = (y) => ZF + (y - YE) / K;
  cuad([0, YE, ZF], [13, YE, ZF], [13 - H, YR, ZR0], [H, YR, ZR0], 'liso', TEJA);
  cuad([13, YE, ZT], [0, YE, ZT], [H, YR, ZR1], [13 - H, YR, ZR1], 'liso', TEJA);
  cuad([0, YE, ZT], [0, YE, ZF], [H, YR, ZR0], [H, YR, ZR1], 'liso', TEJA);
  cuad([13, YE, ZF], [13, YE, ZT], [13 - H, YR, ZR1], [13 - H, YR, ZR0], 'liso', TEJA);
  caja(H, 13 - H, YR - 0.12, YR + 0.07, ZR0 - 0.02, ZR1 + 0.02, 'liso', TEJA2);
  // tile courses
  const tonos = [TEJA2, TEJA3, 0x9a6143];
  for (let i = 0; i < 54; i++) {
    const x = 0.12 + i * 0.238, w = 0.1;
    const t = Math.min(1, x / H, (13 - x - w) / H);
    if (t < 0.03) continue;
    const y = YE + (YR - YE) * t, c = tonos[(i * 7 + (i % 4)) % 3];
    const zf = ZF + (ZR0 - ZF) * t, zb = ZT - (ZT - ZR1) * t;
    cuad([x, YE + 0.04, ZF], [x + w, YE + 0.04, ZF], [x + w, y + 0.04, zf], [x, y + 0.04, zf], 'liso', c);
    cuad([x, YE + 0.04, ZT], [x + w, YE + 0.04, ZT], [x + w, y + 0.04, zb], [x, y + 0.04, zb], 'liso', c);
    caja(x, x + w + 0.03, YE - 0.02, YE + 0.08, ZF - 0.08, ZF + 0.05, 'liso', TEJA2);
  }
  for (let i = 0; i < 48; i++) {
    const z = ZF + 0.12 + i * 0.242, w = 0.1;
    const t = Math.min(1, (z - ZF) / (ZR0 - ZF), (ZT - z - w) / (ZT - ZR1));
    if (t < 0.03) continue;
    const y = YE + (YR - YE) * t + 0.04, c = tonos[(i * 5 + (i % 4)) % 3];
    cuad([0, YE + 0.04, z], [0, YE + 0.04, z + w], [H * t, y, z + w], [H * t, y, z], 'liso', c);
    cuad([13, YE + 0.04, z], [13, YE + 0.04, z + w], [13 - H * t, y, z + w], [13 - H * t, y, z], 'liso', c);
  }

  // ---------- large lower dormers ----------
  function buhardaGrande(a0, a1) {
    const zf = 0.2, yt = 10.65, ya = 11.3, za = zTecho(ya), ze = -0.12;
    caja(a0, a1, 9.2, yt, zf, 2.2, 'liso', MADERA);
    ventana('frente', a0 + 0.08, a0 + 0.48, 9.5, 10.55, zf, {vidrio: VID, marco: MAD2, grosor: 0.05, nx: 2, ny: 4});
    ventana('frente', a0 + 0.48, a1 - 0.48, 9.5, 10.55, zf, {vidrio: 0x6b7880, marco: MAD2, grosor: 0.06, nx: 4, ny: 1});
    ventana('frente', a1 - 0.48, a1 - 0.08, 9.5, 10.55, zf, {vidrio: VID, marco: MAD2, grosor: 0.05, nx: 2, ny: 4});
    const b0 = a0 - 0.2, b1 = a1 + 0.2;
    inclinado(b0, b1, yt + 0.06, ze, ya, za, 'liso', TEJA);
    caja(b0, b1, yt - 0.04, yt + 0.05, ze, zf + 0.05, 'liso', TEJAOSC);
    const lados = [a0, a1];
    for (let k = 0; k < 2; k++) {
      const x = lados[k];
      cuad([x, yt, zf], [x, yt + 0.12, zf], [x, ya, za], [x, yt, 1.8], 'liso', MADERA);
    }
    const n = 16, paso = (b1 - b0 - 0.1) / (n - 1);
    for (let i = 0; i < n; i++) {
      const x = b0 + i * paso;
      inclinado(x, x + 0.1, yt + 0.1, ze, ya + 0.04, za, 'liso', tonos[(i * 2 + (i % 5)) % 3]);
      caja(x, x + 0.1, yt + 0.02, yt + 0.11, ze - 0.05, ze + 0.05, 'liso', TEJA2);
    }
  }
  buhardaGrande(2.3, 5.5);
  buhardaGrande(7.3, 10.5);

  // ---------- small upper dormers ----------
  function buhardaChica(a0, a1) {
    const zf = 2.2, yt = 12.25, yr = 12.75, m = (a0 + a1) / 2;
    const b0 = a0 - 0.22, b1 = a1 + 0.22, ze = 1.95, zp = 2.6;
    const zB = zTecho(yt), zC = zTecho(yr);
    caja(a0, a1, 10.95, yt, zf, 3.6, 'liso', MADERA);
    ventana('frente', a0 + 0.05, a0 + 0.35, 11.3, 12.17, zf, {vidrio: VID, marco: MAD2, grosor: 0.05, nx: 2, ny: 4});
    ventana('frente', a0 + 0.35, a1 - 0.35, 11.3, 12.17, zf, {vidrio: 0x74828a, marco: MAD2, grosor: 0.05, nx: 2, ny: 1});
    ventana('frente', a1 - 0.35, a1 - 0.05, 11.3, 12.17, zf, {vidrio: VID, marco: MAD2, grosor: 0.05, nx: 2, ny: 4});
    caja(b0, b1, yt - 0.06, yt + 0.02, ze, zB, 'liso', TEJAOSC);
    cuad([b0, yt, ze], [b1, yt, ze], [m + 0.05, yr, zp], [m - 0.05, yr, zp], 'liso', TEJA2);
    cuad([b0, yt, ze], [m - 0.05, yr, zp], [m - 0.05, yr, zC], [b0, yt, zB], 'liso', TEJA);
    cuad([b1, yt, ze], [m + 0.05, yr, zp], [m + 0.05, yr, zC], [b1, yt, zB], 'liso', TEJA);
    caja(m - 0.07, m + 0.07, yr - 0.06, yr + 0.05, zp - 0.05, zC + 0.05, 'liso', TEJA2);
  }
  buhardaChica(2.65, 4.15);
  buhardaChica(7.75, 9.25);

  // ---------- brick chimney ----------
  caja(5.85, 6.95, 9.8, 14.25, 1.5, 2.4, 'ladrillo', 0x74402f);
  caja(5.78, 7.02, 14.25, 14.38, 1.43, 2.47, 'ladrillo', 0x6a392b);
  caja(5.7, 7.1, 14.38, 14.52, 1.35, 2.55, 'ladrillo', 0x5e3327);
  caja(5.95, 6.85, 14.52, 14.6, 1.6, 2.3, 'concreto', 0x4a3a33);

  // ---------- blue water tanks behind the ridge ----------
  function tanque(cx, cz, r, y0, y1) {
    const P = [];
    for (let i = 0; i < 8; i++) {
      const a = Math.PI / 8 + i * Math.PI / 4;
      P.push([cx + Math.cos(a) * r, cz + Math.sin(a) * r]);
    }
    for (let i = 0; i < 8; i++) {
      const a = P[i], b = P[(i + 1) % 8];
      cuad([a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]], 'liso', 0x2f6f9c);
    }
    const q = (i) => [P[i][0], y1, P[i][1]];
    cuad(q(0), q(1), q(2), q(3), 'liso', 0x3b82b0);
    cuad(q(0), q(3), q(4), q(7), 'liso', 0x3b82b0);
    cuad(q(4), q(5), q(6), q(7), 'liso', 0x3b82b0);
  }
  tanque(3.7, 6.1, 0.55, 12.2, 14.1);
  tanque(5.0, 6.1, 0.55, 12.2, 14.1);

  // ---------- rear facade ----------
  rejilla(0.8, 12.2, 6.35, 7.75, 4, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: VID, marco: MADERA, nx: 3, ny: 1});
  }, {margenX: 0.5, margenY: 0.02});
  rejilla(0.8, 12.2, 0, 5.2, 4, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 16.7, {vidrio: VID, marco: MADERA, nx: 3, ny: 1});
  }, {margenX: 0.5, margenY: 0.6});
}
