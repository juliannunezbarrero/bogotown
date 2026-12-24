export const medidas = { ancho: 18.1, fondo: 28.7, alto: 20.7 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe6e7e8, W2 = 0xd9dbdd, BR = 0x6e5048, BRS = 0x7d5c50, DK = 0x2e2825, BK = 0x18191b;
  const GR = 0x5d8038, ROOF = 0x8d8c88, SOF = 0xc4c5c6;
  const GL = 0x46525a, GLB = 0x98a09f, GLM = 0x6b777b;
  const G0 = 1.2, S = 4.0, H = 2.75, T = 18.0, P = 18.45, ZG = 0.9, ZU = 0.5;
  const soffit = (x0, x1, y, z0, z1, c) =>
    cuad([x0, y, z0], [x1, y, z0], [x1, y, z1], [x0, y, z1], 'liso', c);

  // ---------- Front block ----------
  caja(0.1, 18.1, 0, G0, ZG, 12, 'ladrillo', BRS);
  caja(0.1, 18.1, G0, S, 1.3, 12, 'liso', W);
  caja(0.1, 8.8, G0, S, ZG, 1.3, 'liso', W);
  caja(12.4, 18.1, G0, S, ZG, 1.3, 'liso', W);
  caja(0.1, 18.1, S, T, ZU, 12, 'liso', W);

  // projecting bays, groove and fins
  caja(4.1, 8.05, S, P, 0, ZU, 'liso', W);
  caja(8.7, 12.7, S, P, 0, ZU, 'liso', W);
  caja(8.05, 8.7, S, 9.4, 0.3, ZU, 'liso', W2);
  caja(8.05, 8.7, 9.4, P, 0.14, ZU, 'liso', W2);
  caja(12.7, 13.05, S, P, 0.32, ZU, 'liso', W2);
  caja(13.05, 13.35, S, P, 0.14, ZU, 'liso', W);
  // upper right volume, floors 4 to 6
  caja(15.5, 18.1, S + 2 * H, P, 0, ZU, 'liso', W);
  soffit(15.5, 18.1, S + 2 * H, 0, ZU, SOF);
  // undersides of the overhang
  soffit(0.1, 18.1, S - 0.005, ZU, 1.3, SOF);
  soffit(4.1, 13.35, S - 0.005, 0.32, ZU, SOF);
  soffit(4.1, 8.05, S - 0.005, 0, 0.32, SOF);
  soffit(8.7, 12.7, S - 0.005, 0, 0.32, SOF);

  // ---------- Upper windows ----------
  const banded = (cara, a0, a1, f, p, nx, g) => {
    ventana(cara, a0, a1, f + 0.75, f + 1.12, p, {vidrio: GL, marco: DK, nx: nx, ny: 1, grosor: 0.06});
    ventana(cara, a0, a1, f + 1.12, f + 2.65, p, {vidrio: g, marco: DK, nx: nx, ny: 1, grosor: 0.06});
  };
  const gA = [GLB, GL, GLM, GL, GLM];
  const gB = [GL, GLM, 0x51485a, GL, GLM];
  const gC = [GLB, GLB, GLM, GL, GL];
  for (let i = 0; i < 5; i++) {
    const f = S + i * H;
    banded('frente', 0.6, 2.25, f, ZU, 2, gC[i]);
    banded('frente', 4.35, 8.0, f, 0, 4, gA[i]);
    if (i === 0) {
      ventana('frente', 8.8, 12.62, f + 0.85, f + 2.65, 0, {vidrio: gB[i], marco: DK, nx: 4, ny: 1});
    } else {
      banded('frente', 8.8, 12.62, f, 0, 4, gB[i]);
    }
    if (i < 2) {
      ventana('frente', 13.6, 17.35, f + 1.0, f + 2.65, ZU, {vidrio: gC[i], marco: DK, nx: 1, ny: 1});
      caja(14.42, 14.49, f + 1.0, f + 2.65, ZU - 0.06, ZU, 'metal', DK);
      caja(16.27, 16.34, f + 1.0, f + 2.65, ZU - 0.06, ZU, 'metal', DK);
    } else {
      ventana('frente', 13.6, 15.3, f + 1.0, f + 2.65, ZU, {vidrio: gC[i], marco: DK, nx: 2, ny: 1});
    }
  }

  // ---------- Ground floor ----------
  ventana('frente', 1.7, 4.1, 1.65, 2.1, ZG, {vidrio: GL, marco: DK, nx: 4, ny: 1});
  ventana('frente', 1.7, 4.1, 2.1, 3.85, ZG, {vidrio: GLM, marco: DK, nx: 4, ny: 1});
  // white diagonal security grille
  {
    const x0 = 1.7, x1 = 4.1, y0 = 1.65, y1 = 3.85, z = 0.83, t = 0.025, w = x1 - x0, h = y1 - y0;
    for (let c = 0.35; c < w + h - 0.1; c += 0.4) {
      const ua = Math.max(0, c - h), ub = Math.min(w, c);
      const ya = y0 + c - ua, yb = y0 + c - ub;
      cuad([x0 + ua, ya - t, z], [x0 + ub, yb, z], [x0 + ub, yb + t, z], [x0 + ua, ya, z], 'metal', 0xd4d4d0);
      cuad([x1 - ua, ya - t, z], [x1 - ub, yb, z], [x1 - ub, yb + t, z], [x1 - ua, ya, z], 'metal', 0xd4d4d0);
    }
  }
  ventana('frente', 4.7, 7.95, 1.65, 2.1, ZG, {vidrio: GL, marco: DK, nx: 4, ny: 1});
  ventana('frente', 4.7, 7.95, 2.1, 3.85, ZG, {vidrio: GLB, marco: DK, nx: 4, ny: 1});
  ventana('frente', 12.95, 14.1, 2.1, 2.55, ZG, {vidrio: GL, marco: DK, nx: 2, ny: 1});
  ventana('frente', 12.95, 14.1, 2.55, 3.88, ZG, {vidrio: 0x2f383c, marco: DK});
  ventana('frente', 14.45, 15.2, 3.42, 3.88, ZG, {vidrio: GL, marco: DK, nx: 2, ny: 1});
  ventana('frente', 16.6, 17.12, 3.42, 3.88, ZG, {vidrio: GL, marco: DK});
  const pil = [[0.1, 0.45], [4.25, 4.55], [8.1, 8.4], [14.2, 14.36], [15.35, 15.65], [16.2, 16.5], [17.3, 17.6]];
  for (const q of pil) caja(q[0], q[1], G0, S, ZG - 0.14, ZG, 'liso', W2);

  // recessed entrance behind a black slatted gate
  pano('frente', 8.8, 12.4, G0, S, 1.29, 'vidrio', 0x20272a);
  for (let k = 0; k < 24; k++) {
    const y = G0 + 0.06 + k * 0.114;
    caja(8.8, 12.4, y, y + 0.045, 0.98, 1.02, 'metal', BK);
  }
  for (let k = 0; k <= 4; k++) {
    const x = 8.8 + k * 0.885;
    caja(x, x + 0.06, G0, S, 0.95, 1.05, 'metal', BK);
  }

  // entrance canopy with the building name
  caja(8.4, 13.1, 3.95, 4.8, -1.3, 0.32, 'concreto', 0xdedfdf);
  soffit(8.4, 13.1, 3.95, -1.3, ZG, 0xaaa8a5);
  aviso('frente', 10.7, 12.75, 4.4, 4.75, -1.31, 'La Cascada 8', {fondo: 0xdedfdf, tinta: 0x222326});
  aviso('frente', 10.75, 12.6, 4.1, 4.36, -1.31, 'CRA. 11 Nº 116-30', {fondo: 0xdedfdf, tinta: 0x222326});
  // wall lamp
  caja(13.15, 13.25, 4.2, 4.5, 0.02, 0.14, 'metal', BK);

  // ---------- Brick stairs and front terraces ----------
  for (let k = 0; k < 7; k++) {
    caja(8.6, 12.6, 0, (k + 1) * G0 / 7, -1.5 + k * 0.3, k === 6 ? 1.3 : -1.2 + k * 0.3, 'ladrillo', k % 2 ? BR : 0x785950);
  }
  const cheek = (x0, x1) => {
    for (const x of [x0, x1]) cuad([x, 0, -1.5], [x, 0.72, -1.5], [x, 1.35, ZG], [x, 0, ZG], 'ladrillo', BR);
    pano('frente', x0, x1, 0, 0.72, -1.5, 'ladrillo', BR);
    inclinado(x0, x1, 0.72, -1.5, 1.35, ZG, 'ladrillo', 0x84695f);
    const xm = (x0 + x1) / 2;
    for (let k = 0; k < 4; k++) {
      const z = -1.42 + k * 0.74, yb = 0.72 + (z + 1.5) * 0.2625;
      caja(xm - 0.025, xm + 0.025, yb - 0.04, yb + 0.85, z, z + 0.05, 'metal', BK);
    }
    for (let r = 0; r < 4; r++) {
      const o = 0.2 + r * 0.2, za = -1.42, zb = 0.85;
      const ya = 0.72 + 0.021 + o, yb = 0.72 + 2.35 * 0.2625 + o;
      cuad([xm, ya, za], [xm, yb, zb], [xm, yb + 0.045, zb], [xm, ya + 0.045, za], 'metal', BK);
      inclinado(xm - 0.025, xm + 0.025, ya + 0.045, za, yb + 0.045, zb, 'metal', BK);
    }
  };
  cheek(8.35, 8.6);
  cheek(12.6, 12.85);
  const terrace = (x0, x1) => {
    caja(x0, x1, 0, 0.65, -1.5, ZG, 'ladrillo', BR);
    caja(x0, x1, 0.65, 0.72, -1.5, -1.25, 'ladrillo', 0x84695f);
    inclinado(x0, x1, 0.68, -1.25, 1.24, ZG, 'liso', GR);
    for (const x of [x0, x1]) cuad([x, 0.6, -1.5], [x, 0.72, -1.5], [x, 1.28, ZG], [x, 0.6, ZG], 'concreto', 0xcfcfcc);
  };
  terrace(0.1, 8.35);
  terrace(12.85, 18.1);

  // ---------- Connecting core and rear block ----------
  caja(4.5, 13.5, 0, T, 12, 17.1, 'liso', W2);
  caja(0.02, 17.98, 0, G0, 17.1, 28.6, 'ladrillo', BRS);
  caja(0.02, 17.98, G0, T, 17.1, 28.6, 'liso', W);

  // windows on the light wells and the back
  for (let i = 0; i < 6; i++) {
    const f = i === 0 ? G0 : S + (i - 1) * H;
    const g = i % 2 ? GL : GLM;
    const o = {vidrio: g, marco: DK, nx: 3, ny: 1};
    const o2 = {vidrio: GL, marco: DK, nx: 2, ny: 1};
    ventana('fondo', 1.0, 3.6, f + 0.95, f + 2.5, 12, o);
    ventana('fondo', 14.4, 17.0, f + 0.95, f + 2.5, 12, o);
    ventana('frente', 1.0, 3.6, f + 0.95, f + 2.5, 17.1, o);
    ventana('frente', 14.4, 17.0, f + 0.95, f + 2.5, 17.1, o);
    ventana('izq', 13.6, 15.4, f + 1.1, f + 2.4, 4.5, o2);
    ventana('der', 13.6, 15.4, f + 1.1, f + 2.4, 13.5, o2);
    ventana('fondo', 0.9, 3.6, f + 0.85, f + 2.55, 28.6, o);
    ventana('fondo', 4.8, 8.4, f + 0.85, f + 2.55, 28.6, {vidrio: g, marco: DK, nx: 4, ny: 1});
    ventana('fondo', 9.6, 13.2, f + 0.85, f + 2.55, 28.6, {vidrio: GLM, marco: DK, nx: 4, ny: 1});
    ventana('fondo', 14.4, 17.1, f + 0.85, f + 2.55, 28.6, o);
  }

  // ---------- Roof ----------
  techo(0.1, 18.1, ZU, 12, T + 0.02, 'concreto', ROOF);
  techo(4.5, 13.5, 12, 17.1, T + 0.02, 'concreto', ROOF);
  techo(0.02, 17.98, 17.1, 28.6, T + 0.02, 'concreto', ROOF);
  const par = (x0, x1, z0, z1) => caja(x0, x1, T, P, z0, z1, 'liso', W);
  // front block
  par(0.1, 18.1, ZU, 0.7);
  par(0.1, 0.3, 0.7, 12);
  par(17.9, 18.1, 0.7, 12);
  par(0.3, 4.7, 11.8, 12);
  par(13.3, 17.9, 11.8, 12);
  // core
  par(4.5, 4.7, 12, 17.1);
  par(13.3, 13.5, 12, 17.1);
  // rear block
  par(0.02, 4.7, 17.1, 17.3);
  par(13.3, 17.98, 17.1, 17.3);
  par(0.02, 0.22, 17.3, 28.6);
  par(17.78, 17.98, 17.3, 28.6);
  par(0.22, 17.78, 28.4, 28.6);
  // stair and lift housing
  caja(6.8, 11.2, T, 20.5, 12.6, 16.6, 'liso', W2);
  caja(6.7, 11.3, 20.5, 20.7, 12.5, 16.7, 'concreto', 0xb9b9b6);
  ventana('frente', 8.2, 9.8, 19.2, 19.9, 12.6, {vidrio: GL, marco: DK, nx: 2, ny: 1});
  // chimneys
  caja(2.2, 3.0, T, 19.4, 9.6, 10.4, 'liso', W2);
  caja(2.1, 3.1, 19.4, 19.52, 9.5, 10.5, 'concreto', 0x8a8a88);
  caja(15.0, 15.8, T, 19.4, 19.5, 20.3, 'liso', W2);
  caja(14.9, 15.9, 19.4, 19.52, 19.4, 20.4, 'concreto', 0x8a8a88);
}
