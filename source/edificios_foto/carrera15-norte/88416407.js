export const medidas = { ancho: 17.0, fondo: 32.2, alto: 24.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const X0 = 0.08, X1 = 16.92, W = (X1 - X0) / 5;
  const YB = 4.5, YT = 22.0, YR = 21.4;      // soffit, parapet top, roof slab
  const ZG = 0.4, ZM = 24, ZL = 31.8;        // ground wall, main body back, low rear volume
  const ZP = -0.5, ZR = -0.05, RET = 0.3;    // sawtooth: projecting / recessed depth, return width
  const PARED = 0xb9b3a9, LADO = 0xc3beb4, JUNTA = 0x8d877e, BLANCO = 0xe4e2dc;
  const NEGRO = 0x282727, MADERA = 0x6b4035, MADOSC = 0x35201c;
  const V1 = 0xa9b4b9, V2 = 0x8999a5, V3 = 0xbcc4c6, VBAJO = 0xd0d5d3, VLOCAL = 0x2c3a3d;

  // ---------- main volumes ----------
  caja(X0, X1, 0, YB, ZG, ZM, 'liso', BLANCO);
  caja(X0, X1, YB, YR, 0, ZM, 'concreto', LADO);
  caja(X0, X1, 0, YB, ZM, ZL, 'concreto', LADO);
  techo(X0, X1, 0.2, ZM - 0.2, YR + 0.02, 'concreto', 0x8f8c86);
  techo(X0, X1, ZM, ZL, YB + 0.02, 'concreto', 0x8f8c86);
  // parapets
  caja(X0, X1, YR, YT, 0, 0.2, 'concreto', PARED);
  caja(X0, X1, YR, YT, ZM - 0.2, ZM, 'concreto', LADO);
  caja(X0, X0 + 0.2, YR, YT, 0.2, ZM - 0.2, 'concreto', LADO);
  caja(X1 - 0.2, X1, YR, YT, 0.2, ZM - 0.2, 'concreto', LADO);
  caja(X0, X1, YB, YB + 0.5, ZL - 0.2, ZL, 'concreto', LADO);
  caja(X0, X0 + 0.2, YB, YB + 0.5, ZM, ZL - 0.2, 'concreto', LADO);
  caja(X1 - 0.2, X1, YB, YB + 0.5, ZM, ZL - 0.2, 'concreto', LADO);

  // ---------- sawtooth facade ----------
  const muro = (A, B, ya, yb, mat, col) =>
    cuad([A[0], ya, A[1]], [B[0], ya, B[1]], [B[0], yb, B[1]], [A[0], yb, A[1]], mat, col);
  const tapa = (A, B, C, D, y, mat, col) =>
    cuad([A[0], y, A[1]], [B[0], y, B[1]], [C[0], y, C[1]], [D[0], y, D[1]], mat, col);
  const mezcla = (A, B, t) => [A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t];

  const juntas = [5.3];
  for (let k = 0; k < 6; k++) juntas.push(5.75 + 2.75 * k + 1.7 + 0.45);

  for (let i = 0; i < 5; i++) {
    const xl = X0 + i * W, xr = xl + W;
    const xs = i === 0 ? xl : xl + RET;
    const zAt = x => ZP + (ZR - ZP) * (x - xs) / (xr - xs);
    const P = (x, off) => [x, zAt(x) - off];

    muro([xs, ZP], [xr, ZR], YB, YT, 'concreto', PARED);
    tapa([xs, ZP], [xr, ZR], [xr, 0], [xs, 0], YB, 'liso', BLANCO);
    tapa([xs, ZP], [xr, ZR], [xr, 0], [xs, 0], YT, 'concreto', PARED);
    if (i > 0) {
      muro([xl, ZR], [xs, ZP], YB, YT, 'concreto', 0xc4beb4);
      tapa([xl, ZR], [xs, ZP], [xs, 0], [xl, 0], YB, 'liso', BLANCO);
      tapa([xl, ZR], [xs, ZP], [xs, 0], [xl, 0], YT, 'concreto', PARED);
    } else {
      muro([xl, 0], [xl, ZP], YB, YT, 'concreto', LADO);
    }
    if (i === 4) muro([xr, ZR], [xr, 0], YB, YT, 'concreto', LADO);

    for (const y of juntas) {
      muro(P(xs, 0.012), P(xr, 0.012), y, y + 0.035, 'liso', JUNTA);
      if (i > 0) muro([xl - 0.01, ZR - 0.008], [xs - 0.01, ZP - 0.008], y, y + 0.035, 'liso', JUNTA);
    }

    for (let k = 0; k < 6; k++) {
      const sill = 5.75 + 2.75 * k, top = sill + 1.7;
      const grande = k > 0 && (k + i) % 2 === 0;
      const vid = [V1, V3, V2][(i * 2 + k) % 3];
      if (!grande) {
        // small window with a narrow sash on the right
        const a = xl + 0.8, b = xl + 2.58, g = 0.08, o = 0.07;
        muro(P(a, 0.02), P(b, 0.02), sill, top, 'vidrio', vid);
        muro(P(a, o), P(b, o), sill, sill + g, 'metal', NEGRO);
        muro(P(a, o), P(b, o), top - g, top, 'metal', NEGRO);
        muro(P(a, o), P(a + g, o), sill + g, top - g, 'metal', NEGRO);
        muro(P(b - g, o), P(b, o), sill + g, top - g, 'metal', NEGRO);
        const m = a + (b - a) * 0.76;
        muro(P(m, o), P(m + 0.09, o), sill + g, top - g, 'metal', NEGRO);
        tapa(P(a, 0), P(b, 0), P(b, o), P(a, o), sill, 'metal', NEGRO);
        tapa(P(a, 0), P(b, 0), P(b, o), P(a, o), top, 'metal', NEGRO);
        muro(P(a, 0), P(a, o), sill, top, 'metal', NEGRO);
        muro(P(b, 0), P(b, o), sill, top, 'metal', NEGRO);
      } else {
        // large projecting window, wrapping round the fold
        const y0 = sill - 0.35, y1 = top + 0.05, yr = y0 + 0.36, g = 0.07;
        const a = i === 0 ? xl + 0.8 : xs - 0.03;
        const b = i === 0 ? xl + 2.95 : xs + 2.55;
        const o = 0.1, og = 0.07;
        muro(P(a, og), P(b, og), yr, y1, 'vidrio', vid);
        muro(P(a, og), P(b, og), y0, yr, 'vidrio', VBAJO);
        muro(P(a, o), P(b, o), y0, y0 + g, 'metal', NEGRO);
        muro(P(a, o), P(b, o), yr, yr + 0.06, 'metal', NEGRO);
        muro(P(a, o), P(b, o), y1 - g, y1, 'metal', NEGRO);
        muro(P(a, o), P(a + g, o), y0, y1, 'metal', NEGRO);
        muro(P(b - g, o), P(b, o), y0, y1, 'metal', NEGRO);
        const m = a + (b - a) * 0.83;
        muro(P(m, o), P(m + 0.07, o), yr, y1, 'metal', NEGRO);
        tapa(P(a, 0), P(b, 0), P(b, o), P(a, o), y0, 'metal', NEGRO);
        tapa(P(a, 0), P(b, 0), P(b, o), P(a, o), y1, 'metal', NEGRO);
        muro(P(b, 0), P(b, o), y0, y1, 'metal', NEGRO);
        if (i === 0) {
          muro(P(a, 0), P(a, o), y0, y1, 'metal', NEGRO);
        } else {
          const A = [xl + 0.03, -0.22], C = P(a, o), R = [xl + 0.09, -0.185], F = [xs, ZP];
          muro(A, C, yr, y1, 'vidrio', vid);
          muro(A, C, y0, yr, 'vidrio', VBAJO);
          const A2 = [A[0] - 0.015, A[1] - 0.01], C2 = [C[0] - 0.015, C[1] - 0.01];
          muro(A2, C2, y0, y0 + g, 'metal', NEGRO);
          muro(A2, C2, yr, yr + 0.06, 'metal', NEGRO);
          muro(A2, C2, y1 - g, y1, 'metal', NEGRO);
          muro(A2, mezcla(A2, C2, 0.16), y0, y1, 'metal', NEGRO);
          muro(mezcla(A2, C2, 0.86), C2, y0, y1, 'metal', NEGRO);
          muro(R, A2, y0, y1, 'metal', NEGRO);
          tapa(R, F, C2, A2, y0, 'metal', NEGRO);
          tapa(R, F, C2, A2, y1, 'metal', NEGRO);
        }
      }
    }
  }

  // ---------- lettering made of strokes ----------
  const T = 0.16;
  const caja4 = [[0, 0, T, 1], [0.54, 0, 0.7, 1], [T, 0.84, 0.54, 1], [T, 0, 0.54, T]];
  const letras = {
    T: [[0, 0.84, 0.7, 1], [0.27, 0, 0.43, 0.84]],
    H: [[0, 0, T, 1], [0.54, 0, 0.7, 1], [T, 0.42, 0.54, 0.58]],
    E: [[0, 0, T, 1], [T, 0.84, 0.65, 1], [T, 0.42, 0.6, 0.58], [T, 0, 0.65, T]],
    D: [[0, 0, T, 1], [T, 0.84, 0.58, 1], [T, 0, 0.58, T], [0.54, 0.1, 0.7, 0.9]],
    '0': caja4,
    '1': [[0.3, 0, 0.46, 1], [0.1, 0.8, 0.3, 0.95]],
    '2': [[0, 0.84, 0.7, 1], [0.54, 0.58, 0.7, 0.84], [0, 0.42, 0.7, 0.58], [0, T, T, 0.42], [0, 0, 0.7, T]]
  };
  const escribir = (texto, alto, pt, col) => {
    let u = 0;
    for (const c of texto) {
      if (c === 'O') {
        for (let n = 0; n < 10; n++) {
          const t0 = n * Math.PI / 5, t1 = (n + 1) * Math.PI / 5;
          const q = (t, r) => pt((u + 0.38 + 0.43 * r * Math.cos(t)) * alto, (0.5 + 0.5 * r * Math.sin(t)) * alto);
          cuad(q(t0, 1), q(t1, 1), q(t1, 0.66), q(t0, 0.66), 'liso', col);
        }
      } else if (letras[c]) {
        for (const r of letras[c]) {
          cuad(pt((u + r[0]) * alto, r[1] * alto), pt((u + r[2]) * alto, r[1] * alto),
               pt((u + r[2]) * alto, r[3] * alto), pt((u + r[0]) * alto, r[3] * alto), 'liso', col);
        }
      }
      u += 0.83;
    }
  };

  // ---------- ground floor: Varietale shopfront ----------
  const mz = { vidrio: VLOCAL, marco: NEGRO, grosor: 0.08, saliente: 0.08 };
  const cortes = [0.35, 2.25, 5.0, 6.65, 8.75];
  for (let n = 0; n < 4; n++) {
    ventana('frente', cortes[n], cortes[n + 1], 2.8, 4.25, ZG, mz);
    ventana('frente', cortes[n], cortes[n + 1], 0.05, 2.8, ZG, { ...mz, nx: n === 1 || n === 3 ? 2 : 1 });
    pano('frente', cortes[n] + 0.1, cortes[n + 1] - 0.1, 1.18, 1.32, ZG - 0.05, 'liso', 0x9eaaa9);
  }
  caja(0.35, 8.75, 0, 0.08, ZG - 0.1, ZG, 'metal', NEGRO);
  aviso('frente', 2.35, 4.9, 3.3, 3.85, ZG - 0.1, 'VARIETALE', { fondo: 0x241d1a, tinta: 0xffa45c });
  aviso('frente', 7.1, 8.45, 3.05, 3.35, ZG - 0.1, 'CRA. 15 Nº 102-27', { fondo: 0x263235, tinta: 0xf0f0ec });
  // door pulls
  caja(7.58, 7.62, 0.9, 2.0, ZG - 0.12, ZG, 'metal', 0xb8b8b4);
  caja(7.78, 7.82, 0.9, 2.0, ZG - 0.12, ZG, 'metal', 0xb8b8b4);

  // residential entrance
  const ent = [9.05, 10.3, 11.65];
  for (let n = 0; n < 2; n++) {
    ventana('frente', ent[n], ent[n + 1], 2.8, 4.25, ZG, { ...mz, vidrio: 0x3b4543, nx: 2 });
    ventana('frente', ent[n], ent[n + 1], 0.05, 2.8, ZG, { ...mz, vidrio: 0x46504d, nx: n === 0 ? 2 : 1 });
    pano('frente', ent[n] + 0.1, ent[n + 1] - 0.1, 1.18, 1.32, ZG - 0.05, 'liso', 0x9eaaa9);
  }
  caja(10.42, 10.46, 0.9, 2.0, ZG - 0.12, ZG, 'metal', 0xb8b8b4);
  // brass fire connection on the white pier
  caja(8.8, 9.0, 0.72, 0.92, ZG - 0.18, ZG, 'metal', 0xa98a4e);
  // meter box
  caja(11.7, 12.75, 0, 0.98, ZG - 0.35, ZG, 'concreto', 0xa39d92);
  ventana('frente', 11.95, 12.6, 0.15, 0.82, ZG - 0.35, { vidrio: 0x2a2d2e, marco: NEGRO, grosor: 0.05, saliente: 0.03, nx: 3 });

  // timber slat front
  pano('frente', 12.35, X1, 0, 4.42, ZG - 0.02, 'liso', MADOSC);
  for (let n = 0; n < 30; n++) {
    const x = 12.36 + n * 0.152;
    caja(x, x + 0.085, 0, 4.42, ZG - 0.1, ZG, 'liso', n % 3 === 1 ? 0x75483b : MADERA);
  }
  pano('frente', 14.86, 14.9, 0, 3.0, ZG - 0.105, 'liso', MADOSC);
  pano('frente', 13.4, 14.88, 2.42, 2.46, ZG - 0.105, 'liso', MADOSC);

  // THEHOOD | 102 sign
  const LET = 0xd9dcdd, zs = ZG - 0.14;
  escribir('THEHOOD', 0.48, (u, v) => [12.55 + u, 3.6 + v, zs], LET);
  pano('frente', 15.41, 15.45, 3.3, 4.15, zs, 'liso', LET);
  escribir('102', 0.5, (u, v) => [15.58 + u, 3.52 + v, zs], LET);
  aviso('frente', 12.9, 15.0, 3.26, 3.48, ZG - 0.12, 'Coliving & Coworking', { fondo: MADERA, tinta: 0xdedede });

  // ---------- left side: joints, small windows, banner ----------
  for (const y of juntas) {
    pano('izq', 0, ZM, y, y + 0.035, X0 - 0.01, 'liso', JUNTA);
    pano('der', 0, ZM, y, y + 0.035, X1 + 0.01, 'liso', JUNTA);
  }
  for (let k = 0; k < 6; k++) {
    const y = 5.95 + 2.75 * k;
    for (const z of [14.5, 19]) {
      ventana('izq', z, z + 1.1, y, y + 1.2, X0, { vidrio: V2, marco: NEGRO, grosor: 0.06, saliente: 0.05 });
    }
  }
  pano('izq', 0.9, 2.2, 15.2, 21.3, X0 - 0.03, 'liso', 0x3c4390);
  pano('izq', 0.9, 2.2, 14.2, 15.2, X0 - 0.03, 'liso', 0x55b3ac);
  escribir('THEHOOD 102', 0.6, (u, v) => [X0 - 0.05, 15.5 + u, 1.25 + v], 0xf2f3f6);

  // ---------- back ----------
  rejilla(X0, X1, 5.3, 21.8, 5, 6, (a0, a1, y0, y1, i, j) => {
    ventana('fondo', a0 + 0.75, a1 - 0.75, y0 + 0.45, y0 + 2.1, ZM, { vidrio: (i + j) % 2 ? V1 : V2, marco: NEGRO, nx: 2 });
  });
  for (const y of juntas) pano('fondo', X0, X1, y, y + 0.035, ZM + 0.01, 'liso', JUNTA);
  ventana('fondo', 2, 5, 1, 3, ZL, { vidrio: V2, marco: NEGRO, nx: 3 });
  ventana('fondo', 7, 10, 1, 3, ZL, { vidrio: V2, marco: NEGRO, nx: 3 });
  ventana('fondo', 12.5, 14, 0.05, 2.4, ZL, { vidrio: VLOCAL, marco: NEGRO });

  // ---------- roof ----------
  baranda('frente', X0 + 0.2, X1 - 0.2, YT, 0.12, { alto: 0.5, color: 0x55585a, cada: 0.6 });
  caja(6.2, 10.8, YR, 24.1, 9, 14.5, 'concreto', LADO);
  caja(6.1, 10.9, 24.1, 24.25, 8.9, 14.6, 'concreto', 0x9a958c);
  ventana('frente', 6.8, 7.8, YR + 0.05, YR + 2.1, 9, { vidrio: 0x59636a, marco: NEGRO });
  ventana('frente', 8.6, 10.2, YR + 1.0, YR + 2.0, 9, { vidrio: V2, marco: NEGRO, nx: 2 });
  caja(12, 13.6, YR, YR + 1.3, 16, 17.6, 'metal', 0x9da1a2);
  caja(3, 4.4, YR, YR + 1.1, 17, 18.6, 'metal', 0x9da1a2);
}
