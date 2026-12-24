export const medidas = { ancho: 61.7, fondo: 30.8, alto: 32 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CON = 0xa39882, CON2 = 0x8d8370, CLARO = 0xb5ab96, JUNTA = 0x746b5b;
  const LAD = 0xa65a42, VID = 0x5f7f90, MAR = 0xdfe5e6, OSC = 0x2b2c2e;
  const N = 12, H = 2.5;

  // ---------- Main volumes ----------
  caja(0.2, 43.5, 0, 30, 17.85, 25.95, 'concreto', CON2);
  caja(43.4, 48.2, 0, 31, 12.25, 16.5, 'concreto', CON);
  caja(43.4, 54.6, 0, 31, 16.4, 25.95, 'concreto', CON);
  caja(54.6, 60.85, 0, 31.5, 16.4, 25.95, 'concreto', CON);
  caja(47.65, 60.85, 0, 31, 25.95, 30.65, 'concreto', CON);

  // Chamfered corner beside the projecting bay
  cuad([48.2, 0, 12.25], [49.8, 0, 16.4], [49.8, 31, 16.4], [48.2, 31, 12.25], 'concreto', CLARO);
  cuad([48.2, 31, 12.25], [49.8, 31, 16.4], [48.2, 31, 16.4], [48.2, 31, 13.5], 'concreto', CON2);

  // ---------- Roofs and parapets ----------
  techo(0.4, 43.4, 18.05, 25.75, 30.03, 'concreto', 0x77756f);
  caja(0.2, 43.4, 30, 30.6, 17.85, 18.05, 'ladrillo', LAD);
  caja(0.2, 43.4, 30, 30.6, 25.75, 25.95, 'ladrillo', LAD);
  caja(0.2, 0.4, 30, 30.6, 18.05, 25.75, 'ladrillo', LAD);
  techo(43.6, 54.5, 16.5, 25.8, 31.03, 'concreto', 0x77756f);
  caja(43.4, 48.2, 31, 31.4, 12.25, 12.45, 'concreto', CON2);
  caja(43.4, 43.6, 31, 31.4, 12.45, 25.95, 'concreto', CON2);
  caja(48.0, 48.2, 31, 31.4, 12.45, 16.4, 'concreto', CON2);
  caja(48.2, 54.6, 31, 31.4, 16.4, 16.6, 'concreto', CON2);
  caja(43.6, 47.65, 31, 31.4, 25.75, 25.95, 'concreto', CON2);
  caja(47.65, 60.85, 31, 31.4, 30.45, 30.65, 'concreto', CON2);
  caja(47.65, 47.85, 31, 31.4, 25.95, 30.45, 'concreto', CON2);
  caja(60.65, 60.85, 31, 31.4, 25.95, 30.45, 'concreto', CON2);
  caja(54.6, 60.85, 31.5, 31.95, 16.4, 16.6, 'concreto', CON2);
  caja(60.65, 60.85, 31.5, 31.95, 16.6, 25.95, 'concreto', CON2);
  caja(54.6, 54.8, 31.5, 31.95, 16.6, 25.95, 'concreto', CON2);
  caja(54.8, 60.65, 31.5, 31.95, 25.75, 25.95, 'concreto', CON2);
  caja(20, 24, 30, 31.4, 21, 24.5, 'concreto', CON);

  // Framed window with a centre mullion
  const vent = (cara, c, w, y0, y1, p, s) => {
    ventana(cara, c - w / 2, c + w / 2, y0, y1, p, { vidrio: VID, marco: MAR });
    pano(cara, c - 0.035, c + 0.035, y0, y1, p + s * 0.05, 'liso', MAR);
  };
  // Cheap window for barely visible sides
  const barata = (cara, c, w, y0, y1, p, s) => {
    pano(cara, c - w / 2, c + w / 2, y0, y1, p + s * 0.03, 'liso', MAR);
    pano(cara, c - w / 2 + 0.07, c + w / 2 - 0.07, y0 + 0.07, y1 - 0.07, p + s * 0.05, 'vidrio', VID);
  };

  // ---------- Set-back long wing ----------
  const M = 43.2 / 5;
  pano('frente', 0.2, 43.4, 28.85, 30, 17.83, 'ladrillo', LAD);
  pano('fondo', 0.2, 43.4, 28.85, 30, 25.97, 'ladrillo', LAD);
  for (let m = 0; m < 5; m++) {
    const x = 0.2 + m * M;
    pano('frente', x + 5.2, x + 6.1, 0, 28.85, 17.83, 'ladrillo', LAD);
    pano('fondo', x + 5.2, x + 6.1, 0, 28.85, 25.97, 'ladrillo', LAD);
    for (let f = 0; f < N; f++) {
      const y = f * H;
      const cs = [1.4, 4.2, 7.1];
      for (let k = 0; k < 3; k++) {
        if (f === 0 && m === 2 && k === 1) {
          ventana('frente', x + 3.2, x + 5.1, 0.05, 2.25, 17.85, { vidrio: VID, marco: 0x55585a, nx: 2 });
        } else {
          vent('frente', x + cs[k], 1.4, y + 0.9, y + 2.2, 17.85, -1);
        }
        barata('fondo', x + cs[k], 1.4, y + 0.9, y + 2.2, 25.95, 1);
      }
    }
  }
  for (let f = 1; f < N; f++) {
    const y = f * H;
    pano('frente', 0.2, 43.4, y - 0.03, y + 0.03, 17.81, 'liso', JUNTA);
    pano('izq', 17.85, 25.95, y - 0.03, y + 0.03, 0.18, 'liso', JUNTA);
  }
  for (let f = 0; f < N; f++) {
    barata('izq', 21.9, 1.2, f * H + 0.9, f * H + 2.2, 0.2, -1);
  }

  // ---------- Projecting bay: two windows and a brick stripe ----------
  pano('frente', 45.35, 46.25, 0, 31.4, 12.23, 'ladrillo', LAD);
  pano('frente', 43.6, 45.2, 30.3, 31.1, 12.23, 'liso', 0x6d6b66);
  for (let f = 0; f < N; f++) {
    const y = f * H;
    vent('frente', 44.62, 1.36, y + 0.9, y + 2.25, 12.25, -1);
    vent('frente', 46.98, 1.36, y + 0.9, y + 2.25, 12.25, -1);
    if (f > 0) {
      pano('frente', 43.4, 45.35, y - 0.03, y + 0.03, 12.23, 'liso', JUNTA);
      pano('frente', 46.25, 48.2, y - 0.03, y + 0.03, 12.23, 'liso', JUNTA);
      pano('izq', 12.25, 17.85, y - 0.03, y + 0.03, 43.38, 'liso', JUNTA);
    }
    // Pale formwork patches
    pano('izq', 12.8, 14.7, y + 0.35, y + 2.2, 43.38, 'concreto', CLARO);
    pano('izq', 15.1, 17.2, y + 0.35, y + 2.2, 43.38, 'concreto', CLARO);
  }

  // ---------- Blank concrete front of the head ----------
  pano('frente', 55.55, 56.15, 0, 30.6, 16.38, 'ladrillo', LAD);
  caja(56.2, 56.35, 0, 31.2, 16.25, 16.42, 'metal', 0xc9a85c);
  for (let f = 0; f < N; f++) {
    const y = f * H;
    if (f > 0) pano('frente', 49.8, 60.85, y - 0.03, y + 0.03, 16.37, 'liso', JUNTA);
    for (let k = 0; k < 3; k++) {
      pano('frente', 50.1 + k * 1.1, 51.0 + k * 1.1, y + 0.3, y + 2.2, 16.38, 'concreto', CLARO);
      pano('frente', 56.7 + k * 1.35, 57.8 + k * 1.35, y + 0.3, y + 2.2, 16.38, 'concreto', CLARO);
    }
    vent('frente', 54.4, 0.8, y + 1.0, y + 2.1, 16.4, -1);
  }

  // ---------- Right side ----------
  pano('der', 16.4, 30.65, 30, 31, 60.87, 'ladrillo', LAD);
  const zs = [20, 27];
  for (let k = 0; k < 2; k++) {
    const z = zs[k];
    pano('der', z - 0.45, z + 0.45, 0, 30, 60.87, 'ladrillo', LAD);
    for (let f = 0; f < N; f++) {
      vent('der', z - 1.25, 1.4, f * H + 0.9, f * H + 2.2, 60.85, 1);
      vent('der', z + 1.25, 1.4, f * H + 0.9, f * H + 2.2, 60.85, 1);
    }
  }
  for (let f = 1; f < N; f++) {
    pano('der', 16.4, 30.65, f * H - 0.03, f * H + 0.03, 60.86, 'liso', JUNTA);
    pano('fondo', 47.65, 60.85, f * H - 0.03, f * H + 0.03, 30.67, 'liso', JUNTA);
  }

  // ---------- Back of the head ----------
  const xb = [51, 57.5];
  for (let k = 0; k < 2; k++) {
    pano('fondo', xb[k] - 0.45, xb[k] + 0.45, 0, 31, 30.67, 'ladrillo', LAD);
    for (let f = 0; f < N; f++) {
      barata('fondo', xb[k] - 1.3, 1.4, f * H + 0.9, f * H + 2.2, 30.65, 1);
      barata('fondo', xb[k] + 1.3, 1.4, f * H + 0.9, f * H + 2.2, 30.65, 1);
    }
  }

  // ---------- Low oblique wing, concrete frame under construction ----------
  const A = [43.4, 7.25], B = [49.7, 0.15], C = [60.55, 11.3];
  const D = [60.8, 16.4], E = [52.1, 16.4], F = [48.2, 11.5];
  const mez = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  const P = (s, t) => mez(mez(A, B, s), mez(F, C, s), t);
  const v = (p, y) => [p[0], y, p[1]];
  const muro = (p, q, y0, y1, mat, col) => cuad(v(p, y0), v(q, y0), v(q, y1), v(p, y1), mat, col);
  const losa = (y0, y1, mat, col, arriba) => {
    const pts = [A, B, C, D, E, F];
    for (let i = 0; i < 6; i++) muro(pts[i], pts[(i + 1) % 6], y0, y1, mat, col);
    cuad(v(A, y1), v(B, y1), v(C, y1), v(F, y1), mat, arriba);
    cuad(v(F, y1), v(C, y1), v(D, y1), v(E, y1), mat, arriba);
    cuad(v(A, y0), v(B, y0), v(C, y0), v(F, y0), mat, 0x5b564d);
    cuad(v(F, y0), v(C, y0), v(D, y0), v(E, y0), mat, 0x5b564d);
  };
  losa(0, 0.15, 'concreto', 0x8c877c, 0x7d786e);
  losa(2.9, 3.35, 'concreto', 0x9b9588, 0x827d72);
  losa(6.1, 6.55, 'concreto', 0x9b9588, 0x827d72);
  losa(9.3, 9.5, 'liso', 0x6a5136, 0x8b7355);

  // Concrete columns
  const ss = [0.07, 0.5, 0.93], ts = [0.08, 0.5, 0.92];
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
    const c = P(ss[i], ts[j]);
    caja(c[0] - 0.28, c[0] + 0.28, 0, 9.4, c[1] - 0.28, c[1] + 0.28, 'concreto', 0xa39f94);
    // Starter bars above the deck
    for (let k = -1; k <= 1; k += 2) {
      caja(c[0] + k * 0.18 - 0.025, c[0] + k * 0.18 + 0.025, 9.4, 10.4, c[1] - 0.025, c[1] + 0.025, 'metal', 0x6b4a38);
    }
  }
  caja(59.9, 60.5, 0, 9.4, 14.6, 15.2, 'concreto', 0xa39f94);

  // Dark, unfinished interior
  muro(P(0.12, 0.6), P(0.88, 0.6), 0.1, 6.2, 'liso', OSC);
  muro(P(0.4, 0.3), P(0.4, 0.6), 0.1, 6.2, 'concreto', 0x6d6a63);
  muro(P(0.88, 0.2), P(0.88, 0.42), 3.3, 5.5, 'liso', 0x343b45);
  muro(P(0.12, 0.75), P(0.88, 0.75), 6.5, 9.35, 'liso', 0x3a3630);

  // Shoring props, braces and deck edge posts
  const lado = (a, b, n) => {
    for (let i = 0; i < n; i++) {
      const p = mez(a, b, (i + 0.5) / n), q = mez(a, b, (i + 1.3) / n);
      caja(p[0] - 0.04, p[0] + 0.04, 6.5, 9.35, p[1] - 0.04, p[1] + 0.04, 'metal', 0x80613f);
      if (i < n - 1) {
        cuad(v(p, 6.55), v(p, 6.63), v(q, 9.35), v(q, 9.27), 'metal', 0x6f655a);
        cuad(v(p, 9.27), v(p, 9.35), v(q, 6.63), v(q, 6.55), 'metal', 0x6f655a);
      }
    }
    const nb = Math.ceil(n / 2);
    for (let i = 0; i <= nb; i++) {
      const p = mez(a, b, i / nb);
      caja(p[0] - 0.03, p[0] + 0.03, 9.4, 10.4, p[1] - 0.03, p[1] + 0.03, 'metal', 0x7a5a3c);
    }
    muro(a, b, 10.3, 10.37, 'metal', 0x9a7a4c);
    muro(a, b, 9.85, 9.91, 'metal', 0x9a7a4c);
  };
  lado(P(0.05, 0.05), P(0.95, 0.05), 9);
  lado(P(0.95, 0.05), P(0.95, 0.95), 13);
  lado(P(0.05, 0.05), P(0.05, 0.9), 6);
}
