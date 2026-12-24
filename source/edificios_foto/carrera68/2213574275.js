export const medidas = { ancho: 8, fondo: 19.7, alto: 6.4 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 8, D = 19.7, F = 11;
  const blanco = 0xd9d8d2, sucio = 0xb3b0a7, mancha = 0x8f8c83, zocalo = 0x99968d;
  const gris = 0x8d9191, teja = 0x5d5952, tejaClara = 0x77726a, acero = 0x4b4f50;

  // ---- Front yard ----
  caja(0, W, 0, 0.08, 0, F, 'concreto', 0x77766f);
  for (let i = 1; i < 4; i++) techo(0.1, W - 0.1, i * 2.7, i * 2.7 + 0.05, 0.09, 'liso', 0x55544f);
  techo(4.6, 7.9, 9.9, 10.9, 0.095, 'liso', 0x66733f);
  techo(0.4, 2.8, 10.4, 10.95, 0.095, 'liso', 0x6f7550);

  // ---- Street fence: kerb, concrete pillar, posts, mesh, razor wire ----
  caja(0, W, 0, 0.35, 0, 0.22, 'concreto', 0x85827a);
  caja(1.0, 1.45, 0, 2.85, -0.1, 0.35, 'concreto', 0x9b968b);
  caja(0.97, 1.48, 2.8, 2.88, -0.13, 0.38, 'concreto', 0x89857c);
  const zf = 0.11, y0 = 0.35, y1 = 2.4;
  const postes = [0.04, 2.75, 4.5, 6.25, 7.96];
  for (const x of postes) {
    caja(x - 0.035, x + 0.035, 0.3, 2.45, zf - 0.035, zf + 0.035, 'metal', gris);
    cuad([x - 0.03, 2.4, zf], [x + 0.03, 2.4, zf], [x + 0.03, 2.8, zf - 0.3], [x - 0.03, 2.8, zf - 0.3], 'metal', gris);
  }
  caja(0, W, 2.37, 2.42, zf - 0.02, zf + 0.02, 'metal', gris);
  caja(0, W, 0.38, 0.41, zf - 0.015, zf + 0.015, 'metal', gris);
  const h = y1 - y0, t = 0.014;
  for (let s = -h + 0.1; s < W - 0.05; s += 0.2) {
    const a = Math.max(0, s), b = Math.min(W - t, s + h);
    if (b - a < 0.05) continue;
    const ya = y0 + a - s, yb = y0 + b - s;
    cuad([a, ya, zf], [a + t, ya, zf], [b + t, yb, zf], [b, yb, zf], 'metal', 0x9a9e9d);
    const yc = y1 - (a - s), yd = y1 - (b - s);
    cuad([a, yc, zf], [a + t, yc, zf], [b + t, yd, zf], [b, yd, zf], 'metal', 0x9a9e9d);
  }
  const r = 0.26, cy = 2.64;
  for (let k = 0; k < 22; k++) {
    const cx = 0.35 + k * 0.347;
    for (let j = 0; j < 8; j++) {
      const a = j * Math.PI / 4, b = (j + 1) * Math.PI / 4, q = r - 0.02;
      const P = (ang, rad) => [cx + Math.cos(ang) * rad, cy + Math.sin(ang) * rad, zf + Math.cos(ang) * 0.12];
      cuad(P(a, r), P(b, r), P(b, q), P(a, q), 'metal', 0x7d8182);
    }
  }

  // Low kerbs along the sides of the yard
  caja(0, 0.12, 0, 0.3, 0.2, F, 'concreto', 0x85827a);
  caja(W - 0.12, W, 0, 0.3, 0.2, F, 'concreto', 0x85827a);

  // ---- White building at the rear ----
  const xm = 4.5, hL = 4.6, hR = 4.95;
  caja(0, xm, 0, hL, F, D, 'concreto', blanco);
  caja(xm, W, 0, hR, F, D, 'concreto', blanco);

  // Base, ledge and pilasters
  caja(0, W, 0, 0.35, F - 0.04, F, 'concreto', zocalo);
  caja(0, W, 2.95, 3.1, F - 0.2, F, 'concreto', sucio);
  pano('frente', 0, W, 2.72, 2.95, F - 0.012, 'concreto', sucio);
  for (const x of [0.1, 2.15, 4.35, 7.72]) {
    caja(x, x + 0.25, 0, 2.95, F - 0.14, F, 'concreto', 0xc2bfb5);
  }
  caja(xm - 0.12, xm + 0.12, 3.1, hR, F - 0.07, F, 'concreto', mancha);

  // Weathering
  const manchas = [[0.4, 0.75, 4.05], [1.3, 1.5, 3.8], [2.2, 2.7, 4.15], [3.4, 3.65, 3.7], [4.0, 4.35, 3.9]];
  for (const m of manchas) pano('frente', m[0], m[1], m[2], hL, F - 0.012, 'concreto', 0xb9b6ac);
  const manchas2 = [[4.7, 5.0, 4.1], [5.6, 5.8, 4.4], [6.5, 6.95, 4.55], [7.5, 7.75, 4.2]];
  for (const m of manchas2) pano('frente', m[0], m[1], m[2], hR, F - 0.012, 'concreto', 0xb9b6ac);
  pano('frente', 0, W, 3.1, 3.25, F - 0.014, 'concreto', 0xaaa79d);

  // White gridded window with panels beneath
  caja(4.75, 6.75, 0.3, 1.1, F - 0.06, F, 'liso', 0xe4e5e2);
  for (let i = 0; i < 3; i++) caja(4.75, 6.75, 0.48 + i * 0.2, 0.51 + i * 0.2, F - 0.08, F - 0.05, 'liso', 0xb9bcba);
  ventana('frente', 4.75, 6.75, 1.1, 2.3, F, {vidrio: 0x46525a, marco: 0xe8e9e6, nx: 5, ny: 2});
  // Door
  caja(6.88, 7.68, 0.08, 2.35, F - 0.05, F, 'metal', 0xcfd0cc);
  pano('frente', 6.95, 7.61, 0.1, 2.28, F - 0.06, 'metal', 0x3d4143);
  // Left bay: shuttered opening and small window
  caja(2.65, 3.75, 0.08, 2.3, F - 0.05, F, 'metal', 0xb8bab5);
  for (let i = 0; i < 7; i++) caja(2.68, 3.72, 0.35 + i * 0.27, 0.38 + i * 0.27, F - 0.07, F - 0.04, 'metal', 0x8f928f);
  ventana('frente', 0.75, 1.8, 1.25, 2.25, F, {vidrio: 0x3f4a50, marco: 0xd8d9d5, nx: 2, ny: 1});
  // Small sloping awning
  inclinado(2.5, 4.3, 2.45, F - 0.75, 2.8, F, 'metal', 0x73787a);
  caja(2.5, 4.3, 2.41, 2.46, F - 0.77, F - 0.72, 'metal', acero);
  for (const x of [2.52, 4.26]) cuad([x, 2.43, F - 0.75], [x, 2.47, F - 0.75], [x, 2.8, F], [x, 2.45, F], 'metal', acero);

  // ---- Left: corrugated gable roof ----
  const zc = 15.35, yr = 5.55;
  inclinado(0, xm, hL, F, yr, zc, 'concreto', teja);
  inclinado(0, xm, yr, zc, hL, D, 'concreto', teja);
  for (const x of [0.01, xm - 0.01]) {
    cuad([x, hL, F], [x, hL, D], [x, yr, zc + 0.02], [x, yr, zc - 0.02], 'ladrillo', 0x8a5b48);
  }
  for (let i = 0; i < 15; i++) {
    const x = 0.06 + i * 0.3, c = i % 4 === 2 ? 0x8a857c : tejaClara, e = 0.045;
    cuad([x, hL, F], [x + 0.06, hL + e, F], [x + 0.06, yr + e, zc], [x, yr, zc], 'concreto', c);
    cuad([x + 0.06, hL + e, F], [x + 0.12, hL, F], [x + 0.12, yr, zc], [x + 0.06, yr + e, zc], 'concreto', c);
    cuad([x, yr + e, zc], [x + 0.12, yr + e, zc], [x + 0.12, hL + e, D], [x, hL + e, D], 'concreto', c);
  }
  caja(0, xm, yr - 0.05, yr + 0.08, zc - 0.12, zc + 0.12, 'concreto', 0x6d6860);
  caja(0, xm, hL - 0.08, hL + 0.03, F - 0.12, F + 0.05, 'concreto', 0x55514a);

  // ---- Right: flat terrace with parapet ----
  techo(xm, W, F, D, hR + 0.01, 'concreto', 0x8b8981);
  caja(xm, W, hR, hR + 0.22, F, F + 0.15, 'concreto', 0xc9c6bc);
  caja(xm, W, hR, hR + 0.22, D - 0.15, D, 'concreto', 0xc9c6bc);
  caja(W - 0.15, W, hR, hR + 0.22, F + 0.15, D - 0.15, 'concreto', 0xc9c6bc);
  caja(xm, xm + 0.15, hR, hR + 0.22, F + 0.15, D - 0.15, 'concreto', 0xc9c6bc);

  // Rooftop room and dark water tank
  caja(5.55, 6.95, hR, 6.05, 13.2, 15.6, 'concreto', 0xb9b7ae);
  ventana('frente', 5.8, 6.4, 5.3, 5.85, 13.2, {vidrio: 0x39434a, marco: 0x8c8f8d});
  caja(4.75, 5.45, hR, 5.85, 12.9, 13.7, 'liso', 0x25282a);
  caja(4.85, 5.35, 5.85, 5.95, 13.0, 13.6, 'liso', 0x303436);

  // Steel canopy over the roof
  const cx0 = 1.3, cx1 = 7.95, cz0 = 11.3, cz1 = 17.2;
  caja(cx0, cx1, 6.3, 6.36, cz0, cz1, 'metal', 0x5c6262);
  for (const z of [cz0, 14.2, cz1 - 0.08]) caja(cx0, cx1, 6.18, 6.31, z, z + 0.08, 'metal', acero);
  for (let i = 0; i < 7; i++) {
    const x = cx0 + i * (cx1 - cx0 - 0.06) / 6;
    caja(x, x + 0.06, 6.22, 6.31, cz0, cz1, 'metal', acero);
  }
  for (const x of [1.35, 3.2, 4.95, 6.4, 7.82]) {
    for (const z of [cz0 + 0.01, cz1 - 0.08]) {
      caja(x, x + 0.06, 4.55, 6.2, z, z + 0.06, 'metal', acero);
    }
  }

  // ---- Side party walls and back ----
  pano('izq', F, D, 0, 0.4, -0.0, 'concreto', zocalo);
  pano('der', F, D, 0, 0.4, W, 'concreto', zocalo);
  ventana('fondo', 1.2, 2.4, 1.5, 2.4, D - 0.06, {vidrio: 0x46525a, marco: 0xd8d9d5, saliente: 0.05, nx: 2});
  caja(1.1, 2.5, 1.4, 1.48, D - 0.08, D, 'concreto', sucio);
}
