export const medidas = { ancho: 22.7, fondo: 35.1, alto: 12.9 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  // ---------- oblique wall helpers ----------
  const cara = (ax, az, bx, bz) => {
    const l = Math.hypot(bx - ax, bz - az), ux = (bx - ax) / l, uz = (bz - az) / l;
    return { l, ux, uz, P: (s, y, d) => [ax + ux * s + uz * d, y, az + uz * s - ux * d] };
  };
  const q = (F, s0, s1, y0, y1, d, m, c) =>
    cuad(F.P(s0, y0, d), F.P(s1, y0, d), F.P(s1, y1, d), F.P(s0, y1, d), m, c);
  const poli = (F, pts, d, m, c) =>
    cuad(F.P(pts[0][0], pts[0][1], d), F.P(pts[1][0], pts[1][1], d), F.P(pts[2][0], pts[2][1], d), F.P(pts[3][0], pts[3][1], d), m, c);
  const bloque = (F, s0, s1, y0, y1, d0, d1, m, c) => {
    q(F, s0, s1, y0, y1, d1, m, c);
    q(F, s0, s1, y0, y1, d0, m, c);
    for (const y of [y0, y1]) cuad(F.P(s0, y, d0), F.P(s1, y, d0), F.P(s1, y, d1), F.P(s0, y, d1), m, c);
    for (const s of [s0, s1]) cuad(F.P(s, y0, d0), F.P(s, y0, d1), F.P(s, y1, d1), F.P(s, y1, d0), m, c);
  };
  const vent = (F, s0, s1, y0, y1, d, nx, ny, v, mc) => {
    q(F, s0, s1, y0, y1, d, 'vidrio', v);
    const g = 0.035, e = d + 0.05;
    for (let i = 0; i <= nx; i++) {
      const s = s0 + (s1 - s0) * i / nx;
      q(F, Math.max(s0, s - g), Math.min(s1, s + g), y0, y1, e, 'metal', mc);
    }
    for (let j = 0; j <= ny; j++) {
      const y = y0 + (y1 - y0) * j / ny;
      q(F, s0, s1, Math.max(y0, y - g), Math.min(y1, y + g), e, 'metal', mc);
    }
  };
  // steel bar between two points: two crossed strips
  const barra = (a, b, w, c) => {
    const dx = b[0] - a[0], dz = b[2] - a[2], h = Math.hypot(dx, dz) || 1, k = w / 2;
    const px = -dz / h * k, pz = dx / h * k;
    cuad([a[0], a[1] - k, a[2]], [b[0], b[1] - k, b[2]], [b[0], b[1] + k, b[2]], [a[0], a[1] + k, a[2]], 'metal', c);
    cuad([a[0] - px, a[1], a[2] - pz], [b[0] - px, b[1], b[2] - pz], [b[0] + px, b[1], b[2] + pz], [a[0] + px, a[1], a[2] + pz], 'metal', c);
  };
  const poste = (p, y0, y1, w, c) =>
    caja(p[0] - w / 2, p[0] + w / 2, y0, y1, p[2] - w / 2, p[2] + w / 2, 'metal', c);
  // lettering on the oblique front: stepped small tiles following the wall
  const letras = (F, t, s0, s1, y0, y1, d, fondo, tinta, n) => {
    const N = Math.ceil(t.length / n), w = (s1 - s0) / N;
    for (let i = 0; i < N; i++) {
      const tx = t.slice(i * n, i * n + n);
      if (!tx.trim()) continue;
      const p = F.P(s0 + i * w, 0, d);
      aviso('frente', p[0], p[0] + F.ux * w, y0, y1, p[2] - 0.015, tx, { fondo, tinta });
    }
  };
  // SsangYong emblem
  const logo = (F, s, y, r, d, c) => {
    const n = 14, a0 = -1.1, a1 = 4.24;
    for (let i = 0; i < n; i++) {
      const a = a0 + (a1 - a0) * i / n, b = a0 + (a1 - a0) * (i + 1) / n;
      const A = a + Math.PI, B = b + Math.PI;
      poli(F, [[s + Math.cos(A) * r * 0.62, y + Math.sin(A) * r * 0.85], [s + Math.cos(B) * r * 0.62, y + Math.sin(B) * r * 0.85],
        [s + Math.cos(B) * r * 0.82, y + Math.sin(B) * r], [s + Math.cos(A) * r * 0.82, y + Math.sin(A) * r]], d, 'liso', c);
    }
    for (const k of [-1, 1]) {
      poli(F, [[s + k * r * 0.65, y + r * 0.85], [s + k * r * 1.2, y + r * 0.75], [s + k * r * 1.1, y + r * 0.1], [s + k * r * 0.8, y + r * 0.2]], d, 'liso', c);
      poli(F, [[s + k * r * 0.8, y + r * 0.2], [s + k * r * 1.1, y + r * 0.1], [s + k * r * 0.8, y - r * 0.5], [s + k * r * 0.7, y - r * 0.4]], d, 'liso', c);
    }
    poli(F, [[s - r * 0.4, y - r * 1.2], [s + r * 0.4, y - r * 1.2], [s + r * 0.12, y - r * 0.85], [s - r * 0.12, y - r * 0.85]], d, 'liso', c);
  };

  // ---------- colours ----------
  const OSC = 0x2b2d33, GRIS = 0xadafb0, GRIS2 = 0x868a90, ACERO = 0x30343b, PLATA = 0xc3c8cc;
  const VID = 0x46565a, VID2 = 0x34464a, MARCO = 0x747b7e, AZUL = 0x25219a, BEIGE = 0x9b8668, CONC = 0xa8a59c;

  // ---------- footprint ----------
  const A = [0.02, 0.25], B = [19.7, 5.22], C = [22.3, 8.3], D = [22.3, 34.8], E = [0.02, 29.4];
  const F = cara(A[0], A[1], B[0], B[1]);
  const H = cara(B[0], B[1], C[0], C[1]);
  const R = cara(C[0], C[1], D[0], D[1]);
  const T = cara(D[0], D[1], E[0], E[1]);
  const I = cara(E[0], E[1], A[0], A[1]);
  const YR = 6.6, YP = 7.05;

  // core, roof, blind walls
  caja(0.1, 21.8, 0, 6.5, 8.6, 29.2, 'concreto', CONC);
  const zb = E[1] + (D[1] - E[1]) * (B[0] - E[0]) / (D[0] - E[0]);
  cuad([A[0], YR, A[1]], [B[0], YR, B[1]], [B[0], YR, zb], [E[0], YR, E[1]], 'concreto', 0x8b8b87);
  cuad([B[0], YR, B[1]], [C[0], YR, C[1]], [D[0], YR, D[1]], [B[0], YR, zb], 'concreto', 0x8b8b87);
  q(I, 0, I.l, 0, YP, 0, 'concreto', 0xa19e96);
  q(T, 0, T.l, 0, YP, 0, 'concreto', 0xa19e96);
  bloque(I, 0, I.l - 0.3, YP - 0.12, YP, -0.25, 0, 'concreto', 0x8d8b85);
  bloque(T, 0, T.l, YP - 0.12, YP, -0.25, 0.04, 'concreto', 0x8d8b85);
  for (let i = 0; i < 5; i++) {
    const s = 2 + i * 4.2;
    vent(T, s, s + 2.4, 4.1, 5.6, 0.03, 3, 1, VID, MARCO);
    if (i !== 2) vent(T, s, s + 2.4, 1.1, 2.6, 0.03, 3, 1, VID, MARCO);
  }
  bloque(T, 10.4, 12.8, 0, 2.7, 0, 0.06, 'metal', 0x6d7276);

  // ---------- MAIN FRONT ----------
  bloque(F, 0, F.l, 0, 0.14, -0.6, 0.02, 'concreto', 0x86847e);
  // left bay, Parra Arango
  bloque(F, 0, 0.4, 0, 6.05, -0.5, 0.05, 'liso', OSC);
  bloque(F, 4.45, 5.2, 0, 6.05, -0.5, 0.05, 'liso', OSC);
  vent(F, 0.4, 4.45, 0.14, 3.6, -0.3, 3, 1, 0x71807c, MARCO);
  vent(F, 0.4, 4.45, 3.6, 6.05, -0.3, 2, 1, 0x7d8c86, MARCO);
  bloque(F, 0, 5.2, 6.05, 7.15, -0.5, 0.06, 'liso', 0x33353b);
  bloque(F, 0, 5.2, 7.15, 9.1, -0.5, 0.1, 'liso', OSC);
  q(F, 0, 5.2, 7.13, 7.17, 0.115, 'liso', 0x15161a);
  letras(F, 'PARRA ARANGO', 0.35, 4.85, 7.95, 8.55, 0.11, OSC, 0xe9e9ea, 1);
  letras(F, 'IMPORTACIONES', 1.25, 3.85, 7.5, 7.8, 0.11, OSC, 0xe9e9ea, 1);
  // red panel
  bloque(F, 5.2, 9.9, 7.1, 9.1, -0.3, 0.1, 'liso', 0xd5392f);
  for (const s of [6.35, 7.55, 8.75]) q(F, s - 0.012, s + 0.012, 7.1, 9.1, 0.11, 'liso', 0xa92a24);
  for (const s of [6, 7.7, 9.5]) barra(F.P(s, 8.7, -0.3), F.P(s, YR, -1.6), 0.09, ACERO);
  // ground-floor glazing under the banner
  vent(F, 5.2, 9.1, 0.14, 3.6, -0.3, 3, 1, VID, MARCO);
  vent(F, 9.75, 14.4, 0.14, 3.6, -0.3, 3, 1, VID2, MARCO);
  vent(F, 14.4, 19.6, 0.14, 3.6, -0.3, 3, 1, VID2, MARCO);
  bloque(F, 9.1, 9.75, 0, 3.6, -0.5, 0, 'concreto', 0xb1b0aa);
  bloque(F, 14.3, 14.5, 0, 3.6, -0.4, -0.12, 'metal', 0x5d6467);
  bloque(F, 19.6, F.l, 0, 6.1, -0.4, 0, 'concreto', 0xa3a29d);
  // upper glazing (behind banner) and metal fascia
  bloque(F, 5.2, 19.7, 3.5, 6.1, -0.5, 0, 'liso', 0x5f676c);
  bloque(F, 5.2, F.l, 6.05, YP, -0.5, 0.06, 'metal', GRIS);
  for (let i = 1; i < 9; i++) {
    const s = 5.2 + i * 1.68;
    q(F, s - 0.012, s + 0.012, 6.05, YP, 0.07, 'liso', 0x85888a);
  }
  bloque(F, 9.9, F.l, YP, YP + 0.12, -0.55, 0, 'metal', 0x4d4a47);

  // banner
  const b0 = 5.25, b1 = 20.2, bd = 0.12;
  bloque(F, b0, b1, 3.6, 6.02, 0, bd, 'liso', 0x20347c);
  q(F, b0, 9.4, 4.5, 6.02, bd + 0.008, 'liso', 0x2a3352);
  q(F, b0, b1, 3.6, 4.5, bd + 0.01, 'liso', 0x8790a6);
  q(F, b0, b1, 3.6, 3.85, bd + 0.014, 'liso', 0x9aa2b5);
  for (const r of [[9.2, 9.7, 7.7, 7.9], [10.5, 10.9, 12.4, 12.8], [11.2, 11.3, 14.4, 14.8], [8.6, 8.8, 7.6, 7.65]])
    poli(F, [[r[0], 6], [r[1], 6], [r[3], 5.62], [r[2], 5.62]], bd + 0.014, 'liso', 0x7f97cf);
  logo(F, 6.65, 5.5, 0.4, bd + 0.02, 0xf2f3f5);
  letras(F, 'SSANGYONG ES', 5.7, 7.4, 4.76, 4.97, bd + 0.01, 0x2a3352, 0xffffff, 2);
  letras(F, 'KGM', 5.65, 7.35, 4.42, 4.76, bd + 0.015, 0x2a3352, 0xffffff, 1);
  letras(F, 'VIVE LA EMOCIÓN DE ESTRENAR UNA', 10, 15.65, 5.27, 5.6, bd + 0.01, 0x20347c, 0x0c1230, 1);
  letras(F, 'VERDADERA CAMIONETA CON PRECIOS DEL', 10, 15.55, 4.98, 5.24, bd + 0.01, 0x20347c, 0x0c1230, 1);
  poli(F, [[10.5, 4.4], [15, 4.4], [15.15, 4.9], [10.65, 4.9]], bd + 0.018, 'liso', 0xf3f4f6);
  letras(F, 'SALÓN DEL AUTOMÓVIL', 10.8, 14.95, 4.46, 4.84, bd + 0.02, 0xf3f4f6, 0x1f2f70, 1);
  letras(F, 'UNA MARCA', 18.55, 19.75, 4.15, 4.32, bd + 0.015, 0x1c2745, 0xffffff, 3);
  letras(F, 'PODEROSAMENTE', 18.2, 20, 3.97, 4.12, bd + 0.015, 0x9aa2b5, 0x1c2745, 2);
  letras(F, 'COREANA', 18.2, 20, 3.7, 3.96, bd + 0.015, 0x9aa2b5, 0x1c2745, 1);
  const auto = (s, y, w, c, d) => {
    const X = u => s + u * w, h = w * 0.42, Y = v => y + v * h;
    poli(F, [[X(0), Y(0.18)], [X(1), Y(0.18)], [X(0.98), Y(0.6)], [X(0.02), Y(0.66)]], d, 'liso', c);
    poli(F, [[X(0.05), Y(0.62)], [X(0.78), Y(0.6)], [X(0.6), Y(1)], [X(0.14), Y(1)]], d, 'liso', c);
    poli(F, [[X(0.12), Y(0.66)], [X(0.7), Y(0.64)], [X(0.57), Y(0.92)], [X(0.18), Y(0.92)]], d + 0.006, 'liso', 0x232a35);
    poli(F, [[X(0.7), Y(0.36)], [X(0.98), Y(0.36)], [X(0.97), Y(0.52)], [X(0.72), Y(0.52)]], d + 0.006, 'liso', 0x3a404a);
    poli(F, [[X(0), Y(0.12)], [X(1), Y(0.12)], [X(1), Y(0.22)], [X(0), Y(0.22)]], d + 0.004, 'liso', 0x2b2f38);
    for (const u of [0.17, 0.63]) for (const [r, e, k] of [[w * 0.085, 0.01, 0x15171b], [w * 0.05, 0.014, 0x9da2a8]]) {
      const g = r * 0.72, cx = X(u), cy = Y(0.2);
      poli(F, [[cx - g, cy - g], [cx + g, cy - g], [cx + g, cy + g], [cx - g, cy + g]], d + e, 'liso', k);
      poli(F, [[cx, cy - r], [cx + r, cy], [cx, cy + r], [cx - r, cy]], d + e, 'liso', k);
    }
  };
  auto(8.95, 4.2, 1.65, 0xe4e6ea, bd + 0.02);
  auto(7.5, 4.12, 2.1, 0xcfd3d9, bd + 0.035);
  auto(15.35, 4.28, 1.65, 0xb9bec6, bd + 0.02);
  auto(16.45, 4.18, 2.0, 0xe9ebee, bd + 0.035);

  // Farmatodo hoarding on the front
  const hd = 0.13;
  bloque(F, 9.35, 20.2, 0, 2.62, -0.05, hd, 'liso', AZUL);
  for (const s of [11, 17.1, 18.7]) q(F, s - 0.01, s + 0.01, 0.1, 2.62, hd + 0.006, 'liso', 0x1a1775);
  letras(F, 'AQUÍ SE CONSTRUYE', 9.6, 12.5, 1.3, 1.62, hd, AZUL, 0xffffff, 1);
  letras(F, 'UN FARMATODO', 9.6, 12.4, 0.95, 1.27, hd, AZUL, 0xffffff, 1);
  const posters = [
    [12.7, 0xb9b52e, 0x2b2024, 0xe6ebf0, 'SALUD'], [13.78, 0x6a3fa0, 0x6b3d26, 0x8a6a4c, 'BELLEZA'],
    [14.86, 0x35aa9c, 0x4a3327, 0xe0ab8e, 'BEBÉ'], [15.94, 0x5b3a9c, 0xe9e6e6, 0xdca486, 'CUIDADO']];
  for (const [s, fo, pelo, ropa, t] of posters) {
    const c = s + 0.54, e = hd + 0.01;
    q(F, s, s + 1.08, 0.5, 2.6, e, 'liso', fo);
    poli(F, [[c - 0.48, 0.5], [c + 0.48, 0.5], [c + 0.32, 1.42], [c - 0.32, 1.42]], e + 0.006, 'liso', ropa);
    poli(F, [[c - 0.27, 1.35], [c + 0.27, 1.35], [c + 0.21, 2.25], [c - 0.21, 2.25]], e + 0.01, 'liso', pelo);
    q(F, c - 0.09, c + 0.09, 1.3, 1.6, e + 0.014, 'liso', 0xcf9678);
    poli(F, [[c - 0.1, 1.5], [c + 0.1, 1.5], [c + 0.17, 1.8], [c - 0.17, 1.8]], e + 0.017, 'liso', 0xdda88a);
    poli(F, [[c - 0.17, 1.8], [c + 0.17, 1.8], [c + 0.12, 2.08], [c - 0.12, 2.08]], e + 0.017, 'liso', 0xdda88a);
    q(F, c - 0.07, c + 0.07, 1.62, 1.66, e + 0.022, 'liso', 0xf4eeee);
    letras(F, t, c - 0.42, c + 0.42, 0.22, 0.4, hd, AZUL, 0xf0c63a, 3);
  }
  q(F, 17.4, 17.95, 1.18, 1.72, hd + 0.01, 'liso', 0xffffff);
  poli(F, [[17.67, 1.24], [17.88, 1.5], [17.67, 1.66], [17.46, 1.5]], hd + 0.016, 'liso', AZUL);
  letras(F, 'FARMATODO', 18, 20.05, 1.2, 1.56, hd, AZUL, 0xffffff, 1);
  letras(F, 'UNA EXPERIENCIA PARA TI', 17.4, 20.05, 0.88, 1.1, hd, AZUL, 0xffffff, 2);

  // ---------- CHAMFERED CORNER ----------
  const L = H.l;
  bloque(H, 0, L, 0, 0.45, -0.6, 0, 'concreto', 0x8f8d87);
  bloque(H, 0.55, L - 0.2, 0, 0.3, 0, 0.35, 'concreto', 0x9a9892);
  bloque(H, 0.55, L - 0.2, 0, 0.15, 0.35, 0.7, 'concreto', 0xa3a19b);
  bloque(H, 0, 0.22, 0, 6.9, -0.4, 0.03, 'concreto', 0x9d9c98);
  bloque(H, L - 0.22, L, 0, 6.9, -0.4, 0.03, 'concreto', 0x9d9c98);
  q(H, 0.22, 2.1, 0.45, 3.6, -0.15, 'liso', BEIGE);
  q(H, 2.1, 2.65, 0.45, 3.6, -0.5, 'liso', 0x17171a);
  for (const s of [2.1, 2.65]) cuad(H.P(s, 0.45, -0.5), H.P(s, 0.45, -0.15), H.P(s, 3.6, -0.15), H.P(s, 3.6, -0.5), 'liso', 0x6d5e49);
  q(H, 2.65, L - 0.22, 0.45, 3.6, -0.15, 'liso', 0x8f7b5f);
  for (const s of [0.85, 1.5, 3.25]) q(H, s - 0.012, s + 0.012, 0.45, 3.6, -0.14, 'liso', 0x6d5e49);
  bloque(H, 0, L, 3.55, YP, -0.5, 0.02, 'liso', 0x8f9498);
  // cladding panels with BOLD protective film
  bloque(H, 0.32, L - 0.32, 4.32, 6.9, 0.02, 0.16, 'metal', 0xc3d0e2);
  bloque(H, 0.08, L - 0.03, 3.58, 4.34, 0.02, 0.22, 'metal', 0xb9c8dc);
  q(H, 0.32, L - 0.32, 5.52, 5.78, 0.168, 'liso', 0xd6deea);
  q(H, 0.32, L - 0.32, 4.34, 4.38, 0.17, 'liso', 0x2d62b5);
  for (const [y, h, d] of [[5.98, 0.7, 0.17], [4.62, 0.7, 0.17], [3.7, 0.5, 0.23]]) {
    for (let i = 0; i < 5; i++) {
      const s = 0.5 + i * 0.67;
      // rotated "BOLD": four blue blocks, then yellow marks
      for (let k = 0; k < 4; k++) q(H, s, s + 0.15, y + k * h / 4, y + k * h / 4 + h * 0.19, d, 'liso', 0x24489c);
      q(H, s + 0.27, s + 0.35, y, y + h * 0.42, d, 'liso', 0xc9bd4a);
      q(H, s + 0.27, s + 0.35, y + h * 0.52, y + h * 0.92, d, 'liso', 0x5d7fc0);
      q(H, s + 0.43, s + 0.5, y + h * 0.1, y + h * 0.7, d, 'liso', 0xd2c766);
    }
    q(H, 0.34, L - 0.34, y + h + 0.05, y + h + 0.065, d, 'liso', 0x7f9cc9);
  }
  bloque(H, 0, L, YP, YP + 0.12, -0.55, 0.05, 'metal', 0x4d4a47);

  // ---------- RIGHT SIDE (second street) ----------
  bloque(R, 0, R.l, 0, 0.14, -0.4, 0.02, 'concreto', 0x86847e);
  const x = 22.3;
  bloque(R, 0, 0.3, 0, 6.05, -0.4, 0.03, 'concreto', 0x9d9c98);
  vent(R, 0.3, 3.7, 0.14, 3.6, -0.2, 2, 1, VID, MARCO);
  vent(R, 0.3, 3.7, 3.6, 6.05, -0.2, 2, 2, VID2, MARCO);
  bloque(R, 3.7, 4.35, 0, 6.05, -0.4, -0.05, 'concreto', 0xa19f98);
  vent(R, 4.35, 20.9, 0.14, 3.6, -0.2, 10, 1, VID, MARCO);
  vent(R, 4.35, 20.9, 3.6, 6.05, -0.2, 10, 2, VID2, MARCO);
  // tan cloths hanging against the glazing
  for (const [s, w] of [[4.5, 0.75], [12.75, 1.5], [15.1, 0.8]])
    poli(R, [[s, 0.2], [s + w, 0.2], [s + w * 0.75, 5.9], [s + w * 0.15, 5.9]], -0.13, 'liso', 0xa8977a);
  bloque(R, 0, 17.7, 6.05, YP, -0.45, 0.06, 'metal', GRIS2);
  for (let i = 1; i < 10; i++) q(R, i * 1.77 - 0.012, i * 1.77 + 0.012, 6.05, YP, 0.07, 'liso', 0x65696e);
  bloque(R, 0, 17.7, YP, YP + 0.12, -0.55, 0, 'metal', 0x4d4a47);

  // hoarding on the side
  bloque(R, 0.3, 13.2, 0, 2.5, -0.1, 0.13, 'liso', AZUL);
  q(R, 9.6, 13.2, 0.1, 2.5, 0.136, 'liso', 0x35228f);
  for (const s of [3.2, 6.4, 9.6]) q(R, s - 0.01, s + 0.01, 0.1, 2.5, 0.142, 'liso', 0x1a1775);
  // store rendering
  q(R, 0.7, 2.9, 0.45, 1.05, 0.145, 'liso', 0xd9dde6);
  poli(R, [[0.6, 1.05], [3, 1.05], [2.7, 1.45], [1, 1.45]], 0.145, 'liso', 0x8fa4d8);
  q(R, 0.9, 2.7, 0.5, 0.85, 0.15, 'liso', 0x4b62a8);
  q(R, 1.5, 2.1, 1.05, 1.7, 0.15, 'liso', 0x3b46b4);
  q(R, 5.1, 5.7, 1.65, 2.15, 0.145, 'liso', 0xffffff);
  poli(R, [[5.4, 1.7], [5.62, 1.95], [5.4, 2.1], [5.18, 1.95]], 0.15, 'liso', AZUL);
  aviso('der', 14.1, 17.7, 1.55, 2.05, x + 0.15, 'FARMATODO', { fondo: AZUL, tinta: 0xffffff });
  aviso('der', 14.9, 17.7, 1.15, 1.45, x + 0.15, 'Una experiencia para ti', { fondo: AZUL, tinta: 0xffffff });
  bloque(R, 3.3, 7.4, 0, 1.4, 0.13, 0.2, 'liso', 0xa9adb0);
  aviso('der', 18.3, 21.2, 1.35, 1.95, x + 0.15, '24 horas', { fondo: 0x35228f, tinta: 0xe0566a });
  aviso('der', 18.3, 21.2, 0.9, 1.22, x + 0.15, 'PUERTAS ABIERTAS', { fondo: 0x35228f, tinta: 0xffffff });
  for (let i = 0; i < 26; i++) q(R, 0.3 + i * 0.496, 0.3 + (i + 1) * 0.496, 0, 0.13, 0.145, 'liso', i % 2 ? 0x26262a : 0xc9a63a);

  // dark SsangYong portal at the far end
  caja(17, 22.1, 6.4, 8.75, 26.05, 33.3, 'liso', 0x303238);
  bloque(R, 17.7, R.l, 6.05, 8.95, -0.5, 0.12, 'liso', OSC);
  q(R, 17.7, R.l, 6.98, 7.02, 0.13, 'liso', 0x141519);
  bloque(R, 20.9, 22.2, 0, 6.05, -0.5, 0.1, 'liso', OSC);
  bloque(R, 25.6, R.l, 0, 6.05, -0.5, 0.1, 'liso', OSC);
  bloque(R, 22.2, 25.6, 4.9, 6.05, -0.5, 0.06, 'liso', 0x33353b);
  vent(R, 22.2, 25.6, 2.5, 4.9, -0.2, 3, 1, 0x5b6a6c, 0x3b3e44);
  vent(R, 22.2, 25.6, 0.14, 2.5, -0.2, 4, 1, VID, 0x3b3e44);
  bloque(R, 22.2, 25.6, 2.25, 2.7, -0.2, 0.05, 'liso', 0x1d1f24);
  aviso('der', 31.2, 33.2, 2.3, 2.65, x + 0.07, 'SSANGYONG', { fondo: 0x1d1f24, tinta: 0xe8e9eb });
  logo(R, 19.1, 8, 0.6, 0.14, 0xe8e9eb);
  aviso('der', 28.6, 34, 7.5, 8.4, x + 0.14, 'SSANGYONG', { fondo: OSC, tinta: 0xe8e9eb });

  // ---------- ROOF-EDGE STEEL FRAME ----------
  const marco = (K, s0, s1, n, d) => {
    const w = (s1 - s0) / n;
    barra(K.P(s0, 8.5, d), K.P(s1, 8.5, d), 0.13, ACERO);
    barra(K.P(s0, 7.35, d), K.P(s1, 7.35, d), 0.1, ACERO);
    for (let i = 0; i <= n; i++) {
      const s = s0 + i * w;
      poste(K.P(s, 0, d), YR, 8.55, 0.15, ACERO);
      barra(K.P(s, 8.4, d), K.P(s, YR, d - 1.1), 0.07, ACERO);
      if (i < n) {
        if (i % 2) barra(K.P(s, 8.45, d), K.P(s + w, 7.38, d), 0.07, ACERO);
        else barra(K.P(s, 7.38, d), K.P(s + w, 8.45, d), 0.07, ACERO);
        poste(K.P(s + w * 0.5, 0, d + 0.09), 7.1, 9.15 + (i % 2) * 0.2, 0.05, PLATA);
      }
    }
  };
  marco(F, 10.05, F.l - 0.1, 4, -0.3);
  marco(H, 0.1, L - 0.1, 2, -0.3);
  marco(R, 0.1, 17.5, 8, -0.3);

  // ---------- CORNER SIGN TOWER ----------
  const t0 = 0.95, t1 = 3.1, da = -0.65, db = -2.8;
  const esq = [[t0, da], [t1, da], [t1, db], [t0, db]];
  for (const [s, d] of esq) poste(H.P(s, 0, d), YR, 12.3, 0.12, ACERO);
  const niv = [7.3, 8.5, 9.7, 10.95, 12.15];
  for (let j = 0; j < niv.length; j++) for (let i = 0; i < 4; i++) {
    const a = esq[i], b = esq[(i + 1) % 4], y = niv[j];
    barra(H.P(a[0], y, a[1]), H.P(b[0], y, b[1]), 0.1, ACERO);
    if (j < niv.length - 1) {
      const y2 = niv[j + 1], ms = (a[0] + b[0]) / 2, md = (a[1] + b[1]) / 2;
      if (i % 2 === 0) {
        barra(H.P(a[0], y2 - 0.55, a[1]), H.P(ms, y2, md), 0.06, ACERO);
        barra(H.P(b[0], y2 - 0.55, b[1]), H.P(ms, y2, md), 0.06, ACERO);
      } else barra(H.P(a[0], j % 2 ? y : y2, a[1]), H.P(b[0], j % 2 ? y2 : y, b[1]), 0.07, ACERO);
    }
  }
  // wider lower stage
  for (const s of [t0 - 0.5, t1 + 0.5]) {
    for (const d of [da, db]) {
      poste(H.P(s, 0, d), YR, 9.95, 0.08, ACERO);
      for (const y of [7.3, 8.5, 9.7]) barra(H.P(s, y, d), H.P(s < 1 ? t0 : t1, y, d), 0.07, ACERO);
    }
    for (const y of [8.5, 9.7]) barra(H.P(s, y, da), H.P(s, y, db), 0.07, ACERO);
  }
  barra(H.P(t0 - 0.6, 9.62, da + 0.08), H.P(t1 + 0.6, 9.62, da + 0.08), 0.1, PLATA);
  barra(H.P(t0 - 0.6, 8.4, da + 0.08), H.P(t1 + 0.6, 8.4, da + 0.08), 0.1, PLATA);
  // galvanised uprights
  for (const [s, d, y] of [[t0, da + 0.09, 12.6], [t1, da + 0.09, 12.85], [t1 + 0.09, (da + db) / 2, 12.7], [t0 - 0.09, (da + db) / 2, 12.5]])
    poste(H.P(s, 0, d), YR, y, 0.055, PLATA);

  // ---------- ROOF EQUIPMENT ----------
  for (let i = 0; i < 3; i++) {
    caja(5 + i * 4, 7.4 + i * 4, YR - 0.1, YR + 0.35, 13, 19, 'metal', 0x9b9f9f);
    techo(5.15 + i * 4, 7.25 + i * 4, 13.15, 18.85, YR + 0.37, 'vidrio', 0x7f9296);
  }
  for (let i = 0; i < 3; i++) {
    caja(3 + i * 2.2, 4.4 + i * 2.2, YR - 0.1, YR + 0.95, 24, 25.1, 'metal', 0xb9bbb8);
    pano('frente', 3.2 + i * 2.2, 4.2 + i * 2.2, YR + 0.15, YR + 0.8, 23.98, 'liso', 0x4b4f52);
  }
}
