export const medidas = { ancho: 22.1, fondo: 33.4, alto: 33.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BRICK = 0xb0714d, BRICK2 = 0xa36544, NEGRO = 0x1d1e21, NEGRO2 = 0x292b2f;
  const GRIS = 0x47474d, BLANCO = 0xc3d2d2, VID = 0x6f8791, VOSC = 0x2c363c;
  const PIZARRA = 0x4b515a, TECHO = 0x77736d, METAL = 0xb9bbbd;
  const X0 = 4.15, X1 = 17.95, Z0 = 0.1, ZB = 24;
  const YS = 4.0, YP = 5.6, H = 3.1, N = 8, YT = YP + H * N, YR = 31.4, YC = 32.3;

  // ---------- main volumes ----------
  caja(X0, X1, 0, YS, 1.9, ZB, 'liso', NEGRO);
  caja(X0, X1, YS, YR, Z0, ZB, 'ladrillo', BRICK);
  // black soffit under the overhang
  caja(X0 + 0.05, X1 - 0.05, YS - 0.12, YS, Z0 + 0.05, 1.95, 'liso', NEGRO);
  // parapets and roof
  caja(X0, X1, YR, YC, Z0, Z0 + 0.3, 'ladrillo', BRICK);
  caja(X0, X1, YR, YC, ZB - 0.3, ZB, 'ladrillo', BRICK);
  caja(X0, X0 + 0.3, YR, YC, Z0 + 0.3, ZB - 0.3, 'ladrillo', BRICK);
  caja(X1 - 0.3, X1, YR, YC, Z0 + 0.3, ZB - 0.3, 'ladrillo', BRICK);
  techo(X0 + 0.3, X1 - 0.3, Z0 + 0.3, ZB - 0.3, YR + 0.02, 'concreto', TECHO);
  caja(8, 14.5, YR, 33.4, 11, 17, 'liso', PIZARRA);
  caja(6, 7.6, YR, 32.6, 18, 20, 'metal', 0x9a9d9f);
  caja(9, 11, YR, 32.5, 19, 21, 'metal', 0x9a9d9f);

  // ---------- main facade: framed curtain wall ----------
  const A0 = 4.9, A1 = 16.8;
  caja(A0, A1, YP, YT, 0, Z0 + 0.05, 'liso', NEGRO);
  const filaA = [[0, 1.75, 2], [1.75, 3.4, 0], [3.4, 4.35, 1], [4.35, 5.5, 0], [5.5, 7.7, 2], [7.7, 9.0, 0], [9.0, 10.25, 1], [10.25, 11.9, 0]];
  const filaB = [[0, 0.85, 1], [0.85, 2.7, 0], [2.7, 4.6, 2], [4.6, 5.6, 0], [5.6, 6.65, 1], [6.65, 9.35, 0], [9.35, 11.9, 2]];
  for (let f = 0; f < N; f++) {
    const y0 = YP + f * H, y1 = y0 + H;
    const fila = f % 2 === 0 ? filaA : filaB;
    for (const [a, b, t] of fila) {
      const xa = A0 + a, xb = A0 + b;
      if (t === 0) {
        const n = b - a > 1.5 ? 2 : 1, w = (xb - xa) / n;
        for (let k = 0; k < n; k++)
          pano('frente', xa + k * w + 0.015, xa + (k + 1) * w - 0.015, y0 + 0.08, y1 - 0.08, -0.03, 'vidrio', BLANCO);
      } else {
        ventana('frente', xa + 0.03, xb - 0.03, y0 + 0.1, y0 + 2.4, -0.01, { vidrio: VID, marco: NEGRO, grosor: 0.08, saliente: 0.07, nx: t, ny: 1 });
        pano('frente', xa + 0.02, xb - 0.02, y0 + 2.42, y1 - 0.07, -0.03, 'liso', GRIS);
      }
    }
    if (f > 0) caja(A0, A1, y0 - 0.08, y0 + 0.08, -0.1, 0.05, 'metal', NEGRO);
  }
  caja(A0 - 0.12, A0 + 0.04, YP - 0.12, YT + 0.12, -0.18, Z0 + 0.05, 'metal', NEGRO);
  caja(A1 - 0.04, A1 + 0.12, YP - 0.12, YT + 0.12, -0.18, Z0 + 0.05, 'metal', NEGRO);
  caja(A0, A1, YP - 0.12, YP + 0.06, -0.18, Z0 + 0.05, 'metal', NEGRO);
  caja(A0, A1, YT - 0.06, YT + 0.12, -0.18, Z0 + 0.05, 'metal', NEGRO);

  // ---------- signs ----------
  aviso('frente', 7.4, 14.9, 4.72, 5.44, 0.07, 'nH COLLECTION', { fondo: BRICK, tinta: 0xd6d6d4 });
  aviso('frente', 10.6, 14.9, 4.18, 4.62, 0.07, 'ROYAL TERRA 100', { fondo: BRICK, tinta: 0xd6d6d4 });
  aviso('frente', 11.2, 17.3, 31.1, 31.9, 0.07, 'nH COLLECTION HOTELS', { fondo: BRICK, tinta: 0x25252a });
  const disco = (cx, cy, r, z, col) => {
    const P = (k) => [cx + r * Math.cos(k * Math.PI / 6), cy + r * Math.sin(k * Math.PI / 6), z];
    for (let k = 0; k < 12; k += 2) cuad([cx, cy, z], P(k), P(k + 1), P(k + 2), 'liso', col);
  };
  disco(6.55, 4.95, 0.5, 0.07, 0xb5463c);
  for (let k = -2; k <= 2; k++) {
    const h = 0.4 - Math.abs(k) * 0.08;
    pano('frente', 6.55 + k * 0.16 - 0.018, 6.55 + k * 0.16 + 0.018, 4.95 - h, 4.95 + h, 0.05, 'liso', BRICK);
  }
  pano('frente', 6.2, 6.9, 4.93, 4.97, 0.045, 'liso', BRICK);

  // ---------- recessed ground floor ----------
  const G = 1.9;
  for (let k = 0; k < 4; k++) {
    for (let j = 0; j < 3; j++)
      pano('frente', 4.2 + k * 1.1, 5.26 + k * 1.1, 0.06 + j * 1.28, 1.3 + j * 1.28, G - 0.02, 'liso', NEGRO2);
  }
  aviso('frente', 6.5, 8.2, 2.85, 3.5, G - 0.04, 'CALLE 100 19A-70', { fondo: NEGRO2, tinta: 0xb5b7b8 });
  disco(7.4, 2.35, 0.2, G - 0.04, 0xa9abab);
  aviso('frente', 6.8, 8.0, 1.75, 2.02, G - 0.04, 'ROYAL TERRA', { fondo: NEGRO2, tinta: 0xb5b7b8 });
  ventana('frente', 8.65, 11.0, 0.05, 3.7, G, { vidrio: VOSC, marco: NEGRO, nx: 3, ny: 1 });
  caja(11.0, 13.1, 0.05, 3.8, G - 0.25, G, 'liso', NEGRO2);
  pano('frente', 11.05, 12.06, 0.1, 3.75, G - 0.27, 'vidrio', BLANCO);
  pano('frente', 12.09, 13.05, 0.1, 3.75, G - 0.27, 'vidrio', BLANCO);
  disco(12.07, 2.3, 0.25, G - 0.3, 0x74797b);
  ventana('frente', 13.15, 16.4, 0.05, 3.7, G, { vidrio: VOSC, marco: NEGRO, nx: 3, ny: 1 });
  for (let j = 0; j < 3; j++) {
    pano('frente', 16.45, 17.9, 0.06 + j * 1.28, 1.3 + j * 1.28, G - 0.02, 'liso', NEGRO2);
  }

  // ---------- side curtain strips (right: seen; left: inferred) ----------
  const tiraA = [[0, 0.9, 0], [0.9, 2.1, 2], [2.1, 2.65, 0], [2.65, 3.6, 1]];
  const tiraB = [[0, 0.5, 0], [0.5, 1.35, 1], [1.35, 2.15, 0], [2.15, 3.6, 2]];
  const tira = (cara, z0) => {
    const der = cara === 'der', s = der ? 1 : -1, w = der ? X1 : X0;
    const bx = (d0, d1, y0, y1, za, zb, m, c) => caja(Math.min(w + s * d0, w + s * d1), Math.max(w + s * d0, w + s * d1), y0, y1, za, zb, m, c);
    bx(-0.05, 0.04, 4.3, YT, z0, z0 + 3.6, 'liso', NEGRO);
    for (let f = 0; f < N; f++) {
      const y0 = YP + f * H, y1 = y0 + H;
      for (const [a, b, t] of (f % 2 ? tiraB : tiraA)) {
        if (t === 0) pano(cara, z0 + a + 0.02, z0 + b - 0.02, y0 + 0.08, y1 - 0.08, w + s * 0.07, 'vidrio', BLANCO);
        else {
          ventana(cara, z0 + a + 0.03, z0 + b - 0.03, y0 + 0.1, y0 + 2.4, w + s * 0.05, { vidrio: VID, marco: NEGRO, nx: t, ny: 1 });
          pano(cara, z0 + a + 0.02, z0 + b - 0.02, y0 + 2.42, y1 - 0.08, w + s * 0.07, 'liso', GRIS);
        }
      }
      bx(-0.05, 0.14, y0 - 0.07, y0 + 0.07, z0, z0 + 3.6, 'metal', NEGRO);
    }
    pano(cara, z0 + 0.05, z0 + 3.55, 4.35, YP - 0.1, w + s * 0.07, 'vidrio', BLANCO);
    bx(-0.05, 0.2, 4.2, YT + 0.1, z0 - 0.14, z0 + 0.02, 'metal', NEGRO);
    bx(-0.05, 0.2, YT - 0.05, YT + 0.1, z0, z0 + 3.6, 'metal', NEGRO);
    bx(-0.05, 0.2, 4.2, YT + 0.1, z0 + 3.58, z0 + 3.72, 'metal', NEGRO);
  };
  tira('der', 6.3);
  tira('izq', 6.3);

  // ---------- right side: projecting slate-clad shaft ----------
  const SX = 19.5;
  caja(X1 - 0.1, SX, 0, 32.7, 10.1, 15.6, 'metal', NEGRO2);
  caja(X1 - 0.8, SX - 0.4, 32.7, 33.0, 10.5, 15.2, 'metal', NEGRO);
  caja(18.5, 18.7, 33.0, 33.6, 11, 11.2, 'metal', NEGRO);
  const tonos = [0x4b515a, 0x555c66, 0x444a52, 0x5e6670];
  for (let j = 0; j < 36; j++) {
    const y0 = 4.2 + j * 0.79;
    for (let k = 0; k < 4; k++) {
      const z = 10.13 + k * 1.36;
      pano('der', z, z + 1.34, y0, y0 + 0.77, SX + 0.02, 'metal', tonos[(j * 5 + k * 3 + ((j * k) % 3)) % 4]);
    }
  }
  // rear brick bay, black front cheek and vertical window strip
  const BX = 20.2;
  caja(X1 - 0.1, BX, 0, 31.4, 17.0, ZB, 'ladrillo', BRICK);
  caja(X1 - 0.1, SX - 0.6, 0, 31.4, 15.5, 17.05, 'liso', NEGRO);
  pano('frente', SX - 0.6, BX, 4, 31.4, 16.98, 'metal', NEGRO2);
  pano('frente', X1, SX - 0.55, 31.0, 31.4, 16.98, 'metal', NEGRO2);
  caja(BX - 0.05, BX + 0.06, 4.2, 31.0, 17.0, 19.4, 'metal', NEGRO);
  for (let f = 0; f < N; f++) {
    const y0 = YP + f * H;
    ventana('der', 17.9, 19.1, y0 + 0.3, y0 + 2.55, BX + 0.07, { vidrio: 0x9fb0b6, marco: NEGRO, nx: 1, ny: 1 });
  }

  // ---------- right low wing: restaurant, awning and terrace ----------
  caja(X1 - 0.05, 21.45, 0, 4.1, 2.7, 12.2, 'liso', NEGRO);
  ventana('frente', 18.35, 21.35, 0.5, 3.4, 2.7, { vidrio: VOSC, marco: NEGRO, nx: 3, ny: 1 });
  caja(18.0, 21.45, 3.95, 4.25, 1.3, 2.75, 'metal', NEGRO);
  inclinado(18.05, 21.4, 3.5, 1.25, 3.96, 2.65, 'liso', 0x8b8d8c);
  caja(18.05, 21.4, 3.42, 3.56, 1.2, 1.3, 'metal', 0xc6c6c2);
  for (const x of [18.05, 21.32]) caja(x, x + 0.08, 3.46, 3.98, 1.25, 2.72, 'metal', NEGRO);
  techo(18.0, 21.4, 2.8, 12.0, 4.12, 'concreto', TECHO);
  caja(18.1, 21.4, 4.1, 4.55, 2.8, 3.5, 'liso', NEGRO);
  caja(18.2, 21.3, 4.5, 5.0, 2.9, 3.4, 'liso', 0x4e6b2f);
  // brick pier and boundary wall with dark screen
  caja(21.4, 21.9, 0, 4.7, 1.3, 2.3, 'ladrillo', BRICK2);
  caja(21.4, 21.9, 0, 4.1, 2.3, 12.2, 'ladrillo', BRICK2);
  baranda('der', 2.4, 12.0, 4.1, 21.7, { alto: 1.7, color: NEGRO, cada: 0.3 });
  // two-storey black annex behind the terrace
  caja(X1 - 0.05, 21.85, 0, 7.4, 12.1, 17.1, 'liso', NEGRO);
  caja(BX - 0.05, 21.85, 0, 7.4, 17.05, ZB + 0.05, 'liso', NEGRO);
  techo(SX + 0.05, 21.8, 12.15, 16.95, 7.42, 'concreto', TECHO);
  ventana('frente', 19.75, 21.6, 4.6, 6.6, 12.1, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });
  for (let k = 0; k < 3; k++)
    ventana('der', 13 + k * 3.5, 15 + k * 3.5, 4.6, 6.6, 21.85, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });

  // ---------- left low brick wing ----------
  caja(0.1, X0 + 0.05, 0, 3.7, 2.2, ZB, 'ladrillo', BRICK2);
  caja(0.1, X0, 3.7, 3.85, 2.2, ZB, 'concreto', 0x8d8378);
  ventana('frente', 1.1, 3.2, 1.0, 2.9, 2.2, { vidrio: VOSC, marco: NEGRO, nx: 2, ny: 1 });

  // ---------- low rear block ----------
  caja(0.1, 21.8, 0, 7.2, ZB - 0.05, 33.2, 'ladrillo', BRICK2);
  techo(0.4, 21.5, ZB + 0.1, 32.9, 7.22, 'concreto', TECHO);
  caja(0.1, 21.8, 7.2, 7.7, 32.95, 33.2, 'ladrillo', BRICK2);
  caja(0.1, 0.35, 7.2, 7.7, ZB, 32.95, 'ladrillo', BRICK2);
  caja(21.55, 21.8, 7.2, 7.7, ZB, 32.95, 'ladrillo', BRICK2);
  rejilla(1, 21, 0.8, 7.0, 6, 2, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0, y1, 33.2, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });
  }, { margenX: 0.7, margenY: 0.6 });

  // ---------- inferred rear and left tower windows ----------
  for (let f = 1; f < N; f++) {
    const y0 = YP + f * H;
    for (let k = 0; k < 4; k++) {
      const x = 5.2 + k * 3.2 + (f % 2) * 0.5;
      ventana('fondo', x, x + 1.7, y0 + 0.3, y0 + 2.4, ZB, { vidrio: VID, marco: NEGRO, nx: 2, ny: 1 });
    }
  }
  for (let f = 0; f < N; f++) {
    const y0 = YP + f * H;
    ventana('izq', 13.5, 14.7, y0 + 0.3, y0 + 2.4, X0, { vidrio: VID, marco: NEGRO, nx: 1, ny: 1 });
    ventana('izq', 18.3, 19.5, y0 + 0.3, y0 + 2.4, X0, { vidrio: VID, marco: NEGRO, nx: 1, ny: 1 });
  }
}
