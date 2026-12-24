export const medidas = { ancho: 8.9, fondo: 24.2, alto: 7.5 };
export default function edificio({caja, pano, techo, inclinado, cuad, ventana, baranda, aviso, rejilla}){
  const W = 0xe9e9e6, W2 = 0xdcdcd8, SOF = 0xcfcfca, CAP = 0x77756f;
  const GL = 0x8b8475, GD = 0x59626a, BR = 0x6b5a48, BK = 0x24262a, WF = 0xf0f0ec;
  const R = 8.8;

  // ---- main volumes ----
  caja(0, R, 0, 2.9, 1.6, 12.8, 'liso', W2);        // recessed ground floor
  caja(0, R, 2.9, 6.2, 0, 12.8, 'liso', W);         // projecting upper floor
  caja(0, 5.95, 0, 6.0, 12.8, 20.05, 'liso', W);    // rear wing
  caja(0, 5.15, 0, 3.0, 20.05, 24.05, 'liso', W2);  // low service volume

  // party walls and post flanking the ground floor recess
  caja(0, 0.2, 0, 2.9, 0, 1.6, 'liso', W);
  caja(R - 0.2, R, 0, 2.9, 0, 1.6, 'liso', W);
  caja(5.25, 5.5, 0, 2.9, 0.1, 0.35, 'liso', W);
  caja(0.2, R - 0.2, 2.82, 2.9, 0.05, 1.6, 'liso', SOF);
  caja(0.2, R - 0.2, 0, 0.1, 0, 1.6, 'ladrillo', 0xa8674c);

  // ---- parapets, coping and roofs ----
  caja(0, R, 6.2, 6.48, 0, 0.18, 'liso', W);
  caja(0, 0.18, 6.2, 6.48, 0.18, 12.62, 'liso', W);
  caja(R - 0.18, R, 6.2, 6.48, 0.18, 12.62, 'liso', W);
  caja(0, R, 6.2, 6.48, 12.62, 12.8, 'liso', W);
  caja(0, 8.88, 6.48, 6.56, -0.16, 0.24, 'metal', CAP);
  caja(0, 0.22, 6.48, 6.55, 0.24, 12.8, 'metal', CAP);
  caja(R - 0.22, R + 0.03, 6.48, 6.55, 0.24, 12.8, 'metal', CAP);
  caja(0.22, R - 0.22, 6.48, 6.55, 12.6, 12.8, 'metal', CAP);
  techo(0.18, R - 0.18, 0.18, 12.62, 6.23, 'concreto', 0x9a9890);
  caja(0, 5.98, 6.0, 6.1, 12.8, 20.08, 'concreto', 0x99968e);
  caja(0, 5.18, 3.0, 3.1, 20.05, 24.08, 'concreto', 0x99968e);

  // ---- upper front windows, with white projecting surrounds ----
  function frontWindow(a, b, y0, y1, cuts){
    caja(a - 0.14, b + 0.14, y1, y1 + 0.12, -0.16, 0, 'liso', WF);
    caja(a - 0.14, b + 0.14, y0 - 0.12, y0, -0.18, 0, 'liso', WF);
    caja(a - 0.14, a, y0, y1, -0.16, 0, 'liso', WF);
    caja(b, b + 0.14, y0, y1, -0.16, 0, 'liso', WF);
    for (let i = 0; i < cuts.length - 1; i++){
      ventana('frente', cuts[i], cuts[i + 1], y0, y1, 0,
        {vidrio: GL, marco: BR, grosor: 0.06, saliente: 0.06});
    }
  }
  frontWindow(0.7, 4.9, 3.75, 5.85, [0.7, 1.3, 2.8, 4.3, 4.9]);
  frontWindow(5.95, 8.3, 3.75, 5.85, [5.95, 6.6, 7.45, 8.3]);
  // thin drip line at the base of the projecting floor
  caja(0, R, 2.86, 2.96, -0.05, 0.05, 'liso', W2);

  // ---- ground floor behind the fence ----
  ventana('frente', 0.6, 3.3, 0.9, 2.45, 1.6, {vidrio: GD, marco: WF, nx: 4, grosor: 0.07});
  caja(3.75, 4.8, 0.1, 2.4, 1.52, 1.6, 'liso', 0x5b4331);
  ventana('frente', 4.85, 5.2, 0.1, 2.4, 1.6, {vidrio: GD, marco: WF});
  ventana('frente', 5.75, 8.35, 0.3, 2.45, 1.6, {vidrio: GD, marco: WF, nx: 3, ny: 2});

  // ---- black front fence, tied back to the walls ----
  const F = -1.35;
  caja(0.02, R, 0, 0.22, F - 0.07, F + 0.07, 'concreto', 0xa7a298);
  caja(0.05, 5.1, 0.22, 1.25, F - 0.03, F + 0.03, 'metal', BK);
  baranda('frente', 0.05, 5.1, 1.25, F, {alto: 1.05, color: BK, cada: 0.16});
  baranda('frente', 5.25, 6.45, 0.22, F, {alto: 2.1, color: 0x50555a, cada: 0.13});
  baranda('frente', 6.6, 8.7, 0.22, F, {alto: 2.1, color: 0x50555a, cada: 0.14});
  for (const x of [0.02, 5.1, 6.45, 8.68]){
    caja(x, x + 0.12, 0, 2.4, F - 0.06, F + 0.06, 'metal', BK);
  }
  caja(0.02, 0.14, 0, 0.9, F, 0.02, 'liso', W2);
  caja(8.68, R, 0, 0.9, F, 0.02, 'liso', W2);
  baranda('izq', F, 0, 0.9, 0.08, {alto: 1.4, color: BK, cada: 0.17});
  baranda('der', F, 0, 0.9, 8.74, {alto: 1.4, color: BK, cada: 0.17});

  // ---- right side: blank white party wall with raised pilaster ----
  caja(R - 0.35, 8.9, 0, 6.95, 4.7, 5.3, 'liso', W);
  caja(R - 0.38, 8.9, 6.95, 7.02, 4.67, 5.33, 'concreto', CAP);
  // weathered band at the foot of the wall
  pano('der', 1.6, 4.7, 0, 0.45, R + 0.01, 'liso', 0xc6c5bf);
  pano('der', 5.3, 12.8, 0, 0.45, R + 0.01, 'liso', 0xc6c5bf);

  // ---- rear patio windows ----
  for (const y of [0.95, 3.85]){
    ventana('der', 13.6, 15.4, y, y + 1.4, 5.95, {vidrio: GD, marco: WF, nx: 2});
    ventana('der', 16.8, 18.6, y, y + 1.4, 5.95, {vidrio: GD, marco: WF, nx: 2});
  }
  ventana('fondo', 6.5, 8.3, 3.85, 5.3, 12.8, {vidrio: GD, marco: WF, nx: 2});
  ventana('fondo', 6.5, 8.3, 0.1, 2.3, 12.8, {vidrio: GD, marco: WF, nx: 2});
  ventana('fondo', 0.9, 2.5, 3.95, 5.25, 20.05, {vidrio: GD, marco: WF, nx: 2});
  ventana('fondo', 3.3, 4.7, 3.95, 5.25, 20.05, {vidrio: GD, marco: WF, nx: 2});
  ventana('fondo', 0.8, 2.2, 1.1, 2.3, 24.05, {vidrio: GD, marco: WF, nx: 2});
  caja(3.4, 4.3, 0, 2.2, 24.05, 24.11, 'metal', 0x777a78);

  // ---- grey water tank on the roof ----
  const cx = 7.3, cz = 9.6, y0 = 6.42, y1 = 7.4, r0 = 0.52, r1 = 0.7, n = 12;
  caja(cx - 0.6, cx + 0.6, 6.2, y0, cz - 0.6, cz + 0.6, 'concreto', 0xa09d95);
  for (let i = 0; i < n; i++){
    const a = i * 2 * Math.PI / n, b = (i + 1) * 2 * Math.PI / n;
    const ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
    cuad([cx + r0 * ca, y0, cz + r0 * sa], [cx + r0 * cb, y0, cz + r0 * sb],
         [cx + r1 * cb, y1, cz + r1 * sb], [cx + r1 * ca, y1, cz + r1 * sa], 'liso', 0x55595c);
  }
  for (let i = 0; i < n; i += 2){
    const p = k => {
      const a = k * 2 * Math.PI / n;
      return [cx + r1 * Math.cos(a), y1, cz + r1 * Math.sin(a)];
    };
    cuad([cx, y1, cz], p(i), p(i + 1), p(i + 2), 'liso', 0x484c4f);
  }
}
