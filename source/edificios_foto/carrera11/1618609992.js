export const medidas = { ancho: 65.8, fondo: 35.1, alto: 35.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x15181b, GRANITO = 0x3b3d43, JUNTA = 0x565a62, CIELO = 0xa9c6d8, TEAL = 0x4f7f86;
  const BANDA = 0x8d98ad, SOFITO = 0xd3d0ca, OSCURO = 0x2f3a41, MADERA = 0x9c7a50, VERDE = 0x0b6b45, BLANCO = 0xf2f2ee;
  const GF = 2;      // plane of the recessed ground floor and granite piers
  const H0 = 7;      // soffit height (double-height ground floor)
  const FL = 3.5;    // upper storey height
  const N = 7;       // upper storeys
  const TOP = H0 + FL * N; // 31.5

  // ---------- helpers ----------
  const parapeto = (x0, x1, z0, z1, y, h, mat, col) => {
    const t = 0.25;
    caja(x0, x1, y, y + h, z0, z0 + t, mat, col);
    caja(x0, x1, y, y + h, z1 - t, z1, mat, col);
    caja(x0, x0 + t, y, y + h, z0 + t, z1 - t, mat, col);
    caja(x1 - t, x1, y, y + h, z0 + t, z1 - t, mat, col);
  };
  // disc: eje 'z' lies in plane z = p (u = x); eje 'x' lies in plane x = p (u = z)
  const P = (eje, u, y, p) => eje === 'z' ? [u, y, p] : [p, y, u];
  const disco = (eje, cu, cy, r, p, mat, col) => {
    const n = 10;
    for (let i = 0; i < n; i++) {
      const a = -Math.PI / 2 + Math.PI * i / n, b = -Math.PI / 2 + Math.PI * (i + 1) / n;
      const ca = Math.max(0.002, Math.cos(a)) * r, cb = Math.max(0.002, Math.cos(b)) * r;
      const ya = cy + Math.sin(a) * r, yb = cy + Math.sin(b) * r;
      cuad(P(eje, cu - ca, ya, p), P(eje, cu + ca, ya, p), P(eje, cu + cb, yb, p), P(eje, cu - cb, yb, p), mat, col);
    }
  };
  const canto = (eje, cu, cy, r, p0, p1, mat, col) => {
    const n = 20;
    for (let i = 0; i < n; i++) {
      const a = 2 * Math.PI * i / n, b = 2 * Math.PI * (i + 1) / n;
      const ua = cu + Math.cos(a) * r, ub = cu + Math.cos(b) * r;
      const ya = cy + Math.sin(a) * r, yb = cy + Math.sin(b) * r;
      cuad(P(eje, ua, ya, p0), P(eje, ub, yb, p0), P(eje, ub, yb, p1), P(eje, ua, ya, p1), mat, col);
    }
  };
  // green mermaid roundel; s = direction in which the face looks along its axis
  const sirena = (eje, cu, cy, r, p, s) => {
    const q = k => p + s * 0.008 * k;
    disco(eje, cu, cy, r, q(0), 'liso', BLANCO);
    disco(eje, cu, cy, r * 0.94, q(1), 'liso', VERDE);
    const tira = (u0, y0, u1, y1, w) => cuad(
      P(eje, cu + (u0 - w) * r, cy + y0 * r, q(2)), P(eje, cu + (u0 + w) * r, cy + y0 * r, q(2)),
      P(eje, cu + (u1 + w) * r, cy + y1 * r, q(2)), P(eje, cu + (u1 - w) * r, cy + y1 * r, q(2)), 'liso', BLANCO);
    for (const m of [-1, 1]) {
      tira(m * 0.24, 0.3, m * 0.36, -0.25, 0.04);
      tira(m * 0.36, -0.25, m * 0.26, -0.85, 0.04);
      tira(m * 0.13, -0.15, m * 0.17, -0.85, 0.05);
      for (let k = 0; k < 4; k++) {
        const y = 0.3 - k * 0.25;
        tira(m * (0.76 - k * 0.02), y, m * 0.52, y - 0.24, 0.06);
      }
      tira(m * 0.25, 0.48, m * 0.32, 0.7, 0.06);
      tira(m * 0.55, 0.42, m * 0.6, 0.6, 0.06);
    }
    disco(eje, cu, cy + r * 0.2, r * 0.2, q(2), 'liso', BLANCO);
    tira(0, 0.46, 0, 0.62, 0.17);
    tira(0, 0.62, 0, 0.86, 0.05);
  };

  // ---------- main volumes ----------
  const LX0 = 2.6, LX1 = 36, LZ = 26;
  const RX0 = 47.2, RX1 = 65.7, RZ = 30, RT = TOP + 1;
  const AX0 = 38, AX1 = 45.8, AZ = 2.6;
  caja(0.1, 35.1, 0, H0 - 0.02, GF, LZ - 0.1, 'liso', OSCURO);
  caja(LX0, LX1, H0, TOP, 0, LZ, 'vidrio', CIELO);
  caja(35.1, AX0, 0, 32.2, GF, 23.9, 'liso', GRANITO);
  caja(AX0, AX1, 0, 31.6, AZ, 24, 'vidrio', 0x7d95a3);
  caja(AX1, 48.8, 0, 32.2, GF, 23.9, 'liso', GRANITO);
  caja(48.8, RX1, 0, H0 - 0.02, GF, RZ - 0.1, 'liso', OSCURO);
  caja(RX0, RX1, H0, RT, 1, RZ, 'liso', 0x747e8e);
  caja(14, 52, 0, 6.6, 23.5, 35, 'concreto', 0x8b8d8e);

  // ---------- soffits ----------
  cuad([LX0, H0 - 0.01, 0], [LX1, H0 - 0.01, 0], [LX1, H0 - 0.01, GF + 0.1], [LX0, H0 - 0.01, GF + 0.1], 'liso', SOFITO);
  cuad([RX0, H0 - 0.01, 0], [RX1, H0 - 0.01, 0], [RX1, H0 - 0.01, GF + 0.1], [RX0, H0 - 0.01, GF + 0.1], 'liso', SOFITO);

  // ---------- left wing: reflective curtain wall ----------
  const filas = 14, dy = (TOP - H0) / filas;
  caja(LX0, LX1, H0, H0 + 0.22, -0.06, 0, 'metal', NEGRO);
  for (let i = 1; i < filas; i++) {
    const y = H0 + i * dy;
    pano('frente', LX0, LX1, y - 0.02, y + 0.02, -0.015, 'liso', 0x5d7480);
    pano('izq', 0, LZ, y - 0.02, y + 0.02, LX0 - 0.015, 'liso', 0x4b666e);
    pano('fondo', LX0, LX1, y - 0.02, y + 0.02, LZ + 0.015, 'liso', 0x5d7480);
  }
  for (let i = 1; i < 16; i++) {
    const x = LX0 + (LX1 - LX0) * i / 16;
    pano('frente', x - 0.02, x + 0.02, H0 + 0.22, TOP, -0.015, 'liso', 0x5d7480);
    pano('fondo', x - 0.02, x + 0.02, H0, TOP, LZ + 0.015, 'liso', 0x5d7480);
  }
  for (let i = 1; i < 13; i++) {
    const z = LZ * i / 13;
    pano('izq', z - 0.02, z + 0.02, H0, TOP, LX0 - 0.015, 'liso', 0x4b666e);
  }
  for (let j = 0; j < N; j++) {
    pano('izq', 0, LZ, H0 + j * FL + 0.02, H0 + j * FL + 0.9, LX0 - 0.008, 'liso', 0x55757d);
  }
  pano('der', 0.03, GF, H0 + 0.22, TOP, LX1 + 0.01, 'vidrio', TEAL);
  pano('der', 0, GF, H0, H0 + 0.22, LX1 + 0.012, 'metal', NEGRO);
  for (let i = 1; i < filas; i++) {
    pano('der', 0, GF, H0 + i * dy - 0.02, H0 + i * dy + 0.02, LX1 + 0.02, 'liso', 0x2f4a50);
  }

  // ---------- left ground floor: tall glazing between black fins ----------
  const nb = 22, bw = 35 / nb;
  for (let i = 0; i < nb; i++) {
    const a = 0.1 + i * bw, b = a + bw;
    pano('frente', a, b, 0.12, 6.0, GF - 0.03, 'vidrio', 0x46555c);
    pano('frente', a, b, 6.0, 6.96, GF - 0.03, 'liso', i % 4 === 1 ? 0xb08c5e : MADERA);
    caja(a, a + 0.16, 0, H0 - 0.02, GF - 0.4, GF, 'metal', NEGRO);
  }
  pano('frente', 0.1, 35.1, 2.42, 2.5, GF - 0.05, 'metal', NEGRO);
  pano('frente', 0.1, 35.1, 4.68, 4.72, GF - 0.05, 'metal', NEGRO);
  caja(0.1, 35.1, 0, 0.12, GF - 0.08, GF, 'metal', NEGRO);
  // shop door
  ventana('frente', 0.1 + 19 * bw + 0.18, 0.1 + 20 * bw - 0.02, 0.12, 2.42, GF - 0.05, { vidrio: 0x55666e, marco: NEGRO, nx: 2 });
  // left side of ground floor
  for (let k = 0; k < 8; k++) {
    ventana('izq', 2.6 + k * 2.9, 5.1 + k * 2.9, 0.5, 6.3, 0.1, { vidrio: 0x46555c, marco: NEGRO, ny: 2, saliente: 0.05 });
  }

  // ---------- granite piers: stone coursing ----------
  for (const [x0, x1] of [[35.1, AX0], [AX1, 48.8]]) {
    for (let y = 0.45; y < 32; y += 0.45) {
      pano('frente', x0, x1, y - 0.008, y + 0.008, GF - 0.01, 'liso', JUNTA);
    }
    for (let k = 1; k < 3; k++) {
      const x = x0 + (x1 - x0) * k / 3;
      pano('frente', x - 0.008, x + 0.008, 0, 32.2, GF - 0.01, 'liso', JUNTA);
    }
  }

  // ---------- central glass atrium ----------
  for (let j = 1; j <= N; j++) {
    const y = H0 + (j - 1) * FL;
    pano('frente', AX0, AX1, y - 0.25, y + 0.45, AZ - 0.012, 'vidrio', 0xb9c8cf);
  }
  for (let i = 0; i <= 3; i++) {
    const x = AX0 + 0.09 + (AX1 - AX0 - 0.18) * i / 3;
    caja(x - 0.09, x + 0.09, 0, 31.6, AZ - 0.16, AZ, 'metal', 0x22272b);
  }
  for (let y = 2.55; y < 31; y += 2.42) {
    pano('frente', AX0, AX1, y - 0.025, y + 0.025, AZ - 0.03, 'metal', 0x2b3236);
  }
  caja(AX0, AX1, 31, 31.9, AZ - 0.2, AZ + 0.3, 'metal', NEGRO);
  caja(AX0, AX1, 0, 0.1, AZ - 0.1, AZ, 'metal', NEGRO);
  // entrance: middle bay
  const D0 = AX0 + 2.7, D1 = AX0 + 5.1;
  caja(D0, D1, 2.42, 2.6, AZ - 0.22, AZ, 'metal', NEGRO);
  ventana('frente', D0, (D0 + D1) / 2, 0.1, 2.42, AZ - 0.04, { vidrio: 0x5f7078, marco: NEGRO });
  ventana('frente', (D0 + D1) / 2, D1, 0.1, 2.42, AZ - 0.04, { vidrio: 0x35434a, marco: NEGRO });
  aviso('frente', D0 - 0.95, D0 - 0.12, 1.08, 1.2, AZ - 0.05, 'PUERTA SISTEMATIZADA', { fondo: 0xc9d2d2, tinta: 0x2a3033 });
  aviso('frente', D1 + 0.12, D1 + 1.15, 1.08, 1.2, AZ - 0.05, 'PUERTA SISTEMATIZADA', { fondo: 0xc9d2d2, tinta: 0x2a3033 });
  for (let k = 0; k < 14; k++) {
    const x = D1 + 0.15 + k * 0.165;
    pano('frente', x, x + 0.08, 0.93, 1.01, AZ - 0.05, 'liso', 0xd5dcdc);
  }
  // reveals of the piers beside the atrium
  pano('der', GF, AZ, 0, 32.2, AX0 + 0.01, 'liso', 0x2c2e33);
  pano('izq', GF, AZ, 0, 32.2, AX1 - 0.01, 'liso', 0x2c2e33);

  // ---------- right wing: projecting bands and recessed ribbon windows ----------
  const F0 = RX0 + 0.95, F1 = RX1 - 0.7;
  caja(RX0, F0, H0, RT, 0, 1, 'liso', BANDA);
  caja(F1, RX1, H0, RT, 0, 1, 'liso', BANDA);
  for (let j = 0; j <= N; j++) {
    const y0 = H0 + j * FL, y1 = j === N ? RT : y0 + 1.7;
    caja(F0, F1, y0, y1, 0, 1, 'liso', BANDA);
    if (j > 0) {
      cuad([F0, y0 - 0.005, 0], [F1, y0 - 0.005, 0], [F1, y0 - 0.005, 1], [F0, y0 - 0.005, 1], 'liso', 0x1d2026);
      pano('frente', F0, F1, y0, y0 + 0.1, -0.012, 'liso', 0x262a33);
    }
    for (let k = 1; k < 8; k++) {
      const x = F0 + (F1 - F0) * k / 8;
      pano('frente', x - 0.015, x + 0.015, y0, y1, -0.015, 'liso', 0x5f697c);
    }
    if (j < N) {
      ventana('frente', F0, F1, y1, y0 + FL, 1, { vidrio: 0x9dc0d2, marco: 0x2a3138, nx: 8, saliente: 0.05 });
      pano('der', 0.05, 1, y1, y0 + FL, F0 + 0.012, 'vidrio', TEAL);
      pano('izq', 0.05, 1, y1, y0 + FL, F1 - 0.012, 'vidrio', TEAL);
    }
  }
  caja(RX0, RX1, H0, H0 + 0.25, -0.06, 0, 'metal', NEGRO);
  for (let j = 1; j < 14; j++) {
    pano('frente', RX0, F0, H0 + j * 1.75 - 0.015, H0 + j * 1.75 + 0.015, -0.012, 'liso', 0x5f697c);
  }

  // right ground floor
  const rb = (RX1 - 48.8) / 6;
  for (let i = 0; i < 6; i++) {
    const a = 48.8 + i * rb;
    pano('frente', a, a + rb, 0.12, 6.0, GF - 0.03, 'vidrio', 0x5b6c74);
    pano('frente', a, a + rb, 6.0, 6.96, GF - 0.03, 'liso', 0x596064);
    caja(a, a + 0.16, 0, H0 - 0.02, GF - 0.35, GF, 'metal', NEGRO);
  }
  caja(RX1 - 0.16, RX1, 0, H0 - 0.02, GF - 0.35, GF, 'metal', NEGRO);
  caja(48.8, RX1, 0, 0.12, GF - 0.08, GF, 'metal', NEGRO);
  pano('frente', 48.8, RX1, 2.5, 2.57, GF - 0.05, 'metal', NEGRO);

  // ---------- right side and rear ----------
  for (let j = 0; j < N; j++) {
    const y = H0 + j * FL + 1.7;
    for (let k = 0; k < 4; k++) {
      ventana('der', 2.5 + k * 6.8, 8.3 + k * 6.8, y, y + 1.75, RX1, { vidrio: 0x86a9b8, marco: 0x2a3138, nx: 3 });
    }
    for (let k = 0; k < 3; k++) {
      ventana('fondo', RX0 + 0.7 + k * 5.9, RX0 + 6 + k * 5.9, y, y + 1.75, RZ, { vidrio: 0x86a9b8, marco: 0x2a3138, nx: 3 });
    }
    pano('fondo', AX0, AX1, y - 1.7, y - 1.1, 24.02, 'liso', 0x9aa5aa);
  }
  for (let k = 0; k < 7; k++) {
    ventana('fondo', 15.2 + k * 5.2, 18.8 + k * 5.2, 1.2, 2.9, 35, { vidrio: 0x5b6c74, marco: NEGRO, nx: 3 });
    ventana('fondo', 15.2 + k * 5.2, 18.8 + k * 5.2, 4.2, 5.8, 35, { vidrio: 0x5b6c74, marco: NEGRO, nx: 3 });
  }

  // ---------- roofs ----------
  parapeto(LX0, LX1, 0, LZ, TOP, 0.6, 'vidrio', CIELO);
  techo(LX0 + 0.25, LX1 - 0.25, 0.25, LZ - 0.25, TOP + 0.03, 'concreto', 0x85888a);
  parapeto(RX0, RX1, 0, RZ, RT, 0.5, 'liso', BANDA);
  techo(RX0 + 0.25, RX1 - 0.25, 0.25, RZ - 0.25, RT + 0.03, 'concreto', 0x85888a);
  parapeto(14, 52, 23.5, 35, 6.6, 0.38, 'concreto', 0x7d7f80);
  for (let k = 1; k < 8; k++) {
    caja(AX0, AX1, 31.6, 31.72, 2.6 + k * 2.65, 2.72 + k * 2.65, 'metal', 0x3a4247);
  }
  caja(24, 34, TOP, 35.3, 10, 20, 'concreto', 0x73777a);
  caja(50, 58, RT, 35.4, 11, 20, 'concreto', 0x73777a);
  for (let k = 0; k < 3; k++) {
    caja(8 + k * 4.5, 11 + k * 4.5, TOP, TOP + 1.5, 13, 16, 'metal', 0x9a9fa2);
  }

  // ---------- signs ----------
  // large hanging Starbucks roundel
  const sx = 32.45, sy = 5.1, sr = 0.68;
  canto('z', sx, sy, sr, 1.25, 1.62, 'metal', 0x14251e);
  disco('z', sx, sy, sr, 1.62, 'metal', NEGRO);
  sirena('z', sx, sy, sr, 1.25, -1);
  for (const d of [-0.22, 0.22]) {
    caja(sx + d - 0.015, sx + d + 0.015, sy + 0.55, H0, 1.42, 1.45, 'metal', NEGRO);
  }
  // small blade roundel beside the pier
  canto('x', 1.2, 3.75, 0.36, 34.95, 35.2, 'metal', 0x14251e);
  sirena('x', 1.2, 3.75, 0.36, 35.2, 1);
  sirena('x', 1.2, 3.75, 0.36, 34.95, -1);
  caja(35.1, 35.16, 3.7, 3.78, 1.2, GF, 'metal', NEGRO);
  // shop lettering, fixed to the fins
  caja(30.1, 34.2, 2.6, 3.0, 1.56, 1.62, 'metal', 0x1d2925);
  aviso('frente', 30.1, 34.2, 2.6, 3.0, 1.55, 'STARBUCKS COFFEE', { fondo: 0x1d2925, tinta: 0xa9d6b9 });
  // address and small plaques
  aviso('frente', 35.65, 37.25, 0.82, 1.28, GF - 0.02, '94a34', { fondo: GRANITO, tinta: 0xd8d6d0 });
  pano('frente', 35.2, 35.45, 2.0, 2.18, GF - 0.02, 'liso', BLANCO);
  pano('frente', 35.48, 35.75, 2.0, 2.18, GF - 0.02, 'liso', BLANCO);
  // LG logo
  const gx = 47.4, gy = 2.65, gr = 0.58, gz = GF - 0.16;
  canto('z', gx, gy, gr, gz, GF, 'metal', 0x6d1020);
  disco('z', gx, gy, gr, gz, 'liso', 0xc8102e);
  const q = gz - 0.01;
  for (let i = 0; i < 14; i++) {
    const a = Math.PI * (0.5 + 1.5 * i / 14), b = Math.PI * (0.5 + 1.5 * (i + 1) / 14);
    const r0 = 0.4, r1 = 0.46;
    cuad([gx + Math.cos(a) * r0, gy + Math.sin(a) * r0, q], [gx + Math.cos(a) * r1, gy + Math.sin(a) * r1, q],
      [gx + Math.cos(b) * r1, gy + Math.sin(b) * r1, q], [gx + Math.cos(b) * r0, gy + Math.sin(b) * r0, q], 'liso', BLANCO);
  }
  for (let i = 0; i < 4; i++) {
    const a = Math.PI * 0.5 * i / 4, b = Math.PI * 0.5 * (i + 1) / 4;
    cuad([gx + Math.sin(a) * 0.4, gy - Math.cos(a) * 0.4, q], [gx + Math.sin(a) * 0.46, gy - Math.cos(a) * 0.46, q],
      [gx + Math.sin(b) * 0.46, gy - Math.cos(b) * 0.46, q], [gx + Math.sin(b) * 0.4, gy - Math.cos(b) * 0.4, q], 'liso', BLANCO);
  }
  pano('frente', gx + 0.12, gx + 0.46, gy - 0.03, gy + 0.03, q - 0.004, 'liso', BLANCO);
  pano('frente', gx - 0.03, gx + 0.03, gy - 0.2, gy + 0.2, q, 'liso', BLANCO);
  pano('frente', gx - 0.03, gx + 0.13, gy - 0.2, gy - 0.14, q - 0.004, 'liso', BLANCO);
  disco('z', gx - 0.19, gy + 0.16, 0.06, q, 'liso', BLANCO);
  aviso('frente', gx - 0.42, gx + 0.62, 1.3, 1.9, GF - 0.03, 'LG', { fondo: GRANITO, tinta: BLANCO });
}
