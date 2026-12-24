export const medidas = { ancho: 52.1, fondo: 50.9, alto: 51.3 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xa9604a, BR2 = 0x9c5641, BR3 = 0x8f4d3a, GRIS = 0x85827c;
  const MARCO = 0x3a2c25, OSC = 0x2b3138, CLARO = 0xbcc6cc, MEDIO = 0x4b5963;
  const Y0 = 5.7, SILL = 7.1, PISO = 3.45, H = 2.2, TOP = 48.1, ROOF = 47.4, ALTO = 51.3;
  const R = 0.45, PL = 1.5;
  const XA = 6.8, XB = 10.3, XC = 13.9, XD = 44, ZF = 27;

  const vid = (i, j) => {
    const k = (i * 7 + j * 5 + i * j) % 11;
    return k < 2 ? CLARO : (k < 5 ? MEDIO : OSC);
  };

  // box measured inwards from a facade plane
  const B = (cara, a0, a1, y0, y1, p, d0, d1, col) => {
    if (cara === 'frente') caja(a0, a1, y0, y1, p + d0, p + d1, 'ladrillo', col);
    else if (cara === 'izq') caja(p + d0, p + d1, y0, y1, a0, a1, 'ladrillo', col);
    else caja(p - d1, p - d0, y0, y1, a0, a1, 'ladrillo', col);
  };

  // brick grid with stepped reveals and recessed windows
  const reticula = (cara, a0, a1, p, n, filas, yTop, w, L) => {
    const bay = (a1 - a0) / n;
    const cols = [BR, BR2, BR3];
    for (let k = 0; k < L; k++) {
      const d = R * k / L;
      const extra = L - 1 - k;
      const half = w / 2 + extra * 0.15;
      const m = bay / 2 - half;
      for (let i = 0; i <= n; i++) {
        const c = a0 + i * bay;
        B(cara, Math.max(a0, c - m), Math.min(a1, c + m), Y0, yTop, p, d, R, cols[k]);
      }
      const alto0 = H + (L - 1) * 0.17;
      const altoK = H + extra * 0.17;
      if (k === 0) {
        for (let j = 0; j <= filas; j++) {
          const b = j === 0 ? Y0 : SILL + (j - 1) * PISO + alto0;
          const t = j === filas ? yTop : SILL + j * PISO;
          B(cara, a0 + 0.1, a1 - 0.1, b, t - (j === filas ? 0.01 : 0), p, 0.01, R, BR);
        }
      } else {
        for (let j = 0; j < filas; j++) {
          const s = SILL + j * PISO;
          B(cara, a0 + 0.1, a1 - 0.1, s + altoK, s + alto0 + 0.02, p, d + 0.01, R, cols[k]);
        }
      }
    }
    const plano = cara === 'der' ? p - R : p + R;
    for (let i = 0; i < n; i++) {
      const c = a0 + (i + 0.5) * bay;
      for (let j = 0; j < filas; j++) {
        const s = SILL + j * PISO;
        ventana(cara, c - w / 2, c + w / 2, s, s + H, plano,
          { vidrio: vid(i, j), marco: MARCO, grosor: 0.11, saliente: 0.06 });
      }
    }
  };

  // ---------- Tower massing ----------
  caja(XC, XD - R, Y0, ROOF, R, ZF, 'ladrillo', BR);
  caja(XA + R, XB, Y0, ROOF, 3.6 + R, ZF, 'ladrillo', BR);
  caja(XB, XC, Y0, ALTO, 1.8 + R, 14, 'ladrillo', BR);
  caja(XB, XC, Y0, ROOF, 14, ZF, 'ladrillo', BR);
  caja(XC, 16.5, ROOF, ALTO, 3, 14, 'ladrillo', BR);
  // ground storey bodies
  caja(XC, XD, 0, Y0, 2.8, ZF, 'ladrillo', BR);
  caja(XB, XC, 0, Y0, 1.8, ZF, 'ladrillo', BR);
  caja(XA, XB, 0, Y0, 3.6, ZF, 'ladrillo', BR);

  // ---------- Tower facades ----------
  reticula('frente', XC, XD, 0, 8, 12, TOP, 2.3, 3);
  reticula('frente', XB, XC, 1.8, 1, 11, ALTO, 2.05, 3);
  reticula('frente', XA, XB, 3.6, 1, 12, TOP, 2.05, 3);
  reticula('der', R, ZF, XD, 7, 12, TOP, 2.3, 2);
  reticula('izq', 3.6 + R, ZF, XA, 6, 12, TOP, 2.3, 2);
  // back: same rhythm, simpler windows
  rejilla(XA + 0.4, XD - 0.4, SILL, SILL + 12 * PISO, 10, 12, (a0, a1, y0, y1, i, j) => {
    const c = (a0 + a1) / 2;
    pano('fondo', c - 1.25, c + 1.25, y0 - 0.1, y0 + H + 0.1, ZF + 0.02, 'liso', MARCO);
    pano('fondo', c - 1.13, c + 1.13, y0, y0 + H, ZF + 0.05, 'vidrio', vid(i, j));
  });

  // ---------- Roof ----------
  caja(XA + R, XD - R, ROOF, TOP, ZF - 0.4, ZF, 'ladrillo', BR);
  caja(XC, XC + 0.4, ROOF, TOP, R, 3, 'ladrillo', BR);
  techo(16.5, XD - R, R, ZF - 0.4, ROOF + 0.02, 'concreto', GRIS);
  techo(XC + 0.4, 16.5, R, 3, ROOF + 0.02, 'concreto', GRIS);
  techo(XC, 16.5, 14, ZF - 0.4, ROOF + 0.02, 'concreto', GRIS);
  techo(XB, XC, 14, ZF - 0.4, ROOF + 0.02, 'concreto', GRIS);
  techo(XA + R, XB, 3.6 + R, ZF - 0.4, ROOF + 0.02, 'concreto', GRIS);
  techo(XB + 0.3, 16.2, 3.3, 13.7, ALTO - 0.02 + 0.02, 'concreto', GRIS);
  caja(23, 34, ROOF, 49.9, 11, 18, 'concreto', 0x8e8982);
  pano('frente', 25, 32, 47.9, 49.4, 10.97, 'metal', 0x5b5d5e);

  // ---------- Ground floor arcade ----------
  caja(XC, XD, 0, PL, 0, 2.8, 'ladrillo', BR2);
  techo(XC, XD, 0, 2.8, PL + 0.01, 'liso', 0x9a6a55);
  const bay = (XD - XC) / 8;
  for (let k = 0; k < 3; k++) {
    const half = 1.15 + (2 - k) * 0.15;
    const m = bay / 2 - half;
    const col = [BR, BR2, BR3][k];
    const zEnd = k === 2 ? 2.8 : 0.45;
    for (let i = 0; i <= 8; i++) {
      const c = XC + i * bay;
      caja(Math.max(XC, c - m), Math.min(XD, c + m), PL, Y0, k * 0.15, zEnd, 'ladrillo', col);
    }
    if (k > 0) caja(XC + 0.1, XD - 0.1, Y0 - 0.17 * k, Y0 + 0.02, k * 0.15 + 0.01, zEnd, 'ladrillo', col);
  }
  cuad([XC + 0.1, 5.35, 0.32], [XD - 0.1, 5.35, 0.32], [XD - 0.1, 5.35, 2.8], [XC + 0.1, 5.35, 2.8], 'liso', 0x7d4c3b);
  for (let i = 0; i < 8; i++) {
    const c = XC + (i + 0.5) * bay;
    const medio = i === 1 || i === 4;
    if (medio) caja(c + 0.1, c + 1.15, PL, 5.35, 1.5, 2.8, 'ladrillo', BR);
    ventana('frente', c - 1.15, medio ? c + 0.1 : c + 1.15, PL, 5.35, 2.8,
      { vidrio: 0x20262b, marco: 0x2e241f, grosor: 0.09, nx: medio ? 1 : 2, ny: 2 });
  }

  // front steps
  for (let s = 0; s < 5; s++) {
    caja(XC, XD, s * 0.3, (s + 1) * 0.3, -1.5 + s * 0.3, 0, 'ladrillo', s % 2 ? BR2 : 0xa86a55);
  }

  // raised brick planter / terrace in front of the stepped bays
  caja(XA, XB, 0, PL, -1.5, 3.6, 'ladrillo', BR);
  caja(XB, XC, 0, PL, -1.5, 1.8, 'ladrillo', BR);
  caja(XA, XC, PL, 2.1, -1.5, -1.2, 'ladrillo', BR);
  caja(XA, XA + 0.3, PL, 2.1, -1.2, 3.6, 'ladrillo', BR);
  caja(XC - 0.3, XC, PL, 2.1, -1.2, 0, 'ladrillo', BR);

  // tall mullioned windows under the stepped bays
  const alta = (c, z) => {
    caja(c - 1.4, c - 1.12, PL, 5.35, z - 0.12, z, 'ladrillo', BR2);
    caja(c + 1.12, c + 1.4, PL, 5.35, z - 0.12, z, 'ladrillo', BR2);
    caja(c - 1.4, c + 1.4, 5.1, 5.36, z - 0.13, z, 'ladrillo', BR2);
    ventana('frente', c - 1.12, c + 1.12, PL, 5.1, z, { vidrio: OSC, marco: MARCO, grosor: 0.09, ny: 3 });
  };
  alta((XA + XB) / 2, 3.6);
  alta((XB + XC) / 2, 1.8);

  // ---------- Left low wing: garage entrance and terrace ----------
  caja(0.5, XA, 0, 6.3, 6.4, 32.4, 'ladrillo', BR);
  caja(0.5, 1.4, 0, 7.1, 4.6, 6.4, 'ladrillo', BR);
  caja(1.4, XA, 2.3, 3.5, 4.6, 6.4, 'ladrillo', BR);
  cuad([1.4, 2.29, 4.6], [XA, 2.29, 4.6], [XA, 2.29, 6.4], [1.4, 2.29, 6.4], 'concreto', 0x5a5450);
  pano('frente', 1.4, XA, 0, 2.3, 6.37, 'metal', 0x2a2827);
  ventana('frente', 2.2, 5.9, 3.5, 5.6, 6.4, { vidrio: OSC, marco: MARCO, nx: 3 });
  techo(0.7, XA, 6.6, 32.2, 6.32, 'concreto', 0x8b7c70);
  baranda('frente', 1.4, XA, 6.3, 6.5, { alto: 1.0, color: 0x55585a, vidrio: 0x7d8f96 });
  for (let i = 0; i < 5; i++) {
    const z = 9 + i * 4.6;
    ventana('izq', z, z + 2.3, 2.6, 4.8, 0.5, { vidrio: OSC, marco: MARCO });
  }

  // ---------- Right low wing: bank branch ----------
  caja(XD, 51.6, 0, 6.4, 6.2, 32.4, 'ladrillo', BR);
  for (let s = 0; s < 5; s++) {
    caja(XD, 51.6, s * 0.3, (s + 1) * 0.3, 4.7 + s * 0.3, 6.2, 'ladrillo', s % 2 ? BR2 : 0xa86a55);
  }
  caja(XD, 51.6, 5.5, 6.4, 6.05, 6.2, 'ladrillo', BR2);
  ventana('frente', 46.2, 49.6, PL, 4.5, 6.2, { vidrio: OSC, marco: 0x2e2a28, nx: 3 });
  caja(47.35, 48.5, PL, 3.6, 6.08, 6.2, 'liso', 0xd9581e);
  aviso('frente', 47.4, 48.45, 3.6, 4.4, 6.1, 'Itaú', { fondo: 0x1d2f6b, tinta: 0xf3a13a });
  techo(XD + 0.2, 51.4, 6.4, 32.2, 6.42, 'concreto', GRIS);
  for (let i = 0; i < 5; i++) {
    const z = 9 + i * 4.6;
    ventana('der', z, z + 2.3, 2.6, 4.8, 51.6, { vidrio: OSC, marco: MARCO });
  }

  // ---------- Rear podium and annex ----------
  caja(XA, XD, 0, 6.4, ZF, 32.4, 'ladrillo', BR);
  techo(XA + 0.2, XD - 0.2, ZF, 32.2, 6.42, 'concreto', GRIS);
  for (let i = 0; i < 6; i++) {
    const x = 19 + i * 5.2;
    ventana('fondo', x, x + 2.4, 2.4, 4.6, 32.4, { vidrio: OSC, marco: MARCO });
  }
  caja(2.4, 16.5, 0, 7, 32.4, 50.5, 'ladrillo', BR2);
  techo(2.7, 16.2, 32.7, 50.2, 7.02, 'concreto', GRIS);
  for (let i = 0; i < 3; i++) {
    const x = 3.8 + i * 4.3;
    ventana('fondo', x, x + 2.4, 2.4, 4.6, 50.5, { vidrio: OSC, marco: MARCO });
  }
  for (let i = 0; i < 4; i++) {
    const z = 34.2 + i * 4.1;
    ventana('der', z, z + 2.3, 2.4, 4.6, 16.5, { vidrio: OSC, marco: MARCO });
  }
}
