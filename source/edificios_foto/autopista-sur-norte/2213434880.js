export const medidas = { ancho: 25.9, fondo: 26.1, alto: 9.2 }; // metres
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const NEGRO = 0x222429, NEGRO2 = 0x2c2f35, JUNTA = 0x3b3f46, VID = 0x35414a, MARCO = 0x17181b;
  const GRIS = 0xb3b8bc, GRIS2 = 0x8d9296, CUB = 0x75787a, PLATA = 0xe2e6ea, BASE = 0x6d6e6e;

  // ---------- helper for walls in any direction (A to B, outward normal = (dz,-dx)) ----------
  const muro = (A, B) => {
    const L = Math.hypot(B[0] - A[0], B[1] - A[1]);
    const dx = (B[0] - A[0]) / L, dz = (B[1] - A[1]) / L;
    const P = (s, y, o) => [A[0] + dx * s + dz * o, y, A[1] + dz * s - dx * o];
    const r = (s0, s1, y0, y1, o, m, c) =>
      cuad(P(s0, y0, o), P(s1, y0, o), P(s1, y1, o), P(s0, y1, o), m, c);
    const b = (s0, s1, y0, y1, o0, o1, m, c) => {
      r(s0, s1, y0, y1, o1, m, c);
      r(s0, s1, y0, y1, o0, m, c);
      cuad(P(s0, y0, o0), P(s0, y0, o1), P(s0, y1, o1), P(s0, y1, o0), m, c);
      cuad(P(s1, y0, o0), P(s1, y0, o1), P(s1, y1, o1), P(s1, y1, o0), m, c);
      cuad(P(s0, y1, o0), P(s1, y1, o0), P(s1, y1, o1), P(s0, y1, o1), m, c);
      cuad(P(s0, y0, o0), P(s1, y0, o0), P(s1, y0, o1), P(s0, y0, o1), m, c);
    };
    // glazing with mullions
    const g = (s0, s1, y0, y1, o, nx, ny) => {
      r(s0, s1, y0, y1, o, 'vidrio', VID);
      const t = 0.035;
      for (let i = 0; i <= nx; i++) {
        const s = s0 + t + (s1 - s0 - 2 * t) * i / nx;
        r(s - t, s + t, y0, y1, o + 0.04, 'metal', MARCO);
      }
      for (let j = 0; j <= ny; j++) {
        const y = y0 + t + (y1 - y0 - 2 * t) * j / ny;
        r(s0, s1, y - t, y + t, o + 0.045, 'metal', MARCO);
      }
    };
    return { L, P, r, b, g };
  };

  // ================= FRONT LEFT VOLUME (Mercedes-Benz) =================
  caja(0.3, 12.2, 0, 6.4, 1.7, 4.6, 'liso', NEGRO);
  caja(0.3, 12.2, 4.8, 6.6, 1.2, 1.7, 'liso', NEGRO);
  caja(0.3, 0.5, 6.4, 6.6, 1.7, 4.6, 'liso', NEGRO);
  caja(12.0, 12.2, 6.4, 6.6, 1.7, 2.6, 'liso', NEGRO);
  techo(0.5, 12.0, 1.7, 4.6, 6.42, 'concreto', CUB);
  // solid left end with curved lower edge
  caja(0.3, 1.2, 0, 4.8, 1.2, 1.7, 'liso', NEGRO);
  const N = 14;
  const arco = i => {
    const a = Math.PI / 2 * i / N;
    return [5.5 - 4.3 * Math.cos(a), 4.8 * Math.sin(a)];
  };
  for (let i = 0; i < N; i++) {
    const p = arco(i), q = arco(i + 1);
    if (i < N - 1) cuad([p[0], p[1], 1.2], [q[0], q[1], 1.2], [q[0], 4.8, 1.2], [p[0], 4.8, 1.2], 'liso', NEGRO);
    cuad([p[0], p[1], 1.2], [q[0], q[1], 1.2], [q[0], q[1], 1.7], [p[0], p[1], 1.7], 'liso', NEGRO2);
  }
  // columns, plinth and recessed glazing
  caja(6.5, 7.0, 0, 4.8, 1.3, 1.7, 'liso', NEGRO);
  caja(11.5, 12.2, 0, 4.8, 1.2, 1.7, 'liso', NEGRO);
  caja(1.2, 11.5, 0, 0.25, 1.45, 1.7, 'concreto', 0x45474a);
  ventana('frente', 1.25, 6.5, 0.25, 4.78, 1.7, { vidrio: VID, marco: MARCO, nx: 4, ny: 2 });
  ventana('frente', 7.0, 11.5, 0.25, 4.78, 1.7, { vidrio: VID, marco: MARCO, nx: 4, ny: 2 });
  // returns
  ventana('der', 1.95, 4.75, 0.25, 4.6, 12.2, { vidrio: VID, marco: MARCO, nx: 2, ny: 2 });
  ventana('izq', 2.5, 4.3, 0.25, 3.2, 0.3, { vidrio: VID, marco: MARCO, nx: 2, ny: 1 });

  // sign
  aviso('frente', 4.25, 11.65, 5.1, 6.15, 1.17, 'Mercedes-Benz', { fondo: NEGRO, tinta: PLATA });

  // three-pointed star
  const cx = 2.2, cy = 5.05, R = 0.98, Ri = 0.86, M = 28;
  for (let i = 0; i < M; i++) {
    const a = 2 * Math.PI * i / M, b = 2 * Math.PI * (i + 1) / M;
    const pt = (r, t, z) => [cx + r * Math.cos(t), cy + r * Math.sin(t), z];
    cuad(pt(Ri, a, 1.1), pt(R, a, 1.1), pt(R, b, 1.1), pt(Ri, b, 1.1), 'metal', PLATA);
    cuad(pt(R, a, 1.1), pt(R, b, 1.1), pt(R, b, 1.2), pt(R, a, 1.2), 'metal', GRIS);
    cuad(pt(Ri, a, 1.1), pt(Ri, b, 1.1), pt(Ri, b, 1.2), pt(Ri, a, 1.2), 'metal', GRIS);
  }
  for (let k = 0; k < 3; k++) {
    const a = Math.PI / 2 + k * 2 * Math.PI / 3, d = Math.PI / 3;
    cuad([cx, cy, 1.12],
      [cx + 0.17 * Math.cos(a - d), cy + 0.17 * Math.sin(a - d), 1.12],
      [cx + 0.9 * Math.cos(a), cy + 0.9 * Math.sin(a), 1.12],
      [cx + 0.17 * Math.cos(a + d), cy + 0.17 * Math.sin(a + d), 1.12], 'metal', PLATA);
  }
  caja(cx - 0.06, cx + 0.06, cy - 0.06, cy + 0.06, 1.13, 1.2, 'metal', PLATA);

  // ================= TALL BLACK BLOCK BEHIND THE SIGN =================
  caja(6.9, 12.24, 6.4, 8.6, 2.6, 8, 'liso', NEGRO);
  techo(7.1, 12.04, 2.8, 7.8, 8.61, 'concreto', 0x4b4d50);
  pano('frente', 6.9, 12.24, 8.42, 8.45, 2.58, 'metal', JUNTA);
  for (let i = 1; i < 4; i++) {
    const x = 6.9 + 5.34 * i / 4;
    pano('frente', x - 0.012, x + 0.012, 6.6, 8.42, 2.58, 'metal', JUNTA);
  }

  // ================= GREY UPPER VOLUME =================
  caja(5, 12.2, 0, 7.6, 4.6, 19.8, 'liso', GRIS);
  techo(5.15, 12.05, 8, 19.65, 7.62, 'metal', 0x9a9ea1);
  caja(4.92, 5.05, 7.35, 7.7, 4.6, 19.8, 'metal', GRIS2);
  for (let i = 0; i < 5; i++) {
    const z = 5.2 + i * 2.9;
    ventana('izq', z, z + 2.4, 5.7, 6.8, 5, { vidrio: 0x66737b, marco: GRIS2, nx: 3 });
  }
  pano('frente', 5, 6.9, 6.95, 6.99, 4.58, 'metal', GRIS2);

  // ================= LOW LEFT WING =================
  caja(0.4, 8.2, 0, 5, 4.6, 25.2, 'liso', 0xa2a7aa);
  techo(0.5, 5, 4.7, 25.1, 5.02, 'metal', 0x92979a);
  caja(0.3, 0.42, 3.9, 5.12, 4.6, 25.2, 'metal', GRIS);
  pano('izq', 4.6, 25.2, 4.48, 4.51, 0.28, 'metal', GRIS2);
  caja(0.32, 0.42, 0, 0.8, 4.6, 25.2, 'concreto', BASE);
  for (let i = 0; i < 5; i++) {
    const z = 4.6 + i * 4.12;
    caja(0.3, 0.42, 0, 3.9, z, z + 0.4, 'concreto', 0xbfc2c3);
    ventana('izq', z + 0.55, z + 3.97, 0.85, 3.75, 0.4, { vidrio: VID, marco: 0x4a4e52, nx: 4, ny: 2 });
  }
  caja(0.3, 0.42, 0, 3.9, 24.8, 25.2, 'concreto', 0xbfc2c3);
  // back of the wing
  for (let i = 0; i < 3; i++)
    ventana('fondo', 0.9 + i * 2.4, 2.7 + i * 2.4, 2, 3.6, 25.2, { vidrio: VID, marco: 0x4a4e52, nx: 2 });
  ventana('der', 20.6, 24.6, 2, 3.6, 8.2, { vidrio: VID, marco: 0x4a4e52, nx: 4 });

  // ================= RIGHT VOLUME (Motorysa) =================
  const A = [12.2, 5.05], B = [16.7, 5.05], C = [25.8, 9.5], D = [25.8, 18.5], E = [12.2, 19.8], F = [16.7, 19.37];
  const H = 8.2, HV = 5.9;
  const m1 = muro(A, B), m2 = muro(B, C), m3 = muro(C, D), m4 = muro(D, E), m5 = muro(E, A);
  caja(12.3, 25.4, 0, 7.7, 10, 18, 'liso', NEGRO);
  const p3 = (p, y) => [p[0], y, p[1]];
  cuad(p3(A, 7.8), p3(B, 7.8), p3(F, 7.8), p3(E, 7.8), 'concreto', CUB);
  cuad(p3(B, 7.8), p3(C, 7.8), p3(D, 7.8), p3(F, 7.8), 'concreto', CUB);

  // straight stretch
  m1.r(0, m1.L, 0, HV, -0.36, 'liso', NEGRO);
  m1.b(0, m1.L, HV, H, -0.36, 0, 'liso', NEGRO);
  m1.b(0, m1.L, 0, 0.3, -0.36, -0.1, 'concreto', 0x45474a);
  ventana('frente', 12.3, 16.4, 0.3, HV, 5.41, { vidrio: VID, marco: MARCO, nx: 4, ny: 2 });
  m1.b(m1.L - 0.3, m1.L, 0, HV, -0.36, 0, 'liso', NEGRO);

  // oblique stretch
  const L = m2.L;
  m2.r(0, L, 0, HV, -0.36, 'liso', NEGRO);
  m2.b(0, L, HV, H, -0.36, 0, 'liso', NEGRO);
  m2.b(0, 0.55, 0, HV, -0.36, 0, 'liso', NEGRO);
  m2.g(0.55, 1.9, 0.3, HV, -0.3, 1, 2);
  m2.b(1.9, 2.4, 0, HV, -0.36, 0, 'liso', NEGRO);
  // entrance portal
  m2.g(2.4, 6.1, 0.05, 3.5, -0.3, 4, 1);
  m2.b(2.4, 6.1, 3.5, 3.62, -0.36, -0.08, 'metal', 0xa9adb0);
  m2.g(2.4, 6.1, 3.62, 4.3, -0.3, 4, 1);
  m2.b(2.4, 6.1, 4.3, 5.2, -0.36, -0.04, 'liso', NEGRO2);
  m2.g(2.4, 6.1, 5.2, HV, -0.3, 4, 1);
  for (const s of [4.12, 4.38]) m2.r(s - 0.02, s + 0.02, 0.9, 1.7, -0.24, 'metal', PLATA);
  m2.b(6.1, 7.5, 0, HV, -0.36, 0, 'liso', NEGRO);
  m2.g(7.5, L - 0.45, 0.3, HV, -0.3, 2, 2);
  m2.b(7.5, L - 0.45, 0, 0.3, -0.36, -0.1, 'concreto', 0x45474a);
  m2.b(L - 0.45, L, 0, HV, -0.36, 0, 'liso', NEGRO);

  // "Motorysa" lettering, drawn as strokes on the oblique wall
  const letra = {
    M: [[0, 0, 0, 1], [0, 1, 0.35, 0.3], [0.35, 0.3, 0.7, 1], [0.7, 1, 0.7, 0]],
    o: [[0, 0.15, 0, 0.5], [0, 0.5, 0.15, 0.65], [0.15, 0.65, 0.3, 0.65], [0.3, 0.65, 0.45, 0.5], [0.45, 0.5, 0.45, 0.15], [0.45, 0.15, 0.3, 0], [0.3, 0, 0.15, 0], [0.15, 0, 0, 0.15]],
    t: [[0.13, 0.9, 0.13, 0.08], [0.13, 0.04, 0.3, 0.04], [0, 0.65, 0.3, 0.65]],
    r: [[0, 0, 0, 0.65], [0, 0.48, 0.14, 0.63], [0.14, 0.63, 0.28, 0.63]],
    y: [[0, 0.65, 0.22, 0], [0.45, 0.65, 0.14, -0.26]],
    s: [[0.4, 0.62, 0.05, 0.62], [0.03, 0.62, 0.03, 0.36], [0.03, 0.34, 0.38, 0.34], [0.38, 0.34, 0.38, 0.05], [0.38, 0.03, 0, 0.03]],
    a: [[0.03, 0.62, 0.38, 0.62], [0.4, 0.64, 0.4, 0], [0.4, 0.36, 0.03, 0.36], [0.03, 0.36, 0.03, 0.03], [0.03, 0.03, 0.4, 0.03]]
  };
  const anchoL = { M: 0.7, o: 0.45, t: 0.3, r: 0.28, y: 0.45, s: 0.4, a: 0.4 };
  const palabra = ['M', 'o', 't', 'o', 'r', 'y', 's', 'a'];
  let total = -0.17;
  for (const c of palabra) total += anchoL[c] + 0.17;
  const esc = 0.56, y0L = 4.52;
  let u = 4.25 - total * esc / 2;
  for (const c of palabra) {
    for (const q of letra[c]) {
      const du = q[2] - q[0], dv = q[3] - q[1], l = Math.hypot(du, dv), h = 0.055;
      const nu = -dv / l * h, nv = du / l * h;
      const p = (a, b) => m2.P(u + a * esc, y0L + b * esc, -0.015);
      cuad(p(q[0] + nu, q[1] + nv), p(q[2] + nu, q[3] + nv), p(q[2] - nu, q[3] - nv), p(q[0] - nu, q[1] - nv), 'liso', 0xf0f2f3);
    }
    u += (anchoL[c] + 0.17) * esc;
  }

  // blank black right side, plain back, wall above the grey roof
  m3.b(0, m3.L, 0, H, -0.3, 0, 'liso', NEGRO);
  m4.b(0, m4.L, 0, H, -0.3, 0, 'concreto', 0x5b5e61);
  m5.r(0, m5.L, 7.5, H, 0, 'liso', NEGRO);
  for (let i = 0; i < 4; i++) m4.g(1.2 + i * 3.2, 3.2 + i * 3.2, 3.6, 5, 0.02, 2, 1);
  m4.r(10.6, 11.7, 0, 2.3, 0.03, 'metal', GRIS2);

  // cladding joints
  for (const m of [m1, m2, m3]) {
    m.r(0, m.L, 7.18, 7.21, 0.015, 'metal', JUNTA);
    const n = Math.round(m.L / 1.5);
    for (let i = 1; i < n; i++) {
      const s = m.L * i / n;
      m.r(s - 0.012, s + 0.012, m === m3 ? 0 : HV, H, 0.015, 'metal', JUNTA);
    }
  }
  for (const y of [1.5, 2.9, 4.3, 5.75]) m3.r(0, m3.L, y, y + 0.025, 0.015, 'metal', JUNTA);

  // ================= ROOF EQUIPMENT =================
  caja(18.5, 20.3, 7.8, 8.7, 14, 15.4, 'metal', 0x9da1a3);
  caja(21.3, 22.7, 7.8, 8.6, 14.2, 15.4, 'metal', 0x8f9395);
  caja(8, 9.6, 7.6, 8.4, 13, 14.4, 'metal', 0x9da1a3);
  for (const x of [17.4, 19.2]) {
    caja(x - 0.04, x + 0.04, 7.8, 8.8, 9.96, 10.04, 'metal', GRIS2);
    cuad([x - 0.38, 8.45, 9.9], [x + 0.38, 8.45, 9.9], [x + 0.38, 9.1, 10.12], [x - 0.38, 9.1, 10.12], 'metal', 0xc3c7c9);
  }
}
