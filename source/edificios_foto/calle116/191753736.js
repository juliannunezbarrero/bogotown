export const medidas = { ancho: 12.1, fondo: 22.3, alto: 13.1 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const BR = 0x9c5b43, BR2 = 0x874b37, BRL = 0x7d5243, GRIS = 0x66625b;
  const PIEDRA = 0xb8b0a0, ALU = 0x4b453e, VID = 0x4c5052;
  const H = 12.4, RY = 12.0, ZB = 18.5;
  // The street front is oblique: it runs from (0,0) to (11.8,5.5)
  const L = Math.sqrt(11.8 * 11.8 + 5.5 * 5.5);
  const dx = 11.8 / L, dz = 5.5 / L;
  const P = (u, y, d) => [u * dx + d * dz, y, u * dz - d * dx];
  const xr = z => 11.8 + 0.3 * (z - 5.5) / 16.6;

  // Helpers in facade coordinates: u along, y up, d outward
  const fq = (u0, u1, y0, y1, d, m, c) =>
    cuad(P(u0, y0, d), P(u1, y0, d), P(u1, y1, d), P(u0, y1, d), m, c);
  const marcoLados = (u0, u1, y0, y1, d0, d1, m, c) => {
    cuad(P(u0, y0, d0), P(u0, y0, d1), P(u0, y1, d1), P(u0, y1, d0), m, c);
    cuad(P(u1, y0, d1), P(u1, y0, d0), P(u1, y1, d0), P(u1, y1, d1), m, c);
    cuad(P(u0, y1, d1), P(u1, y1, d1), P(u1, y1, d0), P(u0, y1, d0), m, c);
    cuad(P(u0, y0, d0), P(u1, y0, d0), P(u1, y0, d1), P(u0, y0, d1), m, c);
  };
  const fb = (u0, u1, y0, y1, d0, d1, m, c) => {
    fq(u0, u1, y0, y1, d1, m, c);
    marcoLados(u0, u1, y0, y1, d0, d1, m, c);
  };
  const banda = (y0, y1, huecos) => {
    let u = 0;
    for (const h of huecos) {
      if (h[0] > u) fq(u, h[0], y0, y1, 0, 'ladrillo', BR);
      u = h[1];
    }
    fq(u, L, y0, y1, 0, 'ladrillo', BR);
  };

  // ---------- Massing ----------
  caja(0.4, 11.4, 0, 11.9, 6.4, 18.2, 'concreto', GRIS);
  cuad([0, 0, ZB], [0, 0, 0], [0, H, 0], [0, H, ZB], 'ladrillo', BRL);
  cuad([11.8, 0, 5.5], [xr(ZB), 0, ZB], [xr(ZB), H, ZB], [11.8, H, 5.5], 'concreto', GRIS);
  pano('fondo', 0, xr(ZB), 0, H, ZB, 'ladrillo', BRL);
  cuad([0, RY, 0], [11.8, RY, 5.5], [xr(ZB), RY, ZB], [0, RY, ZB], 'concreto', 0x77736c);

  // Low rear body
  const HR = 3.3;
  cuad([0, 0, 22.3], [0, 0, ZB], [0, HR, ZB], [0, HR, 22.3], 'ladrillo', BRL);
  cuad([xr(ZB), 0, ZB], [12.1, 0, 22.1], [12.1, HR, 22.1], [xr(ZB), HR, ZB], 'concreto', GRIS);
  cuad([12.1, 0, 22.1], [0, 0, 22.3], [0, HR, 22.3], [12.1, HR, 22.1], 'ladrillo', BRL);
  cuad([0, HR, ZB], [xr(ZB), HR, ZB], [12.1, HR, 22.1], [0, HR, 22.3], 'concreto', 0x77736c);

  // Parapet thickness and copings
  fb(0.1, L, 12.3, 12.45, -0.2, 0.08, 'concreto', 0x514740);
  fq(0.1, L, RY, 12.3, -0.2, 'ladrillo', BRL);
  caja(0, 0.2, RY, 12.44, 0.3, ZB, 'concreto', 0x5d544c);
  caja(0, xr(ZB), RY, 12.43, ZB - 0.2, ZB, 'concreto', 0x5d544c);
  cuad([11.6, H, 5.5], [11.8, H, 5.5], [xr(ZB), H, ZB], [xr(ZB) - 0.2, H, ZB], 'concreto', 0x5d544c);
  cuad([11.6, RY, 5.5], [xr(ZB) - 0.2, RY, ZB], [xr(ZB) - 0.2, H, ZB], [11.6, H, 5.5], 'concreto', GRIS);

  // ---------- Main facade ----------
  const A = [0.9, 3.1], B = [4.65, 6.59], C = [7.01, 8.95], D = [10.4, 12.3];
  const locales = [[0.45, 1.7], [2.0, 3.75], [4.0, 6.3], [6.6, 8.8], [9.05, 12.3]];
  const filas = [[4.1, 5.85], [6.9, 8.65], [9.65, 11.25]];
  const YL = 2.85;
  banda(0, YL, locales);
  banda(YL, 4.1, []);
  banda(4.1, 5.85, [A, B, C, D]);
  banda(5.85, 6.9, []);
  banda(6.9, 8.65, [A, B, C, D]);
  banda(8.65, 9.65, []);
  banda(9.65, 11.25, [A, B, C, D]);
  banda(11.25, 12.3, []);

  const G = 0.13, S = 0.06, R = -0.12;
  const vent = (w, y0, y1) => {
    const u0 = w[0], u1 = w[1];
    fq(u0, u1, y0, y1, R, 'vidrio', VID);
    fb(u0, u0 + G, y0, y1, R, S, 'concreto', PIEDRA);
    fb(u1 - G, u1, y0, y1, R, S, 'concreto', PIEDRA);
    fb(u0, u1, y1 - G, y1, R, S + 0.01, 'concreto', PIEDRA);
    fb(u0 - 0.05, u1 + 0.05, y0 - 0.03, y0 + G, R, S + 0.04, 'concreto', PIEDRA);
    const a = u0 + G, w1 = u1 - u0 - 2 * G, yt = y1 - G - 0.32;
    for (const f of [0.23, 0.77])
      fb(a + w1 * f - 0.025, a + w1 * f + 0.025, y0 + G, y1 - G, R, R + 0.05, 'metal', ALU);
    fb(a, u1 - G, yt - 0.02, yt + 0.02, R, R + 0.04, 'metal', ALU);
  };
  for (const f of filas) { vent(A, f[0], f[1]); vent(D, f[0], f[1]); }
  for (let i = 0; i < 2; i++) { vent(B, filas[i][0], filas[i][1]); vent(C, filas[i][0], filas[i][1]); }

  // Arched top-floor windows
  const N = 14, YS = 10.23, RA = 0.97;
  const anillo = (uc, r0, r1, d0, d1, m, c) => {
    for (let i = 0; i < N; i++) {
      const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
      const q = (r, t, d) => P(uc + r * Math.cos(t), YS + r * Math.sin(t), d);
      cuad(q(r0, t0, d1), q(r0, t1, d1), q(r1, t1, d1), q(r1, t0, d1), m, c);
      cuad(q(r1, t0, d1), q(r1, t1, d1), q(r1, t1, d0), q(r1, t0, d0), m, c);
      cuad(q(r0, t0, d0), q(r0, t1, d0), q(r0, t1, d1), q(r0, t0, d1), m, c);
    }
  };
  for (const w of [B, C]) {
    const uc = (w[0] + w[1]) / 2, y0 = 9.65;
    fq(w[0], w[1], y0, YS + 0.02, R, 'vidrio', VID);
    for (let i = 0; i < N; i++) {
      const t0 = Math.PI * (1 - i / N), t1 = Math.PI * (1 - (i + 1) / N);
      const a = uc + RA * Math.cos(t0), b = uc + RA * Math.cos(t1);
      const ya = YS + Math.max(0.03, RA * Math.sin(t0)), yb = YS + Math.max(0.03, RA * Math.sin(t1));
      cuad(P(a, YS, R), P(b, YS, R), P(b, yb, R), P(a, ya, R), 'vidrio', VID);
      cuad(P(a, ya, 0), P(b, yb, 0), P(b, 11.25, 0), P(a, 11.25, 0), 'ladrillo', BR);
    }
    anillo(uc, RA - G, RA, R, S, 'concreto', PIEDRA);
    anillo(uc, RA, RA + 0.2, 0, 0.12, 'ladrillo', BR2);
    fb(w[0], w[0] + G, y0, YS, R, S, 'concreto', PIEDRA);
    fb(w[1] - G, w[1], y0, YS, R, S, 'concreto', PIEDRA);
    fb(w[0] - 0.02, w[1] + 0.02, y0 - 0.03, y0 + G, R, S + 0.04, 'concreto', PIEDRA);
    fb(w[0] + G, w[1] - G, YS - 0.03, YS + 0.03, R, R + 0.05, 'metal', ALU);
    for (const f of [-0.4, 0.4])
      fb(uc + f - 0.025, uc + f + 0.025, y0 + G, YS, R, R + 0.05, 'metal', ALU);
    // Fanlight bars
    for (const t of [0.25, 0.5, 0.75]) {
      const c = Math.cos(Math.PI * t), s = Math.sin(Math.PI * t), k = 0.025, r = RA - G;
      cuad(P(uc - s * k, YS + c * k, R + 0.04), P(uc + s * k, YS - c * k, R + 0.04),
        P(uc + r * c + s * k, YS + r * s - c * k, R + 0.04),
        P(uc + r * c - s * k, YS + r * s + c * k, R + 0.04), 'metal', ALU);
    }
    // Brick ribs running down from the arches
    fb(w[0] - 0.2, w[0], 3.95, YS, 0, 0.12, 'ladrillo', BR2);
    fb(w[1], w[1] + 0.2, 3.95, YS, 0, 0.12, 'ladrillo', BR2);
  }

  // Round medallion between the arches
  for (let i = 0; i < 4; i++) {
    const h = 0.17, um = 6.8, ym = 11.65;
    const q = k => P(um + h * Math.cos(k * Math.PI / 4), ym + h * Math.sin(k * Math.PI / 4), 0.03);
    cuad(P(um, ym, 0.03), q(2 * i), q(2 * i + 1), q(2 * i + 2), 'concreto', PIEDRA);
  }

  // Toothed brickwork at both edges
  for (let i = 0; i < 32; i++) {
    const y = 4.1 + i * 0.255;
    fb(12.68, 12.82, y, y + 0.12, 0, 0.05, 'ladrillo', 0x5f3529);
    fb(0.12, 0.26, y, y + 0.12, 0, 0.05, 'ladrillo', 0x5f3529);
  }

  // ---------- Ground floor ----------
  const cortina = (w, c, c2) => {
    fq(w[0], w[1], 0, YL, -0.15, 'metal', c);
    marcoLados(w[0], w[1], 0, YL, -0.15, 0, 'liso', 0x7c6a55);
    for (let y = 0.15; y < YL - 0.05; y += 0.17)
      fq(w[0], w[1], y, y + 0.035, -0.14, 'metal', c2);
  };
  cortina(locales[0], 0x7f7a62, 0x5f5b49);
  fb(1.05, 1.1, 0, YL, -0.15, -0.1, 'metal', 0x55513f);
  cortina(locales[4], 0xa39a70, 0x7f774f);
  fb(10.65, 10.72, 0, YL, -0.15, -0.08, 'metal', 0x8a8158);

  const RP = -0.5;
  for (let k = 1; k < 4; k++) {
    const w = locales[k];
    fq(w[0], w[1], 0, YL, RP, 'vidrio', 0x33383a);
    marcoLados(w[0], w[1], 0, YL, RP, 0, 'liso', 0x5c5046);
    fb(w[0], w[1], YL - 0.28, YL, RP, -0.05, 'metal', k === 3 ? 0x2f7a43 : 0x6d6a64);
    const n = 3;
    for (let i = 1; i < n; i++) {
      const u = w[0] + (w[1] - w[0]) * i / n;
      fb(u - 0.025, u + 0.025, 0, YL - 0.28, RP, RP + 0.06, 'metal', 0x8b8b88);
    }
  }
  // Goods against the hardware shop window
  const cols = [0xc9a227, 0xa8402f, 0x3f6f9a, 0xd0c8b0, 0x4f7f4a];
  for (let j = 0; j < 5; j++) {
    fb(2.02, 3.1, 0.35 + j * 0.42, 0.39 + j * 0.42, RP, RP + 0.16, 'metal', 0x8a7a58);
    for (let i = 0; i < 5; i++)
      fb(2.07 + i * 0.2, 2.21 + i * 0.2, 0.39 + j * 0.42, 0.6 + j * 0.42, RP, RP + 0.12, 'liso', cols[(i * 2 + j * 3) % 5]);
  }
  // Display cabinets of the household shop
  for (const u of [4.1, 5.45]) {
    fb(u, u + 0.75, 0, 1.95, RP, -0.1, 'metal', 0xc4c6c4);
    fq(u + 0.06, u + 0.69, 0.25, 1.85, -0.09, 'vidrio', 0x66706f);
    for (let j = 1; j < 4; j++) fq(u + 0.06, u + 0.69, 0.25 + j * 0.4, 0.29 + j * 0.4, -0.08, 'metal', 0xd4d4d0);
  }
  // Jewellery shop: red side panel, counter and vertical sign
  fb(6.62, 7.05, 0, 2.5, RP, -0.1, 'liso', 0xa8322f);
  fq(6.68, 6.99, 1.2, 1.9, -0.09, 'liso', 0xd9d4c8);
  fb(7.25, 8.3, 0, 0.95, RP, -0.2, 'metal', 0xb8bcba);
  fq(7.3, 8.25, 0.4, 0.9, -0.19, 'vidrio', 0x7b8a8c);
  fb(8.5, 8.78, 1.0, 2.5, RP, 0.02, 'liso', 0xdedfd9);
  for (let i = 0; i < 6; i++) fq(8.56, 8.72, 1.12 + i * 0.22, 1.24 + i * 0.22, 0.03, 'liso', 0x3b7f8c);
  // Yellow painted pier
  fq(1.72, 1.98, 0, YL, 0.015, 'liso', 0xc4a03a);
  for (let i = 0; i < 6; i++) fq(1.78, 1.92, 0.7 + i * 0.3, 0.88 + i * 0.3, 0.025, 'liso', 0x3a3022);

  // ---------- Signs lettered on the oblique plane ----------
  const F = { A: '25755', C: '34443', D: '65556', E: '74647', F: '74644', G: '34553', H: '55755',
    I: '72227', J: '11152', L: '44447', N: '65555', O: '75557', R: '65655', S: '34216', T: '72222',
    Y: '55222', '&': '25253' };
  const runs = [[], [[2, 3]], [[1, 2]], [[1, 3]], [[0, 1]], [[0, 1], [2, 3]], [[0, 2]], [[0, 3]]];
  const texto = (s, u0, u1, y0, y1, d, c) => {
    const w = (u1 - u0) / (4 * s.length - 1), h = (y1 - y0) / 5;
    for (let i = 0; i < s.length; i++) {
      const g = F[s[i]];
      if (!g) continue;
      for (let r = 0; r < 5; r++)
        for (const t of runs[+g[r]])
          fq(u0 + (4 * i + t[0]) * w, u0 + (4 * i + t[1]) * w, y1 - (r + 1) * h, y1 - r * h, d, 'liso', c);
    }
  };
  fb(1.95, 4.1, 2.9, 3.85, 0, 0.1, 'liso', 0xd8cf3c);
  texto('FERROELECTRICOS', 2.05, 4.0, 3.46, 3.74, 0.112, 0x27452c);
  fq(2.2, 3.85, 3.24, 3.31, 0.112, 'liso', 0x9a3a2a);
  fq(2.35, 3.7, 3.05, 3.12, 0.112, 'liso', 0x27452c);

  fb(4.18, 6.35, 2.9, 3.85, 0, 0.1, 'liso', 0x2b3c6b);
  texto('ASEO & HOGAR', 4.28, 6.25, 3.4, 3.72, 0.112, 0xf0f0ea);
  fq(4.4, 6.1, 3.06, 3.22, 0.112, 'liso', 0x7fa6c9);

  fb(6.5, 8.95, 2.9, 3.85, 0, 0.1, 'liso', 0xcfdccb);
  texto('JOYERIA Y RELOJERIA', 6.6, 8.85, 3.5, 3.74, 0.112, 0x24583a);
  fq(6.9, 8.5, 3.32, 3.39, 0.112, 'liso', 0x4d7d62);
  fq(6.5, 8.95, 2.9, 3.2, 0.112, 'liso', 0x3c8c4b);

  fb(10.55, 11.85, 2.7, 3.8, 0, 0.06, 'liso', 0xe6e2da);
  texto('ARRIENDO', 10.65, 11.75, 3.48, 3.7, 0.072, 0xb8332c);
  texto('LOCAL', 10.85, 11.55, 3.2, 3.4, 0.072, 0xb8332c);
  fq(10.7, 11.7, 3.0, 3.08, 0.072, 'liso', 0x35353a);
  fq(10.7, 11.7, 2.82, 2.9, 0.072, 'liso', 0x35353a);

  // Food poster on the right pier
  fb(12.42, 12.92, 1.35, 2.5, 0, 0.05, 'liso', 0x25211f);
  fq(12.5, 12.75, 2.1, 2.35, 0.06, 'liso', 0xc98a3f);
  fq(12.6, 12.85, 1.75, 1.98, 0.06, 'liso', 0xb9683a);
  fq(12.5, 12.75, 1.45, 1.64, 0.06, 'liso', 0xd2b27a);

  // ---------- Rear windows (inferred) ----------
  for (const y of [4.1, 6.9, 9.65])
    for (const x of [1.2, 5.1, 9.0])
      ventana('fondo', x, x + 1.8, y, y + 1.45, ZB, { vidrio: VID, marco: PIEDRA, nx: 2, ny: 1 });

  // ---------- Rooftop water tanks ----------
  const tanque = (cx, cz, r, y1) => {
    const n = 12;
    const q = (k, y, e) => [cx + e * Math.cos(k * 2 * Math.PI / n), y, cz + e * Math.sin(k * 2 * Math.PI / n)];
    for (let i = 0; i < n; i++) {
      cuad(q(i, RY, r), q(i + 1, RY, r), q(i + 1, y1 - 0.2, r), q(i, y1 - 0.2, r), 'liso', 0x292a2c);
      cuad(q(i, y1 - 0.2, r), q(i + 1, y1 - 0.2, r), q(i + 1, y1, r * 0.4), q(i, y1, r * 0.4), 'liso', 0x323335);
    }
    techo(cx - r * 0.38, cx + r * 0.38, cz - r * 0.38, cz + r * 0.38, y1, 'liso', 0x323335);
  };
  tanque(6.9, 5.2, 0.6, 13.1);
  tanque(1.9, 3.0, 0.5, 12.85);
}
