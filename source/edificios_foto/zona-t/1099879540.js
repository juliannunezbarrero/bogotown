export const medidas = { ancho: 10.1, fondo: 15.2, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const CREMA = 0xd9d0bd, CREMA2 = 0xcfc5b0, REMATE = 0xb9ae9b, BLANCO = 0xe6e2d8;
  const NEGRO = 0x1c1f20, VIDRIO = 0x4a3d36, VERDE = 0x24302c, LOSA = 0x8d8a84;
  const F = 3.0;      // house facade, set back behind the fenced front yard
  const W = 10.0;     // usable width
  const XT = 7.1;     // start of the taller stair volume
  const H = 6.3, HT = 7.0;

  // ---------- volumes ----------
  caja(0, XT, 0, H, F, 11.65, 'liso', CREMA);
  caja(XT, W, 0, HT, F - 0.12, 8.2, 'liso', CREMA);
  caja(XT, W, 0, H, 8.2, 11.65, 'liso', CREMA);
  caja(2.55, W, 0, 5.8, 11.65, 15.1, 'liso', CREMA2);

  // ---------- roofs, parapets and copings ----------
  techo(0.15, XT, F + 0.15, 11.5, H + 0.01, 'concreto', LOSA);
  techo(XT, W - 0.15, 8.2, 11.5, H + 0.01, 'concreto', LOSA);
  caja(0, XT, H, H + 0.2, F, F + 0.18, 'liso', CREMA);
  caja(0, XT, H + 0.2, H + 0.28, F - 0.07, F + 0.22, 'concreto', REMATE);
  caja(0, 0.16, H, H + 0.25, F + 0.18, 11.65, 'liso', CREMA);
  caja(W - 0.16, W, H, H + 0.25, 8.2, 11.65, 'liso', CREMA);
  caja(0.16, W - 0.16, H, H + 0.25, 11.49, 11.65, 'liso', CREMA);
  caja(XT - 0.05, W, HT, HT + 0.1, F - 0.2, 8.25, 'concreto', REMATE);
  techo(XT + 0.1, W - 0.1, F, 8.1, HT + 0.11, 'concreto', LOSA);
  techo(2.7, W - 0.15, 11.65, 14.95, 5.81, 'concreto', LOSA);
  caja(2.55, W, 5.8, 6.0, 14.94, 15.1, 'liso', CREMA2);
  caja(2.55, 2.71, 5.8, 6.0, 11.65, 14.94, 'liso', CREMA2);
  caja(W - 0.16, W, 5.8, 6.0, 11.65, 14.94, 'liso', CREMA2);
  // small raised block at the left of the roof
  caja(0.3, 2.2, H, 7.2, 4.6, 7.0, 'liso', CREMA2);
  caja(0.22, 2.28, 7.2, 7.3, 4.52, 7.08, 'concreto', REMATE);

  // ---------- diamond security grille ----------
  function rombos(a0, a1, y0, y1, z, paso, m, color){
    const g = 0.017, h = y1 - y0, run = h / m;
    for (let s = -1; s <= 1; s += 2) {
      for (let c = a0 - run + paso / 2; c < a1; c += paso) {
        const t0 = Math.max(0, (a0 - c) / run);
        const t1 = Math.min(1, (a1 - c) / run);
        if (t1 - t0 < 0.03) continue;
        const xa = c + run * t0, xb = c + run * t1;
        const ya = s > 0 ? y0 + h * t0 : y1 - h * t0;
        const yb = s > 0 ? y0 + h * t1 : y1 - h * t1;
        cuad([xa, ya - g, z], [xb, yb - g, z], [xb, yb + g, z], [xa, ya + g, z], 'metal', color);
      }
    }
  }

  // ---------- upper floor: wide window with diamond grille ----------
  const v0 = 1.5, v1 = 5.2, vy0 = 3.65, vy1 = 5.45;
  ventana('frente', v0, v1, vy0, vy1, F, {vidrio: VIDRIO, marco: VERDE, grosor: 0.08, saliente: 0.07, nx: 3, ny: 1});
  rombos(v0 + 0.06, v1 - 0.06, vy0 + 0.06, vy1 - 0.06, F - 0.085, 0.3, 1.45, 0x8a6a55);
  caja(v0 - 0.08, v1 + 0.08, vy0 - 0.1, vy0, F - 0.1, F, 'liso', BLANCO);

  // ---------- stair volume: tall arched window ----------
  const FT = F - 0.12, cx = 8.5, r = 0.55, ay0 = 3.95, ay1 = 5.75;
  pano('frente', cx - r, cx + r, ay0, ay1, FT - 0.02, 'vidrio', 0x39352f);
  const N = 12;
  for (let i = 0; i < N; i++) {
    const a = Math.PI * i / N, b = Math.PI * (i + 1) / N;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    cuad([cx, ay1, FT - 0.02], [cx + r * ca, ay1 + r * sa, FT - 0.02],
         [cx + r * (ca + cb) / 2, ay1 + r * (sa + sb) / 2, FT - 0.02],
         [cx + r * cb, ay1 + r * sb, FT - 0.02], 'vidrio', 0x39352f);
    const R = r + 0.09;
    cuad([cx + r * ca, ay1 + r * sa, FT - 0.05], [cx + R * ca, ay1 + R * sa, FT - 0.05],
         [cx + R * cb, ay1 + R * sb, FT - 0.05], [cx + r * cb, ay1 + r * sb, FT - 0.05], 'liso', 0x5a4636);
  }
  caja(cx - r - 0.09, cx - r, ay0, ay1, FT - 0.05, FT, 'liso', 0x5a4636);
  caja(cx + r, cx + r + 0.09, ay0, ay1, FT - 0.05, FT, 'liso', 0x5a4636);
  caja(cx - r - 0.14, cx + r + 0.14, ay0 - 0.1, ay0, FT - 0.1, FT, 'liso', BLANCO);
  caja(cx - 0.025, cx + 0.025, ay0, ay1 + r, FT - 0.05, FT, 'metal', NEGRO);
  for (let k = 0; k < 4; k++) {
    const y = ay0 + 0.45 * (k + 1);
    caja(cx - r, cx + r, y - 0.02, y + 0.02, FT - 0.05, FT, 'metal', NEGRO);
  }

  // ---------- ground floor ----------
  caja(0.3, 1.3, 0.1, 2.5, F - 0.05, F, 'metal', 0x3a2c24);
  ventana('frente', 0.45, 1.15, 1.3, 2.35, F - 0.05, {vidrio: 0x2d3436, marco: NEGRO, grosor: 0.05, saliente: 0.03});
  ventana('frente', 1.75, 6.3, 0.85, 2.65, F, {vidrio: 0x2d3436, marco: NEGRO, nx: 5, ny: 2});
  caja(1.65, 6.4, 0.75, 0.85, F - 0.1, F, 'liso', BLANCO);

  // front yard, stair and raised entrance
  caja(0, W, 0, 0.1, 0, F, 'concreto', 0x9a958c);
  techo(0.3, 4.6, 0.3, 2.6, 0.115, 'liso', 0x55763a);
  const pasos = 7, sx0 = 5.0, sx1 = 7.4, yl = 1.35;
  for (let i = 0; i < pasos; i++) {
    const w = (sx1 - sx0) / pasos;
    caja(sx0 + i * w, sx0 + (i + 1) * w, 0.1, 0.1 + (yl - 0.1) * (i + 1) / pasos, 1.95, FT, 'concreto', 0xa39d92);
  }
  caja(sx1, 9.8, 0.1, yl, 1.95, FT, 'concreto', 0xa39d92);
  // sloped white stair parapet
  const pz0 = 1.8, pz1 = 1.95;
  cuad([sx0, 0.1, pz0], [sx1, 0.1, pz0], [sx1, 2.2, pz0], [sx0, 0.85, pz0], 'liso', BLANCO);
  cuad([sx0, 0.1, pz1], [sx1, 0.1, pz1], [sx1, 2.2, pz1], [sx0, 0.85, pz1], 'liso', BLANCO);
  cuad([sx0, 0.85, pz0], [sx1, 2.2, pz0], [sx1, 2.2, pz1], [sx0, 0.85, pz1], 'liso', BLANCO);
  cuad([sx0, 0.1, pz0], [sx0, 0.1, pz1], [sx0, 0.85, pz1], [sx0, 0.85, pz0], 'liso', BLANCO);
  caja(sx1, 9.85, 0.1, 2.2, pz0, pz1, 'liso', BLANCO);
  // entrance door
  caja(7.95, 9.05, yl, 3.45, FT - 0.05, FT, 'metal', 0x3a2c24);
  ventana('frente', 8.1, 8.9, 2.3, 3.3, FT - 0.05, {vidrio: 0x2d3436, marco: NEGRO, grosor: 0.05, saliente: 0.03, nx: 2});

  // ---------- side walls of the yard ----------
  caja(0, 0.14, 0.1, 2.3, 0.06, F, 'liso', CREMA2);
  caja(W - 0.14, W, 0.1, 2.3, 0.06, F, 'liso', CREMA2);

  // ---------- black street fence ----------
  caja(0, W, 0.1, 0.28, 0, 0.12, 'concreto', 0x77736c);
  const alturas = [0.36, 1.35, 2.55];
  for (const y of alturas) caja(0, W, y, y + 0.06, 0.03, 0.09, 'metal', NEGRO);
  const nb = 72;
  for (let i = 1; i < nb; i++) {
    const x = W * i / nb;
    caja(x - 0.011, x + 0.011, 0.28, 2.88, 0.045, 0.07, 'metal', NEGRO);
  }
  const postes = [0.04, 2.5, 4.9, 6.0, 8.0, 9.96];
  for (const x of postes) caja(x - 0.04, x + 0.04, 0.1, 2.75, 0.02, 0.1, 'metal', NEGRO);
  caja(4.9, 6.0, 1.15, 1.35, 0.03, 0.09, 'metal', NEGRO);

  // round white cafe sign on the fence
  const lx = 0.62, ly = 2.3, lr = 0.36;
  caja(lx - 0.1, lx + 0.1, ly - 0.1, ly + 0.32, -0.03, 0.05, 'metal', NEGRO);
  for (let i = 0; i < 8; i++) {
    const a = Math.PI * i / 4, m = a + Math.PI / 8, b = a + Math.PI / 4;
    cuad([lx, ly, -0.035], [lx + lr * Math.cos(a), ly + lr * Math.sin(a), -0.035],
         [lx + lr * Math.cos(m), ly + lr * Math.sin(m), -0.035],
         [lx + lr * Math.cos(b), ly + lr * Math.sin(b), -0.035], 'liso', 0xf0eee8);
  }
  aviso('frente', lx - 0.24, lx + 0.24, ly - 0.1, ly + 0.1, -0.045, 'CAFÉ', {fondo: 0xf0eee8, tinta: 0x2a2a2a});

  // ---------- facade details ----------
  caja(6.45, 6.55, 4.0, 4.1, F - 0.3, F, 'liso', 0xf2f2f0);
  caja(6.3, 6.55, 4.0, 4.1, F - 0.38, F - 0.28, 'liso', 0xf2f2f0);
  caja(XT - 0.12, XT - 0.04, 0.1, H, F - 0.07, F, 'liso', CREMA2);

  // ---------- back ----------
  rejilla(3.0, 9.6, 3.4, 5.3, 3, 1, (a0, a1, y0, y1) => {
    ventana('fondo', a0, a1, y0 + 0.3, y1, 15.1, {vidrio: 0x3b4245, marco: 0x4a4a48, nx: 2});
  }, {margenX: 0.35, margenY: 0.05});
  ventana('fondo', 3.4, 6.2, 0.9, 2.4, 15.1, {vidrio: 0x3b4245, marco: 0x4a4a48, nx: 3});
  caja(7.4, 8.4, 0, 2.2, 15.1, 15.15, 'metal', 0x4a4038);
  ventana('fondo', 0.6, 1.9, 3.8, 5.1, 11.65, {vidrio: 0x3b4245, marco: 0x4a4a48, nx: 2});
}
