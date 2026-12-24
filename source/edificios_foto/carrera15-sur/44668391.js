export const medidas = { ancho: 12, fondo: 14.3, alto: 12.6 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 12, ZB = 14.2, H = 11.5, YS = 2.7;
  const NEGRO = 0x100f17, LAMA = 0x2c293a, LAMA2 = 0x35324a, ROJO = 0xa82a20;
  const MURO = 0x8f8c86, BLANCO = 0xe9e9ec, VID = 0x27323a, MARCO = 0x2a2a2e;

  // ---------- Massing ----------
  caja(0, W, 0, YS, 0.5, ZB, 'concreto', MURO);
  caja(0, W, YS, 11.1, 0, ZB, 'concreto', MURO);
  techo(0.15, W - 0.15, 0.15, ZB - 0.15, 11.12, 'concreto', 0x77756f);
  // parapets
  caja(0, W, 11.1, H, 0, 0.15, 'liso', NEGRO);
  caja(0, 0.15, 11.1, H, 0.15, ZB, 'concreto', MURO);
  caja(W - 0.15, W, 11.1, H, 0.15, ZB, 'concreto', MURO);
  caja(0.15, W - 0.15, 11.1, H, ZB - 0.15, ZB, 'concreto', MURO);

  // ---------- Louvred screen ----------
  caja(0, W, YS, H, -0.1, 0, 'liso', NEGRO);
  const n = 49, paso = (H - YS) / n;
  for (let i = 0; i < n; i++) {
    const y = YS + i * paso;
    caja(0, W, y + 0.03, y + 0.14, -0.2, -0.1, 'metal', i % 3 === 0 ? LAMA2 : LAMA);
  }

  // green mesh railing on the roof edge
  baranda('frente', 0.1, W - 0.1, H, 0.08, {alto: 0.95, color: 0x52675c, cada: 0.3});
  for (let i = 0; i <= 8; i++) {
    const x = 0.12 + i * (W - 0.32) / 8;
    caja(x, x + 0.08, H, H + 0.95, 0.04, 0.12, 'metal', 0x52675c);
  }

  // ---------- Raised letters ----------
  function letra(ch, x, y, w, h, t, z0, z1) {
    const quad = (a, b, c, d, puntas) => {
      const f = p => [p[0], p[1], z0], g = p => [p[0], p[1], z1];
      cuad(f(a), f(b), f(c), f(d), 'liso', BLANCO);
      cuad(f(a), f(b), g(b), g(a), 'liso', 0xb9b9c0);
      cuad(f(d), f(c), g(c), g(d), 'liso', 0xb9b9c0);
      if (puntas) {
        cuad(f(b), f(c), g(c), g(b), 'liso', 0xb9b9c0);
        cuad(f(a), f(d), g(d), g(a), 'liso', 0xb9b9c0);
      }
    };
    const barra = (xa, xb, ya, yb) => caja(x + xa, x + xb, y + ya, y + yb, z0, z1, 'liso', BLANCO);
    const diag = (xa, ya, xb, yb, d) => quad(
      [x + xa, y + ya], [x + xb, y + yb], [x + xb + d, y + yb], [x + xa + d, y + ya], true);
    const trazo = (uv, cerrado) => {
      const P = uv.map(q => [x + t / 2 + q[0] * (w - t), y + t / 2 + q[1] * (h - t)]);
      const m = P.length, A = [], B = [];
      for (let i = 0; i < m; i++) {
        const a = i > 0 ? P[i - 1] : (cerrado ? P[m - 2] : P[0]);
        const b = i < m - 1 ? P[i + 1] : (cerrado ? P[1] : P[m - 1]);
        const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.sqrt(dx * dx + dy * dy);
        const nx = -dy / l * t / 2, ny = dx / l * t / 2;
        A.push([P[i][0] + nx, P[i][1] + ny]);
        B.push([P[i][0] - nx, P[i][1] - ny]);
      }
      for (let i = 0; i < m - 1; i++)
        quad(A[i], A[i + 1], B[i + 1], B[i], !cerrado && (i === 0 || i === m - 2));
    };
    const arco = (g0, g1, k, cx, cy, rx, ry) => {
      const r = [];
      for (let i = 0; i <= k; i++) {
        const a = (g0 + (g1 - g0) * i / k) * Math.PI / 180;
        r.push([cx + rx * Math.cos(a), cy + ry * Math.sin(a)]);
      }
      return r;
    };
    const s = t * 0.85;
    if (ch === 'E') {
      barra(0, t, 0, h);
      barra(t, w, 0, s);
      barra(t, w * 0.92, h / 2 - s / 2, h / 2 + s / 2);
      barra(t, w, h - s, h);
    } else if (ch === 'L') {
      barra(0, t, 0, h);
      barra(t, w, 0, s);
    } else if (ch === 'I') {
      barra(0, t, 0, h);
    } else if (ch === 'T') {
      barra(0, w, h - s, h);
      barra(w / 2 - t / 2, w / 2 + t / 2, 0, h - s);
    } else if (ch === 'O') {
      trazo(arco(0, 360, 20, 0.5, 0.5, 0.5, 0.5), true);
    } else if (ch === 'C') {
      trazo(arco(42, 318, 16, 0.54, 0.5, 0.54, 0.5), false);
    } else if (ch === 'U') {
      barra(0, t, h * 0.4, h);
      barra(w - t, w, h * 0.4, h);
      trazo(arco(180, 360, 10, 0.5, 0.4, 0.5, 0.4), false);
    } else if (ch === 'N') {
      barra(0, t, 0, h);
      barra(w - t, w, 0, h);
      diag(0, h, w - t, 0, t);
    } else if (ch === 'M') {
      barra(0, t, 0, h);
      barra(w - t, w, 0, h);
      diag(0, h, w / 2 - t / 2, h * 0.15, t);
      diag(w - t, h, w / 2 - t / 2, h * 0.15, t);
    } else if (ch === 'R') {
      barra(0, t, 0, h);
      const c = [[0.1, 1]].concat(arco(90, -90, 10, 0.55, 0.71, 0.4, 0.29), [[0.1, 0.42]]);
      trazo(c, false);
      diag(w * 0.42, h * 0.45, w - t * 1.1, 0, t * 1.1);
    } else if (ch === 'S') {
      trazo([[0.95, 0.82], [0.76, 0.97], [0.5, 1], [0.2, 0.95], [0.03, 0.76], [0.2, 0.57],
        [0.5, 0.5], [0.8, 0.43], [0.97, 0.24], [0.8, 0.05], [0.5, 0], [0.22, 0.03], [0.03, 0.18]], false);
    }
  }
  const anchoRel = {E: 0.8, C: 1, O: 1.1, L: 0.78, R: 1, S: 0.85, U: 0.95, M: 1.2, I: 0.3, N: 1, T: 0.9};
  function palabra(txt, x0, x1, y, h, t, sep, z0) {
    let suma = 0;
    for (const c of txt) suma += c === 'I' ? 0 : anchoRel[c];
    let fijos = 0;
    for (const c of txt) if (c === 'I') fijos += t;
    const k = (x1 - x0 - sep * (txt.length - 1) - fijos) / suma;
    let x = x0;
    for (const c of txt) {
      const w = c === 'I' ? t : anchoRel[c] * k;
      letra(c, x, y, w, h, t, z0, -0.2);
      x += w + sep;
    }
  }
  palabra('ECOLOR', 0.2, 6.7, 5.85, 1.5, 0.35, 0.09, -0.36);
  palabra('ECOLOR', 4.05, 7.1, 3.22, 0.62, 0.14, 0.05, -0.28);
  palabra('SUMINISTROS', 7.3, 11.85, 3.22, 0.52, 0.115, 0.05, -0.28);
  aviso('frente', 5.1, 10.7, 2.92, 3.14, -0.21, 'TINTAS_CARTUCHOS_PAPEL PHOTO TEL 6163511', {fondo: 0x1c1a26, tinta: 0xf0f0f0});
  aviso('frente', 11.1, 11.85, 2.92, 3.14, -0.21, '79_51', {fondo: 0x1c1a26, tinta: 0xf0f0f0});

  // small security cameras on the screen
  caja(0.15, 0.4, 5.25, 5.37, -0.4, -0.2, 'liso', 0xd8d8d8);
  caja(11.75, 11.93, 4.3, 4.42, -0.4, -0.2, 'liso', 0xd8d8d8);

  // ---------- Ground floor ----------
  const pilares = [[0.85, 1.7], [4.7, 5.2], [9.3, 9.7], [11.75, 12]];
  for (const p of pilares) caja(p[0], p[1], 0, YS, 0, 0.5, 'liso', ROJO);
  const vanos = [[0, 0.85], [1.7, 4.7], [5.2, 9.3], [9.7, 11.75]];
  for (const v of vanos) {
    caja(v[0], v[1], 2.38, YS, 0.1, 0.5, 'metal', 0x17171c);
    caja(v[0], v[1], 0, 0.12, 0.02, 0.5, 'liso', ROJO);
  }
  ventana('frente', 0, 0.85, 0.12, 2.38, 0.5, {vidrio: VID, marco: MARCO});
  ventana('frente', 1.7, 3.5, 0.12, 2.38, 0.5, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 3.5, 4.7, 0.12, 2.38, 0.5, {vidrio: 0x4d5a60, marco: 0xb9bcbc, nx: 2, ny: 5});
  ventana('frente', 5.2, 7.9, 0.12, 2.38, 0.5, {vidrio: VID, marco: MARCO, nx: 2});
  ventana('frente', 7.9, 9.3, 0.12, 2.38, 0.5, {vidrio: 0x4d5a60, marco: 0xb9bcbc, nx: 2, ny: 4});
  ventana('frente', 9.7, 11.75, 0.12, 2.38, 0.5, {vidrio: 0x25405c, marco: MARCO, nx: 3});

  // supplies display case in the right-hand shop
  caja(9.75, 11.7, 0.12, 1.15, 0.2, 0.5, 'liso', 0x35383f);
  const prod = [0x4a86a8, 0xb56a86, 0xc9c3a4, 0x5b6fa8, 0x8fb0b4, 0xb98a4e];
  rejilla(9.8, 11.65, 0.2, 1.1, 9, 4, (a0, a1, y0, y1, i, j) => {
    pano('frente', a0, a1, y0, y1, 0.19, 'liso', prod[(i * 2 + j * 3) % 6]);
  }, {margenX: 0.02, margenY: 0.04});
  // counter with blue logo in the central shop
  caja(7.05, 7.85, 0.12, 1.05, 0.25, 0.5, 'liso', 0xb8a88c);
  pano('frente', 7.25, 7.65, 0.35, 0.8, 0.24, 'liso', 0x2878a8);
  // glazed showcase in the left shop
  caja(1.75, 2.75, 0.12, 0.95, 0.25, 0.5, 'liso', 0xc4c6c6);
  ventana('frente', 1.8, 2.7, 0.2, 0.9, 0.25, {vidrio: 0x52616a, marco: 0xd0d2d2, grosor: 0.04, saliente: 0.03, ny: 2});

  aviso('frente', 6.2, 8.2, 2.43, 2.65, 0.09, 'CON EL RESPALDO DE', {fondo: 0x0a0a10, tinta: 0xdfe8ff});
  aviso('frente', 0.95, 1.6, 1.3, 2.3, -0.01, 'LOCALES', {fondo: 0xc23a35, tinta: 0xffffff});

  // ---------- Rear facade (inferred) ----------
  for (const y of [3.9, 7.4]) {
    rejilla(0.8, 11.2, y, y + 1.6, 4, 1, (a0, a1, y0, y1) => {
      ventana('fondo', a0, a1, y0, y1, ZB, {vidrio: 0x3a464d, marco: 0x55585a, nx: 2});
    }, {margenX: 0.4, margenY: 0});
  }
  ventana('fondo', 7.6, 10.4, 1.1, 2.3, ZB, {vidrio: 0x3a464d, marco: 0x55585a, nx: 3});
  pano('fondo', 2, 3.1, 0, 2.2, ZB + 0.02, 'metal', 0x4a4c50);
}
