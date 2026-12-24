export const medidas = { ancho: 10, fondo: 14.5, alto: 14.8 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0xb0704a, BR2 = 0x9a5c3c, BR3 = 0xbd7c54, ROJO = 0x8c5146;
  const CREMA = 0xd9d4c4, MARCO = 0x4b4038, NEGRO = 0x1d1e20, AMAR = 0xc79a4a;
  const PISO = 2.58;

  // ---------- massing ----------
  caja(0, 10, 0, 14.3, 1.2, 14.5, 'liso', ROJO);
  caja(0, 10, 3.1, 14.6, 0, 1.2, 'ladrillo', BR);
  // ground floor side piers
  caja(0, 0.25, 0, 3.1, 0, 1.2, 'ladrillo', BR2);
  caja(9.4, 10, 0, 3.1, 0, 1.2, 'ladrillo', BR2);
  // roof and parapets
  techo(0.2, 9.8, 1.2, 14.3, 14.32, 'concreto', 0x8b8780);
  caja(0, 0.2, 14.3, 14.6, 1.2, 14.5, 'liso', ROJO);
  caja(9.8, 10, 14.3, 14.6, 1.2, 14.5, 'liso', ROJO);
  caja(0.2, 9.8, 14.3, 14.6, 14.3, 14.5, 'liso', ROJO);
  caja(0, 0.25, 14.6, 14.68, 1.2, 14.5, 'concreto', 0x7d5a4c);
  caja(9.75, 10, 14.6, 14.68, 1.2, 14.5, 'concreto', 0x7d5a4c);
  caja(0.25, 9.75, 14.6, 14.68, 14.25, 14.5, 'concreto', 0x7d5a4c);

  // ---------- brick relief ----------
  caja(0, 10, 14.6, 14.8, -0.14, 1.2, 'ladrillo', BR2);
  caja(0, 10, 14.22, 14.32, -0.11, 0, 'ladrillo', BR2);
  caja(0, 10, 3.1, 3.3, -0.05, 0, 'ladrillo', BR2);
  const pil = [[0, 0.55], [2.62, 3.42], [5.45, 6.02], [9.55, 10]];
  for (const q of pil) caja(q[0], q[1], 3.95, 14.22, -0.08, 0, 'ladrillo', BR3);

  // ---------- small windows ----------
  const cols = [[0.95, 2.25], [3.78, 5.1]];
  const tonos = [0x59636a, 0x747d80, 0x8d9290, 0x77736e];
  for (let f = 0; f < 4; f++) {
    const y0 = 4.6 + f * PISO, y1 = y0 + 1.24;
    for (let c = 0; c < 2; c++) {
      const a = cols[c][0], b = cols[c][1];
      ventana('frente', a, b, y0, y1, 0, {vidrio: tonos[f], marco: MARCO, grosor: 0.06, saliente: 0.05});
      const m = a + (b - a) * (f === 3 ? 0.5 : 0.7);
      caja(m - 0.025, m + 0.025, y0, y1, -0.05, 0, 'metal', MARCO);
      caja(a - 0.1, b + 0.1, y0 - 0.14, y0, -0.1, 0, 'ladrillo', BR2);
      caja(a - 0.1, b + 0.1, y1, y1 + 0.18, -0.04, 0, 'ladrillo', BR2);
    }
  }

  // ---------- large windows, three lower floors ----------
  const X0 = 6.4, X1 = 9.15, W = X1 - X0;
  const tg = [0x7c8583, 0x868b89, 0x5d686b];
  for (let f = 0; f < 3; f++) {
    const y0 = 3.95 + f * PISO, y1 = y0 + 1.8;
    ventana('frente', X0, X1, y0, y1, 0, {vidrio: tg[f], marco: MARCO, grosor: 0.07, saliente: 0.06});
    caja(X0 - 0.12, X1 + 0.12, y0 - 0.16, y0, -0.13, 0, 'ladrillo', BR2);
    caja(X0 - 0.12, X1 + 0.12, y1, y1 + 0.2, -0.05, 0, 'ladrillo', BR2);
    if (f > 0) {
      for (const t of [0.24, 0.76]) {
        const m = X0 + W * t;
        caja(m - 0.025, m + 0.025, y0, y1, -0.05, 0, 'metal', MARCO);
      }
      caja(X0, X1, y0 + 0.42, y0 + 0.47, -0.05, 0, 'metal', MARCO);
    } else {
      // diamond lattice
      const h = y1 - y0, d = 0.014, z = -0.05;
      for (let s = -h + 0.2; s < W; s += 0.39) {
        const u0 = Math.max(0, s), u1 = Math.min(W, s + h);
        if (u1 - u0 < 0.08) continue;
        const v0 = u0 - s, v1 = u1 - s;
        cuad([X0 + u0, y0 + v0 - d, z], [X0 + u1, y0 + v1 - d, z],
             [X0 + u1, y0 + v1 + d, z], [X0 + u0, y0 + v0 + d, z], 'metal', 0xb4b5ae);
        cuad([X1 - u0, y0 + v0 - d, z], [X1 - u1, y0 + v1 - d, z],
             [X1 - u1, y0 + v1 + d, z], [X1 - u0, y0 + v0 + d, z], 'metal', 0xb4b5ae);
      }
    }
  }

  // ---------- arched window, top floor ----------
  const cx = (X0 + X1) / 2, R = W / 2, ys = 12.42, yb = 11.8, N = 18;
  pano('frente', X0, X1, yb, ys, -0.02, 'vidrio', 0x59646a);
  const P = (r, k, z) => {
    const t = Math.PI * k / N;
    return [cx - r * Math.cos(t), ys + r * Math.sin(t), z];
  };
  for (let k = 0; k < N; k++) {
    cuad([cx, ys, -0.02], P(R, k, -0.02), P(R, k + 1, -0.02), [cx, ys, -0.02], 'vidrio', 0x59646a);
    cuad(P(R - 0.07, k, -0.06), P(R, k, -0.06), P(R, k + 1, -0.06), P(R - 0.07, k + 1, -0.06), 'metal', MARCO);
    cuad(P(R, k, -0.1), P(R + 0.3, k, -0.1), P(R + 0.3, k + 1, -0.1), P(R, k + 1, -0.1), 'ladrillo', BR2);
    cuad(P(R, k, 0), P(R, k, -0.1), P(R, k + 1, -0.1), P(R, k + 1, 0), 'ladrillo', BR2);
    cuad(P(R + 0.3, k, 0), P(R + 0.3, k, -0.1), P(R + 0.3, k + 1, -0.1), P(R + 0.3, k + 1, 0), 'ladrillo', BR2);
  }
  caja(X0 - 0.3, X0, yb, ys, -0.1, 0, 'ladrillo', BR2);
  caja(X1, X1 + 0.3, yb, ys, -0.1, 0, 'ladrillo', BR2);
  caja(X0 - 0.3, X1 + 0.3, yb - 0.16, yb, -0.14, 0, 'ladrillo', BR2);
  caja(X0, X0 + 0.07, yb, ys, -0.06, 0, 'metal', MARCO);
  caja(X1 - 0.07, X1, yb, ys, -0.06, 0, 'metal', MARCO);
  caja(X0, X1, yb, yb + 0.07, -0.06, 0, 'metal', MARCO);
  caja(X0, X1, yb + 0.42, yb + 0.47, -0.05, 0, 'metal', MARCO);
  for (const o of [-0.68, 0.68]) {
    const top = ys + Math.sqrt(R * R - o * o);
    caja(cx + o - 0.025, cx + o + 0.025, yb, top - 0.02, -0.05, 0, 'metal', MARCO);
  }

  // ---------- small building name and emblem ----------
  aviso('frente', 5.3, 6.3, 3.42, 3.62, -0.02, 'EDIFICIO', {fondo: BR, tinta: 0x3a241b});
  caja(5.75, 5.85, 3.66, 3.86, -0.04, 0, 'metal', 0x3a2a22);

  // ---------- recessed ground floor ----------
  caja(0.25, 9.4, 0, 3.1, 1.1, 1.2, 'liso', CREMA);
  // left opening
  ventana('frente', 1.2, 3.7, 0.1, 2.8, 1.1, {vidrio: 0x2a2d30, marco: 0x2b2725, grosor: 0.08, nx: 4, ny: 2});
  // entrance door
  ventana('frente', 4.65, 5.65, 1.0, 2.98, 1.1, {vidrio: 0x25272a, marco: 0x2a211c, grosor: 0.09, nx: 2, ny: 1});
  aviso('frente', 5.78, 6.08, 2.4, 2.6, 1.08, '67', {fondo: 0x2b2826, tinta: 0xe8e2d0});
  // right window
  ventana('frente', 6.5, 8.7, 1.85, 2.95, 1.1, {vidrio: 0x33383b, marco: 0x2b2725, nx: 3, ny: 1});
  // semi-basement garage door
  pano('frente', 7.0, 9.1, 0.05, 1.35, 1.08, 'metal', NEGRO);
  for (let i = 0; i < 6; i++) caja(7.0, 9.1, 0.15 + i * 0.2, 0.18 + i * 0.2, 1.05, 1.1, 'metal', 0x3a3b3d);
  caja(6.9, 9.2, 1.35, 1.5, 0.95, 1.1, 'liso', 0xc9c4b5);

  // ---------- forecourt, entrance steps and railing ----------
  caja(0, 10, 0, 0.05, -1.45, 1.1, 'concreto', 0x9c9a94);
  for (let i = 0; i < 5; i++) {
    caja(4.5, 5.8, 0.05, 0.24 + i * 0.19, -1.0 + i * 0.28, i === 4 ? 1.1 : -0.72 + i * 0.28, 'concreto', 0xa9a59b);
  }
  caja(5.8, 6.0, 0.05, 1.2, -1.1, -0.2, 'liso', CREMA);
  caja(5.8, 6.0, 0.05, 1.85, -0.2, 1.1, 'liso', AMAR);
  caja(6.0, 6.85, 0.05, 1.3, -0.6, 1.1, 'liso', CREMA);
  caja(4.32, 4.5, 0.05, 1.2, -1.1, -0.2, 'liso', CREMA);
  caja(4.32, 4.5, 0.05, 1.85, -0.2, 1.1, 'liso', AMAR);
  caja(0, 3.85, 0.05, 0.3, -1.42, -1.27, 'liso', CREMA);
  caja(3.85, 4.25, 0.05, 1.9, -1.45, -1.2, 'liso', CREMA);
  baranda('frente', 0.03, 3.85, 0.3, -1.34, {alto: 1.6, color: NEGRO, cada: 0.15});
  aviso('frente', 3.9, 4.2, 1.45, 1.75, -1.47, 'AV 68', {fondo: 0xeeeeea, tinta: 0x222222});

  // ---------- rear facade (inferred) ----------
  for (let f = 0; f < 5; f++) {
    const y0 = f === 0 ? 1.2 : 4.4 + (f - 1) * PISO;
    for (const q of [[1.1, 2.9], [4.4, 5.6], [7.1, 8.9]]) {
      ventana('fondo', q[0], q[1], y0, y0 + 1.3, 14.44, {vidrio: 0x667075, marco: MARCO, nx: 2, ny: 1, saliente: 0.05});
      pano('fondo', q[0] + 0.05, q[1] - 0.05, y0 + 0.05, y0 + 1.25, 14.5, 'vidrio', 0x667075);
    }
  }
}
