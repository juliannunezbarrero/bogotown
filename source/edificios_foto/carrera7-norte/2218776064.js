export const medidas = { ancho: 22.7, fondo: 21.4, alto: 7.56 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const GRIS = 0xa3a6a8, OSC = 0x6c6f72, JUNTA = 0x868a8d, ALU = 0xc3c8ca;
  const VID = 0x2c383e, BASE = 0x8d8f8f, NEGRO = 0x3a3d40, AZUL = 0x1c3f86, BLANCO = 0xe9edf0;
  const L = 0.15, R = 22.66, B = 21.3;   // outer wall planes
  const GX = 0.7, GZ = 0.6;              // recessed glazing planes
  const YB = 4.2, YF = 5.25, YR = 6.9, YT = 7.5;
  const P1 = 2.4, P2 = 20.6;

  // ---------- Massing ----------
  caja(GX, R, 0, YF, GZ, B, 'liso', GRIS);
  caja(L, R, YF, YR, 0, B, 'liso', GRIS);
  // parapet
  caja(L, R, YR, YT, 0, 0.25, 'liso', GRIS);
  caja(L, R, YR, YT, B - 0.25, B, 'liso', GRIS);
  caja(L, L + 0.25, YR, YT, 0.25, B - 0.25, 'liso', GRIS);
  caja(R - 0.25, R, YR, YT, 0.25, B - 0.25, 'liso', GRIS);
  // dark metal coping
  caja(L - 0.03, R + 0.03, YT, YT + 0.06, -0.03, 0.28, 'metal', NEGRO);
  caja(L - 0.03, R + 0.03, YT, YT + 0.06, B - 0.28, B + 0.03, 'metal', NEGRO);
  caja(L - 0.03, L + 0.28, YT, YT + 0.06, 0.28, B - 0.28, 'metal', NEGRO);
  caja(R - 0.28, R + 0.03, YT, YT + 0.06, 0.28, B - 0.28, 'metal', NEGRO);
  // piers
  caja(L, P1, 0, YF, 0, GZ, 'liso', GRIS);
  caja(P2, R, 0, YF, 0, GZ, 'liso', GRIS);
  caja(L, GX, 0, YF, B - 0.5, B, 'liso', GRIS);

  // ---------- Slanted dark band over the glazing ----------
  cuad([P1, YB, GZ - 0.08], [P2, YB, GZ - 0.08], [P2, YF, 0], [P1, YF, 0], 'liso', OSC);
  cuad([P1, YB, GZ - 0.08], [P2, YB, GZ - 0.08], [P2, YB, GZ], [P1, YB, GZ], 'liso', NEGRO);
  cuad([GX - 0.08, YB, GZ], [GX - 0.08, YB, B - 0.5], [L, YF, B - 0.5], [L, YF, GZ], 'liso', OSC);
  cuad([GX - 0.08, YB, GZ], [GX - 0.08, YB, B - 0.5], [GX, YB, B - 0.5], [GX, YB, GZ], 'liso', NEGRO);

  // ---------- Main facade glazing ----------
  const ej = [P1, 4.55, 8.6, 12.7, 16.8, P2];
  const v = { vidrio: VID, marco: ALU, grosor: 0.06, saliente: 0.06 };
  caja(P1, P2, 0, 0.12, GZ - 0.14, GZ, 'concreto', BASE);
  caja(P1, P2, 3.2, 3.34, GZ - 0.14, GZ, 'metal', ALU);
  for (let i = 0; i < 5; i++) {
    const a = ej[i] + (i ? 0.13 : 0.02), b = ej[i + 1] - (i < 4 ? 0.13 : 0.02);
    ventana('frente', a, b, 3.34, YB, GZ, { ...v, nx: i === 0 ? 1 : 2 });
    if (i === 2) {
      ventana('frente', a, 9.75, 0.12, 3.2, GZ, v);
      ventana('frente', 9.75, 11.75, 0.12, 3.2, GZ, { ...v, grosor: 0.11, saliente: 0.1, nx: 2 });
      ventana('frente', 11.75, b, 0.12, 3.2, GZ, v);
      caja(10.58, 10.62, 0.9, 1.7, GZ - 0.17, GZ - 0.05, 'metal', BLANCO);
      caja(10.88, 10.92, 0.9, 1.7, GZ - 0.17, GZ - 0.05, 'metal', BLANCO);
    } else if (i === 4) {
      const m = (a + b) / 2;
      ventana('frente', a, b, 0.12, 3.2, GZ, { ...v, grosor: 0.11, saliente: 0.1, nx: 2 });
      caja(m - 0.17, m - 0.13, 0.9, 1.7, GZ - 0.17, GZ - 0.05, 'metal', BLANCO);
      caja(m + 0.13, m + 0.17, 0.9, 1.7, GZ - 0.17, GZ - 0.05, 'metal', BLANCO);
    } else {
      ventana('frente', a, b, 0.12, 3.2, GZ, { ...v, grosor: 0.05, nx: i === 0 ? 1 : 2 });
    }
    if (i) caja(ej[i] - 0.13, ej[i] + 0.13, 0, YB, GZ - 0.22, GZ, 'metal', ALU);
  }

  // ---------- Left facade glazing ----------
  const ez = [GZ, 5.1, 11.0, 15.6, B - 0.5];
  caja(GX - 0.14, GX, 0, 0.35, GZ, 11.0, 'concreto', BASE);
  caja(GX - 0.14, GX, 0, 1.2, 11.0, B - 0.5, 'liso', 0xb9bcbc);
  caja(GX - 0.14, GX, 3.2, 3.34, GZ, B - 0.5, 'metal', ALU);
  for (let i = 0; i < 4; i++) {
    const a = ez[i] + (i ? 0.12 : 0.02), b = ez[i + 1] - (i < 3 ? 0.12 : 0.02);
    const alto = i > 1;
    ventana('izq', a, b, 3.34, YB, GX, { ...v, nx: 2 });
    ventana('izq', a, b, alto ? 1.2 : 0.35, 3.2, GX, { ...v, grosor: alto ? 0.1 : 0.05, nx: alto ? 3 : 2 });
    if (i) caja(GX - 0.22, GX, 0, YB, ez[i] - 0.12, ez[i] + 0.12, 'metal', ALU);
    if (alto) {
      pano('izq', a + 0.3, b - 0.3, 0.3, 0.95, GX - 0.15, 'metal', 0x777c7e);
      for (let k = 0; k < 5; k++)
        caja(GX - 0.19, GX - 0.14, 0.34 + k * 0.12, 0.39 + k * 0.12, a + 0.3, b - 0.3, 'metal', ALU);
    }
  }

  // ---------- Cladding joints ----------
  const j = 0.012;
  for (let k = 1; k < 11; k++) {
    const x = L + k * (R - L) / 11;
    pano('frente', x - j, x + j, YF, YT, -0.008, 'liso', JUNTA);
    const z = k * B / 11;
    pano('izq', z - j, z + j, YF, YT, L - 0.008, 'liso', JUNTA);
    pano('der', z - j, z + j, 0, YT, R + 0.008, 'liso', JUNTA);
    pano('fondo', x - j, x + j, 0, YT, B + 0.008, 'liso', JUNTA);
  }
  for (const y of [0.85, 2.0, 3.15, 4.3, YF]) {
    pano('frente', L, P1, y - j, y + j, -0.008, 'liso', JUNTA);
    pano('frente', P2, R, y - j, y + j, -0.008, 'liso', JUNTA);
  }
  pano('frente', L, R, 6.35 - j, 6.35 + j, -0.008, 'liso', JUNTA);
  pano('izq', 0, B, 6.35 - j, 6.35 + j, L - 0.008, 'liso', JUNTA);
  for (const y of [2.0, 4.3, 6.35]) {
    pano('der', 0, B, y - j, y + j, R + 0.008, 'liso', JUNTA);
    pano('fondo', L, R, y - j, y + j, B + 0.008, 'liso', JUNTA);
  }

  // ---------- Ford ovals ----------
  const ovalo = (cara, c, y, rx, ry) => {
    const P = (u, h, d) => cara === 'frente' ? [u, h, -d] : [L - d, h, u];
    const N = 32;
    const disco = (a, b, d, col) => {
      for (let i = 0; i < N / 2; i++) {
        const t0 = -Math.PI / 2 + i * 2 * Math.PI / N, t1 = t0 + 2 * Math.PI / N;
        const w0 = Math.max(0.01, a * Math.cos(t0)), w1 = Math.max(0.01, a * Math.cos(t1));
        const h0 = y + b * Math.sin(t0), h1 = y + b * Math.sin(t1);
        cuad(P(c - w0, h0, d), P(c + w0, h0, d), P(c + w1, h1, d), P(c - w1, h1, d), 'liso', col);
      }
    };
    for (let i = 0; i < N; i++) {
      const t0 = i * 2 * Math.PI / N, t1 = (i + 1) * 2 * Math.PI / N;
      const u0 = c + rx * Math.cos(t0), u1 = c + rx * Math.cos(t1);
      const h0 = y + ry * Math.sin(t0), h1 = y + ry * Math.sin(t1);
      cuad(P(u0, h0, 0), P(u1, h1, 0), P(u1, h1, 0.09), P(u0, h0, 0.09), 'metal', 0x4a5058);
    }
    disco(rx, ry, 0.09, BLANCO);
    disco(rx - 0.07, ry - 0.07, 0.105, AZUL);
    aviso(cara, c - rx * 0.68, c + rx * 0.68, y - ry * 0.6, y + ry * 0.6,
      cara === 'frente' ? -0.12 : L - 0.12, 'Ford', { fondo: AZUL, tinta: 0xffffff });
  };
  ovalo('frente', 2.65, 6.4, 1.4, 0.58);
  ovalo('izq', 3.4, 6.4, 1.3, 0.55);

  // ---------- AUTOLAND raised letters ----------
  const trazo = (x0, y0, x1, y1) => {
    const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy), ux = dx / l, uy = dy / l;
    const esquinas = (w, e) => [
      [x0 - ux * e - uy * w, y0 - uy * e + ux * w],
      [x1 + ux * e - uy * w, y1 + uy * e + ux * w],
      [x1 + ux * e + uy * w, y1 + uy * e - ux * w],
      [x0 - ux * e + uy * w, y0 - uy * e - ux * w]];
    const g = esquinas(0.105, 0.085), f = esquinas(0.07, 0.05);
    const q = (c, z, col) => cuad([c[0][0], c[0][1], z], [c[1][0], c[1][1], z], [c[2][0], c[2][1], z], [c[3][0], c[3][1], z], 'liso', col);
    for (let i = 0; i < 4; i++) {
      const a = g[i], b = g[(i + 1) % 4];
      cuad([a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], -0.12], [a[0], a[1], -0.12], 'liso', 0xb9c2cc);
    }
    q(g, -0.12, 0xd3dae1);
    q(f, -0.14, 0x2c569f);
  };
  const letras = {
    A: [[0, 0, 0.5, 1], [0.5, 1, 1, 0], [0.2, 0.32, 0.8, 0.32]],
    U: [[0, 1, 0, 0.25], [0, 0.25, 0.25, 0], [0.25, 0, 0.75, 0], [0.75, 0, 1, 0.25], [1, 0.25, 1, 1]],
    T: [[0, 1, 1, 1], [0.5, 1, 0.5, 0]],
    O: [[0.28, 0, 0.72, 0], [0.72, 0, 1, 0.28], [1, 0.28, 1, 0.72], [1, 0.72, 0.72, 1], [0.72, 1, 0.28, 1], [0.28, 1, 0, 0.72], [0, 0.72, 0, 0.28], [0, 0.28, 0.28, 0]],
    L: [[0, 1, 0, 0], [0, 0, 1, 0]],
    N: [[0, 0, 0, 1], [0, 1, 1, 0], [1, 0, 1, 1]],
    D: [[0, 0, 0, 1], [0, 1, 0.65, 1], [0.65, 1, 1, 0.7], [1, 0.7, 1, 0.3], [1, 0.3, 0.65, 0], [0.65, 0, 0, 0]]
  };
  const palabra = 'AUTOLAND', paso = 0.8, ancho = 0.54;
  for (let i = 0; i < palabra.length; i++) {
    const x = 14.35 + i * paso;
    for (const s of letras[palabra[i]])
      trazo(x + s[0] * ancho, 6.1 + s[1] * 0.78, x + s[2] * ancho, 6.1 + s[3] * 0.78);
  }

  // ---------- Small details on the corner pier ----------
  caja(L + 0.03, L + 0.55, 3.2, 3.34, -0.03, 0, 'liso', 0x3f9a4a);
  caja(L + 0.05, L + 0.13, 4.35, 4.43, -0.3, 0, 'metal', BLANCO);
  caja(L + 0.01, L + 0.17, 4.17, 4.36, -0.32, -0.16, 'liso', BLANCO);

  // ---------- Back (inferred) ----------
  for (let i = 0; i < 5; i++) {
    const x = 2.2 + i * 4.1;
    ventana('fondo', x, x + 2.4, 3.3, 4.3, B, { ...v, nx: 3 });
  }
  caja(9.6, 13.0, 0, 2.95, B, B + 0.05, 'metal', 0x7d8285);
  for (let k = 1; k < 8; k++)
    pano('fondo', 9.6, 13.0, k * 0.36, k * 0.36 + 0.03, B + 0.06, 'metal', 0x5f6467);

  // ---------- Roof ----------
  techo(L + 0.25, R - 0.25, 0.25, B - 0.25, YR + 0.015, 'metal', 0x9b9fa0);
  for (let k = 1; k < 22; k++)
    caja(L + k * 1.02, L + k * 1.02 + 0.05, YR, YR + 0.06, 0.25, B - 0.25, 'metal', 0x8b9092);
  for (let i = 0; i < 3; i++)
    for (let k = 0; k < 2; k++)
      caja(4 + i * 6.1, 5.2 + i * 6.1, YR, YR + 0.12, 4.5 + k * 7, 8.5 + k * 7, 'vidrio', 0xb9c6ca);
  caja(17.5, 19.1, YR, YR + 0.55, 17.6, 18.8, 'metal', 0xb4b8b9);
  caja(14.8, 16.4, YR, YR + 0.55, 17.6, 18.8, 'metal', 0xb4b8b9);
}
